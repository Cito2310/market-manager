import { createListenerMiddleware } from "@reduxjs/toolkit";
import { loggedOut } from "@/features/auth/authSlice";
import { baseApi } from "@/shared/api/baseApi";

export const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
    actionCreator: loggedOut,
    effect: (_action, api) => {
        api.dispatch(baseApi.util.resetApiState());
    }
});
