import { useCallback, useEffect, useState } from "react";
import { deviceApi } from "../api/device.api";
import type { DeviceSummaryResponse } from "../types/device.types";

export function useDevices() {
    const [devices, setDevices] = useState<DeviceSummaryResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [lastUpdatedAt, setLastUpdatedAt] = useState<Date | null>(null);

    const fetchDevices = useCallback(async (isInitial = false) => {
        try {
            setRefreshing(!isInitial);

            const data = await deviceApi.getAll();

            setDevices(data);
            setError(null);
            setLastUpdatedAt(new Date());

        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to load devices");
        } finally {
            if (isInitial) setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        void fetchDevices(true);

        const interval = setInterval(() => {
            void fetchDevices(false);
        }, 15000);

        return () => clearInterval(interval);
    }, [fetchDevices]);

    return {
        devices,
        loading,
        refreshing,
        error,
        lastUpdatedAt,
        refetch: fetchDevices,
    };
}