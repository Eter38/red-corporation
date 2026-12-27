
document.addEventListener("DOMContentLoaded", () => {
  console.log("RED CORPORATION: módulo Cyberware inicializado.");

  const page = document.querySelector("#page-cyberware");
  if (!page) {
    console.error("Seção #page-cyberware não encontrada.");
    return;
  }

  // ==========================================
  // BANCO INDEPENDENTE DE CYBERWARE
  // ==========================================

  const cyberware = [];

  function addCyberware(data) {
    cyberware.push({
      humanity: "A confirmar no livro",
      price: "A confirmar no livro",
      installation: "Instalação por profissional especializado",
      effects: "Consultar descrição do implante.",
      limitations: "Verificar requisitos e limitações na fonte.",
      source: "Adaptação RED CORPORATION",
      ...data
    });
  }

  const redItems = [
    ["neural-link","Neural Link","Neural","Neural","Conexão neural que permite a comunicação entre o cérebro e equipamentos cibernéticos."],
    ["interface-plugs","Interface Plugs","Neural","Neural","Conectores implantados para interação direta com equipamentos compatíveis."],
    ["chipware-socket","Chipware Socket","Neural","Neural","Compartimento neural para utilização de chips compatíveis."],
    ["memory-chip","Memory Chip","Neural","Neural","Armazenamento de informações e dados digitais."],
    ["cyberaudio","Cyberaudio Suite","Auditivo","Cabeça","Sistema auditivo cibernético que substitui ou aprimora o ouvido."],
    ["audio-recorder","Audio Recorder","Auditivo","Cabeça","Grava sons captados pelo sistema auditivo."],
    ["amplified-hearing","Amplified Hearing","Auditivo","Cabeça","Amplifica sons e facilita a percepção de ruídos distantes."],
    ["radio-communicator","Radio Communicator","Auditivo","Cabeça","Permite comunicação por rádio através do sistema auditivo."],
    ["cybereye","Cybereye","Ocular","Cabeça","Olho cibernético que pode receber aprimoramentos compatíveis."],
    ["image-enhancement","Image Enhancement","Ocular","Cabeça","Aprimora a capacidade de análise visual."],
    ["teleoptics","TeleOptics","Ocular","Cabeça","Permite observar objetos distantes com maior clareza."],
    ["lowlight","Low Light","Ocular","Cabeça","Melhora a visão em ambientes com pouca iluminação."],
    ["infrared","Thermal / Infrared","Ocular","Cabeça","Permite detectar assinaturas térmicas."],
    ["cyberarm","Cyberarm","Membros","Braços","Substituição cibernética de um braço."],
    ["cyberleg","Cyberleg","Membros","Pernas","Substituição cibernética de uma perna."],
    ["grafted-muscle","Grafted Muscle and Bone Lace","Interno","Corpo","Aprimoramentos musculares e ósseos para aumentar a capacidade física."],
    ["subdermal-armor","Subdermal Armor","Interno","Corpo","Proteção instalada sob a pele."],
    ["nasal-filters","Nasal Filters","Interno","Cabeça","Filtros nasais contra partículas e contaminantes."],
    ["toxin-binders","Toxin Binders","Interno","Corpo","Sistema de proteção contra determinadas toxinas."],
    ["pain-editor","Pain Editor","Interno","Corpo","Sistema cibernético que altera a percepção da dor."],
    ["skill-chip","Skill Chip","Neural","Neural","Chip de habilidade compatível com o sistema neural."],
    ["light-tattoo","Light Tattoo","Externo","Pele","Tatuagem luminosa com padrões personalizáveis."],
    ["chemskin","Chemskin","Externo","Pele","Modificação química da pele."],
    ["techhair","Techhair","Externo","Cabeça","Cabelo tecnológico com funções estéticas e eletrônicas."],
    ["shift-tacts","Shift Tacts","Externo","Pele","Modificação cosmética que altera a aparência da pele."]
  ];

  redItems.forEach(([id, name, category, location, description]) => {
    addCyberware({
      id: `red-cyberware-${id}`,
      name,
      system: "red",
      category,
      location,
      description,
      effects: description,
      source: "Cyberpunk RED — referência de catálogo. Confirmar dados mecânicos no livro."
    });
  });

  const items2077 = [
    ["kiroshi-optics","Kiroshi Optics","Ocular","Cabeça","Sistema óptico cibernético com recursos de análise visual."],
    ["ballistic-coprocessor","Ballistic Coprocessor","Neural","Braços","Implante que auxilia no controle de ricochetes de projéteis."],
    ["smart-link","Smart Link","Neural","Mãos","Interface que permite utilizar armas inteligentes compatíveis."],
    ["sandevistan","Sandevistan","Neural","Coluna","Sistema de aceleração de reflexos e percepção temporal."],
    ["kerenzikov","Kerenzikov","Neural","Neural","Implante que acelera a percepção e os reflexos em determinadas situações."],
    ["cyberdeck","Cyberdeck","Neural","Neural","Plataforma cibernética para operações de invasão digital."],
    ["berserk","Berserk","Neural","Neural","Sistema que amplia capacidades físicas durante o combate."],
    ["mantis-blades","Mantis Blades","Armas","Braços","Lâminas retráteis implantadas nos antebraços."],
    ["gorilla-arms","Gorilla Arms","Armas","Braços","Braços reforçados para combate corpo a corpo e força física."],
    ["monowire","Monowire","Armas","Braços","Fio monomolecular retrátil para ataques de curto alcance."],
    ["projectile-launch-system","Projectile Launch System","Armas","Braços","Lançador de projéteis integrado ao braço."],
    ["reinforced-tendons","Reinforced Tendons","Membros","Pernas","Aprimoramento dos tendões para mobilidade e saltos."],
    ["fortified-ankles","Fortified Ankles","Membros","Pernas","Aprimoramento dos tornozelos para saltos e movimentação."],
    ["subdermal-armor","Subdermal Armor","Interno","Corpo","Blindagem implantada sob a pele."],
    ["biomonitor","Biomonitor","Interno","Corpo","Monitora parâmetros biológicos do usuário."],
    ["blood-pump","Blood Pump","Interno","Corpo","Sistema de bombeamento sanguíneo auxiliar."],
    ["second-heart","Second Heart","Interno","Corpo","Implante cardíaco auxiliar para situações críticas."],
    ["adrenaline-booster","Adrenaline Booster","Interno","Corpo","Sistema de estímulo fisiológico."],
    ["microgenerator","Microgenerator","Interno","Corpo","Gerador interno de energia para sistemas compatíveis."],
    ["epimorphic-skeleton","Epimorphic Skeleton","Interno","Corpo","Aprimoramento estrutural do esqueleto."],
    ["bionic-joints","Bionic Joints","Interno","Corpo","Articulações cibernéticas reforçadas."],
    ["newton-module","Newton Module","Neural","Corpo","Módulo de assistência de movimento."],
    ["mechatronic-core","Mechatronic Core","Interno","Corpo","Núcleo mecânico de aprimoramento corporal."],
    ["camouflage-system","Camouflage System","Externo","Corpo","Sistema de camuflagem corporal."],
    ["pain-editor","Pain Editor","Interno","Corpo","Sistema de controle da percepção de dor."]
  ];

  items2077.forEach(([id, name, category, location, description]) => {
    addCyberware({
      id: `cp2077-cyberware-${id}`,
      name,
      system: "2077",
      category,
      location,
      description,
      effects: description,
      source: "Cyberpunk 2077 — adaptação RED CORPORATION para RPG."
    });
  });

  // ==========================================
  // INTERFACE
  // ==========================================

  page.innerHTML = `
    <span class="eyebrow">DATABASE / CYBERWARE</span>
    <h2>Cyberware</h2>
    <p>Catálogo de implantes, modificações e aprimoramentos cibernéticos.</p>

    <div class="arsenal-toolbar">
      <input
        id="cyberware-search"
        class="arsenal-search"
        type="search"
        placeholder="Pesquisar implante, efeito ou categoria..."
        autocomplete="off"
      >

      <div class="arsenal-filters" id="cyberware-system-filters">
        <button type="button" class="arsenal-filter active" data-system="todos">TODOS</button>
        <button type="button" class="arsenal-filter" data-system="red">CYBERPUNK RED</button>
        <button type="button" class="arsenal-filter" data-system="2077">CYBERPUNK 2077</button>
      </div>

      <div class="arsenal-filters" id="cyberware-category-filters">
        <button type="button" class="arsenal-filter active" data-category="todas">TODAS AS CATEGORIAS</button>
        <button type="button" class="arsenal-filter" data-category="Ocular">OCULAR</button>
        <button type="button" class="arsenal-filter" data-category="Auditivo">AUDITIVO</button>
        <button type="button" class="arsenal-filter" data-category="Neural">NEURAL</button>
        <button type="button" class="arsenal-filter" data-category="Membros">MEMBROS</button>
        <button type="button" class="arsenal-filter" data-category="Interno">INTERNO</button>
        <button type="button" class="arsenal-filter" data-category="Externo">EXTERNO</button>
        <button type="button" class="arsenal-filter" data-category="Armas">ARMAS</button>
      </div>
    </div>

    <p id="cyberware-count" class="weapon-system"></p>
    <div id="cyberware-grid" class="arsenal-grid"></div>

    <div class="cyberware-note">
      <strong>NOTA DO BANCO DE DADOS</strong>
      <p>Os registros de Cyberpunk 2077 são adaptações para campanhas de RPG.
      Valores de Humanity Loss, preços e requisitos mecânicos devem ser definidos
      ou confirmados pelo mestre. Não são apresentados como regras oficiais de RED.</p>
    </div>
  `;

  // ==========================================
  // ESTILOS DO MÓDULO
  // ==========================================

  const style = document.createElement("style");
  style.textContent = `
    .cyberware-note {
      margin-top: 28px;
      padding: 18px;
      background: #151515;
      border-left: 3px solid #ed2929;
      color: #aaa;
      line-height: 1.6;
    }

    .cyberware-note strong {
      color: #ed2929;
      font-size: 12px;
      letter-spacing: 1px;
    }

    .cyberware-note p {
      margin-bottom: 0;
    }

    .cyberware-modal {
      position: fixed;
      inset: 0;
      z-index: 10000;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(0,0,0,.9);
      backdrop-filter: blur(8px);
    }

    .cyberware-modal.open {
      display: flex;
    }

    .cyberware-modal-content {
      position: relative;
      width: min(720px, 100%);
      max-height: 85vh;
      overflow-y: auto;
      padding: 30px;
      background: #111;
      border: 1px solid #ed2929;
      border-radius: 8px;
      color: #eee;
    }

    .cyberware-modal-content h2 {
      color: #ed2929;
      margin: 14px 0;
    }

    .cyberware-modal-content p {
      color: #aaa;
      line-height: 1.6;
    }

    .cyberware-modal-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      margin-top: 22px;
    }

    .cyberware-modal-stat {
      padding: 13px;
      background: #191919;
      border-left: 2px solid #ed2929;
      overflow-wrap: anywhere;
    }

    .cyberware-modal-stat span {
      display: block;
      color: #888;
      font-size: 11px;
      margin-bottom: 7px;
      text-transform: uppercase;
    }

    .cyberware-modal-stat strong {
      color: #fff;
      font-size: 14px;
    }

    .cyberware-modal-close {
      position: absolute;
      top: 12px;
      right: 15px;
      border: 0;
      background: transparent;
      color: #ed2929;
      font-size: 26px;
      cursor: pointer;
    }

    @media(max-width: 500px) {
      .cyberware-modal-grid {
        grid-template-columns: 1fr;
      }

      .cyberware-modal-content {
        padding: 22px;
      }
    }
  `;
  document.head.appendChild(style);

  // ==========================================
  // MODAL DE DETALHES
  // ==========================================

  const modal = document.createElement("div");
  modal.className = "cyberware-modal";

  const content = document.createElement("div");
  content.className = "cyberware-modal-content";

  const close = document.createElement("button");
  close.type = "button";
  close.className = "cyberware-modal-close";
  close.textContent = "×";
  close.setAttribute("aria-label", "Fechar ficha");

  const system = document.createElement("span");
  system.className = "weapon-system";

  const title = document.createElement("h2");
  const description = document.createElement("p");

  const details = document.createElement("div");
  details.className = "cyberware-modal-grid";

  content.append(close, system, title, description, details);
  modal.appendChild(content);
  document.body.appendChild(modal);

  function closeModal() {
    modal.classList.remove("open");
  }

  close.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });

  function openCyberware(id) {
    const item = cyberware.find(entry => entry.id === id);
    if (!item) return;

    system.textContent = item.system === "red"
      ? "CYBERPUNK RED"
      : "CYBERPUNK 2077 / ADAPTAÇÃO";

    title.textContent = item.name;
    description.textContent = item.description;
    details.replaceChildren();

    const fields = [
      ["Sistema", item.system === "red" ? "Cyberpunk RED" : "Cyberpunk 2077"],
      ["Categoria", item.category],
      ["Localização", item.location],
      ["Humanidade", item.humanity],
      ["Preço", item.price],
      ["Instalação", item.installation],
      ["Efeitos", item.effects],
      ["Limitações", item.limitations],
      ["Fonte", item.source]
    ];

    fields.forEach(([label, value]) => {
      const box = document.createElement("div");
      box.className = "cyberware-modal-stat";

      const heading = document.createElement("span");
      heading.textContent = label;

      const text = document.createElement("strong");
      text.textContent = value || "Não informado";

      box.append(heading, text);
      details.appendChild(box);
    });

    modal.classList.add("open");
  }

  // ==========================================
  // PESQUISA E FILTROS
  // ==========================================

  const search = page.querySelector("#cyberware-search");
  const grid = page.querySelector("#cyberware-grid");
  const count = page.querySelector("#cyberware-count");

  let selectedSystem = "todos";
  let selectedCategory = "todas";

  const systemButtons = page.querySelectorAll("[data-system]");
  const categoryButtons = page.querySelectorAll("[data-category]");

  function renderCyberware() {
    const term = search.value.toLowerCase().trim();

    const filtered = cyberware.filter(item => {
      const searchable = [
        item.name,
        item.category,
        item.location,
        item.description,
        item.effects,
        item.limitations,
        item.source,
        item.system
      ].join(" ").toLowerCase();

      const matchesSearch = searchable.includes(term);
      const matchesSystem =
        selectedSystem === "todos" || item.system === selectedSystem;
      const matchesCategory =
        selectedCategory === "todas" || item.category === selectedCategory;

      return matchesSearch && matchesSystem && matchesCategory;
    });

    count.textContent = `${filtered.length} / ${cyberware.length} REGISTROS ENCONTRADOS`;
    grid.replaceChildren();

    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "arsenal-empty";
      empty.textContent = "NENHUM IMPLANTE ENCONTRADO.";
      grid.appendChild(empty);
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement("article");
      card.className = "weapon-card";

      const badge = document.createElement("span");
      badge.className = "weapon-system";
      badge.textContent = item.system === "red"
        ? "CYBERPUNK RED"
        : "CYBERPUNK 2077";

      const name = document.createElement("h4");
      name.textContent = item.name;

      const desc = document.createElement("p");
      desc.textContent = item.description;

      const stats = document.createElement("div");
      stats.className = "weapon-stats";

      [
        ["Categoria", item.category],
        ["Localização", item.location],
        ["Humanidade", item.humanity],
        ["Preço", item.price]
      ].forEach(([label, value]) => {
        const stat = document.createElement("div");
        stat.className = "weapon-stat";

        const small = document.createElement("span");
        small.textContent = label;

        const strong = document.createElement("strong");
        strong.textContent = value;

        stat.append(small, strong);
        stats.appendChild(stat);
      });

      const button = document.createElement("button");
      button.type = "button";
      button.className = "weapon-details";
      button.textContent = "CONSULTAR IMPLANTE";
      button.addEventListener("click", () => openCyberware(item.id));

      card.append(badge, name, desc, stats, button);
      grid.appendChild(card);
    });
  }

  search.addEventListener("input", renderCyberware);

  systemButtons.forEach(button => {
    button.addEventListener("click", () => {
      selectedSystem = button.dataset.system;

      systemButtons.forEach(item => {
        item.classList.toggle("active", item === button);
      });

      renderCyberware();
    });
  });

  categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.category;

      categoryButtons.forEach(item => {
        item.classList.toggle("active", item === button);
      });

      renderCyberware();
    });
  });

  // ==========================================
  // NAVEGAÇÃO DO CARTÃO DA BIBLIOTECA
  // ==========================================

  document.querySelectorAll(".feature-card").forEach(card => {
    const heading = card.querySelector("h4");

    if (heading && heading.textContent.trim().toUpperCase() === "CYBERWARE") {
      card.style.cursor = "pointer";
      card.addEventListener("click", () => {
        document.querySelectorAll(".page-view").forEach(section => {
          section.hidden = true;
        });

        page.hidden = false;

        document.querySelectorAll(".nav-item").forEach(item => {
          item.classList.toggle("active", item.dataset.page === "cyberware");
        });

        const pageTitle = document.querySelector("#page-title");
        const breadcrumb = document.querySelector("#breadcrumb-page");

        if (pageTitle) pageTitle.textContent = "Cyberware";
        if (breadcrumb) breadcrumb.textContent = "CYBERWARE";

        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  });

  // ==========================================
  // AUDITORIA
  // ==========================================

  function auditCyberware() {
    const redCount = cyberware.filter(item => item.system === "red").length;
    const count2077 = cyberware.filter(item => item.system === "2077").length;

    const duplicateIds = cyberware
      .map(item => item.id)
      .filter((id, index, array) => array.indexOf(id) !== index);

    const valid =
      redCount === 25 &&
      count2077 === 25 &&
      cyberware.length === 50 &&
      duplicateIds.length === 0;

    console.log("------------------------------------");
    console.log("RED CORPORATION - AUDITORIA CYBERWARE");
    console.log("------------------------------------");
    console.log("CYBERPUNK RED:", redCount);
    console.log("CYBERPUNK 2077:", count2077);
    console.log("TOTAL:", cyberware.length);
    console.log("IDs duplicados:", duplicateIds.length ? duplicateIds : "Nenhum");
    console.log(valid ? "CYBERWARE VALIDADO." : "ERRO NA AUDITORIA.");
    console.log("------------------------------------");

    return { redCount, count2077, total: cyberware.length, duplicateIds, valid };
  }

  renderCyberware();

  const audit = auditCyberware();

  if (!audit.valid) {
    console.error("A AUDITORIA DO CYBERWARE ENCONTROU PROBLEMAS.");
  }

  // Disponibiliza uma cópia de consulta no console.
  window.RED_CORPORATION_CYBERWARE = cyberware;
});
