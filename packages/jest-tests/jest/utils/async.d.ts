export declare const delay: (ms: number) => Promise<void>;
export declare const createMockData: <T>(overrides?: Partial<T>) => T;
export declare const asyncRetry: <T>(fn: () => Promise<T>, maxAttempts?: number, delayMs?: number) => Promise<T>;
