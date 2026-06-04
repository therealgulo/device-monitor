import { useState } from "react";
import { deviceApi } from "../api/device.api";
import type { SubmitStatusReportRequest } from "../types/device.types";

export function useSubmitReport() {
    const [loading, setLoading] = useState(false);

    const submit = async (deviceId: string, data: SubmitStatusReportRequest) => {
        try {
            setLoading(true);

            await deviceApi.submitReport(deviceId, data);

            return { success: true };
        } catch (e) {
            const message =
                e instanceof Error ? e.message : "Failed to submit report";

            return { success: false, message };
        } finally {
            setLoading(false);
        }
    };

    return { submit, loading };
}