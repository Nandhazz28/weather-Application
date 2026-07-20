const toLocationDate = (unixSeconds, timezoneOffsetSeconds = 0) =>
  new Date((unixSeconds + timezoneOffsetSeconds) * 1000);

export const formatDayLabel = (unixSeconds, timezoneOffsetSeconds = 0) => {
  if (!unixSeconds) return "--";
  const date = toLocationDate(unixSeconds, timezoneOffsetSeconds);
  return date.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
};

export const formatFullDate = (unixSeconds, timezoneOffsetSeconds = 0) => {
  if (!unixSeconds) return "--";
  const date = toLocationDate(unixSeconds, timezoneOffsetSeconds);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
};

export const formatDateStringLabel = (dateString) => {
  if (!dateString) return "--";
  const date = new Date(`${dateString}T00:00:00Z`);
  return date.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
};

export default formatDayLabel;