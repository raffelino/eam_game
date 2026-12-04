import type { Module } from '../types';

export const m6: Module = {
  id: 'm6',
  title: 'TOGAF & ADM',
  summary:
    'TOGAF als Framework für Enterprise Architecture: der ADM-Zyklus, seine Phasen und die wichtigsten Bausteine wie Repository, Building Blocks und Prinzipien.',
  lessons: [
    {
      id: 'm6-l1',
      kind: 'lesson',
      title: 'Der ADM-Zyklus',
      tasks: [
        {
          id: 'm6-l1-a1',
          type: 'order',
          prompt: 'Teil 1: Bring die ersten ADM-Phasen in die richtige Reihenfolge.',
          items: [
            { id: 'a', text: 'Preliminary Phase' },
            { id: 'b', text: 'A: Architecture Vision' },
            { id: 'c', text: 'B: Business Architecture' },
            { id: 'd', text: 'C: Information Systems Architectures' },
            { id: 'e', text: 'D: Technology Architecture' },
          ],
          explanation:
            'Die Architektur wird von oben nach unten entwickelt: erst Rahmen und Vision, dann Geschäft, dann Daten und Anwendungen, zuletzt die Technologie, die alles trägt.',
        },
        {
          id: 'm6-l1-a2',
          type: 'order',
          prompt: 'Teil 2: Nach Phase D geht es weiter. Ordne die restlichen Phasen.',
          items: [
            { id: 'a', text: 'E: Opportunities & Solutions' },
            { id: 'b', text: 'F: Migration Planning' },
            { id: 'c', text: 'G: Implementation Governance' },
            { id: 'd', text: 'H: Architecture Change Management' },
          ],
          explanation:
            'E bis H führen von der Zielarchitektur zur Umsetzung: Lösungen finden, Migration planen, Umsetzung steuern, Änderungen managen. Phase H kann einen neuen Zyklus anstoßen.',
        },
        {
          id: 'm6-l1-a3',
          type: 'single',
          prompt: 'Was steht im ADM-Diagramm im Zentrum und ist mit allen Phasen verbunden?',
          options: [
            { id: 'a', text: 'Architecture Board' },
            { id: 'b', text: 'Requirements Management' },
            { id: 'c', text: 'Architecture Repository' },
            { id: 'd', text: 'Architecture Vision' },
          ],
          correct: 'b',
          explanation:
            'Anforderungen entstehen und ändern sich in jeder Phase. Requirements Management sammelt sie zentral und speist sie in die jeweils passende Phase ein.',
        },
        {
          id: 'm6-l1-a4',
          type: 'match',
          prompt: 'Ordne jeder Phase ihren Schwerpunkt zu.',
          pairs: [
            { id: 'p1', term: 'Phase B', definition: 'Geschäftsprozesse, Organisation und Capabilities' },
            { id: 'p2', term: 'Phase C', definition: 'Daten- und Anwendungsarchitektur' },
            { id: 'p3', term: 'Phase D', definition: 'Plattformen, Infrastruktur und technische Standards' },
            { id: 'p4', term: 'Phase E', definition: 'Lösungsoptionen und Arbeitspakete identifizieren' },
          ],
          explanation:
            'B bis D beschreiben die Architektur je Ebene, jeweils mit Baseline, Target und Gap-Analyse. E ist der Übergang zur Umsetzung.',
        },
        {
          id: 'm6-l1-a5',
          type: 'single',
          prompt: 'Welche zwei Architekturen umfasst Phase C (Information Systems Architectures)?',
          options: [
            { id: 'a', text: 'Business und Data Architecture' },
            { id: 'b', text: 'Data und Application Architecture' },
            { id: 'c', text: 'Application und Technology Architecture' },
            { id: 'd', text: 'Security und Data Architecture' },
          ],
          correct: 'b',
          explanation:
            'Phase C bündelt Daten- und Anwendungsarchitektur. Die Reihenfolge darin ist frei – oft startet man mit den Daten, weil Anwendungen sie verarbeiten.',
        },
        {
          id: 'm6-l1-a6',
          type: 'multi',
          prompt: 'Welche Aussagen über den ADM stimmen?',
          options: [
            { id: 'a', text: 'Er ist iterativ – Phasen und Zyklen werden mehrfach durchlaufen.' },
            { id: 'b', text: 'Er soll an die eigene Organisation angepasst werden (Tailoring).' },
            { id: 'c', text: 'Er ist ein strenger Wasserfall, der genau einmal durchlaufen wird.' },
            { id: 'd', text: 'Er kann auf verschiedene Reichweiten angewendet werden, z. B. Unternehmen oder Segment.' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            'TOGAF ist ausdrücklich als anpassbares Framework gedacht. Wer den ADM starr nach Lehrbuch abarbeitet, produziert schnell Dokumente statt Wirkung.',
        },
      ],
    },
    {
      id: 'm6-l2',
      kind: 'lesson',
      title: 'Phasen im Detail',
      tasks: [
        {
          id: 'm6-l2-a1',
          type: 'single',
          prompt: 'Worum geht es in der Preliminary Phase?',
          options: [
            { id: 'a', text: 'Die Zielarchitektur für ein konkretes Projekt modellieren' },
            { id: 'b', text: 'Architekturfähigkeit aufbauen: Organisation, Prinzipien, Framework anpassen' },
            { id: 'c', text: 'Migrationswellen planen' },
            { id: 'd', text: 'Die Umsetzung von Projekten überwachen' },
          ],
          correct: 'b',
          explanation:
            'Die Preliminary Phase schafft den Rahmen: Wer macht Architektur, nach welchen Prinzipien und mit welchen Werkzeugen? Sie wird nicht in jedem Zyklus wiederholt.',
        },
        {
          id: 'm6-l2-a2',
          type: 'single',
          prompt: 'Welches Dokument hält in Phase A Umfang, Vorgehen und Freigabe des Architekturvorhabens fest?',
          options: [
            { id: 'a', text: 'Architecture Contract' },
            { id: 'b', text: 'Statement of Architecture Work' },
            { id: 'c', text: 'Implementation and Migration Plan' },
            { id: 'd', text: 'Change Request' },
          ],
          correct: 'b',
          explanation:
            'Das Statement of Architecture Work ist der „Auftrag“ für den Zyklus und wird vom Sponsor freigegeben. Der Architecture Contract folgt erst in Phase G.',
        },
        {
          id: 'm6-l2-a3',
          type: 'sort',
          prompt: 'In welche ADM-Phase gehört die Tätigkeit?',
          categories: [
            { id: 'A', text: 'Phase A' },
            { id: 'F', text: 'Phase F' },
            { id: 'G', text: 'Phase G' },
            { id: 'H', text: 'Phase H' },
          ],
          items: [
            { id: 'i1', text: 'Stakeholder und Ziele klären, Vision skizzieren', category: 'A' },
            { id: 'i2', text: 'Arbeitspakete nach Kosten und Nutzen priorisieren', category: 'F' },
            { id: 'i3', text: 'Projekte mit Compliance Reviews begleiten', category: 'G' },
            { id: 'i4', text: 'Architecture Contract mit dem Umsetzungsprojekt schließen', category: 'G' },
            { id: 'i5', text: 'Change Requests bewerten, ggf. neuen Zyklus anstoßen', category: 'H' },
          ],
          explanation:
            'A gibt die Richtung vor, F macht daraus einen umsetzbaren Plan, G sorgt für Architekturkonformität in Projekten, H hält die Architektur bei Änderungen aktuell.',
        },
        {
          id: 'm6-l2-a4',
          type: 'single',
          prompt: 'Was vergleicht die Gap-Analyse im ADM?',
          options: [
            { id: 'a', text: 'Baseline- und Target-Architektur' },
            { id: 'b', text: 'Geplantes Budget und Ist-Kosten' },
            { id: 'c', text: 'Anforderungen und Testergebnisse' },
            { id: 'd', text: 'Architecture und Solution Building Blocks' },
          ],
          correct: 'a',
          explanation:
            'Jede Lücke zwischen Ist und Soll – etwas fehlt, entfällt oder ändert sich – wird später zu einem Arbeitspaket. Gap-Analysen laufen in den Phasen B, C und D.',
        },
        {
          id: 'm6-l2-a5',
          type: 'single',
          prompt: 'Was regelt ein Architecture Contract?',
          options: [
            { id: 'a', text: 'Die Lizenzbedingungen eines Softwareherstellers' },
            { id: 'b', text: 'Die Vereinbarung zwischen Architektur und Umsetzung über Lieferung und Konformität' },
            { id: 'c', text: 'Die Service Levels des IT-Betriebs' },
            { id: 'd', text: 'Das Budget des EA-Teams' },
          ],
          correct: 'b',
          explanation:
            'Der Architecture Contract macht verbindlich, was ein Projekt architektonisch liefert. Er ist die Grundlage für Compliance Reviews in Phase G.',
        },
        {
          id: 'm6-l2-a6',
          type: 'match',
          prompt: 'Ordne die Begriffe ihrer Bedeutung zu.',
          pairs: [
            { id: 'p1', term: 'Baseline Architecture', definition: 'Die heutige Ist-Architektur' },
            { id: 'p2', term: 'Target Architecture', definition: 'Die angestrebte Soll-Architektur' },
            { id: 'p3', term: 'Transition Architecture', definition: 'Ein geplanter Zwischenstand auf dem Weg zum Ziel' },
            { id: 'p4', term: 'Gap', definition: 'Unterschied zwischen Ist und Soll, der Arbeit erfordert' },
          ],
          explanation:
            'Große Veränderungen gelingen selten in einem Schritt. Transition Architectures machen Zwischenstände planbar und liefern früher Nutzen.',
        },
      ],
    },
    {
      id: 'm6-l3',
      kind: 'lesson',
      title: 'Repository & Bausteine',
      tasks: [
        {
          id: 'm6-l3-a1',
          type: 'sort',
          prompt: 'Architecture Building Block (ABB) oder Solution Building Block (SBB)?',
          categories: [
            { id: 'abb', text: 'ABB' },
            { id: 'sbb', text: 'SBB' },
          ],
          items: [
            { id: 'i1', text: 'Relationale Datenbank (herstellerneutral beschrieben)', category: 'abb' },
            { id: 'i2', text: 'PostgreSQL 16 als Managed Service beim Cloud-Anbieter', category: 'sbb' },
            { id: 'i3', text: 'Fähigkeit „Single Sign-on für Mitarbeitende“', category: 'abb' },
            { id: 'i4', text: 'Der konkret beschaffte und konfigurierte Identity Provider', category: 'sbb' },
            { id: 'i5', text: 'Container-Plattform mit automatischer Skalierung', category: 'abb' },
          ],
          explanation:
            'ABBs beschreiben, was gebraucht wird – ohne Produkt. SBBs sind die konkrete Umsetzung mit Produkt, Version und Konfiguration. So bleiben Anforderungen und Produktwahl trennbar.',
        },
        {
          id: 'm6-l3-a2',
          type: 'order',
          prompt: 'Das Enterprise Continuum reicht von generisch bis spezifisch. Ordne die Architekturen entsprechend.',
          items: [
            { id: 'a', text: 'Foundation Architectures' },
            { id: 'b', text: 'Common Systems Architectures' },
            { id: 'c', text: 'Industry Architectures' },
            { id: 'd', text: 'Organization-Specific Architectures' },
          ],
          explanation:
            'Je weiter rechts, desto spezifischer: von allgemeinen Grundlagen über Branchenmodelle (z. B. für Versicherungen) bis zur Architektur des eigenen Unternehmens. Wiederverwendung spart Arbeit.',
        },
        {
          id: 'm6-l3-a3',
          type: 'match',
          prompt: 'Ein Architekturprinzip hat in TOGAF vier Bestandteile. Ordne sie zu.',
          pairs: [
            { id: 'p1', term: 'Name', definition: 'Kurze, einprägsame Bezeichnung' },
            { id: 'p2', term: 'Statement', definition: 'Die Regel selbst, klar und eindeutig formuliert' },
            { id: 'p3', term: 'Rationale', definition: 'Begründung und Nutzen für das Geschäft' },
            { id: 'p4', term: 'Implications', definition: 'Folgen und Aufwände bei der Umsetzung' },
          ],
          explanation:
            'Ohne Rationale wirkt ein Prinzip willkürlich, ohne Implications bleibt es folgenlos. Erst beides zusammen macht es im Alltag entscheidungsfähig.',
        },
        {
          id: 'm6-l3-a4',
          type: 'single',
          prompt: 'Welche Aufgabe hat das Architecture Board?',
          options: [
            { id: 'a', text: 'Es programmiert die Referenzarchitektur.' },
            { id: 'b', text: 'Es steuert die Architektur-Governance, z. B. Compliance und Ausnahmen.' },
            { id: 'c', text: 'Es genehmigt alle Urlaubsanträge im EA-Team.' },
            { id: 'd', text: 'Es ersetzt die Projektleitung in Umsetzungsprojekten.' },
          ],
          correct: 'b',
          explanation:
            'Das Board ist das Entscheidungsgremium für Architekturfragen: Es überwacht Konformität, entscheidet über Abweichungen (Dispensations) und sorgt für Konsistenz.',
        },
        {
          id: 'm6-l3-a5',
          type: 'multi',
          prompt: 'Welche Bestandteile gehören zum Architecture Repository?',
          options: [
            { id: 'a', text: 'Architecture Landscape' },
            { id: 'b', text: 'Standards Information Base' },
            { id: 'c', text: 'Quellcode aller Anwendungen' },
            { id: 'd', text: 'Governance Log' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            'Das Repository speichert Architekturinhalte: Landschaften, Standards, Referenzmaterial und Governance-Entscheidungen. Quellcode gehört in die Versionsverwaltung der Entwicklung.',
        },
        {
          id: 'm6-l3-a6',
          type: 'single',
          prompt: 'Warum ist Stakeholder Management im ADM so wichtig?',
          options: [
            { id: 'a', text: 'Damit möglichst viele Personen Architekturdokumente unterschreiben' },
            { id: 'b', text: 'Um deren Anliegen (Concerns) zu kennen und passende Sichten zu liefern' },
            { id: 'c', text: 'Weil TOGAF eine feste Liste von Pflicht-Stakeholdern vorgibt' },
            { id: 'd', text: 'Um Projektbudgets zu verteilen' },
          ],
          correct: 'b',
          explanation:
            'Ein CIO braucht andere Sichten als ein Entwicklungsteam. Wer Concerns früh kennt – meist schon in Phase A –, gewinnt Unterstützung und vermeidet Widerstand.',
        },
      ],
    },
  ],
  case: {
    id: 'm6-fall',
    kind: 'case',
    title: 'Host-Ausstieg 2029',
    briefing:
      'Westlicht will den Host-Betrieb bis 2029 beenden. Betroffen sind vor allem KOPS (Bestandsführung Kfz und Sach) und PARTNER-H (Partnerverwaltung). Dr. Jana Brinkmann bittet dich, das Vorhaben entlang des TOGAF ADM zu strukturieren.',
    tasks: [
      {
        id: 'm6-fall-a1',
        type: 'single',
        prompt: 'Das EA-Team arbeitet bereits mit einem angepassten TOGAF. Martin Kessler beauftragt den Host-Ausstieg. In welcher Phase startest du?',
        options: [
          { id: 'a', text: 'Preliminary Phase' },
          { id: 'b', text: 'Phase A: Architecture Vision' },
          { id: 'c', text: 'Phase D: Technology Architecture' },
          { id: 'd', text: 'Phase F: Migration Planning' },
        ],
        correct: 'b',
        explanation:
          'Der Rahmen steht schon, also beginnt der Zyklus mit Phase A: Ziele, Scope und Stakeholder klären und das Statement of Architecture Work von Kessler freigeben lassen.',
      },
      {
        id: 'm6-fall-a2',
        type: 'multi',
        prompt: 'Welche Gaps zeigt die Gap-Analyse zwischen Baseline und Target für den Host-Ausstieg?',
        options: [
          { id: 'a', text: 'Die Bestandsführung Kfz/Sach braucht eine Lösung außerhalb des Hosts.' },
          { id: 'b', text: 'Die Golden Source für Partnerdaten muss neu festgelegt werden.' },
          { id: 'c', text: 'Das Schadenportal muss vom Host abgelöst werden.' },
          { id: 'd', text: 'Mein Westlicht braucht eine neue Host-Anbindung.' },
        ],
        correct: ['a', 'b'],
        explanation:
          'Auf dem Host laufen KOPS und PARTNER-H. Das Schadenportal läuft bereits auf Kubernetes – und eine neue Host-Anbindung widerspräche dem Ziel.',
      },
      {
        id: 'm6-fall-a3',
        type: 'sort',
        prompt: 'Ordne die Arbeitsergebnisse der passenden ADM-Phase zu.',
        categories: [
          { id: 'B', text: 'Phase B' },
          { id: 'C', text: 'Phase C' },
          { id: 'D', text: 'Phase D' },
          { id: 'F', text: 'Phase F' },
        ],
        items: [
          { id: 'i1', text: 'Capabilities „Bestandsführung“ und „Partnermanagement“ beschreiben', category: 'B' },
          { id: 'i2', text: 'KOPS-Funktionen auf Zielanwendungen verteilen', category: 'C' },
          { id: 'i3', text: 'Datenhoheit für Partnerdaten festlegen', category: 'C' },
          { id: 'i4', text: 'Zielplattform für den Betrieb ohne Host festlegen', category: 'D' },
          { id: 'i5', text: 'Migrationswellen bis 2029 priorisieren', category: 'F' },
        ],
        explanation:
          'Erst die Fachlichkeit (B), dann Anwendungen und Daten (C), dann die Technik (D). Erst danach lässt sich ein realistischer Wellenplan bis 2029 erstellen (F).',
      },
      {
        id: 'm6-fall-a4',
        type: 'single',
        prompt:
          'Prinzip „Eine Golden Source je Business Object“. Welcher Bestandteil hält fest, dass PARTNER-H und PartnerHub konsolidiert werden müssen?',
        options: [
          { id: 'a', text: 'Name' },
          { id: 'b', text: 'Statement' },
          { id: 'c', text: 'Rationale' },
          { id: 'd', text: 'Implications' },
        ],
        correct: 'd',
        explanation:
          'Implications beschreiben die Folgen des Prinzips. Die Redundanz in der Partnerverwaltung ist genau so eine Folge – und damit ein Arbeitspaket.',
      },
      {
        id: 'm6-fall-a5',
        type: 'order',
        prompt: 'Bring die Schritte für den Host-Ausstieg in die ADM-Reihenfolge.',
        items: [
          { id: 'a', text: 'Statement of Architecture Work freigeben lassen' },
          { id: 'b', text: 'Baseline und Target für Bestand und Partner modellieren' },
          { id: 'c', text: 'Lösungsoptionen bewerten, z. B. Standardsoftware vs. Neuentwicklung' },
          { id: 'd', text: 'Migrationswellen und Transition Architectures planen' },
          { id: 'e', text: 'Architecture Contract mit dem Umsetzungsprojekt schließen' },
        ],
        explanation:
          'Das entspricht A, B–D, E, F und G. Der Contract steht am Ende, weil er sich auf die fertig geplante Zielarchitektur bezieht.',
      },
      {
        id: 'm6-fall-a6',
        type: 'single',
        prompt:
          'Ein Umsetzungsprojekt will einen kleinen Host-Batch über 2029 hinaus behalten. Wie wird das architektonisch behandelt?',
        options: [
          { id: 'a', text: 'Die Projektleitung entscheidet allein.' },
          { id: 'b', text: 'Das Architecture Board prüft die Abweichung und entscheidet über eine befristete Ausnahme.' },
          { id: 'c', text: 'Der gesamte ADM startet neu mit der Preliminary Phase.' },
          { id: 'd', text: 'Abweichungen sind in TOGAF grundsätzlich verboten.' },
        ],
        correct: 'b',
        explanation:
          'Im Rahmen der Implementation Governance (Phase G) prüft das Board die Abweichung vom Architecture Contract. Eine Dispensation ist möglich, sollte aber befristet und begründet sein.',
      },
    ],
  },
};
