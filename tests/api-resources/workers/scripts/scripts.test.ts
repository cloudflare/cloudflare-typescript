// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { Workers } from 'cloudflare/resources/workers/workers';
import { BaseScripts } from 'cloudflare/resources/workers/scripts/scripts';

import Cloudflare, { toFile } from 'cloudflare';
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
  resources: [BaseScripts],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Workers],
});

const runTests = (client: PartialCloudflare<{ workers: { scripts: BaseScripts } }>) => {
  // TODO: investigate broken test
  test.skip('update: only required params', async () => {
    const responsePromise = client.workers.scripts.update('this-is_my_script-01', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      metadata: {},
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // TODO: investigate broken test
  test.skip('update: required and optional params', async () => {
    const response = await client.workers.scripts.update('this-is_my_script-01', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      metadata: {
        annotations: { 'workers/message': 'Fixed bug.', 'workers/tag': 'v1.0.1' },
        assets: {
          config: {
            _headers: '/dashboard/*\nX-Frame-Options: DENY\n\n/static/*\nAccess-Control-Allow-Origin: *',
            _redirects: '/foo /bar 301\n/news/* /blog/:splat',
            base_path: '/docs/',
            html_handling: 'auto-trailing-slash',
            not_found_handling: '404-page',
            run_worker_first: true,
            serve_directly: true,
          },
          jwt: 'jwt',
        },
        bindings: [
          {
            name: 'MY_ENV_VAR',
            text: 'my_data',
            type: 'plain_text',
          },
        ],
        body_part: 'worker.js',
        cache_options: { enabled: true, cross_version_cache: true },
        code_update_strategy: { mode: 'immediate' },
        compatibility_date: '2021-01-01T00:00:00Z',
        compatibility_flags: ['nodejs_compat'],
        exports: {
          Admin: {
            type: 'worker',
            cache: { enabled: true },
            state: 'created',
          },
          Counter: {
            storage: 'sqlite',
            type: 'durable-object',
            container: 'my-container',
            state: 'created',
          },
          OldCounter: {
            renamed_to: 'Counter',
            state: 'renamed',
            type: 'durable-object',
          },
          default: {
            type: 'worker',
            cache: { enabled: false },
            state: 'created',
          },
        },
        keep_assets: false,
        keep_bindings: ['string'],
        limits: { cpu_ms: 50, subrequests: 1000 },
        logpush: false,
        main_module: 'worker.js',
        migrations: {
          deleted_classes: ['string'],
          new_classes: ['string'],
          new_sqlite_classes: ['string'],
          new_tag: 'v2',
          old_tag: 'v1',
          renamed_classes: [{ from: 'from', to: 'to' }],
          transferred_classes: [
            {
              from: 'from',
              from_script: 'from_script',
              to: 'to',
            },
          ],
        },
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
        package_dependencies: [
          {
            installedVersion: '4.17.22',
            name: 'lodash',
            packageJsonVersion: '^4.17.21',
          },
        ],
        placement: { mode: 'smart' },
        tags: ['string'],
        tail_consumers: [
          {
            service: 'my-log-consumer',
            environment: 'production',
            namespace: 'my-namespace',
          },
        ],
        usage_model: 'standard',
      },
      bindings_inherit: 'strict',
      files: [await toFile(Buffer.from('Example data'), 'README.md')],
    });
  });

  test('list: only required params', async () => {
    const responsePromise = client.workers.scripts.list({ account_id: '023e105f4ecef8ad9ca31a8372d0c353' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: required and optional params', async () => {
    const response = await client.workers.scripts.list({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      tags: 'production:yes,staging:no',
    });
  });

  test('delete: only required params', async () => {
    const responsePromise = client.workers.scripts.delete('this-is_my_script-01', {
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

  test('delete: required and optional params', async () => {
    const response = await client.workers.scripts.delete('this-is_my_script-01', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      force: true,
    });
  });

  test('get: only required params', async () => {
    const responsePromise = client.workers.scripts.get('this-is_my_script-01', {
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
    const response = await client.workers.scripts.get('this-is_my_script-01', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
    });
  });

  test('search: only required params', async () => {
    const responsePromise = client.workers.scripts.search({ account_id: '023e105f4ecef8ad9ca31a8372d0c353' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('search: required and optional params', async () => {
    const response = await client.workers.scripts.search({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      id: 'bdf3567828824b74aadd550004cf4913',
      name: 'my-worker',
      order_by: 'created_on',
      page: 1,
      per_page: 1,
    });
  });
};
describe('resource scripts', () => runTests(client));
describe('resource scripts (tree shakable, base)', () => runTests(partialClient));
describe('resource scripts (tree shakable, subresource)', () => runTests(parentPartialClient));
