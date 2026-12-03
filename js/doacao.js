// Calculadora de doação: impacto + conversão BRL -> USD/EUR (AwesomeAPI)
(function () {
  const form = document.getElementById('formDoacao');
  const saida = document.getElementById('resultadoDoacao');
  const info = document.getElementById('cotacaoInfo');
  const fmt = (v, moeda) => v.toLocaleString('pt-BR', { style: 'currency', currency: moeda });

  // Custos usados no cálculo de impacto (valores ilustrativos da ONG)
  const CUSTO_RACAO_MES = 25;   // alimentar 1 animal por 1 mês
  const CUSTO_VACINA = 60;      // 1 vacina
  const CUSTO_CASTRACAO = 250;  // 1 castração

  async function buscarCotacao(moeda) {
    const resp = await fetch(`https://economia.awesomeapi.com.br/json/last/${moeda}-BRL`);
    if (!resp.ok) throw new Error('Falha na API');
    const dados = await resp.json();
    const c = dados[moeda + 'BRL'];
    return { valor: parseFloat(c.bid), data: c.create_date };
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const valor = parseFloat(document.getElementById('valor').value);
    const moeda = document.getElementById('moeda').value;
    saida.className = 'resultado';
    info.textContent = '';

    if (!valor || valor <= 0) {
      saida.innerHTML = '<div class="box">Digite um valor maior que zero.</div>';
      return;
    }

    const animais = Math.floor(valor / CUSTO_RACAO_MES);
    const vacinas = Math.floor(valor / CUSTO_VACINA);
    const castracoes = Math.floor(valor / CUSTO_CASTRACAO);
    let html = `<div class="box"><strong>Com ${fmt(valor, 'BRL')} você pode:</strong><ul>
      <li>alimentar ${animais} animal(is) por um mês;</li>
      <li>pagar ${vacinas} vacina(s);</li>
      <li>custear ${castracoes} castração(ões).</li></ul>`;

    saida.innerHTML = '<div class="box">Buscando cotação...</div>';
    try {
      const { valor: cot, data } = await buscarCotacao(moeda);
      html += `<p>Em moeda internacional, isso equivale a <strong>${fmt(valor / cot, moeda)}</strong>.</p></div>`;
      info.textContent = `Cotação: 1 ${moeda} = ${fmt(cot, 'BRL')} (atualizada em ${data}).`;
    } catch (e) {
      html += '<p>Não foi possível buscar a cotação agora. Tente de novo em instantes.</p></div>';
    }
    saida.innerHTML = html;
    saida.classList.add('ok');
  });
})();
