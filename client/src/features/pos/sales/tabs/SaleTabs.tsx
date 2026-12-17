// No verificado por humano
import { Plus } from "lucide-react";
import { useSaleTabs } from "./useSaleTabs";
import { SaleTab } from "./SaleTab";
import { Button } from "@/shared/ui/Button";
import { Kbd } from "@/shared/ui/Kbd";

export const SaleTabs = () => {
    const { tabs, canOpen, newSale } = useSaleTabs();

    return (
        <div role="tablist" className="flex items-center gap-1.5 overflow-x-auto">
            {tabs.map((tab) => (
                <SaleTab key={tab.number} tab={tab} />
            ))}
            <Button variant="ghost" size="sm" onClick={newSale} disabled={!canOpen} title="Nueva venta">
                <Plus size={14} /> Nueva <Kbd>F8</Kbd>
            </Button>
        </div>
    );
};
