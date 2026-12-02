// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { SecurityCenter } from 'cloudflare/resources/security-center/security-center';
import { BaseState } from 'cloudflare/resources/security-center/state';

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
  resources: [BaseState],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [SecurityCenter],
});

const runTests = (client: PartialCloudflare<{ securityCenter: { state: BaseState } }>) => {
  test('update: only required params', async () => {
    const responsePromise = client.securityCenter.state.update({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      scans_enabled: true,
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
    const response = await client.securityCenter.state.update({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      scans_enabled: true,
    });
  });

  test('get: only required params', async () => {
    const responsePromise = client.securityCenter.state.get({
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
    const response = await client.securityCenter.state.get({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
    });
  });
};
describe('resource state', () => runTests(client));
describe('resource state (tree shakable, base)', () => runTests(partialClient));
describe('resource state (tree shakable, subresource)', () => runTests(parentPartialClient));
