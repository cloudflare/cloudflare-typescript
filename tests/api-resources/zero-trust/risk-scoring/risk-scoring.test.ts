// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { ZeroTrust } from 'cloudflare/resources/zero-trust/zero-trust';
import { BaseRiskScoring } from 'cloudflare/resources/zero-trust/risk-scoring/risk-scoring';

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
  resources: [BaseRiskScoring],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [ZeroTrust],
});

const runTests = (client: PartialCloudflare<{ zeroTrust: { riskScoring: BaseRiskScoring } }>) => {
  test('get: only required params', async () => {
    const responsePromise = client.zeroTrust.riskScoring.get('f174e90a-fafe-4643-bbbc-4a0ed4fc8415', {
      account_id: '0ee7ea44703746e777422a5a11d797b9',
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
    const response = await client.zeroTrust.riskScoring.get('f174e90a-fafe-4643-bbbc-4a0ed4fc8415', {
      account_id: '0ee7ea44703746e777422a5a11d797b9',
      direction: 'asc',
      order_by: 'timestamp',
      page: 1,
      per_page: 1,
      time_zone: 'America/Chicago',
      timestamp: { between: '1790812800:1790899200' },
    });
  });

  test('reset: only required params', async () => {
    const responsePromise = client.zeroTrust.riskScoring.reset('f174e90a-fafe-4643-bbbc-4a0ed4fc8415', {
      account_id: '0ee7ea44703746e777422a5a11d797b9',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('reset: required and optional params', async () => {
    const response = await client.zeroTrust.riskScoring.reset('f174e90a-fafe-4643-bbbc-4a0ed4fc8415', {
      account_id: '0ee7ea44703746e777422a5a11d797b9',
    });
  });
};
describe('resource riskScoring', () => runTests(client));
describe('resource riskScoring (tree shakable, base)', () => runTests(partialClient));
describe('resource riskScoring (tree shakable, subresource)', () => runTests(parentPartialClient));
