import { useEffect, useRef } from "react";

const DROP_COUNT = 180;

// Canvas-based rain: cheap per-frame cost even with a couple hundred drops,
// which keeps this smooth at 60fps compared to animating that many DOM nodes.
const Rain = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const drops = Array.from({ length: DROP_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: 12 + Math.random() * 16,
      speed: 6 + Math.random() * 8,
      opacity: 0.15 + Math.random() * 0.35,
    }));

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(200,220,240,0.3)";
      drops.forEach((d) => {
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 2, d.y + d.length);
        ctx.stroke();
      });
    };

    if (prefersReducedMotion) {
      drawStatic();
      return () => window.removeEventListener("resize", handleResize);
    }

    let raf;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      drops.forEach((d) => {
        ctx.strokeStyle = `rgba(200,220,240,${d.opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 3, d.y + d.length);
        ctx.stroke();

        d.y += d.speed;
        d.x -= 0.6;
        if (d.y > height) {
          d.y = -d.length;
          d.x = Math.random() * width;
        }
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #3A4652 0%, #232C36 100%)" }}>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
};

export default Rain;