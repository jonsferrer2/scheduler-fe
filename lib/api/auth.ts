import { apiRequest } from "./apiRequest"

interface RegisterForm {
    email: string,
    password: string
}

interface RegisterResponse {
    isSuccess: boolean,
    message: string
}

export async function register(params: RegisterForm): Promise<RegisterResponse> {
    try {
        const res = await apiRequest(
            "/register",
            {
                method: "POST",
                body: JSON.stringify(params)
            }
        );

        return res;
    } catch (error) {
        console.log(error);
        return {
            isSuccess: false,
            message: "Create account failed."
        }
    }
}

export async function isValidUser(): Promise<RegisterResponse> {
    try {
        const res = await apiRequest(
            "/auth/me",
            {
                method: "GET"
            }
        );

        return res;
    } catch (error) {
        console.log(error);
        return {
            isSuccess: false,
            message: "Unauthorized"
        }
    }
}

