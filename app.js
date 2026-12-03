const featureGroups = [
  {
    name: "Essentials",
    icon: "🪑",
    features: [
      ["Bench", "amenity", "bench"],
      ["Drinking water", "amenity", "drinking_water"],
      ["Public toilet", "amenity", "toilets"],
      ["Shelter", "amenity", "shelter"],
      ["Waste bin", "amenity", "waste_basket"],
      ["Recycling point", "amenity", "recycling"],
      ["Water fountain", "amenity", "fountain"],
      ["Post box", "amenity", "post_box"],
      ["Telephone", "amenity", "telephone"],
      ["Defibrillator", "emergency", "defibrillator"],
      ["Bicycle parking", "amenity", "bicycle_parking"],
      ["Public clock", "amenity", "clock"],
    ],
  },
  {
    name: "Food & drink",
    icon: "☕",
    features: [
      ["Cafe", "amenity", "cafe"],
      ["Restaurant", "amenity", "restaurant"],
      ["Fast food", "amenity", "fast_food"],
      ["Pub", "amenity", "pub"],
      ["Bar", "amenity", "bar"],
      ["Ice cream", "amenity", "ice_cream"],
      ["Food court", "amenity", "food_court"],
      ["Bakery", "shop", "bakery"],
      ["Brewery", "craft", "brewery"],
      ["Drinking water tap", "amenity", "water_point"],
    ],
  },
  {
    name: "Shops",
    icon: "🛍️",
    features: [
      ["Supermarket", "shop", "supermarket"],
      ["Convenience store", "shop", "convenience"],
      ["Greengrocer", "shop", "greengrocer"],
      ["Butcher", "shop", "butcher"],
      ["Clothes shop", "shop", "clothes"],
      ["Bookshop", "shop", "books"],
      ["Florist", "shop", "florist"],
      ["Hardware store", "shop", "hardware"],
      ["Bicycle shop", "shop", "bicycle"],
      ["Electronics shop", "shop", "electronics"],
      ["Gift shop", "shop", "gift"],
      ["Hairdresser", "shop", "hairdresser"],
      ["Laundry", "shop", "laundry"],
      ["Market", "amenity", "marketplace"],
      ["Pet shop", "shop", "pet"],
      ["Pharmacy", "amenity", "pharmacy"],
    ],
  },
  {
    name: "Health",
    icon: "✚",
    features: [
      ["Hospital", "amenity", "hospital"],
      ["Clinic", "amenity", "clinic"],
      ["Doctors", "amenity", "doctors"],
      ["Dentist", "amenity", "dentist"],
      ["Veterinary", "amenity", "veterinary"],
      ["Nursing home", "amenity", "nursing_home"],
      ["Social facility", "amenity", "social_facility"],
      ["Optician", "shop", "optician"],
      ["Physiotherapist", "healthcare", "physiotherapist"],
      ["Blood donation", "healthcare", "blood_donation"],
    ],
  },
  {
    name: "Community",
    icon: "🏛️",
    features: [
      ["Library", "amenity", "library"],
      ["Community centre", "amenity", "community_centre"],
      ["Place of worship", "amenity", "place_of_worship"],
      ["Town hall", "amenity", "townhall"],
      ["Post office", "amenity", "post_office"],
      ["Police station", "amenity", "police"],
      ["Fire station", "amenity", "fire_station"],
      ["Courthouse", "amenity", "courthouse"],
      ["Embassy", "amenity", "embassy"],
      ["Childcare", "amenity", "childcare"],
      ["Animal shelter", "amenity", "animal_shelter"],
      ["Prison", "amenity", "prison"],
    ],
  },
  {
    name: "Learning",
    icon: "📚",
    features: [
      ["School", "amenity", "school"],
      ["Kindergarten", "amenity", "kindergarten"],
      ["College", "amenity", "college"],
      ["University", "amenity", "university"],
      ["Driving school", "amenity", "driving_school"],
      ["Music school", "amenity", "music_school"],
      ["Language school", "amenity", "language_school"],
      ["Research institute", "amenity", "research_institute"],
    ],
  },
  {
    name: "Outdoors",
    icon: "🌳",
    features: [
      ["Park", "leisure", "park"],
      ["Playground", "leisure", "playground"],
      ["Garden", "leisure", "garden"],
      ["Dog park", "leisure", "dog_park"],
      ["Nature reserve", "leisure", "nature_reserve"],
      ["Picnic site", "tourism", "picnic_site"],
      ["Swimming pool", "leisure", "swimming_pool"],
      ["Sports centre", "leisure", "sports_centre"],
      ["Pitch / sports field", "leisure", "pitch"],
      ["Stadium", "leisure", "stadium"],
      ["Fitness centre", "leisure", "fitness_centre"],
      ["Golf course", "leisure", "golf_course"],
      ["Skate park", "leisure", "skatepark"],
      ["Marina", "leisure", "marina"],
    ],
  },
  {
    name: "Stay",
    icon: "🛏️",
    features: [
      ["Hotel", "tourism", "hotel"],
      ["Motel", "tourism", "motel"],
      ["Hostel", "tourism", "hostel"],
      ["Guest house", "tourism", "guest_house"],
      ["Camp site", "tourism", "camp_site"],
      ["Caravan site", "tourism", "caravan_site"],
      ["Chalet", "tourism", "chalet"],
      ["Information point", "tourism", "information"],
    ],
  },
  {
    name: "Culture",
    icon: "🎨",
    features: [
      ["Museum", "tourism", "museum"],
      ["Gallery", "tourism", "gallery"],
      ["Attraction", "tourism", "attraction"],
      ["Viewpoint", "tourism", "viewpoint"],
      ["Artwork", "tourism", "artwork"],
      ["Monument", "historic", "monument"],
      ["Memorial", "historic", "memorial"],
      ["Castle", "historic", "castle"],
      ["Ruins", "historic", "ruins"],
      ["Archaeological site", "historic", "archaeological_site"],
      ["Fort", "historic", "fort"],
      ["Wayside cross", "historic", "wayside_cross"],
    ],
  },
  {
    name: "Getting around",
    icon: "🚲",
    features: [
      ["Bus stop", "highway", "bus_stop"],
      ["Train station", "railway", "station"],
      ["Subway station", "railway", "subway_entrance"],
      ["Ferry terminal", "amenity", "ferry_terminal"],
      ["Taxi rank", "amenity", "taxi"],
      ["Bicycle rental", "amenity", "bicycle_rental"],
      ["Car parking", "amenity", "parking"],
      ["Parking entrance", "amenity", "parking_entrance"],
      ["EV charging", "amenity", "charging_station"],
      ["Fuel station", "amenity", "fuel"],
      ["Bicycle repair", "amenity", "bicycle_repair_station"],
      ["Car sharing", "amenity", "car_sharing"],
    ],
  },
  {
    name: "Nature & water",
    icon: "💧",
    features: [
      ["Tree", "natural", "tree"],
      ["Spring", "natural", "spring"],
      ["Waterfall", "waterway", "waterfall"],
      ["Beach", "natural", "beach"],
      ["Cave", "natural", "cave_entrance"],
      ["Peak", "natural", "peak"],
      ["Cliff", "natural", "cliff"],
      ["Wetland", "natural", "wetland"],
      ["Wood / forest", "natural", "wood"],
      ["Stone", "natural", "stone"],
      ["Island", "place", "island"],
      ["Canal", "waterway", "canal"],
    ],
  },
  {
    name: "Services",
    icon: "🧰",
    features: [
      ["Bank", "amenity", "bank"],
      ["ATM", "amenity", "atm"],
      ["Currency exchange", "amenity", "bureau_de_change"],
      ["Coworking space", "office", "coworking"],
      ["Estate agent", "office", "estate_agent"],
      ["Travel agent", "shop", "travel_agency"],
      ["Car rental", "amenity", "car_rental"],
      ["Car wash", "amenity", "car_wash"],
      ["Public bath", "amenity", "public_bath"],
      ["Recycling centre", "amenity", "recycling_centre"],
      ["Funeral home", "shop", "funeral_directors"],
      ["Craft workshop", "craft", "carpenter"],
    ],
  },
];

const allFeatures = featureGroups.flatMap((group) =>
  group.features.map(([label, key, value]) => ({
    label,
    key,
    value,
    group: group.name,
    icon: group.icon,
  })),
);

const state = {
  activeGroup: "All",
  selectedFeature: null,
  results: [],
  markers: [],
  requestController: null,
  center: { lat: 51.5072, lon: -0.1276 },
  radius: 700,
};

const map = L.map("map", { zoomControl: false, scrollWheelZoom: true }).setView(
  [state.center.lat, state.center.lon],
  15,
);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "",
}).addTo(map);
L.control.zoom({ position: "bottomright" }).addTo(map);
const markerLayer = L.layerGroup().addTo(map);

const invalidateMapSize = () => {
  map.invalidateSize({ pan: false, debounceMoveend: true });
};
if ("ResizeObserver" in window) {
  const mapSizeObserver = new ResizeObserver(invalidateMapSize);
  mapSizeObserver.observe(document.querySelector("#map"));
} else {
  window.addEventListener("resize", invalidateMapSize);
}
window.visualViewport?.addEventListener("resize", () => {
  invalidateMapSize();
});
window.addEventListener("orientationchange", () => {
  window.setTimeout(invalidateMapSize, 250);
});
window.addEventListener("pageshow", () => {
  invalidateMapSize();
});

const elements = {
  catalog: document.querySelector("#catalog-list"),
  catalogCount: document.querySelector("#catalog-count"),
  categoryTabs: document.querySelector("#category-tabs"),
  featureSearch: document.querySelector("#feature-search"),
  resultCount: document.querySelector("#result-count"),
  resultContext: document.querySelector("#result-context"),
  results: document.querySelector("#result-list"),
  placeSearch: document.querySelector("#place-search"),
  placeInput: document.querySelector("#place-input"),
  locateButton: document.querySelector("#locate-button"),
  searchAreaButton: document.querySelector("#search-area-button"),
  mapCaption: document.querySelector("#map-caption"),
  searchRadiusNote: document.querySelector("#search-radius-note"),
};

function renderTabs() {
  const fragment = document.createDocumentFragment();
  ["All", ...featureGroups.map((group) => group.name)].forEach((name) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-tab${state.activeGroup === name ? " is-active" : ""}`;
    button.textContent = name;
    button.setAttribute("aria-pressed", String(state.activeGroup === name));
    button.addEventListener("click", () => {
      state.activeGroup = name;
      state.selectedFeature = null;
      renderTabs();
      renderCatalog();
      searchNearby();
    });
    fragment.append(button);
  });
  elements.categoryTabs.replaceChildren(fragment);
}

function renderCatalog() {
  const query = elements.featureSearch.value.trim().toLowerCase();
  const filtered = allFeatures.filter((feature) => {
    const matchesGroup = state.activeGroup === "All" || feature.group === state.activeGroup;
    const matchesSearch =
      !query ||
      feature.label.toLowerCase().includes(query) ||
      feature.value.replaceAll("_", " ").includes(query) ||
      feature.key.includes(query);
    return matchesGroup && matchesSearch;
  });
  elements.catalogCount.textContent = `${filtered.length} ${filtered.length === 1 ? "type" : "types"}`;
  if (!filtered.length) {
    elements.catalog.replaceChildren(makeText("p", "No features match that search.", "catalog-empty"));
    return;
  }

  const fragment = document.createDocumentFragment();
  filtered.forEach((feature) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `feature-row${state.selectedFeature?.value === feature.value && state.selectedFeature?.key === feature.key ? " is-selected" : ""}`;
    button.setAttribute("aria-label", `Find nearby ${feature.label.toLowerCase()}s`);

    const icon = makeText("span", feature.icon, "feature-emoji");
    icon.setAttribute("aria-hidden", "true");
    const copy = document.createElement("span");
    copy.className = "feature-copy";
    copy.append(
      makeText("span", feature.label, "feature-name"),
      makeText("span", `${feature.group} · ${feature.key}=${feature.value}`, "feature-tag"),
    );
    button.append(icon, copy, makeText("span", "›", "feature-arrow"));
    button.addEventListener("click", () => {
      state.selectedFeature = feature;
      state.activeGroup = feature.group;
      renderTabs();
      renderCatalog();
      searchNearby();
    });
    fragment.append(button);
  });
  elements.catalog.replaceChildren(fragment);
}

function makeText(tag, text, className) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function buildQuery() {
  const center = map.getCenter();
  state.center = { lat: center.lat, lon: center.lng };
  const features = state.selectedFeature
    ? [state.selectedFeature]
    : allFeatures.filter((feature) => state.activeGroup === "All" || feature.group === state.activeGroup);
  const byKey = new Map();
  features.forEach((feature) => {
    if (!byKey.has(feature.key)) byKey.set(feature.key, new Set());
    byKey.get(feature.key).add(feature.value);
  });

  const selectors = [...byKey.entries()]
    .map(([key, values]) => {
      const regex = [...values].map(escapeRegex).join("|");
      return `nwr(around:${state.radius},${center.lat},${center.lng})["${key}"~"^(${regex})$"];`;
    })
    .join("\n");
  return `[out:json][timeout:25];(${selectors});out center tags;`;
}

function radiusForZoom(zoom) {
  return Math.min(1200, 700 + Math.max(0, 15 - Math.floor(zoom)) * 150);
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function fetchNearbyFeatures(query, signal) {
  let response;
  try {
    response = await fetch("/api/overpass", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
      signal,
    });
  } catch (error) {
    if (signal.aborted) throw error;
    return fetchFromPublicOverpass(query, signal);
  }

  if ([404, 405, 501].includes(response.status)) {
    return fetchFromPublicOverpass(query, signal);
  }
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Nearby search is unavailable (${response.status}).`);
  }
  return response.json();
}

async function fetchFromPublicOverpass(query, signal) {
  const response = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
    body: `data=${encodeURIComponent(query)}`,
    signal,
  });
  if (!response.ok) {
    throw new Error(`Nearby search is temporarily unavailable (${response.status}). Please try again.`);
  }
  return response.json();
}

async function searchNearby() {
  window.clearTimeout(zoomSearchTimer);
  state.requestController?.abort();
  const controller = new AbortController();
  state.requestController = controller;
  state.radius = radiusForZoom(map.getZoom());
  elements.searchAreaButton.disabled = true;
  elements.resultCount.textContent = "…";
  elements.resultContext.textContent = state.selectedFeature
    ? `${state.selectedFeature.label} · ${formatDistance(state.radius)} radius`
    : `${state.activeGroup === "All" ? "All catalogued features" : state.activeGroup} · ${formatDistance(state.radius)} radius`;
  elements.searchRadiusNote.textContent = `OpenStreetMap contributors · Results within ${formatDistance(state.radius)}`;
  elements.results.replaceChildren(
    makeText("p", "Searching OpenStreetMap nearby…", "loading-state"),
  );
  const center = map.getCenter();
  state.center = { lat: center.lat, lon: center.lng };
  elements.mapCaption.textContent = `${center.lat.toFixed(4)}, ${center.lng.toFixed(4)}`;

  try {
    const data = await fetchNearbyFeatures(buildQuery(), controller.signal);
    if (controller.signal.aborted) return;
    state.results = (data.elements || [])
      .filter((element) => element.type === "node" || element.center)
      .map((element) => {
        const tags = element.tags || {};
        const position = element.type === "node" ? element : element.center;
        const feature = allFeatures.find((item) => tags[item.key] === item.value);
        return {
          id: `${element.type}/${element.id}`,
          lat: position.lat,
          lon: position.lon,
          name: tags.name || tags.brand || feature?.label || "Unnamed place",
          type: feature?.label || describeTags(tags),
          tags,
          distance: distanceMeters(center.lat, center.lng, position.lat, position.lon),
        };
      })
      .sort((a, b) => a.distance - b.distance);
    updateMarkers();
    renderResults();
  } catch (error) {
    if (error.name === "AbortError") return;
    elements.resultCount.textContent = "!";
    elements.results.replaceChildren(
      makeText("p", `${error.message} Try again in a moment.`, "error-state"),
    );
  } finally {
    if (state.requestController === controller) {
      state.requestController = null;
      elements.searchAreaButton.disabled = false;
    }
  }
}

function describeTags(tags) {
  const known = ["amenity", "shop", "leisure", "tourism", "historic", "natural", "public_transport", "railway"];
  const key = known.find((candidate) => tags[candidate]);
  return key ? `${key.replaceAll("_", " ")} · ${tags[key].replaceAll("_", " ")}` : "OpenStreetMap feature";
}

function distanceMeters(lat1, lon1, lat2, lon2) {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const dLat = radians(lat2 - lat1);
  const dLon = radians(lon2 - lon1);
  const value =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(radians(lat1)) * Math.cos(radians(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function formatDistance(meters) {
  return meters < 1000 ? `${Math.round(meters)} m` : `${(meters / 1000).toFixed(1)} km`;
}

function renderResults() {
  const query = elements.featureSearch.value.trim().toLowerCase();
  const filtered = state.results.filter((result) =>
    !query || `${result.name} ${result.type}`.toLowerCase().includes(query),
  );
  elements.resultCount.textContent = String(state.results.length);
  if (!filtered.length) {
    const message = state.results.length
      ? "No nearby places match that search."
      : "Nothing found in this area. Try another feature or move the map.";
    elements.results.replaceChildren(makeText("p", message, "empty-state"));
    return;
  }

  const fragment = document.createDocumentFragment();
  filtered.slice(0, 100).forEach((result) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "result-row";
    const icon = makeText("span", "⌖", "result-icon");
    icon.setAttribute("aria-hidden", "true");
    const info = document.createElement("span");
    info.className = "result-info";
    info.append(
      makeText("span", result.name, "result-name"),
      makeText("span", result.type, "result-type"),
    );
    button.append(icon, info, makeText("span", formatDistance(result.distance), "result-distance"));
    button.addEventListener("click", () => focusResult(result));
    fragment.append(button);
  });
  if (filtered.length > 100) {
    fragment.append(makeText("p", `Showing the closest 100 of ${filtered.length} places.`, "catalog-empty"));
  }
  elements.results.replaceChildren(fragment);
}

function updateMarkers() {
  markerLayer.clearLayers();
  const zoom = map.getZoom();
  const groups = new Map();
  const results = state.results.slice(0, 1200);
  results.forEach((result) => {
    const point = map.project([result.lat, result.lon], zoom);
    const key = zoom >= 17 ? result.id : `${Math.floor(point.x / 48)}:${Math.floor(point.y / 48)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(result);
  });

  state.markers = [];
  groups.forEach((group) => {
    const isCluster = group.length > 1;
    const lat = group.reduce((sum, result) => sum + result.lat, 0) / group.length;
    const lon = group.reduce((sum, result) => sum + result.lon, 0) / group.length;
    const marker = L.marker([lat, lon], {
      icon: L.divIcon({
        className: isCluster ? "map-cluster-icon" : "map-point-icon",
        html: isCluster
          ? `<span class="map-cluster-dot">${group.length}</span>`
          : '<span class="map-marker"></span>',
        iconSize: isCluster ? [34, 34] : [18, 18],
        iconAnchor: isCluster ? [17, 17] : [9, 9],
      }),
    }).addTo(markerLayer);
    if (isCluster) {
      marker.on("click", () => {
        const bounds = L.latLngBounds(group.map((result) => [result.lat, result.lon]));
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: Math.min(17, zoom + 3) });
      });
      return;
    }

    const result = group[0];
    state.markers.push(marker);
    const popup = document.createElement("div");
    popup.append(
      makeText("div", result.name, "popup-title"),
      makeText("div", result.type, "popup-detail"),
    );
    marker.bindPopup(popup);
    marker.on("click", () => highlightResult(result.id));
  });
}

function highlightResult(id) {
  const rows = [...elements.results.querySelectorAll(".result-row")];
  const result = state.results.find((item) => item.id === id);
  if (!result) return;
  const matchingRow = rows.find((row) => row.querySelector(".result-name")?.textContent === result.name);
  matchingRow?.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function focusResult(result) {
  map.flyTo([result.lat, result.lon], Math.max(map.getZoom(), 17), { duration: 0.5 });
  const marker = state.markers.find((item) => {
    const position = item.getLatLng();
    return position.lat === result.lat && position.lng === result.lon;
  });
  marker?.openPopup();
}

elements.featureSearch.addEventListener("input", () => {
  renderCatalog();
  renderResults();
});

elements.searchAreaButton.addEventListener("click", searchNearby);

let zoomSearchTimer;
map.on("zoomend", () => {
  window.clearTimeout(zoomSearchTimer);
  updateMarkers();
  if (radiusForZoom(map.getZoom()) === state.radius) return;
  zoomSearchTimer = window.setTimeout(searchNearby, 350);
});

elements.placeSearch.addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = elements.placeInput.value.trim();
  if (!query) return;
  elements.placeInput.disabled = true;
  try {
    const url = new URL("https://nominatim.openstreetmap.org/search");
    url.search = new URLSearchParams({ q: query, format: "jsonv2", limit: "1" }).toString();
    const response = await fetch(url, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Place search is unavailable. Please try again.");
    const [place] = await response.json();
    if (!place) throw new Error("No matching place found.");
    const lat = Number(place.lat);
    const lon = Number(place.lon);
    map.flyTo([lat, lon], 15, { duration: 0.65 });
    await searchNearby();
    elements.mapCaption.textContent = place.display_name.split(",").slice(0, 2).join(",");
  } catch (error) {
    elements.mapCaption.textContent = error.message;
  } finally {
    elements.placeInput.disabled = false;
  }
});

elements.locateButton.addEventListener("click", () => {
  if (!navigator.geolocation) {
    elements.mapCaption.textContent = "Location is not available in this browser.";
    return;
  }
  elements.locateButton.disabled = true;
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      map.flyTo([coords.latitude, coords.longitude], 16, { duration: 0.65 });
      elements.locateButton.disabled = false;
      searchNearby().then(() => {
        elements.mapCaption.textContent = "Your location";
      });
    },
    (error) => {
      elements.mapCaption.textContent = error.code === error.PERMISSION_DENIED
        ? "Location permission was denied."
        : "Could not determine your location.";
      elements.locateButton.disabled = false;
    },
    { enableHighAccuracy: true, timeout: 10000 },
  );
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    elements.featureSearch.focus();
  }
});

renderTabs();
renderCatalog();
searchNearby();
