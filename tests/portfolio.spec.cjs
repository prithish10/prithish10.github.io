const { test, expect } = require("@playwright/test");

const profile = {
  login: "prithish10",
  name: "Prithish Chandramoorthy",
  avatar_url: null,
  public_repos: 3,
  followers: 0
};

const repos = [
  {
    name: "prithish10.github.io",
    description: "Portfolio",
    language: "CSS",
    stargazers_count: 0
  },
  {
    name: "WerkSpot",
    description: "Parkplatzsuche",
    language: "JavaScript",
    stargazers_count: 0
  },
  {
    name: "prithish",
    description: null,
    language: null,
    stargazers_count: 0
  }
];

// Externe API-Antworten simulieren:
// Die Tests bleiben unabhängig von GitHubs Anfragelimit.
async function mockGithub(page) {
  await page.route(
    "https://api.github.com/users/prithish10**",
    async (route) => {
      const url = new URL(route.request().url());
      const data = url.pathname.endsWith("/repos")
        ? repos
        : profile;

      await route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: {
          "access-control-allow-origin": "*"
        },
        body: JSON.stringify(data)
      });
    }
  );
}

// TEST 1 – Responsive Design
test("Kein horizontaler Überlauf auf verschiedenen Geräten",
  async ({ page }) => {
    await mockGithub(page);

    for (const width of [320, 375, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");

      await expect(page.locator("h1"))
        .toContainText("Prithish");

      const overflowing = await page.evaluate(
        () => document.documentElement.scrollWidth >
              window.innerWidth + 1
      );

      expect(
        overflowing,
        `Horizontaler Überlauf bei ${width}px`
      ).toBe(false);
    }
  }
);

// TEST 2 – Projektfilter
test("Projektsuche und Kategorienfilter funktionieren",
  async ({ page }) => {
    await mockGithub(page);
    await page.goto("/");

    await page.locator("#project-search-input")
      .fill("WerkSpot");

    await expect(page.locator(".project-card:visible"))
      .toHaveCount(1);

    await page.locator("#project-search-input")
      .fill("kein-passendes-projekt");

    await expect(page.locator("#project-no-results"))
      .toBeVisible();

    await page.locator(".filter-reset").click();

    await expect(page.locator(".project-card:visible"))
      .toHaveCount(3);

    await page.locator('[data-filter="team"]').click();

    await expect(page.locator(".project-card:visible"))
      .toHaveCount(1);
  }
);

// TEST 3 – GitHub-API, Diagramm, Pagination und Cache
test("GitHub-Daten werden korrekt verarbeitet",
  async ({ page }) => {
    await mockGithub(page);
    await page.goto("/");

    await expect(page.locator("#github-name"))
      .toHaveText("Prithish Chandramoorthy");

    await expect(page.locator(".github-language-row"))
      .toHaveCount(3);

    await expect(page.locator(".github-repo-card"))
      .toHaveCount(2);

    await page.locator("#github-next").click();

    await expect(page.locator("#github-page-info"))
      .toContainText("Seite 2 von 2");

    await expect(page.locator(".github-repo-card"))
      .toHaveCount(1);

    await page.reload();

    await expect(page.locator("#github-status"))
      .toContainText("aus Zwischenspeicher");
  }
);

// TEST 4 – Formularvalidierung und simulierte Übermittlung
test("Kontaktformular prüft und verarbeitet Eingaben",
  async ({ page }) => {
    await mockGithub(page);

    // Keine echte E-Mail versenden
    await page.route("https://formspree.io/f/**",
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          headers: {
            "access-control-allow-origin": "*"
          },
          body: JSON.stringify({ ok: true })
        });
      }
    );

    await page.goto("/");

    await page.locator(".contact-submit").click();

    const valid = await page.locator("#contact-name")
      .evaluate((field) => field.validity.valid);

    expect(valid).toBe(false);

    await page.locator("#contact-name")
      .fill("Portfolio Test");

    await page.locator("#contact-email")
      .fill("portfolio-test@example.com");

    await page.locator("#contact-subject")
      .fill("Automatisierter Test");

    await page.locator("#contact-message")
      .fill(
        "Dies ist eine ausreichend lange Testnachricht."
      );

    await page.locator(".contact-submit").click();

    await expect(page.locator("#contact-status"))
      .toContainText("hat deine Nachricht angenommen");

    await expect(page.locator("#contact-name"))
      .toHaveValue("");
  }
);

// TEST 5 – Tastaturbedienung
test("Der Skip-Link kann per Tastatur erreicht werden",
  async ({ page }) => {
    await mockGithub(page);
    await page.goto("/");

    await page.keyboard.press("Tab");

    await expect(page.locator(".skip-link"))
      .toBeFocused();
  }
);
