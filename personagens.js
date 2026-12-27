
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  console.log("RED CORPORATION: módulo de personagens inicializado.");

  // =====================================================
  // CONFIGURAÇÕES E BANCO DE DADOS
  // =====================================================

  const STORAGE_KEY = "red_corporation_characters_v1";

  const roles = [
    "Rockerboy",
    "Solo",
    "Netrunner",
    "Tech",
    "Medtech",
    "Media",
    "Lawman",
    "Exec",
    "Fixer",
    "Nomad"
  ];

  const attributes = [
    ["INT", "Inteligência"],
    ["REF", "Reflexos"],
    ["DEX", "Destreza"],
    ["TECH", "Técnica"],
    ["COOL", "Autocontrole"],
    ["WILL", "Vontade"],
    ["LUCK", "Sorte"],
    ["MOVE", "Movimento"],
    ["BODY", "Corpo"],
    ["EMP", "Empatia"]
  ];

  const defaultSkills = [
    "Atletismo",
    "Briga",
    "Concentração",
    "Conversação",
    "Contorcionismo",
    "Dedução",
    "Direção",
    "Educação",
    "Furtividade",
    "Lábia",
    "Luta",
    "Percepção",
    "Persuasão",
    "Primeiros Socorros",
    "Prontidão",
    "Resistência",
    "Sobrevivência",
    "Tecnologia",
    "Armas Curtas",
    "Armas Longas"
  ];

  const rootPage = document.querySelector("#page-personagens");

  if (!rootPage) {
    console.error("Página #page-personagens não encontrada.");
    return;
  }

  // Não substitui o gerenciador de Cyberware existente.
  let app = document.querySelector("#red-character-creator");

  if (!app) {
    app = document.createElement("div");
    app.id = "red-character-creator";

    const loadout = rootPage.querySelector("#cyberware-loadout-app");

    if (loadout) {
      loadout.insertAdjacentElement("beforebegin", app);
    } else {
      rootPage.appendChild(app);
    }
  }

  // =====================================================
  // ESTADO
  // =====================================================

  let characters = loadCharacters();
  let selectedId = characters[0]?.id || null;

  let currentTab = "identidade";

  function loadCharacters() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      console.error("Erro ao carregar personagens:", error);
      return [];
    }
  }

  function saveCharacters() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
  }

  function createEmptyCharacter() {
    const id = `character-${Date.now()}-${Math.random()
      .toString(36).slice(2, 8)}`;

    const stats = {};

    attributes.forEach(([key]) => {
      stats[key] = 5;
    });

    return {
      id,
      name: "Novo personagem",
      age: 25,
      role: "Solo",
      pronouns: "",
      appearance: "",
      personality: "",
      background: "",
      origin: "",
      motivation: "",
      family: "",
      friends: "",
      enemies: "",
      tragedy: "",
      style: "",
      stats,
      skills: defaultSkills.map(name => ({
        id: `${id}-${name}`,
        name,
        level: 0
      })),
      roleAbility: "",
      roleAbilityLevel: 1,
      hp: 0,
      currentHP: 0,
      humanity: 0,
      currentHumanity: 0,
      armor: "",
      deathSave: 0,
      reputation: 0,
      eurobucks: 0,
      weapons: "",
      ammunition: "",
      equipment: "",
      cyberwareNotes: "",
      notes: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  function getSelected() {
    return characters.find(character => character.id === selectedId);
  }

  function ensureCharacter() {
    let character = getSelected();

    if (!character) {
      character = createEmptyCharacter();
      characters.push(character);
      selectedId = character.id;
      saveCharacters();
    }

    return character;
  }

  // =====================================================
  // ESTILIZAÇÃO DO MÓDULO
  // =====================================================

  if (!document.querySelector("#red-character-styles")) {
    const style = document.createElement("style");
    style.id = "red-character-styles";

    style.textContent = `
      #red-character-creator {
        color: var(--text, #eee);
        font-family: Inter, sans-serif;
        margin-bottom: 30px;
      }

      #red-character-creator * {
        box-sizing: border-box;
      }

      .rc-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 18px;
        flex-wrap: wrap;
        padding: 22px;
        margin-bottom: 20px;
        background: linear-gradient(120deg, #191919, #101113);
        border: 1px solid #ed292944;
        border-left: 4px solid #ed2929;
      }

      .rc-eyebrow {
        color: #ed2929;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 2px;
        margin-bottom: 7px;
      }

      .rc-header h2 {
        font-family: Rajdhani, sans-serif;
        font-size: 28px;
        margin: 0;
        text-transform: uppercase;
      }

      .rc-header p {
        color: #888;
        font-size: 12px;
        margin: 5px 0 0;
      }

      .rc-actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }

      .rc-button {
        border: 1px solid #ed2929;
        background: #ed2929;
        color: white;
        padding: 11px 15px;
        font-weight: 800;
        font-size: 11px;
        letter-spacing: 1px;
        cursor: pointer;
        transition: .2s;
      }

      .rc-button:hover {
        background: #a91919;
      }

      .rc-button.secondary {
        background: #171717;
        border-color: #444;
      }

      .rc-button.secondary:hover {
        border-color: #ed2929;
      }

      .rc-button.danger {
        background: #311313;
        border-color: #762323;
      }

      .rc-layout {
        display: grid;
        grid-template-columns: 235px minmax(0, 1fr);
        gap: 18px;
        align-items: start;
      }

      .rc-sidebar,
      .rc-main {
        min-width: 0;
        background: #101113;
        border: 1px solid #292929;
      }

      .rc-sidebar {
        padding: 15px;
      }

      .rc-sidebar-title {
        font-size: 10px;
        color: #ed2929;
        font-weight: 800;
        letter-spacing: 2px;
        margin: 5px 0 12px;
      }

      .rc-character-list {
        display: grid;
        gap: 7px;
      }

      .rc-character-option {
        width: 100%;
        padding: 12px;
        text-align: left;
        background: #171819;
        color: #aaa;
        border: 1px solid #292929;
        cursor: pointer;
      }

      .rc-character-option.active {
        border-color: #ed2929;
        background: #271515;
        color: white;
      }

      .rc-character-option strong,
      .rc-character-option span {
        display: block;
      }

      .rc-character-option strong {
        font-size: 12px;
      }

      .rc-character-option span {
        color: #888;
        font-size: 10px;
        margin-top: 5px;
      }

      .rc-tabs {
        display: flex;
        gap: 5px;
        padding: 12px;
        overflow-x: auto;
        border-bottom: 1px solid #292929;
        background: #141516;
      }

      .rc-tab {
        flex: 0 0 auto;
        background: transparent;
        border: 1px solid transparent;
        padding: 10px 13px;
        color: #888;
        font-size: 10px;
        font-weight: 800;
        cursor: pointer;
      }

      .rc-tab.active {
        color: white;
        background: #291515;
        border-color: #ed2929;
      }

      .rc-content {
        padding: 20px;
      }

      .rc-section-title {
        font-family: Rajdhani, sans-serif;
        font-size: 23px;
        text-transform: uppercase;
        margin: 0 0 5px;
      }

      .rc-section-description {
        font-size: 11px;
        color: #888;
        margin: 0 0 20px;
        line-height: 1.6;
      }

      .rc-form-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
      }

      .rc-field {
        display: flex;
        flex-direction: column;
        gap: 7px;
        min-width: 0;
      }

      .rc-field.full {
        grid-column: 1 / -1;
      }

      .rc-field label {
        color: #aaa;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 1px;
        text-transform: uppercase;
      }

      .rc-field input,
      .rc-field select,
      .rc-field textarea {
        width: 100%;
        min-width: 0;
        background: #090a0b;
        border: 1px solid #333;
        border-radius: 2px;
        padding: 11px;
        color: #eee;
        font: inherit;
        font-size: 12px;
        outline: none;
      }

      .rc-field textarea {
        resize: vertical;
        min-height: 90px;
        line-height: 1.6;
      }

      .rc-field input:focus,
      .rc-field select:focus,
      .rc-field textarea:focus {
        border-color: #ed2929;
      }

      .rc-attribute-grid {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 10px;
      }

      .rc-attribute {
        background: #171819;
        border: 1px solid #303030;
        padding: 12px 8px;
        text-align: center;
      }

      .rc-attribute strong {
        display: block;
        font-family: Rajdhani, sans-serif;
        font-size: 23px;
        color: #ed2929;
      }

      .rc-attribute span {
        display: block;
        color: #aaa;
        font-size: 9px;
        min-height: 24px;
        margin: 4px 0 8px;
      }

      .rc-attribute input {
        width: 100%;
        text-align: center;
        color: white;
        background: #090909;
        border: 1px solid #444;
        padding: 7px;
        font-weight: 800;
      }

      .rc-stat-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
        margin-bottom: 20px;
      }

      .rc-stat-card {
        padding: 14px;
        background: #191a1c;
        border-left: 3px solid #ed2929;
      }

      .rc-stat-card span {
        display: block;
        color: #888;
        font-size: 9px;
        letter-spacing: 1px;
        text-transform: uppercase;
      }

      .rc-stat-card strong {
        display: block;
        color: white;
        font-family: Rajdhani, sans-serif;
        font-size: 26px;
        margin-top: 5px;
      }

      .rc-skill-list {
        display: grid;
        gap: 7px;
      }

      .rc-skill-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 85px 38px;
        gap: 9px;
        align-items: center;
        background: #171819;
        padding: 9px;
        border: 1px solid #292929;
      }

      .rc-skill-row span {
        font-size: 11px;
      }

      .rc-skill-row input {
        width: 100%;
        padding: 7px;
        color: white;
        background: #090909;
        border: 1px solid #444;
      }

      .rc-remove-skill {
        border: 0;
        color: #ed2929;
        background: transparent;
        cursor: pointer;
        font-size: 18px;
      }

      .rc-add-skill {
        display: flex;
        gap: 8px;
        margin: 15px 0;
      }

      .rc-add-skill input {
        flex: 1;
        min-width: 0;
        padding: 10px;
        background: #090909;
        border: 1px solid #444;
        color: white;
      }

      .rc-subtitle {
        color: #ed2929;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 1.5px;
        margin: 24px 0 12px;
      }

      .rc-empty {
        padding: 20px;
        color: #777;
        border: 1px dashed #444;
        font-size: 12px;
        text-align: center;
      }

      .rc-status {
        margin-top: 15px;
        padding: 10px;
        color: #48ce79;
        background: #102017;
        font-size: 10px;
        display: none;
      }

      .rc-footer {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        padding: 13px 20px;
        border-top: 1px solid #292929;
        color: #777;
        font-size: 9px;
      }

      @media(max-width: 850px) {
        .rc-layout {
          grid-template-columns: 1fr;
        }

        .rc-character-list {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media(max-width: 600px) {
        .rc-form-grid {
          grid-template-columns: 1fr;
        }

        .rc-field.full {
          grid-column: auto;
        }

        .rc-attribute-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .rc-stat-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .rc-content {
          padding: 13px;
        }

        .rc-header {
          padding: 15px;
        }

        .rc-character-list {
          grid-template-columns: 1fr;
        }
      }
    `;

    document.head.appendChild(style);
  }

  // =====================================================
  // UTILITÁRIOS
  // =====================================================

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function numberValue(value, fallback = 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function calculate(character) {
    const body = numberValue(character.stats?.BODY, 5);
    const will = numberValue(character.stats?.WILL, 5);
    const emp = numberValue(character.stats?.EMP, 5);

    const hp = Math.ceil(10 + (5 * (body + will)) / 2);
    const humanity = emp * 10;

    return {
      hp,
      humanity,
      seriouslyWounded: Math.ceil(hp / 2),
      deathSave: body
    };
  }

  function updateDerived(character) {
    const result = calculate(character);

    character.hp = result.hp;
    character.humanity = result.humanity;
    character.deathSave = result.deathSave;

    if (character.currentHP === undefined || character.currentHP === null) {
      character.currentHP = result.hp;
    }

    if (
      character.currentHumanity === undefined ||
      character.currentHumanity === null
    ) {
      character.currentHumanity = result.humanity;
    }

    character.currentHP = Math.min(
      numberValue(character.currentHP, result.hp),
      result.hp
    );

    character.currentHumanity = Math.min(
      numberValue(character.currentHumanity, result.humanity),
      result.humanity
    );
  }

  function setValue(path, value) {
    const character = getSelected();
    if (!character) return;

    if (path.startsWith("stats.")) {
      const key = path.split(".")[1];
      character.stats[key] = numberValue(value);
      updateDerived(character);
    } else {
      character[path] = value;
    }

    character.updatedAt = new Date().toISOString();
    saveCharacters();
    render();
  }

  function notify(message) {
    const status = app.querySelector(".rc-status");
    if (!status) return;

    status.textContent = message;
    status.style.display = "block";

    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => {
      status.style.display = "none";
    }, 2500);
  }

  // =====================================================
  // ABAS
  // =====================================================

  const tabs = [
    ["identidade", "Identidade"],
    ["atributos", "Atributos"],
    ["pericias", "Perícias"],
    ["lifepath", "Lifepath"],
    ["combate", "Combate"],
    ["inventario", "Inventário"],
    ["anotacoes", "Anotações"]
  ];

  // =====================================================
  // CONTEÚDO: IDENTIDADE
  // =====================================================

  function renderIdentity(character) {
    return `
      <h3 class="rc-section-title">Identidade do operador</h3>
      <p class="rc-section-description">
        Informações pessoais e identificação do personagem.
      </p>

      <div class="rc-form-grid">
        ${field("Nome do personagem", "name", character.name)}
        ${field("Idade", "age", character.age, "number")}
        ${field("Pronomes", "pronouns", character.pronouns)}
        ${field("Aparência", "appearance", character.appearance, "textarea")}
        ${field("Personalidade", "personality", character.personality, "textarea")}
        ${field("História", "background", character.background, "textarea")}

        <div class="rc-field">
          <label>Role / Classe</label>
          <select data-field="role">
            ${roles.map(role => `
              <option value="${role}" ${character.role === role ? "selected" : ""}>
                ${role}
              </option>
            `).join("")}
          </select>
        </div>

        ${field("Habilidade de Role", "roleAbility", character.roleAbility)}
        ${field("Nível da habilidade de Role", "roleAbilityLevel", character.roleAbilityLevel, "number")}
        ${field("Reputação", "reputation", character.reputation, "number")}
      </div>
    `;
  }

  // =====================================================
  // CONTEÚDO: ATRIBUTOS
  // =====================================================

  function renderAttributes(character) {
    updateDerived(character);

    return `
      <h3 class="rc-section-title">Atributos</h3>
      <p class="rc-section-description">
        Configure os dez atributos principais do personagem.
        Os valores podem ser ajustados conforme o método de criação da campanha.
      </p>

      <div class="rc-attribute-grid">
        ${attributes.map(([key, label]) => `
          <div class="rc-attribute">
            <strong>${key}</strong>
            <span>${label}</span>
            <input
              type="number"
              min="0"
              max="20"
              value="${numberValue(character.stats[key], 5)}"
              data-stat="${key}"
              aria-label="${label}"
            >
          </div>
        `).join("")}
      </div>

      <div class="rc-subtitle">RESUMO AUTOMÁTICO</div>

      <div class="rc-stat-grid">
        ${statCard("Pontos de vida", character.hp)}
        ${statCard("Ferido gravemente", Math.ceil(character.hp / 2))}
        ${statCard("Humanidade máxima", character.humanity)}
        ${statCard("Death Save", character.deathSave)}
      </div>

      <p class="rc-section-description">
        Os cálculos são referências para Cyberpunk RED.
        Ajustes específicos da mesa podem ser feitos nas abas de combate.
      </p>
    `;
  }

  // =====================================================
  // CONTEÚDO: PERÍCIAS
  // =====================================================

  function renderSkills(character) {
    if (!Array.isArray(character.skills)) character.skills = [];

    return `
      <h3 class="rc-section-title">Perícias</h3>
      <p class="rc-section-description">
        Gerencie as perícias do personagem. Os níveis são editáveis
        e não existe distribuição automática obrigatória nesta versão.
      </p>

      <div class="rc-add-skill">
        <input id="rc-new-skill" type="text" placeholder="Nome da nova perícia">
        <button class="rc-button" data-action="add-skill">ADICIONAR</button>
      </div>

      <div class="rc-skill-list">
        ${character.skills.length === 0
          ? `<div class="rc-empty">NENHUMA PERÍCIA CADASTRADA.</div>`
          : character.skills.map((skill, index) => `
            <div class="rc-skill-row">
              <span>${escapeHTML(skill.name)}</span>
              <input
                type="number"
                min="0"
                max="20"
                value="${numberValue(skill.level)}"
                data-skill="${index}"
                aria-label="Nível de ${escapeHTML(skill.name)}"
              >
              <button
                class="rc-remove-skill"
                data-action="remove-skill"
                data-index="${index}"
                title="Remover perícia"
              >×</button>
            </div>
          `).join("")
        }
      </div>
    `;
  }

  // =====================================================
  // CONTEÚDO: LIFEPATH
  // =====================================================

  function renderLifepath(character) {
    return `
      <h3 class="rc-section-title">Lifepath</h3>
      <p class="rc-section-description">
        Registre a origem, os relacionamentos e os acontecimentos
        que moldaram a vida do personagem.
      </p>

      <div class="rc-form-grid">
        ${field("Origem", "origin", character.origin, "textarea")}
        ${field("Motivação", "motivation", character.motivation, "textarea")}
        ${field("Família", "family", character.family, "textarea")}
        ${field("Amigos", "friends", character.friends, "textarea")}
        ${field("Inimigos", "enemies", character.enemies, "textarea")}
        ${field("Tragédia pessoal", "tragedy", character.tragedy, "textarea")}
        ${field("Estilo e aparência social", "style", character.style, "textarea")}
      </div>
    `;
  }

  // =====================================================
  // CONTEÚDO: COMBATE
  // =====================================================

  function renderCombat(character) {
    updateDerived(character);

    return `
      <h3 class="rc-section-title">Estado de combate</h3>
      <p class="rc-section-description">
        Controle a condição física, proteção e sobrevivência do personagem.
      </p>

      <div class="rc-stat-grid">
        ${statCard("HP máximo", character.hp)}
        ${statCard("Humanidade máxima", character.humanity)}
        ${statCard("Death Save", character.deathSave)}
        ${statCard("Ferimento grave", Math.ceil(character.hp / 2))}
      </div>

      <div class="rc-form-grid">
        ${field("HP atual", "currentHP", character.currentHP, "number")}
        ${field("Humanidade atual", "currentHumanity", character.currentHumanity, "number")}
        ${field("Armadura / SP", "armor", character.armor)}
        ${field("Death Save personalizado", "deathSave", character.deathSave, "number")}
      </div>

      <div class="rc-subtitle">OBSERVAÇÕES DE COMBATE</div>

      <div class="rc-form-grid">
        ${field("Condições, ferimentos e efeitos", "combatNotes", character.combatNotes || "", "textarea")}
      </div>
    `;
  }

  // =====================================================
  // CONTEÚDO: INVENTÁRIO
  // =====================================================

  function renderInventory(character) {
    return `
      <h3 class="rc-section-title">Inventário</h3>
      <p class="rc-section-description">
        Registre armas, munições, equipamentos e recursos financeiros.
      </p>

      <div class="rc-form-grid">
        ${field("Eurobucks (€$)", "eurobucks", character.eurobucks, "number")}
        ${field("Armas", "weapons", character.weapons, "textarea")}
        ${field("Munições", "ammunition", character.ammunition, "textarea")}
        ${field("Equipamentos", "equipment", character.equipment, "textarea")}
        ${field("Anotações de Cyberware", "cyberwareNotes", character.cyberwareNotes, "textarea")}
      </div>

      <div class="rc-subtitle">CATÁLOGOS DA RED CORPORATION</div>

      <p class="rc-section-description">
        O Arsenal e o banco de Cyberware continuam disponíveis nas
        respectivas páginas do sistema. Use os campos acima para
        registrar o equipamento carregado pelo personagem.
      </p>
    `;
  }

  // =====================================================
  // CONTEÚDO: ANOTAÇÕES
  // =====================================================

  function renderNotes(character) {
    return `
      <h3 class="rc-section-title">Arquivo pessoal</h3>
      <p class="rc-section-description">
        Anotações privadas, objetivos, contatos e informações da campanha.
      </p>

      <div class="rc-form-grid">
        ${field("Anotações gerais", "notes", character.notes, "textarea")}
      </div>
    `;
  }

  // =====================================================
  // COMPONENTES HTML
  // =====================================================

  function field(label, name, value, type = "text") {
    const safeValue = escapeHTML(value);

    if (type === "textarea") {
      return `
        <div class="rc-field full">
          <label>${escapeHTML(label)}</label>
          <textarea data-field="${name}">${safeValue}</textarea>
        </div>
      `;
    }

    return `
      <div class="rc-field">
        <label>${escapeHTML(label)}</label>
        <input
          type="${type}"
          data-field="${name}"
          value="${safeValue}"
        >
      </div>
    `;
  }

  function statCard(label, value) {
    return `
      <div class="rc-stat-card">
        <span>${escapeHTML(label)}</span>
        <strong>${escapeHTML(value)}</strong>
      </div>
    `;
  }

  // =====================================================
  // RENDERIZAÇÃO PRINCIPAL
  // =====================================================

  function render() {
    const character = getSelected();

    app.innerHTML = `
      <div class="rc-header">
        <div>
          <div class="rc-eyebrow">NIGHT CITY DATABASE // PERSONNEL</div>
          <h2>Character Management</h2>
          <p>Sistema de criação e gerenciamento de operadores.</p>
        </div>

        <div class="rc-actions">
          <button class="rc-button secondary" data-action="export">
            EXPORTAR FICHA
          </button>
          <button class="rc-button" data-action="new">
            + NOVO PERSONAGEM
          </button>
        </div>
      </div>

      <div class="rc-layout">
        <aside class="rc-sidebar">
          <div class="rc-sidebar-title">OPERADORES REGISTRADOS</div>

          <div class="rc-character-list">
            ${characters.length === 0
              ? `<div class="rc-empty">NENHUM OPERADOR REGISTRADO.</div>`
              : characters.map(item => `
                <button
                  class="rc-character-option ${item.id === selectedId ? "active" : ""}"
                  data-character="${escapeHTML(item.id)}"
                >
                  <strong>${escapeHTML(item.name || "Sem nome")}</strong>
                  <span>${escapeHTML(item.role || "Sem classe")} // ${escapeHTML(item.age ?? "?")} ANOS</span>
                </button>
              `).join("")
            }
          </div>

          <div class="rc-subtitle">ARQUIVO LOCAL</div>
          <button class="rc-button secondary" style="width:100%" data-action="import">
            IMPORTAR FICHA JSON
          </button>

          <input
            type="file"
            id="rc-import-file"
            accept=".json,application/json"
            hidden
          >

          <div class="rc-status"></div>
        </aside>

        <main class="rc-main">
          ${character ? `
            <nav class="rc-tabs">
              ${tabs.map(([id, label]) => `
                <button
                  class="rc-tab ${currentTab === id ? "active" : ""}"
                  data-tab="${id}"
                >${label}</button>
              `).join("")}
            </nav>

            <section class="rc-content">
              ${renderCurrentTab(character)}
            </section>

            <footer class="rc-footer">
              <span>RED CORPORATION // CHARACTER DATABASE</span>
              <span>REGISTRO: ${escapeHTML(character.id)}</span>
            </footer>
          ` : `
            <div class="rc-content">
              <div class="rc-empty">
                CRIE UM PERSONAGEM PARA COMEÇAR.
              </div>
            </div>
          `}
        </main>
      </div>
    `;
  }

  function renderCurrentTab(character) {
    switch (currentTab) {
      case "atributos": return renderAttributes(character);
      case "pericias": return renderSkills(character);
      case "lifepath": return renderLifepath(character);
      case "combate": return renderCombat(character);
      case "inventario": return renderInventory(character);
      case "anotacoes": return renderNotes(character);
      default: return renderIdentity(character);
    }
  }

  // =====================================================
  // EVENTOS
  // =====================================================

  app.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.character) {
      selectedId = button.dataset.character;
      currentTab = "identidade";
      render();
      return;
    }

    if (button.dataset.tab) {
      currentTab = button.dataset.tab;
      render();
      return;
    }

    const action = button.dataset.action;

    if (action === "new") {
      const character = createEmptyCharacter();
      characters.push(character);
      selectedId = character.id;
      currentTab = "identidade";
      saveCharacters();
      render();
      notify("NOVO PERSONAGEM REGISTRADO.");
      return;
    }

    if (action === "add-skill") {
      const input = app.querySelector("#rc-new-skill");
      const name = input?.value.trim();

      if (!name) {
        notify("INFORME O NOME DA PERÍCIA.");
        return;
      }

      const character = getSelected();
      if (!character) return;

      if (!Array.isArray(character.skills)) character.skills = [];

      character.skills.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name,
        level: 0
      });

      saveCharacters();
      render();
      notify("PERÍCIA ADICIONADA.");
      return;
    }

    if (action === "remove-skill") {
      const character = getSelected();
      const index = Number(button.dataset.index);

      if (!character || !character.skills[index]) return;

      character.skills.splice(index, 1);
      saveCharacters();
      render();
      return;
    }

    if (action === "export") {
      exportCharacter();
      return;
    }

    if (action === "import") {
      app.querySelector("#rc-import-file")?.click();
      return;
    }

    if (action === "delete") {
      deleteCharacter();
    }
  });

  app.addEventListener("change", event => {
    const target = event.target;
    const character = getSelected();

    if (!character) return;

    if (target.dataset.field) {
      const key = target.dataset.field;
      let value = target.value;

      if (target.type === "number") {
        value = numberValue(value);
      }

      character[key] = value;

      if (key === "role" || key === "name" || key === "age") {
        character.updatedAt = new Date().toISOString();
        saveCharacters();
        render();
        return;
      }

      if (key === "deathSave") {
        character.deathSave = numberValue(value);
      }

      if (key === "currentHP") {
        character.currentHP = Math.max(
          0,
          Math.min(numberValue(value), character.hp)
        );
      }

      if (key === "currentHumanity") {
        character.currentHumanity = Math.max(
          0,
          Math.min(numberValue(value), character.humanity)
        );
      }

      character.updatedAt = new Date().toISOString();
      saveCharacters();
      notify("ALTERAÇÕES SALVAS.");
      return;
    }

    if (target.dataset.stat) {
      const key = target.dataset.stat;
      character.stats[key] = numberValue(target.value);
      updateDerived(character);
      character.updatedAt = new Date().toISOString();
      saveCharacters();
      render();
      notify("ATRIBUTO ATUALIZADO.");
      return;
    }

    if (target.dataset.skill !== undefined) {
      const index = Number(target.dataset.skill);
      const skill = character.skills?.[index];

      if (!skill) return;

      skill.level = numberValue(target.value);
      saveCharacters();
      notify("PERÍCIA ATUALIZADA.");
      return;
    }

    if (target.id === "rc-import-file") {
      importCharacter(target.files?.[0]);
    }
  });

  // =====================================================
  // EXPORTAÇÃO E IMPORTAÇÃO
  // =====================================================

  function exportCharacter() {
    const character = getSelected();

    if (!character) {
      notify("NENHUM PERSONAGEM SELECIONADO.");
      return;
    }

    const data = JSON.stringify(character, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${(character.name || "personagem")
      .replace(/[^a-z0-9-_]/gi, "_")}.json`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
    notify("FICHA EXPORTADA.");
  }

  function importCharacter(file) {
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);

        if (!imported || typeof imported !== "object") {
          throw new Error("Arquivo inválido.");
        }

        const character = {
          ...createEmptyCharacter(),
          ...imported,
          id: `character-${Date.now()}-${Math.random()
            .toString(36).slice(2, 8)}`
        };

        if (!character.stats || typeof character.stats !== "object") {
          character.stats = createEmptyCharacter().stats;
        }

        if (!Array.isArray(character.skills)) {
          character.skills = [];
        }

        updateDerived(character);

        characters.push(character);
        selectedId = character.id;
        currentTab = "identidade";

        saveCharacters();
        render();
        notify("PERSONAGEM IMPORTADO.");
      } catch (error) {
        console.error(error);
        notify("ERRO AO IMPORTAR. VERIFIQUE O ARQUIVO JSON.");
      }
    };

    reader.readAsText(file);
  }

  // =====================================================
  // EXCLUSÃO
  // =====================================================

  function deleteCharacter() {
    const character = getSelected();
    if (!character) return;

    const confirmed = window.confirm(
      `Deseja realmente excluir ${character.name}? Esta ação não poderá ser desfeita.`
    );

    if (!confirmed) return;

    characters = characters.filter(item => item.id !== selectedId);
    selectedId = characters[0]?.id || null;

    saveCharacters();
    render();
  }

  // =====================================================
  // BOTÃO DE EXCLUSÃO
  // =====================================================

  function addDeleteButton() {
    const actions = app.querySelector(".rc-header .rc-actions");

    if (!actions || actions.querySelector('[data-action="delete"]')) {
      return;
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = "rc-button danger";
    button.dataset.action = "delete";
    button.textContent = "EXCLUIR FICHA";

    actions.prepend(button);
  }

  // =====================================================
  // INTEGRAÇÃO COM O GERENCIADOR DE CYBERWARE
  // =====================================================

  function checkCyberwareIntegration() {
    const loadout = document.querySelector("#cyberware-loadout-app");

    if (!loadout) {
      console.warn(
        "RED CORPORATION: área de gerenciamento de Cyberware não encontrada."
      );
      return;
    }

    if (window.RED_CORPORATION_LOADOUT) {
      console.log(
        "RED CORPORATION: gerenciador de Cyberware detectado."
      );
    } else {
      console.log(
        "RED CORPORATION: o gerenciador de Cyberware será mantido separado."
      );
    }
  }

  // =====================================================
  // ATUALIZAÇÃO DE INTERFACE
  // =====================================================

  const originalRender = render;

  render = function () {
    originalRender();
    addDeleteButton();
  };

  // =====================================================
  // INICIALIZAÇÃO
  // =====================================================

  if (characters.length === 0) {
    const initialCharacter = createEmptyCharacter();
    characters.push(initialCharacter);
    selectedId = initialCharacter.id;
    saveCharacters();
  }

  characters.forEach(character => {
    if (!character.stats) {
      character.stats = createEmptyCharacter().stats;
    }

    if (!Array.isArray(character.skills)) {
      character.skills = [];
    }

    updateDerived(character);
  });

  saveCharacters();
  checkCyberwareIntegration();
  render();

  console.log("------------------------------------");
  console.log("RED CORPORATION - PERSONAGENS");
  console.log(`PERSONAGENS REGISTRADOS: ${characters.length}`);
  console.log("CRIADOR DE PERSONAGENS INICIALIZADO.");
  console.log("------------------------------------");

  // API pública para futuras integrações.
  window.RED_CORPORATION_CHARACTERS = {
    getCharacters: () => characters,
    getSelectedCharacter: () => getSelected(),
    save: saveCharacters,
    render
  };
});
