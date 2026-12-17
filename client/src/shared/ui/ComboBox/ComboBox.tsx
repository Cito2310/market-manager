// No verificado por humano
import { createPortal } from "react-dom";
import { Check, ChevronDown, Plus, Search } from "lucide-react";
import { ComboOption, CreateResolver, useComboBox } from "./useComboBox";
import { cn } from "@/shared/lib/cn";

type ComboBoxProps = {
    id?: string;
    options: ComboOption[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    searchPlaceholder?: string;
    invalid?: boolean;
    className?: string;
    resolveCreate?: CreateResolver;
};

const INDENT = 14;

export const ComboBox = ({
    id,
    options,
    value,
    onChange,
    placeholder = "Elegir…",
    searchPlaceholder = "Buscar…",
    invalid,
    className,
    resolveCreate
}: ComboBoxProps) => {
    const combo = useComboBox(options, value, onChange, resolveCreate);

    return (
        <>
            <button
                id={id}
                ref={combo.triggerRef}
                type="button"
                onClick={combo.toggle}
                onKeyDown={combo.onTriggerKeyDown}
                title={combo.selected?.label}
                className={cn(
                    "relative flex h-8 min-w-0 items-center rounded-md border bg-primary-alt pr-8 pl-2.5 text-left text-[13px] outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20",
                    invalid ? "border-danger/70" : "border-line hover:border-line-focus",
                    combo.open && "border-accent ring-2 ring-accent/20",
                    className
                )}
            >
                <span className={cn("truncate", combo.selected ? "text-normal" : "text-muted")}>
                    {combo.selected?.label ?? placeholder}
                </span>
                <ChevronDown
                    size={14}
                    className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-faint"
                />
            </button>
            {combo.open &&
                combo.position &&
                createPortal(
                    <div
                        ref={combo.panelRef}
                        data-popover
                        style={{ top: combo.position.top, left: combo.position.left, width: combo.position.width }}
                        className="animate-pop fixed z-50 flex flex-col overflow-hidden rounded-lg border border-line bg-secondary shadow-float"
                    >
                        <div className="flex h-9 items-center gap-2 border-b border-line px-2.5">
                            <Search size={14} className="shrink-0 text-faint" />
                            <input
                                autoFocus
                                value={combo.query}
                                onChange={(event) => combo.setQuery(event.target.value)}
                                onKeyDown={combo.onKeyDown}
                                placeholder={searchPlaceholder}
                                className="h-full w-full min-w-0 bg-transparent text-[13px] text-normal outline-none placeholder:text-faint"
                            />
                        </div>
                        <div
                            ref={combo.listRef}
                            style={{ maxHeight: combo.position.maxHeight - 36 }}
                            className="overflow-y-auto p-1"
                        >
                            {combo.filtered.length === 0 && !combo.createOption && (
                                <p className="px-2 py-3 text-center text-xs text-faint">Sin resultados</p>
                            )}
                            {combo.filtered.map((option, index) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    data-index={index}
                                    tabIndex={-1}
                                    onMouseMove={() => combo.setActiveIndex(index)}
                                    onMouseDown={(event) => event.preventDefault()}
                                    onClick={() => combo.pick(option)}
                                    style={{
                                        paddingLeft: 8 + (combo.searching ? 0 : (option.depth ?? 0) * INDENT)
                                    }}
                                    className={cn(
                                        "flex h-7 w-full items-center gap-2 rounded-md pr-2 text-left text-[13px]",
                                        index === combo.activeIndex ? "bg-accent-soft text-normal" : "text-muted",
                                        !combo.searching && option.depth === 0 && "font-medium text-normal"
                                    )}
                                >
                                    <span className="flex-1 truncate">
                                        {combo.searching ? option.label : (option.display ?? option.label)}
                                    </span>
                                    {option.value === combo.selected?.value && (
                                        <Check size={13} className="shrink-0 text-accent" />
                                    )}
                                </button>
                            ))}
                            {combo.createOption && (
                                <button
                                    type="button"
                                    data-index={combo.createIndex}
                                    tabIndex={-1}
                                    disabled={combo.createOption.disabled}
                                    onMouseMove={() => combo.setActiveIndex(combo.createIndex)}
                                    onMouseDown={(event) => event.preventDefault()}
                                    onClick={combo.create}
                                    className={cn(
                                        "mt-1 flex min-h-7 w-full items-center gap-2 rounded-md border-t border-line px-2 py-1.5 text-left text-[13px] text-accent disabled:text-faint",
                                        combo.activeIndex === combo.createIndex && "bg-accent-soft"
                                    )}
                                >
                                    <Plus size={13} className="shrink-0" />
                                    <span className="flex min-w-0 flex-1 flex-col">
                                        <span className="break-words">{combo.createOption.label}</span>
                                        {combo.createOption.hint && (
                                            <span className="text-[11px] text-faint">{combo.createOption.hint}</span>
                                        )}
                                    </span>
                                </button>
                            )}
                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
};
