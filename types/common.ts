export interface ResponseData<T extends Record<string, unknown>> {
    isSuccess?: boolean,
    message?: string,
    data: T | null
}