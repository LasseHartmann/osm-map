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
the Overpass API for nearby map features, and Nominatim for place search. It
needs an internet connection; location search uses the browser's geolocation
permission when requested.

The feature guide is a curated catalog of common OpenStreetMap tags, not an
exhaustive list of every tag in the OpenStreetMap database. Results are queried
within 700 metres of the map centre. Select a feature or category, or use
**Search this area** after moving the map.
