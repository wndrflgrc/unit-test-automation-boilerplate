import { asyncRetry, createMockData, delay } from './async';

describe('async utilities', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  describe('delay', () => {
    it('resolves after the specified duration', async () => {
      jest.useFakeTimers();

      const onResolved = jest.fn();
      const pending = delay(100).then(onResolved);

      expect(onResolved).not.toHaveBeenCalled();

      await jest.advanceTimersByTimeAsync(100);
      await pending;

      expect(onResolved).toHaveBeenCalledTimes(1);
    });
  });

  describe('createMockData', () => {
    it('returns the provided overrides as typed mock data', () => {
      type User = { id: string; email: string };

      const user = createMockData<User>({ id: '1', email: 'test@example.com' });

      expect(user).toEqual({ id: '1', email: 'test@example.com' });
    });

    it('returns an empty object when no overrides are provided', () => {
      const mock = createMockData<{ optional?: boolean }>();

      expect(mock).toEqual({});
    });
  });

  describe('asyncRetry', () => {
    it('retries until the function succeeds', async () => {
      let attempts = 0;

      const result = await asyncRetry(
        async () => {
          attempts += 1;
          if (attempts < 3) {
            throw new Error('temporary');
          }
          return 'ok';
        },
        3,
        1,
      );

      expect(result).toBe('ok');
      expect(attempts).toBe(3);
    });

    it('throws the last error after max attempts', async () => {
      const failing = jest.fn(async () => {
        throw new Error('always fails');
      });

      await expect(asyncRetry(failing, 3, 1)).rejects.toThrow('always fails');
      expect(failing).toHaveBeenCalledTimes(3);
    });
  });
});
