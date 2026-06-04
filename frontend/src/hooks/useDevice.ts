import { useEffect, useState, useCallback } from "react";
import { deviceApi } from "../api/device.api";
import type { DeviceDetailResponse } from "../types/device.types";

export function useDevice(id: string | undefined) {
    const [device, setDevice] = useState<DeviceDetailResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchDevice = useCallback(async () => {
        if (!id) return;

        try {
            const data = await deviceApi.getById(id);
            setDevice(data);
            setError(null);
        } catch (e) {
            setError(
                e instanceof Error
                    ? e.message
                    : "Failed to load device"
            );
        }
    }, [id]);

    useEffect(() => {
        if (!id) return;

        let isMounted = true;

        const load = async () => {
            setLoading(true);
            await fetchDevice();
            if (isMounted) setLoading(false);
        };

        void load();

        const interval = setInterval(() => {
            void fetchDevice();
        }, 15000);

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, [fetchDevice, id]);

    return { device, loading, error, refetch: fetchDevice };
}