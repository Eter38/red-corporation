
document.addEventListener("DOMContentLoaded", () => {
  console.log("RED CORPORATION: gerenciador de Cyberware inicializado.");

  // ==========================================
  // CONFIGURAÇÕES
  // ==========================================

  const root = document.querySelector("#cyberware-loadout-app");
  const catalog = window.RED_CORPORATION_CYBERWARE;

  if (!root) {
    console.error("Área de gerenciamento não encontrada.");
    return;
  }

  if (!Array.isArray(catalog) || catalog.length === 0) {
    root.textContent = "ERRO: catálogo de Cyberware não encontrado.";
    console.error("Verifique se cyberware.js foi carregado antes deste arquivo.");
    return;
  }

  const STORAGE_KEY = "red_corporation_cyberware_loadouts_v1";

  let characters = [];
  let selectedCharacterId = null;

  // ==========================================
  // UTILITÁRIOS
  // ==========================================

  function createId() {
    return "char-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
  }

  function numberValue(value) {
    if (value === "" || value === null || value === undefined) {
      return null;
    }

    const number = Number(value);

    return Number.isFinite(number) && number >= 0
      ? number
      : null;
  }

  function formatMoney(value) {
    if (value === null || value === undefined) {
      return "Não informado";
    }

    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 2
    }).format(value);
  }

  function formatNumber(value) {
    if (value === null || value === undefined) {
      return "Não informado";
    }

    return Number(value).toLocaleString("pt-BR");
  }

  function escapeText(value) {
    return String(value ?? "");
  }

  function getSelectedCharacter() {
    return characters.find(
      character => character.id === selectedCharacterId
    ) || null;
  }

  // ==========================================
  // PERSISTÊNCIA
  // ==========================================

  function saveData() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          characters,
          selectedCharacterId
        })
      );

      return true;
    } catch (error) {
      console.error("Erro ao salvar personagens:", error);
      alert("Não foi possível salvar. Verifique o armazenamento do navegador.");
      return false;
    }
  }

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) return;

      const data = JSON.parse(saved);

      if (!data || !Array.isArray(data.characters)) return;

      characters = data.characters.map(character => ({
        id: character.id || createId(),
        name: character.name || "Personagem sem nome",
        system: character.system || "red",
        humanity: numberValue(character.humanity) ?? 0,
        installed: Array.isArray(character.installed)
          ? character.installed
          : []
      }));

      selectedCharacterId = data.selectedCharacterId || null;

      if (!characters.some(character => character.id === selectedCharacterId)) {
        selectedCharacterId = characters[0]?.id || null;
      }

    } catch (error) {
      console.error("Erro ao carregar personagens:", error);
      characters = [];
      selectedCharacterId = null;
    }
  }

  // ==========================================
  // ESTILIZAÇÃO
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `
    #cyberware-loadout-app {
      margin-top: 30px;
      color: #eee;
    }

    .loadout-heading {
      margin-bottom: 22px;
    }

    .loadout-heading h3 {
      font-size: 23px;
      margin: 8px 0;
    }

    .loadout-heading p {
      color: #999;
      line-height: 1.5;
    }

    .loadout-panel {
      padding: 22px;
      margin-bottom: 22px;
      background: #111;
      border: 1px solid #292929;
      border-radius: 6px;
    }

    .loadout-panel h3 {
      color: #ed2929;
      font-size: 15px;
      letter-spacing: 1px;
      margin: 0 0 18px;
    }

    .loadout-form-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px;
    }

    .loadout-field {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
    }

    .loadout-field label {
      color: #aaa;
      font-size: 11px;
      letter-spacing: .8px;
    }

    .loadout-field input,
    .loadout-field select {
      width: 100%;
      min-width: 0;
      padding: 12px;
      color: #eee;
      background: #191919;
      border: 1px solid #333;
      border-radius: 4px;
      outline: none;
    }

    .loadout-field input:focus,
    .loadout-field select:focus {
      border-color: #ed2929;
    }

    .loadout-button {
      padding: 12px 17px;
      color: #fff;
      background: #ed2929;
      border: 0;
      border-radius: 4px;
      font-weight: 700;
      font-size: 11px;
      letter-spacing: .7px;
      cursor: pointer;
      transition: .2s;
    }

    .loadout-button:hover {
      background: #ff4444;
    }

    .loadout-button.secondary {
      background: #252525;
      border: 1px solid #444;
    }

    .loadout-button.secondary:hover {
      background: #353535;
    }

    .loadout-button.danger {
      background: #351616;
      border: 1px solid #743030;
    }

    .loadout-button.danger:hover {
      background: #602020;
    }

    .loadout-character-toolbar {
      display: flex;
      align-items: end;
      gap: 14px;
      flex-wrap: wrap;
    }

    .loadout-character-toolbar .loadout-field {
      flex: 1;
      min-width: 180px;
    }

    .loadout-summary {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 13px;
      margin: 22px 0;
    }

    .loadout-stat {
      min-width: 0;
      padding: 17px;
      background: #151515;
      border: 1px solid #292929;
      border-top: 2px solid #ed2929;
      border-radius: 4px;
    }

    .loadout-stat span {
      display: block;
      color: #888;
      font-size: 10px;
      letter-spacing: .8px;
      margin-bottom: 9px;
    }

    .loadout-stat strong {
      display: block;
      color: #fff;
      font-size: 19px;
      overflow-wrap: anywhere;
    }

    .loadout-stat small {
      display: block;
      margin-top: 6px;
      color: #888;
      font-size: 10px;
    }

    .loadout-install-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 12px;
      align-items: end;
    }

    .loadout-install-grid .loadout-button {
      min-height: 41px;
    }

    .loadout-character-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 15px;
      flex-wrap: wrap;
      margin-bottom: 15px;
    }

    .loadout-character-title h3 {
      margin: 0;
      color: #eee;
      font-size: 21px;
    }

    .loadout-badge {
      display: inline-block;
      padding: 6px 9px;
      background: #301515;
      border: 1px solid #713030;
      border-radius: 3px;
      color: #ff7777;
      font-size: 10px;
      letter-spacing: .8px;
    }

    .loadout-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 13px;
    }

    .loadout-item {
      min-width: 0;
      padding: 16px;
      background: #171717;
      border: 1px solid #303030;
      border-left: 3px solid #ed2929;
      border-radius: 4px;
    }

    .loadout-item h4 {
      margin: 10px 0;
      color: #fff;
      font-size: 15px;
    }

    .loadout-item p {
      margin: 5px 0;
      color: #999;
      font-size: 12px;
      line-height: 1.5;
    }

    .loadout-item .loadout-button {
      margin-top: 13px;
    }

    .loadout-empty {
      padding: 30px 15px;
      text-align: center;
      color: #777;
      background: #151515;
      border: 1px dashed #333;
      border-radius: 5px;
      grid-column: 1 / -1;
    }

    .loadout-warning {
      margin-top: 15px;
      padding: 13px;
      color: #c9a56b;
      background: #211c13;
      border-left: 3px solid #9d7131;
      font-size: 12px;
      line-height: 1.6;
    }

    .loadout-small-note {
      color: #888;
      font-size: 11px;
      line-height: 1.5;
      margin-top: 12px;
    }

    @media(max-width: 850px) {
      .loadout-form-grid,
      .loadout-summary {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .loadout-install-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media(max-width: 550px) {
      .loadout-form-grid,
      .loadout-summary,
      .loadout-install-grid,
      .loadout-list {
        grid-template-columns: 1fr;
      }

      .loadout-panel {
        padding: 15px;
      }
    }
  `;

  document.head.appendChild(style);

  // ==========================================
  // INTERFACE PRINCIPAL
  // ==========================================

  root.innerHTML = `
    <div class="loadout-heading">
      <span class="eyebrow">CHARACTER SYSTEM / CYBERWARE</span>
      <h3>Gerenciador de implantes</h3>
      <p>Monte o equipamento cibernético dos seus personagens.</p>
    </div>

    <section class="loadout-panel">
      <h3>01 / CRIAR PERSONAGEM</h3>

      <form id="loadout-create-form">
        <div class="loadout-form-grid">

          <div class="loadout-field">
            <label for="loadout-new-name">NOME DO PERSONAGEM</label>
            <input id="loadout-new-name" type="text"
              maxlength="60" placeholder="Ex: Johnny Silverhand" required>
          </div>

          <div class="loadout-field">
            <label for="loadout-new-system">SISTEMA</label>
            <select id="loadout-new-system">
              <option value="red">Cyberpunk RED</option>
              <option value="2077">Cyberpunk 2077</option>
              <option value="hibrido">Híbrido / Personalizado</option>
            </select>
          </div>

          <div class="loadout-field">
            <label for="loadout-new-humanity">HUMANIDADE INICIAL</label>
            <input id="loadout-new-humanity" type="number"
              min="0" step="1" value="50" required>
          </div>

        </div>

        <button class="loadout-button" type="submit" style="margin-top:16px">
          + CRIAR PERSONAGEM
        </button>
      </form>
    </section>

    <section class="loadout-panel">
      <h3>02 / SELECIONAR PERSONAGEM</h3>

      <div class="loadout-character-toolbar">
        <div class="loadout-field">
          <label for="loadout-character-select">PERSONAGEM ATIVO</label>
          <select id="loadout-character-select">
            <option value="">Nenhum personagem cadastrado</option>
          </select>
        </div>

        <button id="loadout-delete-character"
          type="button" class="loadout-button danger">
          EXCLUIR PERSONAGEM
        </button>
      </div>
    </section>

    <div id="loadout-character-area">
      <div class="loadout-empty">
        CRIE OU SELECIONE UM PERSONAGEM PARA COMEÇAR.
      </div>
    </div>

    <div class="loadout-warning">
      <strong>ATENÇÃO — ADAPTAÇÃO DE REGRAS</strong><br>
      Valores de Humanidade, preço e espaços são preenchidos manualmente
      durante a instalação. Os valores não informados no catálogo não
      serão tratados como regras oficiais.
    </div>
  `;

  // ==========================================
  // ELEMENTOS
  // ==========================================

  const createForm = root.querySelector("#loadout-create-form");
  const nameInput = root.querySelector("#loadout-new-name");
  const systemInput = root.querySelector("#loadout-new-system");
  const humanityInput = root.querySelector("#loadout-new-humanity");
  const characterSelect = root.querySelector("#loadout-character-select");
  const deleteButton = root.querySelector("#loadout-delete-character");
  const characterArea = root.querySelector("#loadout-character-area");

  // ==========================================
  // PERSONAGENS
  // ==========================================

  function systemName(system) {
    if (system === "red") return "CYBERPUNK RED";
    if (system === "2077") return "CYBERPUNK 2077";
    return "HÍBRIDO / PERSONALIZADO";
  }

  function createCharacter(name, system, humanity) {
    const character = {
      id: createId(),
      name,
      system,
      humanity,
      installed: []
    };

    characters.push(character);
    selectedCharacterId = character.id;

    saveData();
    renderAll();
  }

  createForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const humanity = numberValue(humanityInput.value);

    if (!name) {
      alert("Informe o nome do personagem.");
      return;
    }

    if (humanity === null) {
      alert("Informe a Humanidade inicial.");
      return;
    }

    createCharacter(
      name,
      systemInput.value,
      humanity
    );

    createForm.reset();
    humanityInput.value = "50";
  });

  characterSelect.addEventListener("change", () => {
    selectedCharacterId = characterSelect.value || null;
    saveData();
    renderAll();
  });

  deleteButton.addEventListener("click", () => {
    const character = getSelectedCharacter();

    if (!character) return;

    const confirmed = confirm(
      `Deseja excluir ${character.name} e todos os seus implantes cadastrados?`
    );

    if (!confirmed) return;

    characters = characters.filter(
      item => item.id !== character.id
    );

    selectedCharacterId = characters[0]?.id || null;

    saveData();
    renderAll();
  });

  // ==========================================
  // RESUMO DO PERSONAGEM
  // ==========================================

  function calculateSummary(character) {
    const installed = character.installed;

    const knownPrices = installed
      .filter(item => typeof item.price === "number");

    const knownHumanity = installed
      .filter(item => typeof item.humanityLoss === "number");

    const knownSlots = installed
      .filter(item => typeof item.slots === "number");

    const totalPrice = knownPrices.reduce(
      (sum, item) => sum + item.price, 0
    );

    const totalHumanityLoss = knownHumanity.reduce(
      (sum, item) => sum + item.humanityLoss, 0
    );

    const totalSlots = knownSlots.reduce(
      (sum, item) => sum + item.slots, 0
    );

    return {
      totalPrice,
      totalHumanityLoss,
      totalSlots,
      unknownPrices: installed.length - knownPrices.length,
      unknownHumanity: installed.length - knownHumanity.length,
      unknownSlots: installed.length - knownSlots.length,
      remainingHumanity: Math.max(
        0,
        character.humanity - totalHumanityLoss
      )
    };
  }

  // ==========================================
  // INSTALAÇÃO DE CYBERWARE
  // ==========================================

  function installCyberware(character, itemId) {
    const item = catalog.find(entry => entry.id === itemId);

    if (!item) {
      alert("Implante não encontrado no catálogo.");
      return;
    }

    const alreadyInstalled = character.installed.some(
      installed => installed.catalogId === item.id
    );

    if (alreadyInstalled) {
      alert("Esse implante já está instalado neste personagem.");
      return;
    }

    const priceInput = root.querySelector("#loadout-install-price");
    const humanityInput = root.querySelector("#loadout-install-humanity");
    const slotsInput = root.querySelector("#loadout-install-slots");

    const price = numberValue(priceInput.value);
    const humanityLoss = numberValue(humanityInput.value);
    const slots = numberValue(slotsInput.value);

    if (
      humanityLoss !== null &&
      humanityLoss > character.humanity
    ) {
      alert("A perda de Humanidade informada é maior que a Humanidade inicial.");
      return;
    }

    character.installed.push({
      id: createId(),
      catalogId: item.id,
      name: item.name,
      system: item.system,
      category: item.category,
      location: item.location,
      description: item.description,
      price,
      humanityLoss,
      slots,
      installedAt: new Date().toISOString()
    });

    saveData();
    renderAll();
  }

  // ==========================================
  // REMOÇÃO DE CYBERWARE
  // ==========================================

  function removeCyberware(character, installedId) {
    const item = character.installed.find(
      entry => entry.id === installedId
    );

    if (!item) return;

    const confirmed = confirm(
      `Deseja remover ${item.name} da ficha de ${character.name}?`
    );

    if (!confirmed) return;

    character.installed = character.installed.filter(
      entry => entry.id !== installedId
    );

    saveData();
    renderAll();
  }

  // ==========================================
  // RENDERIZAÇÃO DO PERSONAGEM
  // ==========================================

  function renderCharacter(character) {
    if (!character) {
      characterArea.innerHTML = `
        <div class="loadout-empty">
          NENHUM PERSONAGEM SELECIONADO.
        </div>
      `;
      return;
    }

    const summary = calculateSummary(character);

    const availableItems = catalog.filter(item => {
      if (character.system === "hibrido") return true;
      return item.system === character.system;
    });

    const options = availableItems
      .map(item => {
        const installed = character.installed.some(
          entry => entry.catalogId === item.id
        );

        return `
          <option value="${escapeText(item.id)}" ${installed ? "disabled" : ""}>
            ${escapeText(item.name)} — ${item.system === "red" ? "RED" : "2077"}
            ${installed ? "(INSTALADO)" : ""}
          </option>
        `;
      })
      .join("");

    const installedCards = character.installed.length
      ? character.installed.map(item => `
          <article class="loadout-item">
            <span class="loadout-badge">
              ${item.system === "red" ? "CYBERPUNK RED" : "CYBERPUNK 2077"}
            </span>

            <h4>${escapeText(item.name)}</h4>

            <p>Categoria: ${escapeText(item.category)}</p>
            <p>Localização: ${escapeText(item.location)}</p>
            <p>Preço: ${formatMoney(item.price)}</p>
            <p>Perda de Humanidade: ${formatNumber(item.humanityLoss)}</p>
            <p>Espaços ocupados: ${formatNumber(item.slots)}</p>

            <button
              type="button"
              class="loadout-button danger"
              data-remove-cyberware="${escapeText(item.id)}">
              REMOVER IMPLANTE
            </button>
          </article>
        `).join("")
      : `
        <div class="loadout-empty">
          NENHUM IMPLANTE INSTALADO.
          <br>
          Utilize o formulário acima para equipar Cyberware.
        </div>
      `;

    characterArea.innerHTML = `
      <div class="loadout-character-title">
        <div>
          <span class="eyebrow">ACTIVE CHARACTER / DATABASE</span>
          <h3>${escapeText(character.name)}</h3>
        </div>

        <span class="loadout-badge">${systemName(character.system)}</span>
      </div>

      <div class="loadout-summary">

        <div class="loadout-stat">
          <span>IMPLANTES INSTALADOS</span>
          <strong>${character.installed.length}</strong>
          <small>Equipamentos ativos</small>
        </div>

        <div class="loadout-stat">
          <span>HUMANIDADE RESTANTE</span>
          <strong>${formatNumber(summary.remainingHumanity)}</strong>
          <small>
            ${summary.unknownHumanity
              ? summary.unknownHumanity + " perdas não informadas"
              : "Todas as perdas cadastradas"}
          </small>
        </div>

        <div class="loadout-stat">
          <span>CUSTO TOTAL CONHECIDO</span>
          <strong>${formatMoney(summary.totalPrice)}</strong>
          <small>
            ${summary.unknownPrices
              ? summary.unknownPrices + " preços pendentes"
              : "Todos os preços cadastrados"}
          </small>
        </div>

        <div class="loadout-stat">
          <span>ESPAÇOS OCUPADOS</span>
          <strong>${formatNumber(summary.totalSlots)}</strong>
          <small>
            ${summary.unknownSlots
              ? summary.unknownSlots + " espaços pendentes"
              : "Todos os espaços cadastrados"}
          </small>
        </div>

      </div>

      <section class="loadout-panel">
        <h3>03 / INSTALAR CYBERWARE</h3>

        <div class="loadout-install-grid">

          <div class="loadout-field">
            <label for="loadout-install-select">SELECIONAR IMPLANTE</label>
            <select id="loadout-install-select">
              <option value="">Selecione um implante</option>
              ${options}
            </select>
          </div>

          <div class="loadout-field">
            <label for="loadout-install-price">PREÇO (€)</label>
            <input id="loadout-install-price" type="number"
              min="0" step="0.01" placeholder="Não informado">
          </div>

          <div class="loadout-field">
            <label for="loadout-install-humanity">PERDA DE HUMANIDADE</label>
            <input id="loadout-install-humanity" type="number"
              min="0" step="0.01" placeholder="Não informada">
          </div>

          <div class="loadout-field">
            <label for="loadout-install-slots">ESPAÇOS</label>
            <input id="loadout-install-slots" type="number"
              min="0" step="1" placeholder="Não informado">
          </div>

        </div>

        <button
          type="button"
          id="loadout-install-button"
          class="loadout-button"
          style="margin-top:16px">
          + INSTALAR IMPLANTE
        </button>

        <p class="loadout-small-note">
          Preencha os valores quando forem conhecidos. Campos vazios
          permanecem como não informados e não entram nos cálculos.
        </p>
      </section>

      <section class="loadout-panel">
        <h3>04 / CYBERWARE INSTALADO</h3>

        <div class="loadout-list">
          ${installedCards}
        </div>
      </section>
    `;

    characterArea
      .querySelector("#loadout-install-button")
      .addEventListener("click", () => {
        const itemId = characterArea
          .querySelector("#loadout-install-select").value;

        if (!itemId) {
          alert("Selecione um implante.");
          return;
        }

        installCyberware(character, itemId);
      });

    characterArea
      .querySelectorAll("[data-remove-cyberware]")
      .forEach(button => {
        button.addEventListener("click", () => {
          removeCyberware(
            character,
            button.dataset.removeCyberware
          );
        });
      });
  }

  // ==========================================
  // RENDERIZAÇÃO GERAL
  // ==========================================

  function renderCharacterSelect() {
    characterSelect.innerHTML = "";

    if (!characters.length) {
      characterSelect.innerHTML =
        '<option value="">Nenhum personagem cadastrado</option>';

      return;
    }

    characters.forEach(character => {
      const option = document.createElement("option");
      option.value = character.id;
      option.textContent = character.name;
      option.selected = character.id === selectedCharacterId;

      characterSelect.appendChild(option);
    });
  }

  function renderAll() {
    renderCharacterSelect();

    const character = getSelectedCharacter();

    deleteButton.disabled = !character;
    deleteButton.style.opacity = character ? "1" : ".4";

    renderCharacter(character);
  }

  // ==========================================
  // INICIALIZAÇÃO
  // ==========================================

  loadData();
  renderAll();

  console.log("------------------------------------");
  console.log("RED CORPORATION - LOADOUT");
  console.log("Personagens:", characters.length);
  console.log("Implantes disponíveis:", catalog.length);
  console.log("Sistema de instalação operacional.");
  console.log("------------------------------------");

  // API pública do gerenciador
  window.RED_CORPORATION_LOADOUT = {
    getCharacters: () => characters,
    getSelectedCharacter,
    saveData,
    renderAll
  };
});
