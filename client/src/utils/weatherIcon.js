export const getWeatherIconKey = (conditionId) => {
  const id = Number(conditionId);

  if (Number.isNaN(id)) return "cloud";

  if (id >= 200 && id < 300) return "thunderstorm";
  if (id >= 300 && id < 400) return "drizzle";
  if (id >= 500 && id < 600) return "rain";
  if (id >= 600 && id < 700) return "snow";
  if (id >= 700 && id < 800) return "fog";
  if (id === 800) return "clear";
  if (id > 800 && id < 900) return "cloud";

  return "cloud";
};

export default getWeatherIconKey;
