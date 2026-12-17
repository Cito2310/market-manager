// No verificado por humano
import { Copy, Power, RefreshCw, X } from "lucide-react";
import { FormProvider } from "react-hook-form";
import { useProductForm } from "./useProductForm";
import { DetailsSection } from "./DetailsSection";
import { SellSection } from "./SellSection";
import { InventorySection } from "./InventorySection";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";
import { Badge } from "@/shared/ui/Badge";
import { Kbd } from "@/shared/ui/Kbd";
import { useHotkey } from "@/shared/hooks/useHotkey";
import { formatDateTime } from "@/shared/lib/format";

export const ProductEditor = () => {
    const editor = useProductForm();
    useHotkey("mod+s", editor.save, { enabled: editor.open });
    useHotkey("escape", editor.close, { enabled: editor.open, allowInInputs: false });

    if (!editor.open) return null;

    return (
        <aside className="animate-slide flex w-[460px] shrink-0 flex-col border-l border-line bg-primary">
            <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
                <h2 className="flex-1 truncate text-[13px] font-semibold capitalize">
                    {editor.isNew ? "Nuevo producto" : editor.product?.details.name}
                </h2>
                {editor.dirty && <Badge tone="accent">Sin guardar</Badge>}
                {editor.product && !editor.product.active && <Badge>Inactivo</Badge>}
                {editor.product && (
                    <IconButton title="Duplicar" onClick={editor.duplicate}>
                        <Copy size={14} />
                    </IconButton>
                )}
                <IconButton title="Cerrar" onClick={editor.close}>
                    <X size={15} />
                </IconButton>
            </header>

            {editor.stale && (
                <div className="flex items-center gap-2 border-b border-warn/30 bg-warn/10 px-4 py-2 text-xs text-warn">
                    <span className="flex-1">Este producto fue modificado en otro lugar.</span>
                    <Button size="sm" variant="ghost" onClick={editor.reload}>
                        <RefreshCw size={12} /> Recargar
                    </Button>
                </div>
            )}

            <div className="flex-1 overflow-y-auto">
                <FormProvider {...editor.form}>
                    <DetailsSection />
                    <SellSection />
                    <InventorySection product={editor.product} />
                </FormProvider>
                {editor.product && (
                    <p className="px-5 py-3 text-[11px] text-faint">
                        Creado {formatDateTime(editor.product.createdAt)} · Modificado{" "}
                        {formatDateTime(editor.product.updatedAt)} · v{editor.product.__v}
                    </p>
                )}
            </div>

            <footer className="flex items-center gap-2 border-t border-line bg-secondary px-4 py-3">
                {editor.product &&
                    (editor.product.active ? (
                        <Button variant="ghost" onClick={editor.deactivate}>
                            <Power size={14} /> Desactivar
                        </Button>
                    ) : (
                        <Button variant="ghost" onClick={editor.reactivate}>
                            <Power size={14} /> Reactivar
                        </Button>
                    ))}
                <div className="flex-1" />
                <Button variant="ghost" onClick={editor.close}>
                    Cancelar
                </Button>
                <Button
                    variant="primary"
                    onClick={editor.save}
                    disabled={editor.saving || (!editor.isNew && !editor.dirty)}
                >
                    {editor.isNew ? "Crear producto" : "Guardar"} <Kbd>Ctrl S</Kbd>
                </Button>
            </footer>
        </aside>
    );
};
