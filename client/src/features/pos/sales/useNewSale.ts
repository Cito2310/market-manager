// No verificado por humano
import { saleCreated } from "./salesSlice";
import { MAX_SALES } from "./saleModel";
import { selectCanOpenSale } from "./salesSelectors";
import { focusScan } from "../focusScan";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { toast } from "@/shared/feedback/toast/toast";

export const useNewSale = () => {
    const canOpen = useAppSelector(selectCanOpenSale);
    const dispatch = useAppDispatch();

    return () => {
        if (!canOpen) {
            toast.error(`Máximo de ${MAX_SALES} ventas abiertas. Cobrá o descartá alguna primero.`);
            return;
        }
        dispatch(saleCreated());
        focusScan();
    };
};
