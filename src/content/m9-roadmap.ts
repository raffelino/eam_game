import type { Module } from '../types';

export const m9: Module = {
  id: 'm9',
  title: 'Roadmap & Transformation',
  summary:
    'Wie du aus Strategie und Zielarchitektur eine belastbare Roadmap ableitest – mit Zwischenzuständen, sauberer Reihenfolge, passendem Migrationsmuster und einem Business Case, der trägt.',
  lessons: [
    {
      id: 'm9-l1',
      kind: 'lesson',
      title: 'Vom Zielbild zur Roadmap',
      tasks: [
        {
          id: 'm9-l1-a1',
          type: 'order',
          prompt: 'Bring die Schritte von der Strategie zur Roadmap in die richtige Reihenfolge.',
          items: [
            { id: 'a', text: 'Strategieziel festlegen (z. B. Online-Abschluss in allen Sachsparten)' },
            { id: 'b', text: 'Betroffene Capabilities und ihren Zielzustand bestimmen' },
            { id: 'c', text: 'Zielarchitektur für Anwendungen und Daten entwerfen' },
            { id: 'd', text: 'Gaps zwischen Baseline und Target ableiten' },
            { id: 'e', text: 'Gaps zu Arbeitspaketen bündeln und auf der Roadmap terminieren' },
          ],
          explanation:
            'Die Capabilities sind das Bindeglied: Sie übersetzen ein Strategieziel in fachliche Anforderungen an die Architektur. Erst aus dem Vergleich von Ist und Ziel entstehen konkrete Arbeitspakete.',
        },
        {
          id: 'm9-l1-a2',
          type: 'single',
          prompt:
            'In der Gap-Analyse taucht eine Funktion in der Baseline auf, in der Target-Architektur aber nicht. Was klärst du zuerst?',
          options: [
            { id: 'a', text: 'Ob sie bewusst entfallen soll oder im Zielbild vergessen wurde' },
            { id: 'b', text: 'Wie schnell sich das zugehörige System abschalten lässt' },
            { id: 'c', text: 'Nichts – was im Target fehlt, wird nicht mehr gebraucht' },
            { id: 'd', text: 'Welches neue System die Funktion übernehmen soll' },
          ],
          correct: 'a',
          explanation:
            'Ein Element, das nur in der Baseline vorkommt, ist entweder gewollt weggefallen oder versehentlich ausgelassen. Wer das nicht prüft, schaltet womöglich eine Funktion ab, die das Geschäft noch braucht.',
        },
        {
          id: 'm9-l1-a3',
          type: 'single',
          prompt: 'Warum plant man Übergangsarchitekturen so, dass jede für sich betriebsfähig ist und Nutzen stiftet?',
          options: [
            { id: 'a', text: 'Weil TOGAF genau drei Übergangsarchitekturen vorschreibt' },
            { id: 'b', text: 'Damit die Transformation nach jeder Etappe pausieren kann, ohne Schaden anzurichten' },
            { id: 'c', text: 'Damit man auf die Soll-Architektur verzichten kann' },
            { id: 'd', text: 'Weil Zwischenzustände nach dem Go-live ohnehin verworfen werden' },
          ],
          correct: 'b',
          explanation:
            'Budgets, Prioritäten und Personal ändern sich während mehrjähriger Transformationen. Ein stabiler Zwischenzustand (Plateau) sichert den bis dahin erreichten Nutzen, auch wenn es später langsamer weitergeht.',
        },
        {
          id: 'm9-l1-a4',
          type: 'multi',
          prompt: 'Welche Abhängigkeiten zwingen dich zu einer bestimmten Reihenfolge auf der Roadmap?',
          options: [
            { id: 'a', text: 'Die Datenmigration braucht vorher bereinigte Stammdaten.' },
            { id: 'b', text: 'Das neue System braucht eine Schnittstelle, die erst gebaut wird.' },
            { id: 'c', text: 'Zwei Vorhaben brauchen dieselben, knappen Fachexpert:innen.' },
            { id: 'd', text: 'Beide Vorhaben werden im selben Geschäftsjahr budgetiert.' },
          ],
          correct: ['a', 'b', 'c'],
          explanation:
            'Neben fachlichen und technischen Abhängigkeiten zählen auch Ressourcenengpässe – sie verhindern, dass Vorhaben parallel laufen. Ein gemeinsames Budgetjahr allein legt keine Reihenfolge fest.',
        },
        {
          id: 'm9-l1-a5',
          type: 'match',
          prompt: 'Ordne die Begriffe der Roadmap-Planung ihrer Bedeutung zu.',
          pairs: [
            { id: 'p1', term: 'Baseline Architecture', definition: 'Beschreibung der heute bestehenden Architektur als Ausgangspunkt' },
            { id: 'p2', term: 'Target Architecture', definition: 'Angestrebter Zielzustand der Architektur, abgeleitet aus der Strategie' },
            { id: 'p3', term: 'Übergangsarchitektur', definition: 'Geplanter, stabiler Zwischenzustand zwischen Ist- und Zielarchitektur' },
            { id: 'p4', term: 'Arbeitspaket', definition: 'Bündel von Maßnahmen, das eine oder mehrere Lücken schließt' },
          ],
          explanation:
            'Baseline und Target beschreiben Anfang und Ende, Übergangsarchitekturen die Etappen dazwischen. Arbeitspakete sind das, was tatsächlich umgesetzt und finanziert wird.',
        },
        {
          id: 'm9-l1-a6',
          type: 'single',
          prompt: 'Ein Vorhaben auf dem kritischen Pfad der Roadmap verzögert sich um drei Monate. Was folgt daraus?',
          options: [
            { id: 'a', text: 'Nichts, andere Vorhaben gleichen das automatisch aus.' },
            { id: 'b', text: 'Das Zieldatum verschiebt sich, wenn du nicht gegensteuerst.' },
            { id: 'c', text: 'Nur dieses eine Vorhaben ist betroffen.' },
            { id: 'd', text: 'Das Vorhaben fliegt von der Roadmap.' },
          ],
          correct: 'b',
          explanation:
            'Der kritische Pfad ist die Kette abhängiger Vorhaben ohne Puffer. Jede Verzögerung darauf schiebt das Ende nach hinten – deshalb verdienen diese Vorhaben besondere Aufmerksamkeit.',
        },
      ],
    },
    {
      id: 'm9-l2',
      kind: 'lesson',
      title: 'Migrationsmuster',
      tasks: [
        {
          id: 'm9-l2-a1',
          type: 'match',
          prompt: 'Ordne die Migrationsmuster ihrer Beschreibung zu.',
          pairs: [
            { id: 'p1', term: 'Big Bang', definition: 'Komplette Umstellung auf das neue System zu einem Stichtag' },
            { id: 'p2', term: 'Strangler Fig', definition: 'Funktionen schrittweise ins Neusystem verlagern, bis das Altsystem abschaltbar ist' },
            { id: 'p3', term: 'Parallelbetrieb', definition: 'Alt- und Neusystem laufen gleichzeitig, Ergebnisse werden abgeglichen' },
            { id: 'p4', term: 'Pilot und Wellen', definition: 'Erst ein Teilbereich, danach weitere Bereiche in Etappen umstellen' },
          ],
          explanation:
            'Die Muster unterscheiden sich vor allem darin, wie viel Risiko auf einen Zeitpunkt fällt. Schrittweise Muster verteilen das Risiko, verlängern aber die Zeit, in der alt und neu nebeneinander laufen.',
        },
        {
          id: 'm9-l2-a2',
          type: 'single',
          prompt: 'Was ist beim Strangler-Fig-Muster das zentrale technische Hilfsmittel?',
          options: [
            { id: 'a', text: 'Ein Code-Generator, der den Altcode automatisch in eine neue Sprache übersetzt' },
            { id: 'b', text: 'Eine Fassade, die Aufrufe je Funktion an Alt- oder Neusystem weiterleitet' },
            { id: 'c', text: 'Ein Wochenend-Skript, das alle Daten auf einmal migriert' },
            { id: 'd', text: 'Ein Testsystem, das das Altsystem vollständig nachbildet' },
          ],
          correct: 'b',
          explanation:
            'Die Fassade (oft ein API-Gateway) entscheidet pro Funktion, wer antwortet. So wächst das Neusystem Stück für Stück – wie die Würgefeige um ihren Wirtsbaum –, bis das Altsystem nichts mehr zu tun hat.',
        },
        {
          id: 'm9-l2-a3',
          type: 'sort',
          prompt: 'Spricht die Situation eher für Big Bang oder für eine schrittweise Migration?',
          categories: [
            { id: 'bb', text: 'Eher Big Bang' },
            { id: 'step', text: 'Eher schrittweise' },
          ],
          items: [
            { id: 'i1', text: 'Daten sind so verflochten, dass sie sich kaum aufteilen lassen', category: 'bb' },
            { id: 'i2', text: 'Kleines System mit wenigen Schnittstellen', category: 'bb' },
            { id: 'i3', text: 'Kein Budget für längeren Doppelbetrieb', category: 'bb' },
            { id: 'i4', text: 'Großes, über Jahrzehnte gewachsenes Kernsystem', category: 'step' },
            { id: 'i5', text: 'Ein Ausfall wäre geschäftskritisch, Rückweg muss jederzeit möglich sein', category: 'step' },
            { id: 'i6', text: 'Die Organisation will früh lernen und erste Erfolge zeigen', category: 'step' },
          ],
          explanation:
            'Big Bang passt, wenn sich das System schlecht zerlegen lässt oder klein ist. Bei großen, kritischen Systemen senkt eine schrittweise Migration das Risiko – zum Preis längerer Laufzeit.',
        },
        {
          id: 'm9-l2-a4',
          type: 'single',
          prompt: 'Warum werden schrittweise Migrationen in Business Cases oft zu günstig gerechnet?',
          options: [
            { id: 'a', text: 'Weil die Lizenzen für das Neusystem meist billiger werden' },
            { id: 'b', text: 'Weil die Kosten des Doppelbetriebs von Alt- und Neusystem unterschätzt werden' },
            { id: 'c', text: 'Weil schrittweise Migrationen keine Tests brauchen' },
            { id: 'd', text: 'Weil das Altsystem während der Migration nichts mehr kostet' },
          ],
          correct: 'b',
          explanation:
            'Solange beide Systeme laufen, fallen doppelte Betriebs- und Lizenzkosten an – plus Brückenschnittstellen und Datensynchronisation. Je länger die Etappen dauern, desto teurer wird es.',
        },
        {
          id: 'm9-l2-a5',
          type: 'multi',
          prompt: 'Welche Maßnahmen senken das Risiko einer Big-Bang-Umstellung?',
          options: [
            { id: 'a', text: 'Mehrere Probemigrationen mit echten Datenbeständen' },
            { id: 'b', text: 'Ein Rückfallplan mit klaren Abbruchkriterien' },
            { id: 'c', text: 'Auf Generalproben verzichten, um Zeit zu sparen' },
            { id: 'd', text: 'Eine Hypercare-Phase mit verstärktem Support nach dem Go-live' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            'Beim Big Bang gibt es nur einen Versuch. Probemigrationen decken Datenprobleme vorher auf, der Rückfallplan begrenzt den Schaden, Hypercare fängt Anlaufprobleme schnell ab.',
        },
        {
          id: 'm9-l2-a6',
          type: 'single',
          prompt: 'Du wählst den Pilotbereich für die erste Migrationswelle. Was macht einen guten Pilot aus?',
          options: [
            { id: 'a', text: 'Der größte und kritischste Bereich – dann ist das Schwierigste zuerst erledigt' },
            { id: 'b', text: 'Ein Randbereich voller Sonderfälle, der sonst niemanden betrifft' },
            { id: 'c', text: 'Repräsentativ genug, um zu lernen, aber überschaubar im Risiko' },
            { id: 'd', text: 'Der Bereich, dessen Leitung am lautesten nach dem Neusystem ruft' },
          ],
          correct: 'c',
          explanation:
            'Der Pilot soll belastbare Erkenntnisse für die folgenden Wellen liefern. Ein zu kritischer Bereich gefährdet das Geschäft, ein untypischer liefert keine übertragbaren Lehren.',
        },
      ],
    },
    {
      id: 'm9-l3',
      kind: 'lesson',
      title: 'Priorisieren & begründen',
      tasks: [
        {
          id: 'm9-l3-a1',
          type: 'match',
          prompt: 'Ordne die Begriffe aus Business Case und Priorisierung ihrer Bedeutung zu.',
          pairs: [
            { id: 'p1', term: 'TCO', definition: 'Gesamtkosten über den Lebenszyklus: Einführung, Betrieb, Wartung, Abschaltung' },
            { id: 'p2', term: 'Business Case', definition: 'Begründung eines Vorhabens anhand von Kosten, Nutzen und Risiken' },
            { id: 'p3', term: 'Must-do', definition: 'Pflichtvorhaben, etwa wegen Regulatorik, unabhängig vom Nutzen' },
            { id: 'p4', term: 'Quick Win', definition: 'Vorhaben mit hohem Nutzen bei geringem Aufwand' },
          ],
          explanation:
            'TCO und Business Case liefern die Zahlen, Must-dos und Quick Wins sind typische Kategorien bei der Priorisierung. Must-dos werden zuerst eingeplant – sie konkurrieren nicht um den Nutzen.',
        },
        {
          id: 'm9-l3-a2',
          type: 'sort',
          prompt: 'Ordne die Vorhaben einer Kategorie der Priorisierung zu.',
          categories: [
            { id: 'must', text: 'Must-do' },
            { id: 'quick', text: 'Quick Win' },
            { id: 'big', text: 'Strategisches Großvorhaben' },
            { id: 'later', text: 'Zurückstellen' },
          ],
          items: [
            { id: 'i1', text: 'Neue gesetzliche Meldepflicht bis zum Stichtag umsetzen', category: 'must' },
            { id: 'i2', text: 'Feststellung der Aufsicht fristgerecht beheben', category: 'must' },
            { id: 'i3', text: 'Ein Pflichtfeld streichen, an dem viele Online-Anträge abbrechen', category: 'quick' },
            { id: 'i4', text: 'Kernsystem der Bestandsführung auf neue Plattform migrieren', category: 'big' },
            { id: 'i5', text: 'Intranet aufwendig neu gestalten, ohne Bezug zur Strategie', category: 'later' },
          ],
          explanation:
            'Pflichtvorhaben stehen nicht zur Wahl. Danach zählt das Verhältnis von strategischem Beitrag zu Aufwand: kleine Hebel sofort, große strategische Vorhaben gezielt planen, Aufwand ohne Strategiebezug zurückstellen.',
        },
        {
          id: 'm9-l3-a3',
          type: 'single',
          prompt:
            'Das neue System hat deutlich niedrigere Lizenzkosten als das alte. Warum reicht das noch nicht für eine Entscheidung?',
          options: [
            { id: 'a', text: 'Weil Lizenzkosten im Business Case keine Rolle spielen' },
            { id: 'b', text: 'Weil Migration, Doppelbetrieb, Schulung und Betrieb über die Jahre fehlen' },
            { id: 'c', text: 'Weil alte Systeme grundsätzlich günstiger sind' },
            { id: 'd', text: 'Weil nur der Nutzen zählt, nicht die Kosten' },
          ],
          correct: 'b',
          explanation:
            'Entscheidend ist die Gesamtbetrachtung (TCO) über mehrere Jahre. Einmalkosten für Migration und Doppelbetrieb können niedrigere Lizenzkosten lange aufzehren.',
        },
        {
          id: 'm9-l3-a4',
          type: 'multi',
          prompt: 'Was gehört in eine Roadmap-Darstellung für den Vorstand?',
          options: [
            { id: 'a', text: 'Meilensteine je Jahr mit Bezug zu den Strategiezielen' },
            { id: 'b', text: 'Detaillierte Sprintplanung der Projektteams' },
            { id: 'c', text: 'Kosten, Nutzen und die größten Risiken auf einen Blick' },
            { id: 'd', text: 'Vollständige Liste aller Schnittstellen mit Datenformaten' },
          ],
          correct: ['a', 'c'],
          explanation:
            'Der Vorstand entscheidet über Richtung, Budget und Risiken – er braucht Verdichtung. Projektteams brauchen dagegen Details wie Abhängigkeiten, Termine und Schnittstellen. Eine Roadmap, mehrere Sichten.',
        },
        {
          id: 'm9-l3-a5',
          type: 'order',
          prompt: 'Bring die Schritte im Lebenslauf eines Business Case in die richtige Reihenfolge.',
          items: [
            { id: 'a', text: 'Kosten, Nutzen und Risiken schätzen' },
            { id: 'b', text: 'Business Case dem Entscheidungsgremium vorlegen' },
            { id: 'c', text: 'Vorhaben freigeben und umsetzen' },
            { id: 'd', text: 'Nach dem Go-live den tatsächlichen Nutzen messen' },
            { id: 'e', text: 'Abweichungen auswerten und künftige Schätzungen verbessern' },
          ],
          explanation:
            'Ein Business Case ist kein Freigabeformular, das danach in der Schublade verschwindet. Erst die Nachkontrolle zeigt, ob der versprochene Nutzen eintritt – und macht künftige Schätzungen besser.',
        },
        {
          id: 'm9-l3-a6',
          type: 'single',
          prompt: 'Welche Kennzahl zeigt den Fortschritt einer Systemablösung am aussagekräftigsten?',
          options: [
            { id: 'a', text: 'Bereits verbrauchtes Budget' },
            { id: 'b', text: 'Anzahl abgehaltener Projektmeetings' },
            { id: 'c', text: 'Anteil der Funktionen und Daten, die schon produktiv im Neusystem laufen' },
            { id: 'd', text: 'Anzahl neu geschriebener Codezeilen' },
          ],
          correct: 'c',
          explanation:
            'Verbrauchtes Budget und Aktivität messen nur den Aufwand, nicht das Ergebnis. Aussagekräftig ist, was wirklich umgezogen ist – und letztlich, welche Altsysteme abgeschaltet und welche Kosten weggefallen sind.',
        },
      ],
    },
  ],
  case: {
    id: 'm9-fall',
    kind: 'case',
    title: 'Fahrplan zum Host-Ende',
    briefing:
      'Martin Kessler will den Host-Betrieb bis 2029 beenden. Betroffen sind KOPS, die Bestandsführung für Kfz und Sach, und PARTNER-H, die Golden Source für Partnerdaten. Dr. Jana Brinkmann bittet dich, eine Roadmap mit realistischer Reihenfolge und betriebsfähigen Zwischenzuständen zu entwerfen – inklusive Business Case für den Vorstand.',
    tasks: [
      {
        id: 'm9-fall-a1',
        type: 'single',
        prompt: 'Was sollte auf der Roadmap vor der Ablösung von KOPS stehen?',
        options: [
          { id: 'a', text: 'Die Partnerdaten in PartnerHub zusammenführen und es zur Golden Source machen' },
          { id: 'b', text: 'TARIFIX durch einen neuen Tarifrechner ersetzen' },
          { id: 'c', text: 'Das DWH auf eine neue Datenbank migrieren' },
          { id: 'd', text: 'Mein Westlicht neu entwickeln' },
        ],
        correct: 'a',
        explanation:
          'Eine neue Bestandsführung braucht eine verlässliche Partnerquelle. Sie an PARTNER-H anzubinden, das selbst vom Host muss, wäre doppelte Arbeit – die Partnerkonsolidierung liegt deshalb auf dem kritischen Pfad.',
      },
      {
        id: 'm9-fall-a2',
        type: 'order',
        prompt: 'Bring die Schritte zur Abschaltung von PARTNER-H in die richtige Reihenfolge.',
        items: [
          { id: 'b', text: 'PartnerHub als künftige Golden Source und Data Owner festlegen' },
          { id: 'a', text: 'Partnerdaten bereinigen, Dubletten auflösen und nach PartnerHub migrieren' },
          { id: 'c', text: 'Alle Anwendungen, die Partnerdaten aus PARTNER-H lesen, auf PartnerHub umstellen' },
          { id: 'd', text: 'PARTNER-H nur noch lesend betreiben und Daten revisionssicher archivieren' },
          { id: 'e', text: 'PARTNER-H abschalten und Verträge beenden' },
        ],
        explanation:
          'Erst entscheiden, wohin die Daten gehören, dann bereinigt dorthin migrieren, sonst erbt die neue Golden Source alle Altlasten. Abgeschaltet wird erst, wenn kein Konsument mehr auf PARTNER-H zugreift und die Daten archiviert sind.',
      },
      {
        id: 'm9-fall-a3',
        type: 'single',
        prompt: 'Welches Migrationsmuster empfiehlst du für die Ablösung von KOPS?',
        options: [
          { id: 'a', text: 'Big Bang: alle Sparten und Bestände an einem Wochenende umstellen' },
          { id: 'b', text: 'Pilot mit dem Hausrat-Neugeschäft, danach weitere Sparten und Bestände in Wellen' },
          { id: 'c', text: 'Erst alle Funktionen fertig bauen und dann Ende 2029 umstellen' },
          { id: 'd', text: 'KOPS weiterbetreiben und nur PARTNER-H abschalten' },
        ],
        correct: 'b',
        explanation:
          'KOPS ist groß, gewachsen und geschäftskritisch – ein klassischer Fall für eine schrittweise Migration. Der Pilot liefert früh Erkenntnisse, und jede Welle ist ein betriebsfähiger Zwischenzustand. Ein später Big Bang ließe keinen Puffer bis 2029.',
      },
      {
        id: 'm9-fall-a4',
        type: 'sort',
        prompt: 'Ordne die Punkte für den Business Case zur KOPS-Ablösung ein.',
        categories: [
          { id: 'kosten', text: 'Kosten' },
          { id: 'nutzen', text: 'Nutzen' },
          { id: 'risiko', text: 'Risiko' },
        ],
        items: [
          { id: 'i1', text: 'Lizenzen und Einführung der neuen Bestandsführung', category: 'kosten' },
          { id: 'i2', text: 'Doppelbetrieb von Host und Neusystem während der Wellen', category: 'kosten' },
          { id: 'i3', text: 'Wegfall der Host-Betriebskosten nach dem Ausstieg', category: 'nutzen' },
          { id: 'i4', text: 'Online-Abschluss in allen Sachsparten wird möglich', category: 'nutzen' },
          { id: 'i5', text: 'Fehler bei der Migration der Vertragsbestände', category: 'risiko' },
          { id: 'i6', text: 'COBOL-Wissen geht in Rente, bevor alle Regeln dokumentiert sind', category: 'risiko' },
        ],
        explanation:
          'Ein Business Case wägt alle drei Seiten ab. Gerade der Doppelbetrieb wird gern vergessen, und die Risiken brauchen eigene Gegenmaßnahmen auf der Roadmap.',
      },
      {
        id: 'm9-fall-a5',
        type: 'multi',
        prompt: 'Welche Maßnahmen gegen den Know-how-Verlust bei KOPS gehören früh auf die Roadmap?',
        options: [
          { id: 'a', text: 'COBOL-Expert:innen gezielt in Fachkonzept und Datenmigration einbinden' },
          { id: 'b', text: 'Die im KOPS-Code versteckten Geschäftsregeln dokumentieren' },
          { id: 'c', text: 'Den Ruhestand abwarten und dann extern Ersatz suchen' },
          { id: 'd', text: 'Wissensträger:innen mit flexiblen Modellen länger an Bord halten, z. B. in Teilzeit' },
        ],
        correct: ['a', 'b', 'd'],
        explanation:
          'In alten Systemen steckt Fachwissen, das oft nirgends sonst dokumentiert ist. COBOL-Fachleute sind am Markt knapp – das Wissen muss gesichert werden, solange die Menschen noch da sind.',
      },
      {
        id: 'm9-fall-a6',
        type: 'match',
        prompt: 'Im Steuerkreis zum Host-Ausstieg fallen diese Begriffe. Ordne sie zu.',
        pairs: [
          { id: 'p1', term: 'Plateau', definition: 'Stabiler, betriebsfähiger Zwischenzustand auf dem Weg zum Ziel' },
          { id: 'p2', term: 'Kritischer Pfad', definition: 'Kette abhängiger Vorhaben, deren Verzug das Enddatum verschiebt' },
          { id: 'p3', term: 'Rückfallplan', definition: 'Vorbereiteter Weg zurück zum Altsystem, falls die Umstellung scheitert' },
          { id: 'p4', term: 'Hypercare', definition: 'Phase direkt nach dem Go-live mit verstärktem Support und Monitoring' },
        ],
        explanation:
          'Plateau ist der ArchiMate-Begriff für einen Zwischenzustand. Kritischer Pfad, Rückfallplan und Hypercare helfen dir, Termine und Umstellungen beim Host-Ausstieg abzusichern.',
      },
    ],
  },
};
