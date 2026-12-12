// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { BaseContainers } from 'cloudflare/resources/containers/containers';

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
  resources: [BaseContainers],
});

const runTests = (client: PartialCloudflare<{ containers: BaseContainers }>) => {
  test('usage: only required params', async () => {
    const responsePromise = client.containers.usage({ account_id: 'account-123' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('usage: required and optional params', async () => {
    const response = await client.containers.usage({ account_id: 'account-123' });
  });
};
describe('resource containers', () => runTests(client));
describe('resource containers (tree shakable, base)', () => runTests(partialClient));
