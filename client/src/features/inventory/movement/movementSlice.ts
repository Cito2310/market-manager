// No verificado por humano
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { CreatableType } from "../domain/movementTypes";

export type MovementRequest = { productId?: string; type?: CreatableType; quantity?: number };

type MovementState = { open: boolean; request: MovementRequest; openedAt: number };

const initialState: MovementState = { open: false, request: {}, openedAt: 0 };

export const movementSlice = createSlice({
    name: "movement",
    initialState,
    reducers: {
        movementOpened: (state, action: PayloadAction<MovementRequest | undefined>) => {
            state.open = true;
            state.request = action.payload ?? {};
            state.openedAt = Date.now();
        },
        movementClosed: (state) => {
            state.open = false;
        }
    }
});

export const { movementOpened, movementClosed } = movementSlice.actions;
