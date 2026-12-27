
document.addEventListener("DOMContentLoaded", () => {
  console.log("RED CORPORATION inicializada.");

  // =================================
  // NAVEGAÇÃO ENTRE PÁGINAS
  // =================================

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

    pages.forEach((section) => {
      section.hidden = true;
    });

    targetPage.hidden = false;

    menuItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.page === page);
    });

    if (pageTitle) pageTitle.textContent = pageNames[page] || page;
    if (breadcrumb) breadcrumb.textContent = page.toUpperCase();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  document.querySelectorAll("[data-page]").forEach((element) => {
    element.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo(element.dataset.page);
    });
  });

  // =================================
  // ARSENAL - CONFIGURAÇÃO
  // =================================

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

  // =================================
  // BANCO DE ARMAS
  // =================================

  const weapons = [

    /*
      MODELO DE CADASTRO DE ARMAS

      {
        id: "red-001",
        name: "Nome da arma",
        system: "red",

        category: "pistolas",
        weaponType: "Pistola",

        description: "Descrição original da arma.",

        damage: "Dano",
        rof: "Cadência de tiro",
        hands: "Mãos necessárias",
        concealable: "Ocultabilidade",
        ammo: "Tipo de munição",
        magazine: "Capacidade",

        price: "Preço",

        source: "Livro básico de Cyberpunk RED"
      }

      CATEGORIAS PERMITIDAS:

      pistolas
      submetralhadoras
      rifles
      escopetas
      pesadas
      corpo-a-corpo
      exoticas

      SISTEMAS:

      red
      2077
    */

  ];

  // =================================
  // EXIBIÇÃO DAS ARMAS
  // =================================

  function renderWeapons() {
    if (!weaponGrid || !weaponCount) return;

    const searchTerm = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    const filteredWeapons = weapons.filter((weapon) => {

      const matchesName = weapon.name
        .toLowerCase()
        .includes(searchTerm);

      const matchesSystem =
        selectedSystem === "todos" ||
        weapon.system === selectedSystem;

      const matchesCategory =
        selectedCategory === "todas" ||
        weapon.category === selectedCategory;

      return matchesName && matchesSystem && matchesCategory;
    });

    weaponCount.textContent =
      `${filteredWeapons.length} ARMAS ENCONTRADAS`;

    if (filteredWeapons.length === 0) {
      weaponGrid.innerHTML = `
        <div class="arsenal-empty">
          <p>NENHUM ARMAMENTO ENCONTRADO.</p>
          <p>O BANCO DE DADOS AGUARDA NOVOS REGISTROS.</p>
        </div>
      `;

      return;
    }

    weaponGrid.innerHTML = filteredWeapons.map((weapon) => `
      <article class="weapon-card">

        <span class="weapon-system">
          ${weapon.system === "red"
            ? "CYBERPUNK RED"
            : "CYBERPUNK 2077"}
        </span>

        <h4>${weapon.name}</h4>

        <p>${weapon.description || "Registro sem descrição."}</p>

        <div class="weapon-stats">

          <div class="weapon-stat">
            <span>Categoria</span>
            <strong>${weapon.weaponType || weapon.category}</strong>
          </div>

          <div class="weapon-stat">
            <span>Dano</span>
            <strong>${weapon.damage || "Não informado"}</strong>
          </div>

          <div class="weapon-stat">
            <span>Preço</span>
            <strong>${weapon.price || "Não informado"}</strong>
          </div>

        </div>

        <button
          class="weapon-details"
          type="button"
          data-weapon-id="${weapon.id}"
        >
          CONSULTAR REGISTRO
        </button>

      </article>
    `).join("");
  }

  // =================================
  // PESQUISA
  // =================================

  if (searchInput) {
    searchInput.addEventListener("input", renderWeapons);
  }

  // =================================
  // FILTRO POR SISTEMA
  // =================================

  systemFilters.forEach((button) => {

    button.addEventListener("click", () => {

      selectedSystem = button.dataset.system;

      systemFilters.forEach((filter) => {
        filter.classList.toggle("active", filter === button);
      });

      renderWeapons();
    });

  });

  // =================================
  // FILTRO POR CATEGORIA
  // =================================

  categoryFilters.forEach((button) => {

    button.addEventListener("click", () => {

      selectedCategory = button.dataset.category;

      categoryFilters.forEach((filter) => {
        filter.classList.toggle("active", filter === button);
      });

      renderWeapons();
    });

  });

  // =================================
  // INICIALIZAÇÃO DO ARSENAL
  // =================================

  renderWeapons();

  // =================================
  // INICIALIZAÇÃO DO SITE
  // =================================

  navigateTo("dashboard");

});
