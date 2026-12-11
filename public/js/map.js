// Shows the listing's location on a Mapbox map (listing page only).
// mapToken and listingMap are set by an inline script in views/listings/show.ejs.
(() => {
  const container = document.getElementById("map");
  if (!container) return;

  const coords = listingMap.coordinates;
  if (!Array.isArray(coords) || coords.length !== 2) {
    container.outerHTML = '<p class="text-muted">A map is not available for this listing.</p>';
    return;
  }

  mapboxgl.accessToken = mapToken;
  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: coords, // [lng, lat]
    zoom: 9,
  });
  map.addControl(new mapboxgl.NavigationControl());

  // Build the popup from text nodes so a listing's location can't inject HTML.
  const popup = document.createElement("div");
  const heading = document.createElement("h6");
  heading.textContent = listingMap.location;
  const note = document.createElement("p");
  note.className = "mb-0";
  note.textContent = "Exact location will be provided after booking";
  popup.append(heading, note);

  new mapboxgl.Marker({ color: "red" })
    .setLngLat(coords)
    .setPopup(new mapboxgl.Popup({ offset: 25 }).setDOMContent(popup))
    .addTo(map);
})();
