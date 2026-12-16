// No verificado por humano
import { ScanBarcode, X } from "lucide-react";
import { useScanner } from "./useScanner";
import { SearchResults } from "./SearchResults";
import { Badge } from "@/shared/ui/Badge";
import { formatNumber } from "@/shared/lib/format";

export const ScanBar = () => {
    const scanner = useScanner();

    return (
        <div className="relative">
            <div className="flex h-12 items-center gap-3 rounded-lg border border-line bg-primary-alt px-4 transition-colors focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/15">
                <ScanBarcode size={20} className="text-accent" />
                {scanner.multiplier !== 1 && <Badge tone="accent">× {formatNumber(scanner.multiplier)}</Badge>}
                <input
                    id="pos-scan"
                    autoFocus
                    autoComplete="off"
                    value={scanner.query}
                    onChange={(event) => scanner.setQuery(event.target.value)}
                    onKeyDown={scanner.onKeyDown}
                    placeholder="Escaneá un código o buscá un producto…"
                    className="h-full flex-1 bg-transparent text-[15px] outline-none placeholder:text-faint"
                />
                {scanner.query && (
                    <button onClick={() => scanner.setQuery("")} className="text-faint hover:text-normal">
                        <X size={16} />
                    </button>
                )}
            </div>
            <SearchResults
                results={scanner.results}
                activeIndex={scanner.activeIndex}
                onHover={scanner.setActiveIndex}
                onPick={scanner.pick}
                showCreate={scanner.showCreate}
                onCreate={scanner.createWithBarcode}
                term={scanner.term}
            />
        </div>
    );
};
