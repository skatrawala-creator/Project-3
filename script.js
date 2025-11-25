function initMap() {
  const center = { lat: 41.8349, lng: -87.6273 };

  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 15,
    center: center
  });

  const markers = [
    { position: { lat: 41.8349, lng: -87.6273 }, title: "Illinois Tech" },
    { position: { lat: 41.8329, lng: -87.6250 }, title: "Cafeteria" },
    { position: { lat: 41.8365, lng: -87.6285 }, title: "Library" }
  ];

  markers.forEach(markerInfo => {
    new google.maps.Marker({
      position: markerInfo.position,
      map: map,
      title: markerInfo.title
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("question-btn");
  btn.addEventListener("click", () => {
    alert("If you have questions, contact me at:\nskatrawala@hawk.illinoistech.edu");
  });
});
