export function formatBookingDate(isoString) {
  const date = new Date(isoString);
  const day = date.getDate();
  const month = date.toLocaleString('default', { month: 'short' }); // e.g., Feb
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}
