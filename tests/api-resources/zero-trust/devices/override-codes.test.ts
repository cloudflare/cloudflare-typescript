// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { Devices } from 'cloudflare/resources/zero-trust/devices/devices';
import { BaseOverrideCodes } from 'cloudflare/resources/zero-trust/devices/override-codes';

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
  resources: [BaseOverrideCodes],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Devices],
});

const runTests = (
  client: PartialCloudflare<{ zeroTrust: { devices: { overrideCodes: BaseOverrideCodes } } }>,
) => {
  // TODO: investigate prism error for invalid security scheme used
  test.skip('create: only required params', async () => {
    const responsePromise = client.zeroTrust.devices.overrideCodes.create({
      account_id: 'account_id',
      duration_hours: 1,
      scope: 'account',
      type: 'uninstall_protection',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // TODO: investigate prism error for invalid security scheme used
  test.skip('create: required and optional params', async () => {
    const response = await client.zeroTrust.devices.overrideCodes.create({
      account_id: 'account_id',
      duration_hours: 1,
      scope: 'account',
      type: 'uninstall_protection',
      device_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
  });

  // TODO: investigate prism error for invalid security scheme used
  test.skip('list: only required params', async () => {
    const responsePromise = client.zeroTrust.devices.overrideCodes.list(
      'f174e90a-fafe-4643-bbbc-4a0ed4fc8415',
      { account_id: '699d98642c564d2e855e9661899b7252' },
    );
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // TODO: investigate prism error for invalid security scheme used
  test.skip('list: required and optional params', async () => {
    const response = await client.zeroTrust.devices.overrideCodes.list(
      'f174e90a-fafe-4643-bbbc-4a0ed4fc8415',
      { account_id: '699d98642c564d2e855e9661899b7252' },
    );
  });

  // TODO: investigate prism error for invalid security scheme used
  test.skip('get: only required params', async () => {
    const responsePromise = client.zeroTrust.devices.overrideCodes.get('registration_id', {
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

  // TODO: investigate prism error for invalid security scheme used
  test.skip('get: required and optional params', async () => {
    const response = await client.zeroTrust.devices.overrideCodes.get('registration_id', {
      account_id: 'account_id',
    });
  });
};
describe('resource overrideCodes', () => runTests(client));
describe('resource overrideCodes (tree shakable, base)', () => runTests(partialClient));
describe('resource overrideCodes (tree shakable, subresource)', () => runTests(parentPartialClient));
