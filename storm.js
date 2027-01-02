async function drawStorm() {
  const response = await fetch("data/storm/tren4.json");
  const file = await response.json();

  const from = new Date("2026-12-24T05:00:00Z");
  const to = new Date("2026-12-31T05:00:00Z");
  const readings = cleanReadings(file.observed.data)
    .filter(r => r.time >= from && r.time < to);

  const line = document.querySelector("#line");
  line.setAttribute("points", trendPoints(readings, 300, 80));

  const heights = readings.map(r => r.height);
  const low = Math.min(...heights);
  const high = Math.max(...heights);
  document.querySelector("#summary").textContent = `Low ${low.toFixed(2)} ft, high ${high.toFixed(2)} ft`;
}

drawStorm().catch(error => console.error(error));
