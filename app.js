
document.addEventListener("DOMContentLoaded", () => {
  console.log("RED CORPORATION inicializada.");

  // Navegação principal
  const menuItems = document.querySelectorAll(".nav-item");

  menuItems.forEach((item) => {
    item.addEventListener("click", (event) => {
      event.preventDefault();

      menuItems.forEach((link) => {
        link.classList.remove("active");
      });

      item.classList.add("active");

      const section = item.textContent.trim();

      console.log("Seção selecionada:", section);
    });
  });

  // Acesso às campanhas
  const campaignButton = document.querySelector(".primary-button");

  if (campaignButton) {
    campaignButton.addEventListener("click", () => {
      alert("Módulo de campanhas em desenvolvimento.");
    });
  }

  // Cards da central de acesso
  const cards = document.querySelectorAll(".feature-card");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const title = card.querySelector("h4")?.textContent;

      if (title) {
        console.log("Módulo selecionado:", title);
        alert(`${title} estará disponível em breve.`);
      }
    });
  });
});
