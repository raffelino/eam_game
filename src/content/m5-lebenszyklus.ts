import type { Module } from '../types';

export const m5: Module = {
  id: 'm5',
  title: 'Lebenszyklus & TIME',
  summary:
    'Wie Anwendungen und Technologien entstehen, altern und abgelöst werden – und wie du mit TIME und Technologie-Radar entscheidest, wohin investiert wird.',
  lessons: [
    {
      id: 'm5-l1',
      kind: 'lesson',
      title: 'Lebenszyklus',
      tasks: [
        {
          id: 'm5-l1-a1',
          type: 'order',
          prompt: 'Bring die Phasen im Lebenszyklus einer Anwendung in die richtige Reihenfolge.',
          items: [
            { id: 'a', text: 'Planung' },
            { id: 'b', text: 'Entwicklung / Einführung' },
            { id: 'c', text: 'Betrieb / Produktion' },
            { id: 'd', text: 'Auslauf (Phase-out)' },
            { id: 'e', text: 'Abschaltung (Retirement)' },
          ],
          explanation:
            'Jede Anwendung durchläuft diese Phasen. Im EAM pflegt man die Phase samt Datum je Anwendung – so siehst du auf der Roadmap, wann Nachfolger bereitstehen müssen.',
        },
        {
          id: 'm5-l1-a2',
          type: 'single',
          prompt: 'Ein Hersteller kündigt „End of Support“ für eine Software an. Was bedeutet das in der Regel?',
          options: [
            { id: 'a', text: 'Die Software startet ab dem Datum nicht mehr.' },
            { id: 'b', text: 'Es gibt keine Updates und Sicherheitspatches mehr.' },
            { id: 'c', text: 'Die Lizenz muss neu gekauft werden.' },
            { id: 'd', text: 'Die Software darf nicht mehr genutzt werden.' },
          ],
          correct: 'b',
          explanation:
            'Die Software läuft weiter, aber Fehler und Sicherheitslücken werden nicht mehr behoben – ein wachsendes Risiko. Achtung: „End of Life“, „End of Sale“ und „End of Support“ definiert jeder Hersteller etwas anders.',
        },
        {
          id: 'm5-l1-a3',
          type: 'multi',
          prompt: 'Welche Signale sprechen dafür, eine Anwendung in die Phase „Auslauf“ zu setzen?',
          options: [
            { id: 'a', text: 'Ein Nachfolgesystem ist bereits produktiv.' },
            { id: 'b', text: 'Der Hersteller-Support endet bald.' },
            { id: 'c', text: 'Die Nutzerzahlen steigen stark.' },
            { id: 'd', text: 'Es werden nur noch Fehler behoben, keine neuen Funktionen gebaut.' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            'Auslauf heißt: keine Investitionen mehr, nur noch Erhalt bis zur Abschaltung. Steigende Nutzung spricht eher für weitere Investitionen.',
        },
        {
          id: 'm5-l1-a4',
          type: 'match',
          prompt: 'Ordne jeder Lebenszyklusphase ihren typischen Inhalt zu.',
          pairs: [
            { id: 'p1', term: 'Planung', definition: 'Bedarf klären, Business Case, Lösung auswählen' },
            { id: 'p2', term: 'Betrieb', definition: 'Produktiv genutzt, gewartet und weiterentwickelt' },
            { id: 'p3', term: 'Auslauf', definition: 'Keine neuen Funktionen, Nachfolger wird aufgebaut' },
            { id: 'p4', term: 'Abschaltung', definition: 'Daten archiviert, System und Lizenzen beendet' },
          ],
          explanation:
            'Die Phase steuert, welche Investitionen noch sinnvoll sind: In der Planung wird entschieden, im Auslauf nur noch erhalten.',
        },
        {
          id: 'm5-l1-a5',
          type: 'single',
          prompt:
            'Eine Anwendung ist fachlich mitten im Betrieb. Ihre Datenbankversion erreicht aber End of Support. Was folgt daraus?',
          options: [
            { id: 'a', text: 'Nichts – maßgeblich ist nur der Lebenszyklus der Anwendung.' },
            { id: 'b', text: 'Die Anwendung muss sofort abgeschaltet werden.' },
            { id: 'c', text: 'Ein Technologierisiko: Upgrade oder Ablösung muss geplant werden.' },
            { id: 'd', text: 'Die Anwendung wechselt automatisch in den Auslauf.' },
          ],
          correct: 'c',
          explanation:
            'Anwendung und Technologie haben getrennte Lebenszyklen. Deshalb verknüpft man im EAM Anwendungen mit ihren Technologien – so fallen solche Risiken früh auf.',
        },
        {
          id: 'm5-l1-a6',
          type: 'sort',
          prompt: 'In welche Lebenszyklusphase gehört die Tätigkeit?',
          categories: [
            { id: 'plan', text: 'Planung' },
            { id: 'einf', text: 'Einführung' },
            { id: 'betr', text: 'Betrieb' },
            { id: 'absch', text: 'Abschaltung' },
          ],
          items: [
            { id: 'i1', text: 'Business Case erstellen', category: 'plan' },
            { id: 'i2', text: 'Daten migrieren und Lasttest fahren', category: 'einf' },
            { id: 'i3', text: 'Sicherheitspatches einspielen', category: 'betr' },
            { id: 'i4', text: 'Daten revisionssicher archivieren', category: 'absch' },
            { id: 'i5', text: 'Anforderungen sammeln', category: 'plan' },
            { id: 'i6', text: 'Wartungsverträge kündigen', category: 'absch' },
          ],
          explanation:
            'Gerade die Abschaltung wird oft unterschätzt: Aufbewahrungsfristen, Archivierung und Vertragskündigung brauchen Planung, sonst laufen Kosten weiter.',
        },
      ],
    },
    {
      id: 'm5-l2',
      kind: 'lesson',
      title: 'Das TIME-Modell',
      tasks: [
        {
          id: 'm5-l2-a1',
          type: 'single',
          prompt: 'Wofür stehen die Buchstaben im TIME-Modell?',
          options: [
            { id: 'a', text: 'Tolerate, Invest, Migrate, Eliminate' },
            { id: 'b', text: 'Transform, Integrate, Modernize, Exit' },
            { id: 'c', text: 'Test, Invest, Maintain, Evaluate' },
            { id: 'd', text: 'Tolerate, Integrate, Migrate, Extend' },
          ],
          correct: 'a',
          explanation:
            'Das TIME-Modell stammt von Gartner. Jeder Buchstabe steht für eine Handlungsempfehlung für eine Anwendung im Portfolio.',
        },
        {
          id: 'm5-l2-a2',
          type: 'single',
          prompt: 'Nach welchen zwei Achsen werden Anwendungen im TIME-Modell bewertet?',
          options: [
            { id: 'a', text: 'Betriebskosten und Anzahl Nutzer:innen' },
            { id: 'b', text: 'Fachlicher Wert und technische Qualität' },
            { id: 'c', text: 'Alter und Lizenzkosten' },
            { id: 'd', text: 'Risiko und Komplexität' },
          ],
          correct: 'b',
          explanation:
            'Fachlicher Wert (Business Value, Functional Fit) und technische Qualität (Technical Fit) spannen vier Quadranten auf. Kosten fließen oft ergänzend ein, sind aber keine TIME-Achse.',
        },
        {
          id: 'm5-l2-a3',
          type: 'sort',
          prompt: 'Ordne die Bewertung dem passenden TIME-Quadranten zu.',
          categories: [
            { id: 't', text: 'Tolerate' },
            { id: 'i', text: 'Invest' },
            { id: 'm', text: 'Migrate' },
            { id: 'e', text: 'Eliminate' },
          ],
          items: [
            { id: 'i1', text: 'Hoher fachlicher Wert, hohe technische Qualität', category: 'i' },
            { id: 'i2', text: 'Hoher fachlicher Wert, schwache technische Qualität', category: 'm' },
            { id: 'i3', text: 'Geringer fachlicher Wert, solide technische Qualität', category: 't' },
            { id: 'i4', text: 'Geringer fachlicher Wert, schwache technische Qualität', category: 'e' },
          ],
          explanation:
            'Merkhilfe: Wertvolle Fachlichkeit wird behalten – entweder ausgebaut (Invest) oder auf neue Technik gehoben (Migrate). Geringer Wert wird geduldet (Tolerate) oder entfernt (Eliminate).',
        },
        {
          id: 'm5-l2-a4',
          type: 'single',
          prompt: 'Eine Anwendung liegt im Quadranten „Migrate“. Was ist die Empfehlung?',
          options: [
            { id: 'a', text: 'Ersatzlos abschalten.' },
            { id: 'b', text: 'Unverändert weiterbetreiben.' },
            { id: 'c', text: 'Die Fachlichkeit auf eine moderne Plattform überführen.' },
            { id: 'd', text: 'Mehr Funktionen auf der bestehenden Technik bauen.' },
          ],
          correct: 'c',
          explanation:
            'Die fachliche Leistung wird gebraucht, die Technik trägt aber nicht mehr. Ziel ist, die Funktion zu erhalten und die Technik zu ersetzen – etwa durch Neuentwicklung oder Standardsoftware.',
        },
        {
          id: 'm5-l2-a5',
          type: 'match',
          prompt: 'Ordne jedem TIME-Quadranten die typische Maßnahme zu.',
          pairs: [
            { id: 'p1', term: 'Tolerate', definition: 'Weiterbetreiben, nur minimal investieren' },
            { id: 'p2', term: 'Invest', definition: 'Gezielt ausbauen und weiterentwickeln' },
            { id: 'p3', term: 'Migrate', definition: 'Funktion auf moderne Plattform überführen' },
            { id: 'p4', term: 'Eliminate', definition: 'Abschalten, Funktion entfällt oder wird anderswo abgedeckt' },
          ],
          explanation:
            'TIME liefert eine Richtung, keinen fertigen Plan. Aus der Einordnung leitest du konkrete Maßnahmen und Termine für die Roadmap ab.',
        },
        {
          id: 'm5-l2-a6',
          type: 'multi',
          prompt: 'Welche Kriterien gehören zur Achse „fachlicher Wert“?',
          options: [
            { id: 'a', text: 'Unterstützt geschäftskritische Capabilities' },
            { id: 'b', text: 'Beitrag zu den strategischen Zielen' },
            { id: 'c', text: 'Status des Hersteller-Supports' },
            { id: 'd', text: 'Wie gut fachliche Anforderungen abgedeckt sind' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            'Der Support-Status gehört zur technischen Qualität – wie auch Wartbarkeit, Stabilität und Sicherheit. Den fachlichen Wert bewertest du am besten gemeinsam mit dem Fachbereich.',
        },
      ],
    },
    {
      id: 'm5-l3',
      kind: 'lesson',
      title: 'Radar & Rationalisierung',
      tasks: [
        {
          id: 'm5-l3-a1',
          type: 'order',
          prompt: 'Sortiere die Ringe eines Technologie-Radars von „klar empfohlen“ bis „nicht mehr neu einsetzen“.',
          items: [
            { id: 'a', text: 'Adopt' },
            { id: 'b', text: 'Trial' },
            { id: 'c', text: 'Assess' },
            { id: 'd', text: 'Hold' },
          ],
          explanation:
            'Adopt ist Standard, Trial wird in echten Projekten erprobt, Assess wird erst untersucht. Hold heißt: für Neues nicht mehr verwenden.',
        },
        {
          id: 'm5-l3-a2',
          type: 'single',
          prompt: 'Eine Technologie steht im Radar auf „Hold“. Was bedeutet das?',
          options: [
            { id: 'a', text: 'Sie muss sofort überall abgeschaltet werden.' },
            { id: 'b', text: 'Keine neuen Vorhaben damit starten, Bestand läuft vorerst weiter.' },
            { id: 'c', text: 'Sie darf nur in Pilotprojekten genutzt werden.' },
            { id: 'd', text: 'Sie wird gerade evaluiert.' },
          ],
          correct: 'b',
          explanation:
            'Hold bremst die Ausbreitung einer Technologie. Für bestehende Anwendungen braucht es zusätzlich einen Ablöseplan – sonst wächst die technische Schuld.',
        },
        {
          id: 'm5-l3-a3',
          type: 'single',
          prompt: 'Was beschreibt „technische Schulden“ am besten?',
          options: [
            { id: 'a', text: 'Offene Rechnungen bei IT-Dienstleistern' },
            { id: 'b', text: 'Mehraufwand in der Zukunft durch Abkürzungen und veraltete Technik' },
            { id: 'c', text: 'Die Abschreibung von Hardware' },
            { id: 'd', text: 'Lizenzkosten, die noch nicht bezahlt sind' },
          ],
          correct: 'b',
          explanation:
            'Wie bei einem Kredit fallen „Zinsen“ an: Jede Änderung wird teurer und riskanter. Bewusst aufgenommene Schulden sind okay, wenn sie geplant zurückgezahlt werden.',
        },
        {
          id: 'm5-l3-a4',
          type: 'match',
          prompt: 'Ordne die Migrationsstrategie (aus den 6R/7R) ihrer Beschreibung zu.',
          pairs: [
            { id: 'p1', term: 'Rehost', definition: 'Unverändert auf neue Infrastruktur verschieben („Lift and Shift“)' },
            { id: 'p2', term: 'Replatform', definition: 'Kleine Anpassungen, z. B. Wechsel auf Managed-Datenbank' },
            { id: 'p3', term: 'Refactor', definition: 'Architektur grundlegend umbauen, z. B. Cloud-nativ' },
            { id: 'p4', term: 'Repurchase', definition: 'Durch Standardsoftware oder SaaS ersetzen' },
          ],
          explanation:
            'Die R-Strategien unterscheiden sich vor allem in Aufwand und Nutzen: Rehost ist schnell, verändert aber wenig; Refactor ist teuer, holt dafür am meisten aus der neuen Plattform.',
        },
        {
          id: 'm5-l3-a5',
          type: 'sort',
          prompt: 'Welche Migrationsstrategie passt zur Situation?',
          categories: [
            { id: 'retire', text: 'Retire' },
            { id: 'retain', text: 'Retain' },
            { id: 'rehost', text: 'Rehost' },
            { id: 'repurchase', text: 'Repurchase' },
          ],
          items: [
            { id: 'i1', text: 'Anwendung wird kaum noch genutzt, Funktion ist anderswo abgedeckt', category: 'retire' },
            { id: 'i2', text: 'Gerade modernisiert – eine Migration lohnt sich jetzt nicht', category: 'retain' },
            { id: 'i3', text: 'Rechenzentrumsvertrag endet bald, VMs werden 1:1 umgezogen', category: 'rehost' },
            { id: 'i4', text: 'Eigenentwickelte Reisekostenabrechnung wird durch SaaS ersetzt', category: 'repurchase' },
          ],
          explanation:
            'Retain und Retire sind vollwertige Optionen: Nicht jede Anwendung muss migriert werden. Die Wahl hängt von Zeitdruck, fachlichem Wert und Kosten ab.',
        },
        {
          id: 'm5-l3-a6',
          type: 'multi',
          prompt: 'Welche Ziele verfolgt eine Portfolio-Rationalisierung typischerweise?',
          options: [
            { id: 'a', text: 'Redundante Anwendungen abbauen' },
            { id: 'b', text: 'Lizenz- und Betriebskosten senken' },
            { id: 'c', text: 'Für jede Fachabteilung ein eigenes System schaffen' },
            { id: 'd', text: 'Komplexität und Schnittstellen reduzieren' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            'Rationalisierung heißt: weniger, aber passendere Anwendungen. TIME-Bewertung und Redundanzanalyse liefern dafür die Kandidaten.',
        },
      ],
    },
  ],
  case: {
    id: 'm5-fall',
    kind: 'case',
    title: 'Portfolio-Check bei Westlicht',
    briefing:
      'CIO Martin Kessler will die Kosten der IT-Landschaft um 15 % senken und den Host bis 2029 verlassen. Dr. Jana Brinkmann bittet dich, das Applikationsportfolio nach TIME zu bewerten. Deine Einordnung ist die Grundlage für die Roadmap.',
    tasks: [
      {
        id: 'm5-fall-a1',
        type: 'sort',
        prompt: 'Ordne die Westlicht-Anwendungen einem TIME-Quadranten zu.',
        categories: [
          { id: 'i', text: 'Invest' },
          { id: 'm', text: 'Migrate' },
          { id: 't', text: 'Tolerate' },
        ],
        items: [
          { id: 'kops', text: 'KOPS (Bestandsführung Kfz/Sach, COBOL auf Host)', category: 'm' },
          { id: 'schaden', text: 'Schadenportal (Java, Kubernetes)', category: 'i' },
          { id: 'mw', text: 'Mein Westlicht (Kundenportal, Cloud)', category: 'i' },
          { id: 'parth', text: 'PARTNER-H (Golden Source Partnerdaten, Host)', category: 'm' },
          { id: 'docout', text: 'DocOut (Dokumentendruck, austauschbare Standardsoftware)', category: 't' },
        ],
        explanation:
          'KOPS und PARTNER-H tragen Kernfachlichkeit auf veralteter Technik – klassisch Migrate. Schadenportal und Mein Westlicht sind modern und zahlen auf „Digital zuerst“ ein. DocOut läuft, differenziert aber nicht.',
      },
      {
        id: 'm5-fall-a2',
        type: 'single',
        prompt: 'TARIFIX ist ein fehleranfälliges Excel/VBA-Tool, das der Außendienst täglich zum Tarifieren nutzt. Welcher Quadrant passt?',
        options: [
          { id: 'a', text: 'Invest – das Tool wird viel genutzt.' },
          { id: 'b', text: 'Migrate – die Funktion ist wichtig, die Technik nicht tragfähig.' },
          { id: 'c', text: 'Tolerate – es funktioniert ja.' },
          { id: 'd', text: 'Eliminate – Schatten-IT wird immer abgeschaltet.' },
        ],
        correct: 'b',
        explanation:
          'Tarifieren im Außendienst hat hohen fachlichen Wert. Abschalten ohne Ersatz würde den Vertrieb lahmlegen – die Funktion gehört auf eine betreute Plattform.',
      },
      {
        id: 'm5-fall-a3',
        type: 'multi',
        prompt: 'Welche Risiken machen KOPS zum dringenden Kandidaten für die Roadmap?',
        options: [
          { id: 'a', text: 'Das COBOL-Know-how geht in Rente.' },
          { id: 'b', text: 'Der Host-Betrieb soll bis 2029 enden.' },
          { id: 'c', text: 'Der Hersteller-Support endet 2030.' },
          { id: 'd', text: 'Der Betrieb ist teuer und bremst das Kostenziel.' },
        ],
        correct: ['a', 'b', 'd'],
        explanation:
          'Der Support bis 2030 betrifft LIVIA, nicht KOPS – KOPS ist eine Eigenentwicklung. Bei KOPS drängen Personalrisiko, Kosten und das Host-Ende 2029.',
      },
      {
        id: 'm5-fall-a4',
        type: 'single',
        prompt: 'LIVIA läuft stabil, der Hersteller-Support endet aber 2030. Was empfiehlst du Jana?',
        options: [
          { id: 'a', text: 'Bis 2030 abwarten, dann entscheiden.' },
          { id: 'b', text: 'LIVIA sofort abschalten.' },
          { id: 'c', text: 'Jetzt Optionen klären: Supportverlängerung, Upgrade oder Nachfolger.' },
          { id: 'd', text: 'Nichts tun – stabile Systeme brauchen keine Planung.' },
        ],
        correct: 'c',
        explanation:
          'Die Ablösung einer Bestandsführung dauert Jahre. Wer erst beim End of Support reagiert, betreibt ein Kernsystem ohne Sicherheitspatches.',
      },
      {
        id: 'm5-fall-a5',
        type: 'single',
        prompt: 'Die Partnerdaten sollen vollständig in PartnerHub zusammengeführt werden. Welche 6R-Strategie gilt danach für PARTNER-H?',
        options: [
          { id: 'a', text: 'Retain' },
          { id: 'b', text: 'Rehost' },
          { id: 'c', text: 'Retire' },
          { id: 'd', text: 'Replatform' },
        ],
        correct: 'c',
        explanation:
          'Sind Daten und Funktionen umgezogen, wird PARTNER-H abgeschaltet. Das beseitigt die Redundanz, senkt Host-Kosten und zahlt auf beide Strategieziele ein.',
      },
      {
        id: 'm5-fall-a6',
        type: 'order',
        prompt: 'In welcher Reihenfolge gehst du bei der Portfolio-Bewertung vor?',
        items: [
          { id: 'a', text: 'Anwendungen und ihre Technologien erfassen' },
          { id: 'b', text: 'Fachlichen Wert und technische Qualität bewerten' },
          { id: 'c', text: 'In TIME-Quadranten einordnen' },
          { id: 'd', text: 'Maßnahmen und Termine in die Roadmap übernehmen' },
          { id: 'e', text: 'Umsetzung verfolgen und Bewertung regelmäßig erneuern' },
        ],
        explanation:
          'Ohne sauberes Inventar ist jede Bewertung Bauchgefühl. Und TIME ist eine Momentaufnahme – Strategie und Technik ändern sich, also bewertest du regelmäßig neu.',
      },
    ],
  },
};
