import type { Module } from '../types';

export const m7: Module = {
  id: 'm7',
  title: 'ArchiMate',
  summary:
    'Die Modellierungssprache für Unternehmensarchitektur: Layer, Aspekte, Kernelemente und Beziehungen.',
  lessons: [
    {
      id: 'm7-l1',
      kind: 'lesson',
      title: 'Layer und Aspekte',
      tasks: [
        {
          id: 'm7-l1-a1',
          type: 'single',
          prompt: 'Was ist ArchiMate?',
          options: [
            { id: 'a', text: 'Eine Modellierungssprache zur Beschreibung von Unternehmensarchitekturen' },
            { id: 'b', text: 'Eine Methode mit Phasen zur Entwicklung von Architekturen' },
            { id: 'c', text: 'Ein Werkzeug zum Zeichnen von Diagrammen' },
            { id: 'd', text: 'Eine Notation nur für Geschäftsprozesse, ähnlich BPMN' },
          ],
          correct: 'a',
          explanation:
            'ArchiMate ist ein Standard der Open Group und definiert Elemente, Beziehungen und Viewpoints. Es ist keine Methode – das Vorgehen liefert z. B. TOGAF mit dem ADM, ArchiMate ergänzt es als Sprache.',
        },
        {
          id: 'm7-l1-a2',
          type: 'single',
          prompt: 'Wie verhalten sich ArchiMate und TOGAF zueinander?',
          options: [
            { id: 'a', text: 'ArchiMate ersetzt TOGAF in neueren Versionen.' },
            { id: 'b', text: 'TOGAF beschreibt das Vorgehen, ArchiMate die Sprache für die Modelle.' },
            { id: 'c', text: 'TOGAF ist die Notation, ArchiMate das Vorgehensmodell.' },
            { id: 'd', text: 'Beide sind konkurrierende Standards und schließen sich aus.' },
          ],
          correct: 'b',
          explanation:
            'Beide Standards stammen von der Open Group und ergänzen sich: Der ADM sagt, was wann zu tun ist, ArchiMate liefert die Ausdrucksmittel, um die Ergebnisse zu modellieren.',
        },
        {
          id: 'm7-l1-a3',
          type: 'order',
          prompt: 'Bring die Layer des ArchiMate-Frameworks in die Reihenfolge von oben nach unten.',
          items: [
            { id: 'a', text: 'Strategy' },
            { id: 'b', text: 'Business' },
            { id: 'c', text: 'Application' },
            { id: 'd', text: 'Technology' },
            { id: 'e', text: 'Implementation & Migration' },
          ],
          explanation:
            'Strategy steht oben, darunter die drei Kernlayer Business, Application und Technology. Implementation & Migration bildet den unteren Abschluss. Die Motivation-Elemente stehen quer daneben.',
        },
        {
          id: 'm7-l1-a4',
          type: 'match',
          prompt: 'Ordne jedem Aspekt die passende Beschreibung zu.',
          pairs: [
            { id: 'p1', term: 'Active Structure', definition: 'Wer oder was etwas tut – Akteure, Komponenten, Nodes' },
            { id: 'p2', term: 'Behavior', definition: 'Was getan wird – Prozesse, Funktionen, Services' },
            { id: 'p3', term: 'Passive Structure', definition: 'Woran etwas getan wird – Objekte, Daten, Artefakte' },
          ],
          explanation:
            'ArchiMate gliedert jeden Kernlayer in drei Aspekte, angelehnt an einen Satz: Subjekt (aktive Struktur), Verb (Verhalten) und Objekt (passive Struktur).',
        },
        {
          id: 'm7-l1-a5',
          type: 'sort',
          prompt: 'Sortiere die Elemente in den richtigen Aspekt.',
          categories: [
            { id: 'act', text: 'Active Structure' },
            { id: 'beh', text: 'Behavior' },
            { id: 'pas', text: 'Passive Structure' },
          ],
          items: [
            { id: 'i1', text: 'Business Actor', category: 'act' },
            { id: 'i2', text: 'Application Component', category: 'act' },
            { id: 'i3', text: 'Business Process', category: 'beh' },
            { id: 'i4', text: 'Application Service', category: 'beh' },
            { id: 'i5', text: 'Business Object', category: 'pas' },
            { id: 'i6', text: 'Data Object', category: 'pas' },
          ],
          explanation:
            'Actor und Component handeln (aktive Struktur). Prozesse und Services sind Verhalten – ein Service ist extern sichtbares Verhalten. Business Object und Data Object werden bearbeitet (passive Struktur).',
        },
        {
          id: 'm7-l1-a6',
          type: 'single',
          prompt: 'Was beschreibt ein Viewpoint in ArchiMate?',
          options: [
            { id: 'a', text: 'Ein konkretes Diagramm mit den Anwendungen eines Fachbereichs' },
            { id: 'b', text: 'Eine Vorlage, welche Elemente und Beziehungen für bestimmte Stakeholder-Anliegen gezeigt werden' },
            { id: 'c', text: 'Den Soll-Zustand der Architektur' },
            { id: 'd', text: 'Die Rolle der Person, die das Modell pflegt' },
          ],
          correct: 'b',
          explanation:
            'Ein Viewpoint legt fest, welche Ausschnitte des Modells für welche Anliegen gezeigt werden, z. B. der Layered Viewpoint oder der Application Cooperation Viewpoint. Die konkrete Darstellung danach ist die View.',
        },
      ],
    },
    {
      id: 'm7-l2',
      kind: 'lesson',
      title: 'Kernelemente',
      tasks: [
        {
          id: 'm7-l2-a1',
          type: 'sort',
          prompt: 'In welchen Layer gehört das Element?',
          categories: [
            { id: 'str', text: 'Strategy' },
            { id: 'bus', text: 'Business' },
            { id: 'app', text: 'Application' },
            { id: 'tec', text: 'Technology' },
          ],
          items: [
            { id: 'i1', text: 'Capability', category: 'str' },
            { id: 'i2', text: 'Value Stream', category: 'str' },
            { id: 'i3', text: 'Business Role', category: 'bus' },
            { id: 'i4', text: 'Application Interface', category: 'app' },
            { id: 'i5', text: 'System Software', category: 'tec' },
            { id: 'i6', text: 'Artifact', category: 'tec' },
          ],
          explanation:
            'Capability und Value Stream sind Strategie-Elemente. Business Role gehört zum Business Layer, Application Interface zum Application Layer. System Software und Artifact sind Elemente des Technology Layers.',
        },
        {
          id: 'm7-l2-a2',
          type: 'single',
          prompt: 'Was unterscheidet Business Actor und Business Role?',
          options: [
            { id: 'a', text: 'Der Actor ist eine konkrete Person oder Organisationseinheit, die Role eine Verantwortlichkeit, die ihr zugewiesen wird.' },
            { id: 'b', text: 'Die Role ist immer eine Person, der Actor immer eine Abteilung.' },
            { id: 'c', text: 'Der Actor ist ein Verhaltenselement, die Role ein passives Element.' },
            { id: 'd', text: 'Es gibt keinen Unterschied, beide Begriffe sind synonym.' },
          ],
          correct: 'a',
          explanation:
            'Beide sind aktive Struktur. Ein Actor (z. B. „Abteilung Schaden“) wird per Assignment einer Role (z. B. „Schadensachbearbeiter:in“) zugewiesen. So bleiben Verantwortlichkeiten stabil, auch wenn die Organisation sich ändert.',
        },
        {
          id: 'm7-l2-a3',
          type: 'multi',
          prompt: 'Welche Elemente gehören zum Motivation-Bereich von ArchiMate?',
          options: [
            { id: 'a', text: 'Driver' },
            { id: 'b', text: 'Goal' },
            { id: 'c', text: 'Principle' },
            { id: 'd', text: 'Course of Action' },
          ],
          correct: ['a', 'b', 'c'],
          explanation:
            'Driver, Goal und Principle sind Motivation-Elemente, ebenso Stakeholder und Requirement. Course of Action ist ein Strategie-Element: ein Ansatz, wie eine Capability oder Resource genutzt wird, um ein Ziel zu erreichen.',
        },
        {
          id: 'm7-l2-a4',
          type: 'match',
          prompt: 'Ordne die Elemente aus Implementation & Migration zu.',
          pairs: [
            { id: 'p1', term: 'Work Package', definition: 'Abgegrenzte Arbeit mit Ziel, z. B. ein Projekt' },
            { id: 'p2', term: 'Plateau', definition: 'Relativ stabiler Architekturzustand zu einem Zeitpunkt' },
            { id: 'p3', term: 'Gap', definition: 'Unterschied zwischen zwei Plateaus' },
            { id: 'p4', term: 'Deliverable', definition: 'Präzise definiertes Ergebnis eines Work Package' },
          ],
          explanation:
            'Mit Plateaus beschreibst du Ist-, Übergangs- und Zielzustände. Ein Gap zeigt, was sich zwischen zwei Plateaus ändert, Work Packages und ihre Deliverables setzen die Änderung um.',
        },
        {
          id: 'm7-l2-a5',
          type: 'single',
          prompt: 'Was ist ein Business Service in ArchiMate?',
          options: [
            { id: 'a', text: 'Ein IT-System, das Geschäftsfunktionen bereitstellt' },
            { id: 'b', text: 'Extern sichtbares Verhalten mit Mehrwert für die Nutzer:innen, unabhängig davon, wie es erbracht wird' },
            { id: 'c', text: 'Eine Organisationseinheit, die Kund:innen betreut' },
            { id: 'd', text: 'Eine Folge von Aktivitäten mit definiertem Ergebnis' },
          ],
          correct: 'b',
          explanation:
            'Ein Service beschreibt, was nach außen angeboten wird – nicht, wie. Die Folge von Aktivitäten ist der Business Process, der den Service realisiert. Ein IT-System wäre eine Application Component.',
        },
        {
          id: 'm7-l2-a6',
          type: 'multi',
          prompt: 'Welche Elemente gehören zum Technology Layer?',
          options: [
            { id: 'a', text: 'Node' },
            { id: 'b', text: 'Device' },
            { id: 'c', text: 'Data Object' },
            { id: 'd', text: 'Technology Service' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            'Node, Device und Technology Service sind Technology-Elemente. Das Data Object gehört zum Application Layer – im Technology Layer entspricht ihm das Artifact, etwa eine Datei oder ein Datenbankschema.',
        },
      ],
    },
    {
      id: 'm7-l3',
      kind: 'lesson',
      title: 'Beziehungen',
      tasks: [
        {
          id: 'm7-l3-a1',
          type: 'match',
          prompt: 'Ordne jeder Beziehung ihre Bedeutung zu.',
          pairs: [
            { id: 'p1', term: 'Serving', definition: 'Ein Element stellt seine Funktionalität einem anderen bereit' },
            { id: 'p2', term: 'Realization', definition: 'Ein Element setzt ein abstrakteres konkret um' },
            { id: 'p3', term: 'Assignment', definition: 'Zuweisung von Verantwortung oder Ausführung' },
            { id: 'p4', term: 'Triggering', definition: 'Zeitliche oder kausale Abfolge zwischen Verhalten' },
          ],
          explanation:
            'Serving ist eine Abhängigkeitsbeziehung, Realization und Assignment sind strukturell, Triggering ist dynamisch. Die Bedeutung entscheidet, welche Beziehung du wählst – nicht die Optik im Diagramm.',
        },
        {
          id: 'm7-l3-a2',
          type: 'single',
          prompt: 'Welche Richtung ist bei „serving“ korrekt?',
          options: [
            { id: 'a', text: 'Application Service —serving→ Business Process' },
            { id: 'b', text: 'Business Process —serving→ Application Service' },
            { id: 'c', text: 'Business Process —serving→ Application Component' },
            { id: 'd', text: 'Die Richtung ist bei serving beliebig.' },
          ],
          correct: 'a',
          explanation:
            'Serving zeigt vom Anbieter zum Nutzer. Der Application Service unterstützt den Business Process, also zeigt die Beziehung vom Service auf den Prozess.',
        },
        {
          id: 'm7-l3-a3',
          type: 'single',
          prompt: 'Wie hängen Data Object und Business Object korrekt zusammen?',
          options: [
            { id: 'a', text: 'Data Object —access→ Business Object' },
            { id: 'b', text: 'Data Object —realization→ Business Object' },
            { id: 'c', text: 'Business Object —composition→ Data Object' },
            { id: 'd', text: 'Business Object —serving→ Data Object' },
          ],
          correct: 'b',
          explanation:
            'Das Data Object ist die IT-Repräsentation des fachlichen Business Objects und realisiert es. Access verbindet dagegen Verhalten mit passiver Struktur, z. B. ein Prozess liest ein Business Object.',
        },
        {
          id: 'm7-l3-a4',
          type: 'multi',
          prompt: 'Welche Beziehungen zählen zu den strukturellen Beziehungen?',
          options: [
            { id: 'a', text: 'Composition' },
            { id: 'b', text: 'Aggregation' },
            { id: 'c', text: 'Flow' },
            { id: 'd', text: 'Influence' },
          ],
          correct: ['a', 'b'],
          explanation:
            'Strukturell sind Composition, Aggregation, Assignment und Realization. Flow ist eine dynamische Beziehung, Influence gehört wie Serving, Access und Association zu den Abhängigkeitsbeziehungen.',
        },
        {
          id: 'm7-l3-a5',
          type: 'single',
          prompt: 'Ein Teil kann ohne das Ganze nicht existieren. Welche Beziehung passt?',
          options: [
            { id: 'a', text: 'Aggregation' },
            { id: 'b', text: 'Composition' },
            { id: 'c', text: 'Association' },
            { id: 'd', text: 'Specialization' },
          ],
          correct: 'b',
          explanation:
            'Bei Composition existiert das Teil nur als Teil des Ganzen. Bei Aggregation kann es auch ohne das Ganze bestehen oder zu mehreren Ganzen gehören. Specialization drückt dagegen „ist eine Art von“ aus.',
        },
        {
          id: 'm7-l3-a6',
          type: 'order',
          prompt:
            'Typische Realisierungskette: Ordne vom Code bis zum Prozess, wobei jedes Element dem nächsten zuarbeitet.',
          items: [
            { id: 'a', text: 'Artifact (z. B. deploybares JAR)' },
            { id: 'b', text: 'Application Component' },
            { id: 'c', text: 'Application Service' },
            { id: 'd', text: 'Business Process' },
          ],
          explanation:
            'Das Artifact realisiert die Application Component, die Component realisiert den Application Service, und der Service dient (serving) dem Business Process.',
        },
      ],
    },
  ],
  case: {
    id: 'm7-fall',
    kind: 'case',
    title: 'Schadenmeldung modellieren',
    briefing:
      'Dr. Jana Brinkmann bittet dich, die Online-Schadenmeldung in ArchiMate zu modellieren. Kund:innen melden einen Schaden über Mein Westlicht, das Schadenportal nimmt die Meldung an und die Fachabteilung von Tobias Yilmaz bearbeitet sie. Das Modell soll zeigen, wie die Strategie-Vorgabe „Schadenmeldung in 24 h reguliert“ von der IT unterstützt wird.',
    tasks: [
      {
        id: 'm7-fall-a1',
        type: 'sort',
        prompt: 'Welches ArchiMate-Element passt zu welchem Begriff aus dem Fall?',
        categories: [
          { id: 'ba', text: 'Business Actor' },
          { id: 'bp', text: 'Business Process' },
          { id: 'ac', text: 'Application Component' },
          { id: 'bo', text: 'Business Object' },
        ],
        items: [
          { id: 'i1', text: 'Kund:in', category: 'ba' },
          { id: 'i2', text: 'Schaden regulieren', category: 'bp' },
          { id: 'i3', text: 'Schadenportal', category: 'ac' },
          { id: 'i4', text: 'Mein Westlicht', category: 'ac' },
          { id: 'i5', text: 'Schadenmeldung', category: 'bo' },
        ],
        explanation:
          'Die Kund:in handelt (Actor), „Schaden regulieren“ ist eine Abfolge von Tätigkeiten (Process). Schadenportal und Mein Westlicht sind Anwendungen (Components), die Schadenmeldung ist das fachliche Objekt, das bearbeitet wird.',
      },
      {
        id: 'm7-fall-a2',
        type: 'order',
        prompt:
          'Ordne die Kette von der Kund:in bis zur Infrastruktur. Jedes Element ist mit dem vorigen über serving oder realization verbunden.',
        items: [
          { id: 'a', text: 'Business Actor „Kund:in“' },
          { id: 'b', text: 'Business Service „Schaden melden“' },
          { id: 'c', text: 'Business Process „Schadenmeldung bearbeiten“' },
          { id: 'd', text: 'Application Service „Schadenerfassung“' },
          { id: 'e', text: 'Application Component „Schadenportal“' },
          { id: 'f', text: 'Technology Service „Container-Plattform“' },
        ],
        explanation:
          'Der Business Service dient der Kund:in und wird vom Prozess realisiert. Den Prozess unterstützt ein Application Service, den das Schadenportal realisiert. Das Schadenportal wiederum nutzt den Technology Service der Kubernetes-Plattform.',
      },
      {
        id: 'm7-fall-a3',
        type: 'single',
        prompt: 'Wie modellierst du die Kubernetes-Umgebung, auf der das Schadenportal läuft, am besten?',
        options: [
          { id: 'a', text: 'Als Application Component „Kubernetes“' },
          { id: 'b', text: 'Als Node bzw. System Software im Technology Layer' },
          { id: 'c', text: 'Als Business Object „Cluster“' },
          { id: 'd', text: 'Als Capability „Container-Betrieb“' },
        ],
        correct: 'b',
        explanation:
          'Ausführungsumgebungen gehören in den Technology Layer: der Cluster als Node, Kubernetes selbst als System Software. Fachliche Funktionalität für Nutzer:innen bietet es nicht, daher keine Application Component.',
      },
      {
        id: 'm7-fall-a4',
        type: 'single',
        prompt:
          'Mein Westlicht nutzt eine Funktion des Schadenportals, um Meldungen weiterzugeben. Welche Modellierung ist korrekt?',
        options: [
          { id: 'a', text: 'Application Service „Schadenmeldung annehmen“ (vom Schadenportal realisiert) —serving→ Mein Westlicht' },
          { id: 'b', text: 'Mein Westlicht —serving→ Application Service „Schadenmeldung annehmen“' },
          { id: 'c', text: 'Mein Westlicht —composition→ Schadenportal' },
          { id: 'd', text: 'Schadenportal —specialization→ Mein Westlicht' },
        ],
        correct: 'a',
        explanation:
          'Das Schadenportal ist der Anbieter, also zeigt serving von seinem Service auf den Nutzer Mein Westlicht. Composition wäre falsch, denn beide sind eigenständige Anwendungen. So etwas zeigt typischerweise ein Application Cooperation View.',
      },
      {
        id: 'm7-fall-a5',
        type: 'match',
        prompt: 'Ordne die Aussagen aus dem Fall den Motivation-Elementen zu.',
        pairs: [
          { id: 'p1', term: 'Stakeholder', definition: 'Tobias Yilmaz als Leiter Schaden' },
          { id: 'p2', term: 'Driver', definition: 'Kund:innen erwarten schnelle digitale Abwicklung' },
          { id: 'p3', term: 'Goal', definition: 'Schadenmeldung in 24 h reguliert' },
          { id: 'p4', term: 'Requirement', definition: 'Schadenportal muss Meldungen aus Mein Westlicht annehmen' },
        ],
        explanation:
          'Der Stakeholder hat Interessen, ein Driver ist ein Anlass für Veränderung, ein Goal ein angestrebtes Ziel. Ein Requirement ist eine konkrete Anforderung an das System, um das Ziel zu erreichen.',
      },
      {
        id: 'm7-fall-a6',
        type: 'multi',
        prompt: 'Welche Beziehungen in deinem Modell sind korrekt?',
        options: [
          { id: 'a', text: 'Data Object „Schadendatensatz“ —realization→ Business Object „Schadenmeldung“' },
          { id: 'b', text: 'Business Process „Schadenmeldung bearbeiten“ —access→ Business Object „Schadenmeldung“' },
          { id: 'c', text: 'Business Process „Schadenmeldung bearbeiten“ —realization→ Application Component „Schadenportal“' },
          { id: 'd', text: 'Business Role „Schadensachbearbeiter:in“ —assignment→ Business Process „Schadenmeldung bearbeiten“' },
        ],
        correct: ['a', 'b', 'd'],
        explanation:
          'Das Data Object realisiert das Business Object, der Prozess greift per access darauf zu, und die Role ist dem Prozess zugewiesen. Ein Prozess realisiert aber keine Application Component – umgekehrt dient die Anwendung (über einen Service) dem Prozess.',
      },
    ],
  },
};
