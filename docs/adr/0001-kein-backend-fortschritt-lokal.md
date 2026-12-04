# Kein Backend, Fortschritt nur im localStorage

Die App ist eine rein statische Seite. Der Fortschritt liegt versioniert im `localStorage` des Browsers. Ein Backend mit Login hätte Geräte-Sync und Auswertungen ermöglicht, bringt aber Betrieb, Datenschutzfragen (personenbezogene Lerndaten von Mitarbeitenden) und Kosten mit sich, und das für einen Nutzen, den v1 nicht braucht. Wer Sync braucht, bekommt zuerst einen Export/Import (umgesetzt als kopierbarer Spielstand-Code). Ein Backend kommt erst in Frage, wenn auch Auswertungen gewünscht sind.
