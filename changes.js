function cleanReadings(raw) {
  return raw
    .filter(r => r.primary !== null && r.primary > -999)
    .map(r => ({ time: new Date(r.validTime), height: r.primary }));
}

function readingAt(readings, target) {
  let best = null;
  for (const r of readings) {
    const gap = Math.abs(r.time - target);
    if (gap <= 30 * 60 * 1000 && (best === null || gap < Math.abs(best.time - target))) {
      best = r;
    }
  }
  return best;
}

function changeOver(readings, hours) {
  if (readings.length === 0) {
    return null;
  }

  const latest = readings[readings.length - 1];
  const target = latest.time - hours * 60 * 60 * 1000;
  const earlier = readingAt(readings, target);

  if (earlier === null) {
    return null;
  }
  return latest.height - earlier.height;
}

function formatChange(change) {
  if (change === null) {
    return "no data"
  } else if (change > 0) {
    return `+${change.toFixed(2)} ft`
  } else {
    return `${change.toFixed(2)} ft`
  }
}
