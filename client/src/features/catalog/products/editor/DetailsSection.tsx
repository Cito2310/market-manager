import { Tag } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";
import { SIZE_UNITS } from "@shared/catalog/product.schema";
import { EditorSection } from "./EditorSection";
import { BarcodeInput } from "./BarcodeInput";
import { ProductForm, SIZE_UNIT_LABELS } from "./productFormState";
import { useBrands } from "../../brands/useBrands";
import { useCategories } from "../../categories/useCategories";
import { useCategoryCreate } from "../../categories/useCategoryCreate";
import { useBrandCreate } from "../../brands/useBrandCreate";
import { Field } from "@/shared/ui/Field";
import { Input } from "@/shared/ui/Input";
import { Select } from "@/shared/ui/Select";
import { ComboBox } from "@/shared/ui/ComboBox/ComboBox";

export const DetailsSection = () => {
    const {
        register,
        control,
        formState: { errors }
    } = useFormContext<ProductForm>();
    const { options: brandOptions } = useBrands();
    const { options: categoryOptions } = useCategories();
    const createBrand = useBrandCreate();
    const createCategory = useCategoryCreate();

    return (
        <EditorSection icon={Tag} title="Detalles">
            <Field label="Nombre" error={errors.name?.message}>
                <Input
                    autoFocus
                    {...register("name")}
                    invalid={Boolean(errors.name)}
                    placeholder="ej. leche entera"
                    className="[&_input]:capitalize"
                />
            </Field>
            <div className="grid grid-cols-2 gap-3">
                <Field label="Marca" error={errors.brandId?.message}>
                    <Controller
                        control={control}
                        name="brandId"
                        render={({ field }) => (
                            <ComboBox
                                value={field.value}
                                onChange={field.onChange}
                                invalid={Boolean(errors.brandId)}
                                searchPlaceholder="Buscar o crear marca…"
                                options={brandOptions}
                                resolveCreate={createBrand}
                            />
                        )}
                    />
                </Field>
                <Field label="Categoría" error={errors.categoryId?.message}>
                    <Controller
                        control={control}
                        name="categoryId"
                        render={({ field }) => (
                            <ComboBox
                                value={field.value}
                                onChange={field.onChange}
                                invalid={Boolean(errors.categoryId)}
                                searchPlaceholder="Buscar o crear: almacén / aceite / …"
                                options={categoryOptions}
                                resolveCreate={createCategory}
                            />
                        )}
                    />
                </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
                <Field label="Tamaño" error={errors.size?.message}>
                    <Input {...register("size")} inputMode="decimal" invalid={Boolean(errors.size)} />
                </Field>
                <Field label="Unidad">
                    <Select
                        {...register("sizeUnit")}
                        options={SIZE_UNITS.map((unit) => ({ value: unit, label: SIZE_UNIT_LABELS[unit] }))}
                    />
                </Field>
            </div>
            <Field label="Códigos de barras" error={errors.barcodes?.message}>
                <Controller
                    control={control}
                    name="barcodes"
                    render={({ field }) => (
                        <BarcodeInput
                            value={field.value}
                            onChange={field.onChange}
                            invalid={Boolean(errors.barcodes)}
                        />
                    )}
                />
            </Field>
        </EditorSection>
    );
};
