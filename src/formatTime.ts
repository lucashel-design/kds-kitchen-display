export function formatWaitingTime(createdAt: number, now: number): string {
  const durationSeconds = Math.floor((now - createdAt) / 1000);
  const minutes = Math.floor(durationSeconds / 60);
  const spare = durationSeconds % 60;
  let seconds = `${spare}`;

  if (spare < 10) {
    seconds = `0${spare}`;
  }
  const duration = `${minutes}:${seconds}`;
  return duration;
}
