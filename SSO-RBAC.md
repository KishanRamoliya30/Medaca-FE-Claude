# Frontend SSO configuration

Set these values in the frontend `.env` and restart Vite:

```dotenv
VITE_MSAL_CLIENT_ID=<frontend-application-client-GUID>
VITE_MSAL_TENANT_ID=<directory-tenant-GUID>
VITE_ENTRA_API_SCOPE=api://<API-application-client-GUID>/access_as_user
```

Use the full delegated scope URI exposed by the API registration containing the Medaca app roles. Existing `User.Read` access tokens are for Microsoft Graph and are not accepted by the Medaca API. Never put an application secret in a `VITE_` variable.

The backend requires matching `ENTRA_TENANT_ID`, `ENTRA_API_CLIENT_ID`, `ENTRA_SPA_CLIENT_ID`, and the short `ENTRA_API_SCOPE` value. See [the backend setup guide](../backend/SSO-RBAC.md) for Entra role assignment, v2 token configuration, rollout, and testing instructions. Missing configuration deliberately blocks access.

The role matrix is:

| Role            | Doctors     | Facilities  | Biological data |
| --------------- | ----------- | ----------- | --------------- |
| SALES_REP       | View/export | View/export | Denied          |
| HQ_MEMBER       | View/export | View/export | View/export     |
| MEDICAL_AFFAIRS | Denied      | Denied      | View/export     |
| ADMIN           | View/export | View/export | View/export     |

Role assignment is managed in Entra. The app has no user/role-management capability or demo role switcher. Assign exactly one supported role per user on the API enterprise application. An unassigned or multiply assigned user is denied.

The API is the permission authority. MSAL acquires API access tokens silently before requests; `/auth/me` supplies the frontend's user and permissions. Role changes apply after Entra issues updated tokens. The UI never obtains permissions from a user-selected role or falls back to a mock account. Signing out clears app/query state and invokes Microsoft logout. The existing popup callback bridge and loader are retained.

Run `npm run verify`. Automated tests cover the full UI permission matrix, account restoration, token transport, authorization rejection, pending login, cancellation, and logout; they do not establish that real Entra configuration or role assignments are complete.
