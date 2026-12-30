import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, LayoutGrid, X } from "lucide-react";
import { FRAMES } from "@/brand/copy";
import { FRAME_VIEWS } from "@/components/frames";

function useStageScale() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const next = Math.min(rect.width / 1920, rect.height / 1080);
      setScale(next > 0 ? next : 0.5);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, scale };
}

export function Deck() {
  const [index, setIndex] = useState(0);
  const [overview, setOverview] = useState(false);
  const { ref, scale } = useStageScale();
  const drag = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const fromHash = Number(window.location.hash.replace(/\D/g, ""));
    if (fromHash >= 1 && fromHash <= FRAMES.length) setIndex(fromHash - 1);
  }, []);

  useEffect(() => {
    const next = `#${index + 1}`;
    if (window.location.hash !== next) history.replaceState(null, "", next);
  }, [index]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("input, textarea")) return;
      if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        setOverview(false);
        setIndex((n) => Math.min(FRAMES.length - 1, n + 1));
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        setOverview(false);
        setIndex((n) => Math.max(0, n - 1));
      } else if (event.key === "Home") {
        setOverview(false);
        setIndex(0);
      } else if (event.key === "End") {
        setOverview(false);
        setIndex(FRAMES.length - 1);
      } else if (event.key === "Escape") {
        setOverview(false);
      } else if (event.key.toLowerCase() === "g") {
        setOverview((open) => !open);
      } else if (/^[1-8]$/.test(event.key)) {
        setOverview(false);
        setIndex(Number(event.key) - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const Frame = FRAME_VIEWS[index];
  const current = FRAMES[index];

  return (
    <div className="hidden h-dvh flex-col bg-ink text-paper md:flex">
      <header className="flex h-12 shrink-0 items-center justify-between px-5 text-sm uppercase tracking-widest">
        <p>
          <span className="font-semibold">ICC</span>
          <span className="text-paper/50">{"\u00a0·\u00a0"}Brand Book</span>
        </p>
        <p className="text-paper/70">{current.label}</p>
        <p className="tabular-nums text-paper/70">
          {current.id}
          <span className="text-paper/35"> / 08</span>
        </p>
      </header>

      <div className="h-px shrink-0 bg-paper/10">
        <div
          className="h-px bg-icc"
          style={{ width: `${((index + 1) / FRAMES.length) * 100}%` }}
        />
      </div>

      <div
        ref={ref}
        className="relative min-h-0 flex-1 overflow-hidden"
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          drag.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={(event) => {
          if (!drag.current || overview) return;
          const dx = event.clientX - drag.current.x;
          const dy = event.clientY - drag.current.y;
          drag.current = null;
          if (Math.abs(dx) < 72 || Math.abs(dx) < Math.abs(dy)) return;
          setIndex((n) => (dx < 0 ? Math.min(FRAMES.length - 1, n + 1) : Math.max(0, n - 1)));
        }}
      >
        <div
          className="absolute left-1/2 top-1/2"
          style={{ transform: `translate(-50%, -50%) scale(${scale})` }}
        >
          <div key={current.id} className="slide-in" role="group" aria-roledescription="diapositive" aria-label={`${current.id} ${current.label}`}>
            <Frame />
          </div>
        </div>
      </div>

      <footer className="flex h-14 shrink-0 items-center justify-between px-5">
        <button
          type="button"
          className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm uppercase tracking-widest text-paper/80 hover:text-paper"
          onClick={() => setOverview(true)}
        >
          <LayoutGrid className="size-4" aria-hidden="true" />
          Planche
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Diapositive précédente"
            disabled={index === 0}
            onClick={() => setIndex((n) => Math.max(0, n - 1))}
            className="grid size-11 place-items-center rounded-full border border-paper/20 disabled:opacity-30"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1" role="tablist" aria-label="Diapositives">
            {FRAMES.map((frame, i) => (
              <button
                key={frame.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`${frame.id} ${frame.label}`}
                onClick={() => setIndex(i)}
                className="grid h-11 w-6 place-items-center"
              >
                <span
                  className={`block h-2 rounded-full ${i === index ? "w-6 bg-icc" : "w-2 bg-paper/35"}`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Diapositive suivante"
            disabled={index === FRAMES.length - 1}
            onClick={() => setIndex((n) => Math.min(FRAMES.length - 1, n + 1))}
            className="grid size-11 place-items-center rounded-full border border-paper/20 disabled:opacity-30"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs uppercase tracking-widest text-paper/40">← → pour naviguer</p>
      </footer>

      {overview ? (
        <div className="absolute inset-0 z-20 flex flex-col bg-ink/95 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm uppercase tracking-widest text-paper/70">Les 8 planches</p>
            <button
              type="button"
              onClick={() => setOverview(false)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-paper/20 px-4 text-sm uppercase tracking-widest"
            >
              <X className="size-4" aria-hidden="true" />
              Fermer
            </button>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-4 grid-rows-2 gap-4">
            {FRAME_VIEWS.map((View, i) => (
              <button
                key={FRAMES[i].id}
                type="button"
                onClick={() => {
                  setIndex(i);
                  setOverview(false);
                }}
                className={`relative overflow-hidden bg-ink text-left ${
                  i === index ? "ring-2 ring-icc" : "ring-1 ring-paper/15"
                }`}
                aria-label={`Ouvrir ${FRAMES[i].id} ${FRAMES[i].label}`}
              >
                <span className="pointer-events-none absolute inset-0">
                  <Thumb>
                    <View />
                  </Thumb>
                </span>
                <span className="absolute bottom-2 left-2 bg-ink/80 px-2 py-1 text-xs uppercase tracking-widest">
                  {FRAMES[i].id} {FRAMES[i].label}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Thumb({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [scale, setScale] = useState(0.12);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const width = el.getBoundingClientRect().width;
      setScale(width > 0 ? width / 1920 : 0.12);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className="block h-full w-full">
      <span
        className="block origin-top-left"
        style={{ transform: `scale(${scale})`, width: 1920, height: 1080 }}
      >
        {children}
      </span>
    </span>
  );
}
