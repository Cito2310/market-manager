// No verificado por humano
import { ChevronRight, Folder, FolderOpen, FolderPlus, Package, Pencil, Trash2 } from "lucide-react";
import { CategoryNode } from "./categoryTree";
import { CategoryTreeView } from "./useCategoryTreeView";
import { cn } from "@/shared/lib/cn";
import { IconButton } from "@/shared/ui/IconButton";
import { InlineNameInput } from "@/shared/ui/InlineNameInput";

type CategoryTreeNodeProps = { node: CategoryNode; view: CategoryTreeView };

const indent = (depth: number) => ({ paddingLeft: 8 + depth * 18 });

export const CategoryTreeNode = ({ node, view }: CategoryTreeNodeProps) => {
    const open = view.isOpen(node._id);
    const hasChildren = node.children.length > 0;
    const renaming = view.editing?.mode === "rename" && view.editing.id === node._id;
    const creatingHere = view.editing?.mode === "create" && view.editing.parentId === node._id;
    const FolderIcon = open && hasChildren ? FolderOpen : Folder;

    return (
        <div className="relative">
            {node.depth > 0 && (
                <span className="absolute top-0 bottom-0 w-px bg-line" style={{ left: 15 + (node.depth - 1) * 18 }} />
            )}
            <div
                draggable={!renaming}
                onDragStart={(event) => {
                    event.dataTransfer.effectAllowed = "move";
                    view.startDrag(node._id);
                }}
                onDragEnd={view.endDrag}
                {...view.dragHandlers(node._id)}
                onClick={() => hasChildren && view.toggle(node._id)}
                onDoubleClick={() => view.setEditing({ mode: "rename", id: node._id })}
                style={indent(node.depth)}
                className={cn(
                    "group flex h-8 cursor-pointer items-center gap-1.5 rounded-md pr-1 text-[13px] select-none",
                    view.dropId === node._id ? "bg-accent-soft ring-1 ring-accent" : "hover:bg-hover",
                    view.dragId === node._id && "opacity-40"
                )}
            >
                <ChevronRight
                    size={14}
                    className={cn(
                        "shrink-0 text-faint transition-transform",
                        open && "rotate-90",
                        !hasChildren && "invisible"
                    )}
                />
                <FolderIcon size={15} className="shrink-0 text-accent" />
                {renaming ? (
                    <InlineNameInput
                        initial={node.name}
                        onCommit={(name) => view.commitRename(node._id, name)}
                        onCancel={() => view.setEditing(null)}
                    />
                ) : (
                    <span className="flex-1 truncate capitalize">{node.name}</span>
                )}
                {!renaming && (
                    <>
                        <span className="tabular mr-1 text-[11px] text-faint group-hover:hidden">
                            {view.counts.get(node._id) || ""}
                        </span>
                        <div
                            className="hidden items-center group-hover:flex"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <IconButton
                                className="size-6"
                                title="Ver productos"
                                onClick={() => view.viewProducts(node._id)}
                            >
                                <Package size={13} />
                            </IconButton>
                            <IconButton
                                className="size-6"
                                title="Nueva subcategoría"
                                onClick={() => view.startCreate(node._id)}
                            >
                                <FolderPlus size={13} />
                            </IconButton>
                            <IconButton
                                className="size-6"
                                title="Renombrar"
                                onClick={() => view.setEditing({ mode: "rename", id: node._id })}
                            >
                                <Pencil size={13} />
                            </IconButton>
                            <IconButton
                                className="size-6"
                                tone="danger"
                                title="Eliminar"
                                onClick={() => view.remove(node._id)}
                            >
                                <Trash2 size={13} />
                            </IconButton>
                        </div>
                    </>
                )}
            </div>
            {open && node.children.map((child) => <CategoryTreeNode key={child._id} node={child} view={view} />)}
            {creatingHere && (
                <div className="flex h-8 items-center gap-1.5 pr-1" style={indent(node.depth + 1)}>
                    <span className="w-3.5" />
                    <Folder size={15} className="shrink-0 text-faint" />
                    <InlineNameInput
                        placeholder="Nombre de la subcategoría"
                        onCommit={(name) => view.commitCreate(node._id, name)}
                        onCancel={() => view.setEditing(null)}
                    />
                </div>
            )}
        </div>
    );
};
