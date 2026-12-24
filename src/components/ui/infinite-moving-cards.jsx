// Aceternity "Infinite Moving Cards" adapted to this codebase: converted
// TSX→JSX (no TypeScript here), "use client" dropped (Vite, not Next), and
// the imperative cloneNode/addAnimation effect replaced by rendering the
// items twice declaratively — same seamless -50% loop, but StrictMode-safe
// and no setState-in-effect. Speed/direction are inline CSS vars consumed by
// the `animate-scroll` utility registered in index.css (@theme).
import { cn } from "@/lib/utils";

const DURATIONS = { fast: "20s", normal: "40s", slow: "80s" };

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
  renderItem,
}) => {
  return (
    <div
      className={cn(
        "scroller relative z-20 w-full max-w-7xl overflow-hidden [contain:paint] [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className,
      )}
      style={{
        "--animation-duration": DURATIONS[speed] ?? DURATIONS.fast,
        "--animation-direction": direction === "left" ? "normal" : "reverse",
      }}
    >
      <ul
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4 animate-scroll motion-reduce:[animation-play-state:paused]",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
      >
        {[0, 1].map((copy) =>
          items.map((item, idx) => (
            <li
              key={`${copy}-${item.name ?? idx}`}
              aria-hidden={copy === 1 || undefined}
              className="shrink-0"
            >
              {renderItem(item)}
            </li>
          )),
        )}
      </ul>
    </div>
  );
};
