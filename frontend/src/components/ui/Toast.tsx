import { useEffect } from "react";

interface Props {
    message: string;
    type?: "success" | "error";
    onClose: () => void;
}

export default function Toast({ message, type = "success", onClose }: Props) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 5000); // ⬅️ 5 seconds

        return () => clearTimeout(timer);
    }, [onClose]);

    const overlayStyle: React.CSSProperties = {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        pointerEvents: "none",
    };

    const toastStyle: React.CSSProperties = {
        background: type === "success" ? "#2e7d32" : "#d32f2f",
        color: "white",
        padding: "14px 20px",
        borderRadius: 10,
        boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
        fontSize: 14,
        minWidth: 240,
        textAlign: "center",
        animation: "fadeIn 0.2s ease",
        pointerEvents: "auto",
    };

    return (
        <div style={overlayStyle}>
            <div style={toastStyle}>
                {message}
            </div>
        </div>
    );
}