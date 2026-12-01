// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { Alerting } from 'cloudflare/resources/alerting/alerting';
import { BasePolicies } from 'cloudflare/resources/alerting/policies/policies';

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
  resources: [BasePolicies],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Alerting],
});

const runTests = (client: PartialCloudflare<{ alerting: { policies: BasePolicies } }>) => {
  // prism errors - https://github.com/cloudflare/cloudflare-python/actions/runs/9327225061/job/25676826349?pr=482#step:5:4274
  test.skip('create: only required params', async () => {
    const responsePromise = client.alerting.policies.create({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      alert_type: 'universal_ssl_event_type',
      enabled: true,
      mechanisms: {},
      name: 'SSL Notification Event Policy',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // prism errors - https://github.com/cloudflare/cloudflare-python/actions/runs/9327225061/job/25676826349?pr=482#step:5:4274
  test.skip('create: required and optional params', async () => {
    const response = await client.alerting.policies.create({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      alert_type: 'universal_ssl_event_type',
      enabled: true,
      mechanisms: {
        email: [{ id: 'id' }],
        pagerduty: [{ id: 'f174e90afafe4643bbbc4a0ed4fc8415' }],
        webhooks: [{ id: 'f174e90afafe4643bbbc4a0ed4fc8415' }],
      },
      name: 'SSL Notification Event Policy',
      alert_interval: '30m',
      description: 'Something describing the policy.',
      filters: {
        actions: ['string'],
        affected_asns: ['string'],
        affected_components: ['string'],
        affected_locations: ['string'],
        airport_code: ['string'],
        alert_trigger_preferences: ['string'],
        alert_trigger_preferences_long_window: ['4h'],
        alert_trigger_preferences_minimum_threshold: ['string'],
        alert_trigger_preferences_operator: ['>'],
        alert_trigger_preferences_short_window: ['5m'],
        alert_trigger_preferences_value: ['string'],
        check_id: ['699d9864-2c56-4d2e-855e-9661899b7252'],
        enabled: ['string'],
        environment: ['string'],
        event: ['string'],
        event_source: ['string'],
        event_type: ['string'],
        execution_interval: ['5m'],
        group_by: ['string'],
        health_check_id: ['string'],
        incident_impact: ['INCIDENT_IMPACT_NONE'],
        input_id: ['string'],
        insight_class: ['string'],
        limit: ['string'],
        logo_tag: ['string'],
        megabits_per_second: ['string'],
        new_health: ['string'],
        new_status: ['string'],
        packets_per_second: ['string'],
        pool_id: ['string'],
        pop_names: ['string'],
        product: ['string'],
        project_id: ['string'],
        protocol: ['string'],
        query_id: ['string'],
        query_tag: ['string'],
        requests_per_second: ['string'],
        selectors: ['string'],
        services: ['string'],
        slo: ['99.9'],
        source: ['sql_api'],
        status: ['string'],
        target_hostname: ['string'],
        target_ip: ['string'],
        target_zone_name: ['string'],
        token_id: ['x'],
        total_spend_dollars: ['100'],
        traffic_exclusions: ['security_events'],
        tunnel_id: ['string'],
        tunnel_name: ['string'],
        type: ['string'],
        where: ['string'],
        zones: ['string'],
      },
    });
  });

  // prism errors - https://github.com/cloudflare/cloudflare-python/actions/runs/9327225061/job/25676826349?pr=482#step:5:4274
  test.skip('update: only required params', async () => {
    const responsePromise = client.alerting.policies.update('0da2b59ef118439d8097bdfb215203c9', {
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

  // prism errors - https://github.com/cloudflare/cloudflare-python/actions/runs/9327225061/job/25676826349?pr=482#step:5:4274
  test.skip('update: required and optional params', async () => {
    const response = await client.alerting.policies.update('0da2b59ef118439d8097bdfb215203c9', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      alert_interval: '30m',
      alert_type: 'universal_ssl_event_type',
      description: 'Something describing the policy.',
      enabled: true,
      filters: {
        actions: ['string'],
        affected_asns: ['string'],
        affected_components: ['string'],
        affected_locations: ['string'],
        airport_code: ['string'],
        alert_trigger_preferences: ['string'],
        alert_trigger_preferences_long_window: ['4h'],
        alert_trigger_preferences_minimum_threshold: ['string'],
        alert_trigger_preferences_operator: ['>'],
        alert_trigger_preferences_short_window: ['5m'],
        alert_trigger_preferences_value: ['string'],
        check_id: ['699d9864-2c56-4d2e-855e-9661899b7252'],
        enabled: ['string'],
        environment: ['string'],
        event: ['string'],
        event_source: ['string'],
        event_type: ['string'],
        execution_interval: ['5m'],
        group_by: ['string'],
        health_check_id: ['string'],
        incident_impact: ['INCIDENT_IMPACT_NONE'],
        input_id: ['string'],
        insight_class: ['string'],
        limit: ['string'],
        logo_tag: ['string'],
        megabits_per_second: ['string'],
        new_health: ['string'],
        new_status: ['string'],
        packets_per_second: ['string'],
        pool_id: ['string'],
        pop_names: ['string'],
        product: ['string'],
        project_id: ['string'],
        protocol: ['string'],
        query_id: ['string'],
        query_tag: ['string'],
        requests_per_second: ['string'],
        selectors: ['string'],
        services: ['string'],
        slo: ['99.9'],
        source: ['sql_api'],
        status: ['string'],
        target_hostname: ['string'],
        target_ip: ['string'],
        target_zone_name: ['string'],
        token_id: ['x'],
        total_spend_dollars: ['100'],
        traffic_exclusions: ['security_events'],
        tunnel_id: ['string'],
        tunnel_name: ['string'],
        type: ['string'],
        where: ['string'],
        zones: ['string'],
      },
      mechanisms: {
        email: [{ id: 'id' }],
        pagerduty: [{ id: 'f174e90afafe4643bbbc4a0ed4fc8415' }],
        webhooks: [{ id: 'f174e90afafe4643bbbc4a0ed4fc8415' }],
      },
      name: 'SSL Notification Event Policy',
    });
  });

  test('list: only required params', async () => {
    const responsePromise = client.alerting.policies.list({ account_id: '023e105f4ecef8ad9ca31a8372d0c353' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: required and optional params', async () => {
    const response = await client.alerting.policies.list({ account_id: '023e105f4ecef8ad9ca31a8372d0c353' });
  });

  test('delete: only required params', async () => {
    const responsePromise = client.alerting.policies.delete('0da2b59ef118439d8097bdfb215203c9', {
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
    const response = await client.alerting.policies.delete('0da2b59ef118439d8097bdfb215203c9', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
    });
  });

  // prism errors - https://github.com/cloudflare/cloudflare-python/actions/runs/9327225061/job/25676826349?pr=482#step:5:4274
  test.skip('get: only required params', async () => {
    const responsePromise = client.alerting.policies.get('0da2b59ef118439d8097bdfb215203c9', {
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

  // prism errors - https://github.com/cloudflare/cloudflare-python/actions/runs/9327225061/job/25676826349?pr=482#step:5:4274
  test.skip('get: required and optional params', async () => {
    const response = await client.alerting.policies.get('0da2b59ef118439d8097bdfb215203c9', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
    });
  });

  test('test: only required params', async () => {
    const responsePromise = client.alerting.policies.test('0da2b59ef118439d8097bdfb215203c9', {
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

  test('test: required and optional params', async () => {
    const response = await client.alerting.policies.test('0da2b59ef118439d8097bdfb215203c9', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      severity: 1,
      source: 'source',
      state_correlation_id: 'state_correlation_id',
      state_event: 0,
    });
  });
};
describe('resource policies', () => runTests(client));
describe('resource policies (tree shakable, base)', () => runTests(partialClient));
describe('resource policies (tree shakable, subresource)', () => runTests(parentPartialClient));
