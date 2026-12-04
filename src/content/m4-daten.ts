import type { Module } from '../types';

export const m4: Module = {
  id: 'm4',
  title: 'Business Objects & Daten',
  summary:
    'Du lernst, wie fachliche Informationsobjekte, Datenhoheit und Datenqualität zusammenhängen und wie eine CRUD-Matrix Klarheit schafft.',
  lessons: [
    {
      id: 'm4-l1',
      kind: 'lesson',
      title: 'Business Objects',
      tasks: [
        {
          id: 'm4-l1-a1',
          type: 'single',
          prompt: 'Was ist ein Business Object?',
          options: [
            { id: 'a', text: 'Ein fachliches Informationsobjekt, über das das Geschäft spricht, z. B. „Vertrag“' },
            { id: 'b', text: 'Eine Tabelle in der Datenbank einer Anwendung' },
            { id: 'c', text: 'Eine Klasse im Java-Code einer Anwendung' },
            { id: 'd', text: 'Ein Geschäftsprozess wie „Schaden regulieren“' },
          ],
          correct: 'a',
          explanation:
            'Business Objects sind unabhängig von Technik: Den „Schaden“ gibt es auch, wenn er auf Papier bearbeitet wird. Tabellen und Klassen sind spätere technische Umsetzungen davon.',
        },
        {
          id: 'm4-l1-a2',
          type: 'match',
          prompt: 'Ordne die Begriffe ihrer Bedeutung zu.',
          pairs: [
            { id: 'p1', term: 'Business Object', definition: 'Fachliches Konzept, z. B. „Police“' },
            { id: 'p2', term: 'Data Object', definition: 'Daten, wie eine Anwendung sie verarbeitet' },
            { id: 'p3', term: 'Datenbanktabelle', definition: 'Physische Speicherung in einem konkreten DBMS' },
            { id: 'p4', term: 'Attribut', definition: 'Einzelne Eigenschaft, z. B. Geburtsdatum' },
          ],
          explanation:
            'Ein Business Object wird meist durch ein oder mehrere Data Objects realisiert, die wiederum in Tabellen landen. In ArchiMate liegt das Business Object auf der Business-Ebene, das Data Object auf der Applikationsebene.',
        },
        {
          id: 'm4-l1-a3',
          type: 'multi',
          prompt: 'Welche davon sind Business Objects einer Versicherung?',
          options: [
            { id: 'a', text: 'Partner' },
            { id: 'b', text: 'Schaden' },
            { id: 'c', text: 'Tabelle T_SCHADEN_POS' },
            { id: 'd', text: 'Police' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            'Partner, Schaden und Police versteht jede:r im Fachbereich. T_SCHADEN_POS ist eine technische Tabelle, also physische Datenebene, und gehört nicht ins fachliche Modell.',
        },
        {
          id: 'm4-l1-a4',
          type: 'order',
          prompt: 'Ordne vom fachlichsten zum technischsten Schritt der Datenmodellierung.',
          items: [
            { id: 'a', text: 'Fachbegriffe (Business Objects) sammeln' },
            { id: 'b', text: 'Konzeptionelles Datenmodell' },
            { id: 'c', text: 'Logisches Datenmodell' },
            { id: 'd', text: 'Physisches Datenmodell' },
          ],
          explanation:
            'Das konzeptionelle Modell zeigt Objekte und Beziehungen für das Fachgespräch, das logische ergänzt Attribute und Schlüssel unabhängig von der Datenbank, das physische legt die konkrete Umsetzung fest.',
        },
        {
          id: 'm4-l1-a5',
          type: 'single',
          prompt: 'Was kommt erst im physischen Datenmodell hinzu?',
          options: [
            { id: 'a', text: 'Indizes und DBMS-spezifische Datentypen' },
            { id: 'b', text: 'Entitäten und ihre Beziehungen' },
            { id: 'c', text: 'Fachbegriffe ohne Attribute' },
            { id: 'd', text: 'Primär- und Fremdschlüssel' },
          ],
          correct: 'a',
          explanation:
            'Schlüssel und Beziehungen gehören schon ins logische Modell. Indizes, Partitionierung und Typen wie VARCHAR2 hängen dagegen von der konkreten Datenbank ab und sind deshalb physisch.',
        },
        {
          id: 'm4-l1-a6',
          type: 'sort',
          prompt: 'Auf welcher Ebene liegt das Element?',
          categories: [
            { id: 'bo', text: 'Business Object' },
            { id: 'do', text: 'Data Object' },
            { id: 'phys', text: 'Physische Speicherung' },
          ],
          items: [
            { id: 'i1', text: 'Schaden', category: 'bo' },
            { id: 'i2', text: 'Kfz-Police', category: 'bo' },
            { id: 'i3', text: 'Schadenfall-Datensatz im Schadenportal', category: 'do' },
            { id: 'i4', text: 'Partner-Datensatz in der Partner-API', category: 'do' },
            { id: 'i5', text: 'Oracle-Tabelle im Data Warehouse', category: 'phys' },
            { id: 'i6', text: 'CSV-Exportdatei auf einem Fileserver', category: 'phys' },
          ],
          explanation:
            'Dasselbe fachliche Objekt erscheint auf jeder Ebene anders. EAM arbeitet vor allem mit Business und Data Objects; die physische Ebene interessiert dich, wenn es um Migration oder Speicherorte geht.',
        },
      ],
    },
    {
      id: 'm4-l2',
      kind: 'lesson',
      title: 'Stammdaten & Datenhoheit',
      tasks: [
        {
          id: 'm4-l2-a1',
          type: 'sort',
          prompt: 'Ordne die Daten der passenden Datenart zu.',
          categories: [
            { id: 'master', text: 'Stammdaten (Master Data)' },
            { id: 'trans', text: 'Bewegungsdaten' },
            { id: 'ref', text: 'Referenzdaten' },
          ],
          items: [
            { id: 'i1', text: 'Kundin mit Name und Adresse', category: 'master' },
            { id: 'i2', text: 'Vermittler:in mit Vermittlernummer', category: 'master' },
            { id: 'i3', text: 'Beitragsbuchung vom 1. März', category: 'trans' },
            { id: 'i4', text: 'Auszahlung zu einem Schaden', category: 'trans' },
            { id: 'i5', text: 'Liste der ISO-Ländercodes', category: 'ref' },
            { id: 'i6', text: 'Katalog der Schadenursachen', category: 'ref' },
          ],
          explanation:
            'Stammdaten sind langlebig und werden von vielen Prozessen genutzt. Bewegungsdaten entstehen bei Geschäftsvorfällen. Referenzdaten sind Wertelisten, die Daten einheitlich klassifizieren, oft extern vorgegeben.',
        },
        {
          id: 'm4-l2-a2',
          type: 'single',
          prompt: 'Was ist eine Golden Source?',
          options: [
            { id: 'a', text: 'Die verbindliche Quelle, deren Datenstand für ein Business Object als richtig gilt' },
            { id: 'b', text: 'Die Anwendung mit den meisten Nutzenden' },
            { id: 'c', text: 'Das Backup der wichtigsten Datenbank' },
            { id: 'd', text: 'Das Data Warehouse, weil es alle Daten zusammenführt' },
          ],
          correct: 'a',
          explanation:
            'Bei Widersprüchen gewinnt die Golden Source, andere Systeme beziehen von dort. Ein Data Warehouse ist meist gerade keine Golden Source, sondern eine abgeleitete Kopie für Auswertungen.',
        },
        {
          id: 'm4-l2-a3',
          type: 'single',
          prompt: 'Was regelt die Datenhoheit für ein Business Object?',
          options: [
            { id: 'a', text: 'Wer das Objekt führen und verbindlich ändern darf' },
            { id: 'b', text: 'Auf welchem Server die Daten liegen' },
            { id: 'c', text: 'Wie lange eine Datenbankabfrage dauern darf' },
            { id: 'd', text: 'Welche Programmiersprache die Anwendung nutzt' },
          ],
          correct: 'a',
          explanation:
            'Datenhoheit ist eine organisatorische Festlegung, keine technische. Ohne sie ändern mehrere Systeme dieselben Daten, und niemand weiß, welche Version stimmt.',
        },
        {
          id: 'm4-l2-a4',
          type: 'match',
          prompt: 'Ordne die Data-Governance-Rollen ihren Aufgaben zu.',
          pairs: [
            { id: 'p1', term: 'Data Owner', definition: 'Fachlich verantwortlich, entscheidet über Regeln und Zugriff' },
            { id: 'p2', term: 'Data Steward', definition: 'Pflegt Definitionen und überwacht die Datenqualität' },
            { id: 'p3', term: 'Data Custodian', definition: 'Betreibt Speicherung und Sicherung technisch' },
          ],
          explanation:
            'Owner entscheiden, Stewards kümmern sich im Alltag, Custodians sorgen in der IT für den sicheren Betrieb. Der Data Owner sitzt im Fachbereich, nicht in der IT.',
        },
        {
          id: 'm4-l2-a5',
          type: 'multi',
          prompt: 'Welche Anzeichen deuten auf ungeklärte Datenhoheit hin?',
          options: [
            { id: 'a', text: 'Zwei Systeme zeigen unterschiedliche Adressen derselben Kundin' },
            { id: 'b', text: 'Fachbereiche gleichen Listen regelmäßig von Hand ab' },
            { id: 'c', text: 'Im Reporting streiten Bereiche, welche Kundenzahl stimmt' },
            { id: 'd', text: 'Eine Anwendung antwortet besonders schnell' },
          ],
          correct: ['a', 'b', 'c'],
          explanation:
            'Widersprüche, Handarbeit und Zahlenstreit sind die typischen Symptome. Sie kosten Zeit und Vertrauen, und genau dort lohnt es sich, eine Golden Source und einen Data Owner festzulegen.',
        },
        {
          id: 'm4-l2-a6',
          type: 'single',
          prompt: 'Wer sollte Data Owner für Kundendaten sein?',
          options: [
            { id: 'a', text: 'Eine Führungskraft aus dem Fachbereich, der die Daten hauptsächlich nutzt' },
            { id: 'b', text: 'Die Datenbankadministration' },
            { id: 'c', text: 'Das EA-Team' },
            { id: 'd', text: 'Der Hersteller der CRM-Software' },
          ],
          correct: 'a',
          explanation:
            'Nur der Fachbereich kann beurteilen, was eine „richtige“ Kundenadresse ist und wer sie sehen darf. Das EA-Team moderiert und dokumentiert die Zuständigkeit, übernimmt sie aber nicht.',
        },
      ],
    },
    {
      id: 'm4-l3',
      kind: 'lesson',
      title: 'CRUD & Datenqualität',
      tasks: [
        {
          id: 'm4-l3-a1',
          type: 'single',
          prompt: 'Was zeigt eine CRUD-Matrix?',
          options: [
            { id: 'a', text: 'Welche Anwendung welches Business Object anlegt, liest, ändert oder löscht' },
            { id: 'b', text: 'Welche Server welche Anwendungen hosten' },
            { id: 'c', text: 'Welche Projekte welche Anwendungen ändern' },
            { id: 'd', text: 'Welche Mitarbeitenden welche Rechte im Active Directory haben' },
          ],
          correct: 'a',
          explanation:
            'Zeilen sind Anwendungen, Spalten Business Objects, Zellen enthalten C, R, U oder D. So siehst du schnell, wer Daten erzeugt und wer nur konsumiert.',
        },
        {
          id: 'm4-l3-a2',
          type: 'single',
          prompt: 'In der CRUD-Matrix haben zwei Anwendungen ein „C“ beim selben Business Object. Was deutet das an?',
          options: [
            { id: 'a', text: 'Unklare Datenhoheit und wahrscheinlich redundante Datenhaltung' },
            { id: 'b', text: 'Besonders gute Ausfallsicherheit' },
            { id: 'c', text: 'Dass das Business Object nicht mehr gebraucht wird' },
            { id: 'd', text: 'Dass beide Anwendungen SaaS sind' },
          ],
          correct: 'a',
          explanation:
            'Mehrere Erzeuger führen fast immer zu Dubletten und Widersprüchen. Das ist nicht automatisch falsch, etwa bei verschiedenen Kanälen, verlangt aber eine klare Golden Source und Synchronisation.',
        },
        {
          id: 'm4-l3-a3',
          type: 'order',
          prompt: 'Bringe diese Ereignisse im Leben eines Kundendatensatzes in die zeitliche Reihenfolge.',
          items: [
            { id: 'a', text: 'Create: Kundin wird beim Abschluss angelegt' },
            { id: 'b', text: 'Read: Der Vertrag liest ihre Daten für die Police' },
            { id: 'c', text: 'Update: Nach einem Umzug wird die Adresse geändert' },
            { id: 'd', text: 'Delete: Nach Ablauf der Aufbewahrungsfrist wird gelöscht' },
          ],
          explanation:
            'Create steht immer am Anfang, Delete am Ende; gelesen wird zwischendurch ständig. Gerade das „D“ wird oft vergessen, ist aber für die DSGVO entscheidend: Daten ohne Zweck und ohne Aufbewahrungspflicht müssen weg.',
        },
        {
          id: 'm4-l3-a4',
          type: 'match',
          prompt: 'Ordne die Datenqualitäts-Dimensionen zu.',
          pairs: [
            { id: 'p1', term: 'Vollständigkeit', definition: 'Alle Pflichtangaben sind vorhanden' },
            { id: 'p2', term: 'Korrektheit', definition: 'Die Werte stimmen mit der Realität überein' },
            { id: 'p3', term: 'Konsistenz', definition: 'Gleiche Daten widersprechen sich in verschiedenen Systemen nicht' },
            { id: 'p4', term: 'Aktualität', definition: 'Die Daten geben den neuesten Stand wieder' },
          ],
          explanation:
            'Datenqualität ist messbar, wenn du sie in solche Dimensionen zerlegst. Erst mit Kennzahlen, etwa „Anteil Adressen ohne PLZ“, kann ein Data Steward Verbesserungen nachweisen.',
        },
        {
          id: 'm4-l3-a5',
          type: 'multi',
          prompt: 'Welche Aussagen zur DSGVO treffen für die Datenarchitektur zu?',
          options: [
            { id: 'a', text: 'Betroffene können Auskunft über ihre gespeicherten Daten verlangen' },
            { id: 'b', text: 'Personenbezogene Daten dürfen nur für festgelegte Zwecke verarbeitet werden' },
            { id: 'c', text: 'Daten müssen gelöscht werden, wenn Zweck und Aufbewahrungspflicht entfallen' },
            { id: 'd', text: 'Löschung geht immer vor gesetzlichen Aufbewahrungsfristen' },
          ],
          correct: ['a', 'b', 'c'],
          explanation:
            'Auskunftsrecht, Zweckbindung und Löschpflicht wirken direkt auf die Architektur. Gesetzliche Aufbewahrungsfristen, etwa aus Handels- und Steuerrecht, dürfen eine Löschung aber aufschieben.',
        },
        {
          id: 'm4-l3-a6',
          type: 'single',
          prompt: 'Warum hilft eine CRUD-Matrix bei der DSGVO?',
          options: [
            { id: 'a', text: 'Sie zeigt, in welchen Anwendungen personenbezogene Daten liegen und wer sie ändert' },
            { id: 'b', text: 'Sie verschlüsselt personenbezogene Daten automatisch' },
            { id: 'c', text: 'Sie ersetzt das Verzeichnis von Verarbeitungstätigkeiten vollständig' },
            { id: 'd', text: 'Sie verhindert, dass Daten kopiert werden' },
          ],
          correct: 'a',
          explanation:
            'Bei einer Auskunfts- oder Löschanfrage musst du alle Orte kennen, an denen die Daten liegen. Die CRUD-Matrix liefert diese Landkarte, ersetzt aber nicht die formalen Datenschutz-Dokumente.',
        },
      ],
    },
  ],
  case: {
    id: 'm4-fall',
    kind: 'case',
    title: 'Briefe an die alte Adresse',
    briefing:
      'Sabine Ort meldet Beschwerden: Kund:innen ändern ihre Adresse in „Mein Westlicht“, bekommen aber weiter Post an die alte Anschrift. Die Änderung landet in PartnerHub, DocOut erzeugt die Briefe jedoch mit Daten aus PARTNER-H, der bisherigen Golden Source. Dr. Jana Brinkmann bittet dich, die Datenflüsse zu klären und einen Vorschlag zu machen.',
    tasks: [
      {
        id: 'm4-fall-a1',
        type: 'sort',
        prompt: 'Erstelle die CRUD-Matrix für das Business Object Partner: Wer legt an, wer liest nur?',
        categories: [
          { id: 'c', text: 'Legt Partner an (C)' },
          { id: 'r', text: 'Liest nur (R)' },
        ],
        items: [
          { id: 'i1', text: 'PARTNER-H', category: 'c' },
          { id: 'i2', text: 'PartnerHub', category: 'c' },
          { id: 'i3', text: 'DocOut', category: 'r' },
          { id: 'i4', text: 'DWH', category: 'r' },
          { id: 'i5', text: 'InkassoPro', category: 'r' },
        ],
        explanation:
          'Zwei Erzeuger für Partner sind der Kern des Problems. DocOut, DWH und InkassoPro konsumieren nur, sind aber davon abhängig, aus welcher Quelle sie lesen.',
      },
      {
        id: 'm4-fall-a2',
        type: 'single',
        prompt: 'Was ist die eigentliche Ursache für die Briefe an alte Adressen?',
        options: [
          { id: 'a', text: 'Zwei Systeme ändern Partnerdaten, ohne dass die Golden Source zuverlässig aktualisiert wird' },
          { id: 'b', text: 'DocOut ist Standardsoftware und deshalb fehlerhaft' },
          { id: 'c', text: 'Die Kund:innen geben ihre Adresse falsch ein' },
          { id: 'd', text: 'Das DWH ist zu langsam' },
        ],
        correct: 'a',
        explanation:
          'Der Fehler liegt nicht in einer einzelnen Anwendung, sondern in der Datenarchitektur: Updates laufen am verbindlichen System vorbei. Ein Bugfix in DocOut würde das Symptom nicht beheben.',
      },
      {
        id: 'm4-fall-a3',
        type: 'single',
        prompt: 'Der Host-Betrieb endet bis 2029. Was empfiehlst du für die Golden Source der Partnerdaten?',
        options: [
          { id: 'a', text: 'Kurzfristig PARTNER-H aktuell halten, mittelfristig die Golden Source auf PartnerHub verlagern' },
          { id: 'b', text: 'PARTNER-H sofort abschalten, alle Systeme lesen ab morgen aus PartnerHub' },
          { id: 'c', text: 'Beide Systeme dauerhaft als gleichberechtigte Golden Sources betreiben' },
          { id: 'd', text: 'Das DWH zur Golden Source machen, weil es alle Daten kennt' },
        ],
        correct: 'a',
        explanation:
          'Eine Golden Source muss es zu jedem Zeitpunkt genau einmal geben. Ein Sofortwechsel bricht die Konsumenten, zwei Golden Sources sind ein Widerspruch in sich, und das DWH ist eine abgeleitete Kopie.',
      },
      {
        id: 'm4-fall-a4',
        type: 'multi',
        prompt: 'Welche Data-Governance-Maßnahmen schlägst du zusätzlich vor?',
        options: [
          { id: 'a', text: 'Einen Data Owner für Partnerdaten im Fachbereich benennen' },
          { id: 'b', text: 'Einen Data Steward für die Adressqualität einsetzen' },
          { id: 'c', text: 'Qualitätsregeln für Adressen definieren und messen' },
          { id: 'd', text: 'Jede Anwendung pflegt eine eigene Partnerkopie, damit sie unabhängig ist' },
        ],
        correct: ['a', 'b', 'c'],
        explanation:
          'Technik allein löst das Problem nicht dauerhaft; es braucht Verantwortliche und messbare Regeln. Weitere eigenständige Kopien würden genau die Redundanz verschärfen, die das Problem verursacht.',
      },
      {
        id: 'm4-fall-a5',
        type: 'order',
        prompt: 'Bringe die Schritte zur Verlagerung der Golden Source in eine sinnvolle Reihenfolge.',
        items: [
          { id: 'a', text: 'Data Owner und Datenhoheit festlegen' },
          { id: 'b', text: 'Datenqualität messen und Dubletten bereinigen' },
          { id: 'c', text: 'Übergangsweise PARTNER-H und PartnerHub synchronisieren' },
          { id: 'd', text: 'DocOut, InkassoPro und DWH auf PartnerHub umstellen' },
          { id: 'e', text: 'PARTNER-H abschalten' },
        ],
        explanation:
          'Erst klären, wer entscheidet, dann die Daten bereinigen, damit keine Altlasten migriert werden. Die Synchronisation überbrückt die Zeit, bis alle Konsumenten umgestellt sind; abgeschaltet wird zuletzt.',
      },
      {
        id: 'm4-fall-a6',
        type: 'single',
        prompt: 'Ein Kunde verlangt nach DSGVO Auskunft über seine Daten. Was hilft dir am meisten, alle betroffenen Systeme zu finden?',
        options: [
          { id: 'a', text: 'Die CRUD-Matrix für das Business Object Partner' },
          { id: 'b', text: 'Der Steckbrief von DocOut' },
          { id: 'c', text: 'Das physische Datenmodell von PARTNER-H' },
          { id: 'd', text: 'Die Liste der Server im Rechenzentrum' },
        ],
        correct: 'a',
        explanation:
          'Die CRUD-Matrix zeigt systemübergreifend, wo Partnerdaten gelesen und gespeichert werden, auch in Kopien wie dem DWH. Ein einzelnes Datenmodell oder ein Steckbrief deckt nur ein System ab.',
      },
    ],
  },
};
