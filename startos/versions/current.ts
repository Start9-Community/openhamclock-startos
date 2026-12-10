import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '26.11.2:2',
  releaseNotes: {
    en_US: `Packaging update; OpenHamClock itself stays at 26.11.2.

- Requires StartOS 0.4.3 or later
- The WSJT-X and N1MM / DXLog ports now accept UDP only; they no longer open TCP
- Fixes package commands that could hang until they timed out
- Stopping the service no longer waits for a health check in progress`,
    es_ES: `Actualización del paquete; OpenHamClock sigue en la versión 26.11.2.

- Requiere StartOS 0.4.3 o posterior
- Los puertos de WSJT-X y N1MM / DXLog ahora solo aceptan UDP; ya no abren TCP
- Corrige comandos del paquete que podían quedarse colgados hasta agotar su tiempo de espera
- Detener el servicio ya no espera a que termine una comprobación de estado en curso`,
    de_DE: `Paketaktualisierung; OpenHamClock selbst bleibt bei 26.11.2.

- Erfordert StartOS 0.4.3 oder neuer
- Die Ports für WSJT-X und N1MM / DXLog nehmen nur noch UDP an und öffnen kein TCP mehr
- Behebt Paketbefehle, die bis zu ihrem Zeitlimit hängen bleiben konnten
- Das Stoppen des Dienstes wartet nicht mehr auf eine laufende Zustandsprüfung`,
    pl_PL: `Aktualizacja pakietu; sam OpenHamClock pozostaje w wersji 26.11.2.

- Wymaga StartOS 0.4.3 lub nowszego
- Porty WSJT-X oraz N1MM / DXLog przyjmują teraz tylko UDP i nie otwierają już TCP
- Naprawia polecenia pakietu, które mogły zawiesić się aż do upływu limitu czasu
- Zatrzymanie usługi nie czeka już na trwające sprawdzanie stanu`,
    fr_FR: `Mise à jour du paquet ; OpenHamClock reste en version 26.11.2.

- Nécessite StartOS 0.4.3 ou version ultérieure
- Les ports WSJT-X et N1MM / DXLog n'acceptent plus que l'UDP et n'ouvrent plus de TCP
- Corrige des commandes du paquet qui pouvaient rester bloquées jusqu'à leur délai d'expiration
- L'arrêt du service n'attend plus la fin d'une vérification d'état en cours`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
