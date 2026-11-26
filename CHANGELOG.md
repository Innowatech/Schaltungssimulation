# Changelog — AnlagenSim (Mechatronik & Fluidik Baukasten)

Alle Änderungen an diesem Projekt werden fortlaufend mit den Versionsnummern `1.0` bis `1.20` usw. dokumentiert.

## [1.21] — Aktuelle Version
### Hinzugefügt & Verbessert
- **24V-Farbumschalter (`Blau` / `Rot`)**: In der Kopfleiste und im Zahnrad-Menü kann die 24V-Leitungsfarbe flexibel zwischen Firmennorm (**Blau**) und Signal-Darstellung (**Rot**) umgeschaltet werden.
- **Dicke Doppelrohr-Optik für Wasser & Fluide**: Wasser-, Anolyt- und Katholyte-Leitungen werden deutlich dicker mit Rohrmantel und Innenwandspalt gezeichnet, um sich klar von dünnen blauen 24V- und blau-weißen 0V-Leitungen abzuheben.
- **Auto-Ausblenden für Eigenschaften inkl. Pin-Symbol**: Das Eigenschaften-Panel öffnet sich beim Fahren an den rechten Rand / auf „Eigenschaften“ sowie beim Klick auf das Bauteil-Zahnrad als schwebendes Overlay und schließt sich nach Verlassen mit der Maus wieder selbstständig (während Eingaben/Dropdowns geschützt; über das Pin-Symbol dauerhaft anheftbar).
- **Kürzere Kennzeichnung**: Überall auf `© 2026 #MAT` ohne „Copyright“-Präfix gekürzt.

## [1.20]
### Hinzugefügt & Behoben
- **Wasserzähler Direkt-Impuls an DDA & Ausgangs-Modus**: Der Kontakt-Impulsausgang (`Impuls`) arbeitet jetzt direkt auch ohne externe `+24V`-Hilfsversorgung und steuert die Grundfos DDA im Impulsbetrieb zuverlässig an. Über die neue Einstellung „Ausgangs-Modus“ lässt sich gezielt **Direkter Kontakt-Impuls (ohne 4–20 mA)**, **Nur 4–20 mA** oder **Impuls + 4–20 mA** wählen.
- **0V (Null-Volt) Klemmen & blau-weiße Verdrahtung**: Alle 24V-Bauteile, Klemmblöcke (umschaltbar `+24V` / `0V`) sowie das `24V DC Netzteil` (`0V`-Klemme) unterstützen jetzt normgerechte `0V`-Rückleiter in **blau-weiß** inkl. Polaritätsschutz.
- **Zentrale 0V-Steuerung (`0V Ein/Aus`) & automatischer 0V-Potentialverteiler**: Alle `0V`-Anschlüsse, der `0V`-Potentialverteiler und blau-weiße Leitungen lassen sich zentral in der Kopfleiste, Bibliothek oder im Inspektor ein- und ausblenden. Beim Einschalten von `0V` wird automatisch ein eigener `0V`-Potentialverteiler (z. B. `X2`) gesetzt und alle `0V`-Leitungen ohne Kabelknoten am Netzteil sauber darüber verdrahtet.

## [1.19]
### Verbessert (Anlagenbau-Schaltplan PDF)
- **EPLAN-/DIN-Layout**: Grüner Rahmen mit `0..9`-Spaltenleiste oben und kompaktem Schriftfeld (`Datum`, `Stand`, `Norm`, `AnlagenSim`, `Copyright © 2026 #MAT`, `Blatt X von Y`).
- **Deckblatt ohne Prüfhinweis-Box & eure Aderfarben**: Zeigt direkt Anlagentyp, Spannungsversorgung, Aderfarbencode (`+24 V DC = blau`, `0 V DC = blau-weiß`), Klemmleisten-Übersicht und Stückliste (BOM).
- **Grafische Kontakte & B1-Steuerkontakte**: Kontakte (`15-16/18`, `11-12/14`, `21-22/24`) inkl. angeschlossener `B1`-Steuerkontakte werden zeichnerisch als echte Schließer/Öffner mit Klemmennummern und roten `Blatt.Spalte`-Querverweisen dargestellt.
- **Permanentes `+24V` auf `A1` & Leitungsfarben**: Direkt versorgte Zeitrelais-Spulen (z. B. über `-X1`) erhalten eine durchgehende blaue Leitung ohne unnötiges Schaltersymbol; `+24V` wird in **Blau** und `0V` in **Blau-Weiß** gezeichnet.
- **Saubere Abstände unterhalb der `0V`-Schiene & ohne Hakenliste**: Zeitrelais-Betriebsart, Zielzeit, Bezeichnung und Kontaktspiegel liegen klar getrennt unter der `0V`-Sammelschiene; die Verdrahtungs-Hakenliste wurde entfernt.

## [1.18]
### Hinzugefügt & Verbessert
- **Modularer Anlagenbau-Schaltplan (PDF)**: Im Zahnrad-Menü generierbares DIN-A4-Querformat-PDF mit vier einzeln abwählbaren Abschnitten (Deckblatt/BOM, normnaher Stromlaufplan 230V/24V inkl. automatischer `0V`-Sammelschiene, `N`/`PE` & `24V→230V`-Koppelrelais, Klemmenplan/Hakenliste und Fluidik-R&I). Prüft zusätzlich alte JSONs (z. B. `A2` auf `+24V`) und korrigiert sie sicher auf `0V`.
- **Eigenständige HTML-Prozessanimation (`.html`)**: Exportiert eine offlinefähige Animationsdatei (wählbar `24h`, `48h`, `72h` oder frei, Endlos-Schleife standardmäßig aktiv) ohne Kabel/Klemmen mit Zeitregler, Live-Ticker und Log-Drawer.
- **In-App Ansichts-Umschalter (`Schaltplan` | `Animation`)**: Sauberer Prozessmodus ohne Klemmen und elektrische Leitungen (Zeitrelais bleiben sichtbar) mit schwebendem Live-Ablauf-Ticker.
- **230V AC Einspeisung (L/N/PE) in kräftigem Orange**: Neues Bauteil `Q1 230V L/N/PE` mit Schalter; Luftpumpen unterstützen nun `230V AC Direktanschluss` (Standard) sowie `24V Koppelrelais` und `Steckernetzteil`.
- **Kräftigere Sprudelblasen & Wellenoberfläche + Tiefblau für Wasser**: Animierte Wellenoberfläche und 11 kräftigere Luftblasen bei belüfteten Tanks; `Wasser` ist jetzt tiefes Blau zur klaren Trennung von Cyan-`Druckluft`.
- **Stillstand beim Laden**: Geladene JSON-Dateien und gespeicherte Pläne stehen zunächst auf Pause (`Start` startet den Ablauf).

## [1.17]
### Hinzugefügt & Verbessert
- **Kopfleiste („AnlagenSim“) & Zahnrad-Menü**: Titel gekürzt; gespeicherte Pläne direkt aus der Liste löschen oder laden, JSON-Import/-Export, PDF-Plan, Hell/Dunkel-Design, Ansicht zentrieren und App-Installation im neuen Zahnrad-Menü gebündelt.
- **Offline-Hinweis & Copyright**: Kompakter `Offline`-Badge neben `Copyright © 2026 #MAT` unten rechts (überdeckt nicht mehr die Zoom-Buttons).
- **Tank-Startfüllstand bei Reset & Zeitraffer-Fix**: Konfigurierbarer Startfüllstand für Reset (Standard `0%`), und die CSS-Höhenverzögerung wurde entfernt, damit sich die Tank-Visualisierung auch bei maximalem Zeitraffer absolut flüssig mit den Litern bewegt.
- **Große grüne Signalleuchten**: Alle schaltenden und elektrisch angesteuerten Bausteine zeigen nun eine helle, deutlich sichtbare grüne Status-LED.
- **Neue Bauteile**: **Leuchtmelder (Grün / Rot)** mit `+24V`-Eingang, **Wechselschalter (11 → 12/14)** sowie **AquaForte V-Serie Luftpumpe (`V-10`, `V-20`, `V-30`, `V-60`)** mit Cyan-Luftschlauch und animierter Sprudel-Belüftung im Tank.
- **Medium-Farbschema aktualisiert**: **Anolyt = Gelb**, **Katholyte = Grün**, **Wasser = Blau**, **Druckluft = Cyan**.

## [1.16]
### Hinzugefügt & Verbessert
- **Hell-/Dunkel-Umschaltung**: Über den Button in der oberen Leiste lässt sich die gesamte Oberfläche inkl. Arbeitsfläche, Bauteilen, Leitungen und Seitenleisten zwischen Dunkel- und Hell-Modus umschalten.
- **Proportionaler Zeitsprung („Sprung“ neben Zeit-Anzeige)**: Ermöglicht das direkte Vorspulen um feste Zeitspannen (`+1 Min` bis `+24 Std`) oder direkt auf eine Zielzeit (z. B. `23:30`). Füllstände, Zeitrelais und Schaltzustände werden dabei ereignisgenau proportional mitberechnet und lassen sich danach nahtlos mit dem Zeitraffer weiterführen.
- **Mausrad-Zoom, 5%-Zoomstufen & PWA-Fix**: Das Mausrad zoomt direkt an der Zeigerposition (non-passive Listener + `fixed inset-0`-Layout), sodass die obere Kopfleiste auch in der installierten PWA beim Zoomen immer sichtbar bleibt. Die manuellen `+/-`-Buttons zoomen nun in feinen `5%`-Schritten.
- **Kopfleisten-Scroll-Pfeile & gespiegeltes Eigenschaften-Panel**: Pfeile an den Rändern der Kopfleiste signalisieren weitere Werkzeuge zum Scrollen; der Button zum Ausblenden des Eigenschaften-Panels liegt jetzt spiegelbildlich zur Bauteil-Bibliothek links direkt an der Arbeitsfläche.
- **Copyright-Vermerk**: `© 2026 @MAT` dezent auf der Arbeitsfläche und im Changelog hinterlegt.

## [1.15]
### Hinzugefügt & Verbessert
- **Automatischer 24V-Potentialverteiler (Klemmblock X1) beim JSON-Import**: Beim Laden von externen Projekt-Dateien (wie `katholyte.json`) wird nun vollautomatisch ein zentraler 24V-Potentialverteiler (`terminal_block`) zwischen das Netzteil und alle Verbraucher geschaltet. Alle 24V-Versorgungsleitungen (wie `A1` und `15` der Zeitrelais) werden sauber über die Klemmen `out_1`, `out_2` usw. des Klemmblocks verteilt, exakt wie im professionellen Schaltschrankbau.

## [1.14]
### Hinzugefügt & Verbessert
- **Leitungs-Normalisierung für externe JSON-Projekte (wie `katholyte.json`)**: Verbindungen aus externen Schaltplänen werden nun automatisch korrekt von Ausgang/Spannungsquelle zu Eingang geroutet. Dadurch leuchten alle Leitungen beim Einschalten des Netzteils sofort rot auf und der Stromfluss sowie die Zeitrelais-Schaltung funktionieren einwandfrei.

## [1.13]
### Hinzugefügt
- **Intelligenter JSON-Projekt-Adapter (z. B. für deine `katholyte.json`)**: Die App liest nun nicht mehr nur eigene Export-Dateien ein, sondern verfügt über einen automatischen Übersetzer für externe Projekt-Dateien (mit benutzerdefinierten Typen wie `VoltageSource`, `Tele_E1ZM10`, `SolenoidValve3_2`, `Tank` und verschachtelten `connections`-Objekten). Die hochgeladene Datei wird fehlerfrei erkannt und die Schaltung automatisch auf der Arbeitsfläche aufgebaut!

## [1.12]
### Hinzugefügt
- **Dynamische Verdrahtungs-Hilfe im Eigenschaften-Panel**: Sobald das Zeitrelais ausgewählt wird, zeigt eine übersichtliche Live-Box direkt unter der Funktionsauswahl an, wie die Klemmen (`A1`, `B1`, `15/16/18`) für die gerade aktive Funktion (`E`, `R`, `Ws`, etc.) verdrahtet werden müssen (z. B. ob `B1` angeschlossen sein muss oder offen bleiben darf).

## [1.11]
### Verbessert
- **Hindernis-Umfahrung für alle Leitungen (Hanan-Grid A\*)**: Sämtliche Elektro-, Analog- und Fluidleitungen umfahren alle Bauteile konsequent außen herum — keine Leitung läuft mehr versteckt unter einem Bauteil oder Igel hindurch, inklusive Live-Neuverlegung beim Verschieben.
- **Automatischer Mindestabstand beim Platzieren/Verschieben**: Liegt ein Bauteil beim Ablegen oder Verschieben näher als `36 px` an einem Nachbarbauteil, verschiebt es sich automatisch ein Stück auf den nächstgelegenen freien Platz, damit immer genug Leitungs- und Klemmenraum bleibt.

## [1.10]
### Hinzugefügt & Verbessert
- **Elektrisches Brücken & Durchschleifen**: Direkte Drahtbrücken zwischen Eingängen am selben Bauteil (z. B. `A1 → 15` oder `A1 → B1` am Zeitrelais, `A1 → 11` am Schütz), Selbsthalte-Rückführungen (z. B. `18 → B1` / `14 → A1`) sowie Weiterbrücken von Bauteil zu Bauteil (`K1 A1 → K2 A1`) werden vollständig simuliert.
- **Eigenschaften-Panel („Klemmen & Einzel-Leitungen“)**: Zeigt ab sofort unter jeder Klemme direkt deren volle Funktionsbeschreibung (z. B. `Öffner NC`, `Schließer NO`, `Wechsler COM`) und beschriftet das Einzel-Abklemmen klar mit **„Trennen“** samt `Ja/Nein`-Rückfrage.

## [1.9]
### Behoben
- **Bauteile einzeln verschieben**: `e.stopPropagation()` im `onPointerDown`-Handler von `ComponentNode` ergänzt und globales Fenster-Tracking für flüssiges Verschieben einzelner Bausteine ohne Mitbewegen des Hintergrunds umgesetzt.
- **Sichtbarkeit neu angeschlossener Leitungen**: Unveränderliche Array-Zuweisung (`this.connections = [...this.connections, conn]`) in `SimulationEngine` ergänzt, sodass `useMemo` die Leitungsdarstellung sofort neu zeichnet; außerdem `objectBoundingBox`-SVG-Filter auf exakt geraden 90°-Linien durch reine Vektor-Glow-Pfade ersetzt.
- **Kabel & Leitungen zuverlässig anschließen**: Verdrahtung unterstützt nun sowohl Klick-Klick als auch direktes Ziehen von Klemme zu Klemme mit vergrößerten 24-px-Klemmen-Trefferflächen und korrekter `z-index`-Schichtung über den Leitungsbahnen.

## [1.8]
### Hinzugefügt & Verbessert
- **TELE ENYA E1ZM10 Multifunktions-Zeitrelais (nach Datenblatt)**: Originalgetreue Klemmen (`A1`, `B1` Steuerkontakt, Wechsler `15–16–18`), alle 7 Funktionen (`E` Einschaltverzögert, `R` Rückfallverzögert, `Ws` Einschaltwischend, `Wa` Ausschaltwischend, `Es` Einschaltverzögert mit Steuerkontakt, `Wu` Einschaltwischend spannungsgesteuert, `Bp` Blinker pausenbeginnend), alle 7 Zeitbereiche (`1s` [50ms–1s] bis `100h` [5h–100h]), 5–100%-Skala sowie `U/t`- und `R`-LED-Statusanzeige.
- **Ergonomie & Bedienung**:
  - Bauteile lassen sich über eine **5-Pixel-Bewegungsschwelle** flüssig verschieben; alle angeschlossenen Leitungen wandern mit.
  - Browser-/Touch-Kontextmenü am Baustein deaktiviert; das **Zahnrad-Symbol** am Baustein öffnet direkt die Eigenschaften.
  - **90°-Orthogonales Routing**: Rechtwinklige Leitungsführung mit automatischer Abstandstrennung, Brücken-Sprungbogen bei Elektrik/Analog und Unterbrechungslücke bei kreuzenden Fluidrohren.
  - **Einzelnes Trennen mit Bestätigung**: Jede Leitung einzeln an der ausgewählten Leitung oder pro Klemme im Eigenschaften-Panel nach `Ja/Nein`-Bestätigung lösbar.
- **Leerer Start, Speicherliste & PDF-Plan-Viewer**: Start mit leerer Arbeitsfläche, lokale Simulations-Speicherliste (`localStorage`) und integrierter lokaler PDF-/Bild-Betrachter (`PDF-Plan`) zum direkten Nachbauen.
- **Erzeuger, Tanks & Dosiertechnik**:
  - **Erzeuger**: Getrennte Produktionsmengen für **Anolyte (blau)** und **Katholyte (grün)**, direkter Hand-Stopp-Taster, MIN/MAX-Hysterese (Anolyte ist führend; Überschuss-Katholyte wird über 3/2-Wege-Ventil in den Gulli geführt).
  - **Anolyte- & Katholyte-Tanks**: Konfigurierbare Schwimmerlanzen (inkl. Kontakte je Schaltpunkt invertierbar) und 0–4 Sauglanzen-Anschlüsse.
  - **Neue Bauteile**: **Gulli / Ablauf**, **Hauptwasserleitung**, **Wasserzähler** (Impuls-Taktung + 4–20mA), **Dosierpumpe (Grundfos DDA 17-7 / 60-10 / 120-7 / 200-4)**, **T-Stück** (`1→2` / `2→1`) und **Impfstelle** (inkl. Direkt-Einfügen in bestehende Rohre und `mL/m³`-Konzentrationsberechnung).

## [1.7]
### Behoben
- **GitHub Actions `ERESOLVE`-Fehler**: `npm install --legacy-peer-deps` in `.github/workflows/deploy.yml` ergänzt, um den optionalen Peer-Dependency-Konflikt zwischen `vite@8` und `esbuild@0.25` sauber aufzulösen.
- **Vite 8 Config**: `__dirname` in `vite.config.ts` auf `import.meta.dirname` umgestellt.

## [1.6]
### Behoben
- **GitHub Actions Build**: `cache: npm` und hartes `npm ci` in `.github/workflows/deploy.yml` durch automatische Lockfile-Prüfung (`npm ci` falls `package-lock.json` vorhanden, sonst `npm install`) ersetzt, damit der Build auch ohne `package-lock.json` sauber durchläuft.

## [1.5]
### Hinzugefügt
- **Installierbare PWA (PC & Smartphone)**: Vollständiges Web App Manifest (`standalone`), Service Worker mit Offline-Caching, hochauflösende App-Icons (`any`, `maskable`, `apple-touch-icon`), In-App-Installationsbutton (inkl. iOS-Safari-Anleitung) sowie Offline-Statusanzeige.
- **GitHub Pages Release-Workflow**: Automatisierte Build- und Deployment-Pipeline unter `.github/workflows/deploy.yml` mit dynamischer `base`-Pfad-Erkennung.
- **Mobile- & Touch-Optimierung**: Responsive Drawer-Panels auf schmalen Bildschirmen (`< 768px`), `100dvh`-Layout und `touch-none` auf der Arbeitsfläche für sauberes Verschieben auf Touch-Geräten.

## [1.4]
### Behoben & Verbessert
- **Schwimmerlanze (Separat)**: Behoben: `TypeError: can't access property "toFixed", levelPct is undefined` beim Rendern der getrennten Schwimmerlanze. `tankLevelPct` wird nun in der Simulation zuverlässig aus dem verknüpften Tank ermittelt und in der UI mit sicheren Fallbacks formatiert.

## [1.3]
### Hinzugefügt
- **Ein- und ausblendbare Seitenleisten**: Sowohl die linke **Bauteil-Bibliothek** als auch das rechte **Eigenschaften-/Fehler-Panel** lassen sich jetzt über die Schaltflächen in der Panel-Kopfzeile mit einem Klick ausblenden und über die schwebenden Rand-Buttons auf der Arbeitsfläche jederzeit wieder einblenden.

## [1.2]
### Hinzugefügt
- **Integriertes Changelog & Versionierung**: Einführung der fortlaufenden Versionszählung (`1.0`, `1.1`, `1.2`, …), gepflegt in `CHANGELOG.md` sowie direkt über die Versionsschaltfläche in der Steuerleiste abrufbar.

## [1.1]
### Hinzugefügt
- **Schaltplan Speichern & Laden (JSON)**: Explizite Buttons „Speichern“ und „Laden“ in der Steuerleiste zum Exportieren und Importieren kompletter Schaltpläne inklusive Parametern, Leitungen und Fehlerzuständen.
- **Fehler-Simulation & Diagnose**: Gezielte und zufällige Fehler (Kurzschluss, unterbrochene/blockierte Leitung, klemmendes Ventil, Ausfall der Spannungsversorgung) mit visueller Hervorhebung auf der Arbeitsfläche, Lokalisierung und Echtzeit-Auswirkungsanalyse im Diagnose-Tab.
- **Neue Bauteile (Logik & Messtechnik)**:
  - **Stromwandler**: Misst reale Stromstärke (A) nachgeschalteter Verbraucher und gibt `4–20 mA` oder `0–10 V` aus.
  - **Messumformer**: Wandelt Signale (`0–10 V → 4–20 mA`, `0–24 V → 4–20 mA`, `4–20 mA → 0–10 V`) inklusive einstellbarem 24V-Grenzwertausgang und Test-Slider.
  - **Logikgatter**: `AND`, `OR` und `NOT` für die 24V-Signalverarbeitung.
- **Neue Anlagen-Vorlage**: „Messtechnik & Logik (4–20mA + Gatter)“.

## [1.0]
### Hinzugefügt
- **Modulare Arbeitsfläche & OOP-Simulationskern**: Drag & Drop aus der Bauteil-Bibliothek, Klemmen-Verdrahtung per Mausklick, Pan & Zoom sowie erweiterbare `SimComponent`-Basisklasse.
- **Start-Bauteile**:
  - Spannungsquelle (`24V DC`) & Taster/Schalter (`Schalter rastend`, `Taster NO/NC`)
  - Zeitrelais (`Ansprechverzögert`, `Rückfallverzögert`, `Taktgeber` in `Sek / Min / Std`, Spule `A1`, Wechsler `15–16–18`)
  - Hilfsrelais / Schütz (Spule `A1`, `2x Wechsler`)
  - Tank (Liter einstellbar, animierte Füllstandsanzeige & manueller Test-Slider)
  - Schwimmerlanze (Tank-Zuordnung, Min-/Max-Schwellwerte in %)
  - Erzeuger-Anlage (`Liter/Stunde`, Freigabe & Sperre bei „Tank Voll“)
  - 3/2-Wege-Magnetventil & 2/2-Wege-Magnetventil (`NC / NO`)
  - Ablassventil / Verbraucher (`Liter/Stunde`)
- **Steuerleiste & Visualisierung**: Start/Pause, Einzelschritt (+1s), Reset, simulierte Gesamtzeit (`Tage : Stunden : Minuten`), stufenloser Zeitraffer (`1x`, `10x`, `60x`, `600x`, `3600x`), leuchtende 24V-Leitungen und animierte Fluid-Rohre.
