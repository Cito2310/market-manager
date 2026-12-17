// No verificado por humano
import type { Alerts, ProductApi, ProductCreate, ProductUpdate, SizeUnit } from "@shared/catalog/product.schema";
import { parseDecimal } from "@/shared/lib/format";
import { fromDateInput, toDateInput } from "@/features/inventory/domain/expirations";

export type ProductForm = {
    name: string;
    brandId: string;
    categoryId: string;
    barcodes: string[];
    size: string;
    sizeUnit: SizeUnit;
    salePrice: string;
    weighable: boolean;
    active: boolean;
    expirationDate: string;
    alerts: AlertsForm;
};

export type AlertsForm = { enabled: boolean; warning: string; low: string; critical: string };

const DEFAULT_ALERTS: AlertsForm = { enabled: false, warning: "", low: "", critical: "" };

const alertsToForm = (alerts: Alerts): AlertsForm =>
    alerts.enabled
        ? {
              enabled: true,
              warning: String(alerts.warning).replace(".", ","),
              low: String(alerts.low).replace(".", ","),
              critical: String(alerts.critical).replace(".", ",")
          }
        : DEFAULT_ALERTS;

export const emptyForm = (barcode?: string | null): ProductForm => ({
    name: "",
    brandId: "",
    categoryId: "",
    barcodes: barcode ? [barcode] : [],
    size: "1",
    sizeUnit: "unit",
    salePrice: "",
    weighable: false,
    active: true,
    expirationDate: "",
    alerts: DEFAULT_ALERTS
});

export const formFromProduct = (product: ProductApi, copy = false): ProductForm => ({
    name: copy ? `${product.details.name} copia`.slice(0, 50) : product.details.name,
    brandId: product.details.brandId,
    categoryId: product.details.categoryId,
    barcodes: copy ? [] : product.details.barcodes,
    size: String(product.details.size),
    sizeUnit: product.details.sizeUnit,
    salePrice: String(product.sell.salePrice),
    weighable: product.sell.weighable,
    active: copy ? true : product.active,
    expirationDate: copy ? "" : toDateInput(product.inventory.expirationDate),
    alerts: alertsToForm(product.inventory.alerts)
});

const FORM_FIELDS = new Set<string>(Object.keys(emptyForm()));

export const fieldOfPath = (path: PropertyKey[]): string =>
    path.map(String).find((segment) => FORM_FIELDS.has(segment)) ?? "root";

const toNumber = (value: string): number => (value.trim() === "" ? NaN : parseDecimal(value));

const toDetails = (form: ProductForm) => ({
    name: form.name,
    brandId: form.brandId,
    categoryId: form.categoryId,
    barcodes: form.barcodes,
    size: toNumber(form.size),
    sizeUnit: form.sizeUnit
});

const toAlerts = ({ alerts }: ProductForm): Alerts =>
    alerts.enabled
        ? {
              enabled: true,
              warning: toNumber(alerts.warning),
              low: toNumber(alerts.low),
              critical: toNumber(alerts.critical)
          }
        : { enabled: false, warning: 0, low: 0, critical: 0 };

const toSell = (form: ProductForm, cost: number) => ({
    cost,
    salePrice: toNumber(form.salePrice),
    weighable: form.weighable
});

export const toCreateInput = (form: ProductForm): ProductCreate => ({
    details: toDetails(form),
    sell: toSell(form, 0),
    inventory: { expirationDate: fromDateInput(form.expirationDate), alerts: toAlerts(form) },
    active: form.active
});

export const toUpdateInput = (form: ProductForm, product: ProductApi, version: number): ProductUpdate => ({
    details: toDetails(form),
    sell: toSell(form, product.sell.cost),
    inventory: { expirationDate: fromDateInput(form.expirationDate), alerts: toAlerts(form) },
    active: form.active,
    __v: version
});

export const SIZE_UNIT_LABELS: Record<SizeUnit, string> = {
    unit: "unidad",
    kg: "kg",
    g: "g",
    l: "litro",
    ml: "ml",
    m: "metro",
    oz: "oz"
};
