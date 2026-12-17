// No verificado por humano
import { createApi, retry } from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn } from "@reduxjs/toolkit/query/react";
import type { ApiError } from "./apiError";
import { isClientError } from "./apiError";
import { logout } from "@/features/auth/authSlice";

const BASE_URL = import.meta.env.VITE_API_URL ?? "/api";

type Params = Record<string, string | number | boolean | undefined>;

export type Request = { url: string; method?: "GET" | "POST" | "PUT" | "DELETE"; body?: unknown; params?: Params };

type TokenState = { auth: { token: string | null } };

const currentToken = (getState: () => unknown) => (getState() as TokenState).auth.token;

const withParams = (url: string, params?: Params) => {
    const entries = Object.entries(params ?? {}).flatMap(([key, value]) =>
        value === undefined || value === "" ? [] : [[key, String(value)]]
    );
    return entries.length > 0 ? `${url}?${new URLSearchParams(entries)}` : url;
};

const request: BaseQueryFn<Request, unknown, ApiError> = async ({ url, method = "GET", body, params }, api) => {
    const token = currentToken(api.getState);
    let response: Response;
    try {
        response = await fetch(BASE_URL + withParams(url, params), {
            method,
            headers: { "Content-Type": "application/json", ...(token ? { token } : {}) },
            body: body === undefined ? undefined : JSON.stringify(body)
        });
    } catch {
        return { error: { status: 0, message: "Sin conexión con el servidor", errors: [] } };
    }

    if (response.status === 204) return { data: undefined };
    const data = await response.json().catch(() => ({}));
    if (response.ok) return { data };

    if (response.status === 401 && token && currentToken(api.getState) === token) {
        api.dispatch(logout("Tu sesión expiró"));
    }
    return {
        error: { status: response.status, message: data.message ?? response.statusText, errors: data.errors ?? [] }
    };
};

const requestWithRetry = retry(
    async (args: Request, api, extraOptions) => {
        const result = await request(args, api, extraOptions);
        if (result.error && (isClientError(result.error) || args.method !== undefined)) retry.fail(result.error);
        return result;
    },
    { maxRetries: 2 }
);

export const baseApi = createApi({
    reducerPath: "api",
    baseQuery: requestWithRetry as BaseQueryFn<Request, unknown, ApiError>,
    tagTypes: ["Products", "StockMovements", "Tickets", "ShiftSessions", "Customers", "CustomerAccounts"],
    refetchOnFocus: true,
    refetchOnReconnect: true,
    keepUnusedDataFor: 300,
    endpoints: () => ({})
});
