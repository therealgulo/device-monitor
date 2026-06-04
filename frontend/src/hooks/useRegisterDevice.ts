import { useState } from "react";
import { deviceApi } from "../api/device.api";
import type { RegisterDeviceRequest } from "../types/device.types";

export function useRegisterDevice() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const register = async (data: RegisterDeviceRequest) => {
        try {
            setLoading(true);
            setError(null);

            const result = await deviceApi.register(data);
            return result;
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to register device");
            throw e;
        } finally {
            setLoading(false);
        }
    };

    return { register, loading, error };
}