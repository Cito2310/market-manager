// No verificado por humano
import type { z } from "zod";

export const messageFor = (issue: z.core.$ZodIssue): string => {
    const path = issue.path.join(".");
    if (path.endsWith("Id")) return "Seleccioná una opción";
    if (issue.code === "invalid_type" && issue.expected === "int") return "Sin decimales: usá pesos enteros";
    if (issue.code === "invalid_type") return "Campo requerido";
    if (issue.code === "too_small") return issue.origin === "string" ? "Demasiado corto" : "Valor demasiado bajo";
    if (issue.code === "too_big") return issue.origin === "string" ? "Demasiado largo" : "Valor demasiado alto";
    if (issue.message === "Invalid barcode") return "Código inválido (4 a 14 dígitos)";
    if (issue.message === "Barcodes must be unique") return "Hay códigos repetidos";
    if (issue.message === "Alerts must follow warning >= low >= critical")
        return "Los umbrales deben cumplir Atención ≥ Bajo ≥ Crítico";
    if (issue.message === "Quantity cannot be 0") return "La cantidad no puede ser 0";
    if (issue.message === "Invalid payment method") return "Método de pago inválido";
    if (issue.message === "Invalid date range") return "Rango de fechas inválido";
    if (issue.message === "Amount cannot be 0") return "El monto no puede ser 0";
    if (issue.message === "Customer is required only for customer account")
        return "Elegí un cliente para la cuenta corriente";
    return issue.message;
};
