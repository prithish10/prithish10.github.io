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


/* AP8: GitHub REST API – Caching, Pagination und Statistik */
(() => {
  "use strict";

  const username = "prithish10";
  const apiUrl = `https://api.github.com/users/${username}`;
  const cacheKey = "portfolio-github-ap08-v1";
  const cacheDuration = 10 * 60 * 1000; // 10 Minuten
  const pageSize = 2;                  // 2 sichtbare Karten pro Seite
  const apiPageSize = 100;             // GitHub: max. 100 pro Anfrage
  const maxApiPages = 5;               // Sicherheitsgrenze: max. 500 Repos

  const ui = {
    summary: document.querySelector("#github-summary"),
    avatar: document.querySelector("#github-avatar"),
    name: document.querySelector("#github-name"),
    handle: document.querySelector("#github-handle"),
    count: document.querySelector("#github-count"),
    followers: document.querySelector("#github-followers"),
    chart: document.querySelector("#github-language-chart"),
    insights: document.querySelector("#github-insights"),
    repos: document.querySelector("#github-repos"),
    pagination: document.querySelector("#github-pagination"),
    previous: document.querySelector("#github-prev"),
    next: document.querySelector("#github-next"),
    pageInfo: document.querySelector("#github-page-info"),
    status: document.querySelector("#github-status"),
    retry: document.querySelector("#github-retry"),
    refresh: document.querySelector("#github-refresh"),
  };

  if (Object.values(ui).some((element) => !element)) return;

  let repositories = [];
  let currentPage = 1;
  let source = "";
  let loading = false;

  function readCache() {
    try {
      const entry = JSON.parse(sessionStorage.getItem(cacheKey));

      if (!entry || !entry.profile ||
          !Array.isArray(entry.repositories)) return null;

      if (!Number.isFinite(entry.savedAt) ||
          Date.now() - entry.savedAt < 0 ||
          Date.now() - entry.savedAt >= cacheDuration) {
        return null;
      }

      return entry;
    } catch {
      return null;
    }
  }

  function writeCache(profile, repos) {
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({
        savedAt: Date.now(),
        profile,
        repositories: repos,
      }));
    } catch {
      // Speicher möglicherweise deaktiviert oder voll
    }
  }

  async function getJson(url) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(url, {
        headers: {
          Accept: "application/vnd.github+json",
        },
        signal: controller.signal,
      });

      if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
          throw new Error(
            "GitHub begrenzt gerade die API-Anfragen."
          );
        }

        throw new Error(`GitHub-Fehler: HTTP ${response.status}`);
      }

      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  // API-seitige Pagination: mehrere GitHub-Seiten abrufen
  async function getAllRepositories() {
    const all = [];

    for (let page = 1; page <= maxApiPages; page++) {
      const url =
        `${apiUrl}/repos?sort=updated&type=owner` +
        `&per_page=${apiPageSize}&page=${page}`;

      const batch = await getJson(url);

      if (!Array.isArray(batch)) {
        throw new Error("Unerwartete Repository-Daten.");
      }

      all.push(...batch.filter(
        (repo) => repo && typeof repo.name === "string"
      ));

      if (batch.length < apiPageSize) break;
    }

    return all;
  }

  function showProfile(profile) {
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
      try {
        const imageUrl = new URL(profile.avatar_url);

        if (
          imageUrl.protocol === "https:" &&
          imageUrl.hostname === "avatars.githubusercontent.com"
        ) {
          ui.avatar.src = imageUrl.href;
          ui.avatar.hidden = false;
        }
      } catch {
        // Ungültige URL: Bild bleibt ausgeblendet
      }
    }

    ui.summary.hidden = false;
  }

  // Hauptsprachen der Repositories zählen und darstellen
  function showLanguageChart(repos) {
    const counts = new Map();

    for (const repo of repos) {
      const language =
        typeof repo.language === "string" && repo.language.trim()
          ? repo.language
          : "Nicht angegeben";

      counts.set(language, (counts.get(language) || 0) + 1);
    }

    const sorted = [...counts].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "de")
    );

    const highest = Math.max(
      1,
      ...sorted.map(([, count]) => count)
    );

    const rows = sorted.map(([language, count]) => {
      const row = document.createElement("li");
      row.className = "github-language-row";

      const label = document.createElement("span");
      label.className = "github-language-name";
      label.textContent = language;

      const track = document.createElement("div");
      track.className = "github-language-track";
      track.setAttribute("aria-hidden", "true");

      const fill = document.createElement("div");
      fill.className = "github-language-fill";
      fill.style.width =
        `${Math.round((count / highest) * 100)}%`;

      track.append(fill);

      const value = document.createElement("strong");
      value.textContent = String(count);
      value.setAttribute(
        "aria-label",
        `${count} Repositories`
      );

      row.append(label, track, value);
      return row;
    });

    ui.chart.replaceChildren(...rows);
    ui.insights.hidden = repos.length === 0;
  }

  function makeRepoCard(repo) {
    const article = document.createElement("article");
    article.className = "github-repo-card";

    const title = document.createElement("h4");
    const link = document.createElement("a");

    link.href =
      `https://github.com/${username}/` +
      encodeURIComponent(repo.name);

    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repo.name;

    title.append(link);

    const description = document.createElement("p");
    description.textContent =
      repo.description ||
      "Keine Beschreibung auf GitHub hinterlegt.";

    const meta = document.createElement("p");
    meta.className = "github-meta";

    const stars = Number.isFinite(repo.stargazers_count)
      ? repo.stargazers_count
      : 0;

    meta.textContent =
      `${repo.language || "Sprache unbekannt"} · ★ ${stars}`;

    article.append(title, description, meta);
    return article;
  }

  // Sichtbare Karten seitenweise anzeigen
  function showRepoPage() {
    const totalPages = Math.max(
      1,
      Math.ceil(repositories.length / pageSize)
    );

    currentPage = Math.min(
      Math.max(currentPage, 1),
      totalPages
    );

    const start = (currentPage - 1) * pageSize;
    const visible = repositories.slice(
      start,
      start + pageSize
    );

    ui.repos.replaceChildren(...visible.map(makeRepoCard));

    ui.pagination.hidden = totalPages <= 1;
    ui.previous.disabled = currentPage === 1;
    ui.next.disabled = currentPage === totalPages;

    ui.pageInfo.textContent =
      `Seite ${currentPage} von ${totalPages}`;

    ui.status.textContent = repositories.length
      ? `${repositories.length} Repositories geladen${source}.`
      : "Keine öffentlichen Repositories gefunden.";
  }

  async function loadGithub(force = false) {
    if (loading) return;

    loading = true;
    ui.status.textContent = "GitHub-Daten werden geladen …";
    ui.retry.hidden = true;
    ui.refresh.disabled = true;

    try {
      const cached = force ? null : readCache();
      let profile;
      let repos;

      if (cached) {
        profile = cached.profile;
        repos = cached.repositories;
        source = " (aus Zwischenspeicher)";
      } else {
        [profile, repos] = await Promise.all([
          getJson(apiUrl),
          getAllRepositories(),
        ]);

        if (
          !profile ||
          typeof profile !== "object" ||
          !Array.isArray(repos)
        ) {
          throw new Error(
            "GitHub hat unerwartete Daten geliefert."
          );
        }

        writeCache(profile, repos);
        source = " (frisch von GitHub)";
      }

      repositories = repos;
      currentPage = 1;

      showProfile(profile);
      showLanguageChart(repositories);
      showRepoPage();

      ui.refresh.hidden = false;
    } catch (error) {
      ui.status.textContent = error.name === "AbortError"
        ? "GitHub antwortet zu langsam. Bitte erneut versuchen."
        : (
          error.message ||
          "GitHub-Daten konnten nicht geladen werden."
        );

      ui.retry.hidden = false;
    } finally {
      loading = false;
      ui.refresh.disabled = false;
    }
  }

  ui.previous.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      showRepoPage();
    }
  });

  ui.next.addEventListener("click", () => {
    if (currentPage * pageSize < repositories.length) {
      currentPage++;
      showRepoPage();
    }
  });

  ui.retry.addEventListener("click", () => loadGithub(true));
  ui.refresh.addEventListener("click", () => loadGithub(true));

  loadGithub();
})();

/* AP09 – Kontaktformular: Validierung und echter POST-Versand */
(() => {
  "use strict";

  const form = document.querySelector("#contact-form");
  if (!form) return;

  const fields = [
    "contact-name",
    "contact-email",
    "contact-subject",
    "contact-message"
  ].map((id) => document.getElementById(id));

  const status = document.querySelector("#contact-status");
  const submitButton = form.querySelector('button[type="submit"]');

  if (fields.some((field) => !field) || !status || !submitButton) {
    return;
  }

  let sending = false;

  function validateField(field) {
    const value = field.value.trim();

    const limits = {
      "contact-name": 2,
      "contact-subject": 3,
      "contact-message": 20
    };

    let error = "";

    if (!value) {
      error = "Bitte fülle dieses Pflichtfeld aus.";

    } else if (
      field.type === "email" &&
      field.validity.typeMismatch
    ) {
      error = "Bitte gib eine gültige E-Mail-Adresse ein.";

    } else if (value.length < (limits[field.id] || 1)) {
      error = `Bitte gib mindestens ${limits[field.id]} Zeichen ein.`;

    } else if (!field.validity.valid) {
      error = "Bitte überprüfe deine Eingabe.";
    }

    document.getElementById(`${field.id}-error`).textContent = error;

    if (error) {
      field.setAttribute("aria-invalid", "true");
    } else {
      field.removeAttribute("aria-invalid");
    }

    return !error;
  }

  function setStatus(message, type = "") {
    status.textContent = message;
    status.className =
      `contact-status${type ? ` is-${type}` : ""}`;
  }

  // Fehler nach Verlassen des Feldes anzeigen
  for (const field of fields) {
    field.addEventListener("blur", () => {
      validateField(field);
    });

    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) {
        validateField(field);
      }
    });
  }

  // Native HTML-Validierung ergänzen
  form.addEventListener("invalid", (event) => {
    if (fields.includes(event.target)) {
      validateField(event.target);
    }
  }, true);

  // Formular über einen echten Dienst absenden
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (sending) return;

    const invalidFields = fields.filter(
      (field) => !validateField(field)
    );

    if (invalidFields.length) {
      setStatus("Bitte korrigiere die markierten Felder.", "error");
      invalidFields[0].focus();
      return;
    }

    const endpoint = new URL(form.action);

    if (
      endpoint.protocol !== "https:" ||
      endpoint.hostname !== "formspree.io" ||
      endpoint.pathname.includes("DEINE_FORM_ID")
    ) {
      setStatus(
        "Formular noch nicht eingerichtet: Bitte Formspree-ID eintragen.",
        "error"
      );
      return;
    }

    sending = true;
    submitButton.disabled = true;
    submitButton.textContent = "Wird gesendet …";
    setStatus("Nachricht wird übermittelt …");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        const message = response.status === 429
          ? "Zu viele Anfragen. Bitte versuche es später erneut."
          : `Versand nicht erfolgreich (HTTP ${response.status}). Bitte erneut versuchen.`;

        throw new Error(message);
      }

      // Erfolg erst nach positiver Server-Antwort
      form.reset();

      for (const field of fields) {
        field.removeAttribute("aria-invalid");

        document.getElementById(
          `${field.id}-error`
        ).textContent = "";
      }

      setStatus(
        "Danke! Der Formulardienst hat deine Nachricht angenommen.",
        "success"
      );

    } catch (error) {
      setStatus(
        error instanceof TypeError
          ? "Netzwerkfehler: Nachricht nicht übermittelt. Bitte erneut versuchen."
          : error.message || "Versand fehlgeschlagen. Bitte erneut versuchen.",
        "error"
      );

    } finally {
      sending = false;
      submitButton.disabled = false;
      submitButton.textContent = "Nachricht senden";
    }
  });
})();

/* Erweiterung 1 – Mobile Menü automatisch schliessen */
(() => {
  const menu = document.querySelector(".mobile-menu");
  if (!menu) return;

  menu.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      menu.open = false;
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (menu.open && !menu.contains(event.target)) {
      menu.open = false;
    }
  });
})();


