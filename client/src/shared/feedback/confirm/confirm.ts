import { store } from "@/shared/store/store";
import { ConfirmRequest, confirmClosed, confirmOpened } from "./confirmSlice";

const resolvers = new Map<number, (value: boolean) => void>();
let nextId = 1;

export const confirm = (options: Omit<ConfirmRequest, "id">): Promise<boolean> =>
    new Promise((resolve) => {
        const id = nextId++;
        resolvers.set(id, resolve);
        store.dispatch(confirmOpened({ ...options, id }));
    });

export const answerConfirm = (id: number, value: boolean) => {
    resolvers.get(id)?.(value);
    resolvers.delete(id);
    store.dispatch(confirmClosed());
};
