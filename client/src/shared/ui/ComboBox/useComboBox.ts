import { KeyboardEvent, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { normalizeText } from "@/shared/lib/search";

export type ComboOption = { value: string; label: string; display?: string; depth?: number };

export type CreateOption = {
    label: string;
    hint?: string;
    disabled: boolean;
    create: (done: (value: string) => void) => void;
};

export type CreateResolver = (query: string) => CreateOption | null;

type Position = { top: number; left: number; width: number; maxHeight: number };

const PANEL_MIN_WIDTH = 288;
const PANEL_MAX_HEIGHT = 360;

const matchesWords = (text: string, query: string) =>
    normalizeText(query)
        .split(/\s+/)
        .filter(Boolean)
        .every((word) => text.includes(word));

const matchesQuery = (option: ComboOption, query: string) => {
    if (!query.includes("/")) return matchesWords(normalizeText(option.label), query);
    const parts = query.split("/").filter((part) => part.trim());
    const segments = option.label.split("/").map(normalizeText);
    let index = 0;
    for (const part of parts) {
        while (index < segments.length && !matchesWords(segments[index], part)) index++;
        if (index === segments.length) return false;
        index++;
    }
    return true;
};

const computePosition = (trigger: HTMLElement): Position => {
    const rect = trigger.getBoundingClientRect();
    const width = Math.max(rect.width, PANEL_MIN_WIDTH);
    const left = Math.min(rect.left, window.innerWidth - width - 8);
    const below = window.innerHeight - rect.bottom - 12;
    return { top: rect.bottom + 4, left: Math.max(8, left), width, maxHeight: Math.min(PANEL_MAX_HEIGHT, below) };
};

export const useComboBox = (
    options: ComboOption[],
    value: string,
    onChange: (value: string) => void,
    resolveCreate?: CreateResolver
) => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);
    const [position, setPosition] = useState<Position | null>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    const searching = query.trim() !== "";
    const filtered = useMemo(
        () => (searching ? options.filter((option) => matchesQuery(option, query)) : options),
        [options, query, searching]
    );
    const createOption = searching && resolveCreate ? resolveCreate(query) : null;
    const createIndex = createOption ? filtered.length : -1;
    const itemCount = filtered.length + (createOption ? 1 : 0);

    const selected = options.find((option) => option.value === value);

    const show = () => {
        if (!triggerRef.current) return;
        setPosition(computePosition(triggerRef.current));
        setQuery("");
        setActiveIndex(Math.max(0, options.indexOf(selected as ComboOption)));
        setOpen(true);
    };

    const hide = (refocus = true) => {
        setOpen(false);
        if (refocus) triggerRef.current?.focus();
    };

    const pick = (option: ComboOption) => {
        onChange(option.value);
        hide();
    };

    const create = () => {
        if (!createOption || createOption.disabled) return;
        createOption.create((created) => {
            onChange(created);
            hide();
        });
    };

    useEffect(() => {
        if (!open) return;
        const onPointer = (event: MouseEvent) => {
            const target = event.target as Node;
            if (!panelRef.current?.contains(target) && !triggerRef.current?.contains(target)) hide(false);
        };
        const onScroll = (event: Event) => {
            if (!panelRef.current?.contains(event.target as Node)) hide(false);
        };
        const onResize = () => hide(false);
        document.addEventListener("mousedown", onPointer);
        window.addEventListener("scroll", onScroll, true);
        window.addEventListener("resize", onResize);
        return () => {
            document.removeEventListener("mousedown", onPointer);
            window.removeEventListener("scroll", onScroll, true);
            window.removeEventListener("resize", onResize);
        };
    }, [open]);

    useEffect(() => setActiveIndex(0), [query]);

    useLayoutEffect(() => {
        if (!open) return;
        const item = listRef.current?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`);
        item?.scrollIntoView({ block: "nearest" });
    }, [open, activeIndex]);

    const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex((index) => Math.min(index + 1, itemCount - 1));
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((index) => Math.max(index - 1, 0));
        } else if (event.key === "Enter") {
            event.preventDefault();
            if (activeIndex === createIndex) return create();
            const option = filtered[activeIndex];
            if (option) pick(option);
        } else if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            hide();
        } else if (event.key === "Tab") {
            hide(false);
        }
    };

    const onTriggerKeyDown = (event: KeyboardEvent) => {
        if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
            event.preventDefault();
            show();
        }
    };

    return {
        open,
        toggle: () => (open ? hide() : show()),
        query,
        setQuery,
        searching,
        filtered,
        createOption,
        createIndex,
        create,
        selected,
        activeIndex,
        setActiveIndex,
        position,
        pick,
        onKeyDown,
        onTriggerKeyDown,
        triggerRef,
        panelRef,
        listRef
    };
};
