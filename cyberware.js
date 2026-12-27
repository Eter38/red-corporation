
document.addEventListener("DOMContentLoaded", () => {
  console.log("RED CORPORATION: módulo Cyberware inicializado.");

  const page = document.querySelector("#page-cyberware");

  if (!page) {
    console.error("Seção #page-cyberware não encontrada.");
    return;
  }

  // ==========================================
  // BANCO DE DADOS
  // ==========================================

  const cyberware = [];

  function addCyberware(data) {
    cyberware.push({
      humanity: "A confirmar no livro",
      price: "A confirmar no livro",
      installation: "Instalação por profissional especializado",
      effects: "Consultar descrição do implante.",
      limitations: "Verificar requisitos e limitações na fonte.",

      damage: "Não informado / verificar regras",
      damageType: "Não definido",
      combatEffects: "Consultar efeitos específicos do implante.",
      bonuses: "Nenhum bônus numérico cadastrado.",
      requirements: "A confirmar no livro ou definir com o mestre.",
      slots: "A confirmar no livro.",
      installationLevel: "A confirmar",
      mechanicsStatus: "Pendente de confirmação",

      source: "Adaptação RED CORPORATION",
      ...data
    });
  }

  function addBatch(items, system, prefix, source) {
    items.forEach(([id, name, category, location, description]) => {
      addCyberware({
        id: `${prefix}-${id}`,
        name,
        system,
        category,
        location,
        description,
        effects: description,
        source
      });
    });
  }

  // ==========================================
  // CYBERPUNK RED - 25 ORIGINAIS
  // ==========================================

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

  addBatch(
    redItems,
    "red",
    "red-cyberware",
    "Cyberpunk RED — referência de catálogo. Confirmar dados mecânicos no livro."
  );

  // ==========================================
  // CYBERPUNK RED - 20 EXPANSÕES
  // ==========================================

  const redExpansion = [
    ["linear-frame-sigma","Linear Frame Sigma","Membros","Corpo","Estrutura cibernética de suporte físico que amplia a capacidade de força do usuário."],
    ["linear-frame-beta","Linear Frame Beta","Membros","Corpo","Estrutura de suporte corporal de alto desempenho para aprimoramento físico."],
    ["wolvers","Wolvers","Armas","Braços","Lâminas retráteis instaladas nos braços para combate próximo."],
    ["rippers","Rippers","Armas","Dedos","Lâminas retráteis instaladas nos dedos."],
    ["scratchers","Scratchers","Armas","Dedos","Garras cibernéticas para ataques e escalada."],
    ["popup-melee-weapon","Popup Melee Weapon","Armas","Braços","Arma corpo a corpo escondida dentro de um membro cibernético."],
    ["popup-shield","Popup Shield","Defensivo","Braços","Escudo retrátil integrado a um membro cibernético."],
    ["tool-hand","Tool Hand","Membros","Mãos","Mão modificada para receber ferramentas e acessórios especializados."],
    ["grapple-hand","Grapple Hand","Membros","Mãos","Mecanismo de agarramento integrado à mão cibernética."],
    ["cyberfinger","Cyberfinger","Membros","Dedos","Dedo cibernético substituto com espaço para modificações."],
    ["cyberarm-holster","Cyberarm Holster","Membros","Braços","Compartimento oculto para armazenar pequenos objetos em um braço cibernético."],
    ["cyberarm-smg","Cyberarm SMG","Armas","Braços","Sistema experimental de arma compacta integrada ao braço."],
    ["cyberoptic-camera","Cyberoptic Camera","Ocular","Cabeça","Câmera integrada ao sistema ocular para registrar imagens."],
    ["microvideo","Microvideo","Ocular","Cabeça","Sistema de gravação de vídeo em miniatura integrado ao olho."],
    ["targeting-scope","Targeting Scope","Ocular","Cabeça","Módulo de assistência visual para identificação e acompanhamento de alvos."],
    ["anti-dazzle","Anti-Dazzle","Ocular","Cabeça","Filtro ocular contra clarões e excesso repentino de luminosidade."],
    ["nasal-filter-upgrade","Advanced Nasal Filters","Interno","Cabeça","Versão adaptada de filtros nasais para proteção contra contaminantes."],
    ["skinwatch","Skinwatch","Externo","Pele","Dispositivo de relógio integrado à superfície da pele."],
    ["cyberlimb-hydraulics","Hydraulic Cyberlimb","Membros","Braços e pernas","Sistema hidráulico experimental para membros cibernéticos."],
    ["cyberlimb-reinforcement","Reinforced Cyberlimb","Membros","Braços e pernas","Reforço estrutural de membros artificiais para suportar maior esforço."]
  ];

  addBatch(
    redExpansion,
    "red",
    "red-expansion",
    "Adaptação RED CORPORATION para Cyberpunk RED. Confirmar compatibilidade e regras com o mestre."
  );

  // ==========================================
  // CYBERPUNK 2077 - 25 ORIGINAIS
  // ==========================================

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

  addBatch(
    items2077,
    "2077",
    "cp2077-cyberware",
    "Cyberpunk 2077 — adaptação RED CORPORATION para RPG."
  );

  // ==========================================
  // CYBERPUNK 2077 - 20 EXPANSÕES
  // ==========================================

  const expansion2077 = [
    ["optical-camo","Optical Camo","Externo","Corpo","Sistema de camuflagem óptica que dificulta a identificação visual do usuário."],
    ["reflex-tuner","Reflex Tuner","Neural","Neural","Sistema que auxilia na resposta do usuário diante de ameaças."],
    ["synaptic-accelerator","Synaptic Accelerator","Neural","Neural","Implante de aceleração da resposta neural."],
    ["visual-cortex-support","Visual Cortex Support","Ocular","Cabeça","Módulo de assistência para processamento e análise visual."],
    ["trajectory-analysis","Trajectory Analysis","Ocular","Cabeça","Sistema de análise de trajetórias e movimentação de projéteis."],
    ["threat-detector","Threat Detector","Ocular","Cabeça","Assistência visual para identificação de ameaças próximas."],
    ["night-vision","Night Vision","Ocular","Cabeça","Sistema de visão aprimorada em ambientes escuros."],
    ["thermal-optics","Thermal Optics","Ocular","Cabeça","Sistema óptico adaptado para leitura de assinaturas térmicas."],
    ["titanium-bones","Titanium Bones","Interno","Esqueleto","Reforço estrutural do esqueleto com componentes metálicos."],
    ["dense-marrow","Dense Marrow","Interno","Esqueleto","Modificação estrutural para aprimoramento da resistência corporal."],
    ["microrotors","Microrotors","Interno","Corpo","Componentes mecânicos para assistência de movimentos."],
    ["bionic-lungs","Bionic Lungs","Interno","Pulmões","Sistema respiratório artificial de alto desempenho."],
    ["lynx-paws","Lynx Paws","Membros","Pernas","Modificação dos pés para movimentação silenciosa."],
    ["shock-n-awe","Shock-N-Awe","Defensivo","Corpo","Sistema defensivo que libera uma descarga elétrica em situações específicas."],
    ["electroshock-implant","Electroshock Implant","Defensivo","Corpo","Implante experimental que produz descargas elétricas."],
    ["nano-relays","Nano Relays","Neural","Neural","Rede de comunicação interna para componentes cibernéticos."],
    ["mechatronic-hand","Mechatronic Hand","Membros","Mãos","Mão artificial com mecanismos de precisão."],
    ["hydraulic-ram","Hydraulic Ram","Membros","Braços","Sistema hidráulico de assistência para movimentos de força."],
    ["limb-stabilizer","Limb Stabilizer","Membros","Braços","Sistema de estabilização para membros cibernéticos."],
    ["dermal-weave","Dermal Weave","Interno","Pele","Malha tecnológica implantada sob a pele para proteção corporal."]
  ];

  addBatch(
    expansion2077,
    "2077",
    "cp2077-expansion",
    "Adaptação RED CORPORATION inspirada em Cyberpunk 2077. Não representa estatísticas oficiais do jogo."
  );

  // ==========================================
  // IDENTIFICAÇÃO DAS REGRAS
  // ==========================================

  cyberware.forEach(item => {
    if (item.system === "red") {
      item.mechanicsStatus =
        item.source.includes("Adaptação")
          ? "Adaptação RED CORPORATION"
          : "Referência RED — confirmar no livro";
    } else {
      item.mechanicsStatus = "Adaptação RED CORPORATION";
    }

    if (item.category === "Armas") {
      item.damage = "A definir conforme arma e sistema de combate.";
      item.damageType = "Corpo a corpo / especial";
      item.combatEffects = item.description;
    }

    if (item.category === "Defensivo") {
      item.combatEffects = item.description;
      item.damage = "Não aplicável ou dano reativo a definir.";
    }

    if (item.category === "Membros") {
      item.bonuses = "Bônus físicos e de mobilidade a confirmar.";
    }

    if (item.category === "Ocular" || item.category === "Auditivo") {
      item.bonuses = "Bônus de percepção a confirmar.";
    }

    if (item.category === "Neural") {
      item.bonuses = "Bônus neurais e de interface a confirmar.";
    }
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
        <button type="button" class="arsenal-filter active" data-category="todas">
          TODAS AS CATEGORIAS
        </button>
      </div>
    </div>

    <p id="cyberware-count" class="weapon-system"></p>

    <div id="cyberware-grid" class="arsenal-grid"></div>

    <section class="cyberware-rules">
      <span class="eyebrow">SYSTEM / RULES</span>
      <h3>Regras de instalação</h3>

      <div class="cyberware-rules-grid">
        <article>
          <strong>ESPAÇOS</strong>
          <p>Implantes podem ocupar espaços de opções. O limite e os requisitos dependem da categoria e dos componentes fundamentais.</p>
        </article>

        <article>
          <strong>HUMANIDADE</strong>
          <p>A perda de Humanidade depende do implante. Não instale valores genéricos como se fossem oficiais.</p>
        </article>

        <article>
          <strong>INSTALAÇÃO</strong>
          <p>Instalações podem exigir clínica, hospital ou profissional especializado, conforme o procedimento.</p>
        </article>

        <article>
          <strong>ADAPTAÇÕES</strong>
          <p>Implantes de 2077 e expansões caseiras precisam de aprovação e balanceamento do mestre.</p>
        </article>
      </div>
    </section>

    <div class="cyberware-note">
      <strong>NOTA DO BANCO DE DADOS</strong>
      <p>
        Os registros de Cyberpunk 2077 são adaptações para campanhas de RPG.
        Valores de dano, bônus, Humanity Loss, preços e requisitos mecânicos
        ainda precisam ser confirmados ou definidos pelo mestre.
        O sistema identifica os campos pendentes sem apresentar estimativas
        como regras oficiais.
      </p>
    </div>
  `;

  // ==========================================
  // FILTROS AUTOMÁTICOS
  // ==========================================

  const categoryContainer =
    page.querySelector("#cyberware-category-filters");

  const categories = [...new Set(
    cyberware.map(item => item.category)
  )].sort();

  categories.forEach(category => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "arsenal-filter";
    button.dataset.category = category;
    button.textContent = category.toUpperCase();

    categoryContainer.appendChild(button);
  });

  // ==========================================
  // ESTILOS
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `
    .cyberware-note,
    .cyberware-rules {
      margin-top: 28px;
      padding: 20px;
      background: #151515;
      border-left: 3px solid #ed2929;
      color: #aaa;
      line-height: 1.6;
    }

    .cyberware-note strong,
    .cyberware-rules strong {
      color: #ed2929;
      font-size: 12px;
      letter-spacing: 1px;
    }

    .cyberware-note p,
    .cyberware-rules p {
      margin-bottom: 0;
    }

    .cyberware-rules h3 {
      color: #eee;
      margin: 8px 0 18px;
    }

    .cyberware-rules-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }

    .cyberware-rules-grid article {
      padding: 14px;
      background: #1b1b1b;
      border: 1px solid #292929;
    }

    .cyberware-rules-grid p {
      margin-top: 8px;
      font-size: 13px;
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
      width: min(850px, 100%);
      max-height: 88vh;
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

    .cyberware-modal-section {
      margin-top: 25px;
      padding-top: 18px;
      border-top: 1px solid #292929;
    }

    .cyberware-modal-section h3 {
      color: #ed2929;
      font-size: 14px;
      letter-spacing: 1px;
      margin-bottom: 14px;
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

    .cyberware-status {
      display: inline-block;
      margin-top: 12px;
      padding: 5px 9px;
      border: 1px solid #633;
      color: #ed7777;
      font-size: 10px;
      letter-spacing: .8px;
    }

    @media(max-width: 600px) {
      .cyberware-modal-grid,
      .cyberware-rules-grid {
        grid-template-columns: 1fr;
      }

      .cyberware-modal-content {
        padding: 22px;
      }
    }
  `;

  document.head.appendChild(style);

  // ==========================================
  // MODAL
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

  const status = document.createElement("span");
  status.className = "cyberware-status";

  const details = document.createElement("div");
  details.className = "cyberware-modal-grid";

  const combatSection = document.createElement("section");
  combatSection.className = "cyberware-modal-section";

  const combatTitle = document.createElement("h3");
  combatTitle.textContent = "COMBATE E ATRIBUTOS";

  const combatDetails = document.createElement("div");
  combatDetails.className = "cyberware-modal-grid";

  combatSection.append(combatTitle, combatDetails);

  const installationSection = document.createElement("section");
  installationSection.className = "cyberware-modal-section";

  const installationTitle = document.createElement("h3");
  installationTitle.textContent = "INSTALAÇÃO E REQUISITOS";

  const installationDetails = document.createElement("div");
  installationDetails.className = "cyberware-modal-grid";

  installationSection.append(
    installationTitle,
    installationDetails
  );

  content.append(
    close,
    system,
    title,
    description,
    status,
    details,
    combatSection,
    installationSection
  );

  modal.appendChild(content);
  document.body.appendChild(modal);

  function closeModal() {
    modal.classList.remove("open");
  }

  close.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeModal();
    }
  });

  function createStat(label, value) {
    const box = document.createElement("div");
    box.className = "cyberware-modal-stat";

    const heading = document.createElement("span");
    heading.textContent = label;

    const text = document.createElement("strong");
    text.textContent = value || "Não informado";

    box.append(heading, text);

    return box;
  }

  function openCyberware(id) {
    const item = cyberware.find(entry => entry.id === id);

    if (!item) return;

    system.textContent = item.system === "red"
      ? "CYBERPUNK RED"
      : "CYBERPUNK 2077 / ADAPTAÇÃO";

    title.textContent = item.name;
    description.textContent = item.description;
    status.textContent = item.mechanicsStatus;

    details.replaceChildren();
    combatDetails.replaceChildren();
    installationDetails.replaceChildren();

    [
      ["Sistema", item.system === "red" ? "Cyberpunk RED" : "Cyberpunk 2077"],
      ["Categoria", item.category],
      ["Localização", item.location],
      ["Humanidade", item.humanity],
      ["Preço", item.price],
      ["Fonte", item.source],
      ["Efeitos", item.effects],
      ["Limitações", item.limitations]
    ].forEach(([label, value]) => {
      details.appendChild(createStat(label, value));
    });

    [
      ["Dano", item.damage],
      ["Tipo de dano", item.damageType],
      ["Efeitos de combate", item.combatEffects],
      ["Atributos e perícias", item.bonuses]
    ].forEach(([label, value]) => {
      combatDetails.appendChild(createStat(label, value));
    });

    [
      ["Requisitos", item.requirements],
      ["Espaços ocupados", item.slots],
      ["Instalação", item.installation],
      ["Nível de instalação", item.installationLevel]
    ].forEach(([label, value]) => {
      installationDetails.appendChild(createStat(label, value));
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

  function getCategoryButtons() {
    return page.querySelectorAll("[data-category]");
  }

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
        item.system,
        item.damage,
        item.bonuses,
        item.requirements
      ].join(" ").toLowerCase();

      const matchesSearch = searchable.includes(term);

      const matchesSystem =
        selectedSystem === "todos" ||
        item.system === selectedSystem;

      const matchesCategory =
        selectedCategory === "todas" ||
        item.category === selectedCategory;

      return matchesSearch && matchesSystem && matchesCategory;
    });

    count.textContent =
      `${filtered.length} / ${cyberware.length} REGISTROS ENCONTRADOS`;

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

      button.addEventListener("click", () => {
        openCyberware(item.id);
      });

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

  categoryContainer.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");

    if (!button) return;

    selectedCategory = button.dataset.category;

    getCategoryButtons().forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderCyberware();
  });

  // ==========================================
  // NAVEGAÇÃO DA BIBLIOTECA
  // ==========================================

  document.querySelectorAll(".feature-card").forEach(card => {
    const heading = card.querySelector("h4");

    if (
      heading &&
      heading.textContent.trim().toUpperCase() === "CYBERWARE"
    ) {
      card.style.cursor = "pointer";

      card.addEventListener("click", () => {
        document.querySelectorAll(".page-view").forEach(section => {
          section.hidden = true;
        });

        page.hidden = false;

        document.querySelectorAll(".nav-item").forEach(item => {
          item.classList.toggle(
            "active",
            item.dataset.page === "cyberware"
          );
        });

        const pageTitle = document.querySelector("#page-title");
        const breadcrumb = document.querySelector("#breadcrumb-page");

        if (pageTitle) pageTitle.textContent = "Cyberware";
        if (breadcrumb) breadcrumb.textContent = "CYBERWARE";

        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      });
    }
  });

  // ==========================================
  // AUDITORIA AUTOMÁTICA
  // ==========================================

  function auditCyberware() {
    const redCount = cyberware.filter(
      item => item.system === "red"
    ).length;

    const count2077 = cyberware.filter(
      item => item.system === "2077"
    ).length;

    const duplicateIds = cyberware
      .map(item => item.id)
      .filter((id, index, array) => array.indexOf(id) !== index);

    const missingData = cyberware
      .filter(item => !item.id || !item.name || !item.description)
      .map(item => item.id || item.name || "Registro sem identificação");

    const missingMechanics = cyberware
      .filter(item =>
        !item.damage ||
        !item.bonuses ||
        !item.requirements ||
        !item.slots
      )
      .map(item => item.name);

    const valid =
      cyberware.length === 90 &&
      redCount === 45 &&
      count2077 === 45 &&
      duplicateIds.length === 0 &&
      missingData.length === 0 &&
      missingMechanics.length === 0;

    console.log("------------------------------------");
    console.log("RED CORPORATION - AUDITORIA CYBERWARE");
    console.log("------------------------------------");
    console.log("CYBERPUNK RED:", redCount);
    console.log("CYBERPUNK 2077:", count2077);
    console.log("TOTAL:", cyberware.length);
    console.log("IDs duplicados:", duplicateIds.length ? duplicateIds : "Nenhum");
    console.log("Registros incompletos:", missingData.length ? missingData : "Nenhum");
    console.log("Campos mecânicos ausentes:", missingMechanics.length ? missingMechanics : "Nenhum");
    console.log(valid ? "CYBERWARE VALIDADO." : "ERRO NA AUDITORIA.");
    console.log("------------------------------------");

    return {
      redCount,
      count2077,
      total: cyberware.length,
      duplicateIds,
      missingData,
      missingMechanics,
      valid
    };
  }

  // ==========================================
  // INICIALIZAÇÃO
  // ==========================================

  renderCyberware();

  const audit = auditCyberware();

  if (!audit.valid) {
    console.error("A AUDITORIA DO CYBERWARE ENCONTROU PROBLEMAS.");
  }

  window.RED_CORPORATION_CYBERWARE = cyberware;
});
