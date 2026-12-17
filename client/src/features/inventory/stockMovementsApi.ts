// No verificado por humano
import type { StockMovement, StockMovementCreate } from "@shared/inventory/stockMovement.schema";
import { baseApi } from "@/shared/api/baseApi";
import { onMutationDone } from "@/shared/api/mutations";

const stockMovementsApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getStockMovements: build.query<StockMovement[], void>({
            query: () => ({ url: "/stock-movements" }),
            providesTags: ["StockMovements"]
        }),
        createStockMovement: build.mutation<StockMovement, StockMovementCreate>({
            query: (body) => ({ url: "/stock-movements", method: "POST", body }),
            onQueryStarted: (_body, api) =>
                onMutationDone(api, (movement) => {
                    api.dispatch(
                        stockMovementsApi.util.updateQueryData("getStockMovements", undefined, (list) => {
                            list.push(movement);
                        })
                    );
                    api.dispatch(baseApi.util.invalidateTags(["Products"]));
                })
        })
    })
});

export const { useGetStockMovementsQuery, useCreateStockMovementMutation } = stockMovementsApi;
