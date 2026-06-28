import { create } from "zustand";
import { loginAction, registerAction } from "./actions/auth.actions";

type State = {
    tab: "login" | "register",
    loginForm: {
        email: string,
        password: string,
    },
    registerForm: {
        email: string,
        password: string,
    },

    errorMessage: string,
    loadingLogin: boolean,
    loadingRegister: boolean,
}

type onChangeForm<T> = (fields: Partial<T>) => void;

type Action = {
    setTab: (tabVal: State["tab"]) => void,
    onChangeLoginForm: onChangeForm<State["loginForm"]>,
    onChangeRegisterForm: onChangeForm<State["registerForm"]>,
    onHandleLogin: () => Promise<boolean>,
    onHandleRegister: () => Promise<boolean>,
}

export const useRootPageStore = create<State & Action>()((set, get) => ({
    tab: "login",
    loginForm: {
        email: "",
        password: "",
    },
    registerForm: {
        email: "",
        password: "",
    },
    errorMessage: "",
    loadingLogin: false,
    loadingRegister: false,

    setTab: (tabVal) => set({
        errorMessage: "",
        tab: tabVal
    }),
    onChangeLoginForm: (fields) => set({
        loginForm: {
            ...get().loginForm,
            ...fields
        }
    }),
    onChangeRegisterForm: (fields) => set({
        registerForm: {
            ...get().registerForm,
            ...fields
        }
    }),
    onHandleLogin: async () => {
        set({ loadingLogin: true });
        try {
            const loginForm = get().loginForm;

            const formData = new FormData();
            formData.append("email", loginForm.email);
            formData.append("password", loginForm.password);

            const res = await loginAction(formData);
            if (!res) {
                set({ errorMessage: "Invalid email or password !" });
                return false;
            }

            return true;

        } catch (error) {
            console.log(error);
            set({ errorMessage: "Login failed !" });
            return false;
        } finally {
            set({ loadingLogin: false });
        }
    },
    onHandleRegister: async () => {
        set({ loadingRegister: true });
        try {
            const registerForm = get().registerForm;

            const formData = new FormData();
            formData.append("email", registerForm.email);
            formData.append("password", registerForm.password);

            const res = await registerAction(formData);
            if (!res.isSuccess) {
                if (res.status === 409) {
                    set({ errorMessage: "Email already used !" });
                } else {
                    set({ errorMessage: "Registration failed !" });
                }
                return false;
            }

            set({
                registerForm: {
                    email: "",
                    password: "",
                }
            })
            return true;

        } catch (error) {
            console.log(error);
            set({ errorMessage: "Registration failed !" });
            return false;
        } finally {
            set({ loadingRegister: false });
        }
    },
}));