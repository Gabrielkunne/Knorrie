# Afspraken voor Knorrie

Praat Nederlands met de eigenaar en leg dingen eenvoudig uit.

## Werkwijze

1. Maak en test de wijziging lokaal. Push nog niets.
2. Laat zichtbare wijzigingen eerst zien in een artefact dat je zelf kunt uitproberen. Het voorbeeld mag geen echt spaargeld raken.
3. Push pas naar `main` na een duidelijk "ja" van de eigenaar. Alles in `main` staat meteen live op de website.
4. Werk direct in `main` en maak geen nieuwe branches op GitHub.

## Bij elke wijziging

- De website en de Android-app gebruiken allebei `index.html`. `styles.css` en `app.js` worden niet door `index.html` geladen.
- Verhoog `VERSION` in `sw.js`, anders krijgen gebruikers de update niet.
- `Knorrie.apk` is altijd up-to-date. Verandert `index.html` of iets in `android/`? Verhoog `versionCode` en `versionName` in `versie.json` (daarmee ziet de app dat er een update is), bouw de app (zie `README.md`) en zet de nieuwe `Knorrie.apk` in dezelfde commit. Zet de website dus nooit live zonder bijpassende APK.
- De nieuwe APK moet dezelfde handtekening hebben als de vorige, anders kan niemand bijwerken. Vraag de eigenaar om de sleutel als die er niet is.
- Zet de sleutel (`knorrie-sleutel.p12`, `keystore.properties`) nooit op GitHub en toon de wachtwoorden niet.
- Teksten zijn er in het Nederlands en het Engels.
