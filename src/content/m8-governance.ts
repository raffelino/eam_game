import type { Module } from '../types';

export const m8: Module = {
  id: 'm8',
  title: 'Architektur-Governance',
  summary:
    'Wie Architektur im Alltag wirkt: Prinzipien und Standards, Architecture Board und Reviews, Architecture Decision Records und leichtgewichtige Leitplanken statt Kontrolle.',
  lessons: [
    {
      id: 'm8-l1',
      kind: 'lesson',
      title: 'Leitplanken',
      tasks: [
        {
          id: 'm8-l1-a1',
          type: 'single',
          prompt: 'Was ist das Hauptziel von Architektur-Governance?',
          options: [
            { id: 'a', text: 'Jedes Projekt im Detail freigeben, bevor es starten darf' },
            { id: 'b', text: 'Entscheidungen so lenken, dass sie zur Strategie und Zielarchitektur passen' },
            { id: 'c', text: 'Möglichst viele Architekturdokumente erzeugen' },
            { id: 'd', text: 'Die Technologiewahl ausschließlich dem EA-Team überlassen' },
          ],
          correct: 'b',
          explanation:
            'Governance sorgt dafür, dass viele dezentrale Entscheidungen in dieselbe Richtung zeigen. Gute Governance setzt Leitplanken und lässt Teams innerhalb davon frei entscheiden – sie ist kein Genehmigungsapparat.',
        },
        {
          id: 'm8-l1-a2',
          type: 'single',
          prompt: 'Welches Architekturprinzip ist im Alltag am ehesten entscheidungsfähig?',
          options: [
            { id: 'a', text: '„Wir bauen gute Software.“' },
            { id: 'b', text: '„IT soll das Business unterstützen.“' },
            { id: 'c', text: '„Kaufen vor Bauen: Für Nicht-Kernfähigkeiten setzen wir Standardsoftware oder SaaS ein.“' },
            { id: 'd', text: '„Alle Systeme müssen immer verfügbar sein.“' },
          ],
          correct: 'c',
          explanation:
            'Ein gutes Prinzip schließt Alternativen aus und hilft bei echten Entscheidungen. „Gute Software“ will niemand ablehnen – also entscheidet es nichts. „Immer verfügbar“ ist unbezahlbar und damit unglaubwürdig.',
        },
        {
          id: 'm8-l1-a3',
          type: 'multi',
          prompt: 'Woran erkennst du ein gutes Architekturprinzip?',
          options: [
            { id: 'a', text: 'Es ist knapp formuliert und für alle verständlich.' },
            { id: 'b', text: 'Man könnte sinnvoll auch das Gegenteil vertreten.' },
            { id: 'c', text: 'Es nennt ein konkretes Produkt samt Version.' },
            { id: 'd', text: 'Es gibt nur wenige davon – eher 10 als 50.' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            'Ist das Gegenteil absurd, ist das Prinzip eine Plattitüde. Konkrete Produkte gehören in Standards oder den Technologiekatalog, nicht in Prinzipien. Wenige Prinzipien bleiben im Kopf und werden angewendet.',
        },
        {
          id: 'm8-l1-a4',
          type: 'match',
          prompt: 'Ordne die Governance-Instrumente ihrer Beschreibung zu.',
          pairs: [
            { id: 'p1', term: 'Architekturprinzip', definition: 'Grundsätzliche, langlebige Leitlinie für Architekturentscheidungen' },
            { id: 'p2', term: 'Standard', definition: 'Verbindliche Vorgabe, z. B. für Technologie oder Schnittstellenformat' },
            { id: 'p3', term: 'Technologiekatalog', definition: 'Liste erlaubter Technologien mit Status und Lebenszyklus' },
            { id: 'p4', term: 'Referenzarchitektur', definition: 'Wiederverwendbare Musterlösung für einen typischen Anwendungsfall' },
          ],
          explanation:
            'Prinzipien sind abstrakt und ändern sich selten, Standards und Katalog werden konkret und regelmäßig gepflegt. Referenzarchitekturen zeigen, wie alles zusammenspielt – Teams können sie direkt übernehmen.',
        },
        {
          id: 'm8-l1-a5',
          type: 'sort',
          prompt: 'Welchen Status hat der Eintrag im Technologiekatalog?',
          categories: [
            { id: 'std', text: 'Standard – bevorzugt einsetzen' },
            { id: 'eval', text: 'In Erprobung – nur mit Absprache' },
            { id: 'aus', text: 'Auslaufend – nicht mehr neu einsetzen' },
          ],
          items: [
            { id: 'i1', text: 'Etablierte, unterstützte Datenbank, die viele Teams betreiben', category: 'std' },
            { id: 'i2', text: 'Neues Framework, das ein Pilotteam testet', category: 'eval' },
            { id: 'i3', text: 'Applikationsserver, dessen Herstellersupport bald endet', category: 'aus' },
            { id: 'i4', text: 'Konzernweit eingeführte Container-Plattform', category: 'std' },
            { id: 'i5', text: 'Excel/VBA als Basis für Fachanwendungen', category: 'aus' },
          ],
          explanation:
            'Der Status steuert Neueinsatz, nicht den Betrieb: Auslaufende Technik darf weiterlaufen, aber nicht in neue Lösungen. So schrumpft die Vielfalt mit der Zeit, ohne Big Bang.',
        },
        {
          id: 'm8-l1-a6',
          type: 'single',
          prompt: 'Ein Team fragt: „Warum gibt es überhaupt einen Technologiekatalog?“ Welche Antwort trifft den Kern?',
          options: [
            { id: 'a', text: 'Weniger Technologievielfalt senkt Betriebskosten, Know-how-Risiken und Sicherheitslücken.' },
            { id: 'b', text: 'Damit das EA-Team weiß, was es verbieten kann.' },
            { id: 'c', text: 'Weil Lizenzverträge es vorschreiben.' },
            { id: 'd', text: 'Damit jedes Team die neueste Technologie nutzen kann.' },
          ],
          correct: 'a',
          explanation:
            'Jede zusätzliche Technologie muss betrieben, gepatcht und beherrscht werden. Der Katalog macht diese Kosten sichtbar und bündelt Know-how – das Verbieten ist nur Mittel, nicht Zweck.',
        },
      ],
    },
    {
      id: 'm8-l2',
      kind: 'lesson',
      title: 'Board & Reviews',
      tasks: [
        {
          id: 'm8-l2-a1',
          type: 'single',
          prompt: 'Wer sollte in einem wirksamen Architecture Board vertreten sein?',
          options: [
            { id: 'a', text: 'Nur die Enterprise Architects' },
            { id: 'b', text: 'Architektur, IT-Betrieb, Security und Fachbereich – mit Entscheidungsbefugnis' },
            { id: 'c', text: 'Alle Projektleiter:innen, die gerade ein Projekt haben' },
            { id: 'd', text: 'Ausschließlich der Vorstand' },
          ],
          correct: 'b',
          explanation:
            'Ein Board aus reinen Architekt:innen wird schnell zum Elfenbeinturm. Mit Betrieb, Security und Fachbereich werden Entscheidungen breit getragen – und nur mit echter Befugnis sind sie verbindlich.',
        },
        {
          id: 'm8-l2-a2',
          type: 'order',
          prompt: 'Wann finden Architektur-Reviews im Projektverlauf typischerweise statt? Bring sie in die richtige Reihenfolge.',
          items: [
            { id: 'a', text: 'Ideen-Check: Passt das Vorhaben zur Strategie und Landschaft?' },
            { id: 'b', text: 'Lösungsarchitektur-Review vor der Umsetzungsentscheidung' },
            { id: 'c', text: 'Review während der Umsetzung bei wesentlichen Änderungen' },
            { id: 'd', text: 'Abnahme-Review vor dem Go-live' },
          ],
          explanation:
            'Je früher ein Review, desto billiger ist eine Kurskorrektur. Ein Review erst kurz vor dem Go-live kann meist nur noch Abweichungen dokumentieren.',
        },
        {
          id: 'm8-l2-a3',
          type: 'match',
          prompt: 'TOGAF unterscheidet Konformitätsstufen bei Compliance Reviews. Ordne zu.',
          pairs: [
            { id: 'p1', term: 'Fully conformant', definition: 'Spezifikation vollständig und ohne Abweichungen oder Extras umgesetzt' },
            { id: 'p2', term: 'Conformant', definition: 'Spezifikation vollständig umgesetzt, plus zusätzliche nicht spezifizierte Funktionen' },
            { id: 'p3', term: 'Compliant', definition: 'Nur Teile umgesetzt, diese aber genau gemäß Spezifikation' },
            { id: 'p4', term: 'Non-conformant', definition: 'Mindestens ein Merkmal widerspricht der Architekturspezifikation' },
          ],
          explanation:
            'Entscheidend ist der Unterschied zwischen „fehlt“ oder „zusätzlich“ und „widerspricht“: Nur der Widerspruch macht ein Projekt non-conformant. Dann braucht es eine Korrektur oder eine genehmigte Ausnahme.',
        },
        {
          id: 'm8-l2-a4',
          type: 'single',
          prompt: 'Das Board genehmigt einem Projekt eine Abweichung vom Standard (Ausnahme bzw. Dispensation). Was gehört unbedingt dazu?',
          options: [
            { id: 'a', text: 'Ein Ablaufdatum und ein Plan, wie die Lösung wieder standardkonform wird' },
            { id: 'b', text: 'Nichts weiter – genehmigt ist genehmigt.' },
            { id: 'c', text: 'Die sofortige Änderung des Standards' },
            { id: 'd', text: 'Eine Strafzahlung des Projekts' },
          ],
          correct: 'a',
          explanation:
            'Unbefristete Ausnahmen werden zum Schattenstandard. Mit Ablaufdatum, Begründung und Rückführungsplan bleibt die Abweichung sichtbar und wird wieder geprüft. Häufen sich Ausnahmen, ist eher der Standard zu überdenken.',
        },
        {
          id: 'm8-l2-a5',
          type: 'multi',
          prompt: 'Welche Themen gehören typischerweise vor das Architecture Board?',
          options: [
            { id: 'a', text: 'Antrag auf Ausnahme von einem Architekturstandard' },
            { id: 'b', text: 'Aufnahme einer neuen Technologie in den Technologiekatalog' },
            { id: 'c', text: 'Die Namensgebung einer Variable im Code' },
            { id: 'd', text: 'Eskalation, wenn sich zwei Bereiche über eine Datenhoheit nicht einigen' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            'Das Board entscheidet über Fragen mit Wirkung über ein einzelnes Team hinaus. Details der Umsetzung bleiben beim Team – sonst wird das Board zum Flaschenhals.',
        },
        {
          id: 'm8-l2-a6',
          type: 'single',
          prompt: 'Projekte warten wochenlang auf den nächsten Board-Termin. Was hilft am ehesten?',
          options: [
            { id: 'a', text: 'Board-Termine seltener ansetzen, dafür länger' },
            { id: 'b', text: 'Standardfälle vorab freigeben und nur Abweichungen ins Board bringen' },
            { id: 'c', text: 'Reviews ganz abschaffen' },
            { id: 'd', text: 'Jedes Projekt eine Woche vorher Unterlagen einreichen lassen' },
          ],
          correct: 'b',
          explanation:
            'Wer Standards und Referenzarchitekturen nutzt, braucht keine Einzelprüfung. So konzentriert sich das Board auf echte Abweichungen, und Governance wird nicht zur Bremse.',
        },
      ],
    },
    {
      id: 'm8-l3',
      kind: 'lesson',
      title: 'ADRs & agile Governance',
      tasks: [
        {
          id: 'm8-l3-a1',
          type: 'single',
          prompt: 'Wozu dient ein Architecture Decision Record (ADR)?',
          options: [
            { id: 'a', text: 'Er dokumentiert eine wichtige Entscheidung samt Kontext und Folgen – kurz und nachvollziehbar.' },
            { id: 'b', text: 'Er ersetzt das gesamte Architekturkonzept.' },
            { id: 'c', text: 'Er protokolliert jede Codeänderung.' },
            { id: 'd', text: 'Er ist der Vertrag zwischen Projekt und Board.' },
          ],
          correct: 'a',
          explanation:
            'Ein ADR beantwortet später die Frage „Warum ist das so?“. Er ist kurz, liegt oft direkt beim Code und wird nicht überschrieben, sondern bei neuer Lage durch einen neuen ADR abgelöst.',
        },
        {
          id: 'm8-l3-a2',
          type: 'order',
          prompt: 'Bring die Abschnitte eines klassischen ADR in die übliche Reihenfolge.',
          items: [
            { id: 'a', text: 'Titel' },
            { id: 'b', text: 'Status' },
            { id: 'c', text: 'Kontext' },
            { id: 'd', text: 'Entscheidung' },
            { id: 'e', text: 'Konsequenzen' },
          ],
          explanation:
            'Das ist das verbreitete Format nach Michael Nygard. Erst der Kontext macht die Entscheidung verständlich, die Konsequenzen zeigen ehrlich auch die Nachteile.',
        },
        {
          id: 'm8-l3-a3',
          type: 'sort',
          prompt: 'Welchen Status hat der ADR?',
          categories: [
            { id: 'vor', text: 'Vorgeschlagen' },
            { id: 'ang', text: 'Angenommen' },
            { id: 'abg', text: 'Abgelöst' },
          ],
          items: [
            { id: 'i1', text: 'Entwurf liegt dem Team zur Diskussion vor.', category: 'vor' },
            { id: 'i2', text: 'Entscheidung ist getroffen und gilt.', category: 'ang' },
            { id: 'i3', text: 'Ein neuerer ADR hat die Entscheidung ersetzt.', category: 'abg' },
            { id: 'i4', text: 'Wartet auf Feedback aus dem Architecture Board.', category: 'vor' },
            { id: 'i5', text: 'Wird seit Monaten im Projekt umgesetzt.', category: 'ang' },
          ],
          explanation:
            'Abgelöste ADRs werden nicht gelöscht, sondern verweisen auf ihren Nachfolger. So bleibt die Entscheidungshistorie nachvollziehbar.',
        },
        {
          id: 'm8-l3-a4',
          type: 'single',
          prompt: 'Was ist mit „Paved Road“ (auch „Golden Path“) gemeint?',
          options: [
            { id: 'a', text: 'Ein verbindlicher Projektplan für alle Vorhaben' },
            { id: 'b', text: 'Ein gut unterstützter Standardweg mit fertigen Vorlagen, Plattform und Automatisierung' },
            { id: 'c', text: 'Die Roadmap des EA-Teams' },
            { id: 'd', text: 'Ein Verbot aller nicht katalogisierten Technologien' },
          ],
          correct: 'b',
          explanation:
            'Die Paved Road macht den richtigen Weg zum bequemsten: Wer ihn nimmt, ist automatisch standardkonform. Abweichen bleibt möglich, kostet aber eigenen Aufwand.',
        },
        {
          id: 'm8-l3-a5',
          type: 'multi',
          prompt: 'Welche Maßnahmen gehören zu einer leichtgewichtigen, agilen Architektur-Governance?',
          options: [
            { id: 'a', text: 'Automatisierte Fitness Functions in der Build-Pipeline' },
            { id: 'b', text: 'Architekt:innen, die Teams als Enabling Team begleiten' },
            { id: 'c', text: 'Ein 80-seitiges Konzept als Pflicht vor jedem Sprint' },
            { id: 'd', text: 'Entscheidungen als ADRs direkt im Repository' },
          ],
          correct: ['a', 'b', 'd'],
          explanation:
            'Agile Governance verlagert Prüfungen in Automatisierung und Zusammenarbeit. Fitness Functions prüfen Architekturregeln bei jedem Build – lange Pflichtdokumente bremsen dagegen nur.',
        },
        {
          id: 'm8-l3-a6',
          type: 'single',
          prompt: 'Welche Kennzahl zeigt am ehesten, ob EAM wirkt?',
          options: [
            { id: 'a', text: 'Anzahl der modellierten Elemente im EAM-Repository' },
            { id: 'b', text: 'Anzahl der Folien in der Architekturpräsentation' },
            { id: 'c', text: 'Anteil der Anwendungen auf auslaufender Technologie, im Zeitverlauf' },
            { id: 'd', text: 'Anzahl der Board-Sitzungen pro Jahr' },
          ],
          correct: 'c',
          explanation:
            'Gute EAM-Kennzahlen messen Wirkung auf die Landschaft, z. B. technische Schulden, Redundanzen oder Time-to-Market. Modell- oder Folienzahlen messen nur Aktivität – ein Zeichen für PowerPoint-Architektur.',
        },
      ],
    },
  ],
  case: {
    id: 'm8-fall',
    kind: 'case',
    title: 'Noch eine Partnerdatenbank?',
    briefing:
      'Sabine Ort (Vertrieb) möchte für ein neues Maklerportal eine eigene Partnerdatenbank bauen lassen – mit einer Datenbanktechnologie, die nicht im Technologiekatalog steht. Das Projekt will in drei Monaten live gehen und hält das Architecture Board für eine Bremse. Dr. Jana Brinkmann bittet dich, den Fall für die nächste Board-Sitzung vorzubereiten.',
    tasks: [
      {
        id: 'm8-fall-a1',
        type: 'single',
        prompt: 'Welches Architekturprinzip verletzt die geplante eigene Partnerdatenbank am deutlichsten?',
        options: [
          { id: 'a', text: '„Eine Golden Source je Business Object“' },
          { id: 'b', text: '„Cloud zuerst“' },
          { id: 'c', text: '„Barrierefreiheit für alle Kundenoberflächen“' },
          { id: 'd', text: '„Mobile first für alle Kundenanwendungen“' },
        ],
        correct: 'a',
        explanation:
          'PARTNER-H ist die Golden Source für Partnerdaten, PartnerHub ist schon eine Redundanz. Eine dritte Partnerdatenbank verschärft das Datenhoheitsproblem und erhöht die Kosten – entgegen der Strategie 2028.',
      },
      {
        id: 'm8-fall-a2',
        type: 'multi',
        prompt: 'Was bereitest du für die Board-Sitzung vor?',
        options: [
          { id: 'a', text: 'Welche Partnerdaten das Maklerportal wirklich braucht und wo sie heute liegen' },
          { id: 'b', text: 'Eine Alternative: Anbindung an bestehende Partnerdaten über eine Schnittstelle' },
          { id: 'c', text: 'Eine Empfehlung, das Projekt grundsätzlich zu stoppen' },
          { id: 'd', text: 'Folgekosten einer weiteren Datenbanktechnologie für Betrieb und Security' },
        ],
        correct: ['a', 'b', 'd'],
        explanation:
          'Das Board braucht eine Entscheidungsgrundlage mit Bedarf, Alternativen und Kosten. Das Ziel ist, das Maklerportal zu ermöglichen – nicht es zu verhindern. Sonst bestätigt sich das Bild vom Board als Bremse.',
      },
      {
        id: 'm8-fall-a3',
        type: 'order',
        prompt: 'Das Projekt beantragt eine Ausnahme für die Datenbanktechnologie. Bring den Ablauf in die richtige Reihenfolge.',
        items: [
          { id: 'a', text: 'Projekt reicht Antrag mit Begründung und geprüften Alternativen ein' },
          { id: 'b', text: 'EA-Team bewertet Risiken und Folgekosten' },
          { id: 'c', text: 'Architecture Board entscheidet mit Ablaufdatum und Rückführungsplan und hält dies als ADR fest' },
          { id: 'd', text: 'Projekt setzt die Ausnahme um und arbeitet den Rückführungsplan ab' },
          { id: 'e', text: 'Zum Ablaufdatum erneut prüfen' },
        ],
        explanation:
          'Ohne dokumentierte Entscheidung und Wiedervorlage gerät die Ausnahme in Vergessenheit und wird zum Dauerzustand. Der ADR macht die Gründe auch für spätere Teams nachvollziehbar.',
      },
      {
        id: 'm8-fall-a4',
        type: 'match',
        prompt: 'Im Projekt fallen Vorwürfe gegen die Architektur. Ordne jedem Anti-Pattern die Beschreibung zu.',
        pairs: [
          { id: 'p1', term: 'Elfenbeinturm', definition: 'Architekt:innen entscheiden fern von Teams und Praxis' },
          { id: 'p2', term: 'PowerPoint-Architektur', definition: 'Schöne Zielbilder, die keine Umsetzung erreichen' },
          { id: 'p3', term: 'Governance als Bremse', definition: 'Prüfschleifen verzögern Projekte ohne erkennbaren Nutzen' },
        ],
        explanation:
          'Alle drei untergraben das Vertrauen in EAM. Die Gegenmittel: mit Teams zusammenarbeiten, Umsetzung messen und Standardfälle ohne Board-Termin ermöglichen.',
      },
      {
        id: 'm8-fall-a5',
        type: 'sort',
        prompt: 'Das Board will die Governance verbessern. Ist die Maßnahme eher Leitplanke oder Kontrolle?',
        categories: [
          { id: 'leit', text: 'Leitplanke – ermöglicht' },
          { id: 'kontr', text: 'Kontrolle – bremst' },
        ],
        items: [
          { id: 'i1', text: 'Fertige Vorlage für die Anbindung an Partnerdaten per API', category: 'leit' },
          { id: 'i2', text: 'Jede Schnittstelle einzeln vom Board freigeben lassen', category: 'kontr' },
          { id: 'i3', text: 'EA-Team berät das Projekt in den ersten Sprints', category: 'leit' },
          { id: 'i4', text: 'Review erst kurz vor dem Go-live', category: 'kontr' },
          { id: 'i5', text: 'Automatische Prüfung, ob nur Katalog-Technologien genutzt werden', category: 'leit' },
        ],
        explanation:
          'Leitplanken machen den richtigen Weg einfach und schnell. Kontrolle prüft nachträglich oder im Einzelfall – das kostet Zeit und findet Probleme erst, wenn die Korrektur teuer ist.',
      },
      {
        id: 'm8-fall-a6',
        type: 'sort',
        prompt: 'Jana will nach einem Jahr zeigen, ob die Governance wirkt. Ist die Kennzahl aussagekräftig?',
        categories: [
          { id: 'wirk', text: 'Misst Wirkung' },
          { id: 'akt', text: 'Misst nur Aktivität' },
        ],
        items: [
          { id: 'i1', text: 'Anzahl der Systeme mit eigenen Partnerdaten', category: 'wirk' },
          { id: 'i2', text: 'Anzahl der geschriebenen Architekturdokumente', category: 'akt' },
          { id: 'i3', text: 'Anteil abgelaufener, nicht zurückgeführter Ausnahmen', category: 'wirk' },
          { id: 'i4', text: 'Anteil neuer Vorhaben, die ohne Ausnahme auf Katalog-Technologien laufen', category: 'wirk' },
          { id: 'i5', text: 'Anzahl der Board-Sitzungen', category: 'akt' },
        ],
        explanation:
          'Wirkungskennzahlen zeigen, ob Redundanzen sinken, Ausnahmen zurückgeführt werden und Standards greifen. Dokumente und Sitzungen zu zählen sagt nichts darüber, ob die Landschaft besser wird.',
      },
    ],
  },
};
