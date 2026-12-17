// No verificado por humano
import type { StockMovement, StockMovementCreate } from "@shared/inventory/stockMovement.schema";
import { baseApi } from "@/shared/api/baseApi";
import { onMutationDone } from "@/shared/api/mutations";

export type StockMovementRange = { from?: string; to?: string };

const stockMovementsApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getStockMovements: build.query<StockMovement[], StockMovementRange>({
            query: (range) => ({ url: "/stock-movements", params: range }),
            providesTags: ["StockMovements"]
        }),
        createStockMovement: build.mutation<StockMovement, StockMovementCreate>({
            query: (body) => ({ url: "/stock-movements", method: "POST", body }),
            onQueryStarted: (_body, api) =>
                onMutationDone(api, () => {
                    api.dispatch(baseApi.util.invalidateTags(["StockMovements", "Products"]));
                })
        })
    })
});

export const { useGetStockMovementsQuery, useCreateStockMovementMutation } = stockMovementsApi;
