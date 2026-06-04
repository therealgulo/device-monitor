import { http } from "./http";
import type {
    DeviceSummaryResponse,
    DeviceDetailResponse,
    RegisterDeviceRequest,
    SubmitStatusReportRequest,
} from "../types/device.types";

export const deviceApi = {
    getAll: () =>
        http<DeviceSummaryResponse[]>("/devices"),

    getById: (id: string) =>
        http<DeviceDetailResponse>(`/devices/${id}`),

    register: (data: RegisterDeviceRequest) =>
        http<DeviceSummaryResponse>("/devices", {
            method: "POST",
            body: JSON.stringify(data),
        }),

    submitReport: (id: string, data: SubmitStatusReportRequest) =>
        http<void>(`/devices/${id}/reports`, {
            method: "POST",
            body: JSON.stringify(data),
        }),
};