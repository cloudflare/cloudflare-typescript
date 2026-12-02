// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { BrowserRendering } from 'cloudflare/resources/browser-rendering/browser-rendering';
import { BaseScript } from 'cloudflare/resources/browser-rendering/script';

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
  resources: [BaseScript],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [BrowserRendering],
});

const runTests = (client: PartialCloudflare<{ browserRendering: { script: BaseScript } }>) => {
  test('create: only required params', async () => {
    const responsePromise = client.browserRendering.script.create({ account_id: 'account_id', code: 'code' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.browserRendering.script.create({
      account_id: 'account_id',
      code: 'code',
      browser: 'kitesurf',
      keep_alive: 10000,
      lab: true,
      recording: true,
      library: 'playwright',
      timeout: 1,
    });
  });

  test('execute: only required params', async () => {
    const responsePromise = client.browserRendering.script.execute('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      account_id: 'account_id',
      code: 'code',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('execute: required and optional params', async () => {
    const response = await client.browserRendering.script.execute('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      account_id: 'account_id',
      code: 'code',
      library: 'playwright',
      targetId: 'targetId',
      timeout: 1,
    });
  });
};
describe('resource script', () => runTests(client));
describe('resource script (tree shakable, base)', () => runTests(partialClient));
describe('resource script (tree shakable, subresource)', () => runTests(parentPartialClient));
