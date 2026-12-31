# Upriver (working title)

A phone-first web app that shows every main stem Delaware River gauge from
Trenton upstream, on a map and in one combined view, so during heavy rain I can
see a rise coming before it reaches my downstream gauge.

## Gauges, upstream to downstream (NWS id, minor flood stage)
1.  Lordville               ldvn6   20 ft
2.  Callicoon               ccrn6   12 ft
3.  Barryville              bryn6   17 ft
4.  Matamoras/Port Jervis   mtmp1   18 ft
5.  Montague                mtgn4   25 ft
6.  Tocks Island            tksn4   21 ft
7.  Belvidere               bvdn4   22 ft
8.  Easton                  estn4   22 ft
9.  Riegelsville            rgln4   22 ft
10. Frenchtown              fren4   16 ft
11. Stockton                stkn4   18 ft
12. New Hope/Lambertville   nhpp1   13 ft
13. Washington Crossing     wasn4   16 ft
14. Trenton                 tren4   20 ft
Read flood stages and coordinates from the API. The stages above are for
checking. Keep the gauge list in one file so it is easy to change.

## Views
1. Map (opening view): all 14 gauges at their real locations.
   - Each marker shows rising, falling, steady, stale or missing, using shape
     as well as color, plus the change over 6 hours.
   - Flood category is shown separately from trend.
   - Tap a marker for current height, change, distance below flood stage,
     reading time and a small trend line.
   - If the map background fails to load, the markers and River view still work.
2. River: 14 rows in river order. Each shows current height, change over 1, 6
   and 24 hours, a small trend line, distance below flood stage and reading time.
3. Compare: one chart showing change in feet since the start of the window
   (24h, 3d, 7d). Start with my gauge and the four above it. Tap to add or
   remove any gauge.
4. Ahead: pick my gauge. Shift each upstream line by its estimated travel time
   to show what may be coming. Show the official NWS forecast beside it.

## Rules
- Raw heights are not comparable between gauges. Compare change, or distance
  to flood stage.
- Estimate travel time from past rises by matching peaks. Show it as a range
  with the number of events behind it. Never invent one.
- My estimate is labeled as an estimate. The NWS forecast always appears with it.
- A reading over 2 hours old is marked stale and never shown as steady.
- A missing gauge stays visible as missing.
- Always state: not a flood warning, follow NWS alerts. Local rain and
  tributaries can raise the river downstream first.

## Data
- https://api.water.noaa.gov/nwps/v1/gauges/{id}
  status, flood stages, latitude, longitude
- https://api.water.noaa.gov/nwps/v1/gauges/{id}/stageflow
  history
- Values of -999 and -9999 mean missing.
- Confirm where the forecast series lives in the response.
- History files are large. Load current status for all gauges first, and
  history only when a view needs it.
- Test whether a browser can call the API directly. If so, use live data.
  If not, a scheduled GitHub Action runs a Python script that saves it to JSON.
- Map: Leaflet with OpenStreetMap tiles. Show the required attribution and
  follow the tile usage policy.
- data/storm/ holds saved history from December 2026 for testing.

## Not yet
Rainfall, tributaries such as the Lehigh, alerts, accounts, iOS.
