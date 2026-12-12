// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { Scripts } from 'cloudflare/resources/workers/scripts/scripts';
import { BaseSettings } from 'cloudflare/resources/workers/scripts/settings';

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
  resources: [BaseSettings],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Scripts],
});

const runTests = (client: PartialCloudflare<{ workers: { scripts: { settings: BaseSettings } } }>) => {
  test('edit: only required params', async () => {
    const responsePromise = client.workers.scripts.settings.edit('this-is_my_script-01', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('edit: required and optional params', async () => {
    const response = await client.workers.scripts.settings.edit('this-is_my_script-01', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      logpush: false,
      observability: {
        enabled: true,
        agents: {
          enabled: true,
          head_sampling_rate: 0.1,
          persist: true,
        },
        head_sampling_rate: 0.1,
        issues: { enabled: true },
        logs: {
          enabled: true,
          invocation_logs: true,
          destinations: ['cloudflare'],
          head_sampling_rate: 0.1,
          persist: true,
        },
        redact_query_string: false,
        traces: {
          destinations: ['cloudflare'],
          enabled: true,
          head_sampling_rate: 0.1,
          persist: true,
          propagation_policy: 'authenticated',
        },
      },
      tags: ['my-team', 'my-public-api'],
      tail_consumers: [
        {
          service: 'my-log-consumer',
          environment: 'production',
          namespace: 'my-namespace',
        },
      ],
    });
  });

  test('get: only required params', async () => {
    const responsePromise = client.workers.scripts.settings.get('this-is_my_script-01', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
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
    const response = await client.workers.scripts.settings.get('this-is_my_script-01', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
    });
  });
};
describe('resource settings', () => runTests(client));
describe('resource settings (tree shakable, base)', () => runTests(partialClient));
describe('resource settings (tree shakable, subresource)', () => runTests(parentPartialClient));
