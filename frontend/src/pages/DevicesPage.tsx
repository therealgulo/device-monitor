import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DeviceStatusBadge from "../components/devices/DeviceStatusBadge";
import StaleBadge from "../components/devices/StaleBadge";
import { useDevices } from "../hooks/useDevices";
import TableSkeleton from "../components/ui/TableSkeleton";
import RegisterDeviceModal from "../components/devices/RegisterDeviceModal";
import Toast from "../components/ui/Toast";

export default function DevicesPage() {
    const navigate = useNavigate();

    const [openRegisterModal, setOpenRegisterModal] = useState(false);

    const [toast, setToast] = useState<{
        message: string;
        type: "success" | "error";
    } | null>(null);

    const {
        devices,
        loading,
        refreshing,
        error,
        lastUpdatedAt,
        refetch,
    } = useDevices();

    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setNow(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    function formatTimeSince(date: Date | null, now: Date) {
        if (!date) return "never";

        const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (diff < 1) return "just now";
        if (diff < 60) return `${diff}s ago`;

        const minutes = Math.floor(diff / 60);
        if (minutes < 60) return `${minutes}m ago`;

        const hours = Math.floor(minutes / 60);
        return `${hours}h ago`;
    }

    const headerStyle: React.CSSProperties = {
        padding: "12px 60px",
        textAlign: "left",
        fontSize: 12,
        color: "#666",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        borderBottom: "2px solid #eee",
    };

    return (
        <div style={{ padding: 20 }}>

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <h2>Device Monitoring Dashboard</h2>

                <div
                    style={{
                        fontSize: 13,
                        color: "#666",
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                    }}
                >
                    <span>
                        Last updated:{" "}
                        <strong>
                            {formatTimeSince(lastUpdatedAt, now)}
                        </strong>
                    </span>

                    {refreshing && (
                        <span
                            style={{
                                color: "#1976d2",
                                fontWeight: 500,
                            }}
                        >
                            ● refreshing
                        </span>
                    )}
                </div>

                <button
                    onClick={() => setOpenRegisterModal(true)}
                    style={{
                        padding: "8px 12px",
                        borderRadius: 6,
                        border: "1px solid #ccc",
                        cursor: "pointer",
                    }}
                >
                    + Register Device
                </button>
            </div>

            {loading && <TableSkeleton />}

            {error && (
                <div style={{ color: "red", marginTop: 20 }}>
                    {error}
                </div>
            )}

            {!loading && !error && devices.length === 0 && (
                <p style={{ marginTop: 20, color: "#666" }}>
                    No devices found.
                </p>
            )}

            {!loading && !error && devices.length > 0 && (
                <table
                    style={{
                        width: "100%",
                        marginTop: 20,
                        borderCollapse: "collapse",
                        tableLayout: "fixed",
                    }}
                >
                    <colgroup>
                        <col style={{ width: "20%" }} />
                        <col style={{ width: "12%" }} />
                        <col style={{ width: "18%" }} />
                        <col style={{ width: "20%" }} />
                        <col style={{ width: "20%" }} />
                        <col style={{ width: "10%" }} />
                    </colgroup>

                    <thead>
                    <tr>
                        <th style={headerStyle}>Name</th>
                        <th style={headerStyle}>Type</th>
                        <th style={headerStyle}>Hostname</th>
                        <th style={headerStyle}>Status</th>
                        <th style={headerStyle}>Last Report</th>
                        <th style={headerStyle}>Stale</th>
                    </tr>
                    </thead>

                    <tbody>
                    {devices.map((d) => (
                        <tr
                            key={d.id}
                            onClick={() =>
                                navigate(`/devices/${d.id}`)
                            }
                            style={{
                                cursor: "pointer",
                                borderBottom: "1px solid #f0f0f0",
                                transition: "background 0.2s ease",
                            }}
                            onMouseEnter={(e) =>
                                (e.currentTarget.style.background =
                                    "#515151")
                            }
                            onMouseLeave={(e) =>
                                (e.currentTarget.style.background =
                                    "transparent")
                            }
                        >
                            <td style={{ padding: "12px 10px" }}>
                                {d.name}
                            </td>

                            <td style={{ padding: "12px 10px" }}>
                                {d.deviceType}
                            </td>

                            <td style={{ padding: "12px 10px" }}>
                                {d.hostname}
                            </td>

                            <td style={{ padding: "12px 10px" }}>
                                <DeviceStatusBadge
                                    status={d.currentStatus}
                                />
                            </td>

                            <td style={{ padding: "12px 10px" }}>
                                {d.lastReportAt
                                    ? new Date(
                                        d.lastReportAt
                                    ).toLocaleString()
                                    : "—"}
                            </td>

                            <td style={{ padding: "12px 10px" }}>
                                <StaleBadge stale={d.stale} />
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}

            {openRegisterModal && (
                <RegisterDeviceModal
                    onClose={() => setOpenRegisterModal(false)}
                    onSuccess={() => {
                        setOpenRegisterModal(false);

                        void refetch();

                        setToast({
                            message: "Device registered successfully",
                            type: "success",
                        });
                        setTimeout(() => {
                            setToast(null);
                        }, 5000);
                    }}
                    onError={(msg) => {
                        setToast({
                            message: msg,
                            type: "error",
                        });
                    }}
                />
            )}
        </div>
    );
}