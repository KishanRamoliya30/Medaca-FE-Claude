import { useRef } from 'react';
import type { ReactNode } from 'react';
import iconArrowRight from '@/assets/home-services/icon-arrow-right.svg';

interface ScrollRailProps {
  /** Track modifier class that sets column sizes, e.g. `hc-service-track`. */
  trackClassName: string;
  nextLabel: string;
  children: ReactNode;
}

/** Horizontally scrolling list with the Figma "next" arrow button. */
export function ScrollRail({
  trackClassName,
  nextLabel,
  children,
}: ScrollRailProps) {
  const trackRef = useRef<HTMLUListElement>(null);

  const scrollNext = () => {
    const track = trackRef.current;
    if (!track) return;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
    track.scrollTo({
      left: atEnd ? 0 : track.scrollLeft + track.clientWidth,
      behavior: 'smooth',
    });
  };

  return (
    <div className="hc-rail">
      <ul ref={trackRef} className={`hc-rail-track ${trackClassName}`}>
        {children}
      </ul>
      <button
        type="button"
        className="hc-round-button hc-rail-next"
        aria-label={nextLabel}
        onClick={scrollNext}
      >
        <img src={iconArrowRight} alt="" width={20} height={20} />
      </button>
    </div>
  );
}
