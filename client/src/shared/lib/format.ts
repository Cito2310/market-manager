const currencyFormatter = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

const numberFormatter = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 3 });

const dateFormatter = new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" });

const timeFormatter = new Intl.DateTimeFormat("es-AR", { hour: "2-digit", minute: "2-digit" });

const dateTimeFormatter = new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
});

export const formatMoney = (value: number): string => currencyFormatter.format(value);

export const formatNumber = (value: number): string => numberFormatter.format(value);

export const formatDate = (value: Date | string): string => dateFormatter.format(new Date(value));

export const formatTime = (value: Date | string): string => timeFormatter.format(new Date(value));

export const formatDateTime = (value: Date | string): string => dateTimeFormatter.format(new Date(value));

export const titleCase = (value: string): string => value.replace(/(^|\s)\S/g, (letter) => letter.toUpperCase());

export const roundMoney = (value: number): number => Math.round(value * 100) / 100;

export const parseDecimal = (value: string): number => Number(value.replace(",", "."));
