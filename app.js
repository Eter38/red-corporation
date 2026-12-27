
document.addEventListener("DOMContentLoaded", () => {
  console.log("RED CORPORATION inicializada.");

  // ==========================================
  // NAVEGAÇÃO
  // ==========================================

  const menuItems = document.querySelectorAll(".nav-item");
  const pages = document.querySelectorAll(".page-view");
  const pageTitle = document.querySelector("#page-title");
  const breadcrumb = document.querySelector("#breadcrumb-page");

  const pageNames = {
    dashboard: "Central de operações",
    personagens: "Personagens",
    campanhas: "Campanhas",
    biblioteca: "Biblioteca",
    arsenal: "Arsenal",
    cyberware: "Cyberware",
    veiculos: "Veículos",
    dados: "Rolagem de dados"
  };

  function navigateTo(page) {
    const targetPage = document.querySelector(`#page-${page}`);
    if (!targetPage) return;

    pages.forEach(section => section.hidden = true);
    targetPage.hidden = false;

    menuItems.forEach(item => {
      item.classList.toggle("active", item.dataset.page === page);
    });

    if (pageTitle) pageTitle.textContent = pageNames[page] || page;
    if (breadcrumb) breadcrumb.textContent = page.toUpperCase();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-page]").forEach(element => {
    element.addEventListener("click", event => {
      event.preventDefault();
      navigateTo(element.dataset.page);
    });
  });

  // ==========================================
  // ARSENAL - ELEMENTOS
  // ==========================================

  const searchInput = document.querySelector("#weapon-search");
  const systemFilters = document.querySelectorAll(
    "#system-filters .arsenal-filter"
  );
  const categoryFilters = document.querySelectorAll(
    "#category-filters .arsenal-filter"
  );

  const weaponGrid = document.querySelector("#weapon-grid");
  const weaponCount = document.querySelector("#weapon-count");

  let selectedSystem = "todos";
  let selectedCategory = "todas";

  // ==========================================
  // FUNÇÃO DE CADASTRO
  // ==========================================

  function weapon(data) {
    return {
      id: data.id,
      name: data.name,
      system: "red",
      category: data.category,
      weaponType: data.type || data.category,
      description: data.description || "",
      skill: data.skill || "Não especificada",
      damage: data.damage || "Não informado",
      magazine: data.magazine || "Não informado",
      rof: data.rof ?? "Não informado",
      hands: data.hands || "Não informado",
      concealable: data.concealable || "Não informado",
      ammo: data.ammo || "Não informado",
      price: data.price || "Não informado",
      quality: data.quality || "Padrão",
      special: data.special || "Nenhuma característica especial.",
      source: "Cyberpunk RED - Livro básico"
    };
  }

  // ==========================================
  // ARMAS BÁSICAS - À DISTÂNCIA
  // ==========================================

  const rangedWeapons = [
    {
      id: "red-medium-pistol",
      name: "Pistola Média",
      category: "pistolas",
      type: "Pistola média",
      skill: "Handgun",
      damage: "2d6",
      magazine: "12 (M Pistol)",
      rof: 2,
      hands: "1",
      concealable: "Sim",
      ammo: "Pistola",
      price: "50 eb",
      description: "Pistola de uso geral, equilibrada entre dano e capacidade.",
      special: "Nenhuma."
    },
    {
      id: "red-heavy-pistol",
      name: "Pistola Pesada",
      category: "pistolas",
      type: "Pistola pesada",
      skill: "Handgun",
      damage: "3d6",
      magazine: "8 (H Pistol)",
      rof: 2,
      hands: "1",
      concealable: "Sim",
      ammo: "Pistola",
      price: "100 eb",
      description: "Pistola de maior poder de impacto.",
      special: "Nenhuma."
    },
    {
      id: "red-very-heavy-pistol",
      name: "Pistola Muito Pesada",
      category: "pistolas",
      type: "Pistola muito pesada",
      skill: "Handgun",
      damage: "4d6",
      magazine: "8 (VH Pistol)",
      rof: 1,
      hands: "1",
      concealable: "Não",
      ammo: "Pistola",
      price: "100 eb",
      description: "Pistola de alto impacto e cadência reduzida.",
      special: "Nenhuma."
    },
    {
      id: "red-smg",
      name: "SMG",
      category: "submetralhadoras",
      type: "Submetralhadora",
      skill: "Handgun",
      damage: "2d6",
      magazine: "30 (M Pistol)",
      rof: 1,
      hands: "1",
      concealable: "Sim",
      ammo: "Pistola",
      price: "100 eb",
      description: "Arma automática compacta.",
      special: "Autofire (3) e fogo supressivo."
    },
    {
      id: "red-heavy-smg",
      name: "SMG Pesada",
      category: "submetralhadoras",
      type: "Submetralhadora pesada",
      skill: "Handgun",
      damage: "3d6",
      magazine: "40 (H Pistol)",
      rof: 1,
      hands: "1",
      concealable: "Não",
      ammo: "Pistola",
      price: "100 eb",
      description: "Submetralhadora de maior calibre.",
      special: "Autofire (3) e fogo supressivo."
    },
    {
      id: "red-shotgun",
      name: "Escopeta",
      category: "escopetas",
      type: "Escopeta",
      skill: "Shoulder Arms",
      damage: "5d6",
      magazine: "4 (Slug)",
      rof: 1,
      hands: "2",
      concealable: "Não",
      ammo: "Slug / Cartucho",
      price: "500 eb",
      description: "Arma de alto impacto, utilizada em combates de curta distância.",
      special: "Pode utilizar cartuchos de escopeta."
    },
    {
      id: "red-assault-rifle",
      name: "Rifle de Assalto",
      category: "rifles",
      type: "Rifle de assalto",
      skill: "Shoulder Arms",
      damage: "5d6",
      magazine: "25 (Rifle)",
      rof: 1,
      hands: "2",
      concealable: "Não",
      ammo: "Rifle",
      price: "500 eb",
      description: "Rifle versátil para confrontos de média e longa distância.",
      special: "Autofire (4) e fogo supressivo."
    },
    {
      id: "red-sniper-rifle",
      name: "Rifle de Precisão",
      category: "rifles",
      type: "Rifle de precisão",
      skill: "Shoulder Arms",
      damage: "5d6",
      magazine: "4 (Rifle)",
      rof: 1,
      hands: "2",
      concealable: "Não",
      ammo: "Rifle",
      price: "500 eb",
      description: "Rifle projetado para disparos precisos a longas distâncias.",
      special: "Nenhuma."
    },
    {
      id: "red-bow",
      name: "Arco",
      category: "arcos",
      type: "Arco",
      skill: "Archery",
      damage: "4d6",
      magazine: "1 flecha",
      rof: 1,
      hands: "2",
      concealable: "Não",
      ammo: "Flechas",
      price: "100 eb",
      description: "Arma de disparo manual que utiliza flechas.",
      special: "Utiliza munição do tipo flecha."
    },
    {
      id: "red-crossbow",
      name: "Besta",
      category: "arcos",
      type: "Besta",
      skill: "Archery",
      damage: "4d6",
      magazine: "1 flecha",
      rof: 1,
      hands: "2",
      concealable: "Não",
      ammo: "Flechas",
      price: "100 eb",
      description: "Arma mecânica de disparo de flechas.",
      special: "Utiliza munição do tipo flecha."
    },
    {
      id: "red-grenade-launcher",
      name: "Lança-granadas",
      category: "pesadas",
      type: "Lança-granadas",
      skill: "Heavy Weapons",
      damage: "6d6",
      magazine: "2 granadas",
      rof: 1,
      hands: "2",
      concealable: "Não",
      ammo: "Granadas",
      price: "500 eb",
      description: "Arma pesada de lançamento de explosivos.",
      special: "Explosivo."
    },
    {
      id: "red-rocket-launcher",
      name: "Lança-foguetes",
      category: "pesadas",
      type: "Lança-foguetes",
      skill: "Heavy Weapons",
      damage: "8d6",
      magazine: "1 foguete",
      rof: 1,
      hands: "2",
      concealable: "Não",
      ammo: "Foguetes",
      price: "500 eb",
      description: "Lançador pesado de projéteis explosivos.",
      special: "Explosivo."
    }
  ].map(weapon);

  // ==========================================
  // ARMAS BÁSICAS - CORPO A CORPO
  // ==========================================

  const meleeWeapons = [
    {
      id: "red-combat-knife",
      name: "Faca de Combate",
      type: "Arma corpo a corpo leve",
      category: "corpo-a-corpo",
      damage: "1d6",
      rof: 2,
      hands: "Varia conforme o modelo",
      concealable: "Sim",
      price: "50 eb",
      description: "Lâmina compacta para combate próximo."
    },
    {
      id: "red-tomahawk",
      name: "Tomahawk",
      type: "Arma corpo a corpo leve",
      category: "corpo-a-corpo",
      damage: "1d6",
      rof: 2,
      hands: "Varia conforme o modelo",
      concealable: "Sim",
      price: "50 eb",
      description: "Machadinha compacta que também pode ser arremessada."
    },
    {
      id: "red-baseball-bat",
      name: "Taco de Beisebol",
      type: "Arma corpo a corpo média",
      category: "corpo-a-corpo",
      damage: "2d6",
      rof: 2,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "50 eb",
      description: "Arma contundente improvisada ou adaptada para combate."
    },
    {
      id: "red-crowbar",
      name: "Pé de Cabra",
      type: "Arma corpo a corpo média",
      category: "corpo-a-corpo",
      damage: "2d6",
      rof: 2,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "50 eb",
      description: "Ferramenta robusta que também pode ser usada como arma."
    },
    {
      id: "red-machete",
      name: "Facão",
      type: "Arma corpo a corpo média",
      category: "corpo-a-corpo",
      damage: "2d6",
      rof: 2,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "50 eb",
      description: "Lâmina de tamanho intermediário."
    },
    {
      id: "red-lead-pipe",
      name: "Cano de Chumbo",
      type: "Arma corpo a corpo pesada",
      category: "corpo-a-corpo",
      damage: "3d6",
      rof: 2,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "100 eb",
      description: "Arma contundente de grande impacto."
    },
    {
      id: "red-sword",
      name: "Espada",
      type: "Arma corpo a corpo pesada",
      category: "corpo-a-corpo",
      damage: "3d6",
      rof: 2,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "100 eb",
      description: "Arma de lâmina para combate próximo."
    },
    {
      id: "red-spiked-bat",
      name: "Taco com Espinhos",
      type: "Arma corpo a corpo pesada",
      category: "corpo-a-corpo",
      damage: "3d6",
      rof: 2,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "100 eb",
      description: "Arma contundente modificada com pontas metálicas."
    },
    {
      id: "red-chainsaw",
      name: "Motosserra",
      type: "Arma corpo a corpo muito pesada",
      category: "corpo-a-corpo",
      damage: "4d6",
      rof: 1,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "500 eb",
      description: "Ferramenta motorizada adaptada para combate."
    },
    {
      id: "red-sledgehammer",
      name: "Marreta",
      type: "Arma corpo a corpo muito pesada",
      category: "corpo-a-corpo",
      damage: "4d6",
      rof: 1,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "500 eb",
      description: "Arma contundente de grande massa."
    },
    {
      id: "red-helicopter-blades",
      name: "Pás de Helicóptero",
      type: "Arma corpo a corpo muito pesada",
      category: "corpo-a-corpo",
      damage: "4d6",
      rof: 1,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "500 eb",
      description: "Exemplo de objeto pesado adaptado para combate."
    },
    {
      id: "red-naginata",
      name: "Naginata",
      type: "Arma corpo a corpo muito pesada",
      category: "corpo-a-corpo",
      damage: "4d6",
      rof: 1,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "500 eb",
      description: "Arma de haste com lâmina."
    }
  ].map(weapon);

  // ==========================================
  // MODELOS COMERCIAIS
  // Exemplos de fabricantes do livro
  // ==========================================

  const brandExamples = [
    ["Dai Lung Streetmaster", "Pistola Média", "Poor"],
    ["Federated Arms X-9mm", "Pistola Média", "Standard"],
    ["Militech Avenger", "Pistola Média", "Excellent"],

    ["Dai Lung Magnum", "Pistola Pesada", "Poor"],
    ["Mustang Arms Mark III", "Pistola Pesada", "Standard"],
    ["Nova Cityhunter", "Pistola Pesada", "Excellent"],

    ["Federated Arms Super Chief", "Pistola Muito Pesada", "Poor"],
    ["Sternmeyer P-35", "Pistola Muito Pesada", "Standard"],
    ["Militech Boomer Buster", "Pistola Muito Pesada", "Excellent"],

    ["GunMart Sherwood", "Arco", "Poor"],
    ["Eagletech Tomcat", "Arco", "Standard"],
    ["Eagletech Bearcat", "Arco", "Excellent"],

    ["GunMart Hunter", "Besta", "Poor"],
    ["Eagletech Striker", "Besta", "Standard"],
    ["Eagletech Scorpion", "Besta", "Excellent"],

    ["Federated Arms Tech-Assault III", "SMG", "Poor"],
    ["Militech Mini-Gat", "SMG", "Standard"],
    ["Arasaka Minami 10", "SMG", "Excellent"],

    ["Chadran Arms City Reaper", "SMG Pesada", "Poor"],
    ["Sternmeyer SMG-21", "SMG Pesada", "Standard"],
    ["Militech Viper", "SMG Pesada", "Excellent"],

    ["GunMart Home Defender", "Escopeta", "Poor"],
    ["Arasaka Rapid Assault", "Escopeta", "Standard"],
    ["Militech Bulldog", "Escopeta", "Excellent"],

    ["Chadran Arms Jungle Reaper", "Rifle de Assalto", "Poor"],
    ["Militech Ronin", "Rifle de Assalto", "Standard"],
    ["Militech Dragon", "Rifle de Assalto", "Excellent"],

    ["GunMart Snipe-Star", "Rifle de Precisão", "Poor"],
    ["Nomad Long Rifle", "Rifle de Precisão", "Standard"],
    ["Arasaka WSSA Sniper System", "Rifle de Precisão", "Excellent"],

    ["Towa Manufacturing Type-G", "Lança-granadas", "Poor"],
    ["Militech Mini-Grenade", "Lança-granadas", "Standard"],
    ["Tsunami Arms Type-18", "Lança-granadas", "Excellent"],

    ["Towa Manufacturing Type-R", "Lança-foguetes", "Poor"],
    ["Militech Urban", "Lança-foguetes", "Standard"],
    ["Militech Hotshot", "Lança-foguetes", "Excellent"]
  ];

  const baseByName = {
    "Pistola Média": "red-medium-pistol",
    "Pistola Pesada": "red-heavy-pistol",
    "Pistola Muito Pesada": "red-very-heavy-pistol",
    "SMG": "red-smg",
    "SMG Pesada": "red-heavy-smg",
    "Escopeta": "red-shotgun",
    "Rifle de Assalto": "red-assault-rifle",
    "Rifle de Precisão": "red-sniper-rifle",
    "Arco": "red-bow",
    "Besta": "red-crossbow",
    "Lança-granadas": "red-grenade-launcher",
    "Lança-foguetes": "red-rocket-launcher"
  };

  const allBaseWeapons = [...rangedWeapons, ...meleeWeapons];

  const brandWeapons = brandExamples.map((entry, index) => {
    const [name, baseName, quality] = entry;
    const base = allBaseWeapons.find(
      item => item.id === baseByName[baseName]
    );

    return {
      ...base,
      id: `red-brand-${index + 1}`,
      name,
      description: `Modelo comercial de ${baseName}. Exemplo de qualidade ${quality.toLowerCase()} apresentado no livro básico.`,
      quality,
      price: "Consultar preço conforme qualidade da categoria",
      special: base.special
    };
  });

  // ==========================================
  // ARMAS EXÓTICAS
  // ==========================================

  const exoticWeapons = [
    {
      id: "red-exotic-air-pistol",
      name: "Air Pistol",
      type: "Pistola exótica",
      category: "exoticas",
      skill: "Handgun",
      damage: "Sem dano convencional",
      magazine: "Conforme pistola-base",
      rof: 1,
      hands: "1",
      concealable: "Conforme pistola-base",
      ammo: "Bolas de tinta / ácido",
      price: "100 eb",
      description: "Pistola muito pesada adaptada para disparar bolas de tinta ou ácido.",
      special: "O disparo não causa dano convencional. Bolas de ácido podem reduzir a proteção da armadura atingida."
    },
    {
      id: "red-exotic-battleglove",
      name: "Battleglove",
      type: "Equipamento exótico",
      category: "exoticas",
      skill: "Especial",
      damage: "Conforme opções instaladas",
      magazine: "Não aplicável",
      rof: "Conforme opção",
      hands: "1",
      concealable: "Não",
      price: "1.000 eb",
      description: "Manopla pesada que pode armazenar opções de Cyberarm ou Cyberlimb.",
      special: "Possui três espaços para opções de cyberware."
    },
    {
      id: "red-exotic-hurricane",
      name: "Constitution Arms Hurricane Assault Weapon",
      type: "Escopeta exótica",
      category: "exoticas",
      skill: "Shoulder Arms",
      damage: "5d6",
      magazine: "Conforme escopeta-base",
      rof: 2,
      hands: "2",
      concealable: "Não",
      ammo: "Cartuchos de escopeta",
      price: "5.000 eb",
      description: "Escopeta de assalto de alta potência.",
      special: "ROF 2. Requer BODY 11 ou superior."
    },
    {
      id: "red-exotic-dartgun",
      name: "Dartgun",
      type: "Pistola exótica",
      category: "exoticas",
      skill: "Handgun",
      damage: "Conforme flecha utilizada",
      magazine: "Conforme pistola-base",
      rof: 1,
      hands: "1",
      concealable: "Conforme pistola-base",
      ammo: "Flechas não básicas",
      price: "100 eb",
      description: "Pistola muito pesada adaptada para disparar flechas especiais.",
      special: "Utiliza munição de flechas não básicas."
    },
    {
      id: "red-exotic-flamethrower",
      name: "Flamethrower",
      type: "Lança-chamas exótico",
      category: "exoticas",
      skill: "Heavy Weapons",
      damage: "Conforme cartucho incendiário",
      magazine: "Conforme escopeta-base",
      rof: 1,
      hands: "2",
      concealable: "Não",
      ammo: "Cartuchos incendiários",
      price: "500 eb",
      description: "Arma baseada em uma escopeta, adaptada para disparar munição incendiária.",
      special: "Utiliza a perícia Heavy Weapons."
    },
    {
      id: "red-exotic-mono-three",
      name: "Kendachi Mono-Three",
      type: "Arma corpo a corpo muito pesada",
      category: "exoticas",
      skill: "Melee Weapon",
      damage: "4d6",
      magazine: "Não aplicável",
      rof: 1,
      hands: "2",
      concealable: "Não",
      price: "5.000 eb",
      description: "Arma de lâmina monomolecular de duas mãos.",
      special: "Ignora armaduras abaixo de SP 11."
    },
    {
      id: "red-exotic-malorian",
      name: "Malorian Arms 3516",
      type: "Pistola muito pesada exótica",
      category: "exoticas",
      skill: "Handgun",
      damage: "5d6",
      magazine: "8 (VH Pistol)",
      rof: 1,
      hands: "1",
      concealable: "Não",
      ammo: "Pistola muito pesada",
      price: "10.000 eb",
      description: "Pistola lendária associada a Johnny Silverhand.",
      special: "Qualidade Excelente. Dano de 5d6."
    },
    {
      id: "red-exotic-microwaver",
      name: "Microwaver",
      type: "Pistola muito pesada exótica",
      category: "exoticas",
      skill: "Handgun",
      damage: "Conforme regra especial",
      magazine: "Conforme pistola-base",
      rof: 1,
      hands: "1",
      concealable: "Não",
      price: "500 eb",
      description: "Arma especializada em emitir energia de micro-ondas.",
      special: "Pode desligar cyberware e eletrônicos carregados."
    },
    {
      id: "red-exotic-cowboy",
      name: 'Militech "Cowboy" U-56',
      type: "Lança-granadas exótico",
      category: "exoticas",
      skill: "Heavy Weapons",
      damage: "6d6",
      magazine: "Conforme lança-granadas",
      rof: 2,
      hands: "2",
      concealable: "Não",
      ammo: "Granadas",
      price: "5.000 eb",
      description: "Lança-granadas especializado da Militech.",
      special: "ROF 2. Requer BODY 11 ou superior."
    },
    {
      id: "red-exotic-railgun",
      name: "Rhinemetall EMG-86 Railgun",
      type: "Rifle de assalto exótico",
      category: "exoticas",
      skill: "Heavy Weapons",
      damage: "5d6",
      magazine: "Conforme rifle-base",
      rof: 1,
      hands: "2",
      concealable: "Não",
      ammo: "Rifle",
      price: "5.000 eb",
      description: "Railgun de alta potência.",
      special: "Ignora armaduras abaixo de SP 11. Requer BODY 11 ou superior."
    },
    {
      id: "red-exotic-shrieker",
      name: "Shrieker",
      type: "Pistola muito pesada exótica",
      category: "exoticas",
      skill: "Handgun",
      damage: "Conforme regra especial",
      magazine: "Conforme pistola-base",
      rof: 1,
      hands: "1",
      concealable: "Não",
      price: "500 eb",
      description: "Pistola exótica que utiliza ondas sonoras.",
      special: "Pode causar a Ferida Crítica Damaged Ear."
    },
    {
      id: "red-exotic-stun-baton",
      name: "Stun Baton",
      type: "Arma corpo a corpo média",
      category: "exoticas",
      skill: "Melee Weapon",
      damage: "2d6",
      magazine: "Não aplicável",
      rof: 2,
      hands: "Conforme modelo",
      concealable: "Não",
      price: "100 eb",
      description: "Bastão elétrico de menor potencial letal.",
      special: "Arma menos letal."
    },
    {
      id: "red-exotic-stun-gun",
      name: "Stun Gun",
      type: "Pistola pesada exótica",
      category: "exoticas",
      skill: "Handgun",
      damage: "Conforme regra especial",
      magazine: "Conforme pistola-base",
      rof: 2,
      hands: "1",
      concealable: "Sim",
      price: "100 eb",
      description: "Pistola especializada em incapacitar alvos.",
      special: "Arma menos letal."
    },
    {
      id: "red-exotic-helix",
      name: "Tsunami Arms Helix",
      type: "Rifle de assalto exótico",
      category: "exoticas",
      skill: "Shoulder Arms",
      damage: "5d6",
      magazine: "25 (Rifle)",
      rof: 1,
      hands: "2",
      concealable: "Não",
      ammo: "Rifle",
      price: "5.000 eb",
      description: "Rifle de assalto especializado em fogo automático.",
      special: "Só dispara em modo Autofire, com multiplicador superior ao rifle de assalto padrão. Requer BODY 11 ou superior."
    }
  ].map(weapon);

  // ==========================================
  // CATÁLOGO COMPLETO
  // ==========================================

  const weapons = [
    ...rangedWeapons,
    ...meleeWeapons,
    ...brandWeapons,
    ...exoticWeapons
  ];

  // ==========================================
  // FILTRO EXTRA: ARCOS E BESTAS
  // ==========================================

  const categoryContainer = document.querySelector("#category-filters");

  if (
    categoryContainer &&
    !categoryContainer.querySelector('[data-category="arcos"]')
  ) {
    const bowButton = document.createElement("button");
    bowButton.type = "button";
    bowButton.className = "arsenal-filter";
    bowButton.dataset.category = "arcos";
    bowButton.textContent = "ARCOS E BESTAS";

    categoryContainer.appendChild(bowButton);
  }

  // Atualiza a lista após criar o filtro extra
  const allCategoryFilters = document.querySelectorAll(
    "#category-filters .arsenal-filter"
  );

  // ==========================================
  // FICHA INDIVIDUAL DA ARMA
  // ==========================================

  const modalStyle = document.createElement("style");

  modalStyle.textContent = `
    .weapon-modal {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(0,0,0,.88);
      backdrop-filter: blur(8px);
    }

    .weapon-modal.open {
      display: flex;
    }

    .weapon-modal-content {
      position: relative;
      width: min(650px, 100%);
      max-height: 85vh;
      overflow-y: auto;
      padding: 30px;
      background: #111;
      border: 1px solid #ed2929;
      border-radius: 8px;
      color: #eee;
    }

    .weapon-modal-content h2 {
      color: #ed2929;
      margin: 12px 0;
    }

    .weapon-modal-content p {
      color: #aaa;
      line-height: 1.6;
    }

    .weapon-modal-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      margin-top: 22px;
    }

    .weapon-modal-stat {
      padding: 13px;
      background: #191919;
      border-left: 2px solid #ed2929;
      overflow-wrap: anywhere;
    }

    .weapon-modal-stat span {
      display: block;
      color: #888;
      font-size: 11px;
      margin-bottom: 7px;
      text-transform: uppercase;
    }

    .weapon-modal-stat strong {
      color: #fff;
      font-size: 14px;
    }

    .weapon-modal-close {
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
      .weapon-modal-grid {
        grid-template-columns: 1fr;
      }

      .weapon-modal-content {
        padding: 22px;
      }
    }
  `;

  document.head.appendChild(modalStyle);

  const modal = document.createElement("div");
  modal.className = "weapon-modal";
  modal.id = "weapon-modal";

  const modalContent = document.createElement("div");
  modalContent.className = "weapon-modal-content";

  const closeButton = document.createElement("button");
  closeButton.className = "weapon-modal-close";
  closeButton.type = "button";
  closeButton.textContent = "×";
  closeButton.setAttribute("aria-label", "Fechar ficha");

  const modalSystem = document.createElement("span");
  modalSystem.className = "weapon-system";
  modalSystem.textContent = "CYBERPUNK RED";

  const modalTitle = document.createElement("h2");
  const modalDescription = document.createElement("p");
  const modalGrid = document.createElement("div");
  modalGrid.className = "weapon-modal-grid";

  modalContent.append(
    closeButton,
    modalSystem,
    modalTitle,
    modalDescription,
    modalGrid
  );

  modal.appendChild(modalContent);
  document.body.appendChild(modal);

  function closeWeaponModal() {
    modal.classList.remove("open");
  }

  closeButton.addEventListener("click", closeWeaponModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeWeaponModal();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeWeaponModal();
  });

  function openWeaponModal(id) {
    const selectedWeapon = weapons.find(item => item.id === id);
    if (!selectedWeapon) return;

    modalTitle.textContent = selectedWeapon.name;
    modalDescription.textContent = selectedWeapon.description;
    modalGrid.replaceChildren();

    const stats = [
      ["Categoria", selectedWeapon.weaponType],
      ["Perícia", selectedWeapon.skill],
      ["Dano", selectedWeapon.damage],
      ["Cadência de tiro (ROF)", selectedWeapon.rof],
      ["Carregador", selectedWeapon.magazine],
      ["Mãos necessárias", selectedWeapon.hands],
      ["Ocultável", selectedWeapon.concealable],
      ["Munição", selectedWeapon.ammo],
      ["Preço", selectedWeapon.price],
      ["Qualidade", selectedWeapon.quality],
      ["Características especiais", selectedWeapon.special],
      ["Fonte", selectedWeapon.source]
    ];

    stats.forEach(([label, value]) => {
      const stat = document.createElement("div");
      stat.className = "weapon-modal-stat";

      const name = document.createElement("span");
      name.textContent = label;

      const content = document.createElement("strong");
      content.textContent = value || "Não informado";

      stat.append(name, content);
      modalGrid.appendChild(stat);
    });

    modal.classList.add("open");
  }

  // ==========================================
  // EXIBIÇÃO DO CATÁLOGO
  // ==========================================

  function renderWeapons() {
    if (!weaponGrid || !weaponCount) return;

    const searchTerm = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    const filteredWeapons = weapons.filter(item => {
      const searchableText = [
        item.name,
        item.weaponType,
        item.description,
        item.skill,
        item.quality
      ].join(" ").toLowerCase();

      const matchesSearch = searchableText.includes(searchTerm);

      const matchesSystem =
        selectedSystem === "todos" ||
        item.system === selectedSystem;

      const matchesCategory =
        selectedCategory === "todas" ||
        item.category === selectedCategory;

      return matchesSearch && matchesSystem && matchesCategory;
    });

    weaponCount.textContent =
      `${filteredWeapons.length} ARMAS ENCONTRADAS`;

    if (filteredWeapons.length === 0) {
      weaponGrid.innerHTML = `
        <div class="arsenal-empty">
          <p>NENHUM ARMAMENTO ENCONTRADO.</p>
          <p>AJUSTE OS FILTROS OU A PESQUISA.</p>
        </div>
      `;
      return;
    }

    weaponGrid.innerHTML = "";

    filteredWeapons.forEach(item => {
      const card = document.createElement("article");
      card.className = "weapon-card";

      const system = document.createElement("span");
      system.className = "weapon-system";
      system.textContent = "CYBERPUNK RED";

      const title = document.createElement("h4");
      title.textContent = item.name;

      const description = document.createElement("p");
      description.textContent = item.description;

      const stats = document.createElement("div");
      stats.className = "weapon-stats";

      [
        ["Categoria", item.weaponType],
        ["Dano", item.damage],
        ["Preço", item.price]
      ].forEach(([label, value]) => {
        const stat = document.createElement("div");
        stat.className = "weapon-stat";

        const statLabel = document.createElement("span");
        statLabel.textContent = label;

        const statValue = document.createElement("strong");
        statValue.textContent = value;

        stat.append(statLabel, statValue);
        stats.appendChild(stat);
      });

      const button = document.createElement("button");
      button.className = "weapon-details";
      button.type = "button";
      button.textContent = "CONSULTAR REGISTRO";

      button.addEventListener("click", () => {
        openWeaponModal(item.id);
      });

      card.append(system, title, description, stats, button);
      weaponGrid.appendChild(card);
    });
  }

  // ==========================================
  // PESQUISA
  // ==========================================

  if (searchInput) {
    searchInput.addEventListener("input", renderWeapons);
  }

  // ==========================================
  // FILTRO POR SISTEMA
  // ==========================================

  systemFilters.forEach(button => {
    button.addEventListener("click", () => {
      selectedSystem = button.dataset.system;

      systemFilters.forEach(filter => {
        filter.classList.toggle("active", filter === button);
      });

      renderWeapons();
    });
  });

  // ==========================================
  // FILTRO POR CATEGORIA
  // ==========================================

  allCategoryFilters.forEach(button => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.category;

      allCategoryFilters.forEach(filter => {
        filter.classList.toggle("active", filter === button);
      });

      renderWeapons();
    });
  });

  // ==========================================
  // INICIALIZAÇÃO
  // ==========================================

  renderWeapons();
  navigateTo("dashboard");

  console.log(
    `ARSENAL RED carregado: ${weapons.length} registros.`
  );
});
