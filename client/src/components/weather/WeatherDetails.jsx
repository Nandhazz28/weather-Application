import HumidityCard from "./HumidityCard.jsx";
import WindCard from "./WindCard.jsx";
import VisibilityCard from "./VisibilityCard.jsx";
import SunriseSunset from "./SunriseSunset.jsx";
import AirQuality from "./AirQuality.jsx";
import UVIndex from "./UVIndex.jsx";

const WeatherDetails = ({ current, airQuality, unit }) => {
  if (!current) return null;

  return (
    <section className="mx-auto w-full">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
        <HumidityCard humidity={current.humidity} />

        <WindCard speed={current.windSpeed} deg={current.windDeg} unit={unit} />

        <VisibilityCard visibility={current.visibility} />

        <SunriseSunset
          sunrise={current.sunrise}
          sunset={current.sunset}
          timezone={current.timezone}
        />

        <AirQuality airQuality={airQuality} />

        <UVIndex uvi={current.uvi} />
      </div>
    </section>
  );
};

export default WeatherDetails;
