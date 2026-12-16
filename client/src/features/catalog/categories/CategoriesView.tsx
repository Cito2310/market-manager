// No verificado por humano
import { ChevronsDownUp, ChevronsUpDown, Folder, FolderPlus, FolderTree, Search } from "lucide-react";
import { ROOT_DROP, useCategoryTreeView } from "./useCategoryTreeView";
import { CategoryTreeNode } from "./CategoryTreeNode";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";
import { EmptyState } from "@/shared/ui/EmptyState";
import { InlineNameInput } from "@/shared/ui/InlineNameInput";
import { Spinner } from "@/shared/ui/Spinner";
import { cn } from "@/shared/lib/cn";

export const CategoriesView = () => {
    const view = useCategoryTreeView();
    const creatingRoot = view.editing?.mode === "create" && view.editing.parentId === null;

    return (
        <div className="flex h-full min-w-0 flex-1 flex-col">
            <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line px-5">
                <Input
                    icon={<Search size={14} />}
                    value={view.search}
                    onChange={(event) => view.setSearch(event.target.value)}
                    placeholder="Buscar categoría…"
                    className="w-72"
                />
                <div className="flex-1" />
                <IconButton title="Expandir todo" onClick={view.expandAll}>
                    <ChevronsUpDown size={15} />
                </IconButton>
                <IconButton title="Colapsar todo" onClick={view.collapseAll}>
                    <ChevronsDownUp size={15} />
                </IconButton>
                <Button variant="primary" onClick={() => view.startCreate(null)}>
                    <FolderPlus size={14} /> Nueva categoría
                </Button>
            </header>
            {view.isLoading ? (
                <div className="flex flex-1 items-center justify-center">
                    <Spinner size={20} />
                </div>
            ) : view.isEmpty && !creatingRoot ? (
                <EmptyState
                    icon={FolderTree}
                    title="Sin categorías"
                    description="Organizá tus productos en un árbol de categorías y subcategorías."
                    action={
                        <Button variant="primary" onClick={() => view.startCreate(null)}>
                            Crear categoría
                        </Button>
                    }
                />
            ) : (
                <div
                    className={cn(
                        "flex-1 overflow-y-auto p-3",
                        view.dropId === ROOT_DROP &&
                            "bg-accent-soft/40 outline-1 -outline-offset-4 outline-accent outline-dashed"
                    )}
                    {...view.dragHandlers(ROOT_DROP)}
                >
                    <div className="mx-auto max-w-3xl">
                        {view.noResults && (
                            <p className="py-8 text-center text-xs text-faint">
                                Ninguna categoría coincide con la búsqueda
                            </p>
                        )}
                        {view.tree.map((node) => (
                            <CategoryTreeNode key={node._id} node={node} view={view} />
                        ))}
                        {creatingRoot && (
                            <div className="flex h-8 items-center gap-1.5 pr-1 pl-2">
                                <span className="w-3.5" />
                                <Folder size={15} className="shrink-0 text-faint" />
                                <InlineNameInput
                                    placeholder="Nombre de la categoría"
                                    onCommit={(name) => view.commitCreate(null, name)}
                                    onCancel={() => view.setEditing(null)}
                                />
                            </div>
                        )}
                        {view.dragId && (
                            <p className="mt-4 text-center text-xs text-faint">
                                Soltá en un espacio vacío para moverla a la raíz
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
