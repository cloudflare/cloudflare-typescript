// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { D1Resource } from 'cloudflare/resources/d1/d1';
import { BaseDatabase } from 'cloudflare/resources/d1/database/database';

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
  resources: [BaseDatabase],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [D1Resource],
});

const runTests = (client: PartialCloudflare<{ d1: { database: BaseDatabase } }>) => {
  test('create: only required params', async () => {
    const responsePromise = client.d1.database.create({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      name: 'my-database',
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
    const response = await client.d1.database.create({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      name: 'my-database',
      jurisdiction: 'eu',
      primary_location_hint: 'wnam',
      read_replication: { mode: 'auto' },
    });
  });

  test('update: only required params', async () => {
    const responsePromise = client.d1.database.update('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      read_replication: { mode: 'auto' },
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
    const response = await client.d1.database.update('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      read_replication: { mode: 'auto' },
    });
  });

  test('list: only required params', async () => {
    const responsePromise = client.d1.database.list({ account_id: '023e105f4ecef8ad9ca31a8372d0c353' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: required and optional params', async () => {
    const response = await client.d1.database.list({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      fields: ['uuid'],
      name: 'name',
      page: 1,
      per_page: 10,
    });
  });

  test('delete: only required params', async () => {
    const responsePromise = client.d1.database.delete('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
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
    const response = await client.d1.database.delete('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
    });
  });

  test('edit: only required params', async () => {
    const responsePromise = client.d1.database.edit('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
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

  test('edit: required and optional params', async () => {
    const response = await client.d1.database.edit('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      read_replication: { mode: 'auto' },
    });
  });

  test('export: only required params', async () => {
    const responsePromise = client.d1.database.export('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      output_format: 'polling',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('export: required and optional params', async () => {
    const response = await client.d1.database.export('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      output_format: 'polling',
      current_bookmark: 'current_bookmark',
      dump_options: {
        compatibility: 'd1',
        no_data: true,
        no_schema: true,
        tables: ['string'],
      },
    });
  });

  test('get: only required params', async () => {
    const responsePromise = client.d1.database.get('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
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
    const response = await client.d1.database.get('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      fields: ['uuid'],
    });
  });

  test('import: only required params', async () => {
    const responsePromise = client.d1.database.import('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      action: 'init',
      etag: 'etag',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('import: required and optional params', async () => {
    const response = await client.d1.database.import('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      action: 'init',
      etag: 'etag',
    });
  });

  test('query: only required params', async () => {
    const responsePromise = client.d1.database.query('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      sql: 'SELECT * FROM myTable WHERE field = ? OR field = ?;',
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
    const response = await client.d1.database.query('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      sql: 'SELECT * FROM myTable WHERE field = ? OR field = ?;',
      params: ['firstParam', 'secondParam'],
    });
  });

  test('raw: only required params', async () => {
    const responsePromise = client.d1.database.raw('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      sql: 'SELECT * FROM myTable WHERE field = ? OR field = ?;',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('raw: required and optional params', async () => {
    const response = await client.d1.database.raw('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      sql: 'SELECT * FROM myTable WHERE field = ? OR field = ?;',
      params: ['firstParam', 'secondParam'],
    });
  });

  test('undelete: only required params', async () => {
    const responsePromise = client.d1.database.undelete('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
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

  test('undelete: required and optional params', async () => {
    const response = await client.d1.database.undelete('xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      new_name: 'my-database',
    });
  });
};
describe('resource database', () => runTests(client));
describe('resource database (tree shakable, base)', () => runTests(partialClient));
describe('resource database (tree shakable, subresource)', () => runTests(parentPartialClient));
