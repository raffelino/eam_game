# Konzept: Kartograf – EAM spielend lernen

> Status: entschieden (der Nutzer hat alle Konzeptentscheidungen delegiert; Annahmen sind unten begründet).

## 1. Zielgruppe

Berater:innen einer IT-Unternehmensberatung (Wirtschaftsinformatik, Softwareentwicklung, Business Analyse, BPM).

- Fundiertes IT-Wissen (Java/Spring, Cloud, BPMN, Projektarbeit), aber **wenig systematisches EAM-Wissen**.
- Arbeiten oft bei **Versicherungen, Banken und im Handel** und treffen dort auf EA-Teams, Capability Maps, Portfolio-Bewertungen und ArchiMate-Diagramme.
- Lernen nebenbei: im Zug, zwischen zwei Meetings. Daher **mobile first** und kurze Einheiten.

Annahme: Es geht nicht um einen Zertifizierungsdrill, sondern darum, im Projekt **mitreden und mitarbeiten zu können**. Prüfungsnahe Begriffe (TOGAF, ArchiMate) gehören trotzdem dazu.

## 2. Lernziele

Nach dem Durchspielen kann man …

1. die zentralen EAM-Begriffe korrekt verwenden und voneinander abgrenzen (Capability vs. Prozess, Application vs. Application Component, Business Object vs. Data Object).
2. die vier Architekturebenen (Business, Daten, Applikation, Technologie) unterscheiden und Artefakte richtig zuordnen.
3. eine einfache Capability Map lesen und Capabilities sinnvoll gruppieren.
4. Anwendungen nach dem TIME-Modell einordnen und die Einordnung begründen.
5. die Phasen des TOGAF ADM in Reihenfolge nennen und ihren Zweck erklären.
6. die ArchiMate-Layer und die wichtigsten Elemente und Beziehungen erkennen.
7. kleine Praxisfälle aus einem Versicherungskontext lösen (Redundanzen finden, Ablösung planen, Stakeholder adressieren).

## 3. Spielmechanik

**Hybrid aus Lernpfad und Praxisfall.**

- Ein **Lernpfad** besteht aus **Modulen**, jedes Modul aus mehreren **Lektionen** und genau einem **Fall**.
- Eine **Lektion** hat 5–8 **Aufgaben**, dauert 3–5 Minuten und gibt nach jeder Antwort sofort Feedback mit Erklärung.
- Ein **Fall** spielt bei der fiktiven *Westlicht Versicherung AG*. Ein Kurzbriefing stellt eine Situation vor, danach folgen 5–7 Aufgaben, die nur mit dem Modulwissen lösbar sind.
- Falsch beantwortete Aufgaben kommen am Ende der Lektion **noch einmal** (einmalige Wiederholung, keine Strafe).
- **Freischaltung**: Lektionen eines Moduls sind sequenziell. Der Fall wird frei, wenn alle Lektionen des Moduls bestanden sind. Module selbst sind **alle frei wählbar**, denn Berater:innen kommen mit unterschiedlichem Vorwissen.

### Fortschritt und Belohnung

- **XP**: 10 pro richtig beim ersten Versuch, 5 pro richtig in der Wiederholung.
- **Sterne** pro Lektion oder Fall (Anteil beim ersten Versuch richtig): ≥ 50 % → 1 Stern (bestanden), ≥ 75 % → 2, 100 % → 3. Der beste Wert bleibt erhalten.
- **Tagesserie (Streak)**: aufeinanderfolgende Kalendertage mit mindestens einer abgeschlossenen Einheit (Lektion oder Fall, auch ohne Stern; Üben zählt).
- **Ränge** nach Gesamt-XP: Praktikant:in → Junior Architect → Architect → Senior Architect → Chief Architect.
- Kein Leaderboard, kein Login. Fortschritt lebt lokal im Browser (siehe ADR 0001). Über einen kopierbaren Spielstand-Code lässt er sich auf ein anderes Gerät übertragen.

## 4. Inhalte

| # | Modul | Schwerpunkte |
|---|-------|--------------|
| 1 | EAM-Grundlagen | Zweck von EAM, Stakeholder, Architekturebenen, Ist/Soll, Roadmap |
| 2 | Business Capabilities | Capability vs. Prozess, Capability Map, Ebenen, Heatmap |
| 3 | Application Landscape | Applikationsportfolio, Schnittstellen, Redundanz, Landkarte |
| 4 | Business Objects & Daten | Business Object, Datenhoheit, Master Data, CRUD-Matrix |
| 5 | Lebenszyklus & TIME | Lebenszyklusphasen, TIME (Tolerate, Invest, Migrate, Eliminate), Technologie-Radar |
| 6 | TOGAF & ADM | ADM-Phasen, Requirements Management, Architecture Repository, Building Blocks |
| 7 | ArchiMate | Layer, Aspekte (aktive Struktur, Verhalten, passive Struktur), Kernelemente und Beziehungen |
| 8 | Architektur-Governance | Prinzipien, Standards, Architecture Board, Reviews, Ausnahmen, ADRs, agile Governance |
| 9 | Roadmap & Transformation | Gap-Analyse, Übergangsarchitekturen, Abhängigkeiten, Migrationsmuster, Business Case, Priorisierung |
| 10 | Integration & Cloud | Integrationsmuster, APIs, Kopplung, Event-driven, Cloud-Servicemodelle, Lock-in, Regulatorik |

Sprache: Deutsch. Englische Fachbegriffe bleiben im Original, wenn sie in der Praxis so verwendet werden.

Dazu gibt es ein **Glossar** mit Suche: kuratierte Begriffe, jeweils mit Verweis auf das Modul.

## 5. Aufgabentypen

| Typ | Interaktion | Einsatz |
|-----|-------------|---------|
| **Einfachauswahl** | eine richtige Option antippen | Definitionen, Abgrenzungen |
| **Mehrfachauswahl** | alle zutreffenden Optionen markieren | „Welche davon sind Capabilities?“ |
| **Zuordnung** | Begriff ↔ Erklärung paarweise verbinden | Glossar-Drill |
| **Reihenfolge** | Elemente nach oben/unten verschieben | ADM-Phasen, Lebenszyklus |
| **Einsortieren** | Elemente in Kategorien einordnen | TIME-Quadranten, ArchiMate-Layer |

Alle Typen lassen sich **ohne Drag & Drop** bedienen (Tippen und Buttons). Das funktioniert auf Touch-Geräten und mit Tastatur oder Screenreader. Jede Aufgabe hat eine Erklärung, die nach der Antwort angezeigt wird.

## 6. Design-Leitlinien

- **Metapher Kartografie**: Architektur heißt, Landkarten des Unternehmens zu zeichnen. Ruhige Papier- und Blueprint-Optik, Module als Stationen auf einer Route.
- Mobile first (ab 320 px). Auf dem Desktop eine zentrierte Spalte, max. ca. 720 px.
- Barrierearm: Kontrast nach WCAG AA, sichtbarer Fokus, Touch-Ziele ≥ 44 px, Feedback nicht nur über Farbe (Icon und Text), `prefers-reduced-motion` und `prefers-color-scheme` werden respektiert.

## 7. Technik (Kurzfassung)

- Statische Single-Page-App, Vite + TypeScript + Preact. Kein Backend (ADR 0001).
- Inhalte liegen als typisierte TypeScript-Daten im Repo. Ein Test validiert sie (ADR 0002).
- Spiellogik (Antwortprüfung, Lektionsablauf, Fortschritt) als reine Funktionen, getestet mit Vitest.
- E2E-Tests mit Playwright (Mobil-Viewport Pixel 7 und Desktop Chrome).

## 8. Bewusst nicht in v1

Accounts und Geräte-Sync, Leaderboards, Spaced-Repetition über Tage hinweg, Mehrsprachigkeit, Freitext-Antworten, Redaktionsoberfläche für Inhalte. Wann das jeweils sinnvoll wird: siehe README.
