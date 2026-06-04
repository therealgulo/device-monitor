export type DeviceType =
    | "CPE"
    | "ROUTER"
    | "SWITCH"
    | "ACCESS_POINT"
    | "FIREWALL"
    | "ONT"
    | "OTHER";

export type DeviceStatus = "ONLINE" | "OFFLINE" | "DEGRADED";

export interface RegisterDeviceRequest {
    name: string;
    deviceType: DeviceType;
    hostname: string;
    location: string;
}

export interface SubmitStatusReportRequest {
    status: DeviceStatus;
    message?: string;
}

export interface DeviceSummaryResponse {
    id: string;
    name: string;
    deviceType: DeviceType;
    hostname: string;
    location: string;
    registeredAt: string;
    currentStatus?: DeviceStatus;
    lastReportAt?: string;
    stale: boolean;
}

export interface StatusReportResponse {
    id: string;
    reportedAt: string;
    status: DeviceStatus;
    message?: string;
}

export interface DeviceDetailResponse {
    id: string;
    name: string;
    deviceType: DeviceType;
    hostname: string;
    location: string;
    registeredAt: string;
    currentStatus?: DeviceStatus;
    lastReportAt?: string;
    stale: boolean;
    recentReports: StatusReportResponse[];
}

