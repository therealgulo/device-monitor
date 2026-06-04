import type { StatusReportResponse } from "../../types/device.types";

export default function StatusReportItem({
                                             report,
                                         }: {
    report: StatusReportResponse;
}) {
    const color =
        report.status === "ONLINE"
            ? "green"
            : report.status === "OFFLINE"
                ? "red"
                : "orange";

    return (
        <div
            style={{
                padding: "10px",
                borderBottom: "1px solid #eee",
            }}
        >
            <div>
                <strong style={{ color }}>{report.status}</strong>
            </div>

            <div style={{ fontSize: 12, color: "#666" }}>
                {new Date(report.reportedAt).toLocaleString()}
            </div>

            {report.message && (
                <div style={{ marginTop: 5 }}>{report.message}</div>
            )}
        </div>
    );
}