import { useState } from "react";
import { useSubmitReport } from "../../hooks/useSubmitReport";
import type { DeviceStatus } from "../../types/device.types";

interface Props {
    deviceId: string;
    onClose: () => void;
    onSuccess: () => void;
    onError: (msg: string) => void;
}

export default function SubmitReportModal({
                                              deviceId,
                                              onClose,
                                              onSuccess,
                                              onError,
                                          }: Props) {
    const { submit, loading } = useSubmitReport();

    const [form, setForm] = useState<{
        status: DeviceStatus;
        message: string;
    }>({
        status: "ONLINE",
        message: "",
    });

    const handleSubmit = async () => {
        const result = await submit(deviceId, form);

        if (result.success) {
            onSuccess();
            onClose();
        } else {
            onError(result.message || "Failed to submit report");
        }
    };

    return (
        <div style={overlayStyle}>
            <div style={modalStyle}>
                <h3>Submit Status Report</h3>

                {/* STATUS */}
                <select
                    value={form.status}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            status: e.target.value as DeviceStatus,
                        })
                    }
                    style={{ width: "100%", padding: 8, marginBottom: 10 }}
                >
                    <option value="ONLINE">ONLINE</option>
                    <option value="OFFLINE">OFFLINE</option>
                    <option value="DEGRADED">DEGRADED</option>
                </select>

                {/* MESSAGE */}
                <textarea
                    placeholder="Message (optional)"
                    value={form.message}
                    onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                    }
                    style={{
                        width: "100%",
                        padding: 8,
                        height: 80,
                        marginBottom: 15,
                    }}
                />

                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button onClick={onClose} style={cancelBtn}>
                        Cancel
                    </button>

                    <button
                        disabled={loading}
                        onClick={handleSubmit}
                        style={submitBtn(loading)}
                    >
                        {loading ? "Submitting..." : "Submit"}
                    </button>
                </div>
            </div>
        </div>
    );
}

const overlayStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
};

const modalStyle: React.CSSProperties = {
    background: "white",
    padding: 20,
    borderRadius: 8,
    width: 420,
};

const cancelBtn: React.CSSProperties = {
    marginRight: 10,
    padding: "8px 12px",
    border: "1px solid #ccc",
    background: "#cc183c",
    cursor: "pointer",
};

const submitBtn = (loading: boolean): React.CSSProperties => ({
    padding: "8px 12px",
    background: loading ? "#ccc" : "#1976d2",
    color: "white",
    border: "none",
    cursor: loading ? "not-allowed" : "pointer",
});