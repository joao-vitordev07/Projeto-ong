// Interações gerais: menu, tema, barra de progresso, contadores e link ativo
(function () {
  const topo = document.getElementById('topo');
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  const temaBtn = document.getElementById('temaBtn');
  const barra = document.getElementById('progresso');

  // Menu mobile (clique)
  menuBtn.addEventListener('click', () => {
    const aberto = nav.classList.toggle('aberto');
    menuBtn.setAttribute('aria-expanded', aberto);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('aberto')));

  // Tema claro/escuro (altera CSS via classe e lembra a escolha)
  function aplicarTema(escuro) {
    document.body.classList.toggle('escuro', escuro);
    temaBtn.textContent = escuro ? 'Tema claro' : 'Tema escuro';
  }
  let salvo = false;
  try { salvo = localStorage.getItem('tema') === 'escuro'; } catch (e) {}
  aplicarTema(salvo);
  temaBtn.addEventListener('click', () => {
    const escuro = !document.body.classList.contains('escuro');
    aplicarTema(escuro);
    try { localStorage.setItem('tema', escuro ? 'escuro' : 'claro'); } catch (e) {}
  });

  // Rolagem: sombra no topo + barra de progresso
  window.addEventListener('scroll', () => {
    topo.classList.toggle('sombra', window.scrollY > 10);
    const total = document.documentElement.scrollHeight - window.innerHeight;
    barra.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
  });

  // Contadores animados quando a seção aparece na tela
  const contadores = document.querySelectorAll('[data-alvo]');
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, alvo = +el.dataset.alvo;
      let atual = 0;
      const passo = Math.max(1, Math.round(alvo / 60));
      const t = setInterval(() => {
        atual = Math.min(alvo, atual + passo);
        el.textContent = atual;
        if (atual >= alvo) clearInterval(t);
      }, 25);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  contadores.forEach(c => obs.observe(c));

  // Destaca o link do menu da seção visível
  const links = [...nav.querySelectorAll('a')];
  const obsSec = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (e.isIntersecting) links.forEach(l => l.classList.toggle('ativo', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => obsSec.observe(s));
})();
