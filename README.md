
# Prithish Chandramoorthy – Web Engineering Portfolio

Persönliches Web-Engineering-Portfolio im Rahmen des Studiengangs
**Digital Business & AI** an der **Berner Fachhochschule (BFH)**.

Die Website stellt meine Projekte, technischen Kenntnisse und
Erfahrungen in der Entwicklung digitaler Lösungen vor.

**Live-Website:** https://prithish10.github.io/

**GitHub-Repository:** https://github.com/prithish10/prithish10.github.io

## 1. Projektziel

Ziel dieser Einzelarbeit ist die Entwicklung einer öffentlich
erreichbaren, responsiven und interaktiven Portfolio-Website.

Sie dient als digitale Visitenkarte und dokumentiert meine
praktischen Erfahrungen aus dem Studium.

Schwerpunkte der Umsetzung:

- Responsive Webdesign für Desktop, Tablet und Smartphone
- Strukturierung mit semantischem HTML
- Konsistentes Gestaltungssystem mit CSS
- Interaktive Inhalte mit JavaScript
- Integration externer Daten über eine REST API
- Verarbeitung und Visualisierung dynamischer Informationen
- Benutzerfreundlichkeit, Validierung und Fehlerbehandlung
- Veröffentlichung und Versionsverwaltung mit GitHub
- Automatisierte Qualitätssicherung mit Playwright und GitHub Actions

## 2. Verwendete Technologien

| Technologie | Verwendung |
|---|---|
| HTML5 | Semantische Struktur und Inhalte |
| CSS3 | Layout, Design, Flexbox, Grid und Media Queries |
| JavaScript | DOM-Manipulation und Benutzerinteraktionen |
| Fetch API | Asynchrone HTTP-Anfragen |
| JSON | Verarbeitung der GitHub-API-Antworten |
| GitHub REST API | Öffentliche Profil- und Repository-Daten |
| sessionStorage | Temporäres Caching der GitHub-Daten |
| Formspree | Externer Empfänger für Kontaktformular-Nachrichten |
| Playwright | Automatisierte Browser- und Funktionstests |
| GitHub Actions | Automatische Ausführung der Qualitätstests |
| Git und GitHub | Versionsverwaltung und Commit-History |
| GitHub Pages | Öffentliches Hosting und Deployment |

Die Website verwendet kein Frontend-Framework. Die eigentliche Website benötigt
keinen Build-Prozess; Node.js wird nur für die automatisierten Tests verwendet.

## 3. Umgesetzte Funktionen

### Responsive Design und mobile Navigation

- Eigenständiges Farbkonzept mit Waldgrün und Off-White
- Flexible Layouts mit CSS Grid und Flexbox
- Media Queries für verschiedene Bildschirmgrössen
- Angepasste Navigation und Projektkarten
- Eigenes Hamburger-Menü bei einer Bildschirmbreite bis 760 px
- Auf- und Zuklappen des Menüs per Schaltfläche mit `aria-expanded`
- Automatisches Schliessen bei Auswahl eines Navigationslinks, bei Escape,
  bei einem Klick ausserhalb des Menüs oder beim Wechsel zur Desktopbreite
- Unveränderte, sichtbare Desktop-Navigation oberhalb von 760 px
- Tastaturbedienbare Navigation, Skip-Link und Formularfelder

Die mobile Navigation ist in `mobile-nav.css` und `mobile-nav.js`
separat umgesetzt. Dadurch bleiben die ursprüngliche Seitenstruktur,
der Hero-Bereich und die weiteren Funktionen unabhängig von dieser Erweiterung.

### Projektübersicht

Die Website zeigt drei ausgewählte Projekte mit Beschreibungen,
Technologien und Illustrationen.

Die Illustrationen veranschaulichen die Projektideen und
sind keine Screenshots der Anwendungen.

### JavaScript-Projektsuche

- Suche nach Projektnamen, Beschreibungen und Technologien
- Kategorienfilter für Webanwendungen, Konzepte und Teamprojekte
- Kombination von Suchbegriff und Kategorie
- Dynamische Trefferanzeige
- Meldung bei fehlenden Suchergebnissen
- Zurücksetzen der Filter ohne Neuladen der Seite

### GitHub REST API

Die Website lädt öffentliche GitHub-Daten über die Fetch API.

Angezeigt werden:

- Profilname, Benutzername und Profilbild
- Anzahl öffentlicher Repositories
- Anzahl Follower
- Repository-Name und Beschreibung
- Hauptprogrammiersprache und Sterne

### Caching und Pagination

- API-Antworten werden bis zu zehn Minuten im `sessionStorage`
  des Browser-Tabs zwischengespeichert.
- GitHub-Repositories werden über paginierte API-Anfragen geladen.
- Die Anzeige unterstützt Vorwärts- und Rückwärtsnavigation.
- Ein Aktualisieren-Button ermöglicht das erneute Abrufen der Daten.
- Fehler und GitHub-Anfragelimits werden behandelt.

### Statistikvisualisierung

Ein dynamisches Balkendiagramm zeigt, wie viele öffentliche
Repositories den jeweiligen Hauptprogrammiersprachen zugeordnet sind.

Dabei wird pro Repository eine Hauptsprache gezählt.
Das Diagramm ist keine Messung der geschriebenen Codezeilen.

### Kontaktformular

Das Kontaktformular verfügt über:

- Eingaben für Name, E-Mail, Betreff und Nachricht
- Pflichtfeld- und Mindestlängenprüfung
- JavaScript-Validierung und verständliche Fehlermeldungen
- Asynchronen POST-Versand an Formspree
- Rückmeldungen bei erfolgreicher oder fehlgeschlagener Übermittlung
- Schutz vor mehrfachen Klicks während des Versands

Der echte Versand wurde zusätzlich manuell überprüft: Eine Testnachricht
wurde erfolgreich im Outlook-Postfach empfangen. Die weitere Verfügbarkeit
hängt vom externen Formularanbieter ab.

## 4. Vorgestellte Projekte

### WerkSpot

WerkSpot ist eine entwickelte Webanwendung für die
Parkplatzsuche und Navigation in Bern.

Funktionen umfassen unter anderem Adresssuche,
Umkreissuche und Navigation.

Die Anwendung nutzt eingebundene Parkplatzdaten
aus dem Geoportal Bern.

**Web-App:** https://werk-spot-five.vercel.app/

**Quellcode:** https://github.com/prithish10/WerkSpot

### StudyShift

StudyShift ist ein Konzept für einen intelligenten
Studien- und Alltagsplaner.

Generative KI soll dabei helfen, Lernzeiten und Aufgaben
bei kurzfristigen Änderungen neu zu organisieren.

Die Konzeptarbeit umfasst unter anderem Personas,
Customer Journey und Value Proposition Canvas.

### BFH Lost & Found

BFH Lost & Found ist ein Gruppenprojekt zur Konzeption
einer digitalen Lösung für verlorene und gefundene
Gegenstände an einer Hochschule.

Im Mittelpunkt standen Anforderungsanalyse,
Prozessmodellierung, UML-Diagramme und Zusammenarbeit.

## 5. Projektstruktur

```text
prithish10.github.io/
├── .github/
│   └── workflows/
│       └── portfolio-tests.yml      # Automatisierte Qualitätstests
├── tests/
│   ├── portfolio.spec.cjs           # Fünf Funktionstests
│   └── mobile-navigation.spec.cjs   # Zwei Navigationstests
├── index.html
├── style.css
├── script.js
├── mobile-nav.css
├── mobile-nav.js
├── werkspot.svg
├── studyshift.svg
├── lost-found.svg
├── playwright.config.cjs
├── package.json
└── README.md
```

**Hinweis:** Die Übersicht konzentriert sich auf die für Website und Tests
wesentlichen Dateien. Im Repository können zusätzlich Hilfs- und Workflow-Dateien liegen.

- **index.html:** Struktur, Navigation, Projekte, Skills, GitHub-Bereich und Kontaktformular.
- **style.css:** Designsystem, Layout, Responsivität und visuelle Zustände.
- **script.js:** Projektsuche, GitHub-API-Integration, Caching, Pagination,
  Visualisierung und Formularvalidierung.
- **mobile-nav.css / mobile-nav.js:** Responsives Hamburger-Menü und dessen Bedienung.
- **SVG-Dateien:** Illustrationen für die drei Projektkarten.
- **tests/:** Reproduzierbare Browser- und Funktionstests mit Playwright.
- **playwright.config.cjs:** Testkonfiguration und lokaler Webserver.
- **.github/workflows/portfolio-tests.yml:** Automatischer Testlauf über GitHub Actions.
- **README.md:** Dokumentation der Website und ihrer Umsetzung.

## 6. Lokal ausführen

Das Projekt benötigt zum Anzeigen der Website keinen Build-Prozess.

Repository klonen:

```bash
git clone https://github.com/prithish10/prithish10.github.io.git
```

In das Projektverzeichnis wechseln:

```bash
cd prithish10.github.io
```

Optional einen lokalen Webserver starten, beispielsweise mit Python:

```bash
python -m http.server 8000
```

Danach im Browser öffnen:

http://localhost:8000/

Für die GitHub-Daten und den Kontaktversand
ist eine Internetverbindung erforderlich.

### Automatisierte Tests lokal ausführen

Node.js muss für die Tests installiert sein. Im Projektverzeichnis:

```bash
npm install
npx playwright install chromium
npm test
```

Playwright startet gemäss `playwright.config.cjs` für die Testausführung
einen lokalen Python-Webserver auf Port 4173. Dafür muss auch Python 3
verfügbar sein.

## 7. Veröffentlichung

Die Website wird über GitHub Pages bereitgestellt.

Das Repository verwendet den Branch `main`.
Änderungen werden mit Git-Commits dokumentiert.

Nach der Veröffentlichung ist die aktuelle Version unter
https://prithish10.github.io/ erreichbar.

Der Deployment- und Teststatus kann unter
[GitHub Actions](https://github.com/prithish10/prithish10.github.io/actions)
überprüft werden.

## 8. Sicherheit und Datenschutz

Bei der Umsetzung werden grundlegende Sicherheitsaspekte
berücksichtigt:

- Öffentliche GitHub-Daten ohne privaten API-Token
- HTTPS für externe API- und Formularanfragen
- DOM-Ausgabe externer Texte mit `textContent`
- Validierung von Formularfeldern
- Behandlung von Netzwerk- und API-Fehlern
- Sichere externe Links mit `rel="noopener noreferrer"`
- Keine Passwörter oder privaten API-Schlüssel im Repository

Das Kontaktformular übermittelt eingegebene Daten
an Formspree. Die Verarbeitung erfolgt über diesen
externen Dienst.

Die GitHub-API unterliegt Anfragelimits.
Daher kommen Caching und Fehlerbehandlung zum Einsatz.

## 9. Qualitätssicherung

### Automatisierte Tests mit Playwright

Die Website wird mit Playwright im Chromium-Browser getestet.
GitHub Actions führt die Tests bei Änderungen am Branch `main`
sowie auf manuellen Aufruf aus.

Die sieben automatisierten Tests decken folgende Bereiche ab:

| Nr. | Testfall | Prüfung |
|---:|---|---|
| 1 | Responsivität | Kein horizontaler Überlauf bei 320, 375, 390, 768, 1024 und 1440 px |
| 2 | Projektsuche | Suchfunktion, Kategorienfilter und Zurücksetzen |
| 3 | GitHub-Daten | API-Verarbeitung, Sprachdiagramm, Pagination und Cache |
| 4 | Kontaktformular | Pflichtfeldprüfung, simulierter Versand und Rückmeldung |
| 5 | Tastaturbedienung | Skip-Link ist per Tastatur erreichbar |
| 6 | Hamburger-Menü | Mobile Darstellung, Öffnen, Schliessen, Links und Escape |
| 7 | Desktop-Navigation | Ursprüngliche Navigation und Hero bleiben sichtbar |

**Bestätigtes Ergebnis am 16.12.2026: 7 von 7 Tests bestanden (3,4 Sekunden).**

GitHub-API- und Formspree-Antworten werden in den betreffenden Tests
simuliert (Mocking), damit die Tests reproduzierbar sind und keine
Nachrichten versenden oder GitHub-API-Limits verbrauchen.

Die automatisierten Tests ersetzen keine vollständige manuelle
Abnahme der veröffentlichten Website.

### Manuelle Funktionsprüfung

Zusätzlich wurden folgende Prüfungen durchgeführt beziehungsweise
im Abschlusscheck berücksichtigt:

- Öffentliche Erreichbarkeit über GitHub Pages
- Darstellung auf Smartphone, Tablet und Desktop
- Bedienung der mobilen Navigation und Projektfilter
- Dynamische GitHub-Daten, Caching, Pagination und Sprachdiagramm
- Tatsächlicher Versand einer Testnachricht über Formspree:
  **erfolgreicher Empfang im Outlook-Postfach bestätigt**
- Tastaturbedienung und sichtbare Fokuszustände
- Kontrolle von Browser-Konsole, Projektlinks und SEO-Metadaten

## 10. Studium und Autor

**Prithish Chandramoorthy**

Studiengang: Digital Business & AI

Hochschule: Berner Fachhochschule (BFH)

Modul: Web Engineering

Projektart: Einzelarbeit

Jahr: 2026

GitHub: https://github.com/prithish10
