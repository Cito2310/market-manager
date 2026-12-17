// No verificado por humano
import { ShoppingCart } from "lucide-react";
import { ScanBar } from "./scan/ScanBar";
import { CartTable } from "./cart/CartTable";
import { CartSummary } from "./cart/CartSummary";
import { CheckoutModal } from "./checkout/CheckoutModal";
import { WeightModal } from "./weight/WeightModal";
import { SaleTabs } from "./sales/tabs/SaleTabs";
import { usePosHotkeys } from "./usePosHotkeys";
import { ShiftCard } from "@/features/shifts/pos/ShiftCard";
import { ViewHeader } from "@/shared/ui/ViewHeader";
import { Kbd } from "@/shared/ui/Kbd";

export const PosWorkspace = () => {
    usePosHotkeys();

    return (
        <div className="flex min-h-0 min-w-0 flex-1">
            <div className="flex min-w-0 flex-1 flex-col">
                <ViewHeader
                    icon={ShoppingCart}
                    title="Punto de venta"
                    actions={
                        <div className="hidden items-center gap-1 text-[11px] text-faint xl:flex">
                            <Kbd>F2</Kbd> cantidad <Kbd>F3</Kbd> precio <Kbd>Supr</Kbd> quitar <Kbd>Ctrl</Kbd>
                            <Kbd>Z</Kbd> deshacer <Kbd>F8</Kbd> nueva venta
                        </div>
                    }
                />
                <div className="flex flex-col gap-3 p-4 pb-3">
                    <SaleTabs />
                    <ScanBar />
                </div>
                <div className="mx-4 mb-4 flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-line bg-primary-alt">
                    <CartTable />
                </div>
            </div>
            <aside className="flex w-[340px] shrink-0 flex-col border-l border-line bg-secondary">
                <CartSummary />
                <div className="min-h-0 flex-1 overflow-y-auto">
                    <ShiftCard />
                </div>
            </aside>
            <CheckoutModal />
            <WeightModal />
        </div>
    );
};
