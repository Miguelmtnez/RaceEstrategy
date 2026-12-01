import { describe, it, expect, vi, afterEach } from 'vitest';
import { api } from './api';

describe('api()', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('devuelve los datos JSON cuando la respuesta es ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({ ok: true, count: 3 }),
      }),
    );

    const res = await api<{ ok: boolean; count: number }>('/test');
    expect(res).toEqual({ ok: true, count: 3 });
  });

  it('lanza el mensaje de error del servidor cuando viene en JSON', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 400,
        json: async () => ({ error: 'Datos inválidos' }),
      }),
    );

    await expect(api('/test')).rejects.toThrow('Datos inválidos');
  });

  it('muestra mensaje específico en 504 sin JSON', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 504,
        json: async () => {
          throw new Error('invalid json');
        },
      }),
    );

    await expect(api('/test')).rejects.toThrow('504 Gateway Timeout');
  });
});
