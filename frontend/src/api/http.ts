const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";

export async function http<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {}),
        },
        ...options,
    });

    if (!res.ok) {
        const message = await res.text();
        throw new Error(message || "API Error");
    }

    return res.json();
}