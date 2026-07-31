export interface MockResponse<T = any> {
    status: number;
    data: T;
    headers: Record<string, string>;
}
export declare const createMockResponse: <T = any>(data: T, status?: number) => MockResponse<T>;
export declare const createMockError: (message: string, status?: number) => Error;
