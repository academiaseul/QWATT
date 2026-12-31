# Registro de cambios · QWATT

Lo que hicimos cada semana de los sprints de Instawards Chile: el primero empezó el 19 oct 2026 y el segundo, el 14 dic 2026. El trabajo anterior al 19 oct 2026 está en [docs/PRIOR-WORK.md](docs/PRIOR-WORK.md).

*Traducción al español. El texto oficial es [CHANGELOG.md](CHANGELOG.md), en inglés.*

## Instaward #2, semana 3 (28 de diciembre de 2026 al 3 de enero de 2027)

*En curso. Escrito el lunes 28 de diciembre, actualizado el martes 29 de diciembre. Toda la energía es simulada; solo Stellar testnet.*

### Resumen
Los doce rechazos corrieron en Stellar testnet el 28 de diciembre: 12 de 12 rechazados por el motivo esperado y 7 de 7 controles aprobados. El archivo de eventos es público desde el 29 de diciembre: cualquiera puede correr la conciliación v3 y la comprobación de lotes sobre el contrato real. La Entrega 3 no está completa: faltan el video y la publicación de la semana. Evidencia: [docs/REFUSALS.md](docs/REFUSALS.md).

### Agregado
- **Los doce rechazos en testnet, 28 dic**, de 21:53:58 a 21:56:51 UTC, con el visto bueno previo y por escrito de los dos fundadores. La corrida envió 36 transacciones: 29 aceptadas, 5 que fallaron en un ledger y 2 rechazadas al enviarlas, que no están en ningún ledger. Cinco de los doce rechazos tienen una transacción fallida que enlazar: RF01 [`99d26d57…`](https://stellar.expert/explorer/testnet/tx/99d26d57e8731c0bd6b3da0e22af97cbadf4fb948422ea4a30b56cf29033d037), RF03 [`18b3c728…`](https://stellar.expert/explorer/testnet/tx/18b3c728802e77b9eb04c614a484c1d12d2bd141acee817cdfcffd0d81284f1c), RF04 [`e86af29a…`](https://stellar.expert/explorer/testnet/tx/e86af29aea81f87d2b343def1f444ea18a6216de8dfe313d929fd6f644b39c1a), RF10 [`7decfea8…`](https://stellar.expert/explorer/testnet/tx/7decfea8276b75bd2e0360b49ac580a94f0d04829fb7dd0e65427000d8e07b18), RF11 [`a28584ad…`](https://stellar.expert/explorer/testnet/tx/a28584ada96d95e10456265f4cd22a6f40aa25bf3223e4a70952ce675ffd02fa). Los otros siete se detienen antes de un ledger.
- **El registro de la corrida**, en [evidence/testnet/refusals](evidence/testnet/refusals). Cualquiera puede comprobarlo sin claves: `node ops/refusals.js --check evidence/testnet/refusals/refusals.json`.
- **El archivo de eventos es público, 29 dic**, 12:08:25 UTC: [instaward2/events](https://github.com/academiaseul/qwatt-verifier-log/tree/main/instaward2/events). Tiene cada ventana de una hora desde la ceremonia de configuración del 19 dic, con 0 huecos: 229 ventanas y 138 eventos al leerlo a las 12:09 UTC. Hasta el 29 dic era una copia local en el equipo verificador; ahora un servicio agrega cada hora nueva. Compruébalo sin claves: `node archive/event-archive.js --check <un clon de qwatt-verifier-log>/instaward2/events`.
- **Conciliación v3 de la corrida real**, 29 dic, leída de GitHub y Horizon. La mayor parte de cada hora dice PENDIENTE: once de las doce líneas están bien y la otra espera que el último anclaje llegue al archivo. Entre las 12:55 y las 13:01 UTC, antes del anclaje siguiente, las doce estaban bien y dijo CONCILIADO. Para reproducirla: `node ops/reconcile-v3.js --config evidence/testnet/reconcile-v3/config.json`.

### Cambiado
- Si el archivo de eventos faltara de su sitio, la página de prueba lo dice y ya no culpa a los lotes.
- El pie de cada página nombra a nuestro patrocinador, Sainz Intec, con un enlace a su sitio.

### Próximo
El video y la publicación de la semana 3. La corrida de 14 días termina el 7 de enero de 2027 a las 03:00 UTC; recién entonces la conciliación v3 puede dar un veredicto sobre la corrida completa. Ese veredicto no mide los cortes: el del 27 de diciembre (3 h 42 min, sobre nuestro límite de 2 horas) está en [docs/I2-DELIVERABLE-2-EVIDENCE.md](docs/I2-DELIVERABLE-2-EVIDENCE.md).

## Instaward #2, semana 2 (21 al 27 de diciembre de 2026)

*Escrito el sábado 26 de diciembre y actualizado el domingo 27. Toda la energía es simulada; solo Stellar testnet.*

### Resumen
Hay dos constancias registradas en Stellar testnet: la del flujo C (autogeneración, 0 a 5.000 Wh) y la del flujo A (techo compartido, 0 a 412.000 Wh). La constancia A es la primera que firmamos en una billetera de navegador. El relé ya funciona y hay una nueva corrida de 14 días en curso. El flujo B era opcional y no se hizo. Evidencia: [docs/I2-DELIVERABLE-2-EVIDENCE.md](docs/I2-DELIVERABLE-2-EVIDENCE.md).

### Agregado
- **Constancias registradas, 26 dic:** C [`aada5691…`](https://stellar.expert/explorer/testnet/tx/aada5691c95007e90fd5ae566060ed0b03da717007976421147532c0a2ebd10e) y A [`c1d107d7…`](https://stellar.expert/explorer/testnet/tx/c1d107d7180ff404eda29c7161c03f9422e5a99590c16bc645a5d35980e21e8d). Cada una era pública antes de registrarse ([PR #105](https://github.com/academiaseul/QWATT/pull/105)); ahora también están a su lado las transacciones preparadas, sin firmar.
- **Sitios registrados, 24 dic:** C [`b8f71103…`](https://stellar.expert/explorer/testnet/tx/b8f71103682d6a21cb7e507fec6f7e73a5d37c7c25b1d2768ae3da0001fc0242) y A [`95dfbfda…`](https://stellar.expert/explorer/testnet/tx/95dfbfda129f01b414442416c64cba30a3ac08b1b34790e0cd1f53477647b737), cada uno con dos firmas de gobierno. El sitio del relé se registró el 22 dic: [`40cb1420…`](https://stellar.expert/explorer/testnet/tx/40cb142041cc44032b2358c30c1f18bb0c09ffdbc671e016f4c60335a69ce065).
- **Energía acumulada, 24 dic:** C [`1b9e9a73…`](https://stellar.expert/explorer/testnet/tx/1b9e9a73465472ac19d67cee28cc51cfe74d5b53ed8d8199b51cc0f251ffa37b) y A [`69fbb28e…`](https://stellar.expert/explorer/testnet/tx/69fbb28e4e0ea7c92e283f5cf205392624060391487a9455ae36b65ab6912081), desde archivos de lote publicados el día anterior ([PR #104](https://github.com/academiaseul/QWATT/pull/104)).
- **El relé de dos claves**, en marcha desde el 24 dic: primer registro [`39f88aef…`](https://stellar.expert/explorer/testnet/tx/39f88aef4b5182435983d7eb351166b48095331db873f7b3a47efbfa4cb9c834).
- **La corrida de 14 días `instaward2`**, del 24 dic a las 03:00 UTC al 7 ene 2027 a las 03:00 UTC. Sigue en curso. La primera falla programada (25 dic, 16:10 a 16:30 UTC) se rechazó en 4 de 4 intervalos con el motivo anunciado. Las tres siguientes, hasta el 27 dic, también se rechazaron.
- **El registro público del contrato** ([PR #103](https://github.com/academiaseul/QWATT/pull/103)), con el que las páginas aceptan el contrato real.

### Cambiado
- El almacenamiento de los dos contratos de activo se extendió hasta cerca del 24 mar 2027: [`c326cffe…`](https://stellar.expert/explorer/testnet/tx/c326cffe248c4eca5da4b6560ede12bfc865b37d4c24a7d55bd4efba3bf2f685) y [`354bd13d…`](https://stellar.expert/explorer/testnet/tx/354bd13dd88a4749e71f45f8f2235bb382c44bced676fb7fc3f4a2fd0f397521).

### Corregido
- **Una línea roja equivocada en la página de constancias.** Decía que el contrato devolvió otra huella, "null", junto a un registro correcto. La corrección está integrada ([PR #106](https://github.com/academiaseul/QWATT/pull/106)) y llegó al sitio el 26 dic con el [PR #107](https://github.com/academiaseul/QWATT/pull/107).

### Bloqueos y lecciones
- El computador del verificador se congeló y se reinició cerca de las 14:20 UTC del 26 dic. Los servicios volvieron solos.
- Dos transacciones del relé fallaron el 26 dic porque su comisión era muy baja. Cada vez, el relé envió una nueva en unos dos minutos o menos.
- El computador del verificador perdió internet el 27 dic, desde cerca de las 06:02 hasta las 10:37 UTC. Al volver firmó los lotes atrasados y no se perdió nada.
- Los dos fundadores tienen las dos claves del relé y dos de las tres claves de gobierno.
- Cuatro páginas del sitio y tres documentos anteriores tenían texto desactualizado sobre el relé, los sitios registrados o la firma desde el navegador. Lo corregimos junto con este registro.

### Próximo
Semana 3: conciliación v3 sobre este contrato, una lista pública de constancias, la comprobación de lotes en `comprobar.html` y doce rechazos publicados.

### Enlaces
- **Video:** https://youtu.be/Rh9ap5z7SAU
- **Post en X:** https://x.com/ch1ngukim/status/2137283558116880891

## Instaward #2, semana 1 (14 al 20 de diciembre de 2026)

### Resumen
El contrato prototipo se configuró en Stellar testnet el sábado 19 de diciembre, dos días después de la fecha planificada, en diez transacciones exitosas. Los dos fundadores dieron su visto bueno a las reglas del activo v1. La Entrega 1 no estaba completa el 20 de diciembre: el relé, el archivo de eventos y la cuenta de anclaje nueva llegaron en la semana 2. Detalles y pendientes: [docs/I2-DELIVERABLE-1-EVIDENCE.md](docs/I2-DELIVERABLE-1-EVIDENCE.md).

### Enlaces
- **Video:** https://youtu.be/RBEbKk0Ed0Y
- **Post en X:** https://x.com/ch1ngukim/status/2134833108021092591

## Semana 4 — 10 al 17 de noviembre de 2026

### Resumen
La corrida en vivo de 7 días en Stellar testnet terminó el martes 17 de noviembre a las 00:00 de Chile (03:00 UTC). Ancló 168 lotes en la cuenta 2 de 3 de la corrida, todos con dos firmas, sin transacciones fallidas y sin huecos de más de una hora aproximadamente. Los 30 rechazos anunciados antes de la corrida, incluidas las 8 fallas planificadas, se publicaron en el intervalo y con el motivo esperados, y ninguno más. Toda la entrada fue simulada, assurance A0, solo Stellar testnet.

### Agregado
- **La corrida en vivo** (martes 10 nov 03:00 UTC a martes 17 nov 03:00 UTC) en [`GDSEQAD3…4MDC`](https://stellar.expert/explorer/testnet/account/GDSEQAD3B5YTX3TYA6L3U65X6IGAGET67OHQFMKNC4O5AJFVEIVL4MDC): anclas QW#0 a QW#167, código congelado en `9ee4646`. Evidencia en `qwatt-evidence/run` y `qwatt-verifier-log/run`.
- **30 de 30 rechazos esperados coinciden** con `live/expected-run.json`: 6 al amanecer o atardecer, sensor sombreado ×8 (F01, F05), medidor desconectado ×8 (F02, F06), inyección nocturna ×6 (F03, F07), salto imposible ×2 (F04, F08).
- **El verificador independiente** firmó cada ancla (193 firmas en su registro) y no rechazó nada. El chequeo externo corrió cada 15 minutos toda la semana.

### Cambiado
- **Colores del sitio:** el sitio pasa a la paleta verde del plan de certificación y abre en el modo claro por defecto. Lo planificado sigue en cobre para que nunca parezca hecho. La elección de tema se sigue recordando por visitante.

### Próximo
Auditoría final e informe público, control de calidad externo del tercer firmante, y archivo de las transacciones de la corrida antes del reinicio de testnet de diciembre.

## Semana 3 — 2 al 6 de noviembre de 2026

### Resumen
Esta semana dejamos un rechazo del verificador como definitivo y seguro, y encontramos y arreglamos una falla en ese mismo camino antes de la corrida. El viernes 6 de noviembre el simulacro de respaldo llegó a Stellar testnet y la cuenta 2 de 3 de la corrida quedó creada con las tres claves, umbrales 2/2/3 y 1 QWATT. Todavía no hay ningún lote anclado en ella, y las pruebas A–D no han corrido ahí. El código todavía no está congelado, y la corrida pasó del sábado 7 al lunes 9 con las desviaciones DV-10 y DV-11 ([PR #57](https://github.com/academiaseul/QWATT/pull/57)). Toda la entrada sigue siendo simulada, assurance A0.

### Agregado
- **La cuenta 2 de 3 de la corrida en Stellar testnet.** Tres firmantes de peso 1, clave maestra de peso 0, umbrales 2/2/3 y saldo de 1 QWATT: [`GDSEQAD3…4MDC`](https://stellar.expert/explorer/testnet/account/GDSEQAD3B5YTX3TYA6L3U65X6IGAGET67OHQFMKNC4O5AJFVEIVL4MDC). Creación: [`38b27d8a…`](https://stellar.expert/explorer/testnet/tx/38b27d8ab2f55c025b8bd2137bf3bb5b1ba0745087c2fd13a8ebaf0d993764df). Fondeo: [`67737031…`](https://stellar.expert/explorer/testnet/tx/67737031c547e36f4f8996baba8ee3dcbb8d9d9d73d855ed5625c319c0b96404).
- **Simulacro de respaldo.** Los tres titulares restauraron su clave desde el papel y firmaron una transacción desechable: [`b5726893…`](https://stellar.expert/explorer/testnet/tx/b572689383e4a410ee400192e4f8c540704d4295f1d7e0c72f57f6197ef93c5e). La evidencia está en `evidence/backup-drill/` ([PR #57](https://github.com/academiaseul/QWATT/pull/57)).
- **Rol de suplente** (V3-13d, [PR #47](https://github.com/academiaseul/QWATT/pull/47)). Si el verificador está caído, el tercer firmante corre una vez las mismas revisiones y cofirma, siempre como proponente + tercer firmante. Probado contra una red simulada; el simulacro no se ha hecho.
- **Monitoreo desde fuera de los dos servidores** (V3-13b, [PR #45](https://github.com/academiaseul/QWATT/pull/45)). Avisa tras 90 minutos sin anclaje, y una alerta cuenta como enviada solo si el receptor la acepta. Todavía no está activo: ver Bloqueos.
- **Rechazos esperados, listados antes de la corrida** (OD-9, [PR #52](https://github.com/academiaseul/QWATT/pull/52)). La auditoría compara la corrida real con esa lista, ventana por ventana.

### Cambiado
- **Un rechazo del verificador es definitivo** (V3-11, [PR #42](https://github.com/academiaseul/QWATT/pull/42), [#43](https://github.com/academiaseul/QWATT/pull/43), [#44](https://github.com/academiaseul/QWATT/pull/44), [#49](https://github.com/academiaseul/QWATT/pull/49)). El lote siguiente enlaza saltándose el rechazado, así que el anclaje continúa y esa energía nunca cuenta. Hay una excepción: un rechazo solo por `verifier.walk_too_long` se vuelve a juzgar. Un lote rechazado queda en `qwatt-evidence`, y su motivo va en la bitácora del verificador.
- **Las propuestas tienen límites:** valen como máximo 60 minutos, con una comisión fija de 1.000 stroops por operación, y llevan solo la firma del proponente ([PR #42](https://github.com/academiaseul/QWATT/pull/42)).
- **Entre semanas (31 oct – 1 nov):** el largo de la corrida viene de la configuración, 8 días ([PR #36](https://github.com/academiaseul/QWATT/pull/36)); los servicios se reinician solo tras una falla ([PR #37](https://github.com/academiaseul/QWATT/pull/37)); ninguna muestra se publica antes de su hora ([PR #38](https://github.com/academiaseul/QWATT/pull/38)).
- **Decisiones escritas en el freeze:** la comisión, qué rechazos son definitivos y la desviación DV-9 ([PR #46](https://github.com/academiaseul/QWATT/pull/46), [#48](https://github.com/academiaseul/QWATT/pull/48), [#50](https://github.com/academiaseul/QWATT/pull/50)); la clave pública del tercer firmante ([PR #56](https://github.com/academiaseul/QWATT/pull/56)).
- **Qué cuenta como siete días consecutivos** (OD-8, [PR #53](https://github.com/academiaseul/QWATT/pull/53)). Una caída de hasta 2 horas mantiene la corrida continua, una más larga la rompe, y toda caída queda listada en el informe.
- **La etiqueta fija** `Simulated input · assurance A0 · Stellar testnet` en cada página que muestra energía anclada (W3-11, [PR #55](https://github.com/academiaseul/QWATT/pull/55)).

### Corregido
- **Una falla que podía detener el anclaje sin que se recuperara solo** ([PR #51](https://github.com/academiaseul/QWATT/pull/51)). Un lote publicado como rechazado sobre un lote que el verificador había rechazado bloqueaba al proponente, y nada en el código lo recuperaba. Necesita ambas cosas a la vez, así que era poco probable. El mismo PR corrigió un caso que perdía la energía de un lote. Primero vino la prueba que fallaba: [CI #192](https://github.com/academiaseul/QWATT/actions/runs/41827554229) en rojo, [CI #193](https://github.com/academiaseul/QWATT/actions/runs/41830014994) en verde. Se encontró en revisión y se mostró en una red simulada, no en testnet.
- **Una lectura mal fechada ya no bloquea las siguientes** (V3-12, [PR #39](https://github.com/academiaseul/QWATT/pull/39), integrado el sábado 31 oct). Cubre las lecturas que las compuertas rechazan por su hora, es decir, con más de 2 h 5 min de desfase. Un error de reloj menor se acepta y todavía puede bloquear lecturas honestas hasta que la hora real lo alcance.

### Progreso vs. semana anterior
Metas de "Próxima semana":

- Meta: el servidor del proponente, con su clave y su deploy key → Resultado: en parte. La clave del proponente existe y está en la cuenta. El servidor, un VPS en DigitalOcean, todavía se estaba instalando el viernes 6.
- Meta: la clave pública del firmante externo, confirmada por voz → Resultado: hecho el jueves 5, cuatro días tarde ([PR #56](https://github.com/academiaseul/QWATT/pull/56)).
- Meta: el simulacro de respaldo → Resultado: hecho el viernes 6.
- Meta: la cuenta real 2 de 3 → Resultado: hecho el viernes 6.
- Meta: pruebas A–D, prueba de independencia y primer anclaje → Resultado: no hecho.
- Meta: la lista de código de la semana 3 (rechazos definitivos, comisión fija, lecturas con fecha futura, corrida de 8 días, reinicios, sin muestras anticipadas, monitoreo externo, suplente) → Resultado: todo integrado.
- Meta: un ensayo del commit candidato en una cuenta desechable 2/2/3, con pruebas de falla → Resultado: no hecho.
- Meta: freeze del código el viernes 6 → Resultado: no hecho. La DV-10 cambió el código de la corrida el viernes 6, y todavía no hay tag de freeze.
- Meta: la corrida parte el sábado 7 → Resultado: pasó al lunes 9. Ver Bloqueos.

**En números**
- Pruebas: 449 pasando en `03169a8` → 501 pasando en main en `6e8515b`, 0 fallando (379 en `npm test`, 122 de anclaje). Las 497 del video son la cuenta en `a0b5098`, antes del PR #52. CI en main: [corrida #210](https://github.com/academiaseul/QWATT/actions/runs/42243261968).
- Pull requests integrados hasta `6e8515b`: 19 desde `semana-2` (#36 a #52, #54, #56), 6 entre semanas y 13 del lunes 2 al viernes 6. Después cerraron la semana #53, #55, #57 y este registro. Commits de `semana-2` a `6e8515b`: 34, sin contar los de merge.
- Las transacciones en testnet de esta semana incluyen el simulacro, la creación de la cuenta y el fondeo. Llegaron al protocolo 30, al que testnet pasó el 3 de noviembre. Todavía no ha llegado ningún anclaje al protocolo 30.

### Bloqueos y lecciones
- **La tercera clave llegó tarde, y lo que dijimos antes se adelantó a los hechos.** La semana 1 dijo que el firmante estaba confirmado, y la semana 2 que estaba elegido, pero no había llegado ninguna clave. La clave que usamos viene de un firmante encontrado esta semana y llegó el jueves 5. La desviación numerada que prometimos para el domingo 1 no se escribió. Diego confirmó por escrito que el firmante no trabaja en QWATT, no depende de ninguno de los fundadores y no tiene rol en el sprint (freeze §9).
- **Se perdió la clave de la tesorería de agosto.** La segunda génesis en testnet, el 24 de agosto, sobrescribió el almacenamiento del navegador que la guardaba. La desviación DV-10 ([PR #57](https://github.com/academiaseul/QWATT/pull/57)) pasa la corrida al activo QWATT del 24 de agosto, cuya clave de tesorería tiene Jay. La cuenta de arriba ya usa ese activo.
- **La corrida parte el lunes 9, sin día de prueba** (DV-11). Las pruebas A–D no habían corrido al viernes 6, así que corren el sábado 7 en una cuenta 2/2/3 aparte, y la cuenta de la corrida sigue sin anclajes hasta el inicio. Los días que cuentan siguen siendo del lunes 9 al lunes 16, 03:00 UTC, antes del Día 30.
- **Revisar un arreglo encontró una falla peor.** Los rechazos definitivos se integraron el martes 3, y la revisión de ese mismo día encontró la detención que arregló el #51. Hay que revisar el camino de falla después de cambiarlo.
- **El calendario de GitHub no es un reloj de 15 minutos.** El chequeo externo partió cada 4 a 9 horas y todavía no tiene cuenta configurada ([PR #54](https://github.com/academiaseul/QWATT/pull/54)). Necesita un programador externo y un destinatario de alertas.
- **Límite conocido: el verificador no recalcula la energía desde las lecturas crudas.** Revisa que coincidan con su huella, pero ningún programa las compara con la energía que declara un lote. Un lote con la energía aumentada y las lecturas crudas intactas igual pasa la revisión, aunque la fila cruda y el número declarado quedarían en desacuerdo a la vista de todos.

### Próxima semana (9 al 13 de noviembre)
Planificado, todavía no hecho.

1. Terminar el servidor del proponente y su deploy key.
2. Correr las pruebas A–D y la de independencia en una cuenta de ensayo, y lograr ahí el primer anclaje.
3. Hacer el simulacro de suplente y las pruebas de caída, y configurar el programador externo y las alertas.
4. Poner el tag del freeze y dejar los servicios armados. La corrida parte sola el lunes 9 a las 00:00 hora de Chile y termina el lunes 16 a las 00:00 hora de Chile.

### Enlaces
- **Lo nuevo de esta semana, commit por commit:** https://github.com/academiaseul/QWATT/compare/semana-2...semana-3
- **Cuenta de la corrida:** https://stellar.expert/explorer/testnet/account/GDSEQAD3B5YTX3TYA6L3U65X6IGAGET67OHQFMKNC4O5AJFVEIVL4MDC
- **CI en main en `6e8515b`:** [corrida #210](https://github.com/academiaseul/QWATT/actions/runs/42243261968).
- **Repositorio:** https://github.com/academiaseul/QWATT. Con Node.js 20 o superior y git, corre `npm test`; para las pruebas de anclaje, `npm ci --prefix anchor` y luego `npm run test:anchor`. Ninguna prueba se conecta a Stellar testnet.
- **Documentos:** [runbook](docs/RUNBOOK.md) · [freeze de arquitectura v3](docs/ARCHITECTURE-FREEZE-v3.md) · [firmante externo](docs/THIRD-SIGNER.md)

### Términos nuevos de esta semana
- **Rechazo:** el "no" permanente del verificador a un lote, publicado con su motivo.
- **Suplente:** el tercer firmante toma el lugar del verificador cuando está caído.
- **Simulacro de respaldo:** demostrar que cada respaldo en papel restaura su clave, firmando una transacción desechable.
- **Rechazos esperados:** la lista de lecturas que la corrida debería rechazar, publicada antes de que parta.

## Semana 2 — 26 al 30 de octubre de 2026

### Resumen
Esta semana construimos lo que necesita la cuenta de anclaje 2 de 3 definitiva, para que crearla sea una serie de comandos y no código nuevo. Cada clave ahora se crea en la máquina que la usa y firma con stellar-cli. Cada lote lleva una huella de sus lecturas crudas, y el verificador lee la evidencia pública fijada en un solo commit de git y publica su propia bitácora. La página de conciliación volvió a qwatt.org. Las pruebas pasaron de 194 a 449, todas en verde. La cuenta misma, las pruebas A–D y el primer anclaje no ocurrieron esta semana, porque todavía faltan dos de las tres claves públicas (ver Bloqueos). Toda la entrada es simulada.

### Agregado
- **Firma con stellar-cli, nunca con una clave secreta en un archivo** (V3-8):
  - el proponente y el verificador le piden a stellar-cli 28.1.0 que firme, y no arrancan si hay una clave secreta en su entorno ([PR #18](https://github.com/academiaseul/QWATT/pull/18));
  - la cuenta se configura solo con las cuatro claves públicas. Las transacciones de configuración y de fondeo se reconstruyen desde valores públicos y se revisan antes de que nada firme, y [docs/THIRD-SIGNER.md](docs/THIRD-SIGNER.md) le explica al firmante externo al equipo qué hacer ([PR #22](https://github.com/academiaseul/QWATT/pull/22));
  - `keys.js check` confirma una clave en su propia máquina sin leerla, y un simulacro de respaldo prueba que cada respaldo en papel recupera la misma clave antes de crear la cuenta ([PR #23](https://github.com/academiaseul/QWATT/pull/23)).
- **Una huella de cada lectura cruda en cada lote** (V3-5, `samples_root`, formato de lote 1.1.0, desviación DV-6). Las lecturas crudas se publican junto a cada lote en `raw/<batch_id>.jsonl`, y cada lector recalcula la huella ([PR #24](https://github.com/academiaseul/QWATT/pull/24)). La auditoría de la corrida liga cada lectura cruda a una fila de un archivo de muestras publicado ([PR #28](https://github.com/academiaseul/QWATT/pull/28)).
- **Dos repositorios públicos de evidencia, cada uno escrito por un solo host** (V3-7):
  - el publicador, con reglas de integridad, instantáneas consistentes y una auditoría de la historia pública ([PR #19](https://github.com/academiaseul/QWATT/pull/19));
  - la bitácora pública del verificador (sus decisiones, sus rechazos y su estado), publicada solo desde el host del verificador (desviación DV-8; [PR #25](https://github.com/academiaseul/QWATT/pull/25), [PR #26](https://github.com/academiaseul/QWATT/pull/26));
  - cada lector toma un commit de la evidencia, después de leer Stellar, y lee todos los archivos en ese commit, así que nunca mezcla dos versiones ([PR #29](https://github.com/academiaseul/QWATT/pull/29));
  - Jay Kim creó [academiaseul/qwatt-evidence](https://github.com/academiaseul/qwatt-evidence) y [academiaseul/qwatt-verifier-log](https://github.com/academiaseul/qwatt-verifier-log): públicos, con licencia MIT, cada uno con dos reglas en GitHub, una que impide borrar o reescribir la historia y otra que deja escribir solo a la deploy key de su host. Todavía no se ha publicado nada en ellos.
- **Las pruebas A–D y la prueba de independencia, listas para la cuenta definitiva** (V3-4a, desviación DV-7), corridas como una sola secuencia. En el paso de independencia, el código real del verificador debe rechazar un lote retenido de su única entrada ([PR #27](https://github.com/academiaseul/QWATT/pull/27)). Se probaron contra una red simulada; no se han corrido en la cuenta definitiva, que todavía no existe.
- **El desfase del reloj en cada vía de entrada** (V3-6, `clock_skew_s`): cada intervalo registra cuánto se alejaba el reloj del nodo del de la pasarela ([PR #14](https://github.com/academiaseul/QWATT/pull/14), [PR #15](https://github.com/academiaseul/QWATT/pull/15)).
- **Paquete de hosts** ([PR #32](https://github.com/academiaseul/QWATT/pull/32)). Un script instala cualquiera de los dos hosts desde un commit dado:
  - Node 24.14.1 y stellar-cli 28.1.0, cada uno comprobado contra su SHA-256 oficial;
  - solo los servicios del rol de ese host, y su deploy key;
  - en Windows, una tarea que mantiene WSL corriendo sin ventanas abiertas y lo arranca después de reiniciar sin que nadie inicie sesión;
  - 26 pruebas de aceptación, 23 de ellas automáticas.

  Un nuevo job del CI lo instala en una máquina Ubuntu limpia para cada rol. Ese job encontró un defecto antes del merge: el archivo privado de la deploy key quedaba legible por otros (644), y ssh rechaza una clave así. Jay instaló el host del verificador en su PC con este paquete, sin ninguna comprobación fallida. Su clave del verificador se creó en esa máquina, en su propia terminal, y quedó respaldada en papel; su clave pública es `GAJCK4PA3CFEZNQD3TLVWWSMHIXGIBV33SIYWZM6CUTMLH7LQKKSYI3U`.
- **El CI corre cada paso de prueba aunque falle uno anterior,** así un commit en rojo registra cada suite que falla ([PR #13](https://github.com/academiaseul/QWATT/pull/13)).

### Cambiado
- **La conciliación lee la cuenta desde Stellar:** sus firmantes, sus umbrales y las firmas de cada ancla (V3-9.1, [PR #16](https://github.com/academiaseul/QWATT/pull/16), [PR #17](https://github.com/academiaseul/QWATT/pull/17)). El `faults.json` de cada corrida ahora lleva la etiqueta fija "Simulated input · assurance A0 · Stellar testnet", las tres claves públicas de los firmantes y el commit del código con que partió (V3-9.2, [PR #21](https://github.com/academiaseul/QWATT/pull/21)).
- **La página de conciliación volvió** a [qwatt.org/reconcile.html](https://qwatt.org/reconcile.html), con la plantilla del sitio, en español e inglés. Dice que todavía no hay un feed público (V3-9.3, [PR #31](https://github.com/academiaseul/QWATT/pull/31)).
- **Un nombre neutral para el sitio, `qwatt-chispa-01`.** Los ids de los lotes son `qwatt-chispa-01-000000` y no nombran ningún lugar (FD-14, [PR #30](https://github.com/academiaseul/QWATT/pull/30)).
- **Las ideas de agosto volvieron a qwatt.org,** cada una rotulada TESTNET, PROTOTIPO o PLANIFICADO, con una página de verificación que recalcula un lote publicado en el navegador ([PR #12](https://github.com/academiaseul/QWATT/pull/12)).

### Corregido
- **No se estima energía a través de un corte del medidor** de más de tres períodos de muestreo (V3-10, [PR #20](https://github.com/academiaseul/QWATT/pull/20)).
- **Tres defectos encontrados en la revisión de Diego Ostertag de los PR 8 a 14 (27 oct),** cada uno corregido con una prueba en rojo primero:
  1. un "archivo no encontrado" en un commit fijado quedaba guardado para ese commit, así que un solo retraso del servidor de archivos de GitHub justo después de un push podía volverse un rechazo público que ninguna comprobación posterior corregía. Ahora el archivo se vuelve a leer una vez y una falta nunca se guarda ([PR #29](https://github.com/academiaseul/QWATT/pull/29));
  2. un corte de luz en medio de una escritura podía dejar al verificador sin poder volver a arrancar. Ahora se quita la última línea a medio escribir antes de escribir la siguiente ([PR #26](https://github.com/academiaseul/QWATT/pull/26));
  3. el test C tomaba el último anclaje en vez de la transacción que usaron los tests A y B. Ahora busca esa transacción ([PR #27](https://github.com/academiaseul/QWATT/pull/27)).
- **Un archivo vacío llamado `=1000`,** que llegó a main por error, se eliminó ([PR #27](https://github.com/academiaseul/QWATT/pull/27)).

### Progreso vs. semana anterior
Las metas de "Próxima semana" de la semana pasada:

- Meta: crear la cuenta 2 de 3 definitiva → Resultado: no hecho. Pasa al sábado 31 de octubre y domingo 1 de noviembre, el margen del plan. Todavía necesita la clave pública del proponente, que espera el servidor del proponente, y la clave pública del firmante externo al equipo.
- Meta: las pruebas A–D y la prueba de independencia en esa cuenta → Resultado: construidas y probadas contra una red simulada ([PR #27](https://github.com/academiaseul/QWATT/pull/27)); no corridas, porque la cuenta no existe.
- Meta: una huella de todas las lecturas crudas en cada lote → Resultado: hecho ([PR #24](https://github.com/academiaseul/QWATT/pull/24), [PR #28](https://github.com/academiaseul/QWATT/pull/28)). El primer anclaje y su evidencia en los nuevos repositorios → no hecho.
- También para la semana 2 según el acuerdo v3:
  - cada vía de entrada registra su desfase de reloj → hecho;
  - cada clave se crea en su propia máquina → hecho en el código, y la clave del verificador ya existe;
  - la conciliación lee firmantes y umbrales desde Stellar → hecho;
  - no se estima energía a través de un corte → hecho.
- Post de mitad de semana con el test A → no hecho: el test A necesita la cuenta.

**En números**
- Pruebas: 194 en verde en `semana-1` → 449 en verde en main en `03169a8`, 0 en rojo (342 en `npm test`, 107 pruebas de anclaje). CI en main: [corrida #117](https://github.com/academiaseul/QWATT/actions/runs/40983782958).
- Pull requests mergeados: 21 ([#12](https://github.com/academiaseul/QWATT/pull/12) al [#32](https://github.com/academiaseul/QWATT/pull/32)). Commits en main desde `semana-1` hasta `03169a8`: 72, sin contar los commits de merge.
- Desviaciones del acuerdo v3 aprobadas por los dos fundadores: DV-6, DV-7 y DV-8.

### Bloqueos y aprendizajes
- **Faltan dos claves públicas.** La cuenta se crea solo con las tres claves:
  - la clave del proponente espera el servidor del proponente, una máquina siempre encendida en un proveedor de nube, que no se armó esta semana;
  - el firmante externo al equipo ya está elegido y tiene las instrucciones; su clave pública no ha llegado.

  Si no llega antes de la noche del domingo 1 de noviembre, los dos fundadores escribirán juntos una desviación numerada, nunca un cambio en silencio.
- **El [PR #25](https://github.com/academiaseul/QWATT/pull/25) se mergeó solo con su prueba en rojo,** así que main quedó en rojo hasta que el [PR #26](https://github.com/academiaseul/QWATT/pull/26) trajo el cambio. Es el mismo aprendizaje de la semana 1: mergear la prueba junto con su arreglo.
- **Instalar en una máquina limpia encuentra lo que las pruebas en el lugar no encuentran.** La deploy key legible por otros apareció solo cuando el paquete corrió en un Ubuntu nuevo en el CI. En el PC de Jay, el script de Windows registraba su tarea antes de pedir la contraseña, y Windows la rechazó (0x8007052E). Jay corrió una copia corregida que funcionó; el arreglo al repositorio está abierto como [PR #33](https://github.com/academiaseul/QWATT/pull/33).
- **Node 24.14.1 para el CI y los dos hosts** (decisión 1). Los hosts ya lo usan; el cambio del CI está abierto como [PR #34](https://github.com/academiaseul/QWATT/pull/34).

### Próxima semana (2 al 6 de noviembre)
Planificado, todavía no hecho.

Antes del lunes (sábado 31 de octubre y domingo 1 de noviembre):
1. El servidor del proponente, con su clave y su deploy key.
2. La clave pública del firmante externo al equipo, confirmada por voz por los dos fundadores.
3. El simulacro de respaldo.
4. La cuenta 2 de 3 definitiva.
5. Las pruebas A–D y la prueba de independencia en ella, y el primer anclaje.

Semana 3:
- **Decisiones el lunes 2 de noviembre:** qué rechazos del verificador son finales, el fee fijo, dónde corre el chequeo de fuera de los dos hosts, y la pareja suplente (el proponente y el firmante externo al equipo).
- **Código:**
  - un rechazo del verificador es final, con una ventana de validez de máximo 60 minutos y un fee fijo;
  - una lectura con fecha futura ya no bloquea las siguientes;
  - la corrida dura 8 días, para que los 7 días contados queden completos;
  - los servicios se reinician solo después de una falla;
  - ninguna muestra se publica antes de su hora;
  - monitoreo desde fuera de los dos hosts;
  - el rol de suplente.
- **Ensayo y freeze:** un ensayo del commit candidato en una cuenta 2/2/3 desechable, con pruebas de caída. Freeze del código el viernes 6 de noviembre. La corrida parte el sábado 7 de noviembre a las 00:00 hora de Chile, y los 7 días contados van del domingo 8 de noviembre 00:00 al domingo 15 de noviembre 00:00.

### Enlaces
- **Lo nuevo de esta semana, commit por commit:** https://github.com/academiaseul/QWATT/compare/semana-1...semana-2
- **Pull requests:** [#12](https://github.com/academiaseul/QWATT/pull/12) sitio · [#13](https://github.com/academiaseul/QWATT/pull/13) CI · [#14](https://github.com/academiaseul/QWATT/pull/14), [#15](https://github.com/academiaseul/QWATT/pull/15) desfase del reloj · [#16](https://github.com/academiaseul/QWATT/pull/16), [#17](https://github.com/academiaseul/QWATT/pull/17), [#21](https://github.com/academiaseul/QWATT/pull/21), [#31](https://github.com/academiaseul/QWATT/pull/31) conciliación · [#18](https://github.com/academiaseul/QWATT/pull/18), [#22](https://github.com/academiaseul/QWATT/pull/22), [#23](https://github.com/academiaseul/QWATT/pull/23) claves · [#19](https://github.com/academiaseul/QWATT/pull/19), [#25](https://github.com/academiaseul/QWATT/pull/25), [#26](https://github.com/academiaseul/QWATT/pull/26), [#29](https://github.com/academiaseul/QWATT/pull/29) repositorios de evidencia · [#20](https://github.com/academiaseul/QWATT/pull/20) cortes · [#24](https://github.com/academiaseul/QWATT/pull/24), [#28](https://github.com/academiaseul/QWATT/pull/28) lecturas crudas · [#27](https://github.com/academiaseul/QWATT/pull/27) pruebas A–D · [#30](https://github.com/academiaseul/QWATT/pull/30) nombre del sitio · [#32](https://github.com/academiaseul/QWATT/pull/32) paquete de hosts
- **CI en main después del último merge de la semana:** [corrida #117](https://github.com/academiaseul/QWATT/actions/runs/40983782958), en `03169a8`.
- **Repositorio:** https://github.com/academiaseul/QWATT. Con Node.js 20 o superior y git, corre `npm test`; para las pruebas de anclaje, `npm ci --prefix anchor` y después `npm run test:anchor`. Ninguna prueba se conecta a Stellar testnet.
- **Documentos:** [runbook](docs/RUNBOOK.md) · [firmante externo al equipo](docs/THIRD-SIGNER.md) · [formato del feed](protocol/FEED-FORMAT.md) · [paquete de hosts](ops/deploy/host/README.md)

### Términos nuevos de esta semana
- **stellar-cli:** la herramienta oficial de línea de comandos de Stellar. Guarda cada clave en la máquina que la usa y firma ahí.
- **Huella de las lecturas crudas (`samples_root`):** un código calculado a partir de todas las lecturas crudas de un lote, así que una lectura cambiada lo cambia.
- **Repositorio de evidencia:** un repositorio git público donde publica un solo host, y cuya historia nadie puede reescribir.
- **Deploy key:** una clave que le permite a una máquina escribir en un repositorio, y nada más.
- **Commit fijado:** una versión fija de un repositorio, leída completa, para que ningún archivo venga de una copia más antigua.
- **WSL:** el Subsistema de Windows para Linux, que corre Ubuntu dentro de Windows; el host del verificador lo usa.

## Semana 1 — 19 al 23 de octubre de 2026

### Resumen
QWATT es un verificador de código abierto que convierte lecturas de medidores solares en constancias en Stellar testnet, que cualquiera puede volver a comprobar solo con datos públicos; no puede demostrar que un medidor sea exacto ni que la energía se haya producido de verdad. Esta semana cerramos dos formas de engañar a nuestro propio verificador, y cuatro más que encontramos al revisar esos arreglos; las pruebas pasaron de 154 a 194, todas en verde. Toda la entrada es simulada (no se leyó ningún medidor real), y esta semana enviamos 0 transacciones en testnet, a propósito.

### Agregado
- **Trabajo previo, público y rotulado.** Los 20 commits de Diego Ostertag del 8 al 17 oct entraron a este repositorio con sus fechas y su autor originales ([PR #4](https://github.com/academiaseul/QWATT/pull/4)). La etiqueta `dia-1` (`7336e20`) marca el corte, y [docs/PRIOR-WORK.md](docs/PRIOR-WORK.md) lista todo lo anterior (agregado en `6be021f`).
- **40 pruebas automáticas nuevas** (154 → 194), la mayoría intentos de manipulación que deben ser rechazados.
- **Acuerdo de arquitectura v3** ([docs/ARCHITECTURE-FREEZE-v3.md](docs/ARCHITECTURE-FREEZE-v3.md), `b304ddb`), acordado por los dos fundadores el mié 21 oct (Día 3) y registrado en el repositorio el jue 22 oct. Fija el formato de la evidencia, las reglas de firma y de rechazo, y el plan de cada semana. Entró a main en un pull request posterior al PR #10 (ver Bloqueos).
- **Evidencia del Entregable 1, leer cualquier medidor** (`cae00a6`, [PR #10](https://github.com/academiaseul/QWATT/pull/10)): [docs/DELIVERABLE-1-EVIDENCE.md](docs/DELIVERABLE-1-EVIDENCE.md), la salida guardada de la prueba de aceptación ([evidence/harness/harness-c1ae630.txt](evidence/harness/harness-c1ae630.txt)) y 5 pruebas nuevas de lectura de medidores. Una de ellas prueba Modbus RTU (Modbus por cable serie) sobre un puerto simulado.
- **Avisos de licencia** del código de terceros y de los datos públicos: `THIRD_PARTY_NOTICES.md` y `datasets/LICENSE` (`141089a`). Queda un punto abierto: un archivo del trabajo previo de agosto, `assets/vendor/stellar-wallets-kit.js` (no se publica en el sitio), incluye un paquete con licencia GPL-3.0, y todavía no decidimos si lo mantenemos.
- **[CHANGELOG.es.md](CHANGELOG.es.md):** este registro en español.

### Cambiado
- **Un lote rechazado ya no suma energía al total acumulado que se escribirá en Stellar testnet;** lleva el total anterior sin cambios (`8385da3`, [PR #8](https://github.com/academiaseul/QWATT/pull/8)). Estaba planificado para la semana 3; lo hicimos ahora porque, sin esta regla, la misma energía podía contarse dos veces.
- **Umbrales 2/2/3 para la cuenta de anclaje** (`075b14e` prueba, `666c65b` cambio, [PR #9](https://github.com/academiaseul/QWATT/pull/9)). En esa cuenta, que todavía no existe, ninguna clave sola, ni siquiera una de nuestras dos, podrá enviar una transacción; anclar exigirá 2 de las 3 claves, y cambiar firmantes o umbrales, las 3. Nuestras dos claves del equipo, juntas, pueden anclar sin el firmante externo al equipo, pero no pueden cambiar firmantes ni umbrales sin la tercera clave. Ya está incorporado en la herramienta que configura la cuenta y en su verificación, y probado contra una red simulada; la cuenta definitiva está planificada para la próxima semana.
- **El trabajo previo, rotulado con exactitud** (`141089a`). La corrida del 8 oct que antes se llamaba “two-day live run” ahora se describe como lo que fue: un ensayo acelerado de 48 horas simuladas en 4 min 18 s, con cuentas desechables de testnet. Los totales de energía de nuestros informes ahora dicen “Simulated input · Stellar testnet” (entrada simulada).
- **El README, el sitio web y `stellar.toml`** (el archivo público que describe nuestras cuentas de Stellar testnet) ahora describen el sprint, dicen que la entrada es simulada y dicen que usamos solo testnet (`152e088`, [PR #2](https://github.com/academiaseul/QWATT/pull/2); `8175ba9`, `799ab5a`, [PR #6](https://github.com/academiaseul/QWATT/pull/6); `155fb0f`, [PR #3](https://github.com/academiaseul/QWATT/pull/3)). La página de demostración nombra bien el valor anclado: `qwatt.cumulative_mwh`, en milivatios-hora (`ad71bee`).

### Corregido
Las fallas 1 y 2 salieron de nuestra propia revisión de código del 12 oct, antes del Día 1. No afectaron ninguna constancia real: la cuenta de anclaje definitiva todavía no existe, y todos los ensayos usaron cuentas desechables.

- **Falla 1 (S1), “el total heredado”.** El verificador independiente copiaba el total acumulado del lote anterior desde nuestro archivo publicado, sin comprobarlo, así que un archivo alterado podía inflar el total. Ahora, antes de firmar, recorre la cadena hacia atrás hasta el último lote anclado en Stellar y recalcula cada huella y cada total. Prueba `bdd5784` ([PR #7](https://github.com/academiaseul/QWATT/pull/7)), arreglo `09210b0` ([PR #5](https://github.com/academiaseul/QWATT/pull/5)).
- **Falla 2 (S2), “la misma energía, dos veces”.** Un lote armado con intervalos ya contados pasaba como nuevo. Ahora se rechazan los intervalos repetidos, superpuestos, fuera de la grilla de 5 minutos o de otra instalación. Prueba `6204b12` ([PR #5](https://github.com/academiaseul/QWATT/pull/5)), arreglo `40aaa3d` ([PR #1](https://github.com/academiaseul/QWATT/pull/1)).
- **Revisión de los dos arreglos: cuatro formas más de contar dos veces la misma energía, cerradas** (DV-1 a DV-4 del acuerdo v3). Prueba `301bc50` ([PR #1](https://github.com/academiaseul/QWATT/pull/1)), arreglo `8385da3` ([PR #8](https://github.com/academiaseul/QWATT/pull/8)):
  - cada lote nuevo se compara solo con el último lote aceptado, nunca con uno rechazado, así que un lote rechazado no puede reabrir tiempo ya contado;
  - cada lote anterior se descarga una sola vez y se comprueba su huella antes de leerlo;
  - la etapa de entrada rechaza solo el intervalo, no su lote completo, cuando viene de otra instalación o de otro dispositivo, o cuando se superpone al anterior;
  - la entrada web (HTTP) guarda cada marca de tiempo en un único formato estándar, y rechaza de inmediato un intervalo fuera de la grilla, en vez de aceptarlo y descartarlo después.
- **Una forma en que el anclaje podía detenerse para siempre** (DV-5, mismos commits). Después de más de 168 lotes rechazados seguidos (una semana de lotes por hora), el verificador rechazaba el lote siguiente una y otra vez con el código de error de una cadena falsificada, y no se podía volver a anclar nada sin cambiar el código. Llegar al límite del recorrido ahora tiene su propio código, `verifier.walk_too_long`, y el proponente hace el mismo recorrido antes de proponer.

### Eliminado
- **Google Analytics**, de la portada, la página de demostración y la página de error (`8175ba9`, `799ab5a`).
- **Las 11 páginas del hackathon de agosto 2026**, de qwatt.org; sus URL ahora redirigen a la portada (`c3fd035`, [PR #3](https://github.com/academiaseul/QWATT/pull/3)).
- **La página de conciliación** (que compara cada anclaje en Stellar con los lotes publicados), del sitio, hasta que lea desde Stellar los firmantes y los umbrales de la cuenta en vez de afirmarlos (`141089a`).
- **Material de presentación antiguo, documentos internos, versiones anteriores de nuestra propuesta y configuración local del editor**, de los archivos actuales del repositorio (`152e088`, `772b8f3`, `c2fd8db`, `16bc6c2`, `184f885`, `26e615c`). Siguen en el historial público de git.

### Progreso vs. semana anterior
Es nuestra primera semana, así que la “semana anterior” es el trabajo previo que existía antes del Día 1 (lun 19 oct), listado en [docs/PRIOR-WORK.md](docs/PRIOR-WORK.md). No lo financia el programa Instawards y no se cuenta abajo. “Meta (lunes)” significa una meta que fijamos el Día 1.

- Meta (lunes): trabajo previo público, rotulado y marcado con `dia-1` → Resultado: hecho el mié 21 oct ([PR #4](https://github.com/academiaseul/QWATT/pull/4), `7336e20`).
- Meta (lunes): Falla 1 cerrada, de rojo a verde → Resultado: hecho. En rojo en la [corrida #19](https://github.com/academiaseul/QWATT/actions/runs/39589564074), en verde en la [corrida #29](https://github.com/academiaseul/QWATT/actions/runs/39593831385) (pull request) y en main en la [corrida #30](https://github.com/academiaseul/QWATT/actions/runs/39593847463).
- Meta (lunes): Falla 2 cerrada, 4 de 4 intentos rechazados → Resultado: hecho, 4 de 4. En rojo en la [corrida #17](https://github.com/academiaseul/QWATT/actions/runs/39589526847), en verde en las corridas [#29](https://github.com/academiaseul/QWATT/actions/runs/39593831385) y [#30](https://github.com/academiaseul/QWATT/actions/runs/39593847463).
- Meta (nuestra propuesta, días 1–3): acordar la arquitectura → Resultado: acuerdo de arquitectura v3 acordado el Día 3, mié 21 oct, y registrado en el repositorio el Día 4 (`b304ddb`).
- Meta (nuestra propuesta, semana 1): Entregable 1, leer cualquier medidor (Modbus, HTTP o CSV) con salida idéntica byte a byte → Resultado: el lector se construyó antes del Día 1 (trabajo previo, `98b281a`, 9 sep). Esta semana agregamos su evidencia (`cae00a6`): 24 de 24 intervalos aceptados, idénticos en las tres entradas, con Modbus leído desde un simulador. Quedan tres puntos abiertos (ver Bloqueos).
- Meta (nuestra propuesta): un firmante externo al equipo, designado al inicio → Resultado: confirmado esta semana, no al inicio.

**En números**
- Pruebas: 154 en verde en `dia-1` → 194 en verde en main, 0 en rojo ([corrida #34](https://github.com/academiaseul/QWATT/actions/runs/39943161382)).
- Pruebas de las dos fallas: 10 escritas; 9 son casos que deben ser rechazados, y los 9 lo son. 5 estuvieron en rojo hasta que llegó su arreglo; las otras 5 llegaron junto con el arreglo.
- Revisión de los arreglos: 14 pruebas nuevas y 6 reescritas; 19 de esas 20 estaban en rojo antes del arreglo y están en verde después. Umbrales: 11 pruebas nuevas, 8 de ellas en rojo sin el cambio (comprobado localmente).
- Sin cambios para datos no alterados: un mes de un conjunto de datos público de investigación (NREL PVDAQ, septiembre de 2017; no son mediciones nuestras), reproducido sin conexión como 720 lotes, sigue verificando con 0 rechazados y la misma huella final que en `dia-1`. Esta prueba no envía nada a Stellar.
- Commits: 30 en main desde `dia-1` hasta `4ac5632`, más `b304ddb`, el documento del acuerdo v3 (sin contar las fusiones ni el commit que agrega este texto).
- Pull requests fusionados hasta `4ac5632`: 9 con trabajo de esta semana, más el #4, que trajo el trabajo previo. El acuerdo v3 necesitó uno más (ver Bloqueos).
- Transacciones en testnet esta semana: 0, a propósito, comprobado en Horizon para cada cuenta que aparece en el repositorio.
- Claves secretas de Stellar en el repositorio: 0, revisando cada commit de cada rama y etiqueta públicas (156 commits al 23 oct).

### Bloqueos y aprendizajes
- **Resuelto: el firmante externo al equipo está confirmado.** Su clave secreta queda en su poder; su clave pública se agregará cuando se cree la cuenta definitiva, la próxima semana. El acuerdo v3 (OD-2), [docs/FOUNDER-CHECKLIST.md](docs/FOUNDER-CHECKLIST.md) y [docs/RUNBOOK.md](docs/RUNBOOK.md) se escribieron antes de la confirmación y todavía lo muestran pendiente, con un plan alternativo de umbrales 2/2/2 y dos firmantes del equipo; ese plan alternativo ya no es el plan.
- **Nuestra rama principal (main) estuvo en rojo unos cinco minutos el 21 oct** (corridas de CI [#26](https://github.com/academiaseul/QWATT/actions/runs/39593287708) a [#28](https://github.com/academiaseul/QWATT/actions/runs/39593346018)): nuestros pull requests apilados #7, #5 y #1 terminaban cada uno en una prueba hecha para fallar hasta su arreglo, que venía en el siguiente, y los fusionamos antes del #8, que traía el último arreglo. Además, fusionamos el [PR #8](https://github.com/academiaseul/QWATT/pull/8) y el [PR #9](https://github.com/academiaseul/QWATT/pull/9) unos 30 segundos antes de que terminara su CI (los dos pasaron). El documento del acuerdo v3 quedó fuera del [PR #10](https://github.com/academiaseul/QWATT/pull/10), así que entró en un pull request posterior. Aprendizaje: fusionar cada prueba junto con su arreglo, esperar a que termine el CI y revisar qué contiene un pull request antes de fusionarlo.
- **Parte de la prueba de rojo a verde es solo local.** Ninguna corrida de CI probó por separado el arreglo de la Falla 1 ni el de la Falla 2, y la prueba de 2/2/3 nunca corrió en rojo en el CI público. Cualquiera puede reproducir ambas cosas corriendo las pruebas en los commits listados arriba. Aprendizaje: subir la prueba que falla para que el CI la registre.
- **Sigue abierto en el Entregable 1 (leer cualquier medidor):** dos campos de batería del controlador de carga EPEver Tracer (registros 0x3104 y 0x3105) y la configuración de banco de pruebas del medidor PZEM-017 necesitan hardware real, que está fuera de este sprint. Aparte, la interfaz de código para las entradas de medidores difiere del primer acuerdo de arquitectura (desviación D1-1). Los fundadores decidirán cómo tratar los tres puntos.
- **Aprendizajes:** un verificador que confía en nuestros archivos no es independiente; tiene que comprobar contra lo que está anclado en Stellar. Y un arreglo está terminado cuando resiste a quien intenta romperlo, no cuando pasa sus propias pruebas.

### Próxima semana (26 al 30 de octubre)
Planificado, todavía no construido:

1. **Crear la cuenta definitiva 2 de 3 en Stellar testnet,** con tres firmantes (el proponente, el verificador independiente y el firmante externo al equipo), umbrales 2/2/3 y desactivada la clave con que se creó la cuenta.
2. **Pruebas A–D y prueba de independencia en esa cuenta:**
   - A (el proponente solo) y B (el verificador solo): la red las rechaza por tener muy pocas firmas (`tx_bad_auth`). Nunca quedan registradas en Stellar, así que la evidencia es la transacción firmada y la respuesta de la red, no un enlace a stellar.expert como decía al principio nuestra propuesta; solo C tiene uno.
   - C (firman los dos): anclada, con un enlace a ella en stellar.expert, un explorador público de Stellar.
   - D (lote alterado después de que firmó el proponente): el verificador lo rechaza; no se ancla nada.
   - Independencia: el verificador rechaza un lote que nunca se publicó, porque solo puede usar datos públicos.
3. **Lecturas crudas en cada lote:** cada lote llevará una huella de todas sus lecturas crudas (`samples_root`). El primer lote se anclará en la cuenta definitiva, y su evidencia se publicará en dos repositorios públicos nuevos: uno que escribe solo el proponente y otro que escribe solo el verificador.

También para la semana 2, según el acuerdo v3: cada vía de entrada registra cuánto se desvía su reloj; cada clave se crea en la máquina que la va a usar, nunca en un navegador; la página de conciliación lee desde Stellar los firmantes y los umbrales; y no se estima energía en un hueco de más de tres lecturas cuando un medidor se corta. Post de mitad de semana: la prueba A, rechazada por la red. Después: congelación del código el vie 6 nov, y luego 7 días en testnet que cuentan para los resultados finales, desde el dom 8 nov a las 00:00 hasta el dom 15 nov a las 00:00, hora de Chile. Es antes de los días 23–30 de nuestra propuesta, y dentro de los mismos 30 días.

### Enlaces
- **Video (2:56):** https://youtube.com/shorts/4PBe8vSmcwM
- **Post en X:** https://x.com/ch1ngukim/status/2113590210952921290
- **Lo nuevo de esta semana, commit por commit:** https://github.com/academiaseul/QWATT/compare/dia-1...semana-1
- **Pull requests:** [#4](https://github.com/academiaseul/QWATT/pull/4) trabajo previo · [#2](https://github.com/academiaseul/QWATT/pull/2) README y documentos · [#6](https://github.com/academiaseul/QWATT/pull/6) sitio web · [#3](https://github.com/academiaseul/QWATT/pull/3) retiro de las páginas de agosto · [#7](https://github.com/academiaseul/QWATT/pull/7), [#5](https://github.com/academiaseul/QWATT/pull/5), [#1](https://github.com/academiaseul/QWATT/pull/1) y [#8](https://github.com/academiaseul/QWATT/pull/8) las dos fallas y la revisión · [#9](https://github.com/academiaseul/QWATT/pull/9) umbrales · [#10](https://github.com/academiaseul/QWATT/pull/10) Entregable 1
- **Corridas de CI, en rojo antes de los arreglos:** [#19](https://github.com/academiaseul/QWATT/actions/runs/39589564074) Falla 1 · [#17](https://github.com/academiaseul/QWATT/actions/runs/39589526847) Falla 2 · [#13](https://github.com/academiaseul/QWATT/actions/runs/39587187862) y [#25](https://github.com/academiaseul/QWATT/actions/runs/39593250856) revisión. **En verde después:** [#29](https://github.com/academiaseul/QWATT/actions/runs/39593831385) (pull request) y [#30](https://github.com/academiaseul/QWATT/actions/runs/39593847463) (main). **Umbrales, en verde:** [#31](https://github.com/academiaseul/QWATT/actions/runs/39939377387) (pull request) y [#32](https://github.com/academiaseul/QWATT/actions/runs/39939391730) (main).
- **CI en main después del último cambio de código de la semana:** [corrida #34](https://github.com/academiaseul/QWATT/actions/runs/39943161382), sobre `4ac5632`.
- **Repositorio:** https://github.com/academiaseul/QWATT. Con Node.js 20 o superior y git, corre `npm test`; para las pruebas del anclaje, `npm ci --prefix anchor` y luego `npm run test:anchor`. Ninguna prueba se conecta a Stellar testnet.
- **Documentos:** [trabajo previo](docs/PRIOR-WORK.md) · [evidencia del Entregable 1](docs/DELIVERABLE-1-EVIDENCE.md) · [acuerdo de arquitectura v3](docs/ARCHITECTURE-FREEZE-v3.md)
- **Demo en el navegador** (trabajo previo de agosto 2026, con nueva redacción esta semana): https://qwatt.org/verificacion.html

### Glosario
- **Testnet:** la red de pruebas de Stellar, separada de su red principal. QWATT usa solo testnet.
- **Lote:** un paquete de intervalos de lecturas de 5 minutos que se revisan y se publican juntos.
- **Lote rechazado:** un lote que no pasó una comprobación. Se publica con su motivo, pero no se ancla y no suma energía al total.
- **Huella (hash):** un código corto calculado a partir de los datos. Si cambia un solo byte, la huella cambia por completo.
- **Cadena de lotes:** cada lote lleva la huella del anterior, así que alterar uno rompe todos los que siguen.
- **Anclar:** escribir la huella de un lote y el total acumulado de energía en una transacción de Stellar testnet, donde queda con fecha y no se puede editar.
- **Proponente:** nuestro servicio que arma y publica cada lote, y firma primero.
- **Verificador independiente:** un servicio aparte, con su propia clave, que vuelve a revisar cada lote solo con datos públicos y luego firma también. Hoy lo opera nuestro propio equipo (correrá en un servidor propio): es independiente en código y en datos, no en organización, y por eso solo puede usar datos públicos. El anclaje de rutina usará nuestras dos claves; la clave del firmante externo al equipo se necesita para cambiar firmantes o umbrales, y con ella se puede suplir al verificador.
- **Firmantes (2 de 3):** las claves que pueden firmar por la cuenta de anclaje. La cuenta, planificada para la próxima semana, tendrá tres: la del proponente, la del verificador y una que guarda una persona externa al equipo. Cualquier par puede anclar, incluidas nuestras dos claves del equipo juntas; ninguna puede actuar sola.
- **Umbrales 2/2/3:** las firmas que exigirá la cuenta: 2 para cualquier transacción, 2 para anclar y 3 para cambiar firmantes o umbrales.
- **Horizon:** la interfaz pública de Stellar para leer lo que registró la red.
- **CI:** las pruebas automáticas que GitHub corre en cada cambio. Rojo significa que falló una prueba; verde, que pasaron todas.
- **Pull request (PR):** una propuesta de cambio que se revisa y luego se fusiona con el código principal.
- **Commit:** un cambio guardado, con su fecha y su autor, identificado por un código corto como `bdd5784`.
- **Etiqueta (tag):** un nombre fijo para un punto del historial. `dia-1` marca dónde termina el trabajo previo (el sprint empezó el lun 19 oct), y `semana-1`, el fin de la semana 1.
- **Modbus, HTTP, CSV:** tres formas en que llegan las lecturas: un protocolo industrial de medidores, una petición web y un archivo.
- **Acuerdo de arquitectura (architecture freeze):** el documento que acordaron los dos fundadores y que fija el diseño y el plan semanal del sprint; v3 es su tercera versión.
- **Entregable 1:** el primer hito de nuestra propuesta: leer cualquier medidor (Modbus, HTTP o CSV) y obtener registros idénticos.
- **Main:** la rama principal del repositorio, el código que recibe todo el mundo.
- **Códigos (S1, S2, DV-1 a DV-5, D1-1):** los números que llevan estos puntos en nuestra revisión de código y en el acuerdo de arquitectura, para quien quiera el detalle.

*QWATT es un proyecto en desarrollo que opera solo en Stellar testnet. QWATT no es electricidad, ni una inversión, ni un valor o instrumento financiero, ni un certificado de energía renovable (REC), ni un crédito de carbono. No tiene precio y no se vende.*
