# eam_game – Lernspiel für Enterprise Architecture Management

## Ziel
Ein Lernspiel, mit dem man EAM lernt:
- typische Begriffe lernen (z. B. Capability, Application Landscape, TOGAF/ADM, ArchiMate, Business Object, Lebenszyklus/TIME-Modell)
- Konzepte verstehen
- Beispielaufgaben lösen

Mobile first, muss aber auch im Desktop-Browser gut funktionieren.

## Vorgehen (in dieser Reihenfolge)
1. **Konzept** mit Opus erarbeiten: Zielgruppe, Lernziele, Spielmechanik, Inhalte und Fragetypen, Fortschritt. Ergebnis als `docs/konzept.md` ablegen und mit dem Nutzer abstimmen, bevor implementiert wird.
2. **Design** passend zum Thema entwerfen: mobile first, gut lesbar, barrierearm.
3. **Tests zuerst** schreiben (Unit/Integration).
4. **Implementieren**, bis die Tests grün sind.
5. **E2E-Tests** schreiben, mit mobilem und Desktop-Viewport (z. B. Playwright).

## Arbeitsweise
- Durchgehend die mattpocock-Skills verwenden: `grilling` und `domain-modeling` für das Konzept (GLOSSARY.md, ADRs), `codebase-design`, `tdd` für Tests und Implementierung, `code-review` und `pr` für Reviews und PRs.
- Für GitHub den vorhandenen `gh`-Zugang verwenden (Account `raffelino`). Repo `raffelino/eam_game` ist **öffentlich** (nötig für GitHub Pages auf dem Free-Plan). Deploy: https://raffelino.github.io/eam_game/ – automatisch bei jedem Push auf `main`.
- Commits und PRs auf Deutsch.
