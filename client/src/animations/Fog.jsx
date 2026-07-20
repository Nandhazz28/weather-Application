import { useMemo } from "react";

const BAND_COUNT = 5;

// Layered translucent bands drifting slowly at different speeds/opacities
// to suggest rolling fog without any per-frame JS.
const Fog = () => {
  const bands = useMemo(
    () =>
      Array.from({ length: BAND_COUNT }, (_, i) => ({
        id: i,
        top: 10 + i * 18,
        duration: 40 + i * 15,
        delay: -i * 10,
        opacity: 0.25 + (i % 3) * 0.1,
        height: 60 + Math.random() * 40,
      })),
    []
  );

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #7C858D 0%, #9DA6AC 55%, #C3CACE 100%)" }}
    >
      {bands.map((b) => (
        <div
          key={b.id}
          className="absolute animate-drift"
          style={{
            top: `${b.top}%`,
            left: "-25%",
            width: "150%",
            height: `${b.height}px`,
            background: `rgba(255,255,255,${b.opacity})`,
            filter: "blur(20px)",
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default Fog;