# Wuff & Gack

Ein kleines Ratespiel: Welche Hunde- oder Hühnerrasse ist auf dem Foto zu sehen? 100 Rassen, drei Stufen, Rekorde, und nach dem ersten Laden geht es auch ohne Internet.

- **Leicht, Mittel, Schwer:** Foto mit vier Namen oder ein Name mit vier Fotos. Die falschen Antworten sind möglichst ähnliche Rassen. Was schon gelöst ist, taucht nicht mehr als Antwort auf, außer in einzelnen gemischten Fragen, in denen eine Rasse mit einem anderen Foto wiederkommen kann.
- **Lupe:** Zuerst ist nur ein Ausschnitt zu sehen, frühes Raten bringt mehr Punkte.
- **Profi:** Namen eintippen, kleine Tippfehler zählen nicht.
- **Endlos:** alle Stufen gemischt, bis drei Fehler gemacht sind.
- **Sammelalbum:** Jede sicher erkannte Rasse wird zum Sticker.

Dateien:

- `rassen.js`: Rassen mit Stufe, Herkunft und Erkennungsmerkmal, ähnliche Rassen und andere Schreibweisen
- `fotos.js`: Fotos, Sticker, Ausschnitte und Bildnachweise (Bilder in `fotos/`, `sticker/` und `lupe/`)
- `spiel.js`: Spielregeln, `app.js` und `app.css`: Oberfläche
- `sw.js`: Speicher für das Spielen ohne Internet

Die Fotos stammen von Wikimedia Commons und stehen unter den im Spiel genannten Lizenzen (Startseite, „Alle Rassen und Fotos“). Schriften: Bagel Fat One und Figtree, SIL Open Font License.

Im Ordner `gezeichnet/` liegt eine zweite, eigenständige Fassung mit gezeichneten Tieren statt Fotos.

Im Ordner `version-1/` liegt der Stand vom 24.12.2026 unverändert zum Weiterspielen. Er wird nicht mehr geändert.
