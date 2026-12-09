// 1. DADOS DA DIETA - CICLO DE CARBOIDRATOS
const dietaConfig = {
  info: {
    titulo: "Cutting Bloco 2 • Ciclo de Carbo",
    vigencia: "30/11/2026 → 27/12/2026",
  },
  // Mapeamento dos dias da semana (0 = Domingo, 1 = Segunda, ..., 6 = Sábado)
  cronogramaSemanal: [
    { diaIndex: 1, sigla: "Seg", nome: "Segunda-feira", tipo: "alto" },
    { diaIndex: 2, sigla: "Ter", nome: "Terça-feira", tipo: "medio" },
    { diaIndex: 3, sigla: "Qua", nome: "Quarta-feira", tipo: "baixo" },
    { diaIndex: 4, sigla: "Qui", nome: "Quinta-feira", tipo: "alto" },
    { diaIndex: 5, sigla: "Sex", nome: "Sexta-feira", tipo: "medio" },
    { diaIndex: 6, sigla: "Sáb", nome: "Sábado", tipo: "medio_alto" },
    { diaIndex: 0, sigla: "Dom", nome: "Domingo", tipo: "medio_alto" },
  ],
  perfis: {
    baixo: {
      nome: "Carbo Baixo",
      badge: "CARBO BAIXO",
      cor: "var(--info)",
      alvos: { kcal: 2049, carb: 214, prot: 160, fat: 62 },
      refeicoes: [
        {
          titulo: "Refeição 1",
          hora: "10h",
          desc: "70g tapioca + 5 ovos + 20g aveia em flocos finos + 1 banana",
          kcal: 673,
          carb: 75,
          prot: 34,
          fat: 28,
        },
        {
          titulo: "Refeição 2",
          hora: "14h",
          desc: "170g filé de frango peso cru + 40g macarrão peso cru + 50g batata peso cru",
          kcal: 360,
          carb: 35,
          prot: 45,
          fat: 4,
        },
        {
          titulo: "Refeição 3",
          hora: "18h",
          desc: "170g filé de frango peso cru + 40g macarrão peso cru + 50g batata peso cru",
          kcal: 360,
          carb: 35,
          prot: 45,
          fat: 4,
        },
        {
          titulo: "Refeição 4",
          hora: "22h",
          desc: "80g cuscuz peso cru + 5 ovos",
          kcal: 656,
          carb: 69,
          prot: 36,
          fat: 26,
        },
      ],
    },
    medio: {
      nome: "Carbo Médio",
      badge: "CARBO MÉDIO",
      cor: "var(--success)",
      alvos: { kcal: 2371, carb: 283, prot: 167, fat: 63 },
      refeicoes: [
        {
          titulo: "Refeição 1",
          hora: "10h",
          desc: "120g tapioca + 5 ovos + 30g aveia em flocos finos + 1 banana",
          kcal: 829,
          carb: 109,
          prot: 35,
          fat: 28,
        },
        {
          titulo: "Refeição 2",
          hora: "14h",
          desc: "170g filé de frango peso cru + 70g macarrão peso cru + 100g batata peso cru",
          kcal: 495,
          carb: 63,
          prot: 50,
          fat: 5,
        },
        {
          titulo: "Refeição 3",
          hora: "18h",
          desc: "170g filé de frango peso cru + 40g macarrão peso cru + 100g batata peso cru",
          kcal: 392,
          carb: 42,
          prot: 46,
          fat: 4,
        },
        {
          titulo: "Refeição 4",
          hora: "22h",
          desc: "80g cuscuz peso cru + 5 ovos",
          kcal: 655,
          carb: 69,
          prot: 36,
          fat: 26,
        },
      ],
    },
    medio_alto: {
      nome: "Carbo Médio Alto",
      badge: "CARBO MÉDIO ALTO",
      cor: "var(--warning)",
      alvos: { kcal: 2452, carb: 302, prot: 168, fat: 64 },
      refeicoes: [
        {
          titulo: "Refeição 1",
          hora: "10h",
          desc: "120g tapioca + 5 ovos + 30g aveia em flocos finos + 1 banana",
          kcal: 829,
          carb: 109,
          prot: 35,
          fat: 28,
        },
        {
          titulo: "Refeição 2",
          hora: "14h",
          desc: "170g filé de frango peso cru + 70g macarrão peso cru + 100g batata peso cru",
          kcal: 495,
          carb: 63,
          prot: 50,
          fat: 5,
        },
        {
          titulo: "Refeição 3",
          hora: "18h",
          desc: "170g filé de frango peso cru + 40g macarrão peso cru + 100g batata peso cru + 1 banana",
          kcal: 473,
          carb: 61,
          prot: 47,
          fat: 5,
        },
        {
          titulo: "Refeição 4",
          hora: "22h",
          desc: "80g cuscuz peso cru + 5 ovos",
          kcal: 655,
          carb: 69,
          prot: 36,
          fat: 26,
        },
      ],
    },
    alto: {
      nome: "Carbo Alto",
      badge: "CARBO ALTO",
      cor: "var(--accent)",
      alvos: { kcal: 2721, carb: 359, prot: 175, fat: 65 },
      refeicoes: [
        {
          titulo: "Refeição 1",
          hora: "10h",
          desc: "130g tapioca + 5 ovos + 30g aveia em flocos finos + 1 banana",
          kcal: 854,
          carb: 115,
          prot: 35,
          fat: 28,
        },
        {
          titulo: "Refeição 2",
          hora: "14h",
          desc: "170g filé de frango peso cru + 80g macarrão peso cru + 100g batata peso cru",
          kcal: 529,
          carb: 70,
          prot: 51,
          fat: 5,
        },
        {
          titulo: "Refeição 3",
          hora: "18h",
          desc: "170g filé de frango peso cru + 80g macarrão peso cru + 100g batata peso cru + 1 banana",
          kcal: 610,
          carb: 89,
          prot: 52,
          fat: 6,
        },
        {
          titulo: "Refeição 4",
          hora: "22h",
          desc: "100g cuscuz peso cru + 5 ovos",
          kcal: 728,
          carb: 85,
          prot: 37,
          fat: 26,
        },
      ],
    },
  },
};

// Detecta o perfil do dia atual automaticamente
function obterPerfilDeHoje() {
  const hojeIndex = new Date().getDay(); // 0 (Dom) a 6 (Sáb)
  const diaInfo = dietaConfig.cronogramaSemanal.find(
    (d) => d.diaIndex === hojeIndex,
  );
  return diaInfo ? diaInfo.tipo : "alto";
}

let perfilSelecionado = obterPerfilDeHoje();

// Renderiza o seletor semanal do ciclo de carboidratos
export function renderizarSeletorCiclo() {
  const container = document.getElementById("carb-cycle-selector");
  if (!container) return;

  const hojeIndex = new Date().getDay();

  // Mapa das siglas curtas
  const siglasCarbo = {
    alto: "A",
    baixo: "B",
    medio: "M",
    medio_alto: "MA",
  };

  const botoesDiasHTML = dietaConfig.cronogramaSemanal
    .map((dia) => {
      const perfil = dietaConfig.perfis[dia.tipo];
      const isHoje = dia.diaIndex === hojeIndex;
      const isTipoAtivo = perfilSelecionado === dia.tipo;

      return `
        <button 
          type="button" 
          class="cycle-day-btn ${isTipoAtivo ? "active" : ""} ${isHoje ? "is-today" : ""}" 
          data-perfil="${dia.tipo}"
          data-dia="${dia.diaIndex}"
          title="${dia.nome}: ${perfil.nome}"
        >
          <span class="cycle-day-name">${dia.sigla}${isHoje ? " •" : ""}</span>
          <span class="cycle-day-tag tag-${dia.tipo}">${siglasCarbo[dia.tipo]}</span>
        </button>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="info-card border-accent" style="margin-bottom: 16px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; gap: 8px;">
        <h3 class="card-title" style="margin: 0;">🔄 Ciclo de Carboidratos</h3>
        <span style="font-size: 11px; color: var(--text-muted); text-align: right;">Toque para alternar</span>
      </div>

      <div class="cycle-week-grid">
        ${botoesDiasHTML}
      </div>
    </div>
  `;

  container.querySelectorAll("[data-perfil]").forEach((btn) => {
    btn.addEventListener("click", () => {
      perfilSelecionado = btn.getAttribute("data-perfil");
      atualizarVisualizacaoDieta();
    });
  });
}

// 2. FUNÇÃO PARA RENDERIZAR O CABEÇALHO (Card de Macros)
export function renderizarCabecalhoDieta() {
  const container = document.getElementById("active-diet-container");
  if (!container) return;

  const dietaAtual = dietaConfig.perfis[perfilSelecionado];
  const hojeIndex = new Date().getDay();
  const diaHoje = dietaConfig.cronogramaSemanal.find(
    (d) => d.diaIndex === hojeIndex,
  );
  const ehProtocoloDeHoje = diaHoje && diaHoje.tipo === perfilSelecionado;

  container.innerHTML = `
    <div class="info-card highlight glass-effect border-success">
      <div class="card-badge" style="color: ${dietaAtual.cor}; background: rgba(255,255,255,0.08);">
        ${dietaAtual.badge}${ehProtocoloDeHoje ? " • HOJE" : ""}
      </div>
      <h3 style="color: var(--success); font-size: 18px">
        ${dietaConfig.info.titulo} — ${dietaAtual.nome}
      </h3>
      <p class="card-meta">Vigência: ${dietaConfig.info.vigencia}</p>

      <div class="macro-grid">
        <div class="macro-card kcal">
          <span class="macro-label">Calorias</span>
          <span class="macro-value">${dietaAtual.alvos.kcal}</span>
          <span class="macro-icon">🔥</span>
        </div>
        <div class="macro-card carb">
          <span class="macro-label">Carbos</span>
          <span class="macro-value">${dietaAtual.alvos.carb}g</span>
          <span class="macro-icon">🍞</span>
        </div>
        <div class="macro-card prot">
          <span class="macro-label">Proteína</span>
          <span class="macro-value">${dietaAtual.alvos.prot}g</span>
          <span class="macro-icon">🥩</span>
        </div>
        <div class="macro-card fat">
          <span class="macro-label">Gordura</span>
          <span class="macro-value">${dietaAtual.alvos.fat}g</span>
          <span class="macro-icon">🥑</span>
        </div>
      </div>
    </div>
  `;
}

// 3. FUNÇÃO GERADORA DAS REFEIÇÕES
export function renderizarDieta() {
  const container = document.getElementById("meals-container");
  if (!container) return;

  const dietaAtual = dietaConfig.perfis[perfilSelecionado];
  container.innerHTML = "";

  // Acumuladores para as barras de progresso do dia
  let acumCarb = 0,
    acumProt = 0,
    acumFat = 0;

  dietaAtual.refeicoes.forEach((meal, index) => {
    const numRefeicao = index + 1;

    // --- CÁLCULOS DO GRÁFICO DE PIZZA (Baseado em Calorias) ---
    const kcalCarb = meal.carb * 4;
    const kcalProt = meal.prot * 4;
    const kcalFat = meal.fat * 9;
    const totalMacroKcal = kcalCarb + kcalProt + kcalFat;

    const pctPieCarb = Math.round((kcalCarb / totalMacroKcal) * 100);
    const pctPieProt = Math.round((kcalProt / totalMacroKcal) * 100);
    const pctPieFat = 100 - pctPieCarb - pctPieProt;

    // Posições do conic-gradient
    const deg1 = pctPieCarb;
    const deg2 = pctPieCarb + pctPieProt;

    // --- CÁLCULOS DAS BARRAS ACUMULATIVAS (Baseado em Gramas Totais do Dia) ---
    const prevPctCarb = (acumCarb / dietaAtual.alvos.carb) * 100;
    const prevPctProt = (acumProt / dietaAtual.alvos.prot) * 100;
    const prevPctFat = (acumFat / dietaAtual.alvos.fat) * 100;

    // Soma a refeição atual no acumulador diário
    acumCarb += meal.carb;
    acumProt += meal.prot;
    acumFat += meal.fat;

    // Quanto esta refeição representa do dia total
    const curPctCarb = (meal.carb / dietaAtual.alvos.carb) * 100;
    const curPctProt = (meal.prot / dietaAtual.alvos.prot) * 100;
    const curPctFat = (meal.fat / dietaAtual.alvos.fat) * 100;

    // Porcentagem acumulada pós refeição
    const totalPctCarb = Math.min(
      100,
      Math.round((acumCarb / dietaAtual.alvos.carb) * 100),
    );
    const totalPctProt = Math.min(
      100,
      Math.round((acumProt / dietaAtual.alvos.prot) * 100),
    );
    const totalPctFat = Math.min(
      100,
      Math.round((acumFat / dietaAtual.alvos.fat) * 100),
    );

    const html = `
      <details class="meal-accordion">
        <summary class="meal-summary">
          <div class="meal-header-info">
            <div class="meal-title"><span class="meal-number">${numRefeicao}</span><h4>${meal.titulo}</h4></div>
            <span class="meal-time">${meal.hora}</span>
          </div>
        </summary>
        <div class="meal-content">
          <p class="meal-description">${meal.desc}</p>
          
          <div class="meal-stats-grid">
            <!-- GRÁFICO DE PIZZA -->
            <div class="stat-box">
              <h5>Nesta Refeição</h5>
              <div class="meal-pie-container">
                <div class="meal-pie-chart" style="background: conic-gradient(var(--info) 0% ${deg1}%, var(--success) ${deg1}% ${deg2}%, var(--warning) ${deg2}% 100%);">
                  <div class="meal-pie-center">
                    <span class="val">${meal.kcal}</span>
                    <span class="lbl">kcal</span>
                  </div>
                </div>
                <div class="meal-legend">
                  <div class="meal-legend-item">
                    <div class="meal-legend-label"><span class="dot dot-carb"></span>Carbo</div>
                    <div class="meal-legend-value"><strong>${meal.carb}g</strong> (${pctPieCarb}%)</div>
                  </div>
                  <div class="meal-legend-item">
                    <div class="meal-legend-label"><span class="dot dot-prot"></span>Proteína</div>
                    <div class="meal-legend-value"><strong>${meal.prot}g</strong> (${pctPieProt}%)</div>
                  </div>
                  <div class="meal-legend-item">
                    <div class="meal-legend-label"><span class="dot dot-fat"></span>Gordura</div>
                    <div class="meal-legend-value"><strong>${meal.fat}g</strong> (${pctPieFat}%)</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- BARRAS DE PROGRESSO DO DIA -->
            <div class="stat-box">
              <h5>Acumulado do Dia</h5>
              
              <!-- Carbo -->
              <div class="macro-bar-group">
                <div class="macro-bar-label">
                  <span>Carb <span class="lbl-muted">(${acumCarb}/${dietaAtual.alvos.carb}g)</span></span>
                  <span class="lbl-carb">${totalPctCarb}%</span>
                </div>
                <div class="macro-bar">
                  ${numRefeicao > 1 ? `<div class="macro-fill bg-carb" style="width: ${prevPctCarb}%; opacity: 0.3;"></div>` : ""}
                  <div class="macro-fill bg-carb" style="width: ${curPctCarb}%; box-shadow: 0 0 8px var(--info-glow);"></div>
                </div>
              </div>

              <!-- Proteína -->
              <div class="macro-bar-group">
                <div class="macro-bar-label">
                  <span>Prot <span class="lbl-muted">(${acumProt}/${dietaAtual.alvos.prot}g)</span></span>
                  <span class="lbl-prot">${totalPctProt}%</span>
                </div>
                <div class="macro-bar">
                  ${numRefeicao > 1 ? `<div class="macro-fill bg-prot" style="width: ${prevPctProt}%; opacity: 0.3;"></div>` : ""}
                  <div class="macro-fill bg-prot" style="width: ${curPctProt}%; box-shadow: 0 0 8px var(--success-glow);"></div>
                </div>
              </div>

              <!-- Gordura -->
              <div class="macro-bar-group">
                <div class="macro-bar-label">
                  <span>Gord <span class="lbl-muted">(${acumFat}/${dietaAtual.alvos.fat}g)</span></span>
                  <span class="lbl-fat">${totalPctFat}%</span>
                </div>
                <div class="macro-bar">
                  ${numRefeicao > 1 ? `<div class="macro-fill bg-fat" style="width: ${prevPctFat}%; opacity: 0.3;"></div>` : ""}
                  <div class="macro-fill bg-fat" style="width: ${curPctFat}%; box-shadow: 0 0 8px var(--warning-glow);"></div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </details>
    `;

    container.insertAdjacentHTML("beforeend", html);
  });
}

// Atualiza toda a interface da dieta ao trocar o dia/perfil
export function atualizarVisualizacaoDieta() {
  renderizarSeletorCiclo();
  renderizarCabecalhoDieta();
  renderizarDieta();
}
