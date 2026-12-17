// No verificado por humano
import { PosWorkspace } from "./PosWorkspace";
import { UnverifiedShiftBanner } from "./UnverifiedShiftBanner";
import { usePosShift } from "@/features/shifts/pos/usePosShift";
import { OpenShiftGate } from "@/features/shifts/open/OpenShiftGate";
import { Spinner } from "@/shared/ui/Spinner";

export const PosPage = () => {
    const status = usePosShift();

    if (status === "loading")
        return (
            <div className="flex flex-1 items-center justify-center">
                <Spinner size={20} />
            </div>
        );
    if (status === "closed") return <OpenShiftGate />;
    if (status === "unverified")
        return (
            <div className="flex min-w-0 flex-1 flex-col">
                <UnverifiedShiftBanner />
                <PosWorkspace />
            </div>
        );
    return <PosWorkspace />;
};
