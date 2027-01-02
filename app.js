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

async function loadGauge(info, spot) {
  const url = `https://api.water.noaa.gov/nwps/v1/gauges/${info.id}`;
  const response = await fetch(url);
  const data = await response.json();

  const gauge = {
    name: info.name,
    height: data.status.observed.primary,
    minor: data.flood.categories.minor.stage,
    time: data.status.observed.validTime
  };
  spot.textContent = describe(gauge);
}

for (const info of gauges) {
  const spot = document.createElement("li");
  spot.textContent = `${info.name}: loading...`;
  list.append(spot);

  loadGauge(info, spot).catch(error => {
    console.error(error);
    spot.textContent = `${info.name}: could not load a reading`;
  });
}
