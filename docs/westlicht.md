# Szenario: Westlicht Versicherung AG (fiktiv)

Alle Fälle spielen hier. Bitte nur diese Fakten verwenden und sie konsistent halten.

- Sitz: Köln. Ca. 2.800 Mitarbeitende, 1,9 Mio. Kund:innen.
- Sparten: Kfz, Hausrat/Wohngebäude, Haftpflicht, Leben.
- Vertrieb: eigener Außendienst, Makler, Online-Abschluss.
- Personen: **Martin Kessler** (CIO), **Dr. Jana Brinkmann** (Chief Architect, leitet das vierköpfige EA-Team), **Tobias Yilmaz** (Leiter Schaden), **Sabine Ort** (Leiterin Vertrieb), **Du** (neu im EA-Team, ehemals IT-Berater:in).
- Strategie 2028: „Digital zuerst“. Online-Abschluss in allen Sachsparten, Schadenmeldung in 24 h reguliert, Kosten der IT-Landschaft um 15 % senken, Ende des Host-Betriebs bis 2029.

## Applikationslandschaft (Auszug)

| Anwendung | Zweck | Technik / Alter | Zustand |
|---|---|---|---|
| **KOPS** | Bestandsführung Kfz und Sach | COBOL auf Host, seit 1994 | stabil, teuer, Know-how geht in Rente |
| **LIVIA** | Bestandsführung Leben | Standardsoftware, on-prem | ok, Hersteller-Support bis 2030 |
| **PARTNER-H** | Partnerverwaltung (Kunden, Vermittler) | Host | Golden Source für Partnerdaten, veraltet |
| **PartnerHub** | Partnerverwaltung für Online-Kanal | Java/Spring, 2020 | überschneidet sich mit PARTNER-H (Redundanz) |
| **Schadenportal** | Schadenmeldung und -bearbeitung | Java, Kubernetes, 2019 | modern, strategisch |
| **Mein Westlicht** | Kundenportal und App | React, Cloud | strategisch |
| **TARIFIX** | Tarifrechner Außendienst | Excel/VBA | Schatten-IT, fehleranfällig |
| **CRM-Cloud** | Vertriebssteuerung, Kampagnen | SaaS | neu eingeführt |
| **DocOut** | Dokumentenerstellung und Druck | Standardsoftware | austauschbar |
| **DWH** | Reporting, Aufsichtsmeldungen | Oracle | wichtig, aber langsam |
| **InkassoPro** | Beitragseinzug und Zahlungsverkehr | Standardsoftware | stabil |
