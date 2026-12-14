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
| Git und GitHub | Versionsverwaltung und Commit-History |
| GitHub Pages | Öffentliches Hosting und Deployment |

Die Website verwendet kein Frontend-Framework.

## 3. Umgesetzte Funktionen

### Responsive Design

- Eigenständiges Farbkonzept mit Waldgrün und Off-White
- Flexible Layouts mit CSS Grid und Flexbox
- Media Queries für verschiedene Bildschirmgrössen
- Angepasste Navigation und Projektkarten
- Tastaturbedienbare Navigation und Formularfelder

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

- API-Antworten werden bis zu zehn Minuten im sessionStorage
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

Die Zustellung der Nachrichten hängt von der korrekten
Einrichtung des externen Formularanbieters ab.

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
├── index.html
├── style.css
├── script.js
├── werkspot.svg
├── studyshift.svg
├── lost-found.svg
└── README.md
```

**index.html:** Struktur, Navigation, Projekte, Skills,
GitHub-Bereich und Kontaktformular.

**style.css:** Designsystem, Layout, Responsivität und
visuelle Zustände.

**script.js:** Projektsuche, GitHub-API-Integration,
Caching, Pagination, Visualisierung und Formularvalidierung.

**SVG-Dateien:** Illustrationen für die drei Projektkarten.

**README.md:** Dokumentation der Website und ihrer Umsetzung.

## 6. Lokal ausführen

Das Projekt benötigt keinen Build-Prozess.

Repository klonen:

```bash
git clone https://github.com/prithish10/prithish10.github.io.git
```

In das Projektverzeichnis wechseln:

```bash
cd prithish10.github.io
```

Optional einen lokalen Webserver starten,
beispielsweise mit Python:

```bash
python -m http.server 8000
```

Danach im Browser öffnen:

http://localhost:8000/

Für die GitHub-Daten und den Kontaktversand
ist eine Internetverbindung erforderlich.

## 7. Veröffentlichung

Die Website wird über GitHub Pages bereitgestellt.

Das Repository verwendet den Branch `main`.
Änderungen werden mit Git-Commits dokumentiert.

Nach der Veröffentlichung ist die aktuelle Version unter
https://prithish10.github.io/ erreichbar.

Der Deployment-Status kann unter
GitHub → Actions überprüft werden.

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

Für die abschliessende Prüfung werden insbesondere
folgende Punkte berücksichtigt:

- Erreichbarkeit über GitHub Pages
- Responsivität auf verschiedenen Bildschirmgrössen
- Funktion von Navigation und Projektfiltern
- GitHub-API, Caching und Pagination
- Darstellung des Sprachdiagramms
- Formularvalidierung und tatsächlicher Nachrichtenempfang
- Tastaturbedienung und sichtbare Fokuszustände
- JavaScript-Konsole und externe Links
- SEO-Metadaten und Core Web Vitals

### Automatisierte Tests mit Playwright

Zur Qualitätssicherung verwende ich Playwright und GitHub Actions.

Die automatisierten Tests überprüfen:

- Responsivität bei 320, 375, 390, 768, 1024 und 1440 px
- JavaScript-Projektsuche und Kategorienfilter
- GitHub REST API und dynamische Statistik
- Repository-Pagination und sessionStorage-Caching
- Kontaktformularvalidierung mit simuliertem Versand
- Tastaturbedienung und Skip-Link

Die GitHub-API- und Formspree-Antworten werden für die Tests
simuliert, damit die Ergebnisse reproduzierbar bleiben.

**Testergebnis vom 14.12.2026: 5 von 5 Tests bestanden.**

Zusätzlich wurde das Kontaktformular manuell mit einer
echten Testnachricht geprüft. Die Nachricht wurde
erfolgreich im Outlook-Postfach empfangen.

Die Tests werden über GitHub Actions automatisch
bei Änderungen am Branch `main` ausgeführt.

## 10. Studium und Autor

**Prithish Chandramoorthy**

Studiengang: Digital Business & AI

Hochschule: Berner Fachhochschule (BFH)

Modul: Web Engineering

Projektart: Einzelarbeit

Jahr: 2026

GitHub: https://github.com/prithish10
