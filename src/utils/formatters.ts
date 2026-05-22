export function formatChartValue(value: number): string {
  return `${(value / 1000).toFixed(0)}k`;
}
