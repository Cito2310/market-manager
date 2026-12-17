// No verificado por humano
import { combineReducers, configureStore, isPlain } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { authInitialState, authSlice } from "@/features/auth/authSlice";
import { salesSlice } from "@/features/pos/sales/salesSlice";
import { loadSales, pickPersistedSales, SALES_STORAGE_KEY } from "@/features/pos/sales/salesPersistence";
import { checkoutInitialState, checkoutSlice } from "@/features/pos/checkout/checkoutSlice";
import { printSlice } from "@/features/pos/tickets/printSlice";
import { ticketQueueInitialState, ticketQueueSlice } from "@/features/pos/tickets/ticketQueueSlice";
import { weightSlice } from "@/features/pos/weight/weightSlice";
import { movementSlice } from "@/features/inventory/movement/movementSlice";
import { closeShiftSlice } from "@/features/shifts/close/closeShiftSlice";
import { entrySlice } from "@/features/accounts/entry/entrySlice";
import { toastSlice } from "@/shared/feedback/toast/toastSlice";
import { confirmSlice } from "@/shared/feedback/confirm/confirmSlice";
import { baseApi } from "@/shared/api/baseApi";
import { listenerMiddleware } from "./listeners";
import { loadPersisted, persistSlice } from "./persistence";

const rootReducer = combineReducers({
    auth: authSlice.reducer,
    sales: salesSlice.reducer,
    checkout: checkoutSlice.reducer,
    print: printSlice.reducer,
    ticketQueue: ticketQueueSlice.reducer,
    weight: weightSlice.reducer,
    movement: movementSlice.reducer,
    closeShift: closeShiftSlice.reducer,
    accountEntry: entrySlice.reducer,
    toast: toastSlice.reducer,
    confirm: confirmSlice.reducer,
    [baseApi.reducerPath]: baseApi.reducer
});

export type RootState = ReturnType<typeof rootReducer>;

const isSerializable = (value: unknown) => isPlain(value) || value instanceof Date;

export const store = configureStore({
    reducer: rootReducer,
    preloadedState: {
        auth: loadPersisted("mm-auth", authInitialState),
        sales: loadSales(),
        checkout: loadPersisted("mm-checkout", checkoutInitialState),
        ticketQueue: loadPersisted("mm-ticket-queue", ticketQueueInitialState)
    },
    middleware: (getDefault) =>
        getDefault({ serializableCheck: { isSerializable } })
            .prepend(listenerMiddleware.middleware)
            .concat(baseApi.middleware)
});

export type AppDispatch = typeof store.dispatch;

const persist = <K extends keyof RootState>(
    slice: K,
    key: string,
    pick: (state: RootState[K]) => Partial<RootState[K]> = (state) => state
) => {
    const save = persistSlice<RootState[K]>({ key, pick });
    return (state: RootState) => save(state[slice]);
};

const persisters = [
    persist("auth", "mm-auth"),
    persist("sales", SALES_STORAGE_KEY, pickPersistedSales),
    persist("checkout", "mm-checkout", ({ autoPrint }) => ({ autoPrint })),
    persist("ticketQueue", "mm-ticket-queue", ({ queue }) => ({ queue }))
];

store.subscribe(() => {
    const state = store.getState();
    for (const save of persisters) save(state);
});

setupListeners(store.dispatch);
