// Minimal types for Bun's built-in test runner (bun-types is not installed).
declare module "bun:test" {
  export function describe(name: string, fn: () => void): void;
  export function test(name: string, fn: () => void | Promise<void>): void;
  export function expect(value: unknown): {
    toBe(expected: unknown): void;
    toEqual(expected: unknown): void;
    toBeNull(): void;
    toBeUndefined(): void;
    toBeTruthy(): void;
    toBeFalsy(): void;
    toThrow(expected?: unknown): void;
    not: { toBe(expected: unknown): void; toEqual(expected: unknown): void; toBeNull(): void };
  };
}
