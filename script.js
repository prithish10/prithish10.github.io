/* BFH Web Engineering – AP06: Projektsuche und Kategorienfilter.
   Kein Framework, keine externen Abhaengigkeiten, kein HTML aus Nutzereingaben. */
(() => {
  "use strict";

  const searchInput = document.querySelector("#project-search-input");
  const filterButtons = [...document.querySelectorAll(".filter-button")];
  const cards = [...document.querySelectorAll(".project-card")];
  const resultStatus = document.querySelector("#project-results");
  const emptyState = document.querySelector("#project-no-results");
  const resetButton = document.querySelector(".filter-reset");

  if (!searchInput || !filterButtons.length || !cards.length ||
      !resultStatus || !emptyState || !resetButton) {
    // Keine Fehler ausloesen, falls der Projektbereich auf einer Seite fehlt.
    return;
  }

  let activeCategory = "alle";

  // Einheitliche Suche ohne Gross-/Kleinschreibung oder Akzente (z. B. "Künstlich").
  const normalize = (value) => value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("de-CH")
    .trim();

  // Cache des statischen Kartentextes: beim Tippen muss Text nicht neu eingelesen werden.
  const projectIndex = cards.map((card) => ({
    element: card,
    category: card.dataset.category || "",
    searchableText: normalize(card.textContent || ""),
  }));

  function updateProjects() {
    const query = normalize(searchInput.value);
    let matches = 0;

    for (const project of projectIndex) {
      const matchesCategory = activeCategory === "alle" || project.category === activeCategory;
      const matchesSearch = !query || project.searchableText.includes(query);
      const show = matchesCategory && matchesSearch;
      project.element.hidden = !show;
      if (show) matches += 1;
    }

    emptyState.hidden = matches !== 0;
    resultStatus.textContent = `${matches} von ${projectIndex.length} Projekten angezeigt.`;
  }

  function chooseCategory(category) {
    activeCategory = category;
    for (const button of filterButtons) {
      const selected = button.dataset.filter === category;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    }
    updateProjects();
  }

  searchInput.addEventListener("input", updateProjects);
  for (const button of filterButtons) {
    button.addEventListener("click", () => chooseCategory(button.dataset.filter));
  }
  resetButton.addEventListener("click", () => {
    searchInput.value = "";
    chooseCategory("alle");
    searchInput.focus();
  });

  updateProjects();
})();
