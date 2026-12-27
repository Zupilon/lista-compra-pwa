# Lista de la compra (PWA independiente)

App web instalable (PWA) de lista de la compra e inventario, con diseño
estilo iPhone. **Sin servidor y sin cuentas**: los datos se guardan solo en
el navegador del iPhone (localStorage) y la app funciona sin conexión tras
la primera carga.

## Funciones

- Lista unificada, 4 artículos por fila; primero lo de comprar (ámbar).
- Filtros: Todo / Por comprar / Queda poco / Agotados.
- Tarjeta expandida con «En casa» y «Comprar» (−/+, escribir la cantidad,
  0 válido en ambos, mitades y unidades kg/g/L/ml/paquete/bolsa…).
- Flecha para pasar la compra a casa confirmando tienda y precio, o marcar
  gastado preguntando cuántos comprar (0 = sin comprar).
- Precio como total, €/ud, €/kg o €/bolsa, con el total calculado.
- Autorrelleno de tiendas ya introducidas.
- Historial con descarga en Excel (.xlsx) y CSV, generados en el navegador.
- Evolución del precio por artículo y tienda.
- Frecuentes según tu historial.
- Crear recetas con lo que tienes en casa (👨‍🍳): marca los ingredientes
  «En casa», elige raciones y tiempo máximo y la app propone 3 recetas con
  foto real de un plato parecido, creadas en el propio iPhone sin enviar
  nada a internet; lo que falta se puede apuntar a la compra.
- Subir receta pegando el texto: lee los ingredientes en el propio iPhone,
  desmarca lo que ya hay en casa, básicos de despensa y opcional, y apunta
  solo lo que falta tras tu revisión.
- Ticket y foto de receta: líneas a mano con revisión, o lectura con IA
  de Gemini si cada usuario guarda su propia clave gratuita en
  ⓘ Información. La clave se guarda solo en su teléfono (nunca en este
  repositorio ni en la copia de datos) y la foto solo se envía a Google
  cuando pulsa «Analizar con IA». Sin clave, ninguna foto sale del iPhone.
- Copia de seguridad de los datos (descargar/restaurar JSON) desde Historial.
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

Solo se publica el código de la app. La lista, precios e historial de cada
persona quedan en su propio iPhone y no se suben a GitHub ni a ningún
servidor.

## Actualizar

Subir los archivos cambiados a `main` y subir el número de `VERSION` en
`sw.js`. La app instalada mostrará «Hay una versión nueva» con botón
Actualizar; los datos no se pierden al actualizar.
