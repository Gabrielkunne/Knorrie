# Afspraken voor Knorrie

Praat Nederlands met de eigenaar en leg dingen eenvoudig uit.

## Werkwijze

1. Maak en test de wijziging eerst lokaal. Zet nooit iets live waarvan een test mislukt.
2. Zet de wijziging daarna altijd gelijk in `main`, zonder eerst te vragen, ook als er een voorbeeld bij hoort (dat geef je erbij). Alles in `main` staat meteen live op de website. De eigenaar heeft hier toestemming voor gegeven; dit geldt alleen voor wat de eigenaar heeft gevraagd.
3. Controleer na het pushen of de website, `versie.json` en `Knorrie.apk` live gelijk zijn aan de repository, en vertel kort wat er is veranderd. Geef bij zichtbare wijzigingen ook een artefact om de wijziging uit te proberen; wacht daarvoor niet met live zetten. Het voorbeeld mag geen echt spaargeld raken.
4. Werk direct in `main` en maak geen nieuwe branches op GitHub.

## Bij elke wijziging

- De website en de Android-app gebruiken allebei `index.html`. `styles.css` en `app.js` worden niet door `index.html` geladen.
- Verhoog `VERSION` in `sw.js`, anders krijgen gebruikers de update niet.
- `Knorrie.apk` is altijd up-to-date. Verandert `index.html` of iets in `android/`? Verhoog `versionCode` en `versionName` in `versie.json` (daarmee ziet de app dat er een update is), bouw de app (zie `README.md`) en zet de nieuwe `Knorrie.apk` in dezelfde commit. Zet de website dus nooit live zonder bijpassende APK.
- De nieuwe APK moet dezelfde handtekening hebben als de vorige, anders kan niemand bijwerken. Vraag de eigenaar om de sleutel als die er niet is.
- Zet de sleutel (`knorrie-sleutel.p12`, `keystore.properties`) nooit op GitHub en toon de wachtwoorden niet.
- Teksten zijn er in het Nederlands en het Engels.

## Synchroniseren

- `sync/worker.js` draait bij Cloudflare als `knorrie-sync` (D1-database `knorrie-sync`, limiet `LIMIET` 60 per minuut). Wijzig je het bestand, zet het daar dan ook neer; GitHub doet dat niet vanzelf.
- Test met een lokale opslagplek of een eigen testcode en ruim die daarna op. Raak bewaarde gegevens van anderen niet aan.

## Widgets

- `updateWidget()` in `index.html` stuurt kant-en-klare teksten naar `PotWidget.java`, dat ze tekent. In de layouts mogen alleen onderdelen die `RemoteViews` kent (dus geen `Space` of `View`).
- Verandert Knorries uiterlijk, vernieuw dan ook `res/drawable-nodpi/pig_*.webp`.
- Wazig is een ongedocumenteerde Samsung-truc: `widgetStyle` en `widgetSize` in `res/xml/widget_*.xml`, en een effen half doorzichtige kleur op `@android:id/background` (geen ronde vorm, One UI rondt zelf af). Kleuren staan in `values/` en `values-night/widget_colors.xml`.

## Spaardoelen, herinnering, feestdagen

- Het eerste doel staat in `goalName`, `goalAmountCents`, `goalDate`; de rest in `moreGoals`. Nieuwe gedeelde instellingen ook in `SHARED` (synchroniseren) zetten.
- De melding staat in `Reminder.java` (exacte wekker, anders schuift Android hem dagen; per toestel, alleen in de app).
- De kerstmuts staat in `index.html` (`.pig-santa`) en voor de widgets in `drawable-nodpi/santa.webp`.

## Vensters

- Een venster is `.modal-head`, `.modal-body` (alleen dit scrolt) en `.modal-foot` met de knoppen, die altijd in beeld blijven. Een nieuw venster krijgt dezelfde opbouw.

## Snelheid en zuinige stand

- `renderOverview` tekent grafiek en geschiedenis alleen als Overzicht openstaat, 50 regels tegelijk. Zet daar niet weer alle transacties in `renderAll`.
- Zuinige stand (`settings.eco`, per toestel, niet in `SHARED`): een nieuwe eindeloze animatie komt ook in de lijst `html[data-eco="on"]` onderaan de stijlen.
