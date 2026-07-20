import { useMemo } from "react";

const STAR_COUNT = 90;

const Night = () => {
  const stars = useMemo(
    () =>
      Array.from({ length: STAR_COUNT }, (_, i) => ({
        id: i,
        top: Math.random() * 70,
        left: Math.random() * 100,
        size: 1 + Math.random() * 1.8,
        duration: 2 + Math.random() * 3,
        delay: Math.random() * 4,
      })),
    []
  );

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050912 0%, #0F1B2E 60%, #17273F 100%)" }}
    >
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute animate-twinkle rounded-full bg-white"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      <div className="absolute right-[15%] top-[14%] h-24 w-24 sm:h-32 sm:w-32">
        <div
          className="h-full w-full animate-pulse-soft rounded-full"
          style={{
            background: "radial-gradient(circle at 35% 35%, #F8F5EA 0%, #D9D3C2 60%, transparent 78%)",
            boxShadow: "0 0 60px 18px rgba(248,245,234,0.25)",
          }}
        />
        <div
          className="absolute left-[20%] top-[30%] h-3 w-3 rounded-full"
          style={{ background: "rgba(160,155,140,0.35)" }}
        />
        <div
          className="absolute left-[55%] top-[55%] h-4 w-4 rounded-full"
          style={{ background: "rgba(160,155,140,0.3)" }}
        />
      </div>
    </div>
  );
};

export default Night;