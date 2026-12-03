// Mapa interativo da ONG com Leaflet.js
(function () {
  if (typeof L === 'undefined') return;
  // Coordenadas de exemplo: troque pelas da sua ONG
  const ong = [-7.1195, -34.8450]; // João Pessoa - PB
  const mapa = L.map('mapaOng').setView(ong, 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; Colaboradores do OpenStreetMap'
  }).addTo(mapa);

  L.marker(ong).addTo(mapa)
    .bindPopup('<strong>Patas Unidas</strong><br>Abrigo e sede da ONG<br>Visitas: sáb. e dom., 9h às 16h')
    .openPopup();

  // Mostra no mapa o endereço digitado no CEP do voluntário (extra)
  L.circle(ong, { radius: 600, color: '#2f6b4f', fillOpacity: 0.1 }).addTo(mapa);
})();
