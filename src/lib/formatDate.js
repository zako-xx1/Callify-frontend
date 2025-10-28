export function formatDateWithTimezone(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  
  const tzOffset = date.getTimezoneOffset();
  const tzOffsetHours = Math.abs(Math.floor(tzOffset / 60));
  const tzOffsetMinutes = Math.abs(tzOffset % 60);
  const tzSign = tzOffset <= 0 ? '+' : '-';
  
  // Format the timezone offset
  const tzFormatted = `${tzSign}${String(tzOffsetHours).padStart(2, '0')}:${String(tzOffsetMinutes).padStart(2, '0')}`;
  
  // Return formatted date
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${tzFormatted}`;
}