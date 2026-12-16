// No verificado por humano
import { PackageOpen, PackagePlus } from "lucide-react";
import { useProductList } from "./list/useProductList";
import { ProductFilters } from "./list/ProductFilters";
import { ProductTable } from "./list/ProductTable";
import { ProductEditor } from "./editor/ProductEditor";
import { useEditorParams } from "./editor/useEditorParams";
import { Button } from "@/shared/ui/Button";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Spinner } from "@/shared/ui/Spinner";
import { Pagination } from "@/shared/ui/Pagination/Pagination";
import { usePagination } from "@/shared/ui/Pagination/usePagination";

export const ProductsView = () => {
    const list = useProductList();
    const editor = useEditorParams();
    const { pageItems, ...pagination } = usePagination(list.visible, list.filterKey);

    return (
        <div className="flex h-full min-w-0 flex-1">
            <div className="flex min-w-0 flex-1 flex-col">
                <ProductFilters
                    {...list}
                    actions={
                        <Button variant="primary" onClick={() => editor.openNew()}>
                            <PackagePlus size={14} /> Nuevo producto
                        </Button>
                    }
                />
                {list.isLoading ? (
                    <div className="flex flex-1 items-center justify-center">
                        <Spinner size={20} />
                    </div>
                ) : list.visible.length === 0 ? (
                    <EmptyState
                        icon={PackageOpen}
                        title={list.total === 0 ? "Todavía no hay productos" : "Sin resultados"}
                        description={
                            list.total === 0
                                ? "Creá tu primer producto para empezar a vender."
                                : "Probá con otros filtros."
                        }
                        action={
                            list.total === 0 ? (
                                <Button variant="primary" onClick={() => editor.openNew()}>
                                    Crear producto
                                </Button>
                            ) : (
                                <Button onClick={list.clearFilters}>Limpiar filtros</Button>
                            )
                        }
                    />
                ) : (
                    <>
                        <ProductTable
                            products={pageItems}
                            scrollKey={pagination.page}
                            sort={list.sort}
                            onSort={list.toggleSort}
                            selectedId={list.editingId}
                            onSelect={editor.open}
                        />
                        <Pagination {...pagination} />
                    </>
                )}
            </div>
            <ProductEditor />
        </div>
    );
};
