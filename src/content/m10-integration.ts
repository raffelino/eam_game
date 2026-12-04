import type { Module } from '../types';

export const m10: Module = {
  id: 'm10',
  title: 'Integration & Cloud',
  summary:
    'Wie Anwendungen über APIs, Events und Batch zusammenspielen, warum lose Kopplung zählt – und wie du Cloud-Modelle, Lock-in und Regulatorik architektonisch bewertest.',
  lessons: [
    {
      id: 'm10-l1',
      kind: 'lesson',
      title: 'Integrationsmuster',
      tasks: [
        {
          id: 'm10-l1-a1',
          type: 'single',
          prompt: 'Mehrere Anwendungen lesen und schreiben direkt in dieselben Datenbanktabellen. Was ist aus EA-Sicht das Hauptproblem?',
          options: [
            { id: 'a', text: 'Datenbanken können nur von einer Anwendung gelesen werden.' },
            { id: 'b', text: 'Enge Kopplung: Jede Schemaänderung kann alle beteiligten Anwendungen brechen.' },
            { id: 'c', text: 'Die Daten sind dadurch automatisch inkonsistent.' },
            { id: 'd', text: 'Gemeinsame Datenbanken sind immer langsamer als APIs.' },
          ],
          correct: 'b',
          explanation:
            'Die „Shared Database“ gilt als Anti-Pattern: Das interne Datenmodell wird zur ungeschriebenen Schnittstelle. Niemand kann sein Schema mehr frei ändern, und die Datenhoheit verschwimmt.',
        },
        {
          id: 'm10-l1-a2',
          type: 'match',
          prompt: 'Ordne die Integrationsbegriffe ihrer Beschreibung zu.',
          pairs: [
            { id: 'p1', term: 'REST-API', definition: 'Synchrone Anfrage an eine Ressource, Antwort kommt sofort zurück' },
            { id: 'p2', term: 'Event', definition: 'Nachricht über eine fachliche Tatsache, die bereits eingetreten ist' },
            { id: 'p3', term: 'Topic', definition: 'Benannter Kanal, auf dem Events veröffentlicht und abonniert werden' },
            { id: 'p4', term: 'ETL', definition: 'Daten extrahieren, umwandeln und gebündelt in ein Zielsystem laden' },
          ],
          explanation:
            'APIs eignen sich für Abfragen und Aufträge mit direkter Antwort, Events für Benachrichtigungen an beliebig viele Interessierte, ETL für große Datenmengen zu festen Zeitpunkten.',
        },
        {
          id: 'm10-l1-a3',
          type: 'single',
          prompt: 'Beim Publish/Subscribe-Muster veröffentlicht ein System Events auf einem Topic. Was gilt für den Sender?',
          options: [
            { id: 'a', text: 'Er kennt die Empfänger nicht und muss für neue Abonnenten nicht angepasst werden.' },
            { id: 'b', text: 'Er wartet, bis jeder Empfänger die Verarbeitung bestätigt hat.' },
            { id: 'c', text: 'Er baut zu jedem Empfänger eine eigene Schnittstelle.' },
            { id: 'd', text: 'Er legt fest, wie die Empfänger die Daten verarbeiten.' },
          ],
          correct: 'a',
          explanation:
            'Das ist die Stärke von Event-driven Architecture: Neue Konsumenten abonnieren einfach das Topic. Der Sender bleibt unverändert – Sender und Empfänger sind entkoppelt.',
        },
        {
          id: 'm10-l1-a4',
          type: 'multi',
          prompt: 'Wofür ist ETL bzw. Batch-Verarbeitung auch heute noch eine gute Wahl?',
          options: [
            { id: 'a', text: 'Nächtliches Beladen des Data Warehouse für das Reporting' },
            { id: 'b', text: 'Einmalige Datenmigration beim Wechsel des Bestandssystems' },
            { id: 'c', text: 'Kund:innen sollen ihre Adressänderung sofort im Portal sehen.' },
            { id: 'd', text: 'Betrugsprüfung während der Online-Schadenmeldung' },
          ],
          correct: ['a', 'b'],
          explanation:
            'Batch ist effizient für große Mengen, bei denen Verzögerung kein Problem ist. Wo Kund:innen oder Prozesse sofort reagieren müssen, braucht es APIs oder Events.',
        },
        {
          id: 'm10-l1-a5',
          type: 'sort',
          prompt: 'Ist die Nachricht ein Command (Auftrag), ein Event (Tatsache) oder eine Query (Abfrage)?',
          categories: [
            { id: 'cmd', text: 'Command' },
            { id: 'evt', text: 'Event' },
            { id: 'qry', text: 'Query' },
          ],
          items: [
            { id: 'i1', text: '„Erstelle Police“', category: 'cmd' },
            { id: 'i2', text: '„PoliceErstellt“', category: 'evt' },
            { id: 'i3', text: '„Welche Schäden hat Kundin X offen?“', category: 'qry' },
            { id: 'i4', text: '„ZahlungEingegangen“', category: 'evt' },
            { id: 'i5', text: '„Storniere Lastschrift“', category: 'cmd' },
            { id: 'i6', text: '„Gib mir den aktuellen Vertragsstand“', category: 'qry' },
          ],
          explanation:
            'Ein Command fordert etwas an und kann abgelehnt werden. Ein Event beschreibt in der Vergangenheitsform, was bereits passiert ist. Eine Query liest nur und ändert nichts.',
        },
        {
          id: 'm10-l1-a6',
          type: 'single',
          prompt: 'Zwischen Schadenportal und DocOut liegt eine Message Queue. DocOut fällt eine Stunde aus. Was passiert?',
          options: [
            { id: 'a', text: 'Das Schadenportal fällt ebenfalls aus.' },
            { id: 'b', text: 'Die Nachrichten dieser Stunde gehen verloren.' },
            { id: 'c', text: 'Die Nachrichten warten in der Queue und werden nach dem Wiederanlauf verarbeitet.' },
            { id: 'd', text: 'Die Queue schreibt die Daten direkt in die DocOut-Datenbank.' },
          ],
          correct: 'c',
          explanation:
            'Messaging entkoppelt zeitlich: Der Sender arbeitet weiter, die Queue puffert. So bleibt ein Ausfall auf ein System begrenzt, statt sich durch die Landschaft fortzupflanzen.',
        },
      ],
    },
    {
      id: 'm10-l2',
      kind: 'lesson',
      title: 'APIs & Kopplung',
      tasks: [
        {
          id: 'm10-l2-a1',
          type: 'single',
          prompt: 'Welche Aufgabe übernimmt ein API-Gateway typischerweise?',
          options: [
            { id: 'a', text: 'Zentraler Eingang für API-Aufrufe: Authentifizierung, Drosselung, Routing, Monitoring' },
            { id: 'b', text: 'Es führt die Geschäftslogik der Fachanwendungen aus.' },
            { id: 'c', text: 'Es speichert die Stammdaten des Unternehmens zentral.' },
            { id: 'd', text: 'Es überträgt nachts große Datenmengen ins Data Warehouse.' },
          ],
          correct: 'a',
          explanation:
            'Das Gateway bündelt Querschnittsaufgaben, damit nicht jede Anwendung Sicherheit und Lastbegrenzung selbst baut. Fachlogik gehört nicht hinein – sonst entsteht ein neuer Monolith.',
        },
        {
          id: 'm10-l2-a2',
          type: 'match',
          prompt: 'Ordne die Begriffe aus dem API-Management ihrer Beschreibung zu.',
          pairs: [
            { id: 'p1', term: 'API-first', definition: 'Schnittstelle wird vor der Implementierung entworfen und abgestimmt' },
            { id: 'p2', term: 'API-Katalog', definition: 'Verzeichnis aller APIs mit Zweck, Owner, Version und Dokumentation' },
            { id: 'p3', term: 'Breaking Change', definition: 'API-Änderung, die bestehende Nutzer:innen zu Anpassungen zwingt' },
            { id: 'p4', term: 'Bounded Context', definition: 'Bereich, in dem ein Fachmodell und seine Begriffe eindeutig gelten' },
          ],
          explanation:
            'API-Management macht Schnittstellen zu verwalteten Produkten: auffindbar im Katalog, bewusst entworfen und kontrolliert weiterentwickelt. Bounded Contexts aus dem Domain-driven Design helfen, die Grenzen der APIs fachlich sinnvoll zu ziehen.',
        },
        {
          id: 'm10-l2-a3',
          type: 'single',
          prompt: 'In einer API, die viele Systeme nutzen, soll ein Pflichtfeld umbenannt werden. Wie geht man üblicherweise vor?',
          options: [
            { id: 'a', text: 'Feld umbenennen und alle Teams per Mail informieren.' },
            { id: 'b', text: 'Neue Hauptversion parallel anbieten, alte mit Frist abkündigen.' },
            { id: 'c', text: 'Die Änderung verbieten – APIs dürfen sich nie ändern.' },
            { id: 'd', text: 'Den Nutzer:innen direkten Datenbankzugriff geben.' },
          ],
          correct: 'b',
          explanation:
            'Ein Breaking Change braucht Versionierung: Nutzer:innen migrieren in ihrem Tempo auf v2. Mit dem API-Katalog weißt du, wen du informieren musst und wann v1 abgeschaltet werden kann.',
        },
        {
          id: 'm10-l2-a4',
          type: 'multi',
          prompt: 'Welche Kennzahlen sagen etwas über die Qualität der Integrationslandschaft aus – nicht nur über ihre Größe?',
          options: [
            { id: 'a', text: 'Anteil der Schnittstellen über APIs oder Events statt Punkt-zu-Punkt-Dateien' },
            { id: 'b', text: 'Anteil der APIs im Katalog mit benanntem Owner und Dokumentation' },
            { id: 'c', text: 'Anzahl nutzender Anwendungen je API (Wiederverwendung)' },
            { id: 'd', text: 'Anzahl der Mitarbeitenden im Integrationsteam' },
          ],
          correct: ['a', 'b', 'c'],
          explanation:
            'Gute Kennzahlen zeigen, ob die Landschaft wartbar und standardisiert ist und ob APIs wiederverwendet werden. Die Teamgröße sagt darüber nichts aus.',
        },
        {
          id: 'm10-l2-a5',
          type: 'sort',
          prompt: 'Führt die Lösung eher zu loser oder zu enger Kopplung?',
          categories: [
            { id: 'lose', text: 'Lose Kopplung' },
            { id: 'eng', text: 'Enge Kopplung' },
          ],
          items: [
            { id: 'i1', text: 'Direkter Zugriff auf die Tabellen eines anderen Systems', category: 'eng' },
            { id: 'i2', text: 'Event auf einem Topic, das Interessierte abonnieren', category: 'lose' },
            { id: 'i3', text: 'Zugriff über eine veröffentlichte, versionierte API', category: 'lose' },
            { id: 'i4', text: 'Gemeinsame Fachlogik-Bibliothek, die alle gleichzeitig aktualisieren müssen', category: 'eng' },
            { id: 'i5', text: 'Synchrone Aufrufkette über fünf Systeme, die alle verfügbar sein müssen', category: 'eng' },
            { id: 'i6', text: 'Empfänger ignoriert unbekannte Felder und liest nur, was er braucht', category: 'lose' },
          ],
          explanation:
            'Lose gekoppelte Systeme kennen nur den Vertrag, nicht das Innenleben des anderen, und lassen sich unabhängig ändern und deployen. Enge Kopplung entsteht über geteilte Daten, geteilten Code oder lange synchrone Ketten.',
        },
        {
          id: 'm10-l2-a6',
          type: 'order',
          prompt: 'Bring die Schritte im Lebenszyklus einer API nach dem API-first-Ansatz in die richtige Reihenfolge.',
          items: [
            { id: 'a', text: 'Bedarf und künftige Nutzer:innen klären' },
            { id: 'b', text: 'API-Vertrag entwerfen und abstimmen' },
            { id: 'c', text: 'Implementieren und testen' },
            { id: 'd', text: 'Über das Gateway bereitstellen und im Katalog veröffentlichen' },
            { id: 'e', text: 'Betreiben und Nutzung messen' },
            { id: 'f', text: 'Alte Version abkündigen und abschalten' },
          ],
          explanation:
            'Bei API-first steht der abgestimmte Vertrag vor dem Code – so können Anbieter und Nutzer:innen parallel entwickeln. Auch eine API hat einen Lebenszyklus bis zur Abschaltung.',
        },
      ],
    },
    {
      id: 'm10-l3',
      kind: 'lesson',
      title: 'Cloud-Strategie',
      tasks: [
        {
          id: 'm10-l3-a1',
          type: 'order',
          prompt: 'Sortiere die Betriebsmodelle danach, wie viel du selbst verantwortest – vom meisten zum wenigsten.',
          items: [
            { id: 'a', text: 'On-Premises (eigenes Rechenzentrum)' },
            { id: 'b', text: 'IaaS' },
            { id: 'c', text: 'PaaS' },
            { id: 'd', text: 'SaaS' },
          ],
          explanation:
            'Mit jeder Stufe übernimmt der Anbieter mehr: bei IaaS die Hardware, bei PaaS zusätzlich Betriebssystem und Laufzeit, bei SaaS die ganze Anwendung. Du gewinnst Tempo, verlierst aber Gestaltungsspielraum.',
        },
        {
          id: 'm10-l3-a2',
          type: 'sort',
          prompt: 'Welches Servicemodell beschreibt das Angebot?',
          categories: [
            { id: 'iaas', text: 'IaaS' },
            { id: 'paas', text: 'PaaS' },
            { id: 'saas', text: 'SaaS' },
          ],
          items: [
            { id: 'i1', text: 'Virtuelle Server mieten, Betriebssystem selbst patchen', category: 'iaas' },
            { id: 'i2', text: 'Speicher und Netzwerk als Bausteine, alles darüber selbst betreiben', category: 'iaas' },
            { id: 'i3', text: 'Managed-Datenbank: Du lieferst nur Schema und Daten', category: 'paas' },
            { id: 'i4', text: 'Laufzeitumgebung, in die du nur deinen Anwendungscode deployst', category: 'paas' },
            { id: 'i5', text: 'Fertige CRM-Anwendung, im Browser per Abo genutzt', category: 'saas' },
            { id: 'i6', text: 'E-Mail- und Office-Suite als Abo-Dienst', category: 'saas' },
          ],
          explanation:
            'Entscheidend ist, wo die Verantwortung des Anbieters endet: IaaS liefert Infrastruktur, PaaS eine Plattform für eigenen Code, SaaS eine fertig nutzbare Anwendung.',
        },
        {
          id: 'm10-l3-a3',
          type: 'single',
          prompt: 'Ein Versicherer betreibt eine wichtige Anwendung künftig beim Cloud-Anbieter. Wer trägt gegenüber der Aufsicht die Verantwortung?',
          options: [
            { id: 'a', text: 'Allein der Cloud-Anbieter.' },
            { id: 'b', text: 'Der Versicherer – er muss die Auslagerung steuern und überwachen.' },
            { id: 'c', text: 'Niemand, solange die Daten in der EU liegen.' },
            { id: 'd', text: 'Die Aufsichtsbehörde selbst, da sie die Anbieter zertifiziert.' },
          ],
          correct: 'b',
          explanation:
            'Verantwortung lässt sich nicht auslagern. Versicherer und Banken brauchen Risikoanalyse, Verträge mit Prüf- und Kündigungsrechten und eine Exit-Strategie. Seit Januar 2025 gilt zudem DORA, die EU-Verordnung zur digitalen operationalen Resilienz.',
        },
        {
          id: 'm10-l3-a4',
          type: 'match',
          prompt: 'Ordne die Bereitstellungsmodelle der Cloud ihrer Beschreibung zu.',
          pairs: [
            { id: 'p1', term: 'Public Cloud', definition: 'Anbieter stellt Ressourcen vielen Kund:innen geteilt über das Internet bereit' },
            { id: 'p2', term: 'Private Cloud', definition: 'Cloud-Infrastruktur, exklusiv für eine einzige Organisation betrieben' },
            { id: 'p3', term: 'Hybrid Cloud', definition: 'Eigene Infrastruktur und Public Cloud verbunden und gemeinsam genutzt' },
            { id: 'p4', term: 'Multi-Cloud', definition: 'Dienste mehrerer Public-Cloud-Anbieter werden parallel genutzt' },
          ],
          explanation:
            'Hybrid ist bei Versicherern und Banken die Regel, weil Kernsysteme oft noch im eigenen Rechenzentrum laufen. Multi-Cloud kann Abhängigkeit mindern, erhöht aber Komplexität und Know-how-Bedarf.',
        },
        {
          id: 'm10-l3-a5',
          type: 'multi',
          prompt: 'Welche Prinzipien gehören zu cloud-nativer Architektur?',
          options: [
            { id: 'a', text: 'Container und automatisierte Orchestrierung' },
            { id: 'b', text: 'Zustandslose Dienste, die horizontal skalieren' },
            { id: 'c', text: 'Infrastructure as Code und automatisierte Deployments' },
            { id: 'd', text: 'Langlebige Server, die von Hand konfiguriert und gepflegt werden' },
          ],
          correct: ['a', 'b', 'c'],
          explanation:
            'Cloud-native Anwendungen nutzen Elastizität und Automatisierung der Plattform. Handgepflegte Server sind das Gegenteil – wer sie nur umzieht (Rehost), nutzt die Cloud kaum aus.',
        },
        {
          id: 'm10-l3-a6',
          type: 'single',
          prompt: 'Die Cloud-Kosten steigen jeden Monat, niemand fühlt sich zuständig. Worum geht es bei FinOps im Kern?',
          options: [
            { id: 'a', text: 'Die Cloud-Nutzung pauschal zu deckeln.' },
            { id: 'b', text: 'Kosten transparent zuordnen, gemeinsam von Technik, Finanzen und Fachbereich steuern.' },
            { id: 'c', text: 'Alle Workloads zurück ins eigene Rechenzentrum holen.' },
            { id: 'd', text: 'Nur noch den günstigsten Anbieter beauftragen.' },
          ],
          correct: 'b',
          explanation:
            'In der Cloud entstehen Kosten bei jeder Bereitstellung, nicht mehr über Jahresbudgets. FinOps schafft Transparenz (z. B. per Tagging), verursachergerechte Zuordnung und laufende Optimierung.',
        },
      ],
    },
  ],
  case: {
    id: 'm10-fall',
    kind: 'case',
    title: 'Echtzeit statt Nachtlauf',
    briefing:
      'Adressänderungen aus PARTNER-H erreichen Mein Westlicht und das Schadenportal bisher nur per nächtlichem Batch, und den Schadenstatus sehen Kund:innen in Mein Westlicht erst am nächsten Tag. Für das Ziel „Schadenmeldung in 24 h reguliert“ ist das zu langsam. Dr. Jana Brinkmann bittet dich, die Integration neu zu denken und dabei die Cloud-Fragen gleich mitzuklären.',
    tasks: [
      {
        id: 'm10-fall-a1',
        type: 'single',
        prompt: 'Adressänderungen aus PARTNER-H sollen Mein Westlicht, Schadenportal, PartnerHub und CRM-Cloud zeitnah erreichen. Welches Muster passt?',
        options: [
          { id: 'a', text: 'Event „AdresseGeändert“ auf einem Topic veröffentlichen, Interessierte abonnieren.' },
          { id: 'b', text: 'Alle Systeme lesen direkt in der Datenbank von PARTNER-H.' },
          { id: 'c', text: 'PARTNER-H bekommt zu jedem System eine eigene Punkt-zu-Punkt-Schnittstelle.' },
          { id: 'd', text: 'Den Batch einfach stündlich statt nächtlich laufen lassen.' },
        ],
        correct: 'a',
        explanation:
          'Ein Sender, viele Empfänger, nahezu Echtzeit: klassisch Publish/Subscribe. Beim Host hilft oft Change Data Capture, das Datenbankänderungen als Events veröffentlicht, ohne PARTNER-H umzubauen.',
      },
      {
        id: 'm10-fall-a2',
        type: 'multi',
        prompt: 'Der Event-Broker soll als Managed Service in der Public Cloud laufen, über ihn fließen Kundendaten. Was muss Westlicht vorab klären?',
        options: [
          { id: 'a', text: 'Auslagerungs- und Risikobewertung sowie Prüf- und Kündigungsrechte im Vertrag' },
          { id: 'b', text: 'Wo die Daten verarbeitet werden (Datenresidenz) und ob das DSGVO-konform ist' },
          { id: 'c', text: 'Eine Exit-Strategie für den Wechsel zu einem anderen Anbieter' },
          { id: 'd', text: 'Nichts – bei Public Cloud trägt der Anbieter die regulatorische Verantwortung.' },
        ],
        correct: ['a', 'b', 'c'],
        explanation:
          'Ein Versicherer bleibt für ausgelagerte Leistungen verantwortlich. Er muss die Auslagerung steuern und, gerade unter DORA, Risiken bei IKT-Drittdienstleistern beherrschen.',
      },
      {
        id: 'm10-fall-a3',
        type: 'sort',
        prompt: 'Welches Integrationsmuster passt zum Informationsfluss bei Westlicht?',
        categories: [
          { id: 'api', text: 'API (synchron)' },
          { id: 'evt', text: 'Event' },
          { id: 'batch', text: 'Batch' },
        ],
        items: [
          { id: 'i1', text: 'Mein Westlicht ruft beim Öffnen einer Police die aktuellen Vertragsdaten ab.', category: 'api' },
          { id: 'i2', text: 'PARTNER-H meldet eine Adressänderung an alle interessierten Systeme.', category: 'evt' },
          { id: 'i3', text: 'Das DWH erhält Daten für die Aufsichtsmeldungen.', category: 'batch' },
          { id: 'i4', text: 'Das Schadenportal meldet „SchadenReguliert“, Mein Westlicht benachrichtigt die Kundin.', category: 'evt' },
          { id: 'i5', text: 'Beim Kundentermin wird der Beitrag sofort berechnet.', category: 'api' },
          { id: 'i6', text: 'InkassoPro liefert monatliche Zahlungsdaten ans DWH.', category: 'batch' },
        ],
        explanation:
          'Wer sofort eine Antwort braucht, fragt per API. Wer andere über eine Tatsache informiert, sendet ein Event. Für Reporting mit großen Mengen bleibt Batch angemessen – nicht alles muss Echtzeit sein.',
      },
      {
        id: 'm10-fall-a4',
        type: 'single',
        prompt: 'Im Schadenportal ist ein „Partner“ eine Werkstatt oder ein Gutachter, in PARTNER-H ein Kunde oder Vermittler. Was empfiehlst du?',
        options: [
          { id: 'a', text: 'Ein unternehmensweit einheitliches Partnermodell in allen Systemen erzwingen.' },
          { id: 'b', text: 'Jedes System nennt es, wie es will, und niemand dokumentiert die Unterschiede.' },
          { id: 'c', text: 'Begriffe je Bounded Context belassen und an der Schnittstelle bewusst übersetzen.' },
          { id: 'd', text: 'Das Schadenportal auf das Datenmodell von PARTNER-H umbauen.' },
        ],
        correct: 'c',
        explanation:
          'Im Domain-driven Design gilt ein Fachbegriff nur innerhalb seines Bounded Context eindeutig. Ein erzwungenes Einheitsmodell koppelt alle Systeme eng; besser sind klare Grenzen und dokumentierte Übersetzungen.',
      },
      {
        id: 'm10-fall-a5',
        type: 'single',
        prompt: 'Für den Event-Broker stehen ein proprietärer Dienst eines Cloud-Anbieters und ein Managed Service auf Basis eines offenen Standards zur Wahl. Was spricht für Letzteres?',
        options: [
          { id: 'a', text: 'Er ist garantiert immer günstiger.' },
          { id: 'b', text: 'Geringerer Vendor Lock-in: Ein Anbieterwechsel oder Rückzug bleibt machbar.' },
          { id: 'c', text: 'Offene Standards machen eine Exit-Strategie überflüssig.' },
          { id: 'd', text: 'Für offene Standards gelten keine Auslagerungsregeln.' },
        ],
        correct: 'b',
        explanation:
          'Offene Protokolle und Formate senken die Wechselkosten. Lock-in ist nicht per se schlecht, sollte aber eine bewusste Entscheidung sein – mit einer Exit-Strategie, die trotzdem dokumentiert und getestet wird.',
      },
      {
        id: 'm10-fall-a6',
        type: 'order',
        prompt: 'In welcher Reihenfolge löst du den nächtlichen Adress-Batch durch Events ab?',
        items: [
          { id: 'a', text: 'Fachliche Events und ihre Owner festlegen, z. B. „AdresseGeändert“' },
          { id: 'b', text: 'Event-Plattform bereitstellen und Topics anlegen' },
          { id: 'c', text: 'Änderungen in PARTNER-H per Change Data Capture als Events veröffentlichen' },
          { id: 'd', text: 'Mein Westlicht und Schadenportal abonnieren, Batch läuft parallel weiter' },
          { id: 'e', text: 'Ergebnisse abgleichen, dann den nächtlichen Batch abschalten' },
        ],
        explanation:
          'Erst die Fachlichkeit, dann die Technik. Der Parallelbetrieb senkt das Risiko: Den Batch schaltest du erst ab, wenn die Events nachweislich vollständig und korrekt ankommen.',
      },
    ],
  },
};
