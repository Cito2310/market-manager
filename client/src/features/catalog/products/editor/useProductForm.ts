// No verificado por humano
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { productCreateSchema, productUpdateSchema } from "@shared/catalog/product.schema";
import type { ProductApi, ProductCreate, ProductUpdate } from "@shared/catalog/product.schema";
import { emptyForm, fieldOfPath, formFromProduct, ProductForm, toCreateInput, toUpdateInput } from "./productFormState";
import { useEditorParams } from "./useEditorParams";
import { useProducts } from "../useProducts";
import { useCreateProductMutation, useDeactivateProductMutation, useUpdateProductMutation } from "../productsApi";
import { onSuccess } from "@/shared/api/mutations";
import { zodResolver } from "@/shared/lib/zodResolver";
import { confirm } from "@/shared/feedback/confirm/confirm";
import { toast } from "@/shared/feedback/toast/toast";

type ProductBody = ProductCreate | ProductUpdate;
type ResolverContext = { product?: ProductApi; version: number };
type Base = { version: number; snapshot: string };

const snapshotOf = (values: ProductForm): string => JSON.stringify(values);

export const useProductForm = () => {
    const params = useEditorParams();
    const { byId } = useProducts();
    const [createProduct, createState] = useCreateProductMutation();
    const [updateProduct, updateState] = useUpdateProductMutation();
    const [deactivateProduct] = useDeactivateProductMutation();
    const isNew = params.editId === "new";
    const product = !isNew && params.editId ? byId.get(params.editId) : undefined;
    const [base, setBase] = useState<Base>({ version: 0, snapshot: "" });
    const baseVersion = base.version;

    const contextRef = useRef<ResolverContext>({ version: 0 });
    contextRef.current = { product, version: baseVersion };

    const form = useForm<ProductForm, unknown, ProductBody>({
        defaultValues: emptyForm(),
        resolver: zodResolver<ProductForm, ProductBody>(
            () => (contextRef.current.product ? productUpdateSchema : productCreateSchema),
            {
                toInput: (values) => {
                    const { product: current, version } = contextRef.current;
                    return current ? toUpdateInput(values, current, version) : toCreateInput(values);
                },
                fieldOf: fieldOfPath
            }
        )
    });

    const load = (values: ProductForm, version = 0) => {
        form.reset(values);
        setBase({ version, snapshot: snapshotOf(values) });
    };

    useEffect(() => {
        if (isNew) {
            const source = params.from ? byId.get(params.from) : undefined;
            load(source ? formFromProduct(source, true) : emptyForm(params.barcode));
        } else if (product) {
            load(formFromProduct(product), product.__v);
        }
    }, [params.editId, params.from, params.barcode, Boolean(product)]);

    const dirty = form.formState.isDirty;
    const versionChanged = Boolean(product && product.__v !== baseVersion);
    const saving = createState.isLoading || updateState.isLoading;
    const onlyStockChanged = Boolean(
        product && versionChanged && snapshotOf(formFromProduct(product)) === base.snapshot
    );
    const stale = versionChanged && !onlyStockChanged;

    useEffect(() => {
        if (!product || saving) return;
        if (onlyStockChanged) setBase((current) => ({ ...current, version: product.__v }));
        else if (stale && !dirty) load(formFromProduct(product), product.__v);
    }, [product, stale, onlyStockChanged, dirty, saving]);

    const productsLoaded = byId.size > 0;
    useEffect(() => {
        if (!isNew && params.editId && productsLoaded && !product) {
            toast.error("Producto no encontrado");
            params.close();
        }
    }, [isNew, params, productsLoaded, product]);

    const onSaved = (saved: ProductApi) => load(formFromProduct(saved), saved.__v);

    const save = form.handleSubmit((body) => {
        if (isNew) {
            onSuccess(createProduct(body as ProductCreate), (created) => {
                onSaved(created);
                params.open(created._id);
            });
            return;
        }
        if (product) onSuccess(updateProduct({ id: product._id, body: body as ProductUpdate }), onSaved);
    });

    const reload = () => product && load(formFromProduct(product), product.__v);

    const close = async () => {
        if (dirty) {
            const ok = await confirm({
                title: "Descartar cambios",
                message: "Hay cambios sin guardar en este producto.",
                confirmLabel: "Descartar",
                danger: true
            });
            if (!ok) return;
        }
        params.close();
    };

    const deactivate = async () => {
        if (!product) return;
        const ok = await confirm({
            title: "Desactivar producto",
            message: "El producto dejará de aparecer en la caja. Podés reactivarlo cuando quieras.",
            confirmLabel: "Desactivar",
            danger: true
        });
        if (ok) onSuccess(deactivateProduct(product._id), onSaved);
    };

    const reactivate = () => {
        if (!product) return;
        const body = toUpdateInput({ ...formFromProduct(product), active: true }, product, product.__v);
        onSuccess(updateProduct({ id: product._id, body }), onSaved);
    };

    return {
        form,
        open: Boolean(params.editId) && (isNew || Boolean(product)),
        isNew,
        product,
        dirty,
        stale,
        saving,
        save: () => void save(),
        reload,
        close,
        deactivate,
        reactivate,
        duplicate: () => product && params.openNew(product._id)
    };
};
