<!-- No verificado por humano -->
# Server API

API REST con Express + MongoDB (Mongoose). Los schemas de validación (zod) y los tipos están en `shared/`.

## General

- **Base:** `/api`
- **Autenticación:** el token JWT va en el header `token`. Dura 20 h. Si el usuario está inactivo, se rechaza con 403.
- **Validación:** el body y los params se validan con los schemas de `shared/` antes de llegar al controlador.
- **IDs:** ObjectId de Mongo (24 caracteres hex).

### Errores

Todas las respuestas de error tienen la forma `{ message }`. Los errores de validación de zod agregan `errors: [{ path, message }]`.

| Código | Cuándo                                                    |
| ------ | --------------------------------------------------------- |
| 400    | Datos inválidos, JSON mal formado, referencia inexistente |
| 401    | Falta el token o es inválido                              |
| 403    | Usuario inactivo o rol insuficiente                       |
| 404    | Recurso o ruta no encontrada                              |
| 409    | Duplicado, conflicto de versión o recurso en uso          |

---

## Auth — `/api/auth`

Usuarios y login. Roles: `cashier` y `admin`.

| Método | Ruta         | Permiso                  | Body                                           | Respuesta             |
| ------ | ------------ | ------------------------ | ---------------------------------------------- | --------------------- |
| POST   | `/login`     | público                  | `{ username, password }`                       | 200 `{ token, user }` |
| POST   | `/register`  | admin                    | `{ username, name, password, role?, active? }` | 201 user              |
| GET    | `/users`     | admin                    | —                                              | 200 user[]            |
| DELETE | `/users/:id` | admin o el mismo usuario | —                                              | 200 user              |

- `passwordHash` nunca se devuelve.
- DELETE no borra: marca `active: false`.
- `role` por defecto es `cashier`.

## Brands — `/api/brands`

| Método | Ruta   | Permiso     | Body       | Respuesta   |
| ------ | ------ | ----------- | ---------- | ----------- |
| GET    | `/`    | autenticado | —          | 200 brand[] |
| POST   | `/`    | autenticado | `{ name }` | 201 brand   |
| PUT    | `/:id` | autenticado | `{ name }` | 200 brand   |
| DELETE | `/:id` | autenticado | —          | 204         |

- `name` es único.
- No se puede borrar una marca que tiene productos (409).

## Categories — `/api/categories`

Árbol de categorías: `parentId` apunta a la categoría padre, o es `null` si es raíz.

| Método | Ruta   | Permiso     | Body                  | Respuesta      |
| ------ | ------ | ----------- | --------------------- | -------------- |
| GET    | `/`    | autenticado | —                     | 200 category[] |
| POST   | `/`    | autenticado | `{ name, parentId? }` | 201 category   |
| PUT    | `/:id` | autenticado | `{ name, parentId }`  | 200 category   |
| DELETE | `/:id` | autenticado | —                     | 204            |

- `name` es único entre categorías hermanas (mismo `parentId`).
- El padre debe existir y no se permiten ciclos (400).
- No se puede borrar si tiene subcategorías o productos (409).

## Products — `/api/products`

| Método | Ruta   | Permiso     | Body                                                    | Respuesta     |
| ------ | ------ | ----------- | ------------------------------------------------------- | ------------- |
| GET    | `/`    | autenticado | —                                                       | 200 product[] |
| POST   | `/`    | autenticado | `{ details, sell, inventory?, active? }`                | 201 product   |
| PUT    | `/:id` | autenticado | `{ details, sell, inventory: { alerts }, active, __v }` | 200 product   |
| DELETE | `/:id` | autenticado | —                                                       | 200 product   |

Estructura del producto:

- `details`: `name`, `brandId`, `categoryId`, `barcodes[]`, `size`, `sizeUnit`
- `sell`: `cost`, `salePrice`, `weighable`
- `inventory`: `stock`, `expirationDate` (`Date | null`) y `alerts` (`enabled`, `warning >= low >= critical`)

Reglas:

- `brandId` y `categoryId` deben existir (400).
- PUT exige el `__v` actual. Si no coincide, devuelve 409 (otro usuario lo modificó).
- El producto se crea con `inventory.stock: 0`; el stock solo cambia con movimientos de stock (compras, ventas, mermas, ajustes, devoluciones).
- PUT no modifica `inventory.stock`. Sí permite editar `inventory.expirationDate`.
- DELETE no borra: marca `active: false`.

## Tickets — `/api/tickets`

Ventas. Un ticket nunca se modifica.

| Método | Ruta | Permiso     | Body                                          | Respuesta                           |
| ------ | ---- | ----------- | --------------------------------------------- | ----------------------------------- |
| GET    | `/`  | autenticado | —                                             | 200 ticket[] (más reciente primero) |
| POST   | `/`  | autenticado | `{ _id, items, payments, total, occurredAt }` | 201 ticket, o 200 si ya existía     |

- `items`: `[{ productId, quantity, unitPrice }]`, al menos uno.
- `payments`: `[{ method, amount }]`, al menos uno. `method` puede ser `cash`, `debit`, `credit`, `qr` o `transfer`.
- El `_id` lo genera el cliente, así que el POST se puede reintentar sin duplicar: si el ticket ya existe, se devuelve el mismo.
- Todos los `productId` deben existir (400).
- El usuario tiene que tener un turno abierto (409 `No open shift`). El servidor asigna `shiftSessionId` con ese turno; el cliente no lo envía.
- El servidor no recalcula `total` ni verifica que coincida con los pagos.

## Shift sessions — `/api/shift-sessions`

Turnos de caja. Cada usuario puede tener un solo turno abierto a la vez, y todo ticket pertenece al turno abierto de quien lo crea.

| Método | Ruta         | Permiso                    | Body                              | Respuesta                                  |
| ------ | ------------ | -------------------------- | --------------------------------- | ------------------------------------------ |
| GET    | `/`          | autenticado                | —                                 | 200 shift[] (más reciente primero)         |
| POST   | `/`          | autenticado                | `{ openingCash, openingNotes? }`  | 201 shift                                  |
| POST   | `/:id/close` | admin o quien lo abrió     | `{ closingCash, closingNotes? }`  | 200 shift cerrado                          |

- `summary`: `ticketCount`, `salesTotal`, `payments[]` (`method`, `account?`, `amount`).
- Al cerrar se guarda `summary`, `closingCash`, `closedAt` y `closedBy`. Un turno cerrado no se recalcula.
- Abrir con un turno ya abierto devuelve 409. Cerrar un turno ya cerrado devuelve 409.
