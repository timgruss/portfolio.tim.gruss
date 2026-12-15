# Anleitung: Dein Portfolio auf GitHub Pages

Diese Datei dient nur dir als Hilfe. Du musst sie nicht hochladen.

## Was ist in diesem Ordner?

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | Startseite: 12 Mosaik-Kacheln (4 Spalten, 3 Reihen). Jede Kachel zeigt die Anordnung der Bilder des Projekts in einer Farbe, der Hauptfarbe des Projekts |
| `projekte/attraktor.html` usw. | eine Seite pro Projekt (12 Stück), Bilder und Texte als horizontales Mosaik |
| `info.html` | Kurzvita, Berufserfahrung, Ausbildung, Kontakt |
| `impressum.html`, `datenschutz.html` | Pflichtseiten, bitte prüfen |
| `css/style.css` | Farben, Schrift, Abstände (Hintergrund ist weiß) |
| `js/galerie.js` | Großansicht: Klick auf ein Bild öffnet es groß, Esc oder Klick schließt, Pfeiltasten blättern |
| `bilder/attraktor/` usw. | Bilder jedes Projekts (Luisenblock, Schuppen 4, Airspace, Sporthalle, Weingang, Bildungscamp, Pixelnord, Grid and Flow – Freiraum, Grid and Flow – Campus und cycling resource und Mixed Quartier sind fertig, bei den anderen liegen noch graue Platzhalter) |

**Wichtig zur Startseite:** Die Mosaik-Kacheln und ihre Farben werden aus den Bildern und ihrer Anordnung berechnet. Wenn du Bilder oder die Anordnung eines Projekts änderst, sag mir Bescheid, dann berechne ich die Kachel neu. Die Farbe einer Kachel kannst du auch von Hand ändern: In `index.html` steht beim Projekt ein Eintrag wie `<g fill="#9c8e6d">`, dort den Farbcode ersetzen.

### Welches Projekt hat welchen Bilderordner?

| Projekt | Ordner in `bilder/` | Seite in `projekte/` |
|---|---|---|
| Attraktor | `attraktor` | `attraktor.html` |
| Luisenblock Ost Berlin Mitte | `luisenblock-ost` | `luisenblock-ost.html` |
| Schuppen 4 Erweiterung | `schuppen-4` | `schuppen-4.html` |
| cycling resource for tomorrow | `cycling-resource` | `cycling-resource.html` |
| Mixed Quartier | `mixed-quartier` | `mixed-quartier.html` |
| Grid and Flow – Campus | `grid-and-flow-campus` | `grid-and-flow-campus.html` |
| Grid and Flow – Freiraum | `grid-and-flow-freiraum` | `grid-and-flow-freiraum.html` |
| Airspace | `airspace` | `airspace.html` |
| Erweiterung und Sanierung einer 3-fach-Sporthalle | `sporthalle` | `sporthalle.html` |
| Pixelnord | `pixelnord` | `pixelnord.html` |
| Weingang | `weingang` | `weingang.html` |
| Bildungscamp im Thüringer Wald | `bildungscamp` | `bildungscamp.html` |

## Schritt 1: Bilder

Am einfachsten schickst du mir die Bilder oder Pläne (auch als PDF) im Chat. Ich schneide sie zu, bringe sie auf Web-Größe, lege die Anordnung auf der Projektseite fest und berechne die Mosaik-Kachel samt Hauptfarbe für die Startseite.

Wenn du Bilder selbst austauschst:
1. Öffne den Ordner des Projekts, zum Beispiel `bilder/attraktor/`.
2. Dort liegen `bild-01.jpg` bis `bild-03.jpg` (Platzhalter).
3. Ersetze sie durch deine Bilder. **Der Dateiname muss gleich bleiben und die Endung `.jpg` sein.**
4. Bildgröße: ca. 1800 bis 2400 Pixel Breite, JPG, unter 800 KB pro Bild.
5. Die Kachel auf der Startseite bleibt dabei unverändert grau, bis ich sie neu berechne.

Mehr oder weniger Bilder oder eine andere Anordnung? Siehe Schritt 3.

## Schritt 2: Texte ändern

Öffne die Dateien mit einem Texteditor (z. B. Visual Studio Code, kostenlos, oder den Windows-Editor / TextEdit im Nur-Text-Modus). Nicht mit Word!

- **Projekttitel, Jahr, Status:** Auf der Startseite (`index.html`, unter der Kachel) und in der jeweiligen Projektseite. Wenn du etwas änderst, musst du es an beiden Stellen ändern.
- **Reihenfolge der Projekte:** Auf der Startseite ist jedes Projekt ein Block von `<li>` bis `</li>`. Verschiebst du einen Block, ändert sich die Reihenfolge. Das Raster füllt sich von links nach rechts und dann Reihe für Reihe.
- **Projekttext:** In `projekte/attraktor.html` (oder der Datei des jeweiligen Projekts) findest du den Bereich `<div class="zelle text" ...>`. Dort steht jeder Absatz zwischen `<p>` und `</p>`. Ersetze nur den Text dazwischen.
- **Angaben (Ort, Beteiligte ...):** Im Bereich `<dl class="angaben">`. Nicht benötigte Zeilen löschst du komplett (jeweils `<dt>...</dt><dd>...</dd>`).

## Schritt 3: Anordnung der Bilder auf einer Projektseite

Die Projektseite ist ein Raster mit 12 Spalten. Jedes Bild und jeder Text steht in einer Zelle, die oben bündig beginnt. Die Position steht direkt in der Datei, zum Beispiel:

```html
<figure class="zelle" style="grid-column: 4 / span 3; grid-row: 1">
```

Das heißt: Das Bild beginnt in Spalte 4, ist 3 Spalten breit und steht in der ersten Reihe. Je größer die Spaltenzahl hinter `span`, desto größer das Bild. Die Höhe ergibt sich automatisch aus dem Bild.

Weil die Mosaik-Kachel auf der Startseite aus dieser Anordnung berechnet wird, ändere ich sie am besten für dich. Sag mir einfach, was größer, kleiner oder woanders stehen soll.

Die Bildunterschrift (`data-caption="..."`) erscheint in der Großansicht. Der Alt-Text (`alt="..."`) ist eine kurze Bildbeschreibung, wichtig für Barrierefreiheit.

## Schritt 4: Impressum, Datenschutz, Info ausfüllen

- `impressum.html`: Name, Anschrift, E-Mail eintragen. Für eine öffentliche Seite in Deutschland ist das Pflicht.
- `datenschutz.html`: gilt so lange, wie du keine Kontaktformulare, Tracking oder externe Schriften einbaust. Name und Adresse eintragen und den Text vor der Veröffentlichung kurz durchlesen.
- `info.html`: Kurzvita, Ausbildung, Erfahrung, Kontakt. Einen Lebenslauf als PDF kannst du verlinken (Hinweis steht in der Datei).

## Schritt 5: Auf GitHub hochladen

1. Auf **github.com** kostenlos registrieren. Der Benutzername wird Teil der Adresse, wähle also etwas Passendes wie `vorname-nachname`.
2. Oben rechts auf **+** → **New repository** klicken.
3. Bei "Repository name" genau `deinbenutzername.github.io` eintragen (mit deinem echten Benutzernamen). Auf **Public** stellen und **Create repository** klicken.
4. Auf der neuen Seite den Link **uploading an existing file** anklicken.
5. Den **gesamten Inhalt** dieses Ordners (also `index.html`, `info.html`, `css`, `bilder`, `projekte` usw., nicht den Ordner `portfolio` selbst) per Drag-and-drop in das Fenster ziehen. `ANLEITUNG.md` kann weg bleiben.
6. Unten auf **Commit changes** klicken. Warte, bis der Upload fertig ist.
7. Nach 1 bis 2 Minuten ist die Seite unter `https://deinbenutzername.github.io` erreichbar.

Falls die Seite nicht erscheint: Im Repository auf **Settings** → **Pages** gehen und prüfen, dass bei "Source" **Deploy from a branch** und der Branch **main** mit Ordner **/ (root)** eingestellt ist.

## Änderungen später

- **Neue Bilder oder Dateien:** Im Repository **Add file** → **Upload files**. Gleiche Dateinamen ersetzen die alten.
- **Texte direkt ändern:** Datei im Repository anklicken, auf das Stift-Symbol klicken, bearbeiten, **Commit changes**.
- Nach jeder Änderung dauert es ca. 1 bis 2 Minuten, bis die Seite aktualisiert ist (Browser ggf. mit Strg+F5 bzw. Cmd+Umschalt+R neu laden).

## Farben und Schrift anpassen

In `css/style.css` ganz oben im Bereich `:root` stehen die wichtigsten Einstellungen, zum Beispiel:

```css
--hintergrund: #f4f2ee;   /* Hintergrund */
--text: #1a1a1a;          /* Textfarbe */
```

Für einen dunklen Look: `--hintergrund: #141414;`, `--text: #eeeeee;`, `--grau: #9a978f;` und `--linie: #333333;`.

## Eigene Domain (optional)

Wenn du später `vorname-nachname.de` nutzen möchtest: Domain bei einem Anbieter kaufen (ca. 1 bis 2 € pro Monat) und in GitHub unter **Settings** → **Pages** → **Custom domain** eintragen. Dort steht auch, welche DNS-Einträge du beim Domain-Anbieter setzen musst.

## Vor der Veröffentlichung prüfen

- Alle Platzhaltertexte ("Hier steht die Beschreibung ...", "Bildunterschrift ...") ersetzt?
- Impressum und Datenschutz ausgefüllt?
- Alle Bilder ausgetauscht und nicht zu groß?
- Keine Bilder oder Texte von anderen ohne Erlaubnis verwendet? Bei Gruppenarbeiten kennzeichnen, was dein Anteil war.
- Alles, was im Repository liegt, ist öffentlich sichtbar: keine privaten Dateien hochladen.

## Seite nur für Personen mit Link (nicht in Suchmaschinen)

Alle Seiten enthalten den Hinweis `noindex, nofollow` und im Hauptordner liegt eine `robots.txt`. Damit bittet die Seite Google, Bing und andere Suchmaschinen, sie nicht aufzunehmen. Die Adresse (z. B. `https://DEINNAME.github.io/REPOSITORY/`) erfährt dann nur, wem du sie schickst.

**Wichtig:**
- Das ist **kein Passwortschutz.** Wer den Link kennt oder weitergibt, kann die Seite sehen. Suchmaschinen halten sich in der Regel daran, aber nicht jede Software tut das.
- Wähle für das Repository einen Namen, der nicht leicht zu erraten ist (z. B. `portfolio-tg-k7m2` statt `portfolio`). Ein Repository kann in GitHub **Public** bleiben, die Seite wird dann trotzdem nur über den Link gefunden. Das Repository selbst ist aber öffentlich einsehbar, wenn jemand dein GitHub-Profil aufruft. Wenn du das nicht möchtest, braucht es ein kostenpflichtiges Konto für ein privates Repository mit Pages.
- Möchtest du die Seite später öffentlich machen: In `robots.txt` die Zeile `Disallow: /` löschen und in `build14.py`/den HTML-Dateien die Zeile `<meta name="robots" ...>` entfernen.
