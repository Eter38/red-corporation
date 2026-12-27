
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
    const target = document.querySelector(`#page-${page}`);
    if (!target) return;

    pages.forEach(section => section.hidden = true);
    target.hidden = false;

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
  // ELEMENTOS DO ARSENAL
  // ==========================================

  const searchInput = document.querySelector("#weapon-search");
  const weaponGrid = document.querySelector("#weapon-grid");
  const weaponCount = document.querySelector("#weapon-count");
  const categoryContainer = document.querySelector("#category-filters");

  const systemFilters = document.querySelectorAll(
    "#system-filters .arsenal-filter"
  );

  let categoryFilters = [];
  let selectedSystem = "todos";
  let selectedCategory = "todas";

  // ==========================================
  // CATEGORIAS EXTRAS
  // ==========================================

  const extraCategories = [
    ["arcos", "ARCOS E BESTAS"],
    ["armas-cyberware", "ARMAS CIBERNÉTICAS"],
    ["arremessaveis", "ARMAS ARREMESSÁVEIS"]
  ];

  if (categoryContainer) {
    extraCategories.forEach(([value, label]) => {
      if (!categoryContainer.querySelector(`[data-category="${value}"]`)) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "arsenal-filter";
        button.dataset.category = value;
        button.textContent = label;
        categoryContainer.appendChild(button);
      }
    });
  }

  // ==========================================
  // BANCO GERAL
  // ==========================================

  const weapons = [];

  function addWeapon(data) {
    weapons.push({
      system: "red",
      quality: "Padrão",
      special: "Nenhuma característica especial.",
      availability: "Cyberpunk RED",
      ...data
    });
  }

  // ==========================================
  // CYBERPUNK RED - ARMAS BÁSICAS
  // ==========================================

  const rangedWeapons = [
    {
      id: "red-medium-pistol",
      name: "Pistola Média",
      category: "pistolas",
      weaponType: "Pistola média",
      skill: "Handgun",
      damage: "2d6",
      magazine: "12 (M Pistol)",
      rof: 2,
      hands: 1,
      concealable: "Sim",
      ammo: "Pistola",
      price: "50 eb",
      description: "Pistola equilibrada para uso cotidiano."
    },
    {
      id: "red-heavy-pistol",
      name: "Pistola Pesada",
      category: "pistolas",
      weaponType: "Pistola pesada",
      skill: "Handgun",
      damage: "3d6",
      magazine: "8 (H Pistol)",
      rof: 2,
      hands: 1,
      concealable: "Sim",
      ammo: "Pistola",
      price: "100 eb",
      description: "Pistola de maior poder de impacto."
    },
    {
      id: "red-very-heavy-pistol",
      name: "Pistola Muito Pesada",
      category: "pistolas",
      weaponType: "Pistola muito pesada",
      skill: "Handgun",
      damage: "4d6",
      magazine: "8 (VH Pistol)",
      rof: 1,
      hands: 1,
      concealable: "Não",
      ammo: "Pistola",
      price: "100 eb",
      description: "Pistola de alto dano e cadência reduzida."
    },
    {
      id: "red-smg",
      name: "SMG",
      category: "submetralhadoras",
      weaponType: "SMG",
      skill: "Handgun",
      damage: "2d6",
      magazine: "30 (M Pistol)",
      rof: 1,
      hands: 1,
      concealable: "Sim",
      ammo: "Pistola",
      price: "100 eb",
      description: "Submetralhadora compacta.",
      special: "Autofire (3) e Suppressive Fire."
    },
    {
      id: "red-heavy-smg",
      name: "SMG Pesada",
      category: "submetralhadoras",
      weaponType: "SMG pesada",
      skill: "Handgun",
      damage: "3d6",
      magazine: "40 (H Pistol)",
      rof: 1,
      hands: 1,
      concealable: "Não",
      ammo: "Pistola",
      price: "100 eb",
      description: "Submetralhadora de maior calibre.",
      special: "Autofire (3) e Suppressive Fire."
    },
    {
      id: "red-shotgun",
      name: "Escopeta",
      category: "escopetas",
      weaponType: "Escopeta",
      skill: "Shoulder Arms",
      damage: "5d6",
      magazine: "4 (Slug)",
      rof: 1,
      hands: 2,
      concealable: "Não",
      ammo: "Slug / Shotgun Shell",
      price: "500 eb",
      description: "Arma de alto impacto.",
      special: "Pode disparar Shotgun Shell."
    },
    {
      id: "red-assault-rifle",
      name: "Rifle de Assalto",
      category: "rifles",
      weaponType: "Rifle de assalto",
      skill: "Shoulder Arms",
      damage: "5d6",
      magazine: "25 (Rifle)",
      rof: 1,
      hands: 2,
      concealable: "Não",
      ammo: "Rifle",
      price: "500 eb",
      description: "Rifle versátil para combates em diferentes distâncias.",
      special: "Autofire (4) e Suppressive Fire."
    },
    {
      id: "red-sniper-rifle",
      name: "Rifle de Precisão",
      category: "rifles",
      weaponType: "Rifle de precisão",
      skill: "Shoulder Arms",
      damage: "5d6",
      magazine: "4 (Rifle)",
      rof: 1,
      hands: 2,
      concealable: "Não",
      ammo: "Rifle",
      price: "500 eb",
      description: "Rifle voltado para disparos de longa distância."
    },
    {
      id: "red-bows",
      name: "Arcos e Bestas",
      category: "arcos",
      weaponType: "Arco / Besta",
      skill: "Archery",
      damage: "4d6",
      magazine: "N/A (Arrow)",
      rof: 1,
      hands: 2,
      concealable: "Não",
      ammo: "Flechas",
      price: "100 eb",
      description: "Armas de disparo que utilizam flechas."
    },
    {
      id: "red-grenade-launcher",
      name: "Lança-granadas",
      category: "pesadas",
      weaponType: "Lança-granadas",
      skill: "Heavy Weapons",
      damage: "6d6",
      magazine: "2 (Grenade)",
      rof: 1,
      hands: 2,
      concealable: "Não",
      ammo: "Granadas",
      price: "500 eb",
      description: "Arma pesada de lançamento de granadas.",
      special: "Explosivo."
    },
    {
      id: "red-rocket-launcher",
      name: "Lança-foguetes",
      category: "pesadas",
      weaponType: "Lança-foguetes",
      skill: "Heavy Weapons",
      damage: "8d6",
      magazine: "1 (Rocket)",
      rof: 1,
      hands: 2,
      concealable: "Não",
      ammo: "Foguetes",
      price: "500 eb",
      description: "Lançador de foguetes explosivos.",
      special: "Explosivo."
    }
  ];

  rangedWeapons.forEach(addWeapon);

  // ==========================================
  // CYBERPUNK RED - CORPO A CORPO
  // ==========================================

  const meleeWeapons = [
    {
      id: "red-light-melee",
      name: "Arma Corpo a Corpo Leve",
      category: "corpo-a-corpo",
      weaponType: "Leve",
      skill: "Melee Weapon",
      damage: "1d6",
      magazine: "Não aplicável",
      rof: 2,
      hands: "Varia conforme o modelo",
      concealable: "Sim",
      price: "50 eb",
      description: "Exemplos: faca de combate e tomahawk."
    },
    {
      id: "red-medium-melee",
      name: "Arma Corpo a Corpo Média",
      category: "corpo-a-corpo",
      weaponType: "Média",
      skill: "Melee Weapon",
      damage: "2d6",
      magazine: "Não aplicável",
      rof: 2,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "50 eb",
      description: "Exemplos: taco de beisebol, pé de cabra e facão."
    },
    {
      id: "red-heavy-melee",
      name: "Arma Corpo a Corpo Pesada",
      category: "corpo-a-corpo",
      weaponType: "Pesada",
      skill: "Melee Weapon",
      damage: "3d6",
      magazine: "Não aplicável",
      rof: 2,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "100 eb",
      description: "Exemplos: cano de chumbo, espada e taco com espinhos."
    },
    {
      id: "red-very-heavy-melee",
      name: "Arma Corpo a Corpo Muito Pesada",
      category: "corpo-a-corpo",
      weaponType: "Muito pesada",
      skill: "Melee Weapon",
      damage: "4d6",
      magazine: "Não aplicável",
      rof: 1,
      hands: "Varia conforme o modelo",
      concealable: "Não",
      price: "500 eb",
      description: "Exemplos: motosserra, marreta e naginata."
    }
  ];

  meleeWeapons.forEach(addWeapon);

  // ==========================================
  // CYBERPUNK RED - FABRICANTES ORIGINAIS
  // ==========================================

  const brandExamples = [
    ["Dai Lung Streetmaster","red-medium-pistol","Poor"],
    ["Federated Arms X-9mm","red-medium-pistol","Standard"],
    ['Militech "Avenger"',"red-medium-pistol","Excellent"],
    ["Dai Lung Magnum","red-heavy-pistol","Poor"],
    ['Mustang Arms "Mark III"',"red-heavy-pistol","Standard"],
    ['Nova "Cityhunter"',"red-heavy-pistol","Excellent"],
    ['Federated Arms "Super Chief"',"red-very-heavy-pistol","Poor"],
    ["Sternmeyer P-35","red-very-heavy-pistol","Standard"],
    ['Militech "Boomer Buster"',"red-very-heavy-pistol","Excellent"],
    ['GunMart "Sherwood"',"red-bows","Poor"],
    ['Eagletech "Tomcat"',"red-bows","Standard"],
    ['Eagletech "Bearcat"',"red-bows","Excellent"],
    ['GunMart "Hunter"',"red-bows","Poor"],
    ['Eagletech "Striker"',"red-bows","Standard"],
    ['Eagletech "Scorpion"',"red-bows","Excellent"],
    ["Federated Arms Tech-Assault III","red-smg","Poor"],
    ['Militech "Mini-Gat"',"red-smg","Standard"],
    ['Arasaka "Minami 10"',"red-smg","Excellent"],
    ['Chadran Arms "City Reaper"',"red-heavy-smg","Poor"],
    ["Sternmeyer SMG-21","red-heavy-smg","Standard"],
    ['Militech "Viper"',"red-heavy-smg","Excellent"],
    ['GunMart "Home Defender"',"red-shotgun","Poor"],
    ['Arasaka "Rapid Assault"',"red-shotgun","Standard"],
    ['Militech "Bulldog"',"red-shotgun","Excellent"],
    ['Chadran Arms "Jungle Reaper"',"red-assault-rifle","Poor"],
    ['Militech "Ronin"',"red-assault-rifle","Standard"],
    ['Militech "Dragon"',"red-assault-rifle","Excellent"],
    ['GunMart "Snipe-Star"',"red-sniper-rifle","Poor"],
    ['Nomad "Long Rifle"',"red-sniper-rifle","Standard"],
    ["Arasaka WSSA Sniper System","red-sniper-rifle","Excellent"],
    ["Towa Manufacturing Type-G","red-grenade-launcher","Poor"],
    ['Militech "Mini-Grenade"',"red-grenade-launcher","Standard"],
    ["Tsunami Arms Type-18","red-grenade-launcher","Excellent"],
    ["Towa Manufacturing Type-R","red-rocket-launcher","Poor"],
    ['Militech "Urban"',"red-rocket-launcher","Standard"],
    ['Militech "Hotshot"',"red-rocket-launcher","Excellent"]
  ];

  brandExamples.forEach((entry, index) => {
    const [name, baseId, quality] = entry;
    const base = rangedWeapons.find(item => item.id === baseId);
    if (!base) return;

    addWeapon({
      ...base,
      id: `red-brand-${index + 1}`,
      name,
      quality,
      description: `Modelo comercial de ${base.weaponType}. Qualidade ${quality}.`,
      price: "Consultar preço conforme qualidade da arma.",
      source: "Livro básico - Exemplos de fabricantes"
    });
  });

  // ==========================================
  // CYBERPUNK RED - MODELOS ADICIONAIS
  // TOTAL DE 10 MODELOS PERSONALIZADOS
  // ==========================================

  const additionalRedWeapons = [
    ["Militech Guardian","red-heavy-pistol","Standard"],
    ["Arasaka K-9","red-medium-pistol","Standard"],
    ["Federated Arms Defender","red-heavy-pistol","Excellent"],
    ["Sternmeyer Tactical","red-smg","Standard"],
    ["Militech Sentinel","red-heavy-smg","Excellent"],
    ["Arasaka Combat Shotgun","red-shotgun","Standard"],
    ["Militech Pathfinder","red-assault-rifle","Excellent"],
    ["Nomad Dustmaker","red-sniper-rifle","Standard"],
    ["Towa Compact Launcher","red-grenade-launcher","Standard"],
    ["Militech Siege","red-rocket-launcher","Excellent"]
  ];

  additionalRedWeapons.forEach((entry, index) => {
    const [name, baseId, quality] = entry;
    const base = rangedWeapons.find(item => item.id === baseId);
    if (!base) return;

    addWeapon({
      ...base,
      id: `red-expanded-${index + 1}`,
      name,
      quality,
      description: `Modelo adicional de catálogo para campanhas de Cyberpunk RED. Qualidade ${quality}.`,
      price: "A definir pelo mestre",
      source: "Expansão personalizada RED CORPORATION",
      availability: "Conteúdo personalizado"
    });
  });

  // ==========================================
  // CYBERPUNK RED - EXÓTICAS
  // ==========================================

  const exoticWeapons = [
    {
      id: "red-exotic-air-pistol",
      name: "Air Pistol",
      weaponType: "Pistola muito pesada exótica",
      baseId: "red-very-heavy-pistol",
      description: "Pistola que dispara bolas de tinta ou ácido.",
      price: "100 eb",
      special: "Bolas de tinta não causam dano. Bolas de ácido reduzem em 1 o SP da armadura atingida."
    },
    {
      id: "red-exotic-battleglove",
      name: "Battleglove",
      weaponType: "Equipamento exótico",
      baseId: null,
      description: "Manopla pesada com espaços para opções de Cyberarm e Cyberlimb.",
      price: "1.000 eb",
      special: "Contém três espaços para opções de cyberware."
    },
    {
      id: "red-exotic-hurricane",
      name: "Constitution Arms Hurricane Assault Weapon",
      weaponType: "Escopeta exótica",
      baseId: "red-shotgun",
      description: "Escopeta de assalto especializada.",
      price: "5.000 eb",
      special: "ROF 2. Requer BODY 11 ou superior.",
      rof: 2
    },
    {
      id: "red-exotic-dartgun",
      name: "Dartgun",
      weaponType: "Pistola muito pesada exótica",
      baseId: "red-very-heavy-pistol",
      description: "Pistola que dispara flechas não básicas.",
      price: "100 eb",
      special: "Dispara Non-Basic Arrows."
    },
    {
      id: "red-exotic-flamethrower",
      name: "Flamethrower",
      weaponType: "Escopeta exótica",
      baseId: "red-shotgun",
      description: "Arma que dispara cartuchos incendiários.",
      price: "500 eb",
      special: "Utiliza a perícia Heavy Weapons."
    },
    {
      id: "red-exotic-mono-three",
      name: "Kendachi Mono-Three",
      weaponType: "Arma corpo a corpo muito pesada",
      baseId: "red-very-heavy-melee",
      description: "Arma de lâmina monomolecular de duas mãos.",
      price: "5.000 eb",
      special: "Ignora armaduras com SP inferior a 11."
    },
    {
      id: "red-exotic-malorian",
      name: "Malorian Arms 3516",
      weaponType: "Pistola muito pesada exótica",
      baseId: "red-very-heavy-pistol",
      description: "Pistola lendária associada a Johnny Silverhand.",
      damage: "5d6",
      price: "10.000 eb",
      quality: "Excellent",
      special: "Dano de 5d6."
    },
    {
      id: "red-exotic-microwaver",
      name: "Microwaver",
      weaponType: "Pistola muito pesada exótica",
      baseId: "red-very-heavy-pistol",
      description: "Pistola especializada em energia de micro-ondas.",
      price: "500 eb",
      special: "Pode desligar cyberware e eletrônicos carregados."
    },
    {
      id: "red-exotic-cowboy",
      name: 'Militech "Cowboy" U-56',
      weaponType: "Lança-granadas exótico",
      baseId: "red-grenade-launcher",
      description: "Lança-granadas especializado.",
      price: "5.000 eb",
      special: "ROF 2. Requer BODY 11 ou superior.",
      rof: 2
    },
    {
      id: "red-exotic-railgun",
      name: "Rhinemetall EMG-86 Railgun",
      weaponType: "Rifle de assalto exótico",
      baseId: "red-assault-rifle",
      description: "Rifle de assalto eletromagnético.",
      price: "5.000 eb",
      skill: "Heavy Weapons",
      special: "Ignora armaduras com SP inferior a 11. Requer BODY 11 ou superior."
    },
    {
      id: "red-exotic-shrieker",
      name: "Shrieker",
      weaponType: "Pistola muito pesada exótica",
      baseId: "red-very-heavy-pistol",
      description: "Pistola exótica de efeito sonoro.",
      price: "500 eb",
      special: "Pode causar a Ferida Crítica Damaged Ear."
    },
    {
      id: "red-exotic-stun-baton",
      name: "Stun Baton",
      weaponType: "Arma corpo a corpo média",
      baseId: "red-medium-melee",
      description: "Bastão de atordoamento menos letal.",
      price: "100 eb",
      special: "Arma menos letal."
    },
    {
      id: "red-exotic-stun-gun",
      name: "Stun Gun",
      weaponType: "Pistola pesada exótica",
      baseId: "red-heavy-pistol",
      description: "Pistola especializada em incapacitar alvos.",
      price: "100 eb",
      special: "Arma menos letal."
    },
    {
      id: "red-exotic-helix",
      name: "Tsunami Arms Helix",
      weaponType: "Rifle de assalto exótico",
      baseId: "red-assault-rifle",
      description: "Rifle de assalto especializado em fogo automático.",
      price: "5.000 eb",
      special: "Só dispara em modo Autofire. Requer BODY 11 ou superior."
    }
  ];

  exoticWeapons.forEach(item => {
    const base = item.baseId
      ? [...rangedWeapons, ...meleeWeapons].find(
          weapon => weapon.id === item.baseId
        )
      : {};

    const { baseId, ...data } = item;

    addWeapon({
      ...base,
      ...data,
      category: "exoticas",
      source: "Livro básico - Armas exóticas"
    });
  });

  // ==========================================
  // CYBERPUNK 2077 - REFERÊNCIAS
  // ==========================================

  const weapons2077 = [];

  const estimates2077 = {
    pistolas: { dps: 210, price: 12000 },
    submetralhadoras: { dps: 240, price: 16000 },
    rifles: { dps: 190, price: 22000 },
    escopetas: { dps: 230, price: 18000 },
    pesadas: { dps: 190, price: 30000 },
    "corpo-a-corpo": { dps: 75, price: 9000 },
    "armas-cyberware": { dps: 100, price: 25000 },
    arremessaveis: { dps: 100, price: 8000 }
  };

  function add2077(name, category, type, description, options = {}) {
    const estimate = estimates2077[category] || {
      dps: 150,
      price: 10000
    };

    const dps = options.dps ?? estimate.dps;
    const price = options.price ?? estimate.price;

    weapons2077.push({
      id: `cp2077-${weapons2077.length + 1}`,
      system: "2077",
      name,
      category,
      weaponType: type,
      skill: "Sistema de combate de Cyberpunk 2077",
      damage: `${dps} DPS estimado — referência de adaptação`,
      magazine: options.magazine || "Conforme variante",
      rof: options.rof || "Variável",
      hands: options.hands || "Conforme modelo",
      concealable: "Conforme modelo",
      ammo: options.ammo || "Conforme modelo",
      price: `${price.toLocaleString("pt-BR")} €$ estimados — ajustar pelo mestre`,
      quality: "Básica",
      special: options.special || "Sem efeito exclusivo cadastrado.",
      description,
      source: options.source || "Cyberpunk 2077 - Jogo base",
      iconic: Boolean(options.iconic),
      availability: options.availability || "Jogo base"
    });
  }

  // ==========================================
  // CYBERPUNK 2077 - ARMAS COMUNS
  // ==========================================

  const common2077 = [
    ["A-22B Chao","pistolas","Pistola inteligente",54.7],
    ["DR5 Nova","pistolas","Revólver de poder",193.4],
    ["HJKE-11 Yukimura","pistolas","Pistola inteligente",227.8],
    ["JKE-X2 Kenshin","pistolas","Pistola tecnológica",209.6],
    ["Liberty","pistolas","Pistola de poder",214.9],
    ["M-10AF Lexington","pistolas","Pistola de poder",240.7],
    ["M-76e Omaha","pistolas","Pistola tecnológica",163.9],
    ["Nue","pistolas","Pistola de poder",245],
    ["RT-46 Burya","pistolas","Revólver tecnológico",163.3],
    ["Slaught-O-Matic","pistolas","Pistola de poder",283.6],
    ["Tamayura","pistolas","Pistola de poder",211.2],
    ["Unity","pistolas","Pistola de poder",240.7],
    ["Overture","pistolas","Revólver de poder",171.9],
    ["Quasar","pistolas","Revólver tecnológico",223.5],
    ["Kappa","pistolas","Pistola inteligente",227.8],
    ["Metel","pistolas","Revólver de poder",193.4],

    ["DS1 Pulsar","submetralhadoras","SMG de poder"],
    ["G-58 Dian","submetralhadoras","SMG inteligente"],
    ["M221 Saratoga","submetralhadoras","SMG de poder"],
    ["TKI-20 Shingen","submetralhadoras","SMG inteligente"],
    ["Guillotine","submetralhadoras","SMG de poder"],
    ["Shigure","submetralhadoras","SMG de poder"],

    ["D5 Copperhead","rifles","Rifle de assalto de poder"],
    ["D5 Sidewinder","rifles","Rifle inteligente"],
    ["HJSH-18 Masamune","rifles","Rifle de assalto de poder"],
    ["M251S Ajax","rifles","Rifle de assalto de poder"],
    ["Nowaki","rifles","Rifle de assalto de poder"],
    ["Kyubi","rifles","Rifle de precisão de poder"],
    ["DA8 Umbra","rifles","Rifle de assalto de poder"],
    ["SOR-22","rifles","Rifle de precisão de poder"],
    ["SPT32 Grad","rifles","Rifle de precisão de poder",150],
    ["Nekomata","rifles","Rifle de precisão tecnológico",150],
    ["Ashura","rifles","Rifle de precisão inteligente",150],

    ["DB-2 Satara","escopetas","Escopeta tecnológica"],
    ["DB-4 Igla","escopetas","Escopeta de poder"],
    ["Carnage","escopetas","Escopeta de poder"],
    ["Crusher","escopetas","Escopeta de poder"],
    ["L-69 Zhuo","escopetas","Escopeta inteligente"],
    ["M2038 Tactician","escopetas","Escopeta de poder"],
    ["DB-4 Palica","escopetas","Escopeta inteligente"],
    ["DB-2 Testera","escopetas","Escopeta de poder"],
    ["VST-37 Pozhar","escopetas","Escopeta de poder"],

    ["M2067 Defender","pesadas","Metralhadora leve"]
  ];

  common2077.forEach(([name, category, type, dps]) => {
    add2077(
      name,
      category,
      type,
      `${type} disponível no arsenal de Night City.`,
      { dps }
    );
  });

  // ==========================================
  // CYBERPUNK 2077 - ARMAS CORPO A CORPO
  // ==========================================

  [
    ["Baseball Bat","Clava de duas mãos"],
    ["Chef's Knife","Faca"],
    ["Crowbar","Clava de uma mão"],
    ["Electric Baton Alpha","Bastão elétrico"],
    ["Electric Baton Beta","Bastão elétrico"],
    ["Electric Baton Gamma","Bastão elétrico"],
    ["Hammer","Martelo"],
    ["Kanabo","Clava de duas mãos"],
    ["Katana","Katana"],
    ["Knife","Faca"],
    ["Machete","Lâmina longa"],
    ["Tanto","Faca"],
    ["Steel Pipe","Clava de uma mão"],
    ["Tire Iron","Clava de uma mão"],
    ["Tomahawk","Machado arremessável"],
    ["Socket Wrench","Clava de uma mão"],
    ["Axe","Machado"]
  ].forEach(([name, type]) => {
    add2077(
      name,
      "corpo-a-corpo",
      type,
      `Arma corpo a corpo: ${type}.`
    );
  });

  // ==========================================
  // CYBERPUNK 2077 - ARMAS ARREMESSÁVEIS
  // BLUE FANG FICA APENAS NA LISTA ICÔNICA
  // ==========================================

  [
    ["Knife","Faca arremessável"],
    ["Neurotoxin Knife","Faca química"],
    ["Headhunter","Faca icônica arremessável"],
    ["Claw","Machado arremessável"],
    ["Tomahawk","Machado arremessável"]
  ].forEach(([name, type]) => {
    add2077(
      name,
      "arremessaveis",
      type,
      "Arma de arremesso. O funcionamento depende da variante e das regras da campanha."
    );
  });

  // ==========================================
  // CYBERPUNK 2077 - CYBERWARE OFENSIVO
  // ==========================================

  [
    ["Gorilla Arms","Braços cibernéticos de combate",120],
    ["Mantis Blades","Lâminas retráteis",100],
    ["Monowire","Fio monomolecular",90],
    ["Projectile Launch System","Lançador de projéteis",100]
  ].forEach(([name, type, dps]) => {
    add2077(
      name,
      "armas-cyberware",
      type,
      "Cyberware ofensivo implantado no corpo do usuário.",
      {
        dps,
        price: 25000,
        special: "Equipamento cibernético. Requer instalação por um ripperdoc."
      }
    );
  });

  // ==========================================
  // CYBERPUNK 2077 - ARMAS ICÔNICAS
  // ==========================================

  const iconic2077 = [
    ["Amnesty","pistolas","Revólver de poder"],
    ["Apparition","pistolas","Pistola tecnológica"],
    ["Archangel","pistolas","Revólver de poder"],
    ["Ba Xing Chong","escopetas","Escopeta inteligente"],
    ["BFC 9000","corpo-a-corpo","Clava de uma mão"],
    ["Black Unicorn","corpo-a-corpo","Katana"],
    ["Bloody Maria","escopetas","Escopeta de poder"],
    ["Blue Fang","arremessaveis","Faca arremessável"],
    ["Breakthrough","rifles","Rifle de precisão tecnológico"],
    ["Butcher's Cleaver","corpo-a-corpo","Faca"],
    ["Buzzsaw","submetralhadoras","SMG de poder"],
    ["Byakko","corpo-a-corpo","Katana"],
    ["Caretaker's Spade","corpo-a-corpo","Martelo"],
    ["Chaos","pistolas","Pistola tecnológica"],
    ["Cocktail Stick","corpo-a-corpo","Katana"],
    ["Comrade's Hammer","pistolas","Revólver tecnológico"],
    ["Coronation","pistolas","Revólver tecnológico"],
    ["Cottonmouth","corpo-a-corpo","Clava de uma mão"],
    ["Crash","pistolas","Revólver de poder"],
    ["Death and Taxes","pistolas","Pistola de poder"],
    ["Divided We Stand","rifles","Rifle de assalto inteligente"],
    ["Dying Night","pistolas","Pistola de poder"],
    ["Prejudice","rifles","Rifle de assalto de poder"],
    ["Pride","pistolas","Pistola de poder"],
    ["Problem Solver","submetralhadoras","SMG de poder"],
    ["Prototype: Shingen Mark V","submetralhadoras","SMG inteligente"],
    ["Psalm 11:6","rifles","Rifle de assalto de poder"],
    ["Sasquatch's Hammer","corpo-a-corpo","Martelo"],
    ["Satori","corpo-a-corpo","Katana"],
    ["Scalpel","corpo-a-corpo","Katana"],
    ["Seraph","pistolas","Pistola de poder"],
    ["Sir John Phallustiff","corpo-a-corpo","Clava de uma mão"],
    ["Skippy","pistolas","Pistola inteligente"],
    ["Sovereign","escopetas","Escopeta de cano duplo"],
    ["Stinger","arremessaveis","Faca arremessável"],
    ["The Headsman","escopetas","Escopeta de poder"],
    ["Tinker Bell","corpo-a-corpo","Clava de uma mão"],
    ["Tsumetogi","corpo-a-corpo","Katana"],
    ["Widow Maker","rifles","Rifle tecnológico"],
    ["Yinglong","submetralhadoras","SMG inteligente"],
    ["Malorian Arms 3516","pistolas","Pistola de poder"],
    ["Kongou","pistolas","Pistola de poder"],
    ["La Chingona Dorada","pistolas","Pistola de poder"],
    ["Mox","escopetas","Escopeta de poder"],
    ["Nehan","arremessaveis","Faca arremessável"],
    ["O'Five","rifles","Rifle de precisão de poder"],
    ["Overwatch","rifles","Rifle de precisão de poder"],
    ["Plan B","pistolas","Pistola de poder"]
  ];

  iconic2077.forEach(([name, category, type]) => {
    add2077(
      name,
      category,
      type,
      "Arma icônica de Cyberpunk 2077. Possui identidade e efeito especial próprios.",
      {
        iconic: true,
        price: (estimates2077[category]?.price || 10000) * 2,
        special: "Arma icônica. Consulte o efeito exclusivo e a forma de obtenção no jogo."
      }
    );
  });

  // ==========================================
  // CYBERPUNK 2077 - PROMOCIONAIS
  // ==========================================

  [
    ["Scorch","pistolas","Pistola tecnológica"],
    ["Sihil","corpo-a-corpo","Espada"]
  ].forEach(([name, category, type]) => {
    add2077(
      name,
      category,
      type,
      "Arma promocional associada ao universo Cyberpunk.",
      {
        iconic: true,
        availability: "Promocional",
        price: (estimates2077[category]?.price || 10000) * 2,
        special: "Arma promocional. Disponibilidade depende da recompensa ou distribuição.",
        source: "Conteúdo promocional associado a Cyberpunk"
      }
    );
  });

  // ==========================================
  // ADICIONAR 2077 AO BANCO GERAL
  // ==========================================

  weapons.push(...weapons2077);

  // ==========================================
  // MODAL - FICHA COMPLETA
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
      margin: 14px 0;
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

  const modalContent = document.createElement("div");
  modalContent.className = "weapon-modal-content";

  const closeButton = document.createElement("button");
  closeButton.className = "weapon-modal-close";
  closeButton.textContent = "×";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Fechar ficha");

  const modalSystem = document.createElement("span");
  modalSystem.className = "weapon-system";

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

  function closeModal() {
    modal.classList.remove("open");
  }

  closeButton.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });

  function openWeapon(id) {
    const item = weapons.find(weapon => weapon.id === id);
    if (!item) return;

    const is2077 = item.system === "2077";

    modalSystem.textContent = is2077
      ? "CYBERPUNK 2077"
      : "CYBERPUNK RED";

    modalTitle.textContent = item.name;
    modalDescription.textContent = item.description || "";

    modalGrid.replaceChildren();

    const details = [
      ["Sistema", is2077 ? "Cyberpunk 2077" : "Cyberpunk RED"],
      ["Categoria", item.weaponType],
      ["Perícia", item.skill],
      ["Dano / DPS", item.damage],
      ["Cadência de tiro", item.rof],
      ["Carregador", item.magazine],
      ["Mãos necessárias", item.hands],
      ["Ocultável", item.concealable],
      ["Munição", item.ammo],
      ["Preço", item.price],
      ["Qualidade", item.quality],
      ["Icônica", item.iconic ? "Sim" : "Não"],
      ["Disponibilidade", item.availability],
      ["Características especiais", item.special],
      ["Fonte", item.source]
    ];

    details.forEach(([label, value]) => {
      const stat = document.createElement("div");
      stat.className = "weapon-modal-stat";

      const title = document.createElement("span");
      title.textContent = label;

      const content = document.createElement("strong");
      content.textContent =
        value === undefined || value === null || value === ""
          ? "Não informado"
          : value;

      stat.append(title, content);
      modalGrid.appendChild(stat);
    });

    modal.classList.add("open");
  }

  // ==========================================
  // RENDERIZAÇÃO DOS CARTÕES
  // ==========================================

  function renderWeapons() {
    if (!weaponGrid || !weaponCount) return;

    const searchTerm = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    const filteredWeapons = weapons.filter(item => {
      const searchable = [
        item.name,
        item.weaponType,
        item.description,
        item.skill,
        item.quality,
        item.special,
        item.source,
        item.category,
        item.system
      ].join(" ").toLowerCase();

      const matchesSearch = searchable.includes(searchTerm);

      const matchesSystem =
        selectedSystem === "todos" ||
        item.system === selectedSystem;

      const matchesCategory =
        selectedCategory === "todas" ||
        item.category === selectedCategory;

      return matchesSearch && matchesSystem && matchesCategory;
    });

    weaponCount.textContent =
      `${filteredWeapons.length} REGISTROS ENCONTRADOS`;

    weaponGrid.replaceChildren();

    if (filteredWeapons.length === 0) {
      const empty = document.createElement("div");
      empty.className = "arsenal-empty";

      const first = document.createElement("p");
      first.textContent = "NENHUM ARMAMENTO ENCONTRADO.";

      const second = document.createElement("p");
      second.textContent = "AJUSTE OS FILTROS OU A PESQUISA.";

      empty.append(first, second);
      weaponGrid.appendChild(empty);
      return;
    }

    filteredWeapons.forEach(item => {
      const card = document.createElement("article");
      card.className = "weapon-card";

      const is2077 = item.system === "2077";

      const system = document.createElement("span");
      system.className = "weapon-system";
      system.textContent = is2077
        ? "CYBERPUNK 2077"
        : "CYBERPUNK RED";

      const title = document.createElement("h4");
      title.textContent = item.name;

      const description = document.createElement("p");
      description.textContent = item.description;

      const stats = document.createElement("div");
      stats.className = "weapon-stats";

      [
        ["Categoria", item.weaponType],
        ["Dano / DPS", item.damage],
        ["Preço", item.price],
        ["Qualidade", item.quality]
      ].forEach(([label, value]) => {
        const stat = document.createElement("div");
        stat.className = "weapon-stat";

        const statLabel = document.createElement("span");
        statLabel.textContent = label;

        const statValue = document.createElement("strong");
        statValue.textContent = value ?? "Não informado";

        stat.append(statLabel, statValue);
        stats.appendChild(stat);
      });

      if (item.iconic) {
        const iconicLabel = document.createElement("span");
        iconicLabel.className = "weapon-system";
        iconicLabel.textContent = "ARMA ICÔNICA";
        card.append(system, iconicLabel, title, description, stats);
      } else {
        card.append(system, title, description, stats);
      }

      const button = document.createElement("button");
      button.className = "weapon-details";
      button.type = "button";
      button.textContent = "CONSULTAR REGISTRO";

      button.addEventListener("click", () => openWeapon(item.id));

      card.appendChild(button);
      weaponGrid.appendChild(card);
    });
  }

  // ==========================================
  // PESQUISA E FILTROS
  // ==========================================

  if (searchInput) {
    searchInput.addEventListener("input", renderWeapons);
  }

  systemFilters.forEach(button => {
    button.addEventListener("click", () => {
      selectedSystem = button.dataset.system;

      systemFilters.forEach(filter => {
        filter.classList.toggle("active", filter === button);
      });

      renderWeapons();
    });
  });

  function updateCategoryButtons() {
    categoryFilters = document.querySelectorAll(
      "#category-filters .arsenal-filter"
    );

    categoryFilters.forEach(button => {
      button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;

        categoryFilters.forEach(filter => {
          filter.classList.toggle("active", filter === button);
        });

        renderWeapons();
      });
    });
  }

  updateCategoryButtons();

  // ==========================================
  // CONFERÊNCIA AUTOMÁTICA DO CATÁLOGO
  // ==========================================

  function auditArsenal() {
    const redCount = weapons.filter(
      item => item.system === "red"
    ).length;

    const count2077 = weapons.filter(
      item => item.system === "2077"
    ).length;

    const totalCount = weapons.length;

    const duplicateIds = weapons
      .map(item => item.id)
      .filter((id, index, array) => array.indexOf(id) !== index);

    const expected = {
      red: 74,
      cp2077: 119,
      total: 193
    };

    console.log("------------------------------------");
    console.log("RED CORPORATION - RELATÓRIO DO ARSENAL");
    console.log("------------------------------------");

    console.log(`CYBERPUNK RED: ${redCount}`);
    console.log(`CYBERPUNK 2077: ${count2077}`);
    console.log(`TOTAL: ${totalCount}`);

    console.log(
      redCount === expected.red
        ? "RED: CONTAGEM CORRETA."
        : `ERRO: ESPERADOS ${expected.red}, ENCONTRADOS ${redCount}.`
    );

    console.log(
      count2077 === expected.cp2077
        ? "2077: CONTAGEM CORRETA."
        : `ERRO: ESPERADOS ${expected.cp2077}, ENCONTRADOS ${count2077}.`
    );

    console.log(
      totalCount === expected.total
        ? "ARSENAL: TOTAL CORRETO."
        : `ERRO: ESPERADOS ${expected.total}, ENCONTRADOS ${totalCount}.`
    );

    if (duplicateIds.length > 0) {
      console.error("IDs DUPLICADOS:", duplicateIds);
    } else {
      console.log("TODOS OS IDs SÃO ÚNICOS.");
    }

    console.log("------------------------------------");

    return {
      redCount,
      count2077,
      totalCount,
      duplicateIds,
      valid:
        redCount === expected.red &&
        count2077 === expected.cp2077 &&
        totalCount === expected.total &&
        duplicateIds.length === 0
    };
  }

  // ==========================================
  // INICIALIZAÇÃO
  // ==========================================

  renderWeapons();
  navigateTo("dashboard");

  const arsenalAudit = auditArsenal();

  if (!arsenalAudit.valid) {
    console.error(
      "A AUDITORIA DO ARSENAL ENCONTROU PROBLEMAS. VERIFIQUE AS CONTAGENS E OS IDs."
    );
  } else {
    console.log("RED CORPORATION: ARSENAL VALIDADO COM SUCESSO.");
  }
});
