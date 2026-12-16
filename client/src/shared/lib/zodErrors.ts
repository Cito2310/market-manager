import type { z } from "zod";

export const messageFor = (issue: z.core.$ZodIssue): string => {
    const path = issue.path.join(".");
    if (path.endsWith("Id")) return "Seleccioná una opción";
    if (issue.code === "invalid_type") return "Campo requerido";
    if (issue.code === "too_small") return issue.origin === "string" ? "Demasiado corto" : "Valor demasiado bajo";
    if (issue.code === "too_big") return issue.origin === "string" ? "Demasiado largo" : "Valor demasiado alto";
    if (issue.message === "Invalid barcode") return "Código inválido (4 a 14 dígitos)";
    if (issue.message === "Barcodes must be unique") return "Hay códigos repetidos";
    return issue.message;
};
