export async function clientApiRequest(
    endpoint: string,
    options: RequestInit = {}
) {
    const API_ENDPOINT = `api${endpoint}`;

    const res = await fetch(
        API_ENDPOINT,
        {
            ...options,
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                "X-Client-Type": "web",
                ...(options.headers || {}),
            }
        }
    );

    if (!res.ok) {
        return {
            isSuccess: false,
            status: res.status,
            message: res.statusText || ""
        };
    }

    return await res.json();
}