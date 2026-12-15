import { describe, expect, it } from '@jest/globals';

import { METHODS } from '../sources';

describe('METHODS', () => {
  it('cites at least one secure link for every topic', () => {
    for (const method of METHODS) {
      expect(method.sources.length).toBeGreaterThan(0);
      for (const source of method.sources) {
        expect(new URL(source.url).protocol).toBe('https:');
      }
    }
  });

  it('gives every topic a unique name', () => {
    const topics = METHODS.map((method) => method.topic);
    expect(new Set(topics).size).toBe(topics.length);
  });
});
