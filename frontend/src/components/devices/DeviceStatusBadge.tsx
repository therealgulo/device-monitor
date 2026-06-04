import type { DeviceStatus } from "../../types/device.types";

interface Props {
    status?: DeviceStatus;
}

export default function DeviceStatusBadge({ status }: Props) {
    if (!status) {
        return <span style={{ color: "gray" }}>NO DATA</span>;
    }

    const color =
        status === "ONLINE"
            ? "green"
            : status === "OFFLINE"
                ? "red"
                : "orange";

    return (
        <span
            style={{
                color,
                fontWeight: "bold",
            }}
        >
            {status}
        </span>
    );
}