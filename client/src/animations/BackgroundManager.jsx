import { useMemo } from "react";
import ClearSky from "./ClearSky.jsx";
import Clouds from "./Clouds.jsx";
import Rain from "./Rain.jsx";
import Snow from "./Snow.jsx";
import Thunderstorm from "./Thunderstorm.jsx";
import Fog from "./Fog.jsx";
import Night from "./Night.jsx";
import { WEATHER_CONDITIONS } from "../utils/constants.js";

const SCENES = {
  [WEATHER_CONDITIONS.CLEAR]: ClearSky,
  [WEATHER_CONDITIONS.CLOUDS]: Clouds,
  [WEATHER_CONDITIONS.RAIN]: Rain,
  [WEATHER_CONDITIONS.SNOW]: Snow,
  [WEATHER_CONDITIONS.THUNDERSTORM]: Thunderstorm,
  [WEATHER_CONDITIONS.FOG]: Fog,
  [WEATHER_CONDITIONS.NIGHT]: Night,
};

const BackgroundManager = ({ condition = WEATHER_CONDITIONS.CLEAR }) => {
  const Scene = useMemo(() => SCENES[condition] || ClearSky, [condition]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ink-950" aria-hidden="true">
      <div key={condition} className="absolute inset-0 animate-fade-in">
        <Scene />
      </div>
    </div>
  );
};

export default BackgroundManager;