// No verificado por humano
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { ProductApi } from "@shared/catalog/product.schema";

type WeightState = { product: ProductApi | null };

const initialState: WeightState = { product: null };

export const weightSlice = createSlice({
    name: "weight",
    initialState,
    reducers: {
        weightOpened: (state, action: PayloadAction<ProductApi>) => {
            state.product = action.payload;
        },
        weightClosed: (state) => {
            state.product = null;
        }
    }
});

export const { weightOpened, weightClosed } = weightSlice.actions;
