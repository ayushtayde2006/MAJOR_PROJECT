const DEFAULT_COORDINATES = [77.209, 28.6139];

async function geocodeLocation(query) {
    const token = process.env.MAP_TOKEN;
    if (!token || !query || !query.trim()) {
        return {
            type: "Point",
            coordinates: DEFAULT_COORDINATES,
        };
    }

    try {
        const url = `https://api.maptiler.com/geocoding/${encodeURIComponent(query.trim())}.json?key=${encodeURIComponent(token)}&limit=1`;
        const response = await fetch(url);
        if (!response.ok) {
            return {
                type: "Point",
                coordinates: DEFAULT_COORDINATES,
            };
        }

        const data = await response.json();
        const feature = data && Array.isArray(data.features) ? data.features[0] : null;
        if (feature && feature.geometry && Array.isArray(feature.geometry.coordinates)) {
            return {
                type: "Point",
                coordinates: feature.geometry.coordinates,
            };
        }
    } catch (err) {
        console.log("Geocoding fallback used:", err.message);
    }

    return {
        type: "Point",
        coordinates: DEFAULT_COORDINATES,
    };
}

module.exports = geocodeLocation;
