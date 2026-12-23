# Graadje

Zie hoe warm de onderdelen van je telefoon zijn, op een draaibaar 3D-model van je eigen toestel.

- **Binnenin**: het achterglas gaat eraf en je ziet batterij, processor, geheugen, modem, camera's, laadpoort en luidspreker met hun temperatuur.
- **Warmtebeeld**: hoe de warmte zich over de telefoon verdeelt, voor en achter.
- **Buitenkant**: je toestel in de kleur die je zelf hebt.
- **Verloop**: de batterijtemperatuur van het afgelopen uur, etmaal of de afgelopen week. De app meet elk kwartier door als hij dicht is.

De app herkent je toestel vanzelf. Er zitten 40 modellen in van Samsung, Google, Apple, OnePlus, Xiaomi, Nothing en Fairphone. Staat het jouwe er niet bij, dan zie je een standaardtelefoon met de naam van jouw model.

## Wat is gemeten en wat is geschat?

Android geeft elke app de temperatuur van de **batterij**. Andere sensoren schermen de meeste fabrikanten af. Wat de app niet kan meten, schat hij uit de batterij, de drukte van de processor, het laden en de helderheid. Schattingen staan er met ± en zonder cijfer achter de komma.

Meer echte metingen krijg je door de app eenmalig toegang te geven vanaf een computer:

```
adb shell pm grant nl.graadje.app android.permission.DUMP
```

Wat dat oplevert, verschilt per fabrikant. Een iPhone geeft apps geen temperaturen in graden; iPhones kun je dus bekijken, maar niet meten.

De app heeft geen internetrecht. Alles blijft op je telefoon.

## Installeren

Zet [`Graadje.apk`](Graadje.apk) op je Android-telefoon (Android 8 of nieuwer), tik erop en sta installeren uit deze bron toe.

## Bouwen

De Android-app open je in Android Studio via de map `android/`, of:

```
cd android
gradle assembleDebug      # app/build/outputs/apk/debug/app-debug.apk
gradle testDebugUnitTest
```

De interface staat al gebouwd in `android/app/src/main/assets/`. Pas je iets aan in `src/` of `web/`:

```
npm install
npm test
npm run build     # bundelt en kopieert naar de Android-app
npm run thumbs    # nieuwe foto's voor de modelkiezer, na een wijziging aan een toestel
```

`web/index.html` in een browser openen kan ook; dan zie je voorbeeldwaarden.

## Een toestel toevoegen

Voeg in `src/phones.js` een regel toe met maten in millimeters, de plek van de camera's en de code die Android meldt (`Build.MODEL`). Het 3D-model, het binnenwerk en de labels volgen daaruit.

| Bestand | Wat |
|---|---|
| `src/phones.js` | alle toestellen en de herkenning |
| `src/phone3d.js` | bouwt een toestel in 3D |
| `src/heat.js` | grenzen per onderdeel, sensoren lezen, schatten |
| `src/stage.js` | licht, draaien, warmtebeeld |
| `src/main.js` | de interface |
| `android/.../Sensors.java` | leest de sensoren |
