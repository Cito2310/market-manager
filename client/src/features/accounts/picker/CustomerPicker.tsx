// No verificado por humano
import { useCustomerPicker } from "./useCustomerPicker";
import { ComboBox } from "@/shared/ui/ComboBox/ComboBox";

type CustomerPickerProps = {
    id?: string;
    value: string;
    onChange: (customerId: string) => void;
    invalid?: boolean;
    className?: string;
};

export const CustomerPicker = ({ id, value, onChange, invalid, className }: CustomerPickerProps) => {
    const picker = useCustomerPicker();

    return (
        <ComboBox
            id={id}
            value={value}
            onChange={onChange}
            options={picker.options}
            resolveCreate={picker.resolveCreate}
            invalid={invalid}
            className={className}
            placeholder="Elegir cliente…"
            searchPlaceholder="Buscar o crear cliente…"
        />
    );
};
