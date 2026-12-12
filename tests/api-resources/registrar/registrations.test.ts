// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { Registrar } from 'cloudflare/resources/registrar/registrar';
import { BaseRegistrations } from 'cloudflare/resources/registrar/registrations';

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
  resources: [BaseRegistrations],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Registrar],
});

const runTests = (client: PartialCloudflare<{ registrar: { registrations: BaseRegistrations } }>) => {
  test('create: only required params', async () => {
    const responsePromise = client.registrar.registrations.create({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      domain_name: 'my-brand-example.ca',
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
    const response = await client.registrar.registrations.create({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      domain_name: 'my-brand-example.ca',
      acknowledgements: { fees: 'bar' },
      auto_renew: false,
      contact_extensions: { ca_legal_type: 'bar' },
      contacts: {
        administrator: {
          email: 'ada@example.com',
          phone: '+1.5555555555',
          postal_info: {
            address: {
              city: 'Austin',
              country_code: 'US',
              postal_code: '78701',
              state: 'TX',
              street: '123 Main St',
            },
            name: 'Ada Lovelace',
            organization: 'Example Inc',
          },
          fax: '+1.5555555555',
        },
        billing: {
          email: 'ada@example.com',
          phone: '+1.5555555555',
          postal_info: {
            address: {
              city: 'Austin',
              country_code: 'US',
              postal_code: '78701',
              state: 'TX',
              street: '123 Main St',
            },
            name: 'Ada Lovelace',
            organization: 'Example Inc',
          },
          fax: '+1.5555555555',
        },
        registrant: {
          email: 'ada@example.ca',
          phone: '+1.6135550100',
          postal_info: {
            address: {
              city: 'Ottawa',
              country_code: 'CA',
              postal_code: 'K1A 0B1',
              state: 'ON',
              street: '123 Queen St',
            },
            name: 'Ada Lovelace',
            organization: 'Example Canada Inc',
          },
          fax: '+1.5555555555',
        },
        technical: {
          email: 'ada@example.com',
          phone: '+1.5555555555',
          postal_info: {
            address: {
              city: 'Austin',
              country_code: 'US',
              postal_code: '78701',
              state: 'TX',
              street: '123 Main St',
            },
            name: 'Ada Lovelace',
            organization: 'Example Inc',
          },
          fax: '+1.5555555555',
        },
      },
      privacy_mode: 'redaction',
      years: 1,
      Prefer: 'Prefer',
    });
  });

  test('list: only required params', async () => {
    const responsePromise = client.registrar.registrations.list({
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

  test('list: required and optional params', async () => {
    const response = await client.registrar.registrations.list({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      cursor: 'cursor',
      direction: 'asc',
      per_page: 1,
      sort_by: 'registry_created_at',
    });
  });

  // 422: Prism mock rejects test fixture domain with 'Domain not found'
  test.skip('edit: only required params', async () => {
    const responsePromise = client.registrar.registrations.edit('example.com', {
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

  // 422: Prism mock rejects test fixture domain with 'Domain not found'
  test.skip('edit: required and optional params', async () => {
    const response = await client.registrar.registrations.edit('example.com', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      auto_renew: false,
      Prefer: 'respond-async',
    });
  });

  test('get: only required params', async () => {
    const responsePromise = client.registrar.registrations.get('example.com', {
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
    const response = await client.registrar.registrations.get('example.com', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
    });
  });
};
describe('resource registrations', () => runTests(client));
describe('resource registrations (tree shakable, base)', () => runTests(partialClient));
describe('resource registrations (tree shakable, subresource)', () => runTests(parentPartialClient));
