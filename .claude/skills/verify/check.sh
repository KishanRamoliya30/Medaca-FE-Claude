#!/usr/bin/env bash
# Deterministic quality/security gates for medaca_fe. Prints only failures.
# Usage: bash .claude/skills/verify/check.sh [--full] [--fix]
#   default: changed + untracked files vs HEAD; tests related to changes only
#   --full : whole project, coverage, npm audit
#   --fix  : first apply safe auto-fixes (prettier --write, eslint --fix) to scope
set -u
cd "$(dirname "$0")/../../.." || exit 2

FULL=0; FIX=0
for a in "$@"; do
  case "$a" in --full) FULL=1 ;; --fix) FIX=1 ;; *) echo "unknown arg: $a"; exit 2 ;; esac
done
HAS_HEAD=0; git rev-parse --verify -q HEAD >/dev/null 2>&1 && HAS_HEAD=1
[ $HAS_HEAD -eq 0 ] && FULL=1
FAIL=0; WARN=0

gate() { # gate <name> <cmd...>
  local name=$1; shift
  local out rc
  out=$("$@" 2>&1); rc=$?
  if [ $rc -eq 0 ]; then echo "PASS $name"
  else
    echo "FAIL $name"
    printf '%s\n' "$out" | sed 's/\x1b\[[0-9;]*m//g' | grep -vE '^\s*$' | tail -n 25 | sed 's/^/  /'
    FAIL=1
  fi
}

# ---- scope ----
if [ $FULL -eq 1 ]; then
  mapfile -t ALL < <(git ls-files -co --exclude-standard 2>/dev/null || find src tests -type f)
else
  mapfile -t ALL < <({ git diff --name-only HEAD; git ls-files -o --exclude-standard; } | sort -u)
fi
FILES=(); for f in "${ALL[@]}"; do [ -f "$f" ] && FILES+=("$f"); done
CODE=(); SRC=()
for f in "${FILES[@]}"; do
  case "$f" in
    src/*.ts|src/*.tsx) CODE+=("$f"); SRC+=("$f") ;;
    tests/*.ts|tests/*.tsx|*.config.ts|*.config.js) CODE+=("$f") ;;
  esac
done
echo "SCOPE $([ $FULL -eq 1 ] && echo full || echo changed): ${#FILES[@]} files, ${#CODE[@]} code, ${#SRC[@]} src"
[ ${#FILES[@]} -eq 0 ] && { echo "RESULT PASS (nothing changed)"; exit 0; }

# ---- safe auto-fixes (only with --fix, only on scope) ----
if [ $FIX -eq 1 ]; then
  npx --no-install prettier --write --ignore-unknown --log-level silent "${FILES[@]}" >/dev/null 2>&1
  [ ${#CODE[@]} -gt 0 ] && npx --no-install eslint --fix "${CODE[@]}" >/dev/null 2>&1
  echo "FIXED auto: prettier --write, eslint --fix ($(git diff --name-only | wc -l | tr -d ' ') files now differ from index)"
fi

# ---- tool gates ----
gate format npx --no-install prettier --check --ignore-unknown --log-level warn "${FILES[@]}"
if [ ${#CODE[@]} -gt 0 ]; then
  gate lint npx --no-install eslint --max-warnings=0 "${CODE[@]}"
  gate types npx --no-install tsc --noEmit --pretty false
  if [ $FULL -eq 1 ]; then
    gate tests+coverage npx --no-install vitest run --coverage --reporter=dot
  else
    gate tests npx --no-install vitest run --changed HEAD --reporter=dot --passWithNoTests
  fi
fi
gate i18n-parity node -e '
const r=l=>JSON.parse(require("fs").readFileSync(`src/i18n/locales/${l}/common.json`,"utf8"));
const k=(o,p="")=>Object.entries(o).flatMap(([a,v])=>v&&typeof v==="object"?k(v,p+a+"."):[p+a]);
const e=new Set(k(r("en"))),j=new Set(k(r("ja")));
const m=[...e].filter(x=>!j.has(x)).map(x=>"missing ja: "+x).concat([...j].filter(x=>!e.has(x)).map(x=>"missing en: "+x));
if(m.length){console.log(m.join("\n"));process.exit(1)}'

if [ ${#SRC[@]} -gt 0 ] || [ $FULL -eq 1 ]; then
  gate build npx --no-install vite build --logLevel error
  # performance: chunk budget 500 KB (minified)
  big=$(find dist/assets -name '*.js' -size +500k 2>/dev/null | while read -r f; do echo "$f $(( $(wc -c <"$f") / 1024 ))KB"; done)
  [ -n "$big" ] && { echo "WARN perf: chunks > 500KB (code-split with lazy()/dynamic import)"; echo "$big" | sed 's/^/  /'; WARN=1; }
fi

if [ $FULL -eq 1 ] || printf '%s\n' "${FILES[@]}" | grep -q '^package'; then
  # compact: one line per vulnerable package (name, range, severity, fix)
  out=$(npm audit --omit=dev --audit-level=high --json 2>/dev/null)
  sum=$(printf '%s' "$out" | node -e '
let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{let j;try{j=JSON.parse(s)}catch{console.log("audit unavailable (offline?)");process.exit(3)}
const v=Object.values(j.vulnerabilities||{}).filter(x=>["high","critical"].includes(x.severity));
for(const x of v){const f=x.fixAvailable;console.log(`${x.name} ${x.range} ${x.severity} fix: ${f===true?"npm audit fix":f&&f.name?`${f.name}@${f.version}${f.isSemVerMajor?" (major)":""}`:"none"}`)}
process.exit(v.length?1:0)})')
  rc=$?
  if [ $rc -eq 0 ]; then echo "PASS audit"
  elif [ $rc -eq 3 ]; then echo "WARN audit: $sum"; WARN=1
  else echo "FAIL audit"; printf '%s\n' "$sum" | sed 's/^/  /'; FAIL=1; fi
fi

# ---- static scan of changed src files (heuristic: confirm before reporting) ----
if [ ${#SRC[@]} -gt 0 ]; then
  HITS=""
  scan() { # scan <tag> <grep-flags> <regex> [exclude-regex]
    local tag=$1 flags=$2 re=$3 ex=${4:-}
    local r; r=$(grep -nHE $flags -- "$re" "${SRC[@]}" 2>/dev/null)
    [ -n "$ex" ] && r=$(printf '%s\n' "$r" | grep -vE -- "$ex")
    [ -n "$r" ] && HITS+=$(printf '%s\n' "$r" | sed "s/^/[$tag] /")$'\n'
  }
  scan SEC-xss    ""   'dangerouslySetInnerHTML|\.(inner|outer)HTML *=|insertAdjacentHTML|document\.write'
  scan SEC-eval   ""   '\beval\(|new Function\(|set(Timeout|Interval)\( *["'"'"'`]'
  scan SEC-secret "-i" '(api[_-]?key|secret|passw(or)?d|client[_-]?secret|token) *[:=] *["'"'"'`][A-Za-z0-9_./+=-]{12,}|ghp_[A-Za-z0-9]{20}|sk-[A-Za-z0-9]{20}|AKIA[0-9A-Z]{16}|-----BEGIN'
  scan SEC-env    ""   'VITE_[A-Z_]*(SECRET|PASSWORD|PRIVATE|API_KEY)'
  scan SEC-store  "-i" '(local|session)Storage\.setItem\([^)]*(token|auth|password|secret|jwt)'
  scan SEC-link   ""   'target=["{'"'"' ]*_blank' 'noopener|noreferrer'
  scan SEC-http   ""   'http://' 'localhost|127\.0\.0\.1|w3\.org'
  scan SEC-url    ""   'window\.location(\.href)? *=|window\.open\(|href=\{[^}]*(search|param|query|input|location)'
  scan REACT-key  ""   'key=\{ *(i|idx|index) *\}|key=\{`[^`]*\$\{ *(i|idx|index) *\}'
  scan REACT-eff  ""   'useEffect\( *async'
  scan TS-any    ""   ':\s*any\b|\bas any\b|<any>|@ts-(ignore|nocheck)|as unknown as'
  scan LINT-off   ""   'eslint-disable'
  scan DEBUG      ""   'console\.(log|debug)|\bdebugger\b'
  scan STYLE      ""   'style=\{\{|#[0-9a-fA-F]{3,8}\b' '^src/styles/'
  # <img> without alt; JSX tag may span several lines
  r=$(awk '/<img([ \t]|$)/{f=FILENAME;l=FNR;t=""} l{t=t $0; if($0~/>/){ if(t!~/alt=/) print f":"l": <img> missing alt"; l=0}}' "${SRC[@]}")
  [ -n "$r" ] && HITS+=$(printf '%s\n' "$r" | sed 's/^/[A11Y] /')$'\n'
  scan A11Y       ""   '<(div|span)\b[^>]*onClick'
  scan I18N       ""   '(aria-label|placeholder|title|label|alt)="[A-Za-z]|>[ ]*[A-Z][a-z]+( [a-z]+)+[ ]*<' '^src/i18n/'
  if [ -n "$HITS" ]; then
    n=$(printf '%s' "$HITS" | grep -c .)
    echo "REVIEW static-scan: $n hits (heuristic; confirm in context)"
    printf '%s' "$HITS" | cut -c1-200 | head -n 40 | sed 's/^/  /'
    [ "$n" -gt 40 ] && echo "  ... $((n-40)) more"
  else
    echo "PASS static-scan"
  fi
fi

if [ $FAIL -eq 1 ]; then echo "RESULT FAIL"; exit 1
elif [ $WARN -eq 1 ]; then echo "RESULT PASS-WITH-WARNINGS"
else echo "RESULT PASS"; fi
