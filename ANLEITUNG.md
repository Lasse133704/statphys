# Statistische Physik – Lernapp auf Android

Das Paket ist eine installierbare Web-App (PWA). Sie läuft auf dem Handy wie eine normale App, hat ein eigenes Icon, öffnet ohne Browserleiste und funktioniert nach dem ersten Start auch offline.

## Variante 1: Über eine Webadresse (empfohlen)
1. Lade den Inhalt dieses Ordners auf einen kostenlosen Hoster mit HTTPS hoch, zum Beispiel GitHub Pages, Netlify (Drag and Drop) oder Cloudflare Pages.
2. Öffne die Adresse auf dem Android-Handy in Chrome.
3. Tippe auf das Menü (drei Punkte) und dann auf „App installieren“ (oder „Zum Startbildschirm hinzufügen“).
4. Beim ersten Start einmal online sein, damit auch die Formelbibliothek (MathJax) gespeichert wird. Danach geht alles offline.

## Variante 2: Echte APK-Datei
Auf pwabuilder.com die Adresse aus Variante 1 eingeben, „Package for stores“ und „Android“ wählen und die APK herunterladen. Die APK lässt sich auf dem Handy installieren (Installation aus unbekannten Quellen erlauben).

## Hinweise
- Der Lernfortschritt wird im Browserspeicher des Handys abgelegt. Er gilt nur für diese Adresse und dieses Gerät. Löschst du die Website-Daten von Chrome, ist er weg.
- Soll die App aktualisiert werden, die Dateien auf dem Hoster ersetzen und in `sw.js` die Zahl bei `CACHE` erhöhen (zum Beispiel `statphys-v2-2`).
- Der Ordner lässt sich nicht per Doppelklick von der Datei aus als App installieren, da dafür HTTPS nötig ist. Die Datei `index.html` funktioniert aber auch allein im Browser.
