// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { Observability } from 'cloudflare/resources/workers/observability/observability';
import { BaseIssues } from 'cloudflare/resources/workers/observability/issues/issues';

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
  resources: [BaseIssues],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Observability],
});

const runTests = (client: PartialCloudflare<{ workers: { observability: { issues: BaseIssues } } }>) => {
  test('update: only required params', async () => {
    const responsePromise = client.workers.observability.issues.update('x', { account_id: 'account_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('update: required and optional params', async () => {
    const response = await client.workers.observability.issues.update('x', {
      account_id: 'account_id',
      status: 'active',
      title: 'x',
    });
  });

  test('list: only required params', async () => {
    const responsePromise = client.workers.observability.issues.list({ account_id: 'account_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: required and optional params', async () => {
    const response = await client.workers.observability.issues.list({
      account_id: 'account_id',
      order: 'asc',
      orderBy: 'id',
      page: 1,
      perPage: 1,
      search: 'search',
      service: 'service',
      status: 'active',
      type: 'x',
    });
  });

  test('add: only required params', async () => {
    const responsePromise = client.workers.observability.issues.add('x', {
      account_id: 'account_id',
      issueIds: ['x'],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('add: required and optional params', async () => {
    const response = await client.workers.observability.issues.add('x', {
      account_id: 'account_id',
      issueIds: ['x'],
    });
  });

  test('get: only required params', async () => {
    const responsePromise = client.workers.observability.issues.get('x', { account_id: 'account_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('get: required and optional params', async () => {
    const response = await client.workers.observability.issues.get('x', { account_id: 'account_id' });
  });

  test('group: only required params', async () => {
    const responsePromise = client.workers.observability.issues.group({
      account_id: 'account_id',
      issueIds: ['x', 'x'],
      title: 'x',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('group: required and optional params', async () => {
    const response = await client.workers.observability.issues.group({
      account_id: 'account_id',
      issueIds: ['x', 'x'],
      title: 'x',
    });
  });

  test('notify: only required params', async () => {
    const responsePromise = client.workers.observability.issues.notify('x', { account_id: 'account_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('notify: required and optional params', async () => {
    const response = await client.workers.observability.issues.notify('x', {
      account_id: 'account_id',
      policyId: 'x',
    });
  });

  test('occurrences: only required params', async () => {
    const responsePromise = client.workers.observability.issues.occurrences('x', {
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

  test('occurrences: required and optional params', async () => {
    const response = await client.workers.observability.issues.occurrences('x', {
      account_id: 'account_id',
      cursor: 'x',
      per_page: 1,
    });
  });

  test('remove: only required params', async () => {
    const responsePromise = client.workers.observability.issues.remove('x', {
      account_id: 'account_id',
      groupId: 'x',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('remove: required and optional params', async () => {
    const response = await client.workers.observability.issues.remove('x', {
      account_id: 'account_id',
      groupId: 'x',
    });
  });

  test('summary: only required params', async () => {
    const responsePromise = client.workers.observability.issues.summary({ account_id: 'account_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('summary: required and optional params', async () => {
    const response = await client.workers.observability.issues.summary({
      account_id: 'account_id',
      service: 'service',
    });
  });

  test('ungroup: only required params', async () => {
    const responsePromise = client.workers.observability.issues.ungroup('x', { account_id: 'account_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('ungroup: required and optional params', async () => {
    const response = await client.workers.observability.issues.ungroup('x', { account_id: 'account_id' });
  });
};
describe('resource issues', () => runTests(client));
describe('resource issues (tree shakable, base)', () => runTests(partialClient));
describe('resource issues (tree shakable, subresource)', () => runTests(parentPartialClient));
