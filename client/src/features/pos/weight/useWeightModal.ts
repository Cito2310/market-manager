// No verificado por humano
import { FormEvent, useEffect, useState } from "react";
import { weightClosed } from "./weightSlice";
import { productAdded } from "../sales/salesSlice";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { parseDecimal, roundMoney } from "@/shared/lib/format";

export type WeightUnit = "kg" | "g";

export const useWeightModal = () => {
    const product = useAppSelector((state) => state.weight.product);
    const dispatch = useAppDispatch();
    const [value, setValue] = useState("");
    const [unit, setUnit] = useState<WeightUnit>("kg");

    useEffect(() => {
        if (product) setValue("");
    }, [product]);

    const parsed = parseDecimal(value);
    const kilograms = Number.isFinite(parsed) && parsed > 0 ? (unit === "g" ? parsed / 1000 : parsed) : 0;
    const subtotal = product ? roundMoney(kilograms * product.sell.salePrice) : 0;

    const finish = () => {
        dispatch(weightClosed());
        requestAnimationFrame(() => document.getElementById("pos-scan")?.focus());
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();
        if (!product || kilograms <= 0) return;
        dispatch(productAdded({ product, quantity: kilograms }));
        finish();
    };

    return {
        product,
        value,
        setValue,
        unit,
        toggleUnit: () => setUnit((current) => (current === "kg" ? "g" : "kg")),
        kilograms,
        subtotal,
        submit,
        close: finish
    };
};
