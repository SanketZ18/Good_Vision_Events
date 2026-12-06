import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { MoveHorizontal } from "lucide-react";

export interface BeforeAfterSliderProps {
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  ariaLabel: string;
  initialPosition?: number;
}

export function BeforeAfterSlider({
  beforeSrc,
  beforeAlt,
  afterSrc,
  afterAlt,
  beforeLabel,
  afterLabel,
  ariaLabel,
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initialPosition);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;

    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(5, Math.min(95, Math.round(rawPercent)));
    setPosition(clamped);
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((prev) => Math.max(5, prev - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((prev) => Math.min(95, prev + 5));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(5);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(95);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={5}
      aria-valuemax={95}
      aria-valuenow={position}
      onKeyDown={handleKeyDown}
      onPointerDown={(event) => {
        isDraggingRef.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        updateFromClientX(event.clientX);
      }}
      onPointerMove={(event) => {
        if (!isDraggingRef.current) return;
        updateFromClientX(event.clientX);
      }}
      onPointerUp={(event) => {
        isDraggingRef.current = false;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      }}
      onPointerCancel={() => {
        isDraggingRef.current = false;
      }}
      className="group relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-deep-charcoal/12 bg-warm-peach/20 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[0_24px_52px_-20px_rgba(53,42,41,0.22)] touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-maroon"
    >
      {/* After (Full Base Layer) */}
      <img
        src={afterSrc}
        alt={afterAlt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="pointer-events-none h-full w-full object-cover"
      />

      {/* Before (Clipped Layer) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={beforeAlt}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-deep-charcoal px-3.5 py-1 text-xs font-medium tracking-wide text-warm-ivory">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-royal-maroon px-3.5 py-1 text-xs font-medium tracking-wide text-warm-ivory">
        {afterLabel}
      </span>

      {/* Divider Line & Handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-pure-white shadow-[0_0_12px_rgba(53,42,41,0.45)]"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-pure-white bg-royal-maroon text-warm-ivory shadow-lg">
          <MoveHorizontal className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
        </div>
      </div>
    </div>
  );
}
