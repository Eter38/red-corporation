
document.addEventListener("DOMContentLoaded", () => {
  console.log("RED CORPORATION inicializada.");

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

    pageTitle.textContent = pageNames[page];
    breadcrumb.textContent = page.toUpperCase();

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

  navigateTo("dashboard");
});
