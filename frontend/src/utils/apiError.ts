export interface ApiErrorShape {
    message?: string;
    error?: string;
    status?: number;
}

/**
 * Safely extracts backend error message from unknown API errors
 */
export function getApiErrorMessage(error: unknown): string {
    if (typeof error !== "object" || error === null) {
        return "Unknown error occurred";
    }

    const apiError = error as {
        response?: {
            data?: ApiErrorShape;
        };
        message?: string;
    };

    return (
        apiError.response?.data?.message ||
        apiError.message ||
        "Request failed"
    );
}