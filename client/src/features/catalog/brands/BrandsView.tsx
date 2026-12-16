// No verificado por humano
import { Award, Package, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useBrandsView } from "./useBrandsView";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";
import { Input } from "@/shared/ui/Input";
import { EmptyState } from "@/shared/ui/EmptyState";
import { InlineNameInput } from "@/shared/ui/InlineNameInput";
import { Spinner } from "@/shared/ui/Spinner";

const initials = (name: string) =>
    name
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase())
        .join("");

export const BrandsView = () => {
    const view = useBrandsView();

    return (
        <div className="flex h-full min-w-0 flex-1 flex-col">
            <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line px-5">
                <Input
                    icon={<Search size={14} />}
                    value={view.search}
                    onChange={(event) => view.setSearch(event.target.value)}
                    placeholder="Buscar marca…"
                    className="w-72"
                />
                <div className="flex-1" />
                <Button variant="primary" onClick={() => view.setCreating(true)}>
                    <Plus size={14} /> Nueva marca
                </Button>
            </header>
            {view.isLoading ? (
                <div className="flex flex-1 items-center justify-center">
                    <Spinner size={20} />
                </div>
            ) : view.total === 0 && !view.creating ? (
                <EmptyState
                    icon={Award}
                    title="Sin marcas"
                    description="Las marcas te ayudan a filtrar y encontrar productos más rápido."
                    action={
                        <Button variant="primary" onClick={() => view.setCreating(true)}>
                            Crear marca
                        </Button>
                    }
                />
            ) : (
                <div className="flex-1 overflow-y-auto p-4">
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-2">
                        {view.creating && (
                            <div className="flex h-14 items-center gap-3 rounded-lg border border-accent bg-accent-soft px-3">
                                <span className="flex size-8 items-center justify-center rounded-md bg-accent text-xs font-bold text-on-accent">
                                    +
                                </span>
                                <InlineNameInput
                                    placeholder="Nombre de la marca"
                                    onCommit={view.create}
                                    onCancel={() => view.setCreating(false)}
                                />
                            </div>
                        )}
                        {view.visible.map((brand) => (
                            <div
                                key={brand._id}
                                onDoubleClick={() => view.setRenamingId(brand._id)}
                                className="group flex h-14 items-center gap-3 rounded-lg border border-line bg-secondary px-3 hover:border-line-focus"
                            >
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent-soft text-xs font-bold text-accent">
                                    {initials(brand.name)}
                                </span>
                                {view.renamingId === brand._id ? (
                                    <InlineNameInput
                                        initial={brand.name}
                                        onCommit={(name) => view.rename(brand._id, name)}
                                        onCancel={() => view.setRenamingId(null)}
                                    />
                                ) : (
                                    <div className="flex min-w-0 flex-1 flex-col">
                                        <span className="truncate text-[13px] font-medium capitalize">
                                            {brand.name}
                                        </span>
                                        <span className="text-[11px] text-faint">
                                            {view.counts.get(brand._id) ?? 0} productos
                                        </span>
                                    </div>
                                )}
                                <div className="hidden items-center group-hover:flex">
                                    <IconButton
                                        className="size-6"
                                        title="Ver productos"
                                        onClick={() => view.viewProducts(brand._id)}
                                    >
                                        <Package size={13} />
                                    </IconButton>
                                    <IconButton
                                        className="size-6"
                                        title="Renombrar"
                                        onClick={() => view.setRenamingId(brand._id)}
                                    >
                                        <Pencil size={13} />
                                    </IconButton>
                                    <IconButton
                                        className="size-6"
                                        tone="danger"
                                        title="Eliminar"
                                        onClick={() => view.remove(brand._id, brand.name)}
                                    >
                                        <Trash2 size={13} />
                                    </IconButton>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
