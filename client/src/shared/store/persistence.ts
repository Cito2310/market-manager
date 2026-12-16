type PersistConfig<TState> = {
    key: string;
    pick: (state: TState) => Partial<TState>;
};

export const loadPersisted = <TState>(key: string, initial: TState): TState => {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return initial;
        const parsed = JSON.parse(raw);
        return { ...initial, ...(parsed?.state ?? parsed) };
    } catch {
        return initial;
    }
};

export const persistSlice = <TState>(config: PersistConfig<TState>) => {
    let previous: TState | undefined;
    return (state: TState) => {
        if (state === previous) return;
        previous = state;
        localStorage.setItem(config.key, JSON.stringify({ state: config.pick(state) }));
    };
};
