export interface GlossaryEntry {
  term: string;
  definition: string;
  /** Modul, in dem der Begriff behandelt wird. */
  module: string;
}

const entries: GlossaryEntry[] = [
  // m1 Grundlagen
  { term: 'Enterprise Architecture Management (EAM)', definition: 'Managementdisziplin, die die Unternehmensarchitektur dokumentiert, bewertet und ihre Weiterentwicklung an der Strategie ausrichtet.', module: 'm1' },
  { term: 'Business-IT-Alignment', definition: 'Abstimmung von Geschäftsstrategie und IT, sodass die IT die Geschäftsziele wirksam unterstützt.', module: 'm1' },
  { term: 'Architekturebenen', definition: 'Gliederung der Architektur in Business, Daten, Applikation und Technologie.', module: 'm1' },
  { term: 'Ist-Architektur', definition: 'Dokumentierter heutiger Zustand der Architektur (in TOGAF: Baseline Architecture).', module: 'm1' },
  { term: 'Soll-Architektur', definition: 'Angestrebter Zielzustand der Architektur (in TOGAF: Target Architecture).', module: 'm1' },
  { term: 'Roadmap', definition: 'Zeitlich geplanter Weg von der Ist- zur Soll-Architektur mit Zwischenschritten und Abhängigkeiten.', module: 'm1' },
  { term: 'Solution Architecture', definition: 'Architektur einer konkreten Lösung für ein Vorhaben, eingebettet in die Vorgaben der Enterprise Architecture.', module: 'm1' },
  { term: 'Stakeholder', definition: 'Person oder Gruppe mit Interesse an der Architektur, z. B. CIO, Fachbereich, Projektleitung.', module: 'm1' },
  // m2 Capabilities
  { term: 'Business Capability', definition: 'Fähigkeit, die ein Unternehmen braucht, um sein Geschäft zu betreiben: das WAS, unabhängig von Prozess, Organisation und IT.', module: 'm2' },
  { term: 'Capability Map', definition: 'Hierarchische Übersicht aller Business Capabilities eines Unternehmens, meist in zwei bis drei Ebenen.', module: 'm2' },
  { term: 'Heatmap', definition: 'Capability Map oder Landkarte, die nach einer Bewertung eingefärbt ist, z. B. strategische Bedeutung oder Reifegrad.', module: 'm2' },
  { term: 'Capability-based Planning', definition: 'Planung von Investitionen entlang der Capabilities statt entlang einzelner Projekte.', module: 'm2' },
  { term: 'Geschäftsprozess', definition: 'Folge von Aktivitäten, die ein Ergebnis für Kund:innen erzeugt: das WIE, im Unterschied zur Capability.', module: 'm2' },
  // m3 Landscape
  { term: 'Application Landscape', definition: 'Gesamtheit der Anwendungen eines Unternehmens und ihrer Schnittstellen.', module: 'm3' },
  { term: 'Applikationsportfolio', definition: 'Verzeichnis aller Anwendungen mit Steckbrief-Attributen wie Owner, Kosten, Technologie und Kritikalität.', module: 'm3' },
  { term: 'Bebauungsplan', definition: 'Landkarte, die zeigt, welche Anwendungen welche Capabilities oder Prozesse in welchen Bereichen unterstützen.', module: 'm3' },
  { term: 'Schatten-IT', definition: 'IT-Lösungen, die Fachbereiche ohne Wissen oder Steuerung der IT betreiben, z. B. Excel-Makros.', module: 'm3' },
  { term: 'Redundanz', definition: 'Mehrere Anwendungen decken dieselbe fachliche Funktion ab: ein Kandidat für Konsolidierung.', module: 'm3' },
  { term: 'Punkt-zu-Punkt-Integration', definition: 'Anwendungen sind direkt miteinander verbunden. Bei vielen Systemen wächst die Zahl der Schnittstellen stark.', module: 'm3' },
  // m4 Daten
  { term: 'Business Object', definition: 'Fachliches Informationsobjekt wie Vertrag, Partner oder Schaden, unabhängig von seiner technischen Speicherung.', module: 'm4' },
  { term: 'Data Object', definition: 'Daten, wie eine Anwendung sie verarbeitet; realisiert ein Business Object.', module: 'm4' },
  { term: 'Stammdaten', definition: 'Langlebige Grunddaten wie Partner oder Produkte, auf die viele Vorgänge verweisen (Master Data).', module: 'm4' },
  { term: 'Bewegungsdaten', definition: 'Daten aus Geschäftsvorfällen wie Zahlungen oder Schadenmeldungen, die laufend neu entstehen.', module: 'm4' },
  { term: 'Golden Source', definition: 'Das führende System, dessen Daten zu einem Business Object als maßgeblich gelten.', module: 'm4' },
  { term: 'CRUD-Matrix', definition: 'Tabelle, die zeigt, welche Anwendung ein Business Object anlegt (Create), liest (Read), ändert (Update) oder löscht (Delete).', module: 'm4' },
  { term: 'Data Owner', definition: 'Fachlich verantwortliche Rolle, die über Regeln, Qualität und Zugriff auf bestimmte Daten entscheidet.', module: 'm4' },
  { term: 'Data Steward', definition: 'Rolle, die Datendefinitionen pflegt und die Datenqualität im Alltag überwacht.', module: 'm4' },
  // m5 Lebenszyklus
  { term: 'TIME-Modell', definition: 'Portfolio-Bewertung nach fachlichem Wert und technischer Qualität mit den Kategorien Tolerate, Invest, Migrate und Eliminate.', module: 'm5' },
  { term: 'Tolerate', definition: 'TIME-Kategorie: technisch solide, fachlich wenig wertvoll. Weiterbetreiben, nur minimal investieren.', module: 'm5' },
  { term: 'Invest', definition: 'TIME-Kategorie: fachlich wertvoll und technisch gut. Gezielt ausbauen.', module: 'm5' },
  { term: 'Migrate', definition: 'TIME-Kategorie: fachlich wertvoll, technisch schwach. Funktion auf eine moderne Plattform überführen.', module: 'm5' },
  { term: 'Eliminate', definition: 'TIME-Kategorie: fachlich und technisch schwach. Abschalten oder ersetzen.', module: 'm5' },
  { term: 'Technologie-Radar', definition: 'Übersicht über Technologien in den Ringen Adopt, Trial, Assess und Hold als Empfehlung für Teams.', module: 'm5' },
  { term: 'End of Support', definition: 'Zeitpunkt, ab dem der Hersteller keine Wartung und keine Sicherheitsupdates mehr liefert.', module: 'm5' },
  { term: 'Technische Schulden', definition: 'Aufgeschobene technische Verbesserungen, die künftige Änderungen teurer und riskanter machen.', module: 'm5' },
  // m6 TOGAF
  { term: 'TOGAF', definition: 'Verbreitetes Framework für Enterprise Architecture mit der Architecture Development Method (ADM) als Kern.', module: 'm6' },
  { term: 'ADM', definition: 'Architecture Development Method: iterativer Zyklus von der Preliminary Phase über A bis H, Requirements Management in der Mitte.', module: 'm6' },
  { term: 'Architecture Vision', definition: 'ADM-Phase A: Umfang, Stakeholder und grobes Zielbild eines Architekturvorhabens festlegen.', module: 'm6' },
  { term: 'Statement of Architecture Work', definition: 'In Phase A vereinbartes Dokument zu Umfang, Vorgehen und Zeitplan der Architekturarbeit.', module: 'm6' },
  { term: 'Architecture Contract', definition: 'Vereinbarung zwischen Architektur und Umsetzung über einzuhaltende Vorgaben, v. a. in Phase G.', module: 'm6' },
  { term: 'Architecture Building Block (ABB)', definition: 'Herstellerneutraler Baustein, der eine benötigte Fähigkeit beschreibt; wird durch Solution Building Blocks umgesetzt.', module: 'm6' },
  { term: 'Gap-Analyse', definition: 'Vergleich von Ist- und Soll-Architektur, um fehlende, wegfallende und zu ändernde Elemente zu finden.', module: 'm6' },
  { term: 'Architecture Repository', definition: 'Ablage aller Architekturergebnisse, u. a. Landscape, Standards Information Base und Governance Log.', module: 'm6' },
  { term: 'Architekturprinzip', definition: 'Grundsätzliche Regel für Architekturentscheidungen, beschrieben mit Name, Statement, Rationale und Implications.', module: 'm6' },
  // m7 ArchiMate
  { term: 'ArchiMate', definition: 'Standardisierte Modellierungssprache für Unternehmensarchitekturen. Sie ist eine Sprache, keine Methode.', module: 'm7' },
  { term: 'Application Component', definition: 'ArchiMate-Element: modulare, austauschbare Softwareeinheit wie eine Anwendung oder ein Service.', module: 'm7' },
  { term: 'Application Service', definition: 'ArchiMate-Element: nach außen sichtbares Verhalten einer Anwendung, das andere nutzen.', module: 'm7' },
  { term: 'Serving', definition: 'ArchiMate-Beziehung: ein Element stellt seine Funktionalität einem anderen zur Verfügung.', module: 'm7' },
  { term: 'Realization', definition: 'ArchiMate-Beziehung: ein konkreteres Element setzt ein abstrakteres um.', module: 'm7' },
  { term: 'Plateau', definition: 'ArchiMate-Element: relativ stabiler Architekturzustand zu einem Zeitpunkt.', module: 'm7' },
  { term: 'Viewpoint', definition: 'Vorgabe, welche Elemente und Beziehungen eine Sicht für bestimmte Stakeholder zeigt.', module: 'm7' },
  // m8 Governance
  { term: 'Architektur-Governance', definition: 'Regeln, Rollen und Verfahren, mit denen Architekturentscheidungen gesteuert und überprüft werden: Leitplanken statt Kontrolle.', module: 'm8' },
  { term: 'Architecture Board', definition: 'Gremium, das über Architekturfragen von übergreifender Bedeutung entscheidet und Ausnahmen genehmigt.', module: 'm8' },
  { term: 'Architektur-Review', definition: 'Prüfung eines Vorhabens gegen Prinzipien, Standards und Zielbild, idealerweise früh im Projekt.', module: 'm8' },
  { term: 'Ausnahmegenehmigung', definition: 'Befristete, dokumentierte Erlaubnis, von einem Standard abzuweichen (in TOGAF: Dispensation, auch Waiver), mit Ablaufdatum und Rückführungsplan.', module: 'm8' },
  { term: 'Architecture Decision Record (ADR)', definition: 'Kurzes Dokument zu einer Architekturentscheidung mit Kontext, Entscheidung und Konsequenzen.', module: 'm8' },
  { term: 'Technologiekatalog', definition: 'Liste freigegebener Technologien mit Status, z. B. Standard, in Erprobung, auslaufend.', module: 'm8' },
  { term: 'Referenzarchitektur', definition: 'Wiederverwendbare Musterlösung für eine wiederkehrende Aufgabe, z. B. ein Webportal mit Backend.', module: 'm8' },
  { term: 'Paved Road', definition: 'Bequemer, vorbereiteter Standardweg (Vorlagen, Plattform), der die Einhaltung der Vorgaben einfach macht.', module: 'm8' },
  { term: 'Fitness Function', definition: 'Automatisierte Prüfung, ob eine Architektureigenschaft eingehalten wird, z. B. in der Build-Pipeline.', module: 'm8' },
  // m9 Roadmap
  { term: 'Übergangsarchitektur', definition: 'Geplanter, stabiler Zwischenzustand auf dem Weg zur Soll-Architektur (Transition Architecture).', module: 'm9' },
  { term: 'Strangler Fig', definition: 'Migrationsmuster: ein Altsystem wird Stück für Stück hinter einer Fassade durch neue Funktionen ersetzt.', module: 'm9' },
  { term: 'Big Bang', definition: 'Umstellung aller Funktionen zu einem Stichtag: einfach geplant, aber mit hohem Risiko.', module: 'm9' },
  { term: 'Parallelbetrieb', definition: 'Alt- und Neusystem laufen zeitweise gleichzeitig. Das senkt das Risiko, kostet aber doppelt.', module: 'm9' },
  { term: 'Business Case', definition: 'Begründung eines Vorhabens über Kosten, Nutzen und Risiken als Entscheidungsgrundlage.', module: 'm9' },
  { term: 'Total Cost of Ownership (TCO)', definition: 'Gesamtkosten einer Lösung über ihren Lebenszyklus inklusive Betrieb, Wartung und Ablösung.', module: 'm9' },
  // m10 Integration & Cloud
  { term: 'Event-driven Architecture', definition: 'Architekturstil, bei dem Anwendungen Ereignisse veröffentlichen und andere sie abonnieren: lose gekoppelt und zeitnah.', module: 'm10' },
  { term: 'API-Gateway', definition: 'Zentraler Eingang für APIs, der Sicherheit, Routing, Drosselung und Monitoring übernimmt.', module: 'm10' },
  { term: 'API-first', definition: 'Vorgehen, bei dem die Schnittstelle zuerst entworfen und abgestimmt wird, bevor implementiert wird.', module: 'm10' },
  { term: 'Lose Kopplung', definition: 'Systeme kennen voneinander nur stabile Schnittstellen und lassen sich unabhängig ändern und betreiben.', module: 'm10' },
  { term: 'Bounded Context', definition: 'Begriff aus Domain-driven Design: abgegrenzter Bereich, in dem ein Fachmodell und seine Begriffe eindeutig gelten.', module: 'm10' },
  { term: 'IaaS / PaaS / SaaS', definition: 'Cloud-Servicemodelle: Infrastruktur, Plattform oder fertige Software als Dienst, mit steigendem Anteil des Anbieters.', module: 'm10' },
  { term: 'Shared Responsibility', definition: 'Aufteilung der Verantwortung für Sicherheit und Betrieb zwischen Cloud-Anbieter und Kunde je nach Servicemodell.', module: 'm10' },
  { term: 'Vendor Lock-in', definition: 'Abhängigkeit von einem Anbieter, die einen Wechsel teuer oder schwierig macht.', module: 'm10' },
  { term: 'DORA', definition: 'EU-Verordnung zur digitalen operationalen Resilienz im Finanzsektor, gilt seit Januar 2025. Sie verpflichtet Finanzunternehmen u. a. zum Risikomanagement ihrer IKT-Drittdienstleister; kritische Anbieter unterliegen einer EU-Aufsicht.', module: 'm10' },
  { term: 'FinOps', definition: 'Zusammenarbeit von Finanzen, Technik und Fachbereich, um Cloud-Kosten transparent zu machen und zu steuern.', module: 'm10' },
];

export const glossary = entries.sort((a, b) => a.term.localeCompare(b.term, 'de'));

export function searchGlossary(list: GlossaryEntry[], query: string): GlossaryEntry[] {
  const q = query.trim().toLowerCase();
  return q ? list.filter((e) => (e.term + ' ' + e.definition).toLowerCase().includes(q)) : list;
}
