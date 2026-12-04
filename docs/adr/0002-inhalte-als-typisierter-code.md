# Lerninhalte als typisierte TypeScript-Daten im Repo

Module, Lektionen, Fälle und Aufgaben sind TypeScript-Objekte unter `src/content/`. Es gibt kein CMS und keine JSON-Dateien. Der Compiler prüft die Struktur jeder Aufgabe, und ein Unit-Test prüft die Semantik (eindeutige IDs, Lösung verweist auf existierende Optionen, jede Aufgabe hat eine Erklärung). Fachliche Änderungen laufen dadurch über Pull Requests mit Review. Ein CMS lohnt sich erst, wenn Nicht-Entwickler:innen regelmäßig Inhalte pflegen.
