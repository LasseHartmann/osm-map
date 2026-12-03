const queryPattern =
  /^\[out:json\]\[timeout:25\];\((?:nwr\(around:(?:700|850|1000|1150|1200),-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?\)\["(?:amenity|shop|craft|healthcare|emergency|leisure|tourism|historic|highway|railway|natural|waterway|place|office)"~"\^\([a-z0-9_|]+\)\$"\];\s*)+\);out center tags;$/;

function getRegionalEndpoint(latitude, longitude) {
  if (latitude >= -60 && latitude <= 13 && longitude >= -85 && longitude <= -30) {
    return "api-sa";
  }
  if (latitude > 13 && latitude <= 33 && longitude >= -120 && longitude <= -50) {
    return "api-ca";
  }
  if (latitude > 33 && longitude >= -170 && longitude <= -50) {
    return "api-na";
  }
  if (latitude >= -55 && latitude < 0 && longitude >= 110 && longitude <= 180) {
    return "api-oc";
  }
  if (latitude >= 12 && latitude < 45 && longitude >= 25 && longitude < 65) {
    return "api-as";
  }
  if (
    latitude >= -35 &&
    latitude < 37 &&
    longitude >= -20 &&
    longitude <= 52
  ) {
    return "api-af";
  }
  if (longitude >= 40 && longitude <= 180 && latitude >= -10) {
    return "api-as";
  }
  return "api";
}

module.exports = async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const query = request.body?.query;
  if (typeof query !== "string" || query.length > 16000 || !queryPattern.test(query)) {
    return response.status(400).json({ error: "Invalid nearby-search query." });
  }

  const selectors = [
    ...query.matchAll(/nwr\(around:(\d+),(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)\)/g),
  ];
  const [radius, latitude, longitude] = selectors[0].slice(1).map(Number);
  const sameSearchArea = selectors.every((selector) =>
    selector[1] === selectors[0][1] &&
    selector[2] === selectors[0][2] &&
    selector[3] === selectors[0][3],
  );
  if (
    selectors.length > 20 ||
    !sameSearchArea ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return response.status(400).json({ error: "Invalid nearby-search area." });
  }
  const regionalEndpoint = getRegionalEndpoint(latitude, longitude);
  const endpoints = [
    `https://ovp.dresel.systems/${regionalEndpoint}/interpreter`,
    "https://maps.vk.com/osm/tools/overpass/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
  ];

  for (const endpoint of endpoints) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 18000);
    try {
      const upstream = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
          "User-Agent": "Fieldnotes/1.0 (OpenStreetMap explorer)",
        },
        body: new URLSearchParams({ data: query }),
        signal: controller.signal,
      });
      if (!upstream.ok) continue;

      const data = await upstream.json();
      if (!Array.isArray(data.elements)) continue;

      response.setHeader("Cache-Control", "public, s-maxage=30, stale-while-revalidate=30");
      return response.status(200).json(data);
    } catch {
      continue;
    } finally {
      clearTimeout(timeout);
    }
  }

  return response.status(503).json({
    error: "Nearby search is temporarily unavailable. Please try again in a moment.",
  });
};
