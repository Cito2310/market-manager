// No verificado por humano
import { Barcode } from "lucide-react";
import { useProductPicker } from "./useProductPicker";
import { ComboBox } from "@/shared/ui/ComboBox/ComboBox";
import { Input } from "@/shared/ui/Input";

type ProductPickerProps = {
    value: string;
    onChange: (productId: string) => void;
    invalid?: boolean;
};

export const ProductPicker = ({ value, onChange, invalid }: ProductPickerProps) => {
    const picker = useProductPicker(onChange);

    return (
        <div className="grid grid-cols-[10rem_1fr] gap-2">
            <Input
                id="movement-scan"
                autoFocus={!value}
                icon={<Barcode size={14} />}
                value={picker.code}
                onChange={(event) => picker.setCode(event.target.value)}
                onKeyDown={picker.onKeyDown}
                inputMode="numeric"
                placeholder="Escanear…"
                className="[&_input]:font-mono"
            />
            <ComboBox
                value={value}
                onChange={onChange}
                invalid={invalid}
                placeholder="Elegir producto…"
                searchPlaceholder="Buscar producto…"
                options={picker.options}
            />
        </div>
    );
};
