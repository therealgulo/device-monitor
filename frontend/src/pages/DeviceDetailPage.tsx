import { useParams, useNavigate } from "react-router-dom";
import { useDevice } from "../hooks/useDevice";
import DeviceStatusBadge from "../components/devices/DeviceStatusBadge";
import StaleBadge from "../components/devices/StaleBadge";
import StatusReportItem from "../components/devices/StatusReportItem";
import SubmitReportModal from "../components/devices/SubmitReportModal";
import Toast from "../components/ui/Toast";
import { useState } from "react";

export default function DeviceDetailPage() {
    const { id } = useParams();
    const { device, loading, error, refetch } = useDevice(id);

    const navigate = useNavigate();
    const [openReportModal, setOpenReportModal] = useState(false);

    const [toast, setToast] = useState<{
        message: string;
        type: "success" | "error";
    } | null>(null);

    if (loading) return <div>Loading device...</div>;
    if (error) return <div style={{ color: "red" }}>{error}</div>;
    if (!device) return <div>No device found</div>;

    return (
        <div style={{ padding: 20 }}>

            <div
                style={{
                    position: "relative",
                    marginBottom: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <button
                    onClick={() => navigate("/devices")}
                    style={{
                        position: "absolute",
                        left: 0,
                        padding: "6px 12px",
                        border: "1px solid #ddd",
                        borderRadius: 6,
                        fontSize: 13,
                        cursor: "pointer",
                    }}
                    onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "#b7b7b7")
                    }
                    onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "")
                    }
                >
                    ← Back
                </button>

                <h2 style={{ margin: 0 }}>{device.name}</h2>

                <button
                    onClick={() => setOpenReportModal(true)}
                    style={{
                        position: "absolute",
                        right: 0,
                        padding: "6px 12px",
                        border: "1px solid #1976d2",
                        background: "#1976d2",
                        color: "white",
                        borderRadius: 6,
                        cursor: "pointer",
                    }}
                >
                    Submit Status Report
                </button>
            </div>

            <div style={{ marginBottom: 10 }}>
                <DeviceStatusBadge status={device.currentStatus} />
                {" | "}
                <StaleBadge stale={device.stale} />
            </div>

            <div style={{ marginBottom: 20 }}>
                <div><strong>Type:</strong> {device.deviceType}</div>
                <div><strong>Hostname:</strong> {device.hostname}</div>
                <div><strong>Location:</strong> {device.location}</div>
                <div>
                    <strong>Registered:</strong>{" "}
                    {new Date(device.registeredAt).toLocaleString()}
                </div>
            </div>

            <h3>Last 20 Status Reports</h3>

            <div style={{ border: "1px solid #ddd" }}>
                {device.recentReports.length === 0 ? (
                    <div style={{ padding: 10 }}>No reports available</div>
                ) : (
                    device.recentReports.map((r) => (
                        <StatusReportItem key={r.id} report={r} />
                    ))
                )}
            </div>

            {openReportModal && (
                <SubmitReportModal
                    deviceId={device.id}
                    onClose={() => setOpenReportModal(false)}
                    onSuccess={() => {
                        setOpenReportModal(false);

                        setToast({
                            message: "Status report submitted successfully",
                            type: "success",
                        });

                        setTimeout(() => setToast(null), 5000);

                        void refetch();
                    }}
                    onError={(msg) => {
                        setToast({
                            message: msg,
                            type: "error",
                        });

                        setTimeout(() => setToast(null), 5000);
                    }}
                />
            )}

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
}