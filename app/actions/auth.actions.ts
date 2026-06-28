import { clientApiRequest } from "@/lib/api/api.client";

export async function loginAction(formData: FormData) {

    const form = {
        email: formData.get("email") || "",
        password: formData.get("password") || "",
    }

    const res = await clientApiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(form)
    });

    if (!res.isSuccess) {
        return null;
    }

    return res;
}

export async function registerAction(formData: FormData) {

    const form = {
        email: formData.get("email") || "",
        password: formData.get("password") || "",
    }

    const res = await clientApiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(form)
    });

    return res;
}