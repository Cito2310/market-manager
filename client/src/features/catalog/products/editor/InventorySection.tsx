// No verificado por humano
import { Boxes } from "lucide-react";
import type { ProductApi } from "@shared/catalog/product.schema";
import { EditorSection } from "./EditorSection";
import { AlertsFields } from "./AlertsFields";
import { ExpirationField } from "./ExpirationField";
import { ProductStockPanel } from "@/features/inventory/product/ProductStockPanel";

export const InventorySection = ({ product }: { product?: ProductApi }) => (
    <EditorSection icon={Boxes} title="Inventario">
        {product ? (
            <ProductStockPanel product={product} />
        ) : (
            <p className="text-xs text-faint">Podrás cargar stock una vez creado el producto.</p>
        )}
        <ExpirationField />
        <AlertsFields />
    </EditorSection>
);
