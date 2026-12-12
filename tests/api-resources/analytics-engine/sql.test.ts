// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { AnalyticsEngine } from 'cloudflare/resources/analytics-engine/analytics-engine';
import { BaseSql } from 'cloudflare/resources/analytics-engine/sql';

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
  resources: [BaseSql],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [AnalyticsEngine],
});

const runTests = (client: PartialCloudflare<{ analyticsEngine: { sql: BaseSql } }>) => {
  test('query: only required params', async () => {
    const responsePromise = client.analyticsEngine.sql.query({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      body: "SELECT blob1, sum(double1) as total\nFROM my_dataset\nWHERE timestamp > NOW() - INTERVAL '7' DAY\nGROUP BY blob1\nORDER BY total DESC\nLIMIT 100\n",
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('query: required and optional params', async () => {
    const response = await client.analyticsEngine.sql.query({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      body: "SELECT blob1, sum(double1) as total\nFROM my_dataset\nWHERE timestamp > NOW() - INTERVAL '7' DAY\nGROUP BY blob1\nORDER BY total DESC\nLIMIT 100\n",
    });
  });
};
describe('resource sql', () => runTests(client));
describe('resource sql (tree shakable, base)', () => runTests(partialClient));
describe('resource sql (tree shakable, subresource)', () => runTests(parentPartialClient));
