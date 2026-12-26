import { HealthResponseSchema } from '@modgarage/shared';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiGet } from '@/lib/api';

function mockFetch(body: unknown, status = 200) {
  const fetchMock = vi.fn(async () => Response.json(body, { status }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('apiGet', () => {
  it('returns the parsed response', async () => {
    const body = { status: 'ok', service: 'modgarage-api', uptimeSeconds: 5 };
    const fetchMock = mockFetch(body);

    await expect(apiGet('/health', HealthResponseSchema)).resolves.toEqual(body);
    expect(fetchMock).toHaveBeenCalledWith(new URL('http://localhost:4000/health'), {
      signal: undefined,
    });
  });

  it('throws on an error status', async () => {
    mockFetch({}, 503);
    await expect(apiGet('/health', HealthResponseSchema)).rejects.toThrow('503');
  });

  it('throws when the body does not match the schema', async () => {
    mockFetch({ status: 'nope' });
    await expect(apiGet('/health', HealthResponseSchema)).rejects.toThrow();
  });
});
