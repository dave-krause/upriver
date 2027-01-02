function feetBelow(g) {
  return (g.minor - g.height).toFixed(2);
}

function feetAbove(g) {
  return (g.height - g.minor).toFixed(2);
}

function describe(g) {
  if (isMissing(g)) {
    return `${g.name}: no reading`;
  }

  let time = formatTime(g.time);
  if (isStale(g, new Date())) {
    time = `${time} (stale)`;
  }
  if (g.height === g.minor) {
    return `At ${time}, ${g.name}: ${g.height} ft, at flood stage`;
  } else if (g.height > g.minor) {
    return `At ${time}, ${g.name}: ${g.height} ft, ${feetAbove(g)} ft above flood stage`;
  } else {
    return `At ${time}, ${g.name}: ${g.height} ft, ${feetBelow(g)} ft below flood stage`;
  }
}

function formatTime(time) {
  return new Date(time).toLocaleString("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit"
  });
}

function isMissing(g) {
  return g.height === null || g.height <= -999;
}

function hoursOld(g, now) {
  return (now - new Date(g.time)) / (1000 * 60 * 60);
}

function isStale(g, now) {
  return hoursOld(g, now) > 2;
}

const list = document.querySelector("#gauges");
const api = "https://api.water.noaa.gov/nwps/v1/gauges";

function addRow(info) {
  const row = document.createElement("li");
  row.innerHTML = `
    <h2>${info.name}</h2>
    <p class="now">Loading...</p>
    <p class="changes">Loading changes...</p>
    <svg viewBox="0 -2 300 84" width="300" role="img" aria-label="${info.name}, last 3 days">
      <polyline fill="none" stroke="#2a78d6" stroke-width="2" />
    </svg>`;
  list.append(row);
  return row;
}

async function loadGauge(info, row) {
  const response = await fetch(`${api}/${info.id}`);
  const data = await response.json();
  const gauge = {
    name: info.name,
    height: data.status.observed.primary,
    minor: data.flood.categories.minor.stage,
    time: data.status.observed.validTime
  };
  row.querySelector(".now").textContent = describe(gauge);
}

async function loadHistory(info, row) {
  const response = await fetch(`${api}/${info.id}/stageflow/observed`);
  const history = await response.json();
  const readings = cleanReadings(history.data);

  const [one, six, day] = [1, 6, 24].map(h => formatChange(changeOver(readings, h)));
  row.querySelector(".changes").textContent = `1h: ${one}, 6h: ${six}, 24h: ${day}`;

  const last = readings[readings.length - 1];
  const recent = readings.filter(r => r.time >= last.time - 3 * 24 * 60 * 60 * 1000);
  row.querySelector("polyline").setAttribute("points", trendPoints(recent, 300, 80));
}

for (const info of gauges) {
  const row = addRow(info);

  loadGauge(info, row).catch(error => {
    console.error(error);
    row.querySelector(".now").textContent = "Could not load a reading";
  });
  loadHistory(info, row).catch(error => {
    console.error(error);
    row.querySelector(".changes").textContent = "Could not load changes";
  });
}
