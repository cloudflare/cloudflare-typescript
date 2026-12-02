// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { Billing } from 'cloudflare/resources/ai-gateway/billing/billing';
import { BaseTopup } from 'cloudflare/resources/ai-gateway/billing/topup/topup';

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
  resources: [BaseTopup],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Billing],
});

const runTests = (client: PartialCloudflare<{ aiGateway: { billing: { topup: BaseTopup } } }>) => {
  // HTTP 404 error from prism
  test.skip('create: only required params', async () => {
    const responsePromise = client.aiGateway.billing.topup.create({ account_id: 'account_id', amount: 5000 });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // HTTP 404 error from prism
  test.skip('create: required and optional params', async () => {
    const response = await client.aiGateway.billing.topup.create({
      account_id: 'account_id',
      amount: 5000,
      payment_method_id: 'pm_123',
    });
  });

  // HTTP 404 error from prism
  test.skip('eligibility: only required params', async () => {
    const responsePromise = client.aiGateway.billing.topup.eligibility({ account_id: 'account_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // HTTP 404 error from prism
  test.skip('eligibility: required and optional params', async () => {
    const response = await client.aiGateway.billing.topup.eligibility({
      account_id: 'account_id',
      contract_version: 0,
      payment_methods: [
        {
          default: true,
          last_four: '4242',
          type: 'CREDIT_CARD',
        },
      ],
    });
  });

  // HTTP 404 error from prism
  test.skip('getEligibility: only required params', async () => {
    const responsePromise = client.aiGateway.billing.topup.getEligibility({ account_id: 'account_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // HTTP 404 error from prism
  test.skip('getEligibility: required and optional params', async () => {
    const response = await client.aiGateway.billing.topup.getEligibility({ account_id: 'account_id' });
  });

  // HTTP 404 error from prism
  test.skip('limits: only required params', async () => {
    const responsePromise = client.aiGateway.billing.topup.limits({ account_id: 'account_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // HTTP 404 error from prism
  test.skip('limits: required and optional params', async () => {
    const response = await client.aiGateway.billing.topup.limits({ account_id: 'account_id' });
  });

  // HTTP 404 error from prism
  test.skip('status: only required params', async () => {
    const responsePromise = client.aiGateway.billing.topup.status({
      account_id: 'account_id',
      payment_intent_id: 'in_1abc',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // HTTP 404 error from prism
  test.skip('status: required and optional params', async () => {
    const response = await client.aiGateway.billing.topup.status({
      account_id: 'account_id',
      payment_intent_id: 'in_1abc',
    });
  });
};
describe('resource topup', () => runTests(client));
describe('resource topup (tree shakable, base)', () => runTests(partialClient));
describe('resource topup (tree shakable, subresource)', () => runTests(parentPartialClient));
