"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const async_1 = require("./async");
describe('async utilities', () => {
    afterEach(() => {
        jest.useRealTimers();
    });
    describe('delay', () => {
        it('resolves after the specified duration', async () => {
            jest.useFakeTimers();
            const onResolved = jest.fn();
            const pending = (0, async_1.delay)(100).then(onResolved);
            expect(onResolved).not.toHaveBeenCalled();
            await jest.advanceTimersByTimeAsync(100);
            await pending;
            expect(onResolved).toHaveBeenCalledTimes(1);
        });
    });
    describe('createMockData', () => {
        it('returns the provided overrides as typed mock data', () => {
            const user = (0, async_1.createMockData)({ id: '1', email: 'test@example.com' });
            expect(user).toEqual({ id: '1', email: 'test@example.com' });
        });
        it('returns an empty object when no overrides are provided', () => {
            const mock = (0, async_1.createMockData)();
            expect(mock).toEqual({});
        });
    });
    describe('asyncRetry', () => {
        it('retries until the function succeeds', async () => {
            let attempts = 0;
            const result = await (0, async_1.asyncRetry)(async () => {
                attempts += 1;
                if (attempts < 3) {
                    throw new Error('temporary');
                }
                return 'ok';
            }, 3, 1);
            expect(result).toBe('ok');
            expect(attempts).toBe(3);
        });
        it('throws the last error after max attempts', async () => {
            const failing = jest.fn(async () => {
                throw new Error('always fails');
            });
            await expect((0, async_1.asyncRetry)(failing, 3, 1)).rejects.toThrow('always fails');
            expect(failing).toHaveBeenCalledTimes(3);
        });
    });
});
