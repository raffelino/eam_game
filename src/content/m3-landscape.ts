import type { Module } from '../types';

export const m3: Module = {
  id: 'm3',
  title: 'Application Landscape',
  summary:
    'Du lernst, wie man eine Applikationslandschaft erfasst, Schnittstellen bewertet und Redundanzen auf der Landkarte findet.',
  lessons: [
    {
      id: 'm3-l1',
      kind: 'lesson',
      title: 'Portfolio & Steckbrief',
      tasks: [
        {
          id: 'm3-l1-a1',
          type: 'single',
          prompt: 'Was beschreibt die Applikationslandschaft eines Unternehmens?',
          options: [
            { id: 'a', text: 'Die Gesamtheit der Anwendungen samt ihrer Schnittstellen und Zuordnung zum Geschäft' },
            { id: 'b', text: 'Die Liste aller Server und Netzwerkkomponenten im Rechenzentrum' },
            { id: 'c', text: 'Den Projektplan für alle laufenden IT-Vorhaben' },
            { id: 'd', text: 'Das Organigramm der IT-Abteilung' },
          ],
          correct: 'a',
          explanation:
            'Die Applikationslandschaft zeigt, welche Anwendungen es gibt, wie sie zusammenhängen und welches Geschäft sie unterstützen. Server und Netze gehören zur Technologieebene darunter.',
        },
        {
          id: 'm3-l1-a2',
          type: 'single',
          prompt: 'Worin unterscheiden sich Business Owner und IT Owner einer Anwendung?',
          options: [
            { id: 'a', text: 'Business Owner verantwortet den fachlichen Nutzen, IT Owner Betrieb und technische Weiterentwicklung' },
            { id: 'b', text: 'Business Owner bezahlt die Lizenzen, IT Owner nutzt die Anwendung täglich' },
            { id: 'c', text: 'Beide Rollen sind gleich, sie heißen nur je nach Unternehmen anders' },
            { id: 'd', text: 'IT Owner entscheidet über fachliche Anforderungen, Business Owner über die Technologie' },
          ],
          correct: 'a',
          explanation:
            'Der Business Owner sitzt im Fachbereich und entscheidet, was die Anwendung leisten soll. Der IT Owner sorgt dafür, dass sie läuft und technisch gesund bleibt. Fehlt eine der Rollen, verwaist die Anwendung schnell.',
        },
        {
          id: 'm3-l1-a3',
          type: 'match',
          prompt: 'Ordne die Steckbrief-Attribute ihrer Bedeutung zu.',
          pairs: [
            { id: 'p1', term: 'Kritikalität', definition: 'Auswirkung eines Ausfalls auf das Geschäft' },
            { id: 'p2', term: 'Betriebskosten', definition: 'Laufende Kosten für Lizenzen, Betrieb und Wartung' },
            { id: 'p3', term: 'Nutzergruppen', definition: 'Wer mit der Anwendung arbeitet, z. B. Außendienst' },
            { id: 'p4', term: 'Technologie', definition: 'Plattform, Sprache und Betriebsform der Anwendung' },
          ],
          explanation:
            'Ein Steckbrief bündelt die wichtigsten Fakten pro Anwendung. Erst mit vergleichbaren Attributen kannst du das Portfolio auswerten, etwa teure, kritische Anwendungen auf alter Technik finden.',
        },
        {
          id: 'm3-l1-a4',
          type: 'multi',
          prompt: 'Welche Angaben gehören typischerweise in einen Anwendungssteckbrief?',
          options: [
            { id: 'a', text: 'Business Owner und IT Owner' },
            { id: 'b', text: 'Kritikalität' },
            { id: 'c', text: 'Vollständiger Quellcode' },
            { id: 'd', text: 'Unterstützte Capabilities' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            'Der Steckbrief ist eine Management-Sicht, keine technische Dokumentation. Quellcode gehört ins Repository; im Steckbrief steht, wofür die Anwendung da ist, wem sie gehört und wie wichtig sie ist.',
        },
        {
          id: 'm3-l1-a5',
          type: 'order',
          prompt: 'Bringe die Schritte zum Aufbau eines Applikationsportfolios in die richtige Reihenfolge.',
          items: [
            { id: 'a', text: 'Zweck und Umfang festlegen' },
            { id: 'b', text: 'Zu erfassende Attribute definieren' },
            { id: 'c', text: 'Anwendungen erfassen' },
            { id: 'd', text: 'Daten mit den Owners validieren' },
            { id: 'e', text: 'Portfolio regelmäßig pflegen' },
          ],
          explanation:
            'Wer ohne klaren Zweck Daten sammelt, erfasst zu viel oder das Falsche. Erst die Fragestellung, dann die Attribute, dann die Erfassung; ohne laufende Pflege veraltet das Portfolio innerhalb weniger Monate.',
        },
        {
          id: 'm3-l1-a6',
          type: 'sort',
          prompt: 'Ordne die Anwendungen der passenden Softwareart zu.',
          categories: [
            { id: 'ind', text: 'Individualsoftware' },
            { id: 'std', text: 'Standardsoftware (on-prem)' },
            { id: 'saas', text: 'SaaS' },
          ],
          items: [
            { id: 'i1', text: 'COBOL-Bestandssystem, intern entwickelt', category: 'ind' },
            { id: 'i2', text: 'Java-Portal vom eigenen Entwicklungsteam', category: 'ind' },
            { id: 'i3', text: 'Gekauftes Lebensversicherungspaket mit Customizing im eigenen RZ', category: 'std' },
            { id: 'i4', text: 'Lizenzierte Druck-Software auf eigenen Servern', category: 'std' },
            { id: 'i5', text: 'CRM im Abo, Zugriff per Browser', category: 'saas' },
            { id: 'i6', text: 'Videokonferenz-Dienst, vom Anbieter betrieben', category: 'saas' },
          ],
          explanation:
            'Individualsoftware passt genau, kostet aber eigenes Know-how. Standardsoftware teilt Entwicklungskosten mit anderen Kunden. Bei SaaS betreibt der Anbieter die Software, du zahlst ein Abo und gibst Kontrolle über Releases ab.',
        },
      ],
    },
    {
      id: 'm3-l2',
      kind: 'lesson',
      title: 'Schnittstellen',
      tasks: [
        {
          id: 'm3-l2-a1',
          type: 'single',
          prompt: 'Was zeigt ein Informationsfluss in der Applikationslandschaft?',
          options: [
            { id: 'a', text: 'Welche Daten von welcher Anwendung zu welcher anderen fließen' },
            { id: 'b', text: 'Welche Netzwerkkabel zwei Server verbinden' },
            { id: 'c', text: 'In welcher Reihenfolge Mitarbeitende einen Prozess abarbeiten' },
            { id: 'd', text: 'Wie viel Speicherplatz eine Datenbank belegt' },
          ],
          correct: 'a',
          explanation:
            'Ein Informationsfluss beschreibt fachlich, was ausgetauscht wird, etwa Partnerdaten vom Portal ins Bestandssystem. Wie das technisch passiert, ist die Schnittstelle dahinter.',
        },
        {
          id: 'm3-l2-a2',
          type: 'single',
          prompt: 'Was ist der Hauptnachteil vieler Punkt-zu-Punkt-Schnittstellen?',
          options: [
            { id: 'a', text: 'Die Zahl der Verbindungen wächst stark, jede Änderung zieht viele Anpassungen nach sich' },
            { id: 'b', text: 'Punkt-zu-Punkt-Schnittstellen sind grundsätzlich langsamer als ein Hub' },
            { id: 'c', text: 'Sie funktionieren nur mit Standardsoftware' },
            { id: 'd', text: 'Sie erlauben keinen Austausch von Stammdaten' },
          ],
          correct: 'a',
          explanation:
            'Bei voller Vermaschung sind es n·(n−1)/2 Verbindungen. Das Ergebnis nennt man oft „Spaghetti-Architektur“: Niemand überblickt mehr, was ein Systemwechsel alles berührt.',
        },
        {
          id: 'm3-l2-a3',
          type: 'order',
          prompt: 'Sortiere aufsteigend nach Anzahl der nötigen Verbindungen.',
          items: [
            { id: 'a', text: '6 Anwendungen über einen Hub' },
            { id: 'b', text: '5 Anwendungen voll vermascht (Punkt-zu-Punkt)' },
            { id: 'c', text: '20 Anwendungen über einen Hub' },
            { id: 'd', text: '8 Anwendungen voll vermascht (Punkt-zu-Punkt)' },
          ],
          explanation:
            'Über einen Hub braucht jede Anwendung eine Verbindung: 6 bzw. 20. Voll vermascht sind es n·(n−1)/2: bei 5 Anwendungen 10, bei 8 schon 28. Der Hub skaliert linear, die Vermaschung quadratisch.',
        },
        {
          id: 'm3-l2-a4',
          type: 'match',
          prompt: 'Ordne die Integrationsstile ihrer Beschreibung zu.',
          pairs: [
            { id: 'p1', term: 'Punkt-zu-Punkt', definition: 'Jede Anwendung ist direkt mit ihren Partnern verbunden' },
            { id: 'p2', term: 'Hub / ESB', definition: 'Zentrale Drehscheibe vermittelt und transformiert Nachrichten' },
            { id: 'p3', term: 'Event-Bus', definition: 'Anwendungen veröffentlichen Ereignisse, Interessierte abonnieren sie' },
            { id: 'p4', term: 'API', definition: 'Anwendung bietet definierte Schnittstelle zum Abruf an' },
          ],
          explanation:
            'Kein Stil ist immer richtig. Ein Event-Bus entkoppelt Sender und Empfänger stark, APIs eignen sich für Abfragen in Echtzeit, ein Hub zentralisiert Transformation, kann aber selbst zum Engpass werden.',
        },
        {
          id: 'm3-l2-a5',
          type: 'sort',
          prompt: 'Ordne die Schnittstellen der Kommunikationsart zu.',
          categories: [
            { id: 'sync', text: 'Synchron (online)' },
            { id: 'async', text: 'Asynchron (Nachricht/Event)' },
            { id: 'batch', text: 'Batch' },
          ],
          items: [
            { id: 'i1', text: 'REST-Abfrage der Prämie mit sofortiger Antwort', category: 'sync' },
            { id: 'i2', text: 'SOAP-Aufruf, der auf das Ergebnis wartet', category: 'sync' },
            { id: 'i3', text: 'Event „Adresse geändert“ auf dem Event-Bus', category: 'async' },
            { id: 'i4', text: 'Auftrag in eine Message Queue gestellt', category: 'async' },
            { id: 'i5', text: 'Nächtliche CSV-Datei an das Data Warehouse', category: 'batch' },
            { id: 'i6', text: 'Monatlicher Dateiexport an einen Rückversicherer', category: 'batch' },
          ],
          explanation:
            'Synchron heißt: Der Aufrufer wartet auf die Antwort. Asynchron entkoppelt zeitlich, der Sender macht sofort weiter. Batch bündelt viele Datensätze zu festen Zeitpunkten und ist bei Hosts und im Reporting noch sehr verbreitet.',
        },
        {
          id: 'm3-l2-a6',
          type: 'multi',
          prompt: 'Welche Kennzahlen eignen sich, um die Komplexität einer Landschaft zu messen?',
          options: [
            { id: 'a', text: 'Anzahl der Anwendungen' },
            { id: 'b', text: 'Anzahl der Schnittstellen' },
            { id: 'c', text: 'Anzahl eingesetzter Technologien und Plattformen' },
            { id: 'd', text: 'Anzahl der Besprechungsräume in der IT' },
          ],
          correct: ['a', 'b', 'c'],
          explanation:
            'Mehr Anwendungen, Schnittstellen und Technologien bedeuten mehr Wartung, mehr Know-how-Bedarf und mehr Risiko bei Änderungen. Wichtig ist der Trend über die Zeit, nicht der absolute Wert.',
        },
      ],
    },
    {
      id: 'm3-l3',
      kind: 'lesson',
      title: 'Landkarte & Redundanz',
      tasks: [
        {
          id: 'm3-l3-a1',
          type: 'single',
          prompt: 'Ein Bebauungsplan hat Capabilities als Zeilen und Geschäftsbereiche als Spalten. Was steht in den Zellen?',
          options: [
            { id: 'a', text: 'Die Anwendungen, die diese Capability in diesem Bereich unterstützen' },
            { id: 'b', text: 'Die Mitarbeitenden, die diese Capability ausführen' },
            { id: 'c', text: 'Die Server, auf denen die Bereiche arbeiten' },
            { id: 'd', text: 'Die Budgets der Geschäftsbereiche' },
          ],
          correct: 'a',
          explanation:
            'Der Bebauungsplan legt die Anwendungen über eine fachliche Matrix. So siehst du auf einen Blick, wo eine Capability mehrfach oder gar nicht durch IT unterstützt wird.',
        },
        {
          id: 'm3-l3-a2',
          type: 'single',
          prompt: 'Wann spricht man von Redundanz in der Applikationslandschaft?',
          options: [
            { id: 'a', text: 'Wenn mehrere Anwendungen dieselbe Capability für denselben Bereich abdecken' },
            { id: 'b', text: 'Wenn eine Anwendung auf zwei Servern für Ausfallsicherheit läuft' },
            { id: 'c', text: 'Wenn eine Anwendung viele Schnittstellen hat' },
            { id: 'd', text: 'Wenn eine Capability gar nicht unterstützt wird' },
          ],
          correct: 'a',
          explanation:
            'Fachliche Redundanz kostet doppelt: Lizenzen, Betrieb, Schnittstellen und oft widersprüchliche Daten. Technische Redundanz für Ausfallsicherheit ist dagegen gewollt und etwas anderes.',
        },
        {
          id: 'm3-l3-a3',
          type: 'multi',
          prompt: 'Welche Ursachen führen typischerweise zu redundanten Anwendungen?',
          options: [
            { id: 'a', text: 'Fusionen und Übernahmen' },
            { id: 'b', text: 'Bereiche beschaffen eigenständig Software' },
            { id: 'c', text: 'Neue Kanäle bekommen eine eigene Lösung, statt Bestehendes zu nutzen' },
            { id: 'd', text: 'Eine zentrale Architektur-Governance prüft jede Neuanschaffung' },
          ],
          correct: ['a', 'b', 'c'],
          explanation:
            'Redundanz entsteht selten aus Absicht, sondern aus Tempo und Silos. Eine Governance, die Neuanschaffungen gegen die Landkarte prüft, ist gerade das Gegenmittel.',
        },
        {
          id: 'm3-l3-a4',
          type: 'single',
          prompt: 'Was versteht man unter Schatten-IT?',
          options: [
            { id: 'a', text: 'Anwendungen, die Fachbereiche ohne Wissen oder Steuerung der IT betreiben' },
            { id: 'b', text: 'Ein gespiegeltes Backup-Rechenzentrum' },
            { id: 'c', text: 'Anwendungen, die nur nachts im Batch laufen' },
            { id: 'd', text: 'Testsysteme, die parallel zur Produktion laufen' },
          ],
          correct: 'a',
          explanation:
            'Typisch sind Excel-Makros oder eigenmächtig gebuchte Cloud-Dienste. Schatten-IT zeigt oft echten Bedarf, birgt aber Risiken bei Qualität, Sicherheit und Datenschutz, weil niemand sie betreibt oder prüft.',
        },
        {
          id: 'm3-l3-a5',
          type: 'sort',
          prompt: 'Welche Sicht beantwortet die Frage am besten?',
          categories: [
            { id: 'bp', text: 'Bebauungsplan' },
            { id: 'sk', text: 'Schnittstellenkarte' },
            { id: 'sb', text: 'Steckbrief' },
          ],
          items: [
            { id: 'i1', text: 'Welche Anwendung unterstützt die Schadenbearbeitung in der Sparte Kfz?', category: 'bp' },
            { id: 'i2', text: 'Wo hat eine Capability keine IT-Unterstützung?', category: 'bp' },
            { id: 'i3', text: 'Welche Daten fließen vom Portal ins Bestandssystem?', category: 'sk' },
            { id: 'i4', text: 'Welche Systeme sind betroffen, wenn das CRM ausfällt?', category: 'sk' },
            { id: 'i5', text: 'Wer ist IT Owner der Druckanwendung?', category: 'sb' },
            { id: 'i6', text: 'Was kostet der Betrieb einer Anwendung pro Jahr?', category: 'sb' },
          ],
          explanation:
            'Jede Sicht beantwortet andere Fragen: der Bebauungsplan die fachliche Abdeckung, die Schnittstellenkarte die Abhängigkeiten, der Steckbrief die Details einer einzelnen Anwendung. Gute EAM-Arbeit wählt die Sicht passend zur Frage.',
        },
        {
          id: 'm3-l3-a6',
          type: 'single',
          prompt: 'Im Bebauungsplan ist eine Zelle leer. Was bedeutet das am ehesten?',
          options: [
            { id: 'a', text: 'Die Capability wird in diesem Bereich nicht durch eine Anwendung unterstützt' },
            { id: 'b', text: 'Die Capability wird in diesem Bereich redundant unterstützt' },
            { id: 'c', text: 'Die Anwendung ist abgeschaltet worden' },
            { id: 'd', text: 'Der Bereich hat keine Mitarbeitenden' },
          ],
          correct: 'a',
          explanation:
            'Eine leere Zelle ist eine Lücke: Entweder wird manuell gearbeitet, oder es gibt Schatten-IT, die noch nicht erfasst ist. Beides lohnt eine Nachfrage im Fachbereich.',
        },
      ],
    },
  ],
  case: {
    id: 'm3-fall',
    kind: 'case',
    title: 'Aufräumen für die Strategie 2028',
    briefing:
      'Die Strategie 2028 verlangt, die Kosten der IT-Landschaft um 15 % zu senken. Dr. Jana Brinkmann bittet dich, die Applikationslandschaft der Westlicht Versicherung AG auf Redundanzen und Risiken zu prüfen. Dir fallen sofort PARTNER-H und PartnerHub auf, außerdem der Tarifrechner TARIFIX, den der Außendienst in Excel/VBA betreibt.',
    tasks: [
      {
        id: 'm3-fall-a1',
        type: 'single',
        prompt: 'PARTNER-H und PartnerHub verwalten beide Partnerdaten. Wie hältst du das auf der Landkarte fest?',
        options: [
          { id: 'a', text: 'Als Redundanz bei der Capability Partnermanagement, Kandidat für Konsolidierung' },
          { id: 'b', text: 'Als Schatten-IT, weil PartnerHub nicht auf dem Host läuft' },
          { id: 'c', text: 'Als gewollte Ausfallsicherheit, kein Handlungsbedarf' },
          { id: 'd', text: 'Als Lücke, weil keine der beiden Anwendungen alle Kanäle abdeckt' },
        ],
        correct: 'a',
        explanation:
          'Zwei Anwendungen für dieselbe Capability sind klassische Redundanz. PartnerHub ist keine Schatten-IT, sondern eine reguläre Eigenentwicklung, die nur neben PARTNER-H statt darauf aufgebaut wurde.',
      },
      {
        id: 'm3-fall-a2',
        type: 'sort',
        prompt: 'Ordne Westlicht-Anwendungen der passenden Softwareart zu.',
        categories: [
          { id: 'ind', text: 'Individualsoftware' },
          { id: 'std', text: 'Standardsoftware' },
          { id: 'saas', text: 'SaaS' },
          { id: 'shadow', text: 'Schatten-IT' },
        ],
        items: [
          { id: 'i1', text: 'KOPS', category: 'ind' },
          { id: 'i2', text: 'PartnerHub', category: 'ind' },
          { id: 'i3', text: 'LIVIA', category: 'std' },
          { id: 'i4', text: 'DocOut', category: 'std' },
          { id: 'i5', text: 'CRM-Cloud', category: 'saas' },
          { id: 'i6', text: 'TARIFIX', category: 'shadow' },
        ],
        explanation:
          'Die Softwareart bestimmt die Hebel: Bei Standardsoftware wie DocOut ist ein Austausch oft einfacher, bei Individualsoftware wie KOPS hängt viel am internen Know-how. TARIFIX läuft am Portfolio-Management vorbei.',
      },
      {
        id: 'm3-fall-a3',
        type: 'multi',
        prompt: 'Welche Risiken bringt TARIFIX für Westlicht mit sich?',
        options: [
          { id: 'a', text: 'Rechenfehler fallen mangels Tests spät oder gar nicht auf' },
          { id: 'b', text: 'Es gibt keinen geregelten Betrieb und keinen IT Owner' },
          { id: 'c', text: 'Das Wissen über die Makros hängt an wenigen Personen' },
          { id: 'd', text: 'Hohe Host-Betriebskosten' },
        ],
        correct: ['a', 'b', 'c'],
        explanation:
          'Schatten-IT ist selten teuer im Betrieb, aber riskant: Falsche Tarife landen direkt beim Kunden. Host-Kosten betreffen KOPS und PARTNER-H, nicht ein Excel-Werkzeug.',
      },
      {
        id: 'm3-fall-a4',
        type: 'single',
        prompt: 'Wie gehst du mit TARIFIX am sinnvollsten um?',
        options: [
          { id: 'a', text: 'Ins Portfolio aufnehmen, Owner benennen und eine geführte Ablösung planen' },
          { id: 'b', text: 'Sofort verbieten und die Dateien löschen lassen' },
          { id: 'c', text: 'Ignorieren, solange sich der Außendienst nicht beschwert' },
          { id: 'd', text: 'Auf alle Vertriebskanäle ausrollen, weil es sich bewährt hat' },
        ],
        correct: 'a',
        explanation:
          'Schatten-IT zeigt einen echten Bedarf: Der Außendienst braucht einen Tarifrechner. Ein Verbot ohne Ersatz legt den Vertrieb lahm; erst sichtbar machen, dann kontrolliert ablösen.',
      },
      {
        id: 'm3-fall-a5',
        type: 'order',
        prompt: 'Bringe die Schritte zur Auflösung der Redundanz PARTNER-H/PartnerHub in eine sinnvolle Reihenfolge.',
        items: [
          { id: 'a', text: 'Überschneidung im Bebauungsplan analysieren' },
          { id: 'b', text: 'Zielanwendung für Partnerdaten festlegen' },
          { id: 'c', text: 'Schnittstellen und Datenmigration planen' },
          { id: 'd', text: 'Nutzende und Systeme auf die Zielanwendung umstellen' },
          { id: 'e', text: 'Alte Anwendung abschalten' },
        ],
        explanation:
          'Erst verstehen, dann entscheiden, dann umbauen. Abgeschaltet wird zuletzt, sonst brechen abhängige Systeme. Da der Host bis 2029 enden soll, spricht vieles für PartnerHub als Ziel.',
      },
      {
        id: 'm3-fall-a6',
        type: 'match',
        prompt: 'Welcher Steckbrief-Befund gehört zu welcher Anwendung?',
        pairs: [
          { id: 'p1', term: 'KOPS', definition: 'Know-how-Risiko: COBOL-Fachleute gehen in Rente' },
          { id: 'p2', term: 'LIVIA', definition: 'Hersteller-Support endet 2030' },
          { id: 'p3', term: 'CRM-Cloud', definition: 'Abo-Kosten statt eigenem Betrieb' },
          { id: 'p4', term: 'DWH', definition: 'Wichtig für Aufsichtsmeldungen, aber langsam' },
        ],
        explanation:
          'Solche Befunde machen den Steckbrief wertvoll: Sie zeigen, wo Handlungsdruck entsteht. KOPS und LIVIA haben harte Fristen, die du in die Roadmap einplanen musst.',
      },
    ],
  },
};
