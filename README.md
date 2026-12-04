# Kartograf – EAM spielend lernen

Mobile-first-Lernspiel für Enterprise Architecture Management. 10 Module (Grundlagen, Capabilities, Application Landscape, Business Objects & Daten, Lebenszyklus & TIME, TOGAF & ADM, ArchiMate, Architektur-Governance, Roadmap & Transformation, Integration & Cloud), je 3 Lektionen und ein Praxisfall bei der fiktiven Westlicht Versicherung AG, insgesamt 240 Aufgaben, dazu ein durchsuchbares Glossar. Live: https://raffelino.github.io/eam_game/

```bash
npm install
npm run dev        # Entwicklung: http://localhost:5173
npm test           # Unit-Tests (Spiellogik, Fortschritt, Inhaltsvalidierung)
npm run e2e        # Playwright, mobil (Pixel 7) + Desktop
npm run build      # statische Seite nach dist/ – auf jedem Webserver lauffähig
```

## Aufbau

| Datei | Inhalt |
|---|---|
| `src/types.ts` | Domänentypen: Modul, Einheit, Aufgabe (5 Aufgabentypen) |
| `src/engine.ts` | Antwortprüfung und Ablauf einer Einheit (Wiederholung, Sterne, XP) |
| `src/progress.ts` | Fortschritt: XP, Sterne, Serie, Freischaltung, Rang, localStorage |
| `src/content/` | Lerninhalte je Modul, `content.test.ts` validiert sie |
| `src/App.tsx`, `src/TaskView.tsx` | UI (Preact, Hash-Routing) |

Konzept: [docs/konzept.md](docs/konzept.md) · Szenario: [docs/westlicht.md](docs/westlicht.md) · Begriffe: [GLOSSARY.md](GLOSSARY.md) · Entscheidungen: [docs/adr/](docs/adr/)

## Inhalte ergänzen

Aufgabe in `src/content/mX-*.ts` hinzufügen, `npm test` ausführen. Der Inhaltstest meldet kaputte Lösungen, doppelte IDs und fehlende Erklärungen.

## Bewusst weggelassen (v1)

- **Automatischer Geräte-Sync / Login**: GitHub Pages ist rein statisch. Spielstände lassen sich per Code übertragen (Startseite → „Spielstand sichern oder übertragen“). Ein echter Sync braucht ein Backend (ADR 0001).
- **Spaced Repetition über Tage**: sinnvoll, sobald es deutlich mehr Inhalte gibt.
- **PWA/Offline**: Service Worker hinzufügen, wenn die App im Zug ohne Netz laufen soll.
