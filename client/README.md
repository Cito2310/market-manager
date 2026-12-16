# Client — Market Manager

App web del POS con React 19, Vite, TailwindCSS 4, Redux Toolkit (con RTK Query para los datos del server) y react-hook-form. El estilo visual se inspira en Obsidian: ribbon lateral, sidebars y tema claro u oscuro.

## Uso

```bash
npm run dev:server   # API en :8080
npm run dev:client   # Web en http://localhost:5173
```

Vite redirige `/api` a `http://localhost:8080`. Para cambiar el destino usá la variable `API_TARGET`. También se puede definir `VITE_API_URL` para llamar a la API directamente.

## Páginas

| Ruta                  | Descripción                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------------- |
| `/login`              | Inicio de sesión. La sesión se cierra sola cuando vence el JWT.                                               |
| `/pos`                | Caja: escaneo, carrito, cobro con pagos mixtos y vuelto, cola offline, tickets del día y estadísticas.        |
| `/catalog/products`   | Tabla con filtros y ordenamiento, y un editor lateral para detalles, precios, alertas y lotes (solo lectura). |
| `/catalog/categories` | Árbol de categorías con drag & drop, renombrado inline y creación de subcategorías.                           |
| `/catalog/brands`     | Marcas con su conteo de productos, renombrado inline y borrado.                                               |
| `/users`              | Alta y baja de usuarios (solo admin).                                                                         |

## Atajos

| Tecla                  | Acción                                                  |
| ---------------------- | ------------------------------------------------------- |
| `F4`                   | Cobrar                                                  |
| `F2` / `F3`            | Editar la cantidad o el precio de la línea seleccionada |
| `↑` `↓` `+` `-` `Supr` | Navegar y modificar el carrito desde el escáner vacío   |
| `3*código`             | Multiplicar la cantidad al escanear                     |
| `Ctrl Z`               | Deshacer cambios del carrito                            |
| `Alt 1…5`              | Método de pago en el cobro                              |
| `Ctrl S` / `Esc`       | Guardar o cerrar el editor de producto                  |

## Ventas sin conexión

Cada ticket se genera con un `_id` del cliente y se guarda en una cola local (localStorage) antes de enviarse. Si el servidor no responde, se reintenta cada 10 s y al recuperar la conexión. Los tickets rechazados (4xx) quedan marcados para reintentar o descartar desde el detalle del ticket.
