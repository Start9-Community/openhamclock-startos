import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '26.11.2:0',
  releaseNotes: {
    en_US: `Updated OpenHamClock to 26.11.2.

- New: the VOACAP propagation map draws on the 3D globe and follows Time Shift, using NOAA's 27-day forecast for the days ahead
- New: Time Shift plays forward, so satellites, the sun, moon and grey line move
- New: solar, sun and moon badge builder at /badges
- New: the creator of a shared incident can end it for everyone
- Fix: the Propagation panel's LUF matches its band bars
- Fix: removing a station from one net's roster no longer drops it from your other nets
- Fix: compressed APRS telemetry is decoded instead of shown as garbage text

[Full release notes](https://github.com/accius/openhamclock/releases)`,
    es_ES: `OpenHamClock actualizado a 26.11.2.

- Nuevo: el mapa de propagación VOACAP se dibuja en el globo 3D y sigue el desplazamiento temporal, con el pronóstico de 27 días de NOAA para los días siguientes
- Nuevo: el desplazamiento temporal se reproduce hacia adelante, y los satélites, el sol, la luna y la línea gris se mueven
- Nuevo: generador de insignias solares, del sol y de la luna en /badges
- Nuevo: quien crea un incidente compartido puede cerrarlo para todos
- Corrección: la LUF del panel de propagación coincide con sus barras de bandas
- Corrección: quitar una estación de la lista de una red ya no la quita de sus otras redes
- Corrección: la telemetría APRS comprimida se decodifica en lugar de mostrarse como texto ilegible

[Notas completas de la versión](https://github.com/accius/openhamclock/releases)`,
    de_DE: `OpenHamClock auf 26.11.2 aktualisiert.

- Neu: Die VOACAP-Ausbreitungskarte wird auf dem 3D-Globus gezeichnet und folgt der Zeitverschiebung, für die kommenden Tage mit der 27-Tage-Prognose der NOAA
- Neu: Die Zeitverschiebung läuft vorwärts ab, sodass sich Satelliten, Sonne, Mond und Graulinie bewegen
- Neu: Generator für Sonnen-, Sonnenbild- und Mond-Badges unter /badges
- Neu: Wer einen gemeinsamen Einsatz angelegt hat, kann ihn für alle beenden
- Behoben: Die LUF im Ausbreitungs-Panel passt zu seinen Bandbalken
- Behoben: Eine Station aus der Liste eines Netzes zu entfernen, entfernt sie nicht mehr aus Ihren anderen Netzen
- Behoben: Komprimierte APRS-Telemetrie wird dekodiert statt als unlesbarer Text angezeigt

[Vollständige Versionshinweise](https://github.com/accius/openhamclock/releases)`,
    pl_PL: `Zaktualizowano OpenHamClock do 26.11.2.

- Nowość: mapa propagacji VOACAP jest rysowana na globusie 3D i podąża za przesunięciem czasu, z 27-dniową prognozą NOAA na kolejne dni
- Nowość: przesunięcie czasu odtwarza się do przodu, a satelity, słońce, księżyc i szara linia się poruszają
- Nowość: kreator odznak słonecznych, słońca i księżyca pod adresem /badges
- Nowość: twórca wspólnego zdarzenia może je zakończyć dla wszystkich
- Poprawka: LUF w panelu propagacji zgadza się z jego paskami pasm
- Poprawka: usunięcie stacji z listy jednej sieci nie usuwa jej już z Twoich pozostałych sieci
- Poprawka: skompresowana telemetria APRS jest dekodowana zamiast wyświetlana jako nieczytelny tekst

[Pełne informacje o wydaniu](https://github.com/accius/openhamclock/releases)`,
    fr_FR: `OpenHamClock mis à jour en 26.11.2.

- Nouveau : la carte de propagation VOACAP s'affiche sur le globe 3D et suit le décalage temporel, avec la prévision à 27 jours de la NOAA pour les jours à venir
- Nouveau : le décalage temporel se lit en avant, et les satellites, le soleil, la lune et la ligne grise se déplacent
- Nouveau : générateur de badges solaires, du soleil et de la lune sur /badges
- Nouveau : le créateur d'un incident partagé peut y mettre fin pour tout le monde
- Correction : la LUF du panneau de propagation correspond à ses barres de bandes
- Correction : retirer une station de la liste d'un réseau ne la retire plus de vos autres réseaux
- Correction : la télémétrie APRS compressée est décodée au lieu d'apparaître comme du texte illisible

[Notes de version complètes](https://github.com/accius/openhamclock/releases)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
