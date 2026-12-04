import type { Module } from '../types';

export const m2: Module = {
  id: 'm2',
  title: 'Business Capabilities',
  summary:
    'Was Business Capabilities sind, wie man eine Capability Map aufbaut und mit Heatmaps Investitionen plant.',
  lessons: [
    {
      id: 'm2-l1',
      kind: 'lesson',
      title: 'Was ist eine Capability?',
      tasks: [
        {
          id: 'm2-l1-a1',
          type: 'single',
          prompt: 'Was beschreibt eine Business Capability?',
          options: [
            { id: 'a', text: 'Was ein Unternehmen können muss, unabhängig davon, wie und von wem es umgesetzt wird' },
            { id: 'b', text: 'Die Schrittfolge, in der eine Aufgabe erledigt wird' },
            { id: 'c', text: 'Eine Abteilung mit eigener Kostenstelle' },
            { id: 'd', text: 'Den Funktionsumfang einer Anwendung' },
          ],
          correct: 'a',
          explanation:
            'Capabilities beschreiben das WAS, Prozesse das WIE, Organisationseinheiten das WER, Anwendungen das WOMIT. Diese Trennung macht Capabilities zur stabilen Planungsbasis.',
        },
        {
          id: 'm2-l1-a2',
          type: 'multi',
          prompt: 'Welche Eigenschaften hat eine gut geschnittene Capability?',
          options: [
            { id: 'a', text: 'Sie bleibt über Jahre stabil' },
            { id: 'b', text: 'Sie ist unabhängig von der Aufbauorganisation' },
            { id: 'c', text: 'Sie ist unabhängig von der eingesetzten IT' },
            { id: 'd', text: 'Sie beschreibt die Reihenfolge der Arbeitsschritte' },
          ],
          correct: ['a', 'b', 'c'],
          explanation:
            'Ein Versicherer muss Schäden regulieren, egal ob mit Papier, Host oder Cloud und egal in welcher Abteilung. Die Reihenfolge von Arbeitsschritten ist Sache des Prozessmodells.',
        },
        {
          id: 'm2-l1-a3',
          type: 'sort',
          prompt: 'Capability, Prozess, Organisationseinheit oder Anwendung? Sortiere ein.',
          categories: [
            { id: 'cap', text: 'Capability' },
            { id: 'pro', text: 'Prozess' },
            { id: 'org', text: 'Organisationseinheit' },
            { id: 'app', text: 'Anwendung' },
          ],
          items: [
            { id: 'i1', text: 'Schadenmanagement', category: 'cap' },
            { id: 'i2', text: 'Inkasso', category: 'cap' },
            { id: 'i3', text: 'Schaden melden, prüfen und auszahlen', category: 'pro' },
            { id: 'i4', text: 'Abteilung Schaden Kfz', category: 'org' },
            { id: 'i5', text: 'Schadenportal', category: 'app' },
            { id: 'i6', text: 'Beitragsrechnung erstellen und versenden', category: 'pro' },
          ],
          explanation:
            'Prozesse erkennt man an Verben und Abläufen, Capabilities an Substantiven ohne Ablauf. Organisationseinheiten und Anwendungen sind konkrete Umsetzungen, die sich häufiger ändern.',
        },
        {
          id: 'm2-l1-a4',
          type: 'single',
          prompt: 'Der Vertrieb wird reorganisiert. Was passiert mit der Capability Map?',
          options: [
            { id: 'a', text: 'Sie bleibt weitgehend gleich, nur die Zuordnung der Organisation ändert sich' },
            { id: 'b', text: 'Sie muss komplett neu erstellt werden' },
            { id: 'c', text: 'Die Capabilities werden nach den neuen Abteilungen umbenannt' },
            { id: 'd', text: 'Sie wird durch das neue Organigramm ersetzt' },
          ],
          correct: 'a',
          explanation:
            'Gerade weil Capabilities organisationsunabhängig sind, überstehen sie Umbauten. Deshalb eignen sie sich als langfristiger Anker für Planung und Investitionen.',
        },
        {
          id: 'm2-l1-a5',
          type: 'match',
          prompt: 'Ordne jedem Begriff die Frage zu, die er beantwortet.',
          pairs: [
            { id: 'p1', term: 'Capability', definition: 'Was muss das Unternehmen können?' },
            { id: 'p2', term: 'Prozess', definition: 'Wie läuft die Arbeit Schritt für Schritt ab?' },
            { id: 'p3', term: 'Organisationseinheit', definition: 'Wer ist verantwortlich?' },
            { id: 'p4', term: 'Anwendung', definition: 'Womit wird die Arbeit IT-gestützt erledigt?' },
          ],
          explanation:
            'Die vier Sichten ergänzen sich. Verknüpft man sie, sieht man etwa, welche Anwendungen und Teams eine Capability tragen.',
        },
        {
          id: 'm2-l1-a6',
          type: 'single',
          prompt: 'Wie stehen Capabilities und Anwendungen zueinander?',
          options: [
            { id: 'a', text: 'n:m – eine Capability kann von mehreren Anwendungen unterstützt werden und umgekehrt' },
            { id: 'b', text: '1:1 – jede Capability hat genau eine Anwendung' },
            { id: 'c', text: '1:n – eine Anwendung gehört immer zu genau einer Capability' },
            { id: 'd', text: 'Gar nicht – Capabilities sind rein fachlich' },
          ],
          correct: 'a',
          explanation:
            'Ein Bestandssystem unterstützt oft mehrere Capabilities, und eine Capability wird oft von mehreren Systemen getragen. Genau diese Zuordnung macht Lücken und Redundanzen sichtbar.',
        },
      ],
    },
    {
      id: 'm2-l2',
      kind: 'lesson',
      title: 'Die Capability Map',
      tasks: [
        {
          id: 'm2-l2-a1',
          type: 'single',
          prompt: 'Welcher Name ist am besten für eine Capability geeignet?',
          options: [
            { id: 'a', text: 'Schadenmanagement' },
            { id: 'b', text: 'Schaden im Schadenportal erfassen' },
            { id: 'c', text: 'Abteilung Schaden' },
            { id: 'd', text: 'Schadenmodul des Bestandssystems' },
          ],
          correct: 'a',
          explanation:
            'Capabilities werden fachlich und substantivisch benannt, ohne Bezug auf System oder Abteilung. „Erfassen im Schadenportal“ beschreibt einen Prozessschritt mit Systembezug.',
        },
        {
          id: 'm2-l2-a2',
          type: 'multi',
          prompt: 'Welche Einträge sind sinnvoll benannte Capabilities?',
          options: [
            { id: 'a', text: 'Vertragsverwaltung' },
            { id: 'b', text: 'Partnermanagement' },
            { id: 'c', text: 'Kampagne im CRM anlegen' },
            { id: 'd', text: 'Inkasso' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            '„Kampagne im CRM anlegen“ ist eine Tätigkeit mit Systembezug. Die dahinterliegende Capability wäre etwa „Kampagnenmanagement“.',
        },
        {
          id: 'm2-l2-a3',
          type: 'order',
          prompt: 'Bringe die Schritte zum Aufbau einer Capability Map in eine sinnvolle Reihenfolge.',
          items: [
            { id: 'a', text: 'Zweck und Umfang der Map klären' },
            { id: 'b', text: 'Branchen-Referenzmodell als Startpunkt sichten' },
            { id: 'c', text: 'L1-Capabilities festlegen' },
            { id: 'd', text: 'Auf L2 und L3 verfeinern' },
            { id: 'e', text: 'Mit Fachbereichen validieren und abstimmen' },
          ],
          explanation:
            'Referenzmodelle sparen Zeit, müssen aber an das eigene Unternehmen angepasst werden. Ohne Abstimmung mit den Fachbereichen bleibt die Map ein IT-Dokument ohne Akzeptanz.',
        },
        {
          id: 'm2-l2-a4',
          type: 'sort',
          prompt: 'Unter welche L1-Capability gehört die L2-Capability?',
          categories: [
            { id: 'sch', text: 'Schadenmanagement' },
            { id: 'ver', text: 'Vertrieb' },
            { id: 'ink', text: 'Inkasso' },
          ],
          items: [
            { id: 'i1', text: 'Schadenaufnahme', category: 'sch' },
            { id: 'i2', text: 'Schadenregulierung', category: 'sch' },
            { id: 'i3', text: 'Kampagnenmanagement', category: 'ver' },
            { id: 'i4', text: 'Angebotserstellung', category: 'ver' },
            { id: 'i5', text: 'Beitragseinzug', category: 'ink' },
            { id: 'i6', text: 'Mahnwesen', category: 'ink' },
          ],
          explanation:
            'Jede L2-Capability hat genau ein L1-Elternteil, so entsteht eine überschneidungsfreie Hierarchie. Die genaue Zuordnung kann je Unternehmen leicht variieren, wichtig ist die Konsistenz.',
        },
        {
          id: 'm2-l2-a5',
          type: 'single',
          prompt: 'Was ist typisch für die oberste Ebene (L1) einer Capability Map?',
          options: [
            { id: 'a', text: 'Wenige grobe Bereiche, die das ganze Unternehmen auf einer Seite zeigen' },
            { id: 'b', text: 'Hunderte feingranulare Funktionen' },
            { id: 'c', text: 'Je ein Eintrag pro Abteilung' },
            { id: 'd', text: 'Je ein Eintrag pro Anwendung' },
          ],
          correct: 'a',
          explanation:
            'L1 dient der Kommunikation mit dem Management, L2 und L3 der Detailanalyse. Eine Map, die auf L1 nicht auf eine Seite passt, ist meist zu fein geschnitten.',
        },
        {
          id: 'm2-l2-a6',
          type: 'match',
          prompt: 'Ordne die Versicherungs-Capabilities ihrem Inhalt zu.',
          pairs: [
            { id: 'p1', term: 'Produktmanagement', definition: 'Produkte und Tarife entwickeln und pflegen' },
            { id: 'p2', term: 'Bestandsführung', definition: 'Verträge über die gesamte Laufzeit verwalten' },
            { id: 'p3', term: 'Inkasso', definition: 'Beiträge einziehen und Zahlungen verbuchen' },
            { id: 'p4', term: 'Partnermanagement', definition: 'Daten zu Kund:innen und Vermittlern pflegen' },
          ],
          explanation:
            'Diese Capabilities finden sich in fast jeder Versicherungs-Capability-Map. Ergänzt werden sie meist um Vertrieb, Schadenmanagement sowie Querschnitt wie Finanzen und Risikomanagement.',
        },
      ],
    },
    {
      id: 'm2-l3',
      kind: 'lesson',
      title: 'Heatmaps & Planung',
      tasks: [
        {
          id: 'm2-l3-a1',
          type: 'match',
          prompt: 'Ordne die Begriffe ihrer Bedeutung zu.',
          pairs: [
            { id: 'p1', term: 'Heatmap', definition: 'Capability Map, farbig nach einer Bewertung eingefärbt' },
            { id: 'p2', term: 'Strategische Bedeutung', definition: 'Wie wichtig die Capability für die Strategie ist' },
            { id: 'p3', term: 'Reifegrad', definition: 'Wie gut die Capability heute umgesetzt ist' },
            { id: 'p4', term: 'Capability-based Planning', definition: 'Investitionen an Capabilities statt an Projekten ausrichten' },
          ],
          explanation:
            'Heatmaps machen Bewertungen auf einen Blick sichtbar. Legt man zwei Bewertungen nebeneinander, etwa Bedeutung und Reifegrad, erkennt man Handlungsbedarf.',
        },
        {
          id: 'm2-l3-a2',
          type: 'sort',
          prompt: 'Zu welcher Bewertungsdimension gehört die Aussage?',
          categories: [
            { id: 'str', text: 'Strategische Bedeutung' },
            { id: 'rei', text: 'Reifegrad / IT-Unterstützung' },
          ],
          items: [
            { id: 'i1', text: 'Differenziert uns vom Wettbewerb', category: 'str' },
            { id: 'i2', text: 'Ist Kernziel der neuen Strategie', category: 'str' },
            { id: 'i3', text: 'Alle Versicherer machen das gleich', category: 'str' },
            { id: 'i4', text: 'Läuft überwiegend manuell mit Excel', category: 'rei' },
            { id: 'i5', text: 'Mehrere redundante Anwendungen im Einsatz', category: 'rei' },
            { id: 'i6', text: 'Viele Medienbrüche und Fehler', category: 'rei' },
          ],
          explanation:
            'Die strategische Bedeutung sagt, wie wichtig eine Capability ist, der Reifegrad, wie gut sie heute funktioniert. Auch „alle machen es gleich“ ist eine Aussage zur Bedeutung, nämlich eine niedrige.',
        },
        {
          id: 'm2-l3-a3',
          type: 'single',
          prompt: 'Eine Capability hat hohe strategische Bedeutung, aber schwache IT-Unterstützung. Was folgt daraus?',
          options: [
            { id: 'a', text: 'Sie ist ein Top-Kandidat für Investitionen' },
            { id: 'b', text: 'Sie sollte ausgelagert werden' },
            { id: 'c', text: 'Kein Handlungsbedarf, sie ist ja wichtig' },
            { id: 'd', text: 'Die Bewertung ist widersprüchlich und muss wiederholt werden' },
          ],
          correct: 'a',
          explanation:
            'Wichtig und schlecht unterstützt ist die klassische Investitionslücke. Kombinationen aus zwei Heatmaps machen solche Prioritäten für das Management nachvollziehbar.',
        },
        {
          id: 'm2-l3-a4',
          type: 'multi',
          prompt: 'Was kannst du ablesen, wenn Anwendungen auf Capabilities gemappt sind?',
          options: [
            { id: 'a', text: 'Redundanzen: mehrere Anwendungen für dieselbe Capability' },
            { id: 'b', text: 'Lücken: Capabilities ohne IT-Unterstützung' },
            { id: 'c', text: 'Welche Capabilities eine Ablösung betrifft' },
            { id: 'd', text: 'Die Codequalität der Anwendungen' },
          ],
          correct: ['a', 'b', 'c'],
          explanation:
            'Das Mapping verbindet fachliche und technische Sicht und ist die Grundlage für Bebauungsplanung. Über Codequalität sagt es nichts, dafür braucht es technische Analysen.',
        },
        {
          id: 'm2-l3-a5',
          type: 'order',
          prompt: 'Bringe die Schritte des Capability-based Planning in Reihenfolge.',
          items: [
            { id: 'a', text: 'Strategische Ziele verstehen' },
            { id: 'b', text: 'Betroffene Capabilities identifizieren' },
            { id: 'c', text: 'Ist-Reifegrad per Heatmap bewerten' },
            { id: 'd', text: 'Ziel-Reifegrad festlegen und Lücken bestimmen' },
            { id: 'e', text: 'Maßnahmen priorisieren und in die Roadmap einplanen' },
          ],
          explanation:
            'Capability-based Planning übersetzt Strategie in konkrete Maßnahmen. TOGAF beschreibt den Ansatz als Weg, Projekte an Geschäftsfähigkeiten statt an Einzelwünschen auszurichten.',
        },
        {
          id: 'm2-l3-a6',
          type: 'single',
          prompt: 'Inkasso hat geringe strategische Bedeutung, ist aber gut IT-gestützt. Was empfiehlst du?',
          options: [
            { id: 'a', text: 'Standardlösung beibehalten und auf Kosten optimieren' },
            { id: 'b', text: 'Eine differenzierende Eigenentwicklung starten' },
            { id: 'c', text: 'Inkasso aus der Capability Map streichen' },
            { id: 'd', text: 'Das Budget für Inkasso verdoppeln' },
          ],
          correct: 'a',
          explanation:
            'Commodity-Capabilities sollen zuverlässig und günstig laufen, nicht glänzen. Freiwerdendes Budget fließt besser in Capabilities, die vom Wettbewerb abheben.',
        },
      ],
    },
  ],
  case: {
    id: 'm2-fall',
    kind: 'case',
    title: 'Capability Map für den Vorstand',
    briefing:
      'Dr. Jana Brinkmann bittet dich, eine Capability Map mit Heatmap für den Vorstand vorzubereiten. Sie soll zeigen, wo die Strategie „Digital zuerst“ Investitionen braucht. Sabine Ort (Vertrieb) und Tobias Yilmaz (Schaden) wollen beide mehr Budget, also muss deine Map gut begründet sein.',
    tasks: [
      {
        id: 'm2-fall-a1',
        type: 'sort',
        prompt: 'Mappe die Westlicht-Anwendungen auf die passende Capability.',
        categories: [
          { id: 'bst', text: 'Bestandsführung' },
          { id: 'sch', text: 'Schadenmanagement' },
          { id: 'par', text: 'Partnermanagement' },
          { id: 'ver', text: 'Vertrieb' },
        ],
        items: [
          { id: 'i1', text: 'KOPS', category: 'bst' },
          { id: 'i2', text: 'LIVIA', category: 'bst' },
          { id: 'i3', text: 'Schadenportal', category: 'sch' },
          { id: 'i4', text: 'PARTNER-H', category: 'par' },
          { id: 'i5', text: 'PartnerHub', category: 'par' },
          { id: 'i6', text: 'CRM-Cloud', category: 'ver' },
        ],
        explanation:
          'Mit diesem Mapping verbindest du die fachliche Map mit der Anwendungslandschaft. Es zeigt auf einen Blick, wo sich Anwendungen häufen und wo genauer hinzusehen ist.',
      },
      {
        id: 'm2-fall-a2',
        type: 'single',
        prompt: 'Bei welcher Capability zeigt das Mapping eine echte Redundanz?',
        options: [
          { id: 'a', text: 'Partnermanagement: PARTNER-H und PartnerHub' },
          { id: 'b', text: 'Bestandsführung: KOPS und LIVIA' },
          { id: 'c', text: 'Schadenmanagement: nur Schadenportal' },
          { id: 'd', text: 'Vertrieb: nur CRM-Cloud' },
        ],
        correct: 'a',
        explanation:
          'PARTNER-H und PartnerHub verwalten dieselben Partnerdaten, das ist Redundanz. KOPS und LIVIA teilen sich die Bestandsführung nach Sparten (Sach/Kfz und Leben), das ist eine Aufteilung, keine Doppelung.',
      },
      {
        id: 'm2-fall-a3',
        type: 'single',
        prompt: 'Im Workshop schlägt der Vertrieb „CRM-Cloud“ als Capability vor. Wie reagierst du?',
        options: [
          { id: 'a', text: 'Fachlich benennen, etwa „Kampagnenmanagement“, und CRM-Cloud darauf mappen' },
          { id: 'b', text: 'Übernehmen, weil der Vertrieb die Anwendung täglich nutzt' },
          { id: 'c', text: 'Ablehnen und den Vertrieb aus der Map streichen' },
          { id: 'd', text: 'Als L1-Capability neben Vertrieb aufnehmen' },
        ],
        correct: 'a',
        explanation:
          'CRM-Cloud ist eine Anwendung, und Anwendungen kommen und gehen. Die Capability dahinter bleibt, auch wenn das SaaS-Produkt einmal gewechselt wird.',
      },
      {
        id: 'm2-fall-a4',
        type: 'multi',
        prompt: 'Welche Capabilities erhalten nach „Digital zuerst“ eine hohe strategische Bedeutung?',
        options: [
          { id: 'a', text: 'Online-Vertrieb' },
          { id: 'b', text: 'Schadenregulierung' },
          { id: 'c', text: 'Dokumentenausgabe' },
          { id: 'd', text: 'Beitragseinzug' },
        ],
        correct: ['a', 'b'],
        explanation:
          'Online-Abschluss in allen Sachsparten und Regulierung in 24 h sind explizite Strategieziele. Dokumentenausgabe und Beitragseinzug müssen funktionieren, differenzieren Westlicht aber nicht.',
      },
      {
        id: 'm2-fall-a5',
        type: 'single',
        prompt: 'Wie bewertest du die IT-Unterstützung der Capability „Tarifierung“ im Außendienst?',
        options: [
          { id: 'a', text: 'Schwach – Excel/VBA-Schatten-IT, fehleranfällig' },
          { id: 'b', text: 'Gut – der Außendienst arbeitet ja damit' },
          { id: 'c', text: 'Ausreichend – Excel ist flexibel' },
          { id: 'd', text: 'Nicht bewertbar, weil TARIFIX keine offizielle Anwendung ist' },
        ],
        correct: 'a',
        explanation:
          'TARIFIX ist Schatten-IT und fehleranfällig, also rot in der Heatmap. Gerade Schatten-IT gehört ins Mapping, denn sie zeigt, wo die offizielle IT eine Lücke lässt.',
      },
      {
        id: 'm2-fall-a6',
        type: 'order',
        prompt: 'Plane capability-basiert für das Ziel „Schaden in 24 h reguliert“. Bringe die Schritte in Reihenfolge.',
        items: [
          { id: 'a', text: 'Ziel „Regulierung in 24 h“ aus der Strategie aufnehmen' },
          { id: 'b', text: 'Betroffene Capabilities wie Schadenaufnahme und -regulierung bestimmen' },
          { id: 'c', text: 'Deren Ist-Reifegrad per Heatmap bewerten' },
          { id: 'd', text: 'Lücken und Maßnahmen ableiten' },
          { id: 'e', text: 'Maßnahmen in die Roadmap einplanen' },
        ],
        explanation:
          'So begründest du Budget für Tobias Yilmaz nicht mit Wünschen, sondern mit Strategie und Reifegradlücke. Dieselbe Logik gilt für Sabine Orts Online-Abschluss, und so werden beide Anliegen vergleichbar.',
      },
    ],
  },
};
