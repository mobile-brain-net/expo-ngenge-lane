export function laneSitWords(place: number): string {
  switch (place) {
    case 1:
      return "At the start";
    case 2:
      return "A short way on";
    case 3:
      return "Under the curve";
    case 4:
      return "Past the middle";
    case 5:
      return "Toward the end";
    case 6:
      return "At the far end";
    default:
      return "Further on";
  }
}

export function laneTally(downCount: number): string {
  if (downCount === 0) return "Every stop is lifted";
  if (downCount === 1) return "One stop is still down";
  return `${downCount} stops are still down`;
}
