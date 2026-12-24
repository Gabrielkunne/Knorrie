# Knorrie
 A Piggy bank for tracking the money you have, so you dont have to remember it or write it down somewhere 
 
it makes tracking your money fun and knorrie motivates you to put some money in him 

he begins sad and poor but the more money you put in him the happier he gets. His appearance changes to


## Installeren op Android

1. Open [`Knorrie.apk`](https://plonqi.github.io/Knorrie/Knorrie.apk) op je telefoon (Android 8 of nieuwer).
2. Tik op het gedownloade bestand en sta installeren uit deze bron toe.

De app werkt ook zonder internet. Met wifi of mobiel internet zoekt hij alleen naar een nieuwe versie en haalt die op; installeren bevestig je zelf. Je spaargeld staat alleen op je telefoon.

Gebruikte je Knorrie al op de website? Kies daar **Instellingen → Kopieer sync-code** en in de app **Instellingen → Plak sync-code**.

De website telt bezoeken met Cloudflare Web Analytics. De app doet dat niet, en je spaargeld gaat nooit mee.

## De app bouwen

De app staat in [`android/`](android) en gebruikt dezelfde `index.html` als de website. Verhoog bij elke nieuwe versie `versionCode` en `versionName` in `versie.json`, en daarna:

```
cd android
gradle assembleRelease    # app/build/outputs/apk/release/
```

Zet voor het ondertekenen `keystore.properties` en `knorrie-sleutel.p12` in `android/`. Die staan bewust niet op GitHub: alleen met dezelfde sleutel kan een nieuwe versie over de oude heen.
