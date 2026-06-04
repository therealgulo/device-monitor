import type { DeviceSummaryResponse } from "../types/device.types.ts";

export const isStale = (device: DeviceSummaryResponse) => {
    return device.stale === true;
};

export const getStatusColor = (status?: string) => {
    switch (status) {
        case "ONLINE":
            return "green";
        case "OFFLINE":
            return "red";
        case "DEGRADED":
            return "orange";
        default:
            return "gray";
    }
};