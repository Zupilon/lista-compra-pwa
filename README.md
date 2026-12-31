# Lista de la compra (PWA independiente)

App web instalable (PWA) de lista de la compra e inventario, con diseño
estilo iPhone. **Por defecto, sin cuentas**: los datos se guardan solo en el
navegador del iPhone (localStorage) y la app funciona sin conexión tras la
primera carga. Opcionalmente se puede activar una **lista compartida en la
nube** (Supabase) para sincronizarla entre varias personas: el servidor ya
viene configurado en la app (URL y clave pública *publishable* incrustadas,
segura con RLS), así que cada persona solo ve registrarse o iniciar sesión.
Sin sesión no se intenta conectar a ningún sitio.

> **Versión única en las tres apps**: PWA, iOS y Android llevan el
> mismo número de versión visible (desde la **v106**: la PWA subió de
> v105 a v106 solo para igualarse, sin cambios funcionales, y
> iOS/Android saltaron de v74 a 106). A partir de ahora suben **a la
> par**: cada entrega que suba la versión en una la sube también en
> las otras dos, aunque en alguna no haya cambios funcionales. En la
> PWA son `APP_VERSION` en `index.html` y la caché `VERSION` en
> `sw.js`, siempre con el mismo número.

## Funciones

- Varias listas locales (Casa, Trabajo…): arriba, donde antes ponía
  «Productos», aparecen sus nombres como tarjetas finas y alargadas
  desplazables con los círculos de iniciales de quienes participan junto a
  cada nombre y un «+» al final para crear otra; tocando la activa (o
  dejándola pulsada) se abre su menú para compartir, ver el historial,
  renombrar o borrar (nunca la última), sin botón de cancelar ni ✕: la
  hoja se cierra tocando fuera o arrastrando hacia abajo. Cada lista
  tiene sus productos e historial separados; los datos anteriores se migran solos a «Casa».
- Dos vistas para los artículos, a elegir en el círculo de cuenta →
  ⚙️ Ajustes (se recuerda en cada dispositivo): **Cuadrícula**, con dos
  tarjetas por fila, «−», cantidad, «+» y «Comprado» o
  «Comprar»; y **Lista**, una fila por artículo. En las dos, un artículo se quita
  arrastrándolo de derecha a izquierda. «−» y «+» cambian lo que hay en casa en los artículos de
  casa y lo apuntado en los de compra. Un artículo que está en casa y por
  comprar sale repetido; quitar uno deja el otro. Siempre hay «Deshacer».
- Dejando pulsado un artículo se puede arrastrar: sobre otro artículo para
  ordenarlo, sobre un departamento para cambiarlo, sobre «Para comprar» o «En
  casa», o sobre el nombre de otra lista para moverlo.
- Las listas se pasan como páginas: deslizando desde el borde de la pantalla
  o tocando su nombre, la nueva entra por un lado.
- 📷 La receta leída de una foto se guarda sola en «Mis recetas» (ingredientes y preparación), con sesión iniciada.
- 📷 El calendario se puede rellenar con la foto, el PDF o el texto de un menú, revisándolo antes.
- 🗂️ Catálogo de 100 básicos con sugerencias al escribir. La tabla `catalog` de Supabase (columnas `name`, `icon`, `department`, `unit`) añade productos o corrige los de la app.
- 📅 Calendario de comidas (desayuno, comida y cena) con vista de mes, semana
  y día. A cada comida se le añade una receta o un plato escrito. De momento
  se guarda solo en el dispositivo.
- Filtros: Todo / Por comprar / Queda poco / Agotados.
- Tarjeta expandida con «En casa» y «Comprar» (−/+, escribir la cantidad,
  0 válido en ambos, mitades y unidades kg/g/L/ml/paquete/bolsa…).
- Flecha grande de la tarjeta abierta para pasar la compra a casa
  confirmando tienda y precio, o marcar gastado preguntando cuántos comprar
  (0 = sin comprar).
- Precio como total, €/ud, €/kg o €/bolsa, con el total calculado.
- Autorrelleno de tiendas ya introducidas.
- Historial de la lista activa desde su menú (tocar el nombre de la lista
  → 🕘 Historial) o desde ⓘ Información, con descarga en Excel (.xlsx) y
  CSV generados en el navegador.
- Evolución del precio por artículo y tienda, con histórico de precios
  (fecha, tienda y dirección) alimentado por las compras confirmadas y por
  los tickets escaneados, también desde la nube si hay sesión.
- Frecuentes según tu historial.
- Crear recetas con lo que tienes en casa (👨‍🍳): marca los ingredientes
  «En casa», elige raciones y tiempo máximo y la app propone 3 recetas con
  foto real de un plato parecido, creadas en el propio iPhone sin enviar
  nada a internet; lo que falta se puede apuntar a la compra.
- Subir receta pegando el texto: lee los ingredientes en el propio iPhone,
  desmarca lo que ya hay en casa, básicos de despensa y opcional, y apunta
  solo lo que falta tras tu revisión.
- Escanear ticket (📷): revisión editable de tienda, dirección, fecha,
  total, líneas, cantidades, precios y emparejado de cada línea con un
  producto de la lista (automático por nombre normalizado, elegido a mano
  o solo histórico), a mano o con lectura con IA (que también extrae la
  dirección de la tienda). El botón final es «Guardar compra y precios»:
  **no añade productos a la lista ni cambia «En casa» o «Comprar»** ni
  genera movimientos de inventario; deja el ticket consultable en el
  historial de la lista (tienda, dirección si la hay, fecha, total y
  líneas) y cada línea alimenta el histórico de precios de su producto
  (€/ud, €/kg o €/bolsa según la unidad). Un producto que aún no está en
  la lista guarda su histórico y se encuentra al buscarlo («🕘 Precios») o
  al crearlo después, sin sumar en «En casa» hasta que se añada. Si se
  reescanea el mismo ticket (misma tienda, fecha y total) la app avisa y
  deja guardar igualmente o cancelar. Con sesión, los tickets se guardan
  en la **nube** (Supabase, tablas `tickets` y `ticket_lines` del archivo
  aparte `supabase-tickets.sql`, con RLS: cada usuario ve los suyos y los
  de las listas compartidas de las que es miembro) para crear la base de
  datos de precios, y el histórico por producto se consulta también desde
  la nube; sin sesión o con fallo de red, el ticket queda en una cola
  persistente en el teléfono, con aviso visible y reintento, y se sube al
  iniciar sesión sin perderse. En una lista compartida, sus tickets se
  sincronizan entre los miembros.
- Foto de receta: líneas a mano con revisión, o lectura con IA.
  Con sesión iniciada se usa la **IA central gratuita**: la foto pasa por
  el servidor de la app (Supabase, Edge Function `analizar-foto`, con la
  clave de Gemini como secreto del servidor) camino de Google Gemini, con
  posible límite diario por persona. Sin sesión, cada usuario puede guardar
  su propia clave gratuita de Gemini en ⓘ Información como alternativa: la
  clave se guarda solo en su teléfono (nunca en este repositorio ni en la
  copia de datos) y la foto va directa a Google. La foto solo se envía
  cuando pulsa «Analizar con IA», con aviso de privacidad la primera vez en
  cada vía; si la IA central falla, la app avisa y deja elegir seguir a mano
  o con la clave propia (nunca cambia de vía en silencio). Sin sesión ni
  clave, ninguna foto sale del iPhone.
- Copia de seguridad (descargar/restaurar JSON) desde Historial con todas
  las listas locales, incluidos tickets, histórico de precios y la cola de
  tickets por subir; también importa copias antiguas de una sola lista
  (sin tickets).
- Círculo de cuenta arriba a la derecha: sin sesión muestra una persona y
  abre iniciar sesión/registrarse; con sesión muestra las iniciales del
  usuario y abre su cuenta (nombre de usuario único, invitaciones,
  cerrar sesión).
- ↗ Compartir desde el menú de la lista activa (tocar su nombre →
  Compartir; ya no hay botón grande en la pantalla principal) por nombre
  de usuario único, por correo
  (invitación pendiente que se ve al registrarse con ese correo, sin email
  automático) o con enlace `?invitacion=CODIGO` para enviar por WhatsApp u
  otra app (navigator.share o copiar). El código/enlace caduca a los 7
  días y se puede regenerar/revocar; las invitaciones recibidas se
  aceptan o rechazan desde la cuenta y la lista aceptada aparece en las
  pestañas con las iniciales de sus miembros.
- 👨‍👩‍👧 Lista compartida opcional (círculo de cuenta): el servidor Supabase ya
  viene configurado (clave pública *publishable* incrustada, segura con RLS;
  nunca se usa la clave `service_role`), así que cada persona solo se registra
  dentro de la app con Google o correo, entra con un código de invitación y la
  lista se sincroniza entre todos (sondeo cada ~5 s, cola de cambios sin
  conexión, gana el cambio más reciente, inicial de quién tocó cada artículo).
  Al compartir una lista local, la compartida sustituye a su pestaña en la
  misma posición (sin duplicarla; la copia local queda guardada internamente).
  Pulsando la pestaña compartida se puede «Dejar de compartir» (dueño: si hay
  más participantes la lista pasa al más antiguo y los demás la conservan; si
  está solo se borra del servidor) o «Abandonar lista» (los demás siguen
  igual), quedándose una copia local con productos e historial y avisando si
  hay cambios sin subir. La barra de sincronización muestra el error concreto
  si una subida falla y al tocarla reintenta. La clave de
  Gemini de cada usuario no se sincroniza; con sesión, la lectura de fotos
  usa la IA central del servidor (ver arriba). En «Cambiar servidor (avanzado)»,
  dentro de la cuenta, se puede usar otro proyecto Supabase pegando su URL y
  su clave pública; solo ese cambio deliberado manda sobre el servidor por
  defecto (una configuración pegada antes de esta versión se ignora) y se
  puede volver al de por defecto desde ahí. El esquema y la guía de puesta en
  marcha van aparte (`supabase-lista-compartida.sql`,
  `guia-lista-compartida-nube.md` y, para los tickets en la nube,
  `supabase-tickets.sql`, que hay que ejecutar una vez en el SQL Editor de
  Supabase tras el de la lista compartida); el mismo esquema sirve para la
  PWA, iOS y Android.
- Sin zoom; modo oscuro automático; aviso cuando hay una versión nueva.

## Eliminar cuenta y «Continuar con Apple»

- **Eliminar cuenta** (preparación para publicar en tiendas): con sesión
  iniciada, en el círculo de cuenta → «Eliminar cuenta», escribiendo
  `ELIMINAR` para confirmar. Llama a la Edge Function `eliminar-cuenta`
  de Supabase (`POST /functions/v1/eliminar-cuenta` con el
  `access_token` de la sesión y la clave pública); si responde ok se
  cierra la sesión y se quita el vínculo con la nube en el dispositivo,
  y las listas quedan como listas locales sin compartir (no se borran
  del teléfono). La función tiene que estar desplegada en el servidor;
  si no responde, la app lo dice en español y la cuenta no se toca.
- **Página pública de eliminación**:
  [`eliminar-cuenta.html`](https://zupilon.github.io/lista-compra-pwa/eliminar-cuenta.html)
  explica cómo borrar la cuenta desde la app y permite hacerlo ahí
  mismo con correo y contraseña (mismo endpoint; la sesión solo vive en
  memoria de la página). Es la URL para enlazar desde Google Play
  («Eliminar cuenta» en la sección de seguridad de los datos).
  Pendiente antes de publicar: poner en esa página el correo de
  contacto real del desarrollador (hay un TODO en el HTML); de momento
  remite al correo de contacto de la ficha de la tienda.
- **«Continuar con Apple»**: el botón se ve en la pantalla de acceso
  como «próximamente» y no redirige, porque aún no hay cuenta de Apple
  Developer de pago ni proveedor Apple en Supabase (pulsarlo daría un
  error de Supabase). Está preparado vía Supabase OAuth
  (`provider=apple`, igual que Google) tras el interruptor
  `SB_APPLE_ENABLED` en `index.html`, donde va comentado todo lo que
  falta configurar: Apple Developer Program, App ID con Sign in with
  Apple, Services ID con Return URL
  `https://rdeqknlogundscqtmuob.supabase.co/auth/v1/callback`, clave
  `.p8` + Team ID para el client secret, activar el proveedor Apple en
  Supabase y poner el interruptor a `true` subiendo la versión.

## Publicar gratis en GitHub Pages

1. Crear un repositorio **público** llamado `lista-compra-pwa`.
2. Subir estos archivos a la rama `main` (sin workflow: Pages sirve la rama
   tal cual).
3. En el repositorio: **Settings → Pages → Build and deployment →
   Deploy from a branch → `main` / (root) → Save**.
4. La app quedará en `https://<usuario>.github.io/lista-compra-pwa/`.
5. En el iPhone, abrir esa dirección en **Safari** y usar
   **Compartir → Añadir a pantalla de inicio**.

Solo se publica el código de la app. En modo local, la lista, precios e
historial de cada persona quedan en su propio iPhone y no se suben a GitHub
ni a ningún servidor. Solo si una persona inicia sesión y activa la lista
compartida se sincroniza esa lista con el servidor Supabase configurado.

## Actualizar

Subir los archivos cambiados a `main` y subir el número de `VERSION` en
`sw.js`. La app instalada mostrará «Hay una versión nueva» con botón
Actualizar; los datos no se pierden al actualizar.
