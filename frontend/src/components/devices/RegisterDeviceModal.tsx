import { useState } from "react";
import { useRegisterDevice } from "../../hooks/useRegisterDevice";
import type { DeviceType } from "../../types/device.types";

interface Props {
    onClose: () => void;
    onSuccess: () => void;
    onError: (msg: string) => void;
}

export default function RegisterDeviceModal({
                                                onClose,
                                                onSuccess,
                                                onError,
                                            }: Props) {
    const { register, loading } = useRegisterDevice();

    const [form, setForm] = useState({
        name: "",
        deviceType: "ROUTER" as DeviceType,
        hostname: "",
        location: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    function validateForm() {
        const newErrors: Record<string, string> = {};

        if (!form.name.trim()) newErrors.name = "Device name is required";
        if (!form.hostname.trim()) newErrors.hostname = "Hostname is required";
        if (!form.location.trim()) newErrors.location = "Location is required";
        if (!form.deviceType) newErrors.deviceType = "Device type is required";

        return newErrors;
    }

    const handleSubmit = async () => {
        const validationErrors = validateForm();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            setErrors({});

            await register(form);

            onSuccess();
            onClose();
        } catch (err: unknown) {
            const msg =
                err instanceof Error
                    ? err.message
                    : "Failed to register device";

            setErrors({ general: msg });
            onError(msg);
        }
    };

    return (
        <div style={overlayStyle}>
            <div style={modalStyle}>
                <h3 style={{ marginBottom: 15 }}>Register Device</h3>

                {errors.general && (
                    <div style={{ color: "red", marginBottom: 10 }}>
                        {errors.general}
                    </div>
                )}

                <input
                    placeholder="Device Name"
                    value={form.name}
                    onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                    }
                    style={{
                        width: "100%",
                        padding: 8,
                        marginBottom: 5,
                        border: errors.name
                            ? "1px solid red"
                            : "1px solid #ccc",
                    }}
                />
                {errors.name && (
                    <div style={{ color: "red", fontSize: 12 }}>
                        {errors.name}
                    </div>
                )}

                <input
                    placeholder="Hostname / IP"
                    value={form.hostname}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            hostname: e.target.value,
                        })
                    }
                    style={{
                        width: "100%",
                        padding: 8,
                        marginTop: 10,
                        marginBottom: 5,
                        border: errors.hostname
                            ? "1px solid red"
                            : "1px solid #ccc",
                    }}
                />
                {errors.hostname && (
                    <div style={{ color: "red", fontSize: 12 }}>
                        {errors.hostname}
                    </div>
                )}

                <input
                    placeholder="Location"
                    value={form.location}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            location: e.target.value,
                        })
                    }
                    style={{
                        width: "100%",
                        padding: 8,
                        marginTop: 10,
                        marginBottom: 5,
                        border: errors.location
                            ? "1px solid red"
                            : "1px solid #ccc",
                    }}
                />
                {errors.location && (
                    <div style={{ color: "red", fontSize: 12 }}>
                        {errors.location}
                    </div>
                )}

                <select
                    value={form.deviceType}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            deviceType: e.target.value as DeviceType,
                        })
                    }
                    style={{
                        width: "100%",
                        padding: 8,
                        marginTop: 10,
                        marginBottom: 5,
                        border: errors.deviceType
                            ? "1px solid red"
                            : "1px solid #ccc",
                    }}
                >
                    <option value="ROUTER">ROUTER</option>
                    <option value="SWITCH">SWITCH</option>
                    <option value="FIREWALL">FIREWALL</option>
                    <option value="CPE">CPE</option>
                    <option value="ACCESS_POINT">ACCESS_POINT</option>
                    <option value="ONT">ONT</option>
                    <option value="OTHER">OTHER</option>
                </select>

                {errors.deviceType && (
                    <div style={{ color: "red", fontSize: 12 }}>
                        {errors.deviceType}
                    </div>
                )}

                <div
                    style={{
                        display: "flex",
                        justifyContent: "flex-end",
                        marginTop: 15,
                    }}
                >
                    <button
                        onClick={onClose}
                        style={{
                            marginRight: 10,
                            padding: "8px 12px",
                            border: "1px solid #ccc",
                            background: "#cc183c",
                            cursor: "pointer",
                        }}
                    >
                        Cancel
                    </button>

                    <button
                        disabled={loading}
                        onClick={handleSubmit}
                        style={{
                            padding: "8px 12px",
                            background: loading
                                ? "#ccc"
                                : "#1976d2",
                            color: "white",
                            border: "none",
                            cursor: loading
                                ? "not-allowed"
                                : "pointer",
                        }}
                    >
                        {loading ? "Registering..." : "Register"}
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
    width: 400,
};