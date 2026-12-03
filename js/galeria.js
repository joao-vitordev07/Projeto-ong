// Galeria: clique na foto abre ampliada (lightbox)
(function () {
  const lb = document.getElementById('lightbox');
  const img = lb.querySelector('img');
  document.querySelectorAll('.galeria img').forEach(f => {
    f.tabIndex = 0;
    const abrir = () => { img.src = f.src; img.alt = f.alt; lb.showModal(); };
    f.addEventListener('click', abrir);
    f.addEventListener('keydown', e => { if (e.key === 'Enter') abrir(); });
  });
  document.getElementById('fechaLb').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
})();
