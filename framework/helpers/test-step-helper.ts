import test from '@playwright/test';

export async function withStep<T>(title: string, body: () => T | Promise<T>): Promise<T> {
  return await test.step(title, async () => {
    return body();
  });
}
