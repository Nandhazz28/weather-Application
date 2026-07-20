const ClearSky = () => (
  <div
    className="absolute inset-0"
    style={{ background: "linear-gradient(180deg, #3E86C4 0%, #7FB6E6 45%, #FCE7B0 100%)" }}
  >
    <div className="absolute left-1/2 top-[18%] -translate-x-1/2">
      <div className="relative h-40 w-40 sm:h-52 sm:w-52">
        <div
          className="absolute inset-[-60%] animate-spin-slow opacity-40"
          style={{
            background:
              "repeating-conic-gradient(from 0deg, #FFE9AE 0deg 6deg, transparent 6deg 18deg)",
            borderRadius: "9999px",
          }}
        />
        <div
          className="absolute inset-0 animate-pulse-soft rounded-full"
          style={{
            background: "radial-gradient(circle at 50% 50%, #FFF7DD 0%, #FFDD80 55%, transparent 75%)",
            boxShadow: "0 0 120px 40px rgba(255,221,128,0.55)",
          }}
        />
      </div>
    </div>

    {/* distant haze near the horizon */}
    <div
      className="absolute inset-x-0 bottom-0 h-1/3"
      style={{ background: "linear-gradient(180deg, transparent, rgba(255,240,210,0.35))" }}
    />
  </div>
);

export default ClearSky;