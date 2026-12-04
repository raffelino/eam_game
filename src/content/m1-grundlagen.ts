import type { Module } from '../types';

export const m1: Module = {
  id: 'm1',
  title: 'EAM-Grundlagen',
  summary:
    'Wozu Enterprise Architecture Management dient, wer es braucht und wie Ebenen, Ist, Soll und Roadmap zusammenhängen.',
  lessons: [
    {
      id: 'm1-l1',
      kind: 'lesson',
      title: 'Wozu EAM?',
      tasks: [
        {
          id: 'm1-l1-a1',
          type: 'single',
          prompt: 'Was ist das zentrale Ziel von Enterprise Architecture Management?',
          options: [
            { id: 'a', text: 'Business und IT aufeinander ausrichten und die Veränderung der Landschaft steuern' },
            { id: 'b', text: 'Den Quellcode aller Anwendungen einheitlich dokumentieren' },
            { id: 'c', text: 'Den IT-Betrieb rund um die Uhr überwachen' },
            { id: 'd', text: 'Einzelne Projekte termingerecht abschließen' },
          ],
          correct: 'a',
          explanation:
            'EAM schafft den Gesamtblick auf Geschäft und IT und lenkt deren Weiterentwicklung. Code-Doku, Betrieb und Projektsteuerung sind wichtig, aber eigene Disziplinen.',
        },
        {
          id: 'm1-l1-a2',
          type: 'multi',
          prompt: 'Welche Ziele verfolgt EAM typischerweise? Wähle alle zutreffenden.',
          options: [
            { id: 'a', text: 'Transparenz über die Anwendungslandschaft schaffen' },
            { id: 'b', text: 'Komplexität und Redundanzen abbauen' },
            { id: 'c', text: 'Investitionen an der Unternehmensstrategie ausrichten' },
            { id: 'd', text: 'Unit-Tests einzelner Anwendungen reviewen' },
          ],
          correct: ['a', 'b', 'c'],
          explanation:
            'Transparenz ist die Grundlage, Komplexitätsabbau und strategische Steuerung sind der Nutzen. Unit-Tests gehören in die Softwareentwicklung, nicht ins EAM.',
        },
        {
          id: 'm1-l1-a3',
          type: 'match',
          prompt: 'Ordne jedem Stakeholder sein typisches Interesse an EAM zu.',
          pairs: [
            { id: 'p1', term: 'CIO', definition: 'IT-Kosten und Investitionen strategisch steuern' },
            { id: 'p2', term: 'Fachbereich', definition: 'Geschäftsziele mit passender IT-Unterstützung erreichen' },
            { id: 'p3', term: 'Projektleitung', definition: 'Vorgaben und Abhängigkeiten für das Vorhaben kennen' },
            { id: 'p4', term: 'Solution Architect', definition: 'Lösung passend zu Standards und Zielbild entwerfen' },
          ],
          explanation:
            'EAM liefert jedem Stakeholder eine andere Sicht auf dieselbe Landschaft. Wer diese Interessen kennt, kann Architekturergebnisse passend aufbereiten.',
        },
        {
          id: 'm1-l1-a4',
          type: 'single',
          prompt: 'Was bedeutet „Business-IT-Alignment“?',
          options: [
            { id: 'a', text: 'Die IT richtet sich an den Zielen und Fähigkeiten des Geschäfts aus' },
            { id: 'b', text: 'Fachbereich und IT nutzen dieselben Büroräume' },
            { id: 'c', text: 'Die IT entscheidet allein über die Geschäftsstrategie' },
            { id: 'd', text: 'Alle Anwendungen laufen auf derselben Plattform' },
          ],
          correct: 'a',
          explanation:
            'Alignment heißt, dass IT-Entscheidungen nachvollziehbar zur Strategie beitragen. Gutes EAM zeigt außerdem, wo IT neue Geschäftsmöglichkeiten eröffnet, es wirkt also in beide Richtungen.',
        },
        {
          id: 'm1-l1-a5',
          type: 'sort',
          prompt: 'Ist das eine typische EAM-Fragestellung oder eher ein Thema für Projekt, Betrieb oder Entwicklung?',
          categories: [
            { id: 'eam', text: 'EAM-Fragestellung' },
            { id: 'other', text: 'Projekt, Betrieb oder Entwicklung' },
          ],
          items: [
            { id: 'i1', text: 'Welche Anwendungen unterstützen den Vertrieb?', category: 'eam' },
            { id: 'i2', text: 'Wo betreiben wir redundante Systeme?', category: 'eam' },
            { id: 'i3', text: 'Welche Technologien verlieren bald den Hersteller-Support?', category: 'eam' },
            { id: 'i4', text: 'Wann läuft das nächste Server-Patching?', category: 'other' },
            { id: 'i5', text: 'In welcher Klasse steckt die Tariflogik?', category: 'other' },
            { id: 'i6', text: 'Wer behebt den Fehler aus Ticket 4711?', category: 'other' },
          ],
          explanation:
            'EAM-Fragen betreffen die Landschaft als Ganzes und ihre Entwicklung über Jahre. Operative Fragen zu einzelnen Servern, Klassen oder Tickets klären Betrieb und Entwicklung.',
        },
        {
          id: 'm1-l1-a6',
          type: 'single',
          prompt: 'Der Vorstand fragt: „Was passiert, wenn wir System X abschalten?“ Was brauchst du, um seriös zu antworten?',
          options: [
            { id: 'a', text: 'Dokumentierte Abhängigkeiten zwischen Anwendungen, Schnittstellen und unterstützten Capabilities' },
            { id: 'b', text: 'Die aktuellen Lizenzkosten von System X' },
            { id: 'c', text: 'Das Benutzerhandbuch von System X' },
            { id: 'd', text: 'Eine Liste der Entwickler:innen von System X' },
          ],
          correct: 'a',
          explanation:
            'Wirkungsanalysen („Impact Analysis“) sind ein Kernnutzen von EAM. Sie funktionieren nur, wenn die Beziehungen in der Landschaft gepflegt sind, nicht nur die Systeme selbst.',
        },
      ],
    },
    {
      id: 'm1-l2',
      kind: 'lesson',
      title: 'Architekturebenen',
      tasks: [
        {
          id: 'm1-l2-a1',
          type: 'sort',
          prompt: 'Ordne die Elemente der richtigen Architekturebene zu.',
          categories: [
            { id: 'bus', text: 'Business' },
            { id: 'dat', text: 'Daten' },
            { id: 'app', text: 'Applikation' },
            { id: 'tec', text: 'Technologie' },
          ],
          items: [
            { id: 'i1', text: 'Geschäftsprozess „Schaden regulieren“', category: 'bus' },
            { id: 'i2', text: 'Organisationseinheit Vertrieb', category: 'bus' },
            { id: 'i3', text: 'Datenmodell „Vertrag mit Deckungen“', category: 'dat' },
            { id: 'i4', text: 'CRM-Anwendung', category: 'app' },
            { id: 'i5', text: 'Schnittstelle zwischen CRM und Bestandssystem', category: 'app' },
            { id: 'i6', text: 'Kubernetes-Cluster', category: 'tec' },
          ],
          explanation:
            'Business beschreibt, was und wer, Daten die Informationen, Applikation die Anwendungen und ihr Zusammenspiel, Technologie die Plattformen darunter. Schnittstellen zwischen Anwendungen werden meist auf der Applikationsebene geführt.',
        },
        {
          id: 'm1-l2-a2',
          type: 'order',
          prompt: 'Bringe die Elemente in eine Reihenfolge von geschäftsnah (oben) bis technisch (unten).',
          items: [
            { id: 'a', text: 'Capability „Schadenmanagement“' },
            { id: 'b', text: 'Geschäftsprozess „Schaden regulieren“' },
            { id: 'c', text: 'Anwendung „Schadenportal“' },
            { id: 'd', text: 'Kubernetes-Cluster im Rechenzentrum' },
          ],
          explanation:
            'Jede Ebene stützt die darüberliegende: Der Server betreibt die Anwendung, die Anwendung unterstützt den Prozess, der Prozess realisiert die Capability. Genau diese Kette macht Wirkungsanalysen möglich.',
        },
        {
          id: 'm1-l2-a3',
          type: 'single',
          prompt: 'Auf welcher Ebene beschreibst du Business Objects wie „Vertrag“ und klärst, wer für sie verantwortlich ist?',
          options: [
            { id: 'a', text: 'Datenarchitektur' },
            { id: 'b', text: 'Technologiearchitektur' },
            { id: 'c', text: 'Applikationsarchitektur' },
            { id: 'd', text: 'Organisationsarchitektur' },
          ],
          correct: 'a',
          explanation:
            'Die Datenarchitektur beschreibt Informationsobjekte, ihre Beziehungen und die Datenhoheit. Welche Anwendung die Daten speichert, ist dann eine Frage der Applikationsebene. Achtung: In ArchiMate (Modul 7) gehört das Business Object zur Business-Schicht, ein Data Object realisiert es.',
        },
        {
          id: 'm1-l2-a4',
          type: 'match',
          prompt: 'Ordne jeder Ebene ihre Leitfrage zu.',
          pairs: [
            { id: 'p1', term: 'Business', definition: 'Was tut das Unternehmen und wer tut es?' },
            { id: 'p2', term: 'Daten', definition: 'Welche Informationen gibt es und wer verantwortet sie?' },
            { id: 'p3', term: 'Applikation', definition: 'Welche Anwendungen unterstützen das Geschäft?' },
            { id: 'p4', term: 'Technologie', definition: 'Auf welchen Plattformen laufen die Anwendungen?' },
          ],
          explanation:
            'Diese vier Ebenen finden sich in TOGAF als Business, Data, Application und Technology Architecture. Daten und Applikation fasst TOGAF zu den Information Systems Architectures zusammen.',
        },
        {
          id: 'm1-l2-a5',
          type: 'multi',
          prompt: 'Welche Elemente gehören zur Technologieebene?',
          options: [
            { id: 'a', text: 'Oracle-Datenbankserver' },
            { id: 'b', text: 'Kubernetes-Cluster' },
            { id: 'c', text: 'Anwendung „Schadenportal“' },
            { id: 'd', text: 'Organisationseinheit Vertrieb' },
          ],
          correct: ['a', 'b'],
          explanation:
            'Server, Datenbanksysteme, Netze und Plattformen bilden die Technologieebene. Das Schadenportal ist eine Anwendung, der Vertrieb eine Organisationseinheit auf Business-Ebene.',
        },
        {
          id: 'm1-l2-a6',
          type: 'single',
          prompt: 'Warum betrachtet EAM die Ebenen gemeinsam statt jede für sich?',
          options: [
            { id: 'a', text: 'Um Abhängigkeiten über Ebenen hinweg sichtbar zu machen' },
            { id: 'b', text: 'Weil jede Ebene sonst ein eigenes Tool bräuchte' },
            { id: 'c', text: 'Weil die Ebenen eigentlich dasselbe beschreiben' },
            { id: 'd', text: 'Damit nur ein Team für alle Ebenen zuständig ist' },
          ],
          correct: 'a',
          explanation:
            'Erst die Verbindung zeigt, welcher Geschäftsprozess leidet, wenn eine Plattform ausfällt oder abgelöst wird. Spezialist:innen für einzelne Ebenen gibt es trotzdem, EAM verknüpft ihre Sichten.',
        },
      ],
    },
    {
      id: 'm1-l3',
      kind: 'lesson',
      title: 'Ist, Soll, Roadmap',
      tasks: [
        {
          id: 'm1-l3-a1',
          type: 'single',
          prompt: 'Was beschreibt die Soll-Architektur?',
          options: [
            { id: 'a', text: 'Den angestrebten Zielzustand, abgeleitet aus der Strategie' },
            { id: 'b', text: 'Die heute produktiv laufende Landschaft' },
            { id: 'c', text: 'Den Projektplan für das nächste Release' },
            { id: 'd', text: 'Die Wunschliste einzelner Fachbereiche' },
          ],
          correct: 'a',
          explanation:
            'Die Soll-Architektur (Target Architecture) zeigt, wie die Landschaft aussehen soll, damit sie die Strategie trägt. Sie ist bewusst abgestimmt und nicht die Summe einzelner Wünsche.',
        },
        {
          id: 'm1-l3-a2',
          type: 'order',
          prompt: 'Bringe die Schritte einer Architekturplanung in die richtige Reihenfolge.',
          items: [
            { id: 'a', text: 'Strategische Ziele klären' },
            { id: 'b', text: 'Ist- und Soll-Architektur beschreiben' },
            { id: 'c', text: 'Lücken zwischen Ist und Soll analysieren' },
            { id: 'd', text: 'Roadmap mit Übergangsarchitekturen planen' },
            { id: 'e', text: 'Umsetzung in Projekten begleiten' },
          ],
          explanation:
            'Ohne Ziele gibt es kein sinnvolles Soll, ohne Gap-Analyse keine fundierte Roadmap. In der Praxis wird der Zyklus regelmäßig wiederholt, weil sich Strategie und Landschaft ändern.',
        },
        {
          id: 'm1-l3-a3',
          type: 'match',
          prompt: 'Ordne die Architekturdisziplinen ihrem Betrachtungsgegenstand zu.',
          pairs: [
            { id: 'p1', term: 'Enterprise Architecture', definition: 'Gesamte Unternehmenslandschaft über alle Ebenen' },
            { id: 'p2', term: 'Solution Architecture', definition: 'Konkrete Lösung für ein Vorhaben oder Projekt' },
            { id: 'p3', term: 'Software Architecture', definition: 'Interne Struktur einer einzelnen Anwendung' },
          ],
          explanation:
            'Die Disziplinen unterscheiden sich vor allem in Reichweite und Detailtiefe. Enterprise Architects setzen den Rahmen, Solution und Software Architects füllen ihn für ihr Vorhaben aus.',
        },
        {
          id: 'm1-l3-a4',
          type: 'single',
          prompt: 'Was ist eine Übergangsarchitektur (Transition Architecture)?',
          options: [
            { id: 'a', text: 'Ein stabiler Zwischenzustand auf dem Weg vom Ist zum Soll' },
            { id: 'b', text: 'Eine provisorische Lösung, die nach dem Go-live verworfen wird' },
            { id: 'c', text: 'Die Architektur während einer Datenmigration am Wochenende' },
            { id: 'd', text: 'Ein anderer Name für die Soll-Architektur' },
          ],
          correct: 'a',
          explanation:
            'Große Umbauten gelingen selten in einem Schritt. Übergangsarchitekturen sind betreibbare Etappen, die schon Nutzen stiften und die Roadmap strukturieren.',
        },
        {
          id: 'm1-l3-a5',
          type: 'multi',
          prompt: 'Welche davon sind typische EAM-Artefakte?',
          options: [
            { id: 'a', text: 'Capability Map' },
            { id: 'b', text: 'Anwendungslandkarte (Bebauungsplan)' },
            { id: 'c', text: 'Architektur-Roadmap' },
            { id: 'd', text: 'Klassendiagramm einer Anwendung' },
          ],
          correct: ['a', 'b', 'c'],
          explanation:
            'Capability Map, Bebauungsplan und Roadmap zeigen die Landschaft auf Unternehmensebene. Klassendiagramme beschreiben das Innere einer Anwendung und gehören zur Softwarearchitektur.',
        },
        {
          id: 'm1-l3-a6',
          type: 'sort',
          prompt: 'Welche Frage beantwortet das Artefakt: Ist, Soll oder Weg dorthin?',
          categories: [
            { id: 'ist', text: 'Was haben wir? (Ist)' },
            { id: 'soll', text: 'Wo wollen wir hin? (Soll)' },
            { id: 'weg', text: 'Wie kommen wir hin? (Roadmap)' },
          ],
          items: [
            { id: 'i1', text: 'Inventar aller produktiven Anwendungen', category: 'ist' },
            { id: 'i2', text: 'Aktuelle Schnittstellenübersicht', category: 'ist' },
            { id: 'i3', text: 'Zielbild der Anwendungslandschaft 2030', category: 'soll' },
            { id: 'i4', text: 'Festgelegte Zielplattformen je Domäne', category: 'soll' },
            { id: 'i5', text: 'Ablösetermine je Altsystem', category: 'weg' },
            { id: 'i6', text: 'Migrationsetappen über drei Jahre', category: 'weg' },
          ],
          explanation:
            'Ist, Soll und Roadmap gehören zusammen: Erst der Vergleich von Ist und Soll zeigt die Lücken, die die Roadmap in zeitliche Etappen übersetzt.',
        },
      ],
    },
  ],
  case: {
    id: 'm1-fall',
    kind: 'case',
    title: 'Dein erster Auftrag',
    briefing:
      'Du bist neu im EA-Team von Dr. Jana Brinkmann. CIO Martin Kessler will wissen, wie die IT-Landschaft die Strategie „Digital zuerst“ trägt und wo sich 15 % IT-Kosten sparen lassen. Gleichzeitig fragt Schadenleiter Tobias Yilmaz, warum sein Projekt plötzlich Vorgaben vom EA-Team bekommt.',
    tasks: [
      {
        id: 'm1-fall-a1',
        type: 'single',
        prompt: 'Kessler will Einsparpotenziale sehen. Womit beginnst du?',
        options: [
          { id: 'a', text: 'Mit einer transparenten Ist-Landschaft: Anwendungen, Kosten, Abhängigkeiten' },
          { id: 'b', text: 'Mit einer Ausschreibung für ein neues Bestandssystem' },
          { id: 'c', text: 'Mit der Abschaltung von TARIFIX' },
          { id: 'd', text: 'Mit einem Zielbild ohne Blick auf die heutige Landschaft' },
        ],
        correct: 'a',
        explanation:
          'Sparpotenziale wie Redundanzen oder teure Altsysteme erkennt man erst, wenn das Ist bekannt ist. Vorschnelle Einzelmaßnahmen riskieren, Abhängigkeiten zu übersehen.',
      },
      {
        id: 'm1-fall-a2',
        type: 'sort',
        prompt: 'Ordne Elemente aus der Westlicht-Landschaft den Architekturebenen zu.',
        categories: [
          { id: 'bus', text: 'Business' },
          { id: 'dat', text: 'Daten' },
          { id: 'app', text: 'Applikation' },
          { id: 'tec', text: 'Technologie' },
        ],
        items: [
          { id: 'i1', text: 'Schadenregulierung', category: 'bus' },
          { id: 'i2', text: 'Partnerdaten (Kund:innen, Vermittler)', category: 'dat' },
          { id: 'i3', text: 'KOPS', category: 'app' },
          { id: 'i4', text: 'Mein Westlicht', category: 'app' },
          { id: 'i5', text: 'Host (Mainframe)', category: 'tec' },
          { id: 'i6', text: 'Kubernetes-Plattform', category: 'tec' },
        ],
        explanation:
          'KOPS ist die Anwendung, der Host die Plattform darunter. Diese Trennung ist wichtig: Das Strategieziel „Ende des Host-Betriebs“ betrifft die Technologie, erzwingt aber Entscheidungen für alle Anwendungen darauf.',
      },
      {
        id: 'm1-fall-a3',
        type: 'match',
        prompt: 'Welches Anliegen hat welche Person bei Westlicht vor allem?',
        pairs: [
          { id: 'p1', term: 'Martin Kessler (CIO)', definition: 'IT-Kosten um 15 % senken, Host bis 2029 abschalten' },
          { id: 'p2', term: 'Tobias Yilmaz', definition: 'Schadenmeldungen innerhalb von 24 h regulieren' },
          { id: 'p3', term: 'Sabine Ort', definition: 'Online-Abschluss in allen Sachsparten ermöglichen' },
          { id: 'p4', term: 'Dr. Jana Brinkmann', definition: 'Zielbild und Roadmap für die ganze Landschaft' },
        ],
        explanation:
          'Jedes Strategieziel hat eine:n Hauptbetroffene:n. Wer diese Interessen kennt, kann Architekturvorschläge so formulieren, dass sie bei der richtigen Person ankommen.',
      },
      {
        id: 'm1-fall-a4',
        type: 'single',
        prompt: 'Welche Aussage beschreibt die Soll-Architektur?',
        options: [
          { id: 'a', text: 'Die Bestandsführung Kfz und Sach läuft 2029 nicht mehr auf dem Host' },
          { id: 'b', text: 'KOPS läuft seit 1994 in COBOL auf dem Host' },
          { id: 'c', text: 'Zuerst wird eine Pilotsparte aus KOPS migriert' },
          { id: 'd', text: 'TARIFIX ist fehleranfällig' },
        ],
        correct: 'a',
        explanation:
          'Das Soll beschreibt den Zielzustand. „KOPS seit 1994“ und „TARIFIX fehleranfällig“ sind Ist-Befunde, die Pilotsparte ist ein Roadmap-Schritt auf dem Weg dorthin.',
      },
      {
        id: 'm1-fall-a5',
        type: 'order',
        prompt: 'Skizziere die Roadmap für den Host-Ausstieg der Bestandsführung. Bringe die Schritte in Reihenfolge.',
        items: [
          { id: 'a', text: 'Funktionen und Schnittstellen von KOPS erheben' },
          { id: 'b', text: 'Zielplattform für die Bestandsführung festlegen' },
          { id: 'c', text: 'Pilotsparte migrieren' },
          { id: 'd', text: 'Restliche Sparten migrieren' },
          { id: 'e', text: 'KOPS und Host-Betrieb abschalten' },
        ],
        explanation:
          'Ohne vollständiges Ist drohen vergessene Schnittstellen. Der Pilot ist eine Übergangsarchitektur: KOPS und neue Plattform laufen eine Zeit parallel, bevor der Host abgeschaltet wird.',
      },
      {
        id: 'm1-fall-a6',
        type: 'multi',
        prompt: 'Welche Vorgaben für das Schadenportal-Projekt sind typische EA-Themen?',
        options: [
          { id: 'a', text: 'Partnerdaten über die vereinbarte Schnittstelle beziehen statt eigene Kopie pflegen' },
          { id: 'b', text: 'Keine neuen Abhängigkeiten zum Host schaffen' },
          { id: 'c', text: 'Welches Logging-Framework im Java-Code genutzt wird' },
          { id: 'd', text: 'Namenskonventionen für Java-Klassen' },
        ],
        correct: ['a', 'b'],
        explanation:
          'EA-Vorgaben sichern, dass das Projekt zur Gesamtlandschaft und zur Strategie passt. Framework- und Code-Entscheidungen bleiben bei Solution und Software Architects des Projekts.',
      },
    ],
  },
};
