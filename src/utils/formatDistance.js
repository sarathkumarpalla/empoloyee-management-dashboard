export function formatDistance(value) {
  if (typeof value !== 'number') {
    return value;
  }

  return `${value.toFixed(1)} miles`;
}
