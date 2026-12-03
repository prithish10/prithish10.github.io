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

/* AP07: Oeffentliche GitHub-Daten mit REST und Fetch laden */
(() => {
  "use strict";

  const username = "prithish10";
  const baseUrl = `https://api.github.com/users/${username}`;

  const ui = {
    summary: document.querySelector("#github-summary"),
    avatar: document.querySelector("#github-avatar"),
    name: document.querySelector("#github-name"),
    handle: document.querySelector("#github-handle"),
    count: document.querySelector("#github-count"),
    followers: document.querySelector("#github-followers"),
    repos: document.querySelector("#github-repos"),
    status: document.querySelector("#github-status"),
    retry: document.querySelector("#github-retry"),
  };

  if (Object.values(ui).some((element) => !element)) return;

  async function getJson(url) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(url, {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal,
      });

      if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
          throw new Error(
            "GitHub begrenzt derzeit die API-Anfragen. Bitte später erneut versuchen."
          );
        }

        throw new Error(`GitHub antwortet mit HTTP ${response.status}.`);
      }

      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  function makeRepoCard(repo) {
    const article = document.createElement("article");
    article.className = "github-repo-card";

    const heading = document.createElement("h4");
    const link = document.createElement("a");

    link.href = `https://github.com/${username}/${encodeURIComponent(repo.name)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repo.name;

    heading.append(link);

    const description = document.createElement("p");
    description.textContent =
      repo.description || "Keine Beschreibung auf GitHub hinterlegt.";

    const meta = document.createElement("p");
    meta.className = "github-meta";

    const stars = Number.isFinite(repo.stargazers_count)
      ? repo.stargazers_count
      : 0;

    meta.textContent =
      `${repo.language || "Sprache unbekannt"} · ★ ${stars}`;

    article.append(heading, description, meta);
    return article;
  }

  async function loadGithub() {
    ui.status.textContent = "GitHub-Daten werden geladen …";
    ui.retry.hidden = true;
    ui.summary.hidden = true;
    ui.repos.replaceChildren();

    try {
      const profile = await getJson(baseUrl);
      const repositories = await getJson(
        `${baseUrl}/repos?sort=updated&per_page=6&type=owner`
      );

      if (
        !profile ||
        typeof profile !== "object" ||
        !Array.isArray(repositories)
      ) {
        throw new Error("GitHub hat unerwartete Daten geliefert.");
      }

      ui.name.textContent =
        profile.name || profile.login || "GitHub-Profil";

      ui.handle.textContent = `@${profile.login || username}`;

      ui.count.textContent = Number.isFinite(profile.public_repos)
        ? profile.public_repos
        : "–";

      ui.followers.textContent = Number.isFinite(profile.followers)
        ? profile.followers
        : "–";

      ui.avatar.hidden = true;

      if (typeof profile.avatar_url === "string") {
        const url = new URL(profile.avatar_url);

        if (
          url.protocol === "https:" &&
          url.hostname === "avatars.githubusercontent.com"
        ) {
          ui.avatar.src = url.href;
          ui.avatar.hidden = false;
        }
      }

      ui.summary.hidden = false;

      const cards = repositories
        .filter((repo) => repo && typeof repo.name === "string")
        .map(makeRepoCard);

      ui.repos.replaceChildren(...cards);

      ui.status.textContent = cards.length
        ? `${cards.length} öffentliche Repositories geladen.`
        : "Keine öffentlichen Repositories gefunden.";

    } catch (error) {
      ui.status.textContent = error.name === "AbortError"
        ? "GitHub antwortet zu langsam. Bitte erneut versuchen."
        : error.message || "Die GitHub-Daten konnten nicht geladen werden.";

      ui.retry.hidden = false;
    }
  }

  ui.retry.addEventListener("click", loadGithub);
  loadGithub();
})();
