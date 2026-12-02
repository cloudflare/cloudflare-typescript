// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { Devices } from 'cloudflare/resources/zero-trust/devices/devices';
import { BaseDevices } from 'cloudflare/resources/zero-trust/devices/devices_';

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
  resources: [BaseDevices],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Devices],
});

const runTests = (client: PartialCloudflare<{ zeroTrust: { devices: { devices: BaseDevices } } }>) => {
  // TODO: investigate prism error for invalid security scheme used
  test.skip('update: only required params', async () => {
    const responsePromise = client.zeroTrust.devices.devices.update('device_id', {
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
  test.skip('update: required and optional params', async () => {
    const response = await client.zeroTrust.devices.devices.update('device_id', {
      account_id: 'account_id',
      tags: { environment: 'production', fleet: 'warehouse' },
    });
  });

  // TODO: investigate prism error for invalid security scheme used
  test.skip('list: only required params', async () => {
    const responsePromise = client.zeroTrust.devices.devices.list({ account_id: 'account_id' });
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
    const response = await client.zeroTrust.devices.devices.list({
      account_id: 'account_id',
      id: ['string'],
      active_registrations: 'include',
      cursor: 'cursor',
      has_registration_type: 'warp',
      include: 'include',
      last_seen_registration: { policy: '11ffb86f-3f0c-4306-b4a2-e62f872b166a' },
      last_seen_user: { email: 'email' },
      per_page: 1,
      search: 'search',
      seen_after: 'seen_after',
      seen_before: 'seen_before',
      sort_by: 'name',
      sort_order: 'asc',
      tag: ['environment:production', 'fleet:warehouse'],
    });
  });

  // TODO: investigate prism error for invalid security scheme used
  test.skip('delete: only required params', async () => {
    const responsePromise = client.zeroTrust.devices.devices.delete('device_id', {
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
  test.skip('delete: required and optional params', async () => {
    const response = await client.zeroTrust.devices.devices.delete('device_id', { account_id: 'account_id' });
  });

  // TODO: investigate prism error for invalid security scheme used
  test.skip('get: only required params', async () => {
    const responsePromise = client.zeroTrust.devices.devices.get('device_id', { account_id: 'account_id' });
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
    const response = await client.zeroTrust.devices.devices.get('device_id', {
      account_id: 'account_id',
      include: 'include',
    });
  });

  // TODO: investigate prism error for invalid security scheme used
  test.skip('revoke: only required params', async () => {
    const responsePromise = client.zeroTrust.devices.devices.revoke('device_id', {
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
  test.skip('revoke: required and optional params', async () => {
    const response = await client.zeroTrust.devices.devices.revoke('device_id', { account_id: 'account_id' });
  });
};
describe('resource devices', () => runTests(client));
describe('resource devices (tree shakable, base)', () => runTests(partialClient));
describe('resource devices (tree shakable, subresource)', () => runTests(parentPartialClient));
