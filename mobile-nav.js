/* BFH Portfolio – Hamburger-Menü, ohne bestehende Bereiche zu ersetzen. */
(() => {
  "use strict";
  const header = document.querySelector(".site-header");
  const nav = header?.querySelector(":scope > nav");
  if (!header || !nav || header.querySelector(".mobile-nav-toggle")) return;

  nav.id = nav.id || "portfolio-navigation";
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "mobile-nav-toggle";
  toggle.setAttribute("aria-controls", nav.id);
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Menü öffnen");
  toggle.innerHTML = '<span class="mobile-nav-icon" aria-hidden="true"><span></span><span></span><span></span></span><span>Menü</span>';
  header.insertBefore(toggle, nav);

  const closeMenu = (restoreFocus = false) => {
    nav.classList.remove("mobile-nav-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Menü öffnen");
    if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    nav.classList.toggle("mobile-nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menü schliessen" : "Menü öffnen");
  });

  nav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("mobile-nav-open")) {
      closeMenu(true);
    }
  });

  document.addEventListener("click", (event) => {
    if (nav.classList.contains("mobile-nav-open") && !header.contains(event.target)) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
})();
