import { useEffect, useRef, useState } from "react";
import Rain from "./Rain.jsx";

const Thunderstorm = () => {
  const [flash, setFlash] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return undefined;

    const scheduleFlash = () => {
      const delay = 3000 + Math.random() * 6000;
      timeoutRef.current = setTimeout(() => {
        setFlash(true);
        setTimeout(() => setFlash(false), 180);
        scheduleFlash();
      }, delay);
    };
    scheduleFlash();

    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #171C24 0%, #0E1218 100%)" }}>
      <Rain />
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-150"
        style={{
          background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.85), transparent 60%)",
          opacity: flash ? 1 : 0,
        }}
      />
    </div>
  );
};

export default Thunderstorm;