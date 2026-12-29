import { hello } from '@core';
import { describe, expect, test } from 'vitest';

describe('hello tests', () => {
  test('should return "Hello, World!"', () => {
    expect(hello('World')).toBe('Hello, World!');
  });
});
