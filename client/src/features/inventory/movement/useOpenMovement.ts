// No verificado por humano
import { useCallback } from "react";
import { MovementRequest, movementOpened } from "./movementSlice";
import { useAppDispatch } from "@/shared/store/hooks";

export const useOpenMovement = () => {
    const dispatch = useAppDispatch();
    return useCallback((request?: MovementRequest) => dispatch(movementOpened(request)), [dispatch]);
};
