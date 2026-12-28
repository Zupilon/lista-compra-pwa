# Lista de la compra (PWA independiente)

App web instalable (PWA) de lista de la compra e inventario, con diseño
estilo iPhone. **Por defecto, sin cuentas**: los datos se guardan solo en el
navegador del iPhone (localStorage) y la app funciona sin conexión tras la
primera carga. Opcionalmente se puede activar una **lista compartida en la
nube** (Supabase) para sincronizarla entre varias personas: el servidor ya
viene configurado en la app (URL y clave pública *publishable* incrustadas,
segura con RLS), así que cada persona solo ve registrarse o iniciar sesión.
Sin sesión no se intenta conectar a ningún sitio.

## Funciones

- Varias listas locales (Casa, Trabajo…): arriba, donde antes ponía
  «Productos», aparecen sus nombres como tarjetas finas y alargadas
  desplazables con los círculos de iniciales de quienes participan junto a
  cada nombre y un «+» al final para crear otra; tocando la activa (o
  dejándola pulsada) se abre su menú para compartir, ver el historial,
  renombrar o borrar (nunca la última), sin botón de cancelar ni ✕: la
  hoja se cierra tocando fuera o arrastrando hacia abajo. Cada lista
  tiene sus productos e historial separados; los datos anteriores se migran solos a «Casa».
- Lista unificada, 4 artículos por fila; primero lo de comprar (ámbar).
- Filtros: Todo / Por comprar / Queda poco / Agotados.
- Tarjeta expandida con «En casa» y «Comprar» (−/+, escribir la cantidad,
  0 válido en ambos, mitades y unidades kg/g/L/ml/paquete/bolsa…).
- Flecha para pasar la compra a casa confirmando tienda y precio, o marcar
  gastado preguntando cuántos comprar (0 = sin comprar).
- Precio como total, €/ud, €/kg o €/bolsa, con el total calculado.
- Autorrelleno de tiendas ya introducidas.
- Historial de la lista activa desde su menú (tocar el nombre de la lista
  → 🕘 Historial) o desde ⓘ Información, con descarga en Excel (.xlsx) y
  CSV generados en el navegador.
- Evolución del precio por artículo y tienda.
- Frecuentes según tu historial.
- Crear recetas con lo que tienes en casa (👨‍🍳): marca los ingredientes
  «En casa», elige raciones y tiempo máximo y la app propone 3 recetas con
  foto real de un plato parecido, creadas en el propio iPhone sin enviar
  nada a internet; lo que falta se puede apuntar a la compra.
- Subir receta pegando el texto: lee los ingredientes en el propio iPhone,
  desmarca lo que ya hay en casa, básicos de despensa y opcional, y apunta
  solo lo que falta tras tu revisión.
- Ticket y foto de receta: líneas a mano con revisión, o lectura con IA.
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
  las listas locales; también importa copias antiguas de una sola lista.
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
  marcha van aparte (`supabase-lista-compartida.sql` y
  `guia-lista-compartida-nube.md`); el mismo esquema sirve para la PWA, iOS y
  Android.
- Sin zoom; modo oscuro automático; aviso cuando hay una versión nueva.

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
