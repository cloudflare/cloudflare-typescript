// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { BaseEmail } from 'cloudflare/resources/alerting/policies/email';
import { Policies } from 'cloudflare/resources/alerting/policies/policies';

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
  resources: [BaseEmail],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Policies],
});

const runTests = (client: PartialCloudflare<{ alerting: { policies: { email: BaseEmail } } }>) => {
  test('details: only required params', async () => {
    const responsePromise = client.alerting.policies.email.details('0da2b59ef118439d8097bdfb215203c9', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      token: 'token',
      email: 'dev@stainless.com',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('details: required and optional params', async () => {
    const response = await client.alerting.policies.email.details('0da2b59ef118439d8097bdfb215203c9', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      token: 'token',
      email: 'dev@stainless.com',
    });
  });

  test('unsubscribe: only required params', async () => {
    const responsePromise = client.alerting.policies.email.unsubscribe('0da2b59ef118439d8097bdfb215203c9', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      token: 'token',
      email: 'dev@stainless.com',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('unsubscribe: required and optional params', async () => {
    const response = await client.alerting.policies.email.unsubscribe('0da2b59ef118439d8097bdfb215203c9', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      token: 'token',
      email: 'dev@stainless.com',
    });
  });
};
describe('resource email', () => runTests(client));
describe('resource email (tree shakable, base)', () => runTests(partialClient));
describe('resource email (tree shakable, subresource)', () => runTests(parentPartialClient));
