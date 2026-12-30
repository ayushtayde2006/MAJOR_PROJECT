(() => {
    const mapContainer = document.getElementById("map");
    if (!mapContainer) return;

    const mapToken = window.mapToken;
    const listingData = window.listingData || {};
    const coordinates =
        Array.isArray(listingData.coordinates) && listingData.coordinates.length === 2
            ? listingData.coordinates
            : [77.209, 28.6139];

    if (!mapToken || typeof maptilersdk === "undefined") {
        mapContainer.classList.add("map-placeholder");
        mapContainer.textContent = "Map preview requires a MapTiler API key (MAP_TOKEN) in .env.";
        return;
    }

    maptilersdk.config.apiKey = mapToken;

    const map = new maptilersdk.Map({
        container: "map",
        style: maptilersdk.MapStyle.STREETS,
        center: coordinates,
        zoom: 9,
    });

    const popup = new maptilersdk.Popup({ offset: 25 }).setHTML(
        `<h6 class="mb-1">${listingData.title || "Listing Location"}</h6><p class="mb-0 small">Exact location will be provided after booking</p>`
    );

    new maptilersdk.Marker({ color: "#fe424d" })
        .setLngLat(coordinates)
        .setPopup(popup)
        .addTo(map);
})();
