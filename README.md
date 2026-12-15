# Pieza DATOS — alternativa2 · Tienda UCJC (DFE 76042)

Implementación **alternativa2** de la pieza **Datos** (compite en A/B testing con la alternativa1).

## Equipo

| # | Integrante |
|---|------------|
| 1 | Juan Pedro Faba Prados |
| 2 | Pablo Blanco |
| 3 | Gonzalo Civera |

**Responsable:** Juan Pedro Faba Prados

**Custom element:** `<ucjc-pedidos>`

> Copia del repositorio original de Juan Pedro Faba Prados (https://github.com/Juampee/ucjc-datos-alt2), con su historial. Las versiones nuevas del Grupo 5 se publican aquí.

## Versión actual: v0.8.0

`remote.js`: https://ghcgjj.github.io/ucjc-datos-alt2/v0.8.0/remote.js

Shell `v0.3.19` · contratos `v0.2.17` · 38 tests (`npm test`).

### Qué manda

| Evento | Cuándo |
| --- | --- |
| `ucjc:datos:lista-pedidos-cambiada@1` `{ usuarioId, totalPedidos, ultimoPedidoId, momento }` | Al cargar la pieza (y otra vez cuando se monta una pieza que llega tarde, como Compra), al iniciar sesión, al cerrar sesión (`usuarioId: null`, `0`, `null`), al recibir un pedido confirmado y al pulsar «Actualizar lista». |
| `ucjc:datos:lista-pedidos-cambiada@2` `{ …@1, causa, revision }` | Siempre justo detrás del `@1`. `causa`: `login`, `logout` y `pedido` solo cuando pasa eso; al cargar o repetir el mismo estado, `carga`. `revision` crece siempre por `usuarioId` (serie aparte para `null`). |

### Qué escucha y qué se ve

| Evento | Reacción visible |
| --- | --- |
| `ucjc:identidad:sesion-cambiada@1` | «Mis pedidos» con los pedidos de esa persona. Al cerrar sesión la lista queda **vacía** («Sesión cerrada: la lista está vacía») y se cierran los detalles y la búsqueda. |
| `ucjc:compra:pedido-confirmado@1` y `@2` | El pedido se guarda una sola vez (el `@2` aporta moneda y campaña), sale el primero y se anuncia la lista. |
| `ucjc:descubrimiento:campana-cambiada@1` | Cartel de campaña activa; los pedidos nuevos se guardan con esa campaña. |
| `ucjc:descubrimiento:moneda-cambiada@1` | «Catálogo en USD» bajo el título. |
| `ucjc:compra:carrito-cambiado@1` | Aviso «Tienes un carrito sin terminar · 2 unidades»; desaparece con el carrito vacío. |
| `ucjc:compra:carrito-cambiado@2` | El mismo aviso con el total en la moneda del carrito. Si Compra manda `@1` y `@2`, cuenta el `@2`. |
| `ucjc:identidad:preferencias-cambiadas@1` | Textos en español o inglés (otro idioma: inglés con sus fechas), fechas e importes al estilo del idioma, y modo compacto. |
| `ucjc:descubrimiento:seleccion-cambiada@1` | «Estás mirando Gorra bordada · Ya lo pediste en PED-125» (sin sesión: en cuántos pedidos de la tienda está). Se quita al cerrar la ficha. |
| `ucjc:compra:checkout-iniciado@1` | Aviso «Pedido en curso · 2 unidades · 39,98 US$» hasta que llega el pedido confirmado o se vacía el carrito. |

Todo se emite con `ucjcCampus.emitir` y se escucha con `ucjcCampus.escuchar`, así que se ve en la consola como `[evento ucjc]`. `disconnectedCallback` quita todos los oyentes.

### Tests (uno o más por evento)

`src/datos-b.contratos.test.js` (17) y `src/datos-b.test.js` (9): campos exactos de la lista, lista vacía tras cerrar sesión (en el panel y en «Mis pedidos»), pedido nuevo, botón actualizar, carrito, idioma y densidad, selección con y sin sesión, checkout, @1 + @2 sin duplicados aunque lleguen a la vez, campus sin colores a mano y desmontaje.

### Lo que no ha dado tiempo

- Los textos solo están en español e inglés; otros idiomas usan inglés con su formato de fecha.
- El panel de administración sigue visible sin sesión (los correos van ocultos).

### Historial

- **v0.8.0:** contratos `@2` del 14/12 (`lista-pedidos-cambiada@2` y `carrito-cambiado@2`); un pedido recibido por `@1` y `@2` se anuncia una sola vez. Tests en `src/datos-b.contratos-v2.test.js`.
- **v0.7.0:** los cinco contratos del 09/12; «Mis pedidos» siempre arriba y vacío al cerrar sesión; cola de escritura para que `@1` y `@2` no se pisen; el pedido nuevo sale el primero y se actualizan las demás copias de la pieza sin recargar.

## Qué POSEE la pieza

1. Número de identificación del pedido.
2. Mostrar detalles de pedido y estado.
3. Recibir el pedido.

## Qué NO posee

| Cosa | Equipo dueño |
|------|--------------|
| Permisos, roles y datos de usuarios | Identidad |
| Stock y prendas (catálogo) | Descubrimiento |
| Devoluciones y pago | Compra |

## Uso

```html
<ucjc-pedidos></ucjc-pedidos>                   <!-- panel completo (por defecto, desde v0.4.1) -->
<ucjc-pedidos modo="admin"></ucjc-pedidos>      <!-- lo mismo, explícito -->
<ucjc-pedidos modo="pedido"></ucjc-pedidos>     <!-- solo «Mis pedidos» del usuario con sesión -->
<ucjc-pedidos modo="pedido" pedido-id="123"></ucjc-pedidos>
<script type="module" src="https://<url-de-la-release>/src/ucjc-datos.js"></script>
```

Demo local: `python3 -m http.server 8000` y abrir `http://localhost:8000`.

## Datos (IndexedDB `ucjc-datos-alt2`)

- `pedidos`: `id, userId, prenda, estado, total, fecha, descuentoEmpleado, moneda, campana`

**v0.6.0:** escucha también `pedido-confirmado@2` (moneda y campaña; si llegan @1 y @2 del mismo pedido se guarda uno), cartel de campaña activa con botón para ocultarlo, «Mis pedidos» arriba cuando hay sesión, detalle de productos de cada pedido (desplegable), búsqueda también por producto y moneda del catálogo (`moneda-cambiada@1`).

**v0.5.0:** estilo con los tokens del campus (`presentacion-campus@1`: 0 colores a mano, sin fuente propia), buscador de pedidos y clientes (texto sin tildes + filtro de estado + filtro de campaña, con resaltado), KPIs nuevos, reparto por campaña en barras y correos ocultos en el panel.

**Campaña** (v0.4.0): cada pedido muestra si se hizo en Black Friday, San Valentín, Navidad, Rebajas de enero, Vuelta al campus o en temporada Normal. Detalle en [CONTRATOS.md](CONTRATOS.md).
- `usuarios` y `roles`: recibidos de Identidad (por seguridad, Identidad nos pasa los datos de usuario).
- `sesiones`: sesiones guardadas.

API JS (`import { datos } from './src/ucjc-datos.js'`): `pedidosGuardados(idUser)`, `sesionesGuardadas()`, `guardarPedido(pedido)`.

## Contratos

Ver [CONTRATOS.md](CONTRATOS.md). Formato: `ucjc:<pieza>:<verbo>@1`.

## Seguimiento

Estimaciones y tiempos reales en [TIEMPOS.md](TIEMPOS.md).

## Estructura

```
ucjc-datos-alt2/
├── src/ucjc-datos.js   # custom element <ucjc-pedidos> (único archivo que cargará el shell)
├── index.html          # demo local de la pieza sola, con datos fijos
├── package.json
├── README.md           # este archivo
├── CONTRATOS.md        # eventos ucjc:<pieza>:<verbo>@1 (propuesta)
└── TIEMPOS.md          # estimaciones y tiempos reales
```

Cuando el shell defina su contrato de carga, solo habrá que adaptar la URL del script de la release (``dist/remote.js` en el tag correspondiente).

## Cómo se publica (contrato de carga del shell)

Requisito: **Node ≥ 20** (el workflow usa Node 22). Custom element canónico: **`<ucjc-pedidos>`**.

1. `npm ci && npm run build` → genera `dist/remote.js`.
2. Etiquetar: `git tag v0.2.0 && git push origin v0.2.0`.
3. Actions publica en `gh-pages/v0.2.0/`.
4. *Settings → Pages* → rama **`gh-pages`**, carpeta **`/`**.

URL esperada: `https://juampee.github.io/ucjc-datos-alt2/v0.2.0/remote.js`.

Los nombres de eventos se alinean en otra PR cuando el PR #2 de contratos esté firmado.

### Tests

```bash
npm test
```

Comprueban el custom element, el `export default` y el flujo mínimo de eventos `@1`.
