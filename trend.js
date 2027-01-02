function trendPoints(readings, width, height) {
  if (readings.length < 2) {
    return "";
  }

  const heights = readings.map(r => r.height);
  const low = Math.min(...heights);
  const range = Math.max(Math.max(...heights) - low, 1);

  const start = readings[0].time;
  const end = readings[readings.length - 1].time;

  return readings.map(r => {
    const x = (r.time - start) / (end - start) * width;
    const y = height - (r.height - low) / range * height;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
}
