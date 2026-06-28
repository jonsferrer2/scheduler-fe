import { cookies } from "next/headers";

const API_URL = process.env.API_URL;

export async function apiRequest(
    endpoint: string,
    options: RequestInit = {}
) {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value || "";
    const url = `${API_URL}${endpoint}`;

    const res = await fetch(
        url,
        {
            ...options,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
                ...(options.headers || {}),
            }
        }
    );

    if (!res.ok) {
        throw {
            isSuccess: false,
            status: res.status,
            message: res.statusText || ""
        };
    }

    return await res.json();
}