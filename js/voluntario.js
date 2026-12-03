// Formulário de voluntário: validação em tempo real + ViaCEP
(function () {
  const form = document.getElementById('formVoluntario');
  const msg = document.getElementById('msgVoluntario');
  const campos = {
    nome: document.getElementById('nome'),
    email: document.getElementById('email'),
    senha: document.getElementById('senha'),
    cep: document.getElementById('cep')
  };

  const validadores = {
    nome: v => v.trim().split(/\s+/).length >= 2 && v.trim().length >= 5 ? '' : 'Digite nome e sobrenome.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Digite um e-mail válido, como nome@dominio.com.',
    senha: v => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) ? '' : 'Use 8 ou mais caracteres, com letras e números.',
    cep: v => /^\d{5}-?\d{3}$/.test(v) ? '' : 'Digite um CEP com 8 números.'
  };

  function validar(nome) {
    const campo = campos[nome];
    const erro = validadores[nome](campo.value);
    document.querySelector(`[data-erro="${nome}"]`).textContent = campo.value ? erro : '';
    campo.classList.toggle('valido', !erro);
    campo.classList.toggle('invalido', !!erro && !!campo.value);
    return !erro;
  }

  Object.keys(campos).forEach(n => campos[n].addEventListener('input', () => validar(n)));

  // Medidor de força da senha
  const barra = document.getElementById('forcaBarra');
  campos.senha.addEventListener('input', () => {
    const v = campos.senha.value;
    let pts = 0;
    if (v.length >= 8) pts++;
    if (/[A-Z]/.test(v) && /[a-z]/.test(v)) pts++;
    if (/\d/.test(v)) pts++;
    if (/[^A-Za-z0-9]/.test(v)) pts++;
    barra.style.width = (pts * 25) + '%';
    barra.style.background = ['#b3261e', '#b3261e', '#e08a1e', '#9bbf3a', '#1b7a43'][pts];
  });

  // Máscara + busca de endereço pelo CEP (ViaCEP)
  campos.cep.addEventListener('input', () => {
    let v = campos.cep.value.replace(/\D/g, '').slice(0, 8);
    if (v.length > 5) v = v.slice(0, 5) + '-' + v.slice(5);
    campos.cep.value = v;
    if (v.length === 9) buscarCep(v.replace('-', ''));
  });

  async function buscarCep(cep) {
    const erroEl = document.querySelector('[data-erro="cep"]');
    try {
      erroEl.textContent = 'Buscando endereço...';
      const resp = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const d = await resp.json();
      if (d.erro) throw new Error('CEP não encontrado');
      form.rua.value = d.logradouro;
      form.bairro.value = d.bairro;
      form.cidade.value = `${d.localidade} / ${d.uf}`;
      erroEl.textContent = '';
    } catch (e) {
      erroEl.textContent = 'CEP não encontrado. Confira os números.';
      campos.cep.classList.add('invalido');
    }
  }

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const ok = Object.keys(campos).map(validar).every(Boolean);
    msg.className = 'resultado';
    if (!ok) {
      msg.innerHTML = '<div class="box">Corrija os campos destacados e envie de novo.</div>';
      return;
    }
    const primeiroNome = campos.nome.value.trim().split(' ')[0];
    msg.innerHTML = `<div class="box">Obrigado, ${primeiroNome}! Seu cadastro foi recebido. Entraremos em contato por e-mail.</div>`;
    msg.classList.add('ok');
    form.reset();
    Object.values(campos).forEach(c => c.classList.remove('valido', 'invalido'));
    barra.style.width = '0';
  });
})();
