// No verificado por humano
import { ReactNode } from "react";

export const ReportLine = ({ label, value, bold }: { label: ReactNode; value: ReactNode; bold?: boolean }) => (
    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: bold ? "bold" : undefined }}>
        <span>{label}</span>
        <span>{value}</span>
    </div>
);
