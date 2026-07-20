const HumidityCard = ({ humidity }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md ">
    <p className="font-mono text-xs uppercase tracking-wider text-mist-400 ">Humidity</p>
    <p className="mt-2 font-mono text-2xl text-parchment-050">
      {humidity ?? "--"}<span className="text-sm text-mist-400">%</span>
    </p>
    <div className="mt-3 h-1.5 w-full rounded-full bg-white/10">
      <div
        className="h-1.5 rounded-full bg-sky-500 transition-all duration-700"
        style={{ width: `${humidity ?? 0}%` }}
      />
    </div>
  </div>
);

export default HumidityCard;
