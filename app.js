function feetBelow(g) {
  return (g.minor - g.height).toFixed(2);
}

function feetAbove(g) {
  return (g.height - g.minor).toFixed(2);
}

function describe(g) {
  if (g.height === g.minor) {
    return `At ${g.time}, ${g.name}: ${g.height} ft, at flood stage`;
  } else if (g.height > g.minor) {
    return `At ${g.time}, ${g.name}: ${g.height} ft, ${feetAbove(g)} ft above flood stage`;
  } else {
    return `At ${g.time}, ${g.name}: ${g.height} ft, ${feetBelow(g)} ft below flood stage`;
  }
}

const spot = document.querySelector("#trenton");

const url = "https://api.water.noaa.gov/nwps/v1/gauges/tren4";

async function loadGauge() {
  const response = await fetch(url);
  const data = await response.json();

  const gauge = {
    name: "Trenton",
    height: data.status.observed.primary,
    minor: data.flood.categories.minor.stage,
    time: data.status.observed.validTime
  };
  spot.textContent = describe(gauge);
}

loadGauge().catch(error => {
  console.error(error);
  spot.textContent = "Trenton: could not load a reading";
});
