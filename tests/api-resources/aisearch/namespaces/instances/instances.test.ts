// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { Namespaces } from 'cloudflare/resources/aisearch/namespaces/namespaces';
import { BaseInstances } from 'cloudflare/resources/aisearch/namespaces/instances/instances';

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
  resources: [BaseInstances],
});

const parentPartialClient = createClient({
  apiKey: '144c9defac04969c7bfad8efaa8ea194',
  apiEmail: 'user@example.com',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
  resources: [Namespaces],
});

const runTests = (client: PartialCloudflare<{ aiSearch: { namespaces: { instances: BaseInstances } } }>) => {
  test('create: only required params', async () => {
    const responsePromise = client.aiSearch.namespaces.instances.create('my-namespace', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      id: 'my-ai-search',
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
    const response = await client.aiSearch.namespaces.instances.create('my-namespace', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      id: 'my-ai-search',
      ai_gateway_id: 'ai_gateway_id',
      ai_search_model: 'ai_search_model',
      cache: true,
      cache_threshold: 'super_strict_match',
      cache_ttl: 600,
      chunk: true,
      chunk_overlap: 0,
      chunk_size: 64,
      custom_metadata: [{ data_type: 'text', field_name: 'x' }],
      embedding_model: 'embedding_model',
      fusion_method: 'max',
      hybrid_search_enabled: true,
      index_method: { keyword: true, vector: true },
      indexing_options: {
        file_summary: true,
        keyword_tokenizer: 'porter',
        use_ocr: true,
      },
      max_num_results: 1,
      metadata: {
        created_from_aisearch_wizard: true,
        created_from_emdash_plugin: { type: 'native', version: 'version' },
        worker_domain: 'worker_domain',
      },
      public_endpoint_params: {
        authorized_hosts: ['string'],
        chat_completions_endpoint: { disabled: true },
        custom_domains: ['search.example.com'],
        default_domain_enabled: true,
        enabled: true,
        mcp: { description: 'description', disabled: true },
        rate_limit: {
          period_ms: 60000,
          requests: 1,
          technique: 'fixed',
        },
        search_endpoint: { disabled: true },
      },
      reranking: true,
      reranking_model: 'reranking_model',
      retrieval_options: { boost_by: [{ field: 'timestamp', direction: 'desc' }], keyword_match_mode: 'and' },
      rewrite_model: 'rewrite_model',
      rewrite_query: true,
      score_threshold: 0,
      source: 'source',
      source_params: {
        d1: { query: 'x', template: 'labelled' },
        exclude_items: ['/admin/**', '/private/**', '**\\temp\\**'],
        include_items: ['/blog/**', '/docs/**/*.html', '**\\blog\\**.html'],
        prefix: 'prefix',
        r2_jurisdiction: 'r2_jurisdiction',
        web_crawler: {
          discover_options: {
            depth: 5,
            include_external_links: false,
            include_subdomains: false,
            limit: 10000,
            max_age: 86400,
            source: 'all',
          },
          parse_options: {
            browser_rendering_wait_until: 'load',
            content_selector: [
              { path: '**/blog/**', selector: 'article div.post-body' },
              { path: '**/docs/**', selector: 'main' },
            ],
            include_headers: { 'cache-control': 'no-cache, no-store' },
            include_images: true,
            specific_sitemaps: ['https://example.com/sitemap.xml', 'https://example.com/blog-sitemap.xml'],
            use_browser_rendering: true,
          },
          parse_type: 'sitemap',
        },
      },
      sync_interval: 900,
      token_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      type: 'r2',
    });
  });

  test('update: only required params', async () => {
    const responsePromise = client.aiSearch.namespaces.instances.update('my-ai-search', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'my-namespace',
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
    const response = await client.aiSearch.namespaces.instances.update('my-ai-search', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'my-namespace',
      ai_gateway_id: 'ai_gateway_id',
      ai_search_model: 'ai_search_model',
      cache: true,
      cache_threshold: 'super_strict_match',
      cache_ttl: 600,
      chunk: true,
      chunk_overlap: 0,
      chunk_size: 64,
      custom_metadata: [{ data_type: 'text', field_name: 'x' }],
      embedding_model: 'embedding_model',
      fusion_method: 'max',
      index_method: { keyword: true, vector: true },
      indexing_options: {
        file_summary: true,
        keyword_tokenizer: 'porter',
        use_ocr: true,
      },
      max_num_results: 1,
      metadata: {
        created_from_aisearch_wizard: true,
        created_from_emdash_plugin: { type: 'native', version: 'version' },
        worker_domain: 'worker_domain',
      },
      paused: true,
      public_endpoint_params: {
        authorized_hosts: ['string'],
        chat_completions_endpoint: { disabled: true },
        custom_domains: ['search.example.com'],
        default_domain_enabled: true,
        enabled: true,
        mcp: { description: 'description', disabled: true },
        rate_limit: {
          period_ms: 60000,
          requests: 1,
          technique: 'fixed',
        },
        search_endpoint: { disabled: true },
      },
      reranking: true,
      reranking_model: 'reranking_model',
      retrieval_options: { boost_by: [{ field: 'timestamp', direction: 'desc' }], keyword_match_mode: 'and' },
      rewrite_model: 'rewrite_model',
      rewrite_query: true,
      score_threshold: 0,
      source: 'source',
      source_params: {
        d1: { query: 'x', template: 'labelled' },
        exclude_items: ['/admin/**', '/private/**', '**\\temp\\**'],
        include_items: ['/blog/**', '/docs/**/*.html', '**\\blog\\**.html'],
        prefix: 'prefix',
        r2_jurisdiction: 'r2_jurisdiction',
        web_crawler: {
          discover_options: {
            depth: 5,
            include_external_links: false,
            include_subdomains: false,
            limit: 10000,
            max_age: 86400,
            source: 'all',
          },
          parse_options: {
            browser_rendering_wait_until: 'load',
            content_selector: [
              { path: '**/blog/**', selector: 'article div.post-body' },
              { path: '**/docs/**', selector: 'main' },
            ],
            include_headers: { 'cache-control': 'no-cache, no-store' },
            include_images: true,
            specific_sitemaps: ['https://example.com/sitemap.xml', 'https://example.com/blog-sitemap.xml'],
            use_browser_rendering: true,
          },
          parse_type: 'sitemap',
        },
      },
      summarization: true,
      summarization_model: 'summarization_model',
      sync_interval: 900,
      system_prompt_ai_search: 'system_prompt_ai_search',
      system_prompt_index_summarization: 'system_prompt_index_summarization',
      system_prompt_rewrite_query: 'system_prompt_rewrite_query',
      token_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
  });

  test('list: only required params', async () => {
    const responsePromise = client.aiSearch.namespaces.instances.list('my-namespace', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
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
    const response = await client.aiSearch.namespaces.instances.list('my-namespace', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      hostname: 'x',
      order_by: 'created_at',
      order_by_direction: 'asc',
      page: 1,
      per_page: 20,
      search: 'search',
    });
  });

  test('delete: only required params', async () => {
    const responsePromise = client.aiSearch.namespaces.instances.delete('my-ai-search', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'my-namespace',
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
    const response = await client.aiSearch.namespaces.instances.delete('my-ai-search', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'my-namespace',
    });
  });

  test('chatCompletions: only required params', async () => {
    const responsePromise = client.aiSearch.namespaces.instances.chatCompletions('my-ai-search', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'my-namespace',
      messages: [{ content: 'string', role: 'system' }],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('chatCompletions: required and optional params', async () => {
    const response = await client.aiSearch.namespaces.instances.chatCompletions('my-ai-search', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'my-namespace',
      messages: [{ content: 'string', role: 'system' }],
      ai_search_options: {
        cache: { cache_threshold: 'super_strict_match', enabled: true },
        custom_metadata: { test: true, user_id: 'user-123' },
        query_rewrite: {
          enabled: true,
          model: 'model',
          rewrite_prompt: 'rewrite_prompt',
        },
        reranking: {
          enabled: true,
          match_threshold: 0,
          model: 'model',
        },
        retrieval: {
          boost_by: [{ field: 'timestamp', direction: 'desc' }],
          context_expansion: 0,
          filters: { foo: 'bar' },
          fusion_method: 'max',
          keyword_match_mode: 'and',
          match_threshold: 0,
          max_num_results: 1,
          retrieval_type: 'vector',
          return_on_failure: true,
        },
      },
      model: 'model',
      stream: true,
    });
  });

  test('move: only required params', async () => {
    const responsePromise = client.aiSearch.namespaces.instances.move('my-blog', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'production',
      new_namespace: 'staging',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('move: required and optional params', async () => {
    const response = await client.aiSearch.namespaces.instances.move('my-blog', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'production',
      new_namespace: 'staging',
    });
  });

  test('read: only required params', async () => {
    const responsePromise = client.aiSearch.namespaces.instances.read('my-ai-search', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'my-namespace',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('read: required and optional params', async () => {
    const response = await client.aiSearch.namespaces.instances.read('my-ai-search', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'my-namespace',
    });
  });

  test('search: only required params', async () => {
    const responsePromise = client.aiSearch.namespaces.instances.search('my-ai-search', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'my-namespace',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('search: required and optional params', async () => {
    const response = await client.aiSearch.namespaces.instances.search('my-ai-search', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'my-namespace',
      ai_search_options: {
        cache: { cache_threshold: 'super_strict_match', enabled: true },
        custom_metadata: { test: true, user_id: 'user-123' },
        query_rewrite: {
          enabled: true,
          model: 'model',
          rewrite_prompt: 'rewrite_prompt',
        },
        reranking: {
          enabled: true,
          match_threshold: 0,
          model: 'model',
        },
        retrieval: {
          boost_by: [{ field: 'timestamp', direction: 'desc' }],
          context_expansion: 0,
          filters: { foo: 'bar' },
          fusion_method: 'max',
          keyword_match_mode: 'and',
          match_threshold: 0,
          max_num_results: 1,
          retrieval_type: 'vector',
          return_on_failure: true,
        },
      },
      messages: [{ content: 'string', role: 'system' }],
      query: 'x',
    });
  });

  test('stats: only required params', async () => {
    const responsePromise = client.aiSearch.namespaces.instances.stats('my-ai-search', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'my-namespace',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('stats: required and optional params', async () => {
    const response = await client.aiSearch.namespaces.instances.stats('my-ai-search', {
      account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      namespace: 'my-namespace',
    });
  });
};
describe('resource instances', () => runTests(client));
describe('resource instances (tree shakable, base)', () => runTests(partialClient));
describe('resource instances (tree shakable, subresource)', () => runTests(parentPartialClient));
