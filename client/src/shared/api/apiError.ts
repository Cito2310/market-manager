// No verificado por humano
type FieldError = { path: string; message: string };

export type ApiError = { status: number; message: string; errors: FieldError[] };

export const isApiError = (value: unknown): value is ApiError =>
    typeof value === "object" &&
    value !== null &&
    typeof (value as ApiError).status === "number" &&
    typeof (value as ApiError).message === "string";

export const rejectionError = (rejection: unknown): unknown =>
    typeof rejection === "object" && rejection !== null && "error" in rejection
        ? (rejection as { error: unknown }).error
        : rejection;

export const isClientError = (error: unknown): error is ApiError =>
    isApiError(error) && error.status >= 400 && error.status < 500;

const MESSAGES: Record<string, string> = {
    "Login invalid": "Usuario o contraseña incorrectos",
    "User is inactive": "El usuario está desactivado",
    "Insufficient permissions": "No tenés permisos para esta acción",
    "Category cannot be its own ancestor": "Una categoría no puede ser su propio ancestro",
    "Parent category not found": "La categoría padre no existe",
    "Category not found": "Categoría no encontrada",
    "Brand not found": "Marca no encontrada",
    "Product not found": "Producto no encontrado",
    "Invalid value": "Valor inválido",
    "Resource already exists": "Ya existe un registro con ese nombre",
    "Product was modified by someone else": "Otro usuario modificó este producto. Recargá para ver los cambios.",
    "Resource was modified by someone else": "Otro usuario modificó este registro. Recargá para ver los cambios.",
    "Brand has products": "La marca tiene productos asociados",
    "Category has products": "La categoría tiene productos asociados",
    "Category has subcategories": "La categoría tiene subcategorías",
    "Invalid data": "Datos inválidos",
    "Not enough stock": "No hay stock suficiente para este movimiento",
    "Quantity cannot be 0": "La cantidad no puede ser 0",
    "Route not found": "Ruta no encontrada",
    "No open shift": "No hay una caja abierta",
    "Shift already open": "Ya tenés una caja abierta",
    "Shift already closed": "La caja ya estaba cerrada",
    "Shift session not found": "Turno no encontrado",
    "Customer not found": "Cliente no encontrado o desactivado",
    "Customer is inactive": "El cliente está desactivado",
    "Customer has movements": "El cliente tiene movimientos en su cuenta",
    "Amount cannot be 0": "El monto no puede ser 0",
    "Customer is required only for customer account": "Elegí un cliente para la cuenta corriente"
};

export const errorMessage = (error: unknown): string => {
    if (isApiError(error)) {
        const detail = error.errors?.length > 0 ? `: ${error.errors.map((item) => item.message).join(", ")}` : "";
        return (MESSAGES[error.message] ?? error.message) + detail;
    }
    if (error instanceof Error) return error.message;
    return "Error desconocido";
};
