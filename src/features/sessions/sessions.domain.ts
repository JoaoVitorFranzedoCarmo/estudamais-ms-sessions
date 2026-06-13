export function calculateEfficiencyIndex(
  score: number | null | undefined,
  durationMinutes: number
): number | null {
  if (score == null || durationMinutes <= 0) {
    return null;
  }

  const durationHours = durationMinutes / 60;
  return Number((score / durationHours).toFixed(2));
}

export function isSessionScoreCritical(score: number | null | undefined): boolean {
  return score != null && score < 6;
}
