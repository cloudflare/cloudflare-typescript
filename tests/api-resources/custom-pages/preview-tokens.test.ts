// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { CustomPages } from 'cloudflare/resources/custom-pages/custom-pages';
import { BasePreviewTokens } from 'cloudflare/resources/custom-pages/preview-tokens';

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
  resources: [BasePreviewTokens],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [CustomPages],
});

const runTests = (client: PartialCloudflare<{ customPages: { previewTokens: BasePreviewTokens } }>) => {
  test('create: only required params', async () => {
    const responsePromise = client.customPages.previewTokens.create({
      act: 'preview',
      target: 'block:waf',
      url: 'https://example.com/error.html',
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

  test('create: required and optional params', async () => {
    const response = await client.customPages.previewTokens.create({
      act: 'preview',
      target: 'block:waf',
      url: 'https://example.com/error.html',
      account_id: 'account_id',
    });
  });
};
describe('resource previewTokens', () => runTests(client));
describe('resource previewTokens (tree shakable, base)', () => runTests(partialClient));
describe('resource previewTokens (tree shakable, subresource)', () => runTests(parentPartialClient));
