# Idea: copia de datos en tickets y resumen diario

Objetivo: guardar la información de las ventas "congelada" en el momento en que ocurre, para no tener que recalcular todo cada vez.

Hay dos niveles.

## 1. Cada ticket guarda una copia de los datos del producto

Hoy cada item del ticket guarda solo `productId`, `quantity` y `unitPrice` (`shared/sales/ticket.schema.ts`). Para mostrar o analizar un ticket viejo hay que buscar el producto, y eso tiene dos problemas:

- Si el producto cambia de nombre, costo o categoría, o se borra, el ticket viejo muestra datos que no son los de ese momento.
- No se guarda el **costo** de cada venta, así que no se puede calcular la ganancia histórica sin adivinarla.

La solución es copiar en cada item lo necesario del producto en el momento de la venta:

```ts
export const itemSchema = z.object({
    productId: objectIdSchema,
    name: z.string(),
    barcode: z.string().optional(),
    brandId: objectIdSchema,
    categoryId: objectIdSchema,
    quantity: z.number().positive(),
    unitPrice: z.number().nonnegative(),
    unitCost: z.number().nonnegative(),
    subtotal: z.number().nonnegative()
});
```

Reglas:

- El ticket nunca se modifica. Si hay un error, se hace un ticket de anulación o devolución.
- `productId` se mantiene para poder agrupar, pero ya no hace falta consultar el producto para mostrar el ticket.
- La copia la arma el **servidor** a partir del producto, no el cliente. Encaja en `server/src/features/sales/ticket/assertItemsRefs.ts`, que ya busca los productos.

## 2. Resúmenes precalculados para los reportes

Para no recorrer todos los tickets en cada reporte, se guardan resúmenes por período. Por ejemplo, uno por día:

```ts
{
    date: "2026-12-15",
    ticketCount: 143,
    total: 512300,
    cost: 361000,
    byPaymentMethod: { cash: 200000, debit: 150000, ... },
    byProduct: [{ productId, name, quantity, total, cost }],
    byCategory: [{ categoryId, quantity, total, cost }],
    closed: true
}
```

Hay dos formas de llenarlo:

| Opción               | Cómo funciona                                                                                     | Ventaja                         | Desventaja                                     |
| -------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------- | ---------------------------------------------- |
| **A. Incremental**   | Cada `createTicket` actualiza el resumen del día con `$inc`, dentro de una transacción            | Siempre está al día y es rápido | Si falla algo, queda desincronizado            |
| **B. Cierre de día** | Al cerrar la caja (o con un proceso nocturno) se calcula el día una vez y se marca `closed: true` | Simple y fácil de verificar     | El día actual hay que calcularlo en el momento |

Recomendación: **opción B**.

- Los días cerrados no se recalculan nunca más.
- El día actual tiene pocos tickets, así que calcularlo con un `aggregate` cuesta poco.
- Si algún resumen sale mal, se puede regenerar a partir de los tickets, porque gracias al nivel 1 tienen toda la información.

Los resúmenes semanales y mensuales se arman sumando los diarios, no los tickets.

## Dónde iría

```
server/src/features/sales/
    ticket/          (ya existe, se agrega la copia de datos del producto)
    dailySummary/    (nuevo: modelo, controlador, rutas y la función de cierre)
shared/sales/dailySummary.schema.ts
```
