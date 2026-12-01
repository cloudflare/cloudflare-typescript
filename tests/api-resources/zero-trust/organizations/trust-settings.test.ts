// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { Organizations } from 'cloudflare/resources/zero-trust/organizations/organizations';
import { BaseTrustSettings } from 'cloudflare/resources/zero-trust/organizations/trust-settings';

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
  resources: [BaseTrustSettings],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Organizations],
});

const runTests = (
  client: PartialCloudflare<{ zeroTrust: { organizations: { trustSettings: BaseTrustSettings } } }>,
) => {
  test('update: only required params', async () => {
    const responsePromise = client.zeroTrust.organizations.trustSettings.update({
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

  test('update: required and optional params', async () => {
    const response = await client.zeroTrust.organizations.trustSettings.update({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      grant_trust_to_all_accounts_in_org: false,
      trusting_accounts: ['023e105f4ecef8ad9ca31a8372d0c353'],
    });
  });

  test('delete: only required params', async () => {
    const responsePromise = client.zeroTrust.organizations.trustSettings.delete({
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
    const response = await client.zeroTrust.organizations.trustSettings.delete({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
    });
  });

  test('get: only required params', async () => {
    const responsePromise = client.zeroTrust.organizations.trustSettings.get({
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
    const response = await client.zeroTrust.organizations.trustSettings.get({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
    });
  });

  test('replace: only required params', async () => {
    const responsePromise = client.zeroTrust.organizations.trustSettings.replace({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      grant_trust_to_all_accounts_in_org: false,
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('replace: required and optional params', async () => {
    const response = await client.zeroTrust.organizations.trustSettings.replace({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      grant_trust_to_all_accounts_in_org: false,
      trusting_accounts: ['023e105f4ecef8ad9ca31a8372d0c353'],
    });
  });
};
describe('resource trustSettings', () => runTests(client));
describe('resource trustSettings (tree shakable, base)', () => runTests(partialClient));
describe('resource trustSettings (tree shakable, subresource)', () => runTests(parentPartialClient));
