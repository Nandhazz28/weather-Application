const toLocationDate = (unixSeconds, timezoneOffsetSeconds = 0) =>
  new Date((unixSeconds + timezoneOffsetSeconds) * 1000);

export const formatTime = (unixSeconds, timezoneOffsetSeconds = 0) => {
  if (!unixSeconds) return "--:--";
  const date = toLocationDate(unixSeconds, timezoneOffsetSeconds);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  });
};

export const formatHour = (unixSeconds, timezoneOffsetSeconds = 0) => {
  if (!unixSeconds) return "--";
  const date = toLocationDate(unixSeconds, timezoneOffsetSeconds);
  return date.toLocaleTimeString("en-US", { hour: "numeric", hour12: true, timeZone: "UTC" });
};

export default formatTime;