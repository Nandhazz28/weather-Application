import { useMemo } from "react";

const CLOUD_COUNT = 6;

const CloudShape = ({ top, scale, duration, delay, opacity }) => (
  <div
    className="absolute animate-drift"
    style={{ top: `${top}%`, left: "-20%", animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
  >
    <div
      className="relative"
      style={{ transform: `scale(${scale})`, opacity, filter: "blur(1px)" }}
    >
      <div className="h-10 w-32 rounded-full bg-white/80" />
      <div className="absolute -top-4 left-4 h-12 w-16 rounded-full bg-white/80" />
      <div className="absolute -top-3 left-16 h-10 w-20 rounded-full bg-white/80" />
    </div>
  </div>
);

// Layered clouds drifting at different speeds/depths for a soft parallax effect.
const Clouds = () => {
  const clouds = useMemo(
    () =>
      Array.from({ length: CLOUD_COUNT }, (_, i) => ({
        id: i,
        top: 8 + i * 12 + Math.random() * 6,
        scale: 0.6 + Math.random() * 1.1,
        duration: 50 + Math.random() * 40,
        delay: -Math.random() * 60,
        opacity: 0.4 + Math.random() * 0.4,
      })),
    []
  );

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #64798D 0%, #93A6B6 55%, #C7D2D9 100%)" }}
    >
      {clouds.map((c) => (
        <CloudShape key={c.id} {...c} />
      ))}
    </div>
  );
};

export default Clouds;