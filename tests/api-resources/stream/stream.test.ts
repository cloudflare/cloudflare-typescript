// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { BaseStream } from 'cloudflare/resources/stream/stream';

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
  resources: [BaseStream],
});

const runTests = (client: PartialCloudflare<{ stream: BaseStream }>) => {
  // TODO: investigate broken test
  test.skip('create: only required params', async () => {
    const responsePromise = client.stream.create({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      'Tus-Resumable': '1.0.0',
      'Upload-Length': 0,
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // TODO: investigate broken test
  test.skip('create: required and optional params', async () => {
    const response = await client.stream.create({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      'Tus-Resumable': '1.0.0',
      'Upload-Length': 0,
      direct_user: true,
      'Upload-Creator': 'creator-id_abcde12345',
      'Upload-Metadata':
        'name aGVsbG8gd29ybGQ=, requiresignedurls, allowedorigins ZXhhbXBsZS5jb20sdGVzdC5jb20=, encodingmode cHJldmlld0ZpcnN0',
    });
  });

  test('list: only required params', async () => {
    const responsePromise = client.stream.list({ account_id: '023e105f4ecef8ad9ca31a8372d0c353' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: required and optional params', async () => {
    const response = await client.stream.list({
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      id: 'ea95132c15732412d22c1476fa83f27a',
      after: '2019-12-27T18:11:19.117Z',
      asc: true,
      before: '2019-12-27T18:11:19.117Z',
      creator: 'creator-id_abcde12345',
      end: '2014-01-02T02:20:00Z',
      include_counts: true,
      limit: 1,
      live_input_id: 'live_input_id',
      name: 'name',
      search: 'puppy.mp4',
      start: '2014-01-02T02:20:00Z',
      status: 'inprogress',
      type: 'live',
      video_name: 'puppy.mp4',
    });
  });

  // TODO: investigate broken test
  test.skip('delete: only required params', async () => {
    const responsePromise = client.stream.delete('ea95132c15732412d22c1476fa83f27a', {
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

  // TODO: investigate broken test
  test.skip('delete: required and optional params', async () => {
    const response = await client.stream.delete('ea95132c15732412d22c1476fa83f27a', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
    });
  });

  test('edit: only required params', async () => {
    const responsePromise = client.stream.edit('ea95132c15732412d22c1476fa83f27a', {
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
    const response = await client.stream.edit('ea95132c15732412d22c1476fa83f27a', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      allowedOrigins: ['example.com'],
      creator: 'creator-id_abcde12345',
      maxDurationSeconds: 1,
      meta: { name: 'video12345.mp4' },
      publicDetails: {
        channel_link: 'channel_link',
        logo: 'logo',
        share_link: 'share_link',
        title: 'title',
      },
      requireSignedURLs: true,
      scheduledDeletion: '2014-01-02T02:20:00Z',
      thumbnailTimestampPct: 0.529241,
      uid: 'ea95132c15732412d22c1476fa83f27a',
      uploadExpiry: '2014-01-02T02:20:00Z',
    });
  });

  test('get: only required params', async () => {
    const responsePromise = client.stream.get('ea95132c15732412d22c1476fa83f27a', {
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
    const response = await client.stream.get('ea95132c15732412d22c1476fa83f27a', {
      account_id: '023e105f4ecef8ad9ca31a8372d0c353',
    });
  });
};
describe('resource stream', () => runTests(client));
describe('resource stream (tree shakable, base)', () => runTests(partialClient));
