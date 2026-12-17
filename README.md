
# Portfolio – Prithish Chandramoorthy

Persönliches Portfolio im Rahmen des Moduls Web Engineering
(EWEB) an der Berner Fachhochschule (BFH).

Studiengang: Digital Business & AI  
Semester: HS 2026  
Autor: Prithish Chandramoorthy

## Live-Website

https://prithish10.github.io/

## Projektbeschreibung

Dieses Portfolio dient als digitale Visitenkarte und
präsentiert meine Studienprojekte, technischen Kompetenzen
und Erfahrungen im Bereich Digital Business & AI.

Ziel des Projekts ist die Entwicklung einer modernen,
responsiven und interaktiven Website unter praktischer
Anwendung der im Modul Web Engineering behandelten
Technologien und Methoden.

Die Website wurde mit HTML, CSS und JavaScript entwickelt
und wird über GitHub Pages bereitgestellt.

## Funktionen

### Responsive Design

- Optimierte Darstellung auf Desktop, Tablet und Smartphone
- CSS Grid und Flexbox
- Responsive Media Queries
- Mobiles Hamburger-Menü
- Einheitliches Design und klare visuelle Hierarchie

### Projektgalerie

- Präsentation ausgewählter Studienprojekte
- Dynamische Projektsuche
- Kategorienbasierte Filterung
- Verlinkung zu weiterführenden Projektinformationen

### GitHub REST API

- Dynamisches Laden des GitHub-Profils
- Darstellung öffentlicher Repositories
- Verarbeitung und Kombination von API-Daten
- Pagination für Repository-Daten
- Caching zur Reduktion wiederholter API-Anfragen
- Dynamische Visualisierung von GitHub-Statistiken
- Fehlerbehandlung bei fehlgeschlagenen API-Anfragen

### Kontaktformular

- Integration von Formspree
- JavaScript-basierte Formularvalidierung
- Validierung von Pflichtfeldern und E-Mail-Adressen
- Rückmeldungen bei Formulareingaben

### Developer Terminal

Ein interaktives Terminal ermöglicht es Besuchern,
das Portfolio über textbasierte Befehle zu erkunden.

Beispiele:

| Befehl | Funktion |
|--------|----------|
| help | Verfügbare Befehle anzeigen |
| whoami | Persönliches Profil anzeigen |
| about | Informationen zur Person |
| projects | Studienprojekte anzeigen |
| skills | Technische Kompetenzen anzeigen |
| github | GitHub-Informationen anzeigen |
| repos | Repositories anzeigen |
| dark | Dark Mode aktivieren |
| light | Light Mode aktivieren |
| history | Befehlsverlauf anzeigen |

Das Terminal demonstriert insbesondere DOM-Manipulation,
Event Handling und dynamische JavaScript-Interaktionen.

### Dark und Light Mode

- Wechsel zwischen hellem und dunklem Design
- Zentrale CSS-Variablen für die Farbgestaltung
- Speicherung der Benutzereinstellung mit localStorage
- Steuerung über den Theme-Button und das Developer Terminal

## Technologien

| Technologie | Einsatzbereich |
|-------------|----------------|
| HTML5 | Semantische Seitenstruktur |
| CSS3 | Gestaltung und Layout |
| CSS Grid | Responsive Inhaltsbereiche |
| Flexbox | Flexible Komponenten |
| JavaScript | Interaktion und dynamische Inhalte |
| Fetch API | Asynchrone API-Anfragen |
| GitHub REST API | Externe Datenintegration |
| JSON | Datenverarbeitung |
| Web Storage API | Caching und Benutzereinstellungen |
| Formspree | Kontaktformular |
| Playwright | Automatisierte End-to-End-Tests |
| GitHub Actions | Continuous Integration |
| GitHub Pages | Hosting und Deployment |
| Lighthouse | Qualitäts- und Performanceanalyse |

## Technische Architektur

Die Website basiert auf einer clientseitigen Architektur.

Der Browser lädt die statischen HTML-, CSS- und
JavaScript-Dateien über GitHub Pages.

Dynamische GitHub-Daten werden über die GitHub REST API
abgerufen, verarbeitet und im Browser dargestellt.

Caching und Pagination unterstützen eine effiziente
Datenverarbeitung. Benutzereinstellungen werden lokal
im Browser gespeichert.

Das Kontaktformular nutzt Formspree als externen Dienst.

Für die Website ist kein eigener Backend-Server notwendig.

## Projektstruktur

    index.html
    style.css
    script.js
    mobile-nav.css
    mobile-nav.js
    developer-terminal.css
    developer-terminal.js
    theme.css
    theme.js
    favicon.svg
    README.md

Weitere Projektdateien enthalten die verwendeten
Bildressourcen, Testkonfigurationen und CI-Workflows.

Die Trennung der einzelnen Funktionsbereiche unterstützt
die Modularität und Wartbarkeit des Quellcodes.

## Qualitätssicherung

Die Website wurde auf unterschiedlichen Bildschirmgrössen
sowie hinsichtlich ihrer zentralen Funktionen getestet.

### Responsive Tests

| Auflösung | Ergebnis |
|-----------|----------|
| 1920 x 1080 | Bestanden |
| 1366 x 768 | Bestanden |
| 1024 x 768 | Bestanden |
| 768 x 1024 | Bestanden |
| 390 x 844 | Bestanden |
| 320 x 568 | Bestanden |

### Funktionstests

- Navigation und mobiles Menü
- Projektsuche und Kategorienfilter
- GitHub API und Pagination
- Kontaktformular und Formularvalidierung
- Developer Terminal und Befehlsverarbeitung
- Dark und Light Mode
- Speicherung des Farbschemas

Insgesamt wurden 22 manuelle Funktionstests erfolgreich
durchgeführt.

### Automatisierte Tests

Die automatisierten End-to-End-Tests wurden mit Playwright
umgesetzt und in GitHub Actions integriert.

Ergebnis des abschliessenden Testlaufs:

- 5 von 5 Tests bestanden
- GitHub Actions Workflow erfolgreich

## Performance und Accessibility

Die Website wurde am 17. Dezember 2026 mit Google
PageSpeed Insights überprüft.

| Kategorie | Mobile | Desktop |
|-----------|--------|---------|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Die Ergebnisse entsprechen einer Momentaufnahme der
getesteten Website-Version.

## Sicherheit

- Bereitstellung über HTTPS
- Keine geheimen API-Schlüssel im Frontend
- JavaScript-basierte Formularvalidierung
- Sichere Einbindung externer Links
- Überprüfung auf Mixed Content
- Fehlerbehandlung bei API-Anfragen

Bei der abschliessenden technischen Kontrolle wurden
keine JavaScript-Fehler festgestellt.

## Bekannte Einschränkungen

- Die GitHub-Integration benötigt eine Internetverbindung.
- Die GitHub REST API unterliegt Anfragebeschränkungen.
- Das Kontaktformular ist von Formspree abhängig.
- Die Website verwendet kein eigenes Backend und keine
  eigene Datenbank.

## Lokale Ausführung

1. Repository klonen oder herunterladen.
2. Projektordner in einem Code-Editor öffnen.
3. index.html über einen lokalen Webserver bereitstellen,
   beispielsweise mit Live Server.

Für externe API-Anfragen und das Kontaktformular ist eine
Internetverbindung erforderlich.

## Entwicklungsprozess

Das Projekt wurde schrittweise in einzelnen Arbeitspaketen
entwickelt.

Die regelmässigen Git-Commits dokumentieren die Entwicklung
von der grundlegenden Seitenstruktur über die dynamischen
Funktionen bis zur abschliessenden Qualitätssicherung.

## Fazit

Das Portfolio verbindet grundlegende Webtechnologien
mit dynamischer API-Integration, effizienter
Datenverarbeitung, responsivem Design und automatisierten
Tests.

Besonderer Wert wurde auf Benutzerfreundlichkeit,
Modularität, Performance und Wartbarkeit gelegt.

## Autor

Prithish Chandramoorthy  
Digital Business & AI  
Berner Fachhochschule (BFH)  
Web Engineering – HS 2026
