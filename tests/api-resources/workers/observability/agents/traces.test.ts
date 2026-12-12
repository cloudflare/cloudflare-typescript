// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { Agents } from 'cloudflare/resources/workers/observability/agents/agents';
import { BaseTraces } from 'cloudflare/resources/workers/observability/agents/traces';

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
  resources: [BaseTraces],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Agents],
});

const runTests = (
  client: PartialCloudflare<{ workers: { observability: { agents: { traces: BaseTraces } } } }>,
) => {
  test('list: only required params', async () => {
    const responsePromise = client.workers.observability.agents.traces.list({ account_id: 'account_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: required and optional params', async () => {
    const response = await client.workers.observability.agents.traces.list({
      account_id: 'account_id',
      agent: 'x',
      cursor: 'x',
      from: 0,
      per_page: 1,
      service: 'x',
      to: 0,
    });
  });

  test('events: only required params', async () => {
    const responsePromise = client.workers.observability.agents.traces.events('traceId', {
      account_id: 'account_id',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('events: required and optional params', async () => {
    const response = await client.workers.observability.agents.traces.events('traceId', {
      account_id: 'account_id',
      cursor: 'x',
      from: 0,
      per_page: 1,
      to: 0,
    });
  });

  test('get: only required params', async () => {
    const responsePromise = client.workers.observability.agents.traces.get('traceId', {
      account_id: 'account_id',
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
    const response = await client.workers.observability.agents.traces.get('traceId', {
      account_id: 'account_id',
      from: 0,
      to: 0,
    });
  });
};
describe('resource traces', () => runTests(client));
describe('resource traces (tree shakable, base)', () => runTests(partialClient));
describe('resource traces (tree shakable, subresource)', () => runTests(parentPartialClient));
