export interface MockResponse<T = any> {
  status: number;
  data: T;
  headers: Record<string, string>;
}

export const createMockResponse = <T = any>(
  data: T,
  status: number = 200,
): MockResponse<T> => ({
  status,
  data,
  headers: { 'content-type': 'application/json' },
});

export const createMockError = (
  message: string,
  status: number = 500,
): Error => {
  const error = new Error(message);
  (error as any).status = status;
  return error;
};
