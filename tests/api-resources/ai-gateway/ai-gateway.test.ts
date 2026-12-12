// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { BaseAIGateway } from 'cloudflare/resources/ai-gateway/ai-gateway';

import Cloudflare from 'cloudflare';
import { createClient, type PartialCloudflare } from 'cloudflare/tree-shakable';

const client = new Cloudflare({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

const partialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [BaseAIGateway],
});

const runTests = (client: PartialCloudflare<{ aiGateway: BaseAIGateway }>) => {
  test('create: only required params', async () => {
    const responsePromise = client.aiGateway.create({
      account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
      id: 'my-gateway',
      cache_invalidate_on_update: true,
      cache_ttl: 0,
      collect_logs: true,
      rate_limiting_interval: 0,
      rate_limiting_limit: 0,
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.aiGateway.create({
      account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
      id: 'my-gateway',
      cache_invalidate_on_update: true,
      cache_ttl: 0,
      collect_logs: true,
      rate_limiting_interval: 0,
      rate_limiting_limit: 0,
      authentication: true,
      byok_only: true,
      dlp: {
        action: 'BLOCK',
        enabled: true,
        profiles: ['string'],
      },
      guardrails: {
        prompt: {
          P1: 'FLAG',
          S1: 'FLAG',
          S10: 'FLAG',
          S11: 'FLAG',
          S12: 'FLAG',
          S13: 'FLAG',
          S14: 'FLAG',
          S2: 'FLAG',
          S3: 'FLAG',
          S4: 'FLAG',
          S5: 'FLAG',
          S6: 'FLAG',
          S7: 'FLAG',
          S8: 'FLAG',
          S9: 'FLAG',
        },
        response: {
          P1: 'FLAG',
          S1: 'FLAG',
          S10: 'FLAG',
          S11: 'FLAG',
          S12: 'FLAG',
          S13: 'FLAG',
          S14: 'FLAG',
          S2: 'FLAG',
          S3: 'FLAG',
          S4: 'FLAG',
          S5: 'FLAG',
          S6: 'FLAG',
          S7: 'FLAG',
          S8: 'FLAG',
          S9: 'FLAG',
        },
      },
      log_classification: true,
      log_management: 10000,
      log_management_strategy: 'STOP_INSERTING',
      logpush: true,
      logpush_public_key: 'xxxxxxxxxxxxxxxx',
      multiprovider_enabled: true,
      otel: [
        {
          headers: { foo: 'string' },
          url: 'https://example.com',
          authorization: 'authorization',
          content_type: 'json',
        },
      ],
      rate_limiting_technique: 'fixed',
      retry_backoff: 'constant',
      retry_delay: 0,
      retry_max_attempts: 1,
      spend_limits: {
        enabled: true,
        rules: [
          {
            limit: 1,
            limitType: 'cost',
            window: 1,
            id: 'x',
            enabled: true,
            metadata: { foo: { mode: 'partition' } },
            model: { mode: 'filter', values: ['string'] },
            provider: { mode: 'filter', values: ['string'] },
            technique: 'fixed',
          },
        ],
      },
      store_id: 'store_id',
      stripe: { authorization: 'authorization', usage_events: [{ payload: 'payload' }] },
      workers_ai_billing_mode: 'postpaid',
      zdr: true,
    });
  });

  test('update: only required params', async () => {
    const responsePromise = client.aiGateway.update('my-gateway', {
      account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
      cache_invalidate_on_update: true,
      cache_ttl: 0,
      collect_logs: true,
      rate_limiting_interval: 0,
      rate_limiting_limit: 0,
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('update: required and optional params', async () => {
    const response = await client.aiGateway.update('my-gateway', {
      account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
      cache_invalidate_on_update: true,
      cache_ttl: 0,
      collect_logs: true,
      rate_limiting_interval: 0,
      rate_limiting_limit: 0,
      authentication: true,
      byok_only: true,
      dlp: {
        action: 'BLOCK',
        enabled: true,
        profiles: ['string'],
      },
      guardrails: {
        prompt: {
          P1: 'FLAG',
          S1: 'FLAG',
          S10: 'FLAG',
          S11: 'FLAG',
          S12: 'FLAG',
          S13: 'FLAG',
          S14: 'FLAG',
          S2: 'FLAG',
          S3: 'FLAG',
          S4: 'FLAG',
          S5: 'FLAG',
          S6: 'FLAG',
          S7: 'FLAG',
          S8: 'FLAG',
          S9: 'FLAG',
        },
        response: {
          P1: 'FLAG',
          S1: 'FLAG',
          S10: 'FLAG',
          S11: 'FLAG',
          S12: 'FLAG',
          S13: 'FLAG',
          S14: 'FLAG',
          S2: 'FLAG',
          S3: 'FLAG',
          S4: 'FLAG',
          S5: 'FLAG',
          S6: 'FLAG',
          S7: 'FLAG',
          S8: 'FLAG',
          S9: 'FLAG',
        },
      },
      log_classification: true,
      log_management: 10000,
      log_management_strategy: 'STOP_INSERTING',
      logpush: true,
      logpush_public_key: 'xxxxxxxxxxxxxxxx',
      multiprovider_enabled: true,
      otel: [
        {
          headers: { foo: 'string' },
          url: 'https://example.com',
          authorization: 'authorization',
          content_type: 'json',
        },
      ],
      rate_limiting_technique: 'fixed',
      retry_backoff: 'constant',
      retry_delay: 0,
      retry_max_attempts: 1,
      spend_limits: {
        enabled: true,
        rules: [
          {
            limit: 1,
            limitType: 'cost',
            window: 1,
            id: 'x',
            enabled: true,
            metadata: { foo: { mode: 'partition' } },
            model: { mode: 'filter', values: ['string'] },
            provider: { mode: 'filter', values: ['string'] },
            technique: 'fixed',
          },
        ],
      },
      store_id: 'store_id',
      stripe: { authorization: 'authorization', usage_events: [{ payload: 'payload' }] },
      workers_ai_billing_mode: 'postpaid',
      zdr: true,
    });
  });

  test('list: only required params', async () => {
    const responsePromise = client.aiGateway.list({ account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: required and optional params', async () => {
    const response = await client.aiGateway.list({
      account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
      page: 1,
      per_page: 1,
      search: 'search',
    });
  });

  test('delete: only required params', async () => {
    const responsePromise = client.aiGateway.delete('my-gateway', {
      account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('delete: required and optional params', async () => {
    const response = await client.aiGateway.delete('my-gateway', {
      account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
    });
  });

  test('get: only required params', async () => {
    const responsePromise = client.aiGateway.get('my-gateway', {
      account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('get: required and optional params', async () => {
    const response = await client.aiGateway.get('my-gateway', {
      account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
    });
  });
};
describe('resource aiGateway', () => runTests(client));
describe('resource aiGateway (tree shakable, base)', () => runTests(partialClient));
