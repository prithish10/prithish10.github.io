/* AP13 – Interactive Developer Terminal */
(() => {
  "use strict";

  const trigger = document.querySelector("#dev-terminal-open");
  const dialog = document.querySelector("#dev-terminal");
  const output = document.querySelector("#dev-terminal-output");
  const form = document.querySelector("#dev-terminal-form");
  const input = document.querySelector("#dev-terminal-input");
  const closeButton = document.querySelector("#dev-terminal-close");

  if (!trigger || !dialog || !output ||
      !form || !input || !closeButton) return;

  const historyKey = "portfolio-terminal-history-v1";
  const githubCacheKey = "portfolio-github-ap08-v1";

  const allowedCommands = [
    "help", "about", "whoami", "projects",
    "skills", "github", "contact",
    "open projects", "open skills",
    "open github", "open werkspot",
    "clear", "exit"
  ];

  let history = [];
  let historyIndex = 0;
  let busy = false;

  // Gespeicherte Befehle laden
  try {
    const saved = JSON.parse(
      localStorage.getItem(historyKey) || "[]"
    );

    if (Array.isArray(saved)) {
      history = saved.filter(command =>
        allowedCommands.includes(command)
      ).slice(-30);
    }
  } catch {
    history = [];
  }

  historyIndex = history.length;

  // Sichere DOM-Ausgabe ohne innerHTML
  function print(message, type = "") {
    const line = document.createElement("p");

    line.className = "dev-terminal-line";

    if (type) {
      line.classList.add(`dev-terminal-${type}`);
    }

    line.textContent = message;
    output.append(line);

    // Ausgabemenge begrenzen
    while (output.children.length > 100) {
      output.firstElementChild.remove();
    }

    output.scrollTop = output.scrollHeight;
  }

  function saveCommand(command) {
    // Nur bekannte Befehle speichern, keine Freitexte
    if (!allowedCommands.includes(command)) return;

    history.push(command);
    history = history.slice(-30);
    historyIndex = history.length;

    try {
      localStorage.setItem(
        historyKey,
        JSON.stringify(history)
      );
    } catch {
      // Terminal funktioniert auch ohne Storage
    }
  }

  function welcome() {
    print("PRITHISH.CH | DEVELOPER TERMINAL v1.0", "command");
    print("Willkommen in meinem interaktiven Portfolio.");
    print("Tippe help, um alle Befehle zu entdecken.");
  }

  // Zu einem Website-Bereich navigieren
  function navigateTo(id) {
    const section = document.getElementById(id);

    if (!section) {
      print("Bereich nicht verfügbar.", "error");
      return;
    }

    dialog.close();

    const heading = section.querySelector("h2") || section;

    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });

    section.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "instant" : "smooth",
      block: "start"
    });
  }

  // Bestehenden GitHub-Cache wiederverwenden
  async function loadGithub() {
    try {
      const cache = JSON.parse(
        sessionStorage.getItem(githubCacheKey) || "null"
      );

      if (
        cache?.profile &&
        Number.isFinite(cache.savedAt) &&
        Date.now() - cache.savedAt >= 0 &&
        Date.now() - cache.savedAt < 600000
      ) {
        return {
          profile: cache.profile,
          source: "Zwischenspeicher"
        };
      }
    } catch {
      // Falls der Cache fehlt, API verwenden
    }

    const controller = new AbortController();
    const timeout = setTimeout(
      () => controller.abort(), 8000
    );

    try {
      const response = await fetch(
        "https://api.github.com/users/prithish10",
        {
          headers: {
            Accept: "application/vnd.github+json"
          },
          signal: controller.signal
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const profile = await response.json();

      return {
        profile,
        source: "GitHub REST API"
      };
    } finally {
      clearTimeout(timeout);
    }
  }

  async function showGithub() {
    print("GitHub-Daten werden geladen ...");

    try {
      const { profile, source } = await loadGithub();

      print([
        `Name: ${profile.name || "Prithish Chandramoorthy"}`,
        `Benutzer: @${profile.login || "prithish10"}`,
        `Öffentliche Repositories: ${profile.public_repos ?? "–"}`,
        `Follower: ${profile.followers ?? "–"}`,
        `Datenquelle: ${source}`
      ].join("\n"));
    } catch {
      print(
        "GitHub-Daten konnten nicht geladen werden. " +
        "Bitte versuche es später erneut.",
        "error"
      );
    }
  }

  // Zentrale Befehlsverarbeitung
  async function execute(rawCommand) {
    if (busy) return;

    const command = rawCommand
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");

    if (!command) return;

    saveCommand(command);
    input.value = "";

    print(`prithish:~$ ${command}`, "command");

    switch (command) {
      case "help":
        print([
          "VERFÜGBARE BEFEHLE",
          "",
          "about          Persönliches Profil",
          "whoami         Prithish Chandramoorthy",
          "projects       Meine Projekte",
          "skills         Technologien",
          "github         GitHub-Daten",
          "contact        Kontaktbereich öffnen",
          "open projects  Projektgalerie öffnen",
          "open skills    Skills-Bereich öffnen",
          "open github    GitHub-Bereich öffnen",
          "open werkspot  WerkSpot starten",
          "clear          Terminal leeren",
          "exit           Terminal schliessen"
        ].join("\n"));
        break;

      case "about":
      case "whoami":
        print([
          "Prithish Chandramoorthy",
          "Digital Business & AI",
          "Berner Fachhochschule (BFH)",
          "",
          "Interessen:",
          "Web Engineering, KI, UX und digitale Prozesse."
        ].join("\n"));
        break;

      case "projects": {
        const projects = [
          ...document.querySelectorAll(".project-card h3")
        ];

        print(
          "MEINE PROJEKTE\n\n" +
          projects.map((project, index) =>
            `${index + 1}. ${project.textContent.trim()}`
          ).join("\n") +
          "\n\nTippe open projects für weitere Details."
        );
        break;
      }

      case "skills":
        print([
          "TECHNOLOGIEN & METHODEN",
          "",
          "HTML5, CSS3, JavaScript",
          "REST APIs, JSON, Fetch API",
          "Git, GitHub, GitHub Pages",
          "Playwright, Responsive Design",
          "BPMN, UML, Prozessmodellierung"
        ].join("\n"));
        break;

      case "github":
        busy = true;
        input.disabled = true;
        try {
          await showGithub();
        } finally {
          busy = false;
          input.disabled = false;
          if (dialog.open) input.focus();
        }
        break;

      case "contact":
        navigateTo("kontakt");
        break;

      case "open projects":
        navigateTo("projekte");
        break;

      case "open skills":
        navigateTo("skills");
        break;

      case "open github":
        navigateTo("github");
        break;

      case "open werkspot":
        window.open(
          "https://werk-spot-five.vercel.app/",
          "_blank",
          "noopener,noreferrer"
        );
        break;

      case "clear":
        output.replaceChildren();
        break;

      case "exit":
        dialog.close();
        break;

      default:
        print(
          "Unbekannter Befehl. Tippe help.",
          "error"
        );
    }
  }

  // Terminal öffnen
  trigger.addEventListener("click", () => {
    if (!dialog.open) {
      dialog.showModal();
      input.focus();
    }
  });

  closeButton.addEventListener("click", () => {
    dialog.close();
  });

  // Befehl mit Enter ausführen
  form.addEventListener("submit", event => {
    event.preventDefault();
    execute(input.value);
  });

  // Anklickbare Schnellbefehle
  dialog.querySelectorAll("[data-command]").forEach(button => {
    button.addEventListener("click", () => {
      execute(button.dataset.command);

      if (dialog.open && !busy) {
        input.focus();
      }
    });
  });

  // Befehlsverlauf über Pfeiltasten
  input.addEventListener("keydown", event => {
    if (event.key === "ArrowUp") {
      event.preventDefault();

      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex] || "";
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      historyIndex = Math.min(
        history.length,
        historyIndex + 1
      );

      input.value = history[historyIndex] || "";
    }
  });

  welcome();
})();
