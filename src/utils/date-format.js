export const formatDate = (date) => {
  if (!date || date.startsWith("0001")) {
    return "-";
  }

  const formattedDate = new Date(date);

  if (isNaN(formattedDate.getTime())) {
    return "-";
  }

  return formattedDate.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};
