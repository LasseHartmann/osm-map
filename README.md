# Fieldnotes

A lightweight OpenStreetMap explorer for discovering nearby places and the
small details mapped around you: benches, drinking fountains, public toilets,
parks, bus stops, shops, landmarks, and much more.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web
server, for example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. The app uses Leaflet, OpenStreetMap tiles,
the Overpass API for nearby map features, and Nominatim for place search. On
Vercel, `/api/overpass` routes each nearby search to a regional Overpass
instance and falls back to alternate instances if one is unavailable. For a
local static server, the app uses the primary Overpass instance directly. An
internet connection is required; location search uses the browser's
geolocation permission when requested.

The feature guide is a curated catalog of common OpenStreetMap tags, not an
exhaustive list of every tag in the OpenStreetMap database. Results are queried
within 700–1,200 metres of the map centre depending on zoom; zooming out
refreshes the search with a wider radius. Nearby markers cluster together at
lower zoom levels and separate into red dots as you zoom in. Select a feature
or category, or use **Search this area** after moving the map.
