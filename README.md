# Gridiron · Road to Legend

Deutschsprachige Football-Karriere für den Browser. Wähle eine von zehn Positionen und eines von zwölf Colleges. Simuliere drei oder vier College-Jahre, durchlaufe den Draft und spiele bis zum Rücktritt. Die Spielhilfe steht unter dem Fragezeichen.

Der Browser speichert eine aktive Karriere und die Rangliste lokal unter gridiron-v1. Der Start einer neuen Karriere ersetzt den aktiven Spielstand. Die Vorschau und die öffentliche Website haben getrennte Speicher.

Alle 32 Teamnamen dienen der Orientierung. Kürzel und Schilder sind eigene Darstellungen. Die Simulation verwendet vereinfachte Regeln und fiktive Ratings, Verträge und Saisonergebnisse. Keine offizielle NFL-Anwendung.

## Lokal testen

Starte im Projektordner `python3 -m http.server 3000 --directory site` und öffne http://localhost:3000/. Kein Build erforderlich. Das Titelbild ist KI-generiert. Anton wird lokal mit der Lizenz in site/OFL.txt eingebunden.

## GitHub Pages aktivieren

Dieses Repository ist privat. Dafür benötigt ein persönliches GitHub-Konto GitHub Pro oder einen entsprechenden höheren Tarif. Die Website selbst ist bei einem persönlichen Konto öffentlich erreichbar. Prüfe vorab Bildrechte und rechtliche Pflichtangaben.

1. Öffne [Settings → Pages](https://github.com/jannik-lueke/testwebsite/settings/pages). Wähle unter **Build and deployment → Source** den Eintrag **GitHub Actions**.
2. Prüfe den Pull Request unter **Files changed** und übernimm die Änderungen mit **Merge pull request → Confirm merge**.
3. Verfolge den Lauf unter **Actions → Website veröffentlichen**. Bei einem grünen Haken öffne **Settings → Pages → Visit site**.
4. Änderungen an main starten die Veröffentlichung automatisch. Falls du Pages erst später aktivierst, wähle unter **Actions → Website veröffentlichen → Run workflow** den Zweig main und starte den Lauf erneut.
