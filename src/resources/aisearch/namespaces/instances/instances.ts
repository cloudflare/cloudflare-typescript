// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as ItemsAPI from './items';
import {
  BaseItems,
  ItemChunksParams,
  ItemChunksResponse,
  ItemCreateOrUpdateParams,
  ItemCreateOrUpdateResponse,
  ItemDeleteParams,
  ItemDeleteResponse,
  ItemDownloadParams,
  ItemGetParams,
  ItemGetResponse,
  ItemListParams,
  ItemListResponse,
  ItemListResponsesV4PagePaginationArray,
  ItemLogsParams,
  ItemLogsResponse,
  ItemSyncParams,
  ItemSyncResponse,
  ItemUploadParams,
  ItemUploadResponse,
  Items,
} from './items';
import * as JobsAPI from './jobs';
import {
  BaseJobs,
  JobCreateParams,
  JobCreateResponse,
  JobGetParams,
  JobGetResponse,
  JobListParams,
  JobListResponse,
  JobListResponsesV4PagePaginationArray,
  JobLogsParams,
  JobLogsResponse,
  JobUpdateParams,
  JobUpdateResponse,
  Jobs,
} from './jobs';
import { APIPromise } from '../../../../core/api-promise';
import {
  PagePromise,
  V4PagePaginationArray,
  type V4PagePaginationArrayParams,
} from '../../../../core/pagination';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

export class BaseInstances extends APIResource {
  static override readonly _key: readonly ['aiSearch', 'namespaces', 'instances'] = Object.freeze([
    'aiSearch',
    'namespaces',
    'instances',
  ] as const);

  /**
   * Create a new AI Search instance with the given configuration. If type is omitted
   * or null, a non-blank HTTP(S) source infers web-crawler and any other source
   * infers r2; r2 sources must name an existing bucket. A missing or blank source
   * without a type creates a managed upload-only instance.
   *
   * @example
   * ```ts
   * const instance =
   *   await client.aiSearch.namespaces.instances.create(
   *     'my-namespace',
   *     {
   *       account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
   *       id: 'my-ai-search',
   *     },
   *   );
   * ```
   */
  create(
    namespace: string,
    params: InstanceCreateParams,
    options?: RequestOptions,
  ): APIPromise<InstanceCreateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/ai-search/namespaces/${namespace}/instances`, {
        body,
        ...options,
      }) as APIPromise<{ result: InstanceCreateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Updates the configuration of an AI Search instance.
   *
   * @example
   * ```ts
   * const instance =
   *   await client.aiSearch.namespaces.instances.update(
   *     'my-ai-search',
   *     {
   *       account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
   *       namespace: 'my-namespace',
   *     },
   *   );
   * ```
   */
  update(
    id: string,
    params: InstanceUpdateParams,
    options?: RequestOptions,
  ): APIPromise<InstanceUpdateResponse> {
    const { account_id, namespace, ...body } = params;
    return (
      this._client.put(path`/accounts/${account_id}/ai-search/namespaces/${namespace}/instances/${id}`, {
        body,
        ...options,
      }) as APIPromise<{ result: InstanceUpdateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Lists all AI Search instances in the account.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const instanceListResponse of client.aiSearch.namespaces.instances.list(
   *   'my-namespace',
   *   { account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    namespace: string,
    params: InstanceListParams,
    options?: RequestOptions,
  ): PagePromise<InstanceListResponsesV4PagePaginationArray, InstanceListResponse> {
    const { account_id, ...query } = params;
    return this._client.getAPIList(
      path`/accounts/${account_id}/ai-search/namespaces/${namespace}/instances`,
      V4PagePaginationArray<InstanceListResponse>,
      { query, ...options },
    );
  }

  /**
   * Deletes an AI Search instance and all its indexed data permanently.
   *
   * @example
   * ```ts
   * const instance =
   *   await client.aiSearch.namespaces.instances.delete(
   *     'my-ai-search',
   *     {
   *       account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
   *       namespace: 'my-namespace',
   *     },
   *   );
   * ```
   */
  delete(
    id: string,
    params: InstanceDeleteParams,
    options?: RequestOptions,
  ): APIPromise<InstanceDeleteResponse> {
    const { account_id, namespace } = params;
    return (
      this._client.delete(
        path`/accounts/${account_id}/ai-search/namespaces/${namespace}/instances/${id}`,
        options,
      ) as APIPromise<{ result: InstanceDeleteResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Performs a chat completion request against an AI Search instance, using indexed
   * content as context for generating responses.
   *
   * @example
   * ```ts
   * const response =
   *   await client.aiSearch.namespaces.instances.chatCompletions(
   *     'my-ai-search',
   *     {
   *       account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
   *       namespace: 'my-namespace',
   *       messages: [{ content: 'string', role: 'system' }],
   *     },
   *   );
   * ```
   */
  chatCompletions(
    id: string,
    params: InstanceChatCompletionsParams,
    options?: RequestOptions,
  ): APIPromise<InstanceChatCompletionsResponse> {
    const { account_id, namespace, ...body } = params;
    return this._client.post(
      path`/accounts/${account_id}/ai-search/namespaces/${namespace}/instances/${id}/chat/completions`,
      { body, ...options },
    );
  }

  /**
   * Moves an instance from its current namespace to the specified target namespace.
   * Use 'default' with --destination-namespace to move the instance back to the
   * default namespace. Fails with 400 if the target namespace already has an
   * instance with the same id (ids must be unique within a namespace — the same id
   * can exist in different namespaces).
   *
   * @example
   * ```ts
   * const response =
   *   await client.aiSearch.namespaces.instances.move(
   *     'my-blog',
   *     {
   *       account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
   *       namespace: 'production',
   *       new_namespace: 'staging',
   *     },
   *   );
   * ```
   */
  move(id: string, params: InstanceMoveParams, options?: RequestOptions): APIPromise<InstanceMoveResponse> {
    const { account_id, namespace, ...body } = params;
    return (
      this._client.patch(path`/accounts/${account_id}/ai-search/namespaces/${namespace}/instances/${id}`, {
        body,
        ...options,
      }) as APIPromise<{ result: InstanceMoveResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieve the configuration and status of an AI Search instance.
   *
   * @example
   * ```ts
   * const response =
   *   await client.aiSearch.namespaces.instances.read(
   *     'my-ai-search',
   *     {
   *       account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
   *       namespace: 'my-namespace',
   *     },
   *   );
   * ```
   */
  read(id: string, params: InstanceReadParams, options?: RequestOptions): APIPromise<InstanceReadResponse> {
    const { account_id, namespace } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/ai-search/namespaces/${namespace}/instances/${id}`,
        options,
      ) as APIPromise<{ result: InstanceReadResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Executes a semantic search query against an AI Search instance to find relevant
   * indexed content.
   *
   * @example
   * ```ts
   * const response =
   *   await client.aiSearch.namespaces.instances.search(
   *     'my-ai-search',
   *     {
   *       account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
   *       namespace: 'my-namespace',
   *     },
   *   );
   * ```
   */
  search(
    id: string,
    params: InstanceSearchParams,
    options?: RequestOptions,
  ): APIPromise<InstanceSearchResponse> {
    const { account_id, namespace, ...body } = params;
    return (
      this._client.post(
        path`/accounts/${account_id}/ai-search/namespaces/${namespace}/instances/${id}/search`,
        { body, ...options },
      ) as APIPromise<{ result: InstanceSearchResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieve usage and indexing statistics for an AI Search instance.
   *
   * @example
   * ```ts
   * const response =
   *   await client.aiSearch.namespaces.instances.stats(
   *     'my-ai-search',
   *     {
   *       account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
   *       namespace: 'my-namespace',
   *     },
   *   );
   * ```
   */
  stats(
    id: string,
    params: InstanceStatsParams,
    options?: RequestOptions,
  ): APIPromise<InstanceStatsResponse> {
    const { account_id, namespace } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/ai-search/namespaces/${namespace}/instances/${id}/stats`,
        options,
      ) as APIPromise<{ result: InstanceStatsResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Instances extends BaseInstances {
  jobs: JobsAPI.Jobs = new JobsAPI.Jobs(this._client);
  items: ItemsAPI.Items = new ItemsAPI.Items(this._client);
}

export type InstanceListResponsesV4PagePaginationArray = V4PagePaginationArray<InstanceListResponse>;

export interface InstanceCreateResponse {
  /**
   * AI Search instance ID. Lowercase alphanumeric, hyphens, and underscores.
   */
  id: string;

  created_at: string;

  modified_at: string;

  ai_gateway_id?: string | null;

  /**
   * A Workers AI model ID or an AI Gateway model ID compatible with the OpenAI Chat
   * Completions API. An empty string uses the configured or default model.
   */
  ai_search_model?: string | null;

  cache?: boolean;

  cache_threshold?: 'super_strict_match' | 'close_enough' | 'flexible_friend' | 'anything_goes';

  /**
   * Cache entry TTL in seconds. Allowed values: 600 (10min), 1800 (30min), 3600
   * (1h), 7200 (2h), 21600 (6h), 43200 (12h), 86400 (24h), 172800 (48h), 259200
   * (72h), 518400 (6d).
   */
  cache_ttl?: 600 | 1800 | 3600 | 7200 | 21600 | 43200 | 86400 | 172800 | 259200 | 518400;

  chunk_overlap?: number;

  chunk_size?: number;

  created_by?: string | null;

  custom_metadata?: Array<InstanceCreateResponse.CustomMetadata>;

  embedding_model?: string | null;

  enable?: boolean;

  engine_version?: number;

  fusion_method?: 'max' | 'rrf';

  /**
   * @deprecated Deprecated — use index_method instead. Defaults to true for new
   * instances; set false to create a vector-only instance.
   */
  hybrid_search_enabled?: boolean;

  /**
   * Controls which storage backends indexing uses. Defaults to vector and keyword
   * indexing for new instances. When set, both vector and keyword are required.
   */
  index_method?: InstanceCreateResponse.IndexMethod;

  indexing_options?: InstanceCreateResponse.IndexingOptions | null;

  last_activity?: string | null;

  max_num_results?: number;

  metadata?: InstanceCreateResponse.Metadata;

  modified_by?: string | null;

  namespace?: string | null;

  paused?: boolean;

  public_endpoint_id?: string | null;

  public_endpoint_params?: InstanceCreateResponse.PublicEndpointParams;

  reranking?: boolean;

  reranking_model?: string | null;

  retrieval_options?: InstanceCreateResponse.RetrievalOptions | null;

  /**
   * A Workers AI model ID or an AI Gateway model ID compatible with the OpenAI Chat
   * Completions API. An empty string uses the configured or default model.
   */
  rewrite_model?: string | null;

  rewrite_query?: boolean;

  /**
   * Minimum similarity score a chunk must reach to be returned. Defaults to 0.4.
   */
  score_threshold?: number;

  /**
   * The R2 bucket name for r2, the website URL for web-crawler, or the D1 database
   * ID (UUID) for d1. A d1 instance also requires token_id, and the token needs D1
   * Read permission. The d1 database cannot be changed after creation.
   */
  source?: string | null;

  source_params?: InstanceCreateResponse.SourceParams | null;

  status?: string;

  /**
   * Interval between automatic syncs, in seconds. Allowed values: 900 (15min), 1800
   * (30min), 3600 (1h), 7200 (2h), 14400 (4h), 21600 (6h), 43200 (12h), 86400 (24h).
   * Defaults to 86400 (24h).
   */
  sync_interval?: 900 | 1800 | 3600 | 7200 | 14400 | 21600 | 43200 | 86400;

  token_id?: string;

  /**
   * Source type. When omitted or null with a non-blank source, HTTP(S) URLs infer
   * web-crawler and existing R2 bucket names infer r2. A missing or blank source
   * without a type uses managed upload-only storage. d1 is never inferred; it
   * indexes the rows returned by source_params.d1.query.
   */
  type?: 'r2' | 'web-crawler' | 'd1' | null;
}

export namespace InstanceCreateResponse {
  export interface CustomMetadata {
    data_type: 'text' | 'number' | 'boolean' | 'datetime';

    field_name: string;
  }

  /**
   * Controls which storage backends indexing uses. Defaults to vector and keyword
   * indexing for new instances. When set, both vector and keyword are required.
   */
  export interface IndexMethod {
    /**
     * Enable keyword (BM25) storage backend.
     */
    keyword: boolean;

    /**
     * Enable vector (embedding) storage backend.
     */
    vector: boolean;
  }

  export interface IndexingOptions {
    /**
     * Generates a per-file summary, topics, and keywords during indexing for text
     * files and media transcripts of at least three chunks. The summary and keywords
     * are stored as the item's context metadata (a context you set is kept), and the
     * topics are added to chunk context headers where they fit. Best effort: a file
     * whose summary fails is indexed without one. The model calls are billed to your
     * account through the instance's AI Gateway. Changing this triggers a full
     * re-index. Defaults to false.
     */
    file_summary?: boolean;

    /**
     * Tokenizer used for keyword search indexing. porter provides word-level
     * tokenization with Porter stemming (good for natural language queries). trigram
     * enables character-level substring matching (good for partial matches, code,
     * identifiers). Changing this triggers a full re-index. Defaults to porter.
     */
    keyword_tokenizer?: 'porter' | 'trigram';

    /**
     * Enables OCR ingestion for PDFs and images. Changing this triggers a full
     * re-index. Defaults to false.
     */
    use_ocr?: boolean;
  }

  export interface Metadata {
    created_from_aisearch_wizard?: boolean;

    created_from_emdash_plugin?: Metadata.CreatedFromEmdashPlugin;

    worker_domain?: string;
  }

  export namespace Metadata {
    export interface CreatedFromEmdashPlugin {
      type: 'native' | 'rest';

      version: string;

      [k: string]: unknown;
    }
  }

  export interface PublicEndpointParams {
    authorized_hosts?: Array<string>;

    chat_completions_endpoint?: PublicEndpointParams.ChatCompletionsEndpoint;

    /**
     * Custom domain hostnames that alias this public endpoint. GET and create
     * responses return the current set; on update (PUT) this field is only echoed back
     * when supplied in the request body, otherwise it is null (omit it to leave
     * domains unchanged).
     */
    custom_domains?: Array<string> | null;

    /**
     * When false, the instance is reachable only via a registered custom domain and
     * the default <public_endpoint_id>.search.ai.cloudflare.com host returns 404.
     * Requires at least one custom domain. Defaults to true. public_endpoint_params is
     * replaced wholesale on update, so resend default_domain_enabled on every update
     * to keep the default host off — omitting it resets to true.
     */
    default_domain_enabled?: boolean;

    enabled?: boolean;

    mcp?: PublicEndpointParams.Mcp;

    rate_limit?: PublicEndpointParams.RateLimit;

    search_endpoint?: PublicEndpointParams.SearchEndpoint;
  }

  export namespace PublicEndpointParams {
    export interface ChatCompletionsEndpoint {
      /**
       * Disable chat completions endpoint for this public endpoint.
       */
      disabled?: boolean;
    }

    export interface Mcp {
      description?: string;

      /**
       * Disable MCP endpoint for this public endpoint.
       */
      disabled?: boolean;
    }

    export interface RateLimit {
      period_ms?: number;

      requests?: number;

      technique?: 'fixed' | 'sliding';
    }

    export interface SearchEndpoint {
      /**
       * Disable search endpoint for this public endpoint.
       */
      disabled?: boolean;
    }
  }

  export interface RetrievalOptions {
    /**
     * Metadata fields to boost search results by. Each entry specifies a metadata
     * field and an optional direction. Direction defaults to 'asc' for
     * numeric/datetime fields and 'exists' for text/boolean fields. Fields must match
     * 'timestamp' or a defined custom_metadata field.
     */
    boost_by?: Array<RetrievalOptions.BoostBy>;

    /**
     * Controls which documents become candidates for BM25 scoring. 'and' restricts
     * candidates to documents containing all query terms; 'or' includes any document
     * containing at least one term and ranks results according to BM25 relevance. When
     * omitted on an update, the existing stored value stays unchanged; when never set,
     * search falls back to 'and'.
     */
    keyword_match_mode?: 'and' | 'or';
  }

  export namespace RetrievalOptions {
    export interface BoostBy {
      /**
       * Metadata field name to boost by. Use 'timestamp' for document freshness, or any
       * custom_metadata field. Numeric and datetime fields support all four directions
       * (asc, desc, exists, not_exists); text/boolean fields only support
       * exists/not_exists.
       */
      field: string;

      /**
       * Boost direction. 'desc' = higher values rank higher (e.g. newer timestamps).
       * 'asc' = lower values rank higher. 'exists' = boost chunks that have the field.
       * 'not_exists' = boost chunks that lack the field. Optional — defaults to 'asc'
       * for numeric/datetime fields, 'exists' for text/boolean fields.
       */
      direction?: 'asc' | 'desc' | 'exists' | 'not_exists';
    }
  }

  export interface SourceParams {
    /**
     * D1 source configuration. Required when creating a d1 instance and ignored for
     * other types. For d1, include_items and exclude_items match each row's item key,
     * `<id>.md`; a submitted source_params replaces both lists (an omitted list is
     * cleared), so omit source_params to keep them.
     */
    d1?: SourceParams.D1;

    /**
     * List of path patterns to exclude. Uses micromatch glob syntax: \* matches within
     * a path segment, ** matches across path segments (e.g., /admin/** matches
     * /admin/users and /admin/settings/advanced). Most accounts have a limit of 10
     * rules; contact support to raise it.
     */
    exclude_items?: Array<string>;

    /**
     * List of path patterns to include. Uses micromatch glob syntax: \* matches within
     * a path segment, ** matches across path segments (e.g., /blog/** matches
     * /blog/post and /blog/2024/post). Most accounts have a limit of 10 rules; contact
     * support to raise it.
     */
    include_items?: Array<string>;

    prefix?: string;

    r2_jurisdiction?: string;

    web_crawler?: SourceParams.WebCrawler;
  }

  export namespace SourceParams {
    /**
     * D1 source configuration. Required when creating a d1 instance and ignored for
     * other types. For d1, include_items and exclude_items match each row's item key,
     * `<id>.md`; a submitted source_params replaces both lists (an omitted list is
     * cleared), so omit source_params to keep them.
     */
    export interface D1 {
      /**
       * Read-only SELECT query run against the D1 database. It must return an `id`
       * column that uniquely identifies each row. Columns named `title` and `content`
       * set the document title and body, and up to 5 `meta_*` columns become filterable
       * custom metadata; any other column is indexed as a labelled field. Every sync
       * reads the full result, up to 100,000 rows, with the instance's token, and those
       * reads count against your D1 usage. Leading and trailing whitespace is trimmed
       * before the query is stored.
       */
      query: string;

      /**
       * How each row is rendered into the indexed document: labelled renders the title,
       * the labelled fields, then the content; content_only renders the title and
       * content (labelled fields only when there is no content); key_value renders every
       * column as name: value; json renders every column as a JSON object.
       */
      template?: 'labelled' | 'content_only' | 'key_value' | 'json';
    }

    export interface WebCrawler {
      /**
       * Options for parse_type 'discover', where Browser Run discovers URLs through link
       * following and sitemaps. Ignored for 'sitemap'.
       */
      discover_options?: WebCrawler.DiscoverOptions;

      parse_options?: WebCrawler.ParseOptions;

      /**
       * How the crawler finds URLs. 'sitemap' reads XML sitemaps; 'discover' follows
       * links recursively and requires the source to belong to a Verified zone on this
       * account.
       */
      parse_type?: 'sitemap' | 'discover';
    }

    export namespace WebCrawler {
      /**
       * Options for parse_type 'discover', where Browser Run discovers URLs through link
       * following and sitemaps. Ignored for 'sitemap'.
       */
      export interface DiscoverOptions {
        /**
         * Maximum link-follow depth from the seed URL.
         */
        depth?: number;

        /**
         * Follow links that point outside the source domain. Must stay `false` because
         * discover crawls only cover the zone you own.
         */
        include_external_links?: boolean;

        /**
         * Follow links to subdomains of the source host.
         */
        include_subdomains?: boolean;

        /**
         * Maximum number of pages to crawl (1-100000).
         */
        limit?: number;

        /**
         * Maximum content age in seconds to accept (0–604800).
         */
        max_age?: number;

        /**
         * Where the crawler looks for URLs: 'sitemaps' reads sitemap XML only, 'links'
         * follows page links only, 'all' does both.
         */
        source?: 'all' | 'sitemaps' | 'links';
      }

      export interface ParseOptions {
        /**
         * Page load event Browser Rendering waits for before capturing content. Defaults
         * to `networkidle2` when omitted. Use `load` or `domcontentloaded` for pages that
         * keep network connections open and never reach network idle. Ignored when
         * `use_browser_rendering` is false.
         */
        browser_rendering_wait_until?: 'load' | 'domcontentloaded' | 'networkidle0' | 'networkidle2';

        /**
         * List of path-to-selector mappings for extracting specific content from crawled
         * pages. Each entry pairs a URL glob pattern with a CSS selector. The first
         * matching path wins. The crawler stores and indexes only the matched HTML
         * fragment. Omit the field to disable content selection; the API rejects empty
         * arrays.
         */
        content_selector?: Array<ParseOptions.ContentSelector>;

        /**
         * Up to 5 custom HTTP headers sent with each crawl request. Names must use
         * RFC-7230 token characters, excluding spaces, colons, and control characters.
         * Values must use HTAB and printable ASCII only, excluding CR and LF.
         */
        include_headers?: { [key: string]: string };

        include_images?: boolean;

        /**
         * List of specific sitemap URLs to use for crawling. Only valid when parse_type is
         * 'sitemap'.
         */
        specific_sitemaps?: Array<string>;

        use_browser_rendering?: boolean;
      }

      export namespace ParseOptions {
        export interface ContentSelector {
          /**
           * Glob pattern to match against the page URL path. Uses standard glob syntax: \*
           * matches within a segment, \*\* crosses directories.
           */
          path: string;

          /**
           * CSS selector to extract content from pages matching the path pattern. Disallowed
           * characters: ;, `, $, {, }, \. Must target a single element; if multiple elements
           * match, the crawler ignores the selector and uses the full page.
           */
          selector: string;
        }
      }
    }
  }
}

export interface InstanceUpdateResponse {
  /**
   * AI Search instance ID. Lowercase alphanumeric, hyphens, and underscores.
   */
  id: string;

  created_at: string;

  modified_at: string;

  ai_gateway_id?: string | null;

  /**
   * A Workers AI model ID or an AI Gateway model ID compatible with the OpenAI Chat
   * Completions API. An empty string uses the configured or default model.
   */
  ai_search_model?: string | null;

  cache?: boolean;

  cache_threshold?: 'super_strict_match' | 'close_enough' | 'flexible_friend' | 'anything_goes';

  /**
   * Cache entry TTL in seconds. Allowed values: 600 (10min), 1800 (30min), 3600
   * (1h), 7200 (2h), 21600 (6h), 43200 (12h), 86400 (24h), 172800 (48h), 259200
   * (72h), 518400 (6d).
   */
  cache_ttl?: 600 | 1800 | 3600 | 7200 | 21600 | 43200 | 86400 | 172800 | 259200 | 518400;

  chunk_overlap?: number;

  chunk_size?: number;

  created_by?: string | null;

  custom_metadata?: Array<InstanceUpdateResponse.CustomMetadata>;

  embedding_model?: string | null;

  enable?: boolean;

  engine_version?: number;

  fusion_method?: 'max' | 'rrf';

  /**
   * @deprecated Deprecated — use index_method instead. Defaults to true for new
   * instances; set false to create a vector-only instance.
   */
  hybrid_search_enabled?: boolean;

  /**
   * Controls which storage backends indexing uses. Defaults to vector and keyword
   * indexing for new instances. When set, both vector and keyword are required.
   */
  index_method?: InstanceUpdateResponse.IndexMethod;

  indexing_options?: InstanceUpdateResponse.IndexingOptions | null;

  last_activity?: string | null;

  max_num_results?: number;

  metadata?: InstanceUpdateResponse.Metadata;

  modified_by?: string | null;

  namespace?: string | null;

  paused?: boolean;

  public_endpoint_id?: string | null;

  public_endpoint_params?: InstanceUpdateResponse.PublicEndpointParams;

  reranking?: boolean;

  reranking_model?: string | null;

  retrieval_options?: InstanceUpdateResponse.RetrievalOptions | null;

  /**
   * A Workers AI model ID or an AI Gateway model ID compatible with the OpenAI Chat
   * Completions API. An empty string uses the configured or default model.
   */
  rewrite_model?: string | null;

  rewrite_query?: boolean;

  /**
   * Minimum similarity score a chunk must reach to be returned. Defaults to 0.4.
   */
  score_threshold?: number;

  /**
   * The R2 bucket name for r2, the website URL for web-crawler, or the D1 database
   * ID (UUID) for d1. A d1 instance also requires token_id, and the token needs D1
   * Read permission. The d1 database cannot be changed after creation.
   */
  source?: string | null;

  source_params?: InstanceUpdateResponse.SourceParams | null;

  status?: string;

  /**
   * Interval between automatic syncs, in seconds. Allowed values: 900 (15min), 1800
   * (30min), 3600 (1h), 7200 (2h), 14400 (4h), 21600 (6h), 43200 (12h), 86400 (24h).
   * Defaults to 86400 (24h).
   */
  sync_interval?: 900 | 1800 | 3600 | 7200 | 14400 | 21600 | 43200 | 86400;

  token_id?: string;

  /**
   * Source type. When omitted or null with a non-blank source, HTTP(S) URLs infer
   * web-crawler and existing R2 bucket names infer r2. A missing or blank source
   * without a type uses managed upload-only storage. d1 is never inferred; it
   * indexes the rows returned by source_params.d1.query.
   */
  type?: 'r2' | 'web-crawler' | 'd1' | null;
}

export namespace InstanceUpdateResponse {
  export interface CustomMetadata {
    data_type: 'text' | 'number' | 'boolean' | 'datetime';

    field_name: string;
  }

  /**
   * Controls which storage backends indexing uses. Defaults to vector and keyword
   * indexing for new instances. When set, both vector and keyword are required.
   */
  export interface IndexMethod {
    /**
     * Enable keyword (BM25) storage backend.
     */
    keyword: boolean;

    /**
     * Enable vector (embedding) storage backend.
     */
    vector: boolean;
  }

  export interface IndexingOptions {
    /**
     * Generates a per-file summary, topics, and keywords during indexing for text
     * files and media transcripts of at least three chunks. The summary and keywords
     * are stored as the item's context metadata (a context you set is kept), and the
     * topics are added to chunk context headers where they fit. Best effort: a file
     * whose summary fails is indexed without one. The model calls are billed to your
     * account through the instance's AI Gateway. Changing this triggers a full
     * re-index. Defaults to false.
     */
    file_summary?: boolean;

    /**
     * Tokenizer used for keyword search indexing. porter provides word-level
     * tokenization with Porter stemming (good for natural language queries). trigram
     * enables character-level substring matching (good for partial matches, code,
     * identifiers). Changing this triggers a full re-index. Defaults to porter.
     */
    keyword_tokenizer?: 'porter' | 'trigram';

    /**
     * Enables OCR ingestion for PDFs and images. Changing this triggers a full
     * re-index. Defaults to false.
     */
    use_ocr?: boolean;
  }

  export interface Metadata {
    created_from_aisearch_wizard?: boolean;

    created_from_emdash_plugin?: Metadata.CreatedFromEmdashPlugin;

    worker_domain?: string;
  }

  export namespace Metadata {
    export interface CreatedFromEmdashPlugin {
      type: 'native' | 'rest';

      version: string;

      [k: string]: unknown;
    }
  }

  export interface PublicEndpointParams {
    authorized_hosts?: Array<string>;

    chat_completions_endpoint?: PublicEndpointParams.ChatCompletionsEndpoint;

    /**
     * Custom domain hostnames that alias this public endpoint. GET and create
     * responses return the current set; on update (PUT) this field is only echoed back
     * when supplied in the request body, otherwise it is null (omit it to leave
     * domains unchanged).
     */
    custom_domains?: Array<string> | null;

    /**
     * When false, the instance is reachable only via a registered custom domain and
     * the default <public_endpoint_id>.search.ai.cloudflare.com host returns 404.
     * Requires at least one custom domain. Defaults to true. public_endpoint_params is
     * replaced wholesale on update, so resend default_domain_enabled on every update
     * to keep the default host off — omitting it resets to true.
     */
    default_domain_enabled?: boolean;

    enabled?: boolean;

    mcp?: PublicEndpointParams.Mcp;

    rate_limit?: PublicEndpointParams.RateLimit;

    search_endpoint?: PublicEndpointParams.SearchEndpoint;
  }

  export namespace PublicEndpointParams {
    export interface ChatCompletionsEndpoint {
      /**
       * Disable chat completions endpoint for this public endpoint.
       */
      disabled?: boolean;
    }

    export interface Mcp {
      description?: string;

      /**
       * Disable MCP endpoint for this public endpoint.
       */
      disabled?: boolean;
    }

    export interface RateLimit {
      period_ms?: number;

      requests?: number;

      technique?: 'fixed' | 'sliding';
    }

    export interface SearchEndpoint {
      /**
       * Disable search endpoint for this public endpoint.
       */
      disabled?: boolean;
    }
  }

  export interface RetrievalOptions {
    /**
     * Metadata fields to boost search results by. Each entry specifies a metadata
     * field and an optional direction. Direction defaults to 'asc' for
     * numeric/datetime fields and 'exists' for text/boolean fields. Fields must match
     * 'timestamp' or a defined custom_metadata field.
     */
    boost_by?: Array<RetrievalOptions.BoostBy>;

    /**
     * Controls which documents become candidates for BM25 scoring. 'and' restricts
     * candidates to documents containing all query terms; 'or' includes any document
     * containing at least one term and ranks results according to BM25 relevance. When
     * omitted on an update, the existing stored value stays unchanged; when never set,
     * search falls back to 'and'.
     */
    keyword_match_mode?: 'and' | 'or';
  }

  export namespace RetrievalOptions {
    export interface BoostBy {
      /**
       * Metadata field name to boost by. Use 'timestamp' for document freshness, or any
       * custom_metadata field. Numeric and datetime fields support all four directions
       * (asc, desc, exists, not_exists); text/boolean fields only support
       * exists/not_exists.
       */
      field: string;

      /**
       * Boost direction. 'desc' = higher values rank higher (e.g. newer timestamps).
       * 'asc' = lower values rank higher. 'exists' = boost chunks that have the field.
       * 'not_exists' = boost chunks that lack the field. Optional — defaults to 'asc'
       * for numeric/datetime fields, 'exists' for text/boolean fields.
       */
      direction?: 'asc' | 'desc' | 'exists' | 'not_exists';
    }
  }

  export interface SourceParams {
    /**
     * D1 source configuration. Required when creating a d1 instance and ignored for
     * other types. For d1, include_items and exclude_items match each row's item key,
     * `<id>.md`; a submitted source_params replaces both lists (an omitted list is
     * cleared), so omit source_params to keep them.
     */
    d1?: SourceParams.D1;

    /**
     * List of path patterns to exclude. Uses micromatch glob syntax: \* matches within
     * a path segment, ** matches across path segments (e.g., /admin/** matches
     * /admin/users and /admin/settings/advanced). Most accounts have a limit of 10
     * rules; contact support to raise it.
     */
    exclude_items?: Array<string>;

    /**
     * List of path patterns to include. Uses micromatch glob syntax: \* matches within
     * a path segment, ** matches across path segments (e.g., /blog/** matches
     * /blog/post and /blog/2024/post). Most accounts have a limit of 10 rules; contact
     * support to raise it.
     */
    include_items?: Array<string>;

    prefix?: string;

    r2_jurisdiction?: string;

    web_crawler?: SourceParams.WebCrawler;
  }

  export namespace SourceParams {
    /**
     * D1 source configuration. Required when creating a d1 instance and ignored for
     * other types. For d1, include_items and exclude_items match each row's item key,
     * `<id>.md`; a submitted source_params replaces both lists (an omitted list is
     * cleared), so omit source_params to keep them.
     */
    export interface D1 {
      /**
       * Read-only SELECT query run against the D1 database. It must return an `id`
       * column that uniquely identifies each row. Columns named `title` and `content`
       * set the document title and body, and up to 5 `meta_*` columns become filterable
       * custom metadata; any other column is indexed as a labelled field. Every sync
       * reads the full result, up to 100,000 rows, with the instance's token, and those
       * reads count against your D1 usage. Leading and trailing whitespace is trimmed
       * before the query is stored.
       */
      query: string;

      /**
       * How each row is rendered into the indexed document: labelled renders the title,
       * the labelled fields, then the content; content_only renders the title and
       * content (labelled fields only when there is no content); key_value renders every
       * column as name: value; json renders every column as a JSON object.
       */
      template?: 'labelled' | 'content_only' | 'key_value' | 'json';
    }

    export interface WebCrawler {
      /**
       * Options for parse_type 'discover', where Browser Run discovers URLs through link
       * following and sitemaps. Ignored for 'sitemap'.
       */
      discover_options?: WebCrawler.DiscoverOptions;

      parse_options?: WebCrawler.ParseOptions;

      /**
       * How the crawler finds URLs. 'sitemap' reads XML sitemaps; 'discover' follows
       * links recursively and requires the source to belong to a Verified zone on this
       * account.
       */
      parse_type?: 'sitemap' | 'discover';
    }

    export namespace WebCrawler {
      /**
       * Options for parse_type 'discover', where Browser Run discovers URLs through link
       * following and sitemaps. Ignored for 'sitemap'.
       */
      export interface DiscoverOptions {
        /**
         * Maximum link-follow depth from the seed URL.
         */
        depth?: number;

        /**
         * Follow links that point outside the source domain. Must stay `false` because
         * discover crawls only cover the zone you own.
         */
        include_external_links?: boolean;

        /**
         * Follow links to subdomains of the source host.
         */
        include_subdomains?: boolean;

        /**
         * Maximum number of pages to crawl (1-100000).
         */
        limit?: number;

        /**
         * Maximum content age in seconds to accept (0–604800).
         */
        max_age?: number;

        /**
         * Where the crawler looks for URLs: 'sitemaps' reads sitemap XML only, 'links'
         * follows page links only, 'all' does both.
         */
        source?: 'all' | 'sitemaps' | 'links';
      }

      export interface ParseOptions {
        /**
         * Page load event Browser Rendering waits for before capturing content. Defaults
         * to `networkidle2` when omitted. Use `load` or `domcontentloaded` for pages that
         * keep network connections open and never reach network idle. Ignored when
         * `use_browser_rendering` is false.
         */
        browser_rendering_wait_until?: 'load' | 'domcontentloaded' | 'networkidle0' | 'networkidle2';

        /**
         * List of path-to-selector mappings for extracting specific content from crawled
         * pages. Each entry pairs a URL glob pattern with a CSS selector. The first
         * matching path wins. The crawler stores and indexes only the matched HTML
         * fragment. Omit the field to disable content selection; the API rejects empty
         * arrays.
         */
        content_selector?: Array<ParseOptions.ContentSelector>;

        /**
         * Up to 5 custom HTTP headers sent with each crawl request. Names must use
         * RFC-7230 token characters, excluding spaces, colons, and control characters.
         * Values must use HTAB and printable ASCII only, excluding CR and LF.
         */
        include_headers?: { [key: string]: string };

        include_images?: boolean;

        /**
         * List of specific sitemap URLs to use for crawling. Only valid when parse_type is
         * 'sitemap'.
         */
        specific_sitemaps?: Array<string>;

        use_browser_rendering?: boolean;
      }

      export namespace ParseOptions {
        export interface ContentSelector {
          /**
           * Glob pattern to match against the page URL path. Uses standard glob syntax: \*
           * matches within a segment, \*\* crosses directories.
           */
          path: string;

          /**
           * CSS selector to extract content from pages matching the path pattern. Disallowed
           * characters: ;, `, $, {, }, \. Must target a single element; if multiple elements
           * match, the crawler ignores the selector and uses the full page.
           */
          selector: string;
        }
      }
    }
  }
}

export interface InstanceListResponse {
  id: string;

  ai_gateway_id: string | null;

  ai_search_model: string | null;

  cache: boolean;

  cache_threshold: 'super_strict_match' | 'close_enough' | 'flexible_friend' | 'anything_goes' | null;

  cache_ttl: 600 | 1800 | 3600 | 7200 | 21600 | 43200 | 86400 | 172800 | 259200 | 518400;

  chunk: boolean;

  chunk_overlap: number | null;

  chunk_size: number | null;

  created_at: string;

  created_by: string | null;

  custom_metadata: Array<InstanceListResponse.CustomMetadata> | null;

  embedding_model: string | null;

  enable: boolean;

  engine_version: number;

  fusion_method: 'max' | 'rrf';

  hybrid_search_enabled: boolean;

  index_method: InstanceListResponse.IndexMethod;

  indexing_options: InstanceListResponse.IndexingOptions | null;

  last_activity: string | null;

  max_num_results: number | null;

  metadata: InstanceListResponse.Metadata | null;

  modified_at: string;

  modified_by: string | null;

  namespace: string;

  paused: boolean;

  public_endpoint_id: string | null;

  public_endpoint_params: InstanceListResponse.PublicEndpointParams | null;

  reranking: boolean;

  reranking_model: string | null;

  retrieval_options: InstanceListResponse.RetrievalOptions | null;

  rewrite_model: string | null;

  rewrite_query: boolean;

  score_threshold: number | null;

  source: string | null;

  source_params: InstanceListResponse.SourceParams | null;

  status: string;

  /**
   * @deprecated Deprecated and ignored during indexing and search; changing it still
   * re-indexes existing files on the next sync. Use indexing_options.file_summary
   * instead.
   */
  summarization: boolean;

  /**
   * @deprecated Deprecated and ignored during indexing and search; changing it still
   * re-indexes existing files on the next sync. Use indexing_options.file_summary
   * instead.
   */
  summarization_model: string | null;

  sync_interval: 900 | 1800 | 3600 | 7200 | 14400 | 21600 | 43200 | 86400;

  system_prompt_ai_search: string | null;

  /**
   * @deprecated Deprecated and has no effect. Use indexing_options.file_summary
   * instead.
   */
  system_prompt_index_summarization: string | null;

  system_prompt_rewrite_query: string | null;

  token_id: string | null;

  type: 'r2' | 'web-crawler' | 'd1' | null;
}

export namespace InstanceListResponse {
  export interface CustomMetadata {
    data_type: 'text' | 'number' | 'boolean' | 'datetime';

    field_name: string;
  }

  export interface IndexMethod {
    keyword: boolean;

    vector: boolean;

    [k: string]: unknown;
  }

  export interface IndexingOptions {
    /**
     * Generates a per-file summary, topics, and keywords during indexing for text
     * files and media transcripts of at least three chunks. The summary and keywords
     * are stored as the item's context metadata (a context you set is kept), and the
     * topics are added to chunk context headers where they fit. Best effort: a file
     * whose summary fails is indexed without one. The model calls are billed to your
     * account through the instance's AI Gateway. Changing this triggers a full
     * re-index. Defaults to false.
     */
    file_summary?: boolean;

    keyword_tokenizer?: 'porter' | 'trigram';

    use_ocr?: boolean;

    [k: string]: unknown;
  }

  export interface Metadata {
    created_from_aisearch_wizard?: boolean;

    created_from_emdash_plugin?: Metadata.CreatedFromEmdashPlugin;

    worker_domain?: string;

    [k: string]: unknown;
  }

  export namespace Metadata {
    export interface CreatedFromEmdashPlugin {
      type: 'native' | 'rest';

      version: string;

      [k: string]: unknown;
    }
  }

  export interface PublicEndpointParams {
    authorized_hosts?: Array<string>;

    chat_completions_endpoint?: PublicEndpointParams.ChatCompletionsEndpoint;

    custom_domains?: Array<string> | null;

    default_domain_enabled?: boolean;

    enabled?: boolean;

    mcp?: PublicEndpointParams.Mcp;

    rate_limit?: PublicEndpointParams.RateLimit;

    search_endpoint?: PublicEndpointParams.SearchEndpoint;

    [k: string]: unknown;
  }

  export namespace PublicEndpointParams {
    export interface ChatCompletionsEndpoint {
      disabled?: boolean;

      [k: string]: unknown;
    }

    export interface Mcp {
      description?: string;

      disabled?: boolean;

      [k: string]: unknown;
    }

    export interface RateLimit {
      period_ms?: number;

      requests?: number;

      technique?: 'fixed' | 'sliding';

      [k: string]: unknown;
    }

    export interface SearchEndpoint {
      disabled?: boolean;

      [k: string]: unknown;
    }
  }

  export interface RetrievalOptions {
    boost_by?: Array<RetrievalOptions.BoostBy>;

    keyword_match_mode?: 'and' | 'or';

    [k: string]: unknown;
  }

  export namespace RetrievalOptions {
    export interface BoostBy {
      field: string;

      dataType?: 'number' | 'datetime' | 'text' | 'boolean';

      direction?: 'asc' | 'desc' | 'exists' | 'not_exists';

      [k: string]: unknown;
    }
  }

  export interface SourceParams {
    /**
     * D1 source configuration of a d1 instance.
     */
    d1?: SourceParams.D1;

    exclude_items?: Array<string>;

    include_items?: Array<string>;

    prefix?: string;

    r2_jurisdiction?: string;

    web_crawler?: SourceParams.WebCrawler;

    [k: string]: unknown;
  }

  export namespace SourceParams {
    /**
     * D1 source configuration of a d1 instance.
     */
    export interface D1 {
      /**
       * Read-only SELECT query run against the D1 database. It must return an `id`
       * column that uniquely identifies each row. Columns named `title` and `content`
       * set the document title and body, and up to 5 `meta_*` columns become filterable
       * custom metadata; any other column is indexed as a labelled field. Every sync
       * reads the full result, up to 100,000 rows, with the instance's token, and those
       * reads count against your D1 usage. Leading and trailing whitespace is trimmed
       * before the query is stored.
       */
      query?: string;

      /**
       * How each row is rendered into the indexed document: labelled renders the title,
       * the labelled fields, then the content; content_only renders the title and
       * content (labelled fields only when there is no content); key_value renders every
       * column as name: value; json renders every column as a JSON object.
       */
      template?: string;

      [k: string]: unknown;
    }

    export interface WebCrawler {
      discover_options?: WebCrawler.DiscoverOptions;

      parse_options?: WebCrawler.ParseOptions;

      parse_type?: 'sitemap' | 'discover';

      [k: string]: unknown;
    }

    export namespace WebCrawler {
      export interface DiscoverOptions {
        depth?: number;

        include_external_links?: boolean;

        include_subdomains?: boolean;

        /**
         * Maximum number of pages to crawl. New values have a maximum of 100000; instances
         * configured before that cap may report a higher stored value, which the crawler
         * clamps at run time.
         */
        limit?: number;

        max_age?: number;

        source?: 'all' | 'sitemaps' | 'links';

        [k: string]: unknown;
      }

      export interface ParseOptions {
        browser_rendering_wait_until?: 'load' | 'domcontentloaded' | 'networkidle0' | 'networkidle2';

        content_selector?: Array<ParseOptions.ContentSelector>;

        include_headers?: { [key: string]: string };

        include_images?: boolean;

        specific_sitemaps?: Array<string>;

        use_browser_rendering?: boolean;

        [k: string]: unknown;
      }

      export namespace ParseOptions {
        export interface ContentSelector {
          path: string;

          selector: string;

          [k: string]: unknown;
        }
      }
    }
  }
}

export interface InstanceDeleteResponse {
  /**
   * AI Search instance ID. Lowercase alphanumeric, hyphens, and underscores.
   */
  id: string;

  created_at: string;

  modified_at: string;

  ai_gateway_id?: string | null;

  /**
   * A Workers AI model ID or an AI Gateway model ID compatible with the OpenAI Chat
   * Completions API. An empty string uses the configured or default model.
   */
  ai_search_model?: string | null;

  cache?: boolean;

  cache_threshold?: 'super_strict_match' | 'close_enough' | 'flexible_friend' | 'anything_goes';

  /**
   * Cache entry TTL in seconds. Allowed values: 600 (10min), 1800 (30min), 3600
   * (1h), 7200 (2h), 21600 (6h), 43200 (12h), 86400 (24h), 172800 (48h), 259200
   * (72h), 518400 (6d).
   */
  cache_ttl?: 600 | 1800 | 3600 | 7200 | 21600 | 43200 | 86400 | 172800 | 259200 | 518400;

  chunk_overlap?: number;

  chunk_size?: number;

  created_by?: string | null;

  custom_metadata?: Array<InstanceDeleteResponse.CustomMetadata>;

  embedding_model?: string | null;

  enable?: boolean;

  engine_version?: number;

  fusion_method?: 'max' | 'rrf';

  /**
   * @deprecated Deprecated — use index_method instead. Defaults to true for new
   * instances; set false to create a vector-only instance.
   */
  hybrid_search_enabled?: boolean;

  /**
   * Controls which storage backends indexing uses. Defaults to vector and keyword
   * indexing for new instances. When set, both vector and keyword are required.
   */
  index_method?: InstanceDeleteResponse.IndexMethod;

  indexing_options?: InstanceDeleteResponse.IndexingOptions | null;

  last_activity?: string | null;

  max_num_results?: number;

  metadata?: InstanceDeleteResponse.Metadata;

  modified_by?: string | null;

  namespace?: string | null;

  paused?: boolean;

  public_endpoint_id?: string | null;

  public_endpoint_params?: InstanceDeleteResponse.PublicEndpointParams;

  reranking?: boolean;

  reranking_model?: string | null;

  retrieval_options?: InstanceDeleteResponse.RetrievalOptions | null;

  /**
   * A Workers AI model ID or an AI Gateway model ID compatible with the OpenAI Chat
   * Completions API. An empty string uses the configured or default model.
   */
  rewrite_model?: string | null;

  rewrite_query?: boolean;

  /**
   * Minimum similarity score a chunk must reach to be returned. Defaults to 0.4.
   */
  score_threshold?: number;

  /**
   * The R2 bucket name for r2, the website URL for web-crawler, or the D1 database
   * ID (UUID) for d1. A d1 instance also requires token_id, and the token needs D1
   * Read permission. The d1 database cannot be changed after creation.
   */
  source?: string | null;

  source_params?: InstanceDeleteResponse.SourceParams | null;

  status?: string;

  /**
   * Interval between automatic syncs, in seconds. Allowed values: 900 (15min), 1800
   * (30min), 3600 (1h), 7200 (2h), 14400 (4h), 21600 (6h), 43200 (12h), 86400 (24h).
   * Defaults to 86400 (24h).
   */
  sync_interval?: 900 | 1800 | 3600 | 7200 | 14400 | 21600 | 43200 | 86400;

  token_id?: string;

  /**
   * Source type. When omitted or null with a non-blank source, HTTP(S) URLs infer
   * web-crawler and existing R2 bucket names infer r2. A missing or blank source
   * without a type uses managed upload-only storage. d1 is never inferred; it
   * indexes the rows returned by source_params.d1.query.
   */
  type?: 'r2' | 'web-crawler' | 'd1' | null;
}

export namespace InstanceDeleteResponse {
  export interface CustomMetadata {
    data_type: 'text' | 'number' | 'boolean' | 'datetime';

    field_name: string;
  }

  /**
   * Controls which storage backends indexing uses. Defaults to vector and keyword
   * indexing for new instances. When set, both vector and keyword are required.
   */
  export interface IndexMethod {
    /**
     * Enable keyword (BM25) storage backend.
     */
    keyword: boolean;

    /**
     * Enable vector (embedding) storage backend.
     */
    vector: boolean;
  }

  export interface IndexingOptions {
    /**
     * Generates a per-file summary, topics, and keywords during indexing for text
     * files and media transcripts of at least three chunks. The summary and keywords
     * are stored as the item's context metadata (a context you set is kept), and the
     * topics are added to chunk context headers where they fit. Best effort: a file
     * whose summary fails is indexed without one. The model calls are billed to your
     * account through the instance's AI Gateway. Changing this triggers a full
     * re-index. Defaults to false.
     */
    file_summary?: boolean;

    /**
     * Tokenizer used for keyword search indexing. porter provides word-level
     * tokenization with Porter stemming (good for natural language queries). trigram
     * enables character-level substring matching (good for partial matches, code,
     * identifiers). Changing this triggers a full re-index. Defaults to porter.
     */
    keyword_tokenizer?: 'porter' | 'trigram';

    /**
     * Enables OCR ingestion for PDFs and images. Changing this triggers a full
     * re-index. Defaults to false.
     */
    use_ocr?: boolean;
  }

  export interface Metadata {
    created_from_aisearch_wizard?: boolean;

    created_from_emdash_plugin?: Metadata.CreatedFromEmdashPlugin;

    worker_domain?: string;
  }

  export namespace Metadata {
    export interface CreatedFromEmdashPlugin {
      type: 'native' | 'rest';

      version: string;

      [k: string]: unknown;
    }
  }

  export interface PublicEndpointParams {
    authorized_hosts?: Array<string>;

    chat_completions_endpoint?: PublicEndpointParams.ChatCompletionsEndpoint;

    /**
     * Custom domain hostnames that alias this public endpoint. GET and create
     * responses return the current set; on update (PUT) this field is only echoed back
     * when supplied in the request body, otherwise it is null (omit it to leave
     * domains unchanged).
     */
    custom_domains?: Array<string> | null;

    /**
     * When false, the instance is reachable only via a registered custom domain and
     * the default <public_endpoint_id>.search.ai.cloudflare.com host returns 404.
     * Requires at least one custom domain. Defaults to true. public_endpoint_params is
     * replaced wholesale on update, so resend default_domain_enabled on every update
     * to keep the default host off — omitting it resets to true.
     */
    default_domain_enabled?: boolean;

    enabled?: boolean;

    mcp?: PublicEndpointParams.Mcp;

    rate_limit?: PublicEndpointParams.RateLimit;

    search_endpoint?: PublicEndpointParams.SearchEndpoint;
  }

  export namespace PublicEndpointParams {
    export interface ChatCompletionsEndpoint {
      /**
       * Disable chat completions endpoint for this public endpoint.
       */
      disabled?: boolean;
    }

    export interface Mcp {
      description?: string;

      /**
       * Disable MCP endpoint for this public endpoint.
       */
      disabled?: boolean;
    }

    export interface RateLimit {
      period_ms?: number;

      requests?: number;

      technique?: 'fixed' | 'sliding';
    }

    export interface SearchEndpoint {
      /**
       * Disable search endpoint for this public endpoint.
       */
      disabled?: boolean;
    }
  }

  export interface RetrievalOptions {
    /**
     * Metadata fields to boost search results by. Each entry specifies a metadata
     * field and an optional direction. Direction defaults to 'asc' for
     * numeric/datetime fields and 'exists' for text/boolean fields. Fields must match
     * 'timestamp' or a defined custom_metadata field.
     */
    boost_by?: Array<RetrievalOptions.BoostBy>;

    /**
     * Controls which documents become candidates for BM25 scoring. 'and' restricts
     * candidates to documents containing all query terms; 'or' includes any document
     * containing at least one term and ranks results according to BM25 relevance. When
     * omitted on an update, the existing stored value stays unchanged; when never set,
     * search falls back to 'and'.
     */
    keyword_match_mode?: 'and' | 'or';
  }

  export namespace RetrievalOptions {
    export interface BoostBy {
      /**
       * Metadata field name to boost by. Use 'timestamp' for document freshness, or any
       * custom_metadata field. Numeric and datetime fields support all four directions
       * (asc, desc, exists, not_exists); text/boolean fields only support
       * exists/not_exists.
       */
      field: string;

      /**
       * Boost direction. 'desc' = higher values rank higher (e.g. newer timestamps).
       * 'asc' = lower values rank higher. 'exists' = boost chunks that have the field.
       * 'not_exists' = boost chunks that lack the field. Optional — defaults to 'asc'
       * for numeric/datetime fields, 'exists' for text/boolean fields.
       */
      direction?: 'asc' | 'desc' | 'exists' | 'not_exists';
    }
  }

  export interface SourceParams {
    /**
     * D1 source configuration. Required when creating a d1 instance and ignored for
     * other types. For d1, include_items and exclude_items match each row's item key,
     * `<id>.md`; a submitted source_params replaces both lists (an omitted list is
     * cleared), so omit source_params to keep them.
     */
    d1?: SourceParams.D1;

    /**
     * List of path patterns to exclude. Uses micromatch glob syntax: \* matches within
     * a path segment, ** matches across path segments (e.g., /admin/** matches
     * /admin/users and /admin/settings/advanced). Most accounts have a limit of 10
     * rules; contact support to raise it.
     */
    exclude_items?: Array<string>;

    /**
     * List of path patterns to include. Uses micromatch glob syntax: \* matches within
     * a path segment, ** matches across path segments (e.g., /blog/** matches
     * /blog/post and /blog/2024/post). Most accounts have a limit of 10 rules; contact
     * support to raise it.
     */
    include_items?: Array<string>;

    prefix?: string;

    r2_jurisdiction?: string;

    web_crawler?: SourceParams.WebCrawler;
  }

  export namespace SourceParams {
    /**
     * D1 source configuration. Required when creating a d1 instance and ignored for
     * other types. For d1, include_items and exclude_items match each row's item key,
     * `<id>.md`; a submitted source_params replaces both lists (an omitted list is
     * cleared), so omit source_params to keep them.
     */
    export interface D1 {
      /**
       * Read-only SELECT query run against the D1 database. It must return an `id`
       * column that uniquely identifies each row. Columns named `title` and `content`
       * set the document title and body, and up to 5 `meta_*` columns become filterable
       * custom metadata; any other column is indexed as a labelled field. Every sync
       * reads the full result, up to 100,000 rows, with the instance's token, and those
       * reads count against your D1 usage. Leading and trailing whitespace is trimmed
       * before the query is stored.
       */
      query: string;

      /**
       * How each row is rendered into the indexed document: labelled renders the title,
       * the labelled fields, then the content; content_only renders the title and
       * content (labelled fields only when there is no content); key_value renders every
       * column as name: value; json renders every column as a JSON object.
       */
      template?: 'labelled' | 'content_only' | 'key_value' | 'json';
    }

    export interface WebCrawler {
      /**
       * Options for parse_type 'discover', where Browser Run discovers URLs through link
       * following and sitemaps. Ignored for 'sitemap'.
       */
      discover_options?: WebCrawler.DiscoverOptions;

      parse_options?: WebCrawler.ParseOptions;

      /**
       * How the crawler finds URLs. 'sitemap' reads XML sitemaps; 'discover' follows
       * links recursively and requires the source to belong to a Verified zone on this
       * account.
       */
      parse_type?: 'sitemap' | 'discover';
    }

    export namespace WebCrawler {
      /**
       * Options for parse_type 'discover', where Browser Run discovers URLs through link
       * following and sitemaps. Ignored for 'sitemap'.
       */
      export interface DiscoverOptions {
        /**
         * Maximum link-follow depth from the seed URL.
         */
        depth?: number;

        /**
         * Follow links that point outside the source domain. Must stay `false` because
         * discover crawls only cover the zone you own.
         */
        include_external_links?: boolean;

        /**
         * Follow links to subdomains of the source host.
         */
        include_subdomains?: boolean;

        /**
         * Maximum number of pages to crawl (1-100000).
         */
        limit?: number;

        /**
         * Maximum content age in seconds to accept (0–604800).
         */
        max_age?: number;

        /**
         * Where the crawler looks for URLs: 'sitemaps' reads sitemap XML only, 'links'
         * follows page links only, 'all' does both.
         */
        source?: 'all' | 'sitemaps' | 'links';
      }

      export interface ParseOptions {
        /**
         * Page load event Browser Rendering waits for before capturing content. Defaults
         * to `networkidle2` when omitted. Use `load` or `domcontentloaded` for pages that
         * keep network connections open and never reach network idle. Ignored when
         * `use_browser_rendering` is false.
         */
        browser_rendering_wait_until?: 'load' | 'domcontentloaded' | 'networkidle0' | 'networkidle2';

        /**
         * List of path-to-selector mappings for extracting specific content from crawled
         * pages. Each entry pairs a URL glob pattern with a CSS selector. The first
         * matching path wins. The crawler stores and indexes only the matched HTML
         * fragment. Omit the field to disable content selection; the API rejects empty
         * arrays.
         */
        content_selector?: Array<ParseOptions.ContentSelector>;

        /**
         * Up to 5 custom HTTP headers sent with each crawl request. Names must use
         * RFC-7230 token characters, excluding spaces, colons, and control characters.
         * Values must use HTAB and printable ASCII only, excluding CR and LF.
         */
        include_headers?: { [key: string]: string };

        include_images?: boolean;

        /**
         * List of specific sitemap URLs to use for crawling. Only valid when parse_type is
         * 'sitemap'.
         */
        specific_sitemaps?: Array<string>;

        use_browser_rendering?: boolean;
      }

      export namespace ParseOptions {
        export interface ContentSelector {
          /**
           * Glob pattern to match against the page URL path. Uses standard glob syntax: \*
           * matches within a segment, \*\* crosses directories.
           */
          path: string;

          /**
           * CSS selector to extract content from pages matching the path pattern. Disallowed
           * characters: ;, `, $, {, }, \. Must target a single element; if multiple elements
           * match, the crawler ignores the selector and uses the full page.
           */
          selector: string;
        }
      }
    }
  }
}

export interface InstanceChatCompletionsResponse {
  choices: Array<InstanceChatCompletionsResponse.Choice>;

  chunks: Array<InstanceChatCompletionsResponse.Chunk>;

  id?: string;

  model?: string;

  object?: string;

  [k: string]: unknown;
}

export namespace InstanceChatCompletionsResponse {
  export interface Choice {
    message: Choice.Message;

    index?: number;
  }

  export namespace Choice {
    export interface Message {
      content:
        | string
        | Array<Message.UnionMember0 | Message.UnionMember1 | Message.UnionMember2>
        | string
        | null;

      role: 'system' | 'developer' | 'user' | 'assistant' | 'tool';

      [k: string]: unknown;
    }

    export namespace Message {
      export interface UnionMember0 {
        text: string;

        type: 'text';
      }

      export interface UnionMember1 {
        image_url: UnionMember1.ImageURL;

        type: 'image_url';
      }

      export namespace UnionMember1 {
        export interface ImageURL {
          url: string;
        }
      }

      export interface UnionMember2 {
        file: UnionMember2.File;

        type: 'file';
      }

      export namespace UnionMember2 {
        export interface File {
          filename: string;

          file_data?: string;

          file_id?: string;
        }
      }
    }
  }

  export interface Chunk {
    id: string;

    score: number;

    text: string;

    type: string;

    item?: Chunk.Item;

    /**
     * Audio/video transcript chunks only: end, in milliseconds from the start of the
     * media (whole seconds), of the last transcript section the matched chunk covers.
     * Describes the matched chunk before any context expansion, not the expanded
     * `text`.
     */
    media_end_ms?: number;

    /**
     * Audio/video transcript chunks only: start, in milliseconds from the start of the
     * media (whole seconds), of the transcript section the matched chunk begins in.
     * Describes the matched chunk before any context expansion, not the expanded
     * `text`.
     */
    media_start_ms?: number;

    scoring_details?: Chunk.ScoringDetails;

    /**
     * Audio/video transcript chunks only: type of the source media file. Omitted for
     * all other chunks.
     */
    source_media_type?: 'audio' | 'video';
  }

  export namespace Chunk {
    export interface Item {
      key: string;

      metadata?: { [key: string]: unknown };

      timestamp?: number;
    }

    export interface ScoringDetails {
      fusion_method?: 'rrf' | 'max';

      keyword_rank?: number;

      keyword_score?: number;

      reranking_score?: number;

      vector_rank?: number;

      vector_score?: number;
    }
  }
}

export type InstanceMoveResponse = unknown;

export interface InstanceReadResponse {
  /**
   * AI Search instance ID. Lowercase alphanumeric, hyphens, and underscores.
   */
  id: string;

  created_at: string;

  modified_at: string;

  ai_gateway_id?: string | null;

  /**
   * A Workers AI model ID or an AI Gateway model ID compatible with the OpenAI Chat
   * Completions API. An empty string uses the configured or default model.
   */
  ai_search_model?: string | null;

  cache?: boolean;

  cache_threshold?: 'super_strict_match' | 'close_enough' | 'flexible_friend' | 'anything_goes';

  /**
   * Cache entry TTL in seconds. Allowed values: 600 (10min), 1800 (30min), 3600
   * (1h), 7200 (2h), 21600 (6h), 43200 (12h), 86400 (24h), 172800 (48h), 259200
   * (72h), 518400 (6d).
   */
  cache_ttl?: 600 | 1800 | 3600 | 7200 | 21600 | 43200 | 86400 | 172800 | 259200 | 518400;

  chunk_overlap?: number;

  chunk_size?: number;

  created_by?: string | null;

  custom_metadata?: Array<InstanceReadResponse.CustomMetadata>;

  embedding_model?: string | null;

  enable?: boolean;

  engine_version?: number;

  fusion_method?: 'max' | 'rrf';

  /**
   * @deprecated Deprecated — use index_method instead. Defaults to true for new
   * instances; set false to create a vector-only instance.
   */
  hybrid_search_enabled?: boolean;

  /**
   * Controls which storage backends indexing uses. Defaults to vector and keyword
   * indexing for new instances. When set, both vector and keyword are required.
   */
  index_method?: InstanceReadResponse.IndexMethod;

  indexing_options?: InstanceReadResponse.IndexingOptions | null;

  last_activity?: string | null;

  max_num_results?: number;

  metadata?: InstanceReadResponse.Metadata;

  modified_by?: string | null;

  namespace?: string | null;

  paused?: boolean;

  public_endpoint_id?: string | null;

  public_endpoint_params?: InstanceReadResponse.PublicEndpointParams;

  reranking?: boolean;

  reranking_model?: string | null;

  retrieval_options?: InstanceReadResponse.RetrievalOptions | null;

  /**
   * A Workers AI model ID or an AI Gateway model ID compatible with the OpenAI Chat
   * Completions API. An empty string uses the configured or default model.
   */
  rewrite_model?: string | null;

  rewrite_query?: boolean;

  /**
   * Minimum similarity score a chunk must reach to be returned. Defaults to 0.4.
   */
  score_threshold?: number;

  /**
   * The R2 bucket name for r2, the website URL for web-crawler, or the D1 database
   * ID (UUID) for d1. A d1 instance also requires token_id, and the token needs D1
   * Read permission. The d1 database cannot be changed after creation.
   */
  source?: string | null;

  source_params?: InstanceReadResponse.SourceParams | null;

  status?: string;

  /**
   * Interval between automatic syncs, in seconds. Allowed values: 900 (15min), 1800
   * (30min), 3600 (1h), 7200 (2h), 14400 (4h), 21600 (6h), 43200 (12h), 86400 (24h).
   * Defaults to 86400 (24h).
   */
  sync_interval?: 900 | 1800 | 3600 | 7200 | 14400 | 21600 | 43200 | 86400;

  token_id?: string;

  /**
   * Source type. When omitted or null with a non-blank source, HTTP(S) URLs infer
   * web-crawler and existing R2 bucket names infer r2. A missing or blank source
   * without a type uses managed upload-only storage. d1 is never inferred; it
   * indexes the rows returned by source_params.d1.query.
   */
  type?: 'r2' | 'web-crawler' | 'd1' | null;
}

export namespace InstanceReadResponse {
  export interface CustomMetadata {
    data_type: 'text' | 'number' | 'boolean' | 'datetime';

    field_name: string;
  }

  /**
   * Controls which storage backends indexing uses. Defaults to vector and keyword
   * indexing for new instances. When set, both vector and keyword are required.
   */
  export interface IndexMethod {
    /**
     * Enable keyword (BM25) storage backend.
     */
    keyword: boolean;

    /**
     * Enable vector (embedding) storage backend.
     */
    vector: boolean;
  }

  export interface IndexingOptions {
    /**
     * Generates a per-file summary, topics, and keywords during indexing for text
     * files and media transcripts of at least three chunks. The summary and keywords
     * are stored as the item's context metadata (a context you set is kept), and the
     * topics are added to chunk context headers where they fit. Best effort: a file
     * whose summary fails is indexed without one. The model calls are billed to your
     * account through the instance's AI Gateway. Changing this triggers a full
     * re-index. Defaults to false.
     */
    file_summary?: boolean;

    /**
     * Tokenizer used for keyword search indexing. porter provides word-level
     * tokenization with Porter stemming (good for natural language queries). trigram
     * enables character-level substring matching (good for partial matches, code,
     * identifiers). Changing this triggers a full re-index. Defaults to porter.
     */
    keyword_tokenizer?: 'porter' | 'trigram';

    /**
     * Enables OCR ingestion for PDFs and images. Changing this triggers a full
     * re-index. Defaults to false.
     */
    use_ocr?: boolean;
  }

  export interface Metadata {
    created_from_aisearch_wizard?: boolean;

    created_from_emdash_plugin?: Metadata.CreatedFromEmdashPlugin;

    worker_domain?: string;
  }

  export namespace Metadata {
    export interface CreatedFromEmdashPlugin {
      type: 'native' | 'rest';

      version: string;

      [k: string]: unknown;
    }
  }

  export interface PublicEndpointParams {
    authorized_hosts?: Array<string>;

    chat_completions_endpoint?: PublicEndpointParams.ChatCompletionsEndpoint;

    /**
     * Custom domain hostnames that alias this public endpoint. GET and create
     * responses return the current set; on update (PUT) this field is only echoed back
     * when supplied in the request body, otherwise it is null (omit it to leave
     * domains unchanged).
     */
    custom_domains?: Array<string> | null;

    /**
     * When false, the instance is reachable only via a registered custom domain and
     * the default <public_endpoint_id>.search.ai.cloudflare.com host returns 404.
     * Requires at least one custom domain. Defaults to true. public_endpoint_params is
     * replaced wholesale on update, so resend default_domain_enabled on every update
     * to keep the default host off — omitting it resets to true.
     */
    default_domain_enabled?: boolean;

    enabled?: boolean;

    mcp?: PublicEndpointParams.Mcp;

    rate_limit?: PublicEndpointParams.RateLimit;

    search_endpoint?: PublicEndpointParams.SearchEndpoint;
  }

  export namespace PublicEndpointParams {
    export interface ChatCompletionsEndpoint {
      /**
       * Disable chat completions endpoint for this public endpoint.
       */
      disabled?: boolean;
    }

    export interface Mcp {
      description?: string;

      /**
       * Disable MCP endpoint for this public endpoint.
       */
      disabled?: boolean;
    }

    export interface RateLimit {
      period_ms?: number;

      requests?: number;

      technique?: 'fixed' | 'sliding';
    }

    export interface SearchEndpoint {
      /**
       * Disable search endpoint for this public endpoint.
       */
      disabled?: boolean;
    }
  }

  export interface RetrievalOptions {
    /**
     * Metadata fields to boost search results by. Each entry specifies a metadata
     * field and an optional direction. Direction defaults to 'asc' for
     * numeric/datetime fields and 'exists' for text/boolean fields. Fields must match
     * 'timestamp' or a defined custom_metadata field.
     */
    boost_by?: Array<RetrievalOptions.BoostBy>;

    /**
     * Controls which documents become candidates for BM25 scoring. 'and' restricts
     * candidates to documents containing all query terms; 'or' includes any document
     * containing at least one term and ranks results according to BM25 relevance. When
     * omitted on an update, the existing stored value stays unchanged; when never set,
     * search falls back to 'and'.
     */
    keyword_match_mode?: 'and' | 'or';
  }

  export namespace RetrievalOptions {
    export interface BoostBy {
      /**
       * Metadata field name to boost by. Use 'timestamp' for document freshness, or any
       * custom_metadata field. Numeric and datetime fields support all four directions
       * (asc, desc, exists, not_exists); text/boolean fields only support
       * exists/not_exists.
       */
      field: string;

      /**
       * Boost direction. 'desc' = higher values rank higher (e.g. newer timestamps).
       * 'asc' = lower values rank higher. 'exists' = boost chunks that have the field.
       * 'not_exists' = boost chunks that lack the field. Optional — defaults to 'asc'
       * for numeric/datetime fields, 'exists' for text/boolean fields.
       */
      direction?: 'asc' | 'desc' | 'exists' | 'not_exists';
    }
  }

  export interface SourceParams {
    /**
     * D1 source configuration. Required when creating a d1 instance and ignored for
     * other types. For d1, include_items and exclude_items match each row's item key,
     * `<id>.md`; a submitted source_params replaces both lists (an omitted list is
     * cleared), so omit source_params to keep them.
     */
    d1?: SourceParams.D1;

    /**
     * List of path patterns to exclude. Uses micromatch glob syntax: \* matches within
     * a path segment, ** matches across path segments (e.g., /admin/** matches
     * /admin/users and /admin/settings/advanced). Most accounts have a limit of 10
     * rules; contact support to raise it.
     */
    exclude_items?: Array<string>;

    /**
     * List of path patterns to include. Uses micromatch glob syntax: \* matches within
     * a path segment, ** matches across path segments (e.g., /blog/** matches
     * /blog/post and /blog/2024/post). Most accounts have a limit of 10 rules; contact
     * support to raise it.
     */
    include_items?: Array<string>;

    prefix?: string;

    r2_jurisdiction?: string;

    web_crawler?: SourceParams.WebCrawler;
  }

  export namespace SourceParams {
    /**
     * D1 source configuration. Required when creating a d1 instance and ignored for
     * other types. For d1, include_items and exclude_items match each row's item key,
     * `<id>.md`; a submitted source_params replaces both lists (an omitted list is
     * cleared), so omit source_params to keep them.
     */
    export interface D1 {
      /**
       * Read-only SELECT query run against the D1 database. It must return an `id`
       * column that uniquely identifies each row. Columns named `title` and `content`
       * set the document title and body, and up to 5 `meta_*` columns become filterable
       * custom metadata; any other column is indexed as a labelled field. Every sync
       * reads the full result, up to 100,000 rows, with the instance's token, and those
       * reads count against your D1 usage. Leading and trailing whitespace is trimmed
       * before the query is stored.
       */
      query: string;

      /**
       * How each row is rendered into the indexed document: labelled renders the title,
       * the labelled fields, then the content; content_only renders the title and
       * content (labelled fields only when there is no content); key_value renders every
       * column as name: value; json renders every column as a JSON object.
       */
      template?: 'labelled' | 'content_only' | 'key_value' | 'json';
    }

    export interface WebCrawler {
      /**
       * Options for parse_type 'discover', where Browser Run discovers URLs through link
       * following and sitemaps. Ignored for 'sitemap'.
       */
      discover_options?: WebCrawler.DiscoverOptions;

      parse_options?: WebCrawler.ParseOptions;

      /**
       * How the crawler finds URLs. 'sitemap' reads XML sitemaps; 'discover' follows
       * links recursively and requires the source to belong to a Verified zone on this
       * account.
       */
      parse_type?: 'sitemap' | 'discover';
    }

    export namespace WebCrawler {
      /**
       * Options for parse_type 'discover', where Browser Run discovers URLs through link
       * following and sitemaps. Ignored for 'sitemap'.
       */
      export interface DiscoverOptions {
        /**
         * Maximum link-follow depth from the seed URL.
         */
        depth?: number;

        /**
         * Follow links that point outside the source domain. Must stay `false` because
         * discover crawls only cover the zone you own.
         */
        include_external_links?: boolean;

        /**
         * Follow links to subdomains of the source host.
         */
        include_subdomains?: boolean;

        /**
         * Maximum number of pages to crawl (1-100000).
         */
        limit?: number;

        /**
         * Maximum content age in seconds to accept (0–604800).
         */
        max_age?: number;

        /**
         * Where the crawler looks for URLs: 'sitemaps' reads sitemap XML only, 'links'
         * follows page links only, 'all' does both.
         */
        source?: 'all' | 'sitemaps' | 'links';
      }

      export interface ParseOptions {
        /**
         * Page load event Browser Rendering waits for before capturing content. Defaults
         * to `networkidle2` when omitted. Use `load` or `domcontentloaded` for pages that
         * keep network connections open and never reach network idle. Ignored when
         * `use_browser_rendering` is false.
         */
        browser_rendering_wait_until?: 'load' | 'domcontentloaded' | 'networkidle0' | 'networkidle2';

        /**
         * List of path-to-selector mappings for extracting specific content from crawled
         * pages. Each entry pairs a URL glob pattern with a CSS selector. The first
         * matching path wins. The crawler stores and indexes only the matched HTML
         * fragment. Omit the field to disable content selection; the API rejects empty
         * arrays.
         */
        content_selector?: Array<ParseOptions.ContentSelector>;

        /**
         * Up to 5 custom HTTP headers sent with each crawl request. Names must use
         * RFC-7230 token characters, excluding spaces, colons, and control characters.
         * Values must use HTAB and printable ASCII only, excluding CR and LF.
         */
        include_headers?: { [key: string]: string };

        include_images?: boolean;

        /**
         * List of specific sitemap URLs to use for crawling. Only valid when parse_type is
         * 'sitemap'.
         */
        specific_sitemaps?: Array<string>;

        use_browser_rendering?: boolean;
      }

      export namespace ParseOptions {
        export interface ContentSelector {
          /**
           * Glob pattern to match against the page URL path. Uses standard glob syntax: \*
           * matches within a segment, \*\* crosses directories.
           */
          path: string;

          /**
           * CSS selector to extract content from pages matching the path pattern. Disallowed
           * characters: ;, `, $, {, }, \. Must target a single element; if multiple elements
           * match, the crawler ignores the selector and uses the full page.
           */
          selector: string;
        }
      }
    }
  }
}

export interface InstanceSearchResponse {
  chunks: Array<InstanceSearchResponse.Chunk>;

  query_kind: 'text' | 'image' | 'multimodal';

  search_query?: string;
}

export namespace InstanceSearchResponse {
  export interface Chunk {
    id: string;

    score: number;

    text: string;

    type: string;

    item?: Chunk.Item;

    /**
     * Audio/video transcript chunks only: end, in milliseconds from the start of the
     * media (whole seconds), of the last transcript section the matched chunk covers.
     * Describes the matched chunk before any context expansion, not the expanded
     * `text`.
     */
    media_end_ms?: number;

    /**
     * Audio/video transcript chunks only: start, in milliseconds from the start of the
     * media (whole seconds), of the transcript section the matched chunk begins in.
     * Describes the matched chunk before any context expansion, not the expanded
     * `text`.
     */
    media_start_ms?: number;

    scoring_details?: Chunk.ScoringDetails;

    /**
     * Audio/video transcript chunks only: type of the source media file. Omitted for
     * all other chunks.
     */
    source_media_type?: 'audio' | 'video';
  }

  export namespace Chunk {
    export interface Item {
      key: string;

      metadata?: { [key: string]: unknown };

      timestamp?: number;
    }

    export interface ScoringDetails {
      fusion_method?: 'rrf' | 'max';

      keyword_rank?: number;

      keyword_score?: number;

      reranking_score?: number;

      vector_rank?: number;

      vector_score?: number;
    }
  }
}

export interface InstanceStatsResponse {
  completed?: number;

  /**
   * True when the API cannot compute status counts (e.g. the legacy stats query
   * exceeded the D1 statement-size limit). The response omits counts in this case.
   */
  degraded?: boolean;

  /**
   * Engine-specific metadata. Present only for managed (v3) instances.
   */
  engine?: InstanceStatsResponse.Engine;

  error?: number;

  file_embed_errors?: { [key: string]: unknown };

  index_source_errors?: { [key: string]: unknown };

  last_activity?: string;

  outdated?: number;

  queued?: number;

  running?: number;

  skipped?: number;
}

export namespace InstanceStatsResponse {
  /**
   * Engine-specific metadata. Present only for managed (v3) instances.
   */
  export interface Engine {
    /**
     * R2 bucket storage usage in bytes.
     */
    r2?: Engine.R2;

    /**
     * Vectorize index metadata (dimensions, vector count).
     */
    vectorize?: Engine.Vectorize;
  }

  export namespace Engine {
    /**
     * R2 bucket storage usage in bytes.
     */
    export interface R2 {
      metadataSizeBytes: number;

      objectCount: number;

      payloadSizeBytes: number;
    }

    /**
     * Vectorize index metadata (dimensions, vector count).
     */
    export interface Vectorize {
      dimensions: number;

      vectorsCount: number;
    }
  }
}

export interface InstanceCreateParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Body param: AI Search instance ID. Lowercase alphanumeric, hyphens, and
   * underscores.
   */
  id: string;

  /**
   * Body param
   */
  ai_gateway_id?: string | null;

  /**
   * Body param: A Workers AI model ID or an AI Gateway model ID compatible with the
   * OpenAI Chat Completions API. An empty string uses the configured or default
   * model.
   */
  ai_search_model?: string | null;

  /**
   * Body param
   */
  cache?: boolean;

  /**
   * Body param
   */
  cache_threshold?: 'super_strict_match' | 'close_enough' | 'flexible_friend' | 'anything_goes';

  /**
   * Body param: Cache entry TTL in seconds. Allowed values: 600 (10min), 1800
   * (30min), 3600 (1h), 7200 (2h), 21600 (6h), 43200 (12h), 86400 (24h), 172800
   * (48h), 259200 (72h), 518400 (6d).
   */
  cache_ttl?: 600 | 1800 | 3600 | 7200 | 21600 | 43200 | 86400 | 172800 | 259200 | 518400;

  /**
   * Body param
   */
  chunk?: boolean;

  /**
   * Body param
   */
  chunk_overlap?: number;

  /**
   * Body param
   */
  chunk_size?: number;

  /**
   * Body param
   */
  custom_metadata?: Array<InstanceCreateParams.CustomMetadata>;

  /**
   * Body param
   */
  embedding_model?: string | null;

  /**
   * Body param
   */
  fusion_method?: 'max' | 'rrf';

  /**
   * @deprecated Body param: Deprecated — use index_method instead. Defaults to true
   * for new instances; set false to create a vector-only instance.
   */
  hybrid_search_enabled?: boolean;

  /**
   * Body param: Controls which storage backends indexing uses. Defaults to vector
   * and keyword indexing for new instances. When set, both vector and keyword are
   * required.
   */
  index_method?: InstanceCreateParams.IndexMethod;

  /**
   * Body param
   */
  indexing_options?: InstanceCreateParams.IndexingOptions | null;

  /**
   * Body param
   */
  max_num_results?: number;

  /**
   * Body param
   */
  metadata?: InstanceCreateParams.Metadata;

  /**
   * Body param
   */
  public_endpoint_params?: InstanceCreateParams.PublicEndpointParams;

  /**
   * Body param
   */
  reranking?: boolean;

  /**
   * Body param
   */
  reranking_model?: string | null;

  /**
   * Body param
   */
  retrieval_options?: InstanceCreateParams.RetrievalOptions | null;

  /**
   * Body param: A Workers AI model ID or an AI Gateway model ID compatible with the
   * OpenAI Chat Completions API. An empty string uses the configured or default
   * model.
   */
  rewrite_model?: string | null;

  /**
   * Body param
   */
  rewrite_query?: boolean;

  /**
   * Body param: Minimum similarity score a chunk must reach to be returned. Defaults
   * to 0.4.
   */
  score_threshold?: number;

  /**
   * Body param: The R2 bucket name for r2, the website URL for web-crawler, or the
   * D1 database ID (UUID) for d1. A d1 instance also requires token_id, and the
   * token needs D1 Read permission. The d1 database cannot be changed after
   * creation.
   */
  source?: string | null;

  /**
   * Body param
   */
  source_params?: InstanceCreateParams.SourceParams | null;

  /**
   * Body param: Interval between automatic syncs, in seconds. Allowed values: 900
   * (15min), 1800 (30min), 3600 (1h), 7200 (2h), 14400 (4h), 21600 (6h), 43200
   * (12h), 86400 (24h). Defaults to 86400 (24h).
   */
  sync_interval?: 900 | 1800 | 3600 | 7200 | 14400 | 21600 | 43200 | 86400;

  /**
   * Body param
   */
  token_id?: string;

  /**
   * Body param: Source type. When omitted or null with a non-blank source, HTTP(S)
   * URLs infer web-crawler and existing R2 bucket names infer r2. A missing or blank
   * source without a type uses managed upload-only storage. d1 is never inferred; it
   * indexes the rows returned by source_params.d1.query.
   */
  type?: 'r2' | 'web-crawler' | 'd1' | null;
}

export namespace InstanceCreateParams {
  export interface CustomMetadata {
    data_type: 'text' | 'number' | 'boolean' | 'datetime';

    field_name: string;
  }

  /**
   * Controls which storage backends indexing uses. Defaults to vector and keyword
   * indexing for new instances. When set, both vector and keyword are required.
   */
  export interface IndexMethod {
    /**
     * Enable keyword (BM25) storage backend.
     */
    keyword: boolean;

    /**
     * Enable vector (embedding) storage backend.
     */
    vector: boolean;
  }

  export interface IndexingOptions {
    /**
     * Generates a per-file summary, topics, and keywords during indexing for text
     * files and media transcripts of at least three chunks. The summary and keywords
     * are stored as the item's context metadata (a context you set is kept), and the
     * topics are added to chunk context headers where they fit. Best effort: a file
     * whose summary fails is indexed without one. The model calls are billed to your
     * account through the instance's AI Gateway. Changing this triggers a full
     * re-index. Defaults to false.
     */
    file_summary?: boolean;

    /**
     * Tokenizer used for keyword search indexing. porter provides word-level
     * tokenization with Porter stemming (good for natural language queries). trigram
     * enables character-level substring matching (good for partial matches, code,
     * identifiers). Changing this triggers a full re-index. Defaults to porter.
     */
    keyword_tokenizer?: 'porter' | 'trigram';

    /**
     * Enables OCR ingestion for PDFs and images. Changing this triggers a full
     * re-index. Defaults to false.
     */
    use_ocr?: boolean;
  }

  export interface Metadata {
    created_from_aisearch_wizard?: boolean;

    created_from_emdash_plugin?: Metadata.CreatedFromEmdashPlugin;

    worker_domain?: string;
  }

  export namespace Metadata {
    export interface CreatedFromEmdashPlugin {
      type: 'native' | 'rest';

      version: string;

      [k: string]: unknown;
    }
  }

  export interface PublicEndpointParams {
    authorized_hosts?: Array<string>;

    chat_completions_endpoint?: PublicEndpointParams.ChatCompletionsEndpoint;

    /**
     * Custom domain hostnames that alias this public endpoint. GET and create
     * responses return the current set; on update (PUT) this field is only echoed back
     * when supplied in the request body, otherwise it is null (omit it to leave
     * domains unchanged).
     */
    custom_domains?: Array<string> | null;

    /**
     * When false, the instance is reachable only via a registered custom domain and
     * the default <public_endpoint_id>.search.ai.cloudflare.com host returns 404.
     * Requires at least one custom domain. Defaults to true. public_endpoint_params is
     * replaced wholesale on update, so resend default_domain_enabled on every update
     * to keep the default host off — omitting it resets to true.
     */
    default_domain_enabled?: boolean;

    enabled?: boolean;

    mcp?: PublicEndpointParams.Mcp;

    rate_limit?: PublicEndpointParams.RateLimit;

    search_endpoint?: PublicEndpointParams.SearchEndpoint;
  }

  export namespace PublicEndpointParams {
    export interface ChatCompletionsEndpoint {
      /**
       * Disable chat completions endpoint for this public endpoint.
       */
      disabled?: boolean;
    }

    export interface Mcp {
      description?: string;

      /**
       * Disable MCP endpoint for this public endpoint.
       */
      disabled?: boolean;
    }

    export interface RateLimit {
      period_ms?: number;

      requests?: number;

      technique?: 'fixed' | 'sliding';
    }

    export interface SearchEndpoint {
      /**
       * Disable search endpoint for this public endpoint.
       */
      disabled?: boolean;
    }
  }

  export interface RetrievalOptions {
    /**
     * Metadata fields to boost search results by. Each entry specifies a metadata
     * field and an optional direction. Direction defaults to 'asc' for
     * numeric/datetime fields and 'exists' for text/boolean fields. Fields must match
     * 'timestamp' or a defined custom_metadata field.
     */
    boost_by?: Array<RetrievalOptions.BoostBy>;

    /**
     * Controls which documents become candidates for BM25 scoring. 'and' restricts
     * candidates to documents containing all query terms; 'or' includes any document
     * containing at least one term and ranks results according to BM25 relevance. When
     * omitted on an update, the existing stored value stays unchanged; when never set,
     * search falls back to 'and'.
     */
    keyword_match_mode?: 'and' | 'or';
  }

  export namespace RetrievalOptions {
    export interface BoostBy {
      /**
       * Metadata field name to boost by. Use 'timestamp' for document freshness, or any
       * custom_metadata field. Numeric and datetime fields support all four directions
       * (asc, desc, exists, not_exists); text/boolean fields only support
       * exists/not_exists.
       */
      field: string;

      /**
       * Boost direction. 'desc' = higher values rank higher (e.g. newer timestamps).
       * 'asc' = lower values rank higher. 'exists' = boost chunks that have the field.
       * 'not_exists' = boost chunks that lack the field. Optional — defaults to 'asc'
       * for numeric/datetime fields, 'exists' for text/boolean fields.
       */
      direction?: 'asc' | 'desc' | 'exists' | 'not_exists';
    }
  }

  export interface SourceParams {
    /**
     * D1 source configuration. Required when creating a d1 instance and ignored for
     * other types. For d1, include_items and exclude_items match each row's item key,
     * `<id>.md`; a submitted source_params replaces both lists (an omitted list is
     * cleared), so omit source_params to keep them.
     */
    d1?: SourceParams.D1;

    /**
     * List of path patterns to exclude. Uses micromatch glob syntax: \* matches within
     * a path segment, ** matches across path segments (e.g., /admin/** matches
     * /admin/users and /admin/settings/advanced). Most accounts have a limit of 10
     * rules; contact support to raise it.
     */
    exclude_items?: Array<string>;

    /**
     * List of path patterns to include. Uses micromatch glob syntax: \* matches within
     * a path segment, ** matches across path segments (e.g., /blog/** matches
     * /blog/post and /blog/2024/post). Most accounts have a limit of 10 rules; contact
     * support to raise it.
     */
    include_items?: Array<string>;

    prefix?: string;

    r2_jurisdiction?: string;

    web_crawler?: SourceParams.WebCrawler;
  }

  export namespace SourceParams {
    /**
     * D1 source configuration. Required when creating a d1 instance and ignored for
     * other types. For d1, include_items and exclude_items match each row's item key,
     * `<id>.md`; a submitted source_params replaces both lists (an omitted list is
     * cleared), so omit source_params to keep them.
     */
    export interface D1 {
      /**
       * Read-only SELECT query run against the D1 database. It must return an `id`
       * column that uniquely identifies each row. Columns named `title` and `content`
       * set the document title and body, and up to 5 `meta_*` columns become filterable
       * custom metadata; any other column is indexed as a labelled field. Every sync
       * reads the full result, up to 100,000 rows, with the instance's token, and those
       * reads count against your D1 usage. Leading and trailing whitespace is trimmed
       * before the query is stored.
       */
      query: string;

      /**
       * How each row is rendered into the indexed document: labelled renders the title,
       * the labelled fields, then the content; content_only renders the title and
       * content (labelled fields only when there is no content); key_value renders every
       * column as name: value; json renders every column as a JSON object.
       */
      template?: 'labelled' | 'content_only' | 'key_value' | 'json';
    }

    export interface WebCrawler {
      /**
       * Options for parse_type 'discover', where Browser Run discovers URLs through link
       * following and sitemaps. Ignored for 'sitemap'.
       */
      discover_options?: WebCrawler.DiscoverOptions;

      parse_options?: WebCrawler.ParseOptions;

      /**
       * How the crawler finds URLs. 'sitemap' reads XML sitemaps; 'discover' follows
       * links recursively and requires the source to belong to a Verified zone on this
       * account.
       */
      parse_type?: 'sitemap' | 'discover';
    }

    export namespace WebCrawler {
      /**
       * Options for parse_type 'discover', where Browser Run discovers URLs through link
       * following and sitemaps. Ignored for 'sitemap'.
       */
      export interface DiscoverOptions {
        /**
         * Maximum link-follow depth from the seed URL.
         */
        depth?: number;

        /**
         * Follow links that point outside the source domain. Must stay `false` because
         * discover crawls only cover the zone you own.
         */
        include_external_links?: boolean;

        /**
         * Follow links to subdomains of the source host.
         */
        include_subdomains?: boolean;

        /**
         * Maximum number of pages to crawl (1-100000).
         */
        limit?: number;

        /**
         * Maximum content age in seconds to accept (0–604800).
         */
        max_age?: number;

        /**
         * Where the crawler looks for URLs: 'sitemaps' reads sitemap XML only, 'links'
         * follows page links only, 'all' does both.
         */
        source?: 'all' | 'sitemaps' | 'links';
      }

      export interface ParseOptions {
        /**
         * Page load event Browser Rendering waits for before capturing content. Defaults
         * to `networkidle2` when omitted. Use `load` or `domcontentloaded` for pages that
         * keep network connections open and never reach network idle. Ignored when
         * `use_browser_rendering` is false.
         */
        browser_rendering_wait_until?: 'load' | 'domcontentloaded' | 'networkidle0' | 'networkidle2';

        /**
         * List of path-to-selector mappings for extracting specific content from crawled
         * pages. Each entry pairs a URL glob pattern with a CSS selector. The first
         * matching path wins. The crawler stores and indexes only the matched HTML
         * fragment. Omit the field to disable content selection; the API rejects empty
         * arrays.
         */
        content_selector?: Array<ParseOptions.ContentSelector>;

        /**
         * Up to 5 custom HTTP headers sent with each crawl request. Names must use
         * RFC-7230 token characters, excluding spaces, colons, and control characters.
         * Values must use HTAB and printable ASCII only, excluding CR and LF.
         */
        include_headers?: { [key: string]: string };

        include_images?: boolean;

        /**
         * List of specific sitemap URLs to use for crawling. Only valid when parse_type is
         * 'sitemap'.
         */
        specific_sitemaps?: Array<string>;

        use_browser_rendering?: boolean;
      }

      export namespace ParseOptions {
        export interface ContentSelector {
          /**
           * Glob pattern to match against the page URL path. Uses standard glob syntax: \*
           * matches within a segment, \*\* crosses directories.
           */
          path: string;

          /**
           * CSS selector to extract content from pages matching the path pattern. Disallowed
           * characters: ;, `, $, {, }, \. Must target a single element; if multiple elements
           * match, the crawler ignores the selector and uses the full page.
           */
          selector: string;
        }
      }
    }
  }
}

export interface InstanceUpdateParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Path param: Namespace name.
   */
  namespace: string;

  /**
   * Body param
   */
  ai_gateway_id?: string | null;

  /**
   * Body param: A Workers AI model ID or an AI Gateway model ID compatible with the
   * OpenAI Chat Completions API. An empty string uses the configured or default
   * model.
   */
  ai_search_model?: string | null;

  /**
   * Body param
   */
  cache?: boolean;

  /**
   * Body param
   */
  cache_threshold?: 'super_strict_match' | 'close_enough' | 'flexible_friend' | 'anything_goes';

  /**
   * Body param: Cache entry TTL in seconds. Allowed values: 600 (10min), 1800
   * (30min), 3600 (1h), 7200 (2h), 21600 (6h), 43200 (12h), 86400 (24h), 172800
   * (48h), 259200 (72h), 518400 (6d).
   */
  cache_ttl?: 600 | 1800 | 3600 | 7200 | 21600 | 43200 | 86400 | 172800 | 259200 | 518400;

  /**
   * Body param
   */
  chunk?: boolean;

  /**
   * Body param
   */
  chunk_overlap?: number;

  /**
   * Body param
   */
  chunk_size?: number;

  /**
   * Body param
   */
  custom_metadata?: Array<InstanceUpdateParams.CustomMetadata>;

  /**
   * Body param
   */
  embedding_model?: string | null;

  /**
   * Body param
   */
  fusion_method?: 'max' | 'rrf';

  /**
   * Body param: Controls which storage backends indexing uses. Defaults to vector
   * and keyword indexing for new instances. When set, both vector and keyword are
   * required.
   */
  index_method?: InstanceUpdateParams.IndexMethod;

  /**
   * Body param
   */
  indexing_options?: InstanceUpdateParams.IndexingOptions | null;

  /**
   * Body param
   */
  max_num_results?: number;

  /**
   * Body param
   */
  metadata?: InstanceUpdateParams.Metadata;

  /**
   * Body param
   */
  paused?: boolean;

  /**
   * Body param
   */
  public_endpoint_params?: InstanceUpdateParams.PublicEndpointParams;

  /**
   * Body param
   */
  reranking?: boolean;

  /**
   * Body param
   */
  reranking_model?: string | null;

  /**
   * Body param
   */
  retrieval_options?: InstanceUpdateParams.RetrievalOptions | null;

  /**
   * Body param: A Workers AI model ID or an AI Gateway model ID compatible with the
   * OpenAI Chat Completions API. An empty string uses the configured or default
   * model.
   */
  rewrite_model?: string | null;

  /**
   * Body param
   */
  rewrite_query?: boolean;

  /**
   * Body param: Minimum similarity score a chunk must reach to be returned. Defaults
   * to 0.4.
   */
  score_threshold?: number;

  /**
   * Body param: The R2 bucket name for r2, the website URL for web-crawler, or the
   * D1 database ID (UUID) for d1. A d1 instance also requires token_id, and the
   * token needs D1 Read permission. The d1 database cannot be changed after
   * creation.
   */
  source?: string | null;

  /**
   * Body param
   */
  source_params?: InstanceUpdateParams.SourceParams | null;

  /**
   * @deprecated Body param: Deprecated and ignored during indexing and search;
   * changing it still re-indexes existing files on the next sync. Use
   * indexing_options.file_summary instead.
   */
  summarization?: boolean;

  /**
   * @deprecated Body param: Deprecated and ignored during indexing and search;
   * changing it still re-indexes existing files on the next sync. Use
   * indexing_options.file_summary instead.
   */
  summarization_model?: string | null;

  /**
   * Body param: Interval between automatic syncs, in seconds. Allowed values: 900
   * (15min), 1800 (30min), 3600 (1h), 7200 (2h), 14400 (4h), 21600 (6h), 43200
   * (12h), 86400 (24h). Defaults to 86400 (24h).
   */
  sync_interval?: 900 | 1800 | 3600 | 7200 | 14400 | 21600 | 43200 | 86400;

  /**
   * Body param
   */
  system_prompt_ai_search?: string | null;

  /**
   * @deprecated Body param: Deprecated and has no effect. Use
   * indexing_options.file_summary instead.
   */
  system_prompt_index_summarization?: string | null;

  /**
   * Body param
   */
  system_prompt_rewrite_query?: string | null;

  /**
   * Body param
   */
  token_id?: string;
}

export namespace InstanceUpdateParams {
  export interface CustomMetadata {
    data_type: 'text' | 'number' | 'boolean' | 'datetime';

    field_name: string;
  }

  /**
   * Controls which storage backends indexing uses. Defaults to vector and keyword
   * indexing for new instances. When set, both vector and keyword are required.
   */
  export interface IndexMethod {
    /**
     * Enable keyword (BM25) storage backend.
     */
    keyword: boolean;

    /**
     * Enable vector (embedding) storage backend.
     */
    vector: boolean;
  }

  export interface IndexingOptions {
    /**
     * Generates a per-file summary, topics, and keywords during indexing for text
     * files and media transcripts of at least three chunks. The summary and keywords
     * are stored as the item's context metadata (a context you set is kept), and the
     * topics are added to chunk context headers where they fit. Best effort: a file
     * whose summary fails is indexed without one. The model calls are billed to your
     * account through the instance's AI Gateway. Changing this triggers a full
     * re-index. Defaults to false.
     */
    file_summary?: boolean;

    /**
     * Tokenizer used for keyword search indexing. porter provides word-level
     * tokenization with Porter stemming (good for natural language queries). trigram
     * enables character-level substring matching (good for partial matches, code,
     * identifiers). Changing this triggers a full re-index. Defaults to porter.
     */
    keyword_tokenizer?: 'porter' | 'trigram';

    /**
     * Enables OCR ingestion for PDFs and images. Changing this triggers a full
     * re-index. Defaults to false.
     */
    use_ocr?: boolean;
  }

  export interface Metadata {
    created_from_aisearch_wizard?: boolean;

    created_from_emdash_plugin?: Metadata.CreatedFromEmdashPlugin;

    worker_domain?: string;
  }

  export namespace Metadata {
    export interface CreatedFromEmdashPlugin {
      type: 'native' | 'rest';

      version: string;

      [k: string]: unknown;
    }
  }

  export interface PublicEndpointParams {
    authorized_hosts?: Array<string>;

    chat_completions_endpoint?: PublicEndpointParams.ChatCompletionsEndpoint;

    /**
     * Custom domain hostnames that alias this public endpoint. GET and create
     * responses return the current set; on update (PUT) this field is only echoed back
     * when supplied in the request body, otherwise it is null (omit it to leave
     * domains unchanged).
     */
    custom_domains?: Array<string> | null;

    /**
     * When false, the instance is reachable only via a registered custom domain and
     * the default <public_endpoint_id>.search.ai.cloudflare.com host returns 404.
     * Requires at least one custom domain. Defaults to true. public_endpoint_params is
     * replaced wholesale on update, so resend default_domain_enabled on every update
     * to keep the default host off — omitting it resets to true.
     */
    default_domain_enabled?: boolean;

    enabled?: boolean;

    mcp?: PublicEndpointParams.Mcp;

    rate_limit?: PublicEndpointParams.RateLimit;

    search_endpoint?: PublicEndpointParams.SearchEndpoint;
  }

  export namespace PublicEndpointParams {
    export interface ChatCompletionsEndpoint {
      /**
       * Disable chat completions endpoint for this public endpoint.
       */
      disabled?: boolean;
    }

    export interface Mcp {
      description?: string;

      /**
       * Disable MCP endpoint for this public endpoint.
       */
      disabled?: boolean;
    }

    export interface RateLimit {
      period_ms?: number;

      requests?: number;

      technique?: 'fixed' | 'sliding';
    }

    export interface SearchEndpoint {
      /**
       * Disable search endpoint for this public endpoint.
       */
      disabled?: boolean;
    }
  }

  export interface RetrievalOptions {
    /**
     * Metadata fields to boost search results by. Each entry specifies a metadata
     * field and an optional direction. Direction defaults to 'asc' for
     * numeric/datetime fields and 'exists' for text/boolean fields. Fields must match
     * 'timestamp' or a defined custom_metadata field.
     */
    boost_by?: Array<RetrievalOptions.BoostBy>;

    /**
     * Controls which documents become candidates for BM25 scoring. 'and' restricts
     * candidates to documents containing all query terms; 'or' includes any document
     * containing at least one term and ranks results according to BM25 relevance. When
     * omitted on an update, the existing stored value stays unchanged; when never set,
     * search falls back to 'and'.
     */
    keyword_match_mode?: 'and' | 'or';
  }

  export namespace RetrievalOptions {
    export interface BoostBy {
      /**
       * Metadata field name to boost by. Use 'timestamp' for document freshness, or any
       * custom_metadata field. Numeric and datetime fields support all four directions
       * (asc, desc, exists, not_exists); text/boolean fields only support
       * exists/not_exists.
       */
      field: string;

      /**
       * Boost direction. 'desc' = higher values rank higher (e.g. newer timestamps).
       * 'asc' = lower values rank higher. 'exists' = boost chunks that have the field.
       * 'not_exists' = boost chunks that lack the field. Optional — defaults to 'asc'
       * for numeric/datetime fields, 'exists' for text/boolean fields.
       */
      direction?: 'asc' | 'desc' | 'exists' | 'not_exists';
    }
  }

  export interface SourceParams {
    /**
     * D1 source configuration of a d1 instance; ignored for other types. An omitted
     * d1, query, or template keeps its stored value. For d1, include_items and
     * exclude_items match each row's item key, `<id>.md`; a submitted source_params
     * replaces both lists (an omitted list is cleared), so omit source_params to keep
     * them.
     */
    d1?: SourceParams.D1;

    /**
     * List of path patterns to exclude. Uses micromatch glob syntax: \* matches within
     * a path segment, ** matches across path segments (e.g., /admin/** matches
     * /admin/users and /admin/settings/advanced). Most accounts have a limit of 10
     * rules; contact support to raise it.
     */
    exclude_items?: Array<string>;

    /**
     * List of path patterns to include. Uses micromatch glob syntax: \* matches within
     * a path segment, ** matches across path segments (e.g., /blog/** matches
     * /blog/post and /blog/2024/post). Most accounts have a limit of 10 rules; contact
     * support to raise it.
     */
    include_items?: Array<string>;

    prefix?: string;

    r2_jurisdiction?: string;

    web_crawler?: SourceParams.WebCrawler;
  }

  export namespace SourceParams {
    /**
     * D1 source configuration of a d1 instance; ignored for other types. An omitted
     * d1, query, or template keeps its stored value. For d1, include_items and
     * exclude_items match each row's item key, `<id>.md`; a submitted source_params
     * replaces both lists (an omitted list is cleared), so omit source_params to keep
     * them.
     */
    export interface D1 {
      /**
       * Read-only SELECT query run against the D1 database. It must return an `id`
       * column that uniquely identifies each row. Columns named `title` and `content`
       * set the document title and body, and up to 5 `meta_*` columns become filterable
       * custom metadata; any other column is indexed as a labelled field. Every sync
       * reads the full result, up to 100,000 rows, with the instance's token, and those
       * reads count against your D1 usage. Leading and trailing whitespace is trimmed
       * before the query is stored. Omit to keep the stored query.
       */
      query?: string;

      /**
       * How each row is rendered into the indexed document: labelled renders the title,
       * the labelled fields, then the content; content_only renders the title and
       * content (labelled fields only when there is no content); key_value renders every
       * column as name: value; json renders every column as a JSON object. Omit to keep
       * the stored template.
       */
      template?: 'labelled' | 'content_only' | 'key_value' | 'json';
    }

    export interface WebCrawler {
      /**
       * Options for parse_type 'discover', where Browser Run discovers URLs through link
       * following and sitemaps. Ignored for 'sitemap'.
       */
      discover_options?: WebCrawler.DiscoverOptions;

      parse_options?: WebCrawler.ParseOptions;

      /**
       * How the crawler finds URLs. 'sitemap' reads XML sitemaps; 'discover' follows
       * links recursively and requires the source to belong to a Verified zone on this
       * account.
       */
      parse_type?: 'sitemap' | 'discover';
    }

    export namespace WebCrawler {
      /**
       * Options for parse_type 'discover', where Browser Run discovers URLs through link
       * following and sitemaps. Ignored for 'sitemap'.
       */
      export interface DiscoverOptions {
        /**
         * Maximum link-follow depth from the seed URL.
         */
        depth?: number;

        /**
         * Follow links that point outside the source domain. Must stay `false` because
         * discover crawls only cover the zone you own.
         */
        include_external_links?: boolean;

        /**
         * Follow links to subdomains of the source host.
         */
        include_subdomains?: boolean;

        /**
         * Maximum number of pages to crawl (1-100000).
         */
        limit?: number;

        /**
         * Maximum content age in seconds to accept (0–604800).
         */
        max_age?: number;

        /**
         * Where the crawler looks for URLs: 'sitemaps' reads sitemap XML only, 'links'
         * follows page links only, 'all' does both.
         */
        source?: 'all' | 'sitemaps' | 'links';
      }

      export interface ParseOptions {
        /**
         * Page load event Browser Rendering waits for before capturing content. Defaults
         * to `networkidle2` when omitted. Use `load` or `domcontentloaded` for pages that
         * keep network connections open and never reach network idle. Ignored when
         * `use_browser_rendering` is false.
         */
        browser_rendering_wait_until?: 'load' | 'domcontentloaded' | 'networkidle0' | 'networkidle2';

        /**
         * List of path-to-selector mappings for extracting specific content from crawled
         * pages. Each entry pairs a URL glob pattern with a CSS selector. The first
         * matching path wins. The crawler stores and indexes only the matched HTML
         * fragment. Omit the field to disable content selection; the API rejects empty
         * arrays.
         */
        content_selector?: Array<ParseOptions.ContentSelector>;

        /**
         * Up to 5 custom HTTP headers sent with each crawl request. Names must use
         * RFC-7230 token characters, excluding spaces, colons, and control characters.
         * Values must use HTAB and printable ASCII only, excluding CR and LF.
         */
        include_headers?: { [key: string]: string };

        include_images?: boolean;

        /**
         * List of specific sitemap URLs to use for crawling. Only valid when parse_type is
         * 'sitemap'.
         */
        specific_sitemaps?: Array<string>;

        use_browser_rendering?: boolean;
      }

      export namespace ParseOptions {
        export interface ContentSelector {
          /**
           * Glob pattern to match against the page URL path. Uses standard glob syntax: \*
           * matches within a segment, \*\* crosses directories.
           */
          path: string;

          /**
           * CSS selector to extract content from pages matching the path pattern. Disallowed
           * characters: ;, `, $, {, }, \. Must target a single element; if multiple elements
           * match, the crawler ignores the selector and uses the full page.
           */
          selector: string;
        }
      }
    }
  }
}

export interface InstanceListParams extends V4PagePaginationArrayParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Query param: Return only instances with this exact Search for Agents hostname
   * (case-insensitive).
   */
  hostname?: string;

  /**
   * Query param: Field to order results by.
   */
  order_by?: 'created_at';

  /**
   * Query param: Order direction.
   */
  order_by_direction?: 'asc' | 'desc';

  /**
   * Query param: Filter instances whose id contains this string (case-insensitive).
   */
  search?: string;
}

export interface InstanceDeleteParams {
  account_id: string;

  /**
   * Namespace name.
   */
  namespace: string;
}

export interface InstanceChatCompletionsParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Path param: Namespace name.
   */
  namespace: string;

  /**
   * Body param
   */
  messages: Array<InstanceChatCompletionsParams.Message>;

  /**
   * Body param
   */
  ai_search_options?: InstanceChatCompletionsParams.AISearchOptions;

  /**
   * Body param: A Workers AI model ID or an AI Gateway model ID compatible with the
   * OpenAI Chat Completions API. An empty string uses the configured or default
   * model.
   */
  model?: string;

  /**
   * Body param
   */
  stream?: boolean;

  [k: string]: unknown;
}

export namespace InstanceChatCompletionsParams {
  export interface Message {
    content:
      | string
      | Array<Message.UnionMember0 | Message.UnionMember1 | Message.UnionMember2>
      | string
      | null;

    role: 'system' | 'developer' | 'user' | 'assistant' | 'tool';

    [k: string]: unknown;
  }

  export namespace Message {
    export interface UnionMember0 {
      text: string;

      type: 'text';
    }

    export interface UnionMember1 {
      image_url: UnionMember1.ImageURL;

      type: 'image_url';
    }

    export namespace UnionMember1 {
      export interface ImageURL {
        url: string;
      }
    }

    export interface UnionMember2 {
      file: UnionMember2.File;

      type: 'file';
    }

    export namespace UnionMember2 {
      export interface File {
        filename: string;

        file_data?: string;

        file_id?: string;
      }
    }
  }

  export interface AISearchOptions {
    cache?: AISearchOptions.Cache;

    /**
     * Metadata added to AI Gateway logs for requests this operation triggers. Accepts
     * up to 2 string, number, or boolean entries. Reserved keys: 'ai-search', 'task',
     * 'origin', and any key beginning with 'cf.'.
     */
    custom_metadata?: { [key: string]: string | number | boolean };

    query_rewrite?: AISearchOptions.QueryRewrite;

    reranking?: AISearchOptions.Reranking;

    retrieval?: AISearchOptions.Retrieval;
  }

  export namespace AISearchOptions {
    export interface Cache {
      cache_threshold?: 'super_strict_match' | 'close_enough' | 'flexible_friend' | 'anything_goes';

      enabled?: boolean;
    }

    export interface QueryRewrite {
      enabled?: boolean;

      /**
       * A Workers AI model ID or an AI Gateway model ID compatible with the OpenAI Chat
       * Completions API. An empty string uses the configured or default model.
       */
      model?: string;

      rewrite_prompt?: string;
    }

    export interface Reranking {
      enabled?: boolean;

      /**
       * Minimum reranker relevance score a chunk must reach to be returned. When
       * omitted, falls back to the instance-level score_threshold, then to 0.4.
       */
      match_threshold?: number;

      model?: string;
    }

    export interface Retrieval {
      /**
       * Metadata fields to boost search results by. Overrides the instance-level
       * boost_by config. Direction defaults to 'asc' for numeric/datetime fields,
       * 'exists' for text/boolean fields. Fields must match 'timestamp' or a defined
       * custom_metadata field.
       */
      boost_by?: Array<Retrieval.BoostBy>;

      context_expansion?: number;

      filters?: { [key: string]: unknown };

      fusion_method?: 'max' | 'rrf';

      /**
       * Controls which documents become candidates for BM25 scoring. 'and' restricts
       * candidates to documents containing all query terms; 'or' includes any document
       * containing at least one term and ranks results according to BM25 relevance. When
       * omitted, falls back to the instance-level retrieval_options.keyword_match_mode,
       * then to 'and'.
       */
      keyword_match_mode?: 'and' | 'or';

      /**
       * Minimum similarity score a chunk must reach to be returned. When omitted, falls
       * back to the instance-level score_threshold, then to 0.4.
       */
      match_threshold?: number;

      /**
       * Maximum number of results to return. When omitted, falls back to the
       * instance-level max_num_results, then to 10.
       */
      max_num_results?: number;

      retrieval_type?: 'vector' | 'keyword' | 'hybrid';

      return_on_failure?: boolean;
    }

    export namespace Retrieval {
      export interface BoostBy {
        /**
         * Metadata field name to boost by. Use 'timestamp' for document freshness, or any
         * custom_metadata field. Numeric and datetime fields support all four directions
         * (asc, desc, exists, not_exists); text/boolean fields only support
         * exists/not_exists.
         */
        field: string;

        /**
         * Boost direction. 'desc' = higher values rank higher (e.g. newer timestamps).
         * 'asc' = lower values rank higher. 'exists' = boost chunks that have the field.
         * 'not_exists' = boost chunks that lack the field. Optional — defaults to 'asc'
         * for numeric/datetime fields, 'exists' for text/boolean fields.
         */
        direction?: 'asc' | 'desc' | 'exists' | 'not_exists';
      }
    }
  }
}

export interface InstanceMoveParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Path param: Current namespace of the instance.
   */
  namespace: string;

  /**
   * Body param: Target namespace to move the instance into.
   */
  new_namespace: string;
}

export interface InstanceReadParams {
  account_id: string;

  /**
   * Namespace name.
   */
  namespace: string;
}

export interface InstanceSearchParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Path param: Namespace name.
   */
  namespace: string;

  /**
   * Body param
   */
  ai_search_options?: InstanceSearchParams.AISearchOptions;

  /**
   * Body param: OpenAI-compatible message array. For multimodal queries, set the
   * last user message's `content` to an array of typed parts:
   * `[{type:'text', text:'…'}, {type:'image_url', image_url:{url:'…'}}]`. Image
   * inputs require the RAG's embedding_model to declare 'image' in
   * supported_modalities.
   */
  messages?: Array<InstanceSearchParams.Message>;

  /**
   * Body param: A simple text query string. Alternative to 'messages' — provide
   * either this or 'messages', not both.
   */
  query?: string;
}

export namespace InstanceSearchParams {
  export interface AISearchOptions {
    cache?: AISearchOptions.Cache;

    /**
     * Metadata added to AI Gateway logs for requests this operation triggers. Accepts
     * up to 2 string, number, or boolean entries. Reserved keys: 'ai-search', 'task',
     * 'origin', and any key beginning with 'cf.'.
     */
    custom_metadata?: { [key: string]: string | number | boolean };

    query_rewrite?: AISearchOptions.QueryRewrite;

    reranking?: AISearchOptions.Reranking;

    retrieval?: AISearchOptions.Retrieval;
  }

  export namespace AISearchOptions {
    export interface Cache {
      cache_threshold?: 'super_strict_match' | 'close_enough' | 'flexible_friend' | 'anything_goes';

      enabled?: boolean;
    }

    export interface QueryRewrite {
      enabled?: boolean;

      /**
       * A Workers AI model ID or an AI Gateway model ID compatible with the OpenAI Chat
       * Completions API. An empty string uses the configured or default model.
       */
      model?: string;

      rewrite_prompt?: string;
    }

    export interface Reranking {
      enabled?: boolean;

      /**
       * Minimum reranker relevance score a chunk must reach to be returned. When
       * omitted, falls back to the instance-level score_threshold, then to 0.4.
       */
      match_threshold?: number;

      model?: string;
    }

    export interface Retrieval {
      /**
       * Metadata fields to boost search results by. Overrides the instance-level
       * boost_by config. Direction defaults to 'asc' for numeric/datetime fields,
       * 'exists' for text/boolean fields. Fields must match 'timestamp' or a defined
       * custom_metadata field.
       */
      boost_by?: Array<Retrieval.BoostBy>;

      context_expansion?: number;

      filters?: { [key: string]: unknown };

      fusion_method?: 'max' | 'rrf';

      /**
       * Controls which documents become candidates for BM25 scoring. 'and' restricts
       * candidates to documents containing all query terms; 'or' includes any document
       * containing at least one term and ranks results according to BM25 relevance. When
       * omitted, falls back to the instance-level retrieval_options.keyword_match_mode,
       * then to 'and'.
       */
      keyword_match_mode?: 'and' | 'or';

      /**
       * Minimum similarity score a chunk must reach to be returned. When omitted, falls
       * back to the instance-level score_threshold, then to 0.4.
       */
      match_threshold?: number;

      /**
       * Maximum number of results to return. When omitted, falls back to the
       * instance-level max_num_results, then to 10.
       */
      max_num_results?: number;

      retrieval_type?: 'vector' | 'keyword' | 'hybrid';

      return_on_failure?: boolean;
    }

    export namespace Retrieval {
      export interface BoostBy {
        /**
         * Metadata field name to boost by. Use 'timestamp' for document freshness, or any
         * custom_metadata field. Numeric and datetime fields support all four directions
         * (asc, desc, exists, not_exists); text/boolean fields only support
         * exists/not_exists.
         */
        field: string;

        /**
         * Boost direction. 'desc' = higher values rank higher (e.g. newer timestamps).
         * 'asc' = lower values rank higher. 'exists' = boost chunks that have the field.
         * 'not_exists' = boost chunks that lack the field. Optional — defaults to 'asc'
         * for numeric/datetime fields, 'exists' for text/boolean fields.
         */
        direction?: 'asc' | 'desc' | 'exists' | 'not_exists';
      }
    }
  }

  export interface Message {
    content:
      | string
      | Array<Message.UnionMember0 | Message.UnionMember1 | Message.UnionMember2>
      | string
      | null;

    role: 'system' | 'developer' | 'user' | 'assistant' | 'tool';

    [k: string]: unknown;
  }

  export namespace Message {
    export interface UnionMember0 {
      text: string;

      type: 'text';
    }

    export interface UnionMember1 {
      image_url: UnionMember1.ImageURL;

      type: 'image_url';
    }

    export namespace UnionMember1 {
      export interface ImageURL {
        url: string;
      }
    }

    export interface UnionMember2 {
      file: UnionMember2.File;

      type: 'file';
    }

    export namespace UnionMember2 {
      export interface File {
        filename: string;

        file_data?: string;

        file_id?: string;
      }
    }
  }
}

export interface InstanceStatsParams {
  account_id: string;

  /**
   * Namespace name.
   */
  namespace: string;
}

Instances.Jobs = Jobs;
Instances.BaseJobs = BaseJobs;
Instances.Items = Items;
Instances.BaseItems = BaseItems;

export declare namespace Instances {
  export {
    type InstanceCreateResponse as InstanceCreateResponse,
    type InstanceUpdateResponse as InstanceUpdateResponse,
    type InstanceListResponse as InstanceListResponse,
    type InstanceDeleteResponse as InstanceDeleteResponse,
    type InstanceChatCompletionsResponse as InstanceChatCompletionsResponse,
    type InstanceMoveResponse as InstanceMoveResponse,
    type InstanceReadResponse as InstanceReadResponse,
    type InstanceSearchResponse as InstanceSearchResponse,
    type InstanceStatsResponse as InstanceStatsResponse,
    type InstanceListResponsesV4PagePaginationArray as InstanceListResponsesV4PagePaginationArray,
    type InstanceCreateParams as InstanceCreateParams,
    type InstanceUpdateParams as InstanceUpdateParams,
    type InstanceListParams as InstanceListParams,
    type InstanceDeleteParams as InstanceDeleteParams,
    type InstanceChatCompletionsParams as InstanceChatCompletionsParams,
    type InstanceMoveParams as InstanceMoveParams,
    type InstanceReadParams as InstanceReadParams,
    type InstanceSearchParams as InstanceSearchParams,
    type InstanceStatsParams as InstanceStatsParams,
  };

  export {
    Jobs as Jobs,
    BaseJobs as BaseJobs,
    type JobCreateResponse as JobCreateResponse,
    type JobUpdateResponse as JobUpdateResponse,
    type JobListResponse as JobListResponse,
    type JobGetResponse as JobGetResponse,
    type JobLogsResponse as JobLogsResponse,
    type JobListResponsesV4PagePaginationArray as JobListResponsesV4PagePaginationArray,
    type JobCreateParams as JobCreateParams,
    type JobUpdateParams as JobUpdateParams,
    type JobListParams as JobListParams,
    type JobGetParams as JobGetParams,
    type JobLogsParams as JobLogsParams,
  };

  export {
    Items as Items,
    BaseItems as BaseItems,
    type ItemListResponse as ItemListResponse,
    type ItemDeleteResponse as ItemDeleteResponse,
    type ItemChunksResponse as ItemChunksResponse,
    type ItemCreateOrUpdateResponse as ItemCreateOrUpdateResponse,
    type ItemGetResponse as ItemGetResponse,
    type ItemLogsResponse as ItemLogsResponse,
    type ItemSyncResponse as ItemSyncResponse,
    type ItemUploadResponse as ItemUploadResponse,
    type ItemListResponsesV4PagePaginationArray as ItemListResponsesV4PagePaginationArray,
    type ItemListParams as ItemListParams,
    type ItemDeleteParams as ItemDeleteParams,
    type ItemChunksParams as ItemChunksParams,
    type ItemCreateOrUpdateParams as ItemCreateOrUpdateParams,
    type ItemDownloadParams as ItemDownloadParams,
    type ItemGetParams as ItemGetParams,
    type ItemLogsParams as ItemLogsParams,
    type ItemSyncParams as ItemSyncParams,
    type ItemUploadParams as ItemUploadParams,
  };
}
