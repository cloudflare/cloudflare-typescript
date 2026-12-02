// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as ContentAPI from './content';
import { BaseContent, Content, ContentGetParams, ContentGetResponse } from './content';
import * as SkillOutputsAPI from './skill-outputs';
import {
  BaseSkillOutputs,
  SkillOutputGetParams,
  SkillOutputGetResponse,
  SkillOutputs,
} from './skill-outputs';
import * as TagsAPI from './tags';
import {
  BaseTags,
  TagCreateParams,
  TagCreateResponse,
  TagDeleteParams,
  TagDeleteResponse,
  TagGenerateParams,
  TagGenerateResponse,
  Tags,
} from './tags';
import { APIPromise } from '../../../../core/api-promise';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

export class BaseArticles extends APIResource {
  static override readonly _key: readonly ['cloudforceOne', 'threatSignals', 'articles'] = Object.freeze([
    'cloudforceOne',
    'threatSignals',
    'articles',
  ] as const);

  /**
   * Lists articles from the account's Threat Signals feeds.
   *
   * @example
   * ```ts
   * const articles =
   *   await client.cloudforceOne.threatSignals.articles.list({
   *     account_id: 'account_id',
   *   });
   * ```
   */
  list(params: ArticleListParams, options?: RequestOptions): APIPromise<ArticleListResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/cloudforce-one/v2/threat-signals/articles`, {
        query,
        ...options,
      }) as APIPromise<{ result: ArticleListResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Marks up to 50 Threat Signals articles as read or unread.
   *
   * @example
   * ```ts
   * const response =
   *   await client.cloudforceOne.threatSignals.articles.bulkEdit(
   *     {
   *       account_id: 'account_id',
   *       article_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
   *       read: true,
   *     },
   *   );
   * ```
   */
  bulkEdit(params: ArticleBulkEditParams, options?: RequestOptions): APIPromise<ArticleBulkEditResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.patch(path`/accounts/${account_id}/cloudforce-one/v2/threat-signals/articles`, {
        body,
        ...options,
      }) as APIPromise<{ result: ArticleBulkEditResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Marks a Threat Signals article as read or unread.
   *
   * @example
   * ```ts
   * const response =
   *   await client.cloudforceOne.threatSignals.articles.edit(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     { account_id: 'account_id', read: true },
   *   );
   * ```
   */
  edit(
    articleID: string,
    params: ArticleEditParams,
    options?: RequestOptions,
  ): APIPromise<ArticleEditResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.patch(
        path`/accounts/${account_id}/cloudforce-one/v2/threat-signals/articles/${articleID}`,
        { body, ...options },
      ) as APIPromise<{ result: ArticleEditResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves a Threat Signals article with its summary, tags, indicator status and
   * relevance to the account's Priority Intelligence Requirements.
   *
   * @example
   * ```ts
   * const article =
   *   await client.cloudforceOne.threatSignals.articles.get(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  get(articleID: string, params: ArticleGetParams, options?: RequestOptions): APIPromise<ArticleGetResponse> {
    const { account_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/cloudforce-one/v2/threat-signals/articles/${articleID}`,
        options,
      ) as APIPromise<{ result: ArticleGetResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Articles extends BaseArticles {
  content: ContentAPI.Content = new ContentAPI.Content(this._client);
  tags: TagsAPI.Tags = new TagsAPI.Tags(this._client);
  skillOutputs: SkillOutputsAPI.SkillOutputs = new SkillOutputsAPI.SkillOutputs(this._client);
}

export interface ArticleListResponse {
  articles: Array<ArticleListResponse.Article>;

  has_more: boolean;

  next_cursor: string | null;

  total_count: number | null;

  total_count_is_exact: boolean;
}

export namespace ArticleListResponse {
  export interface Article {
    id: string;

    /**
     * Threat Events dataset identifier for the article redirect. Null when the account
     * feeds dataset mapping is unavailable.
     */
    dataset_id: string | null;

    /**
     * Threat Events event identifier associated with this article for a UI redirect.
     * Null when no event has been linked.
     */
    event_id: string | null;

    feed_display_name: string | null;

    feed_id: string;

    fetched_at: string;

    link: string | null;

    published_at: string | null;

    read: boolean;

    read_at: string | null;

    /**
     * Beta. The article's relevance to the account's active Priority Intelligence
     * Requirements. Null when the article has not been scored against them, including
     * when the account has no active PIRs, or has not been scored against the
     * requested pir_id.
     */
    relevance: Article.Relevance | null;

    /**
     * Beta. Whether relevance and severity reflect the account's current Priority
     * Intelligence Requirements, organization profile, and the article's current
     * content. current: they do. stale: they were scored before a change; articles
     * fetched in the last 7 days are being rescored, older articles keep these scores.
     * pending: not scored yet, fetched in the last 7 days. unavailable: not scored,
     * and will not be scored automatically, because it was fetched more than 7 days
     * ago or processing failed. Updates to managed topics can take up to a day to mark
     * scores stale. Null when the account has no active PIRs or none of its articles
     * has been scored yet.
     */
    relevance_coverage: 'current' | 'stale' | 'pending' | 'unavailable' | null;

    /**
     * Beta. Intrinsic article severity band, from informational to critical,
     * independent of any organisation or Priority Intelligence Requirement. Null when
     * the account has no active Priority Intelligence Requirements, scoring has not
     * completed, or a historic article has not entered an automatic rescore window.
     */
    severity: 'informational' | 'low' | 'medium' | 'high' | 'critical' | null;

    /**
     * Persisted enrichment summary. Null until enrichment produces a summary.
     */
    summary: string | null;

    tags: Array<Article.Tag>;

    title: string | null;
  }

  export namespace Article {
    /**
     * Beta. The article's relevance to the account's active Priority Intelligence
     * Requirements. Null when the article has not been scored against them, including
     * when the account has no active PIRs, or has not been scored against the
     * requested pir_id.
     */
    export interface Relevance {
      /**
       * Beta. How relevant the article is to a Priority Intelligence Requirement: high,
       * medium, or low. Cloudflare may change the scores behind each band as relevance
       * scoring is calibrated.
       */
      band: 'low' | 'medium' | 'high';

      /**
       * Beta. The pir_id requested from the article list, or otherwise the account's
       * most relevant active PIR for this article.
       */
      pir_id: string;

      /**
       * Beta. Every active PIR the article was scored against, most relevant first.
       * Draft and deleted PIRs are excluded.
       */
      pirs: Array<Relevance.Pir>;
    }

    export namespace Relevance {
      export interface Pir {
        /**
         * Beta. How relevant the article is to a Priority Intelligence Requirement: high,
         * medium, or low. Cloudflare may change the scores behind each band as relevance
         * scoring is calibrated.
         */
        band: 'low' | 'medium' | 'high';

        pir_id: string;

        /**
         * Beta. current: scored against the PIR's current requirement. saved: the PIR's
         * structured definition no longer generates a valid requirement, for example
         * because its topic was retired, so the requirement from its last save was scored
         * instead.
         */
        requirement_basis: 'current' | 'saved';
      }
    }

    export interface Tag {
      applied_by: 'ai' | 'analyst' | 'system';

      categoryId: string | null;

      uuid: string;

      value: string;
    }
  }
}

export interface ArticleBulkEditResponse {
  updated_count: number;
}

export interface ArticleEditResponse {
  id: string;

  bullet_points: ArticleEditResponse.BulletPoints | null;

  content_r2_key: string | null;

  feed_display_name: string | null;

  feed_id: string;

  fetched_at: string;

  /**
   * Progress of the article's indicator extraction and IOC contextualization run.
   * complete and failed are terminal; unknown means no run has been recorded.
   */
  indicator_extraction_status: 'in_progress' | 'complete' | 'failed' | 'unknown';

  link: string | null;

  metadata: { [key: string]: unknown } | null;

  published_at: string | null;

  read: boolean;

  read_at: string | null;

  /**
   * Beta. Intrinsic article severity band, from informational to critical,
   * independent of any organisation or Priority Intelligence Requirement. Null when
   * the account has no active Priority Intelligence Requirements, scoring has not
   * completed, or a historic article has not entered an automatic rescore window.
   */
  severity: 'informational' | 'low' | 'medium' | 'high' | 'critical' | null;

  source_count: number;

  /**
   * Persisted enrichment summary. Null until enrichment produces a summary.
   */
  summary: string | null;

  summary_r2_key: string | null;

  tags: Array<ArticleEditResponse.Tag>;

  title: string | null;

  skill_version?: string | null;

  tag_skill_version?: string | null;
}

export namespace ArticleEditResponse {
  export interface BulletPoints {
    impact: string;

    what_happened: string;

    who_affected: string;
  }

  export interface Tag {
    applied_by: 'ai' | 'analyst' | 'system';

    categoryId: string | null;

    uuid: string;

    value: string;
  }
}

export interface ArticleGetResponse {
  id: string;

  bullet_points: ArticleGetResponse.BulletPoints | null;

  content_r2_key: string | null;

  feed_display_name: string | null;

  feed_id: string;

  fetched_at: string;

  /**
   * Progress of the article's indicator extraction and IOC contextualization run.
   * complete and failed are terminal; unknown means no run has been recorded.
   */
  indicator_extraction_status: 'in_progress' | 'complete' | 'failed' | 'unknown';

  link: string | null;

  metadata: { [key: string]: unknown } | null;

  published_at: string | null;

  read: boolean;

  read_at: string | null;

  /**
   * Beta. The article's relevance to the account's active Priority Intelligence
   * Requirements. Null when the article has not been scored against them, including
   * when the account has no active PIRs, or has not been scored against the
   * requested pir_id.
   */
  relevance: ArticleGetResponse.Relevance | null;

  /**
   * Beta. Whether relevance and severity reflect the account's current Priority
   * Intelligence Requirements, organization profile, and the article's current
   * content. current: they do. stale: they were scored before a change; articles
   * fetched in the last 7 days are being rescored, older articles keep these scores.
   * pending: not scored yet, fetched in the last 7 days. unavailable: not scored,
   * and will not be scored automatically, because it was fetched more than 7 days
   * ago or processing failed. Updates to managed topics can take up to a day to mark
   * scores stale. Null when the account has no active PIRs or none of its articles
   * has been scored yet.
   */
  relevance_coverage: 'current' | 'stale' | 'pending' | 'unavailable' | null;

  /**
   * Beta. Intrinsic article severity band, from informational to critical,
   * independent of any organisation or Priority Intelligence Requirement. Null when
   * the account has no active Priority Intelligence Requirements, scoring has not
   * completed, or a historic article has not entered an automatic rescore window.
   */
  severity: 'informational' | 'low' | 'medium' | 'high' | 'critical' | null;

  source_count: number;

  /**
   * Persisted enrichment summary. Null until enrichment produces a summary.
   */
  summary: string | null;

  summary_r2_key: string | null;

  tags: Array<ArticleGetResponse.Tag>;

  title: string | null;

  skill_version?: string | null;

  tag_skill_version?: string | null;
}

export namespace ArticleGetResponse {
  export interface BulletPoints {
    impact: string;

    what_happened: string;

    who_affected: string;
  }

  /**
   * Beta. The article's relevance to the account's active Priority Intelligence
   * Requirements. Null when the article has not been scored against them, including
   * when the account has no active PIRs, or has not been scored against the
   * requested pir_id.
   */
  export interface Relevance {
    /**
     * Beta. How relevant the article is to a Priority Intelligence Requirement: high,
     * medium, or low. Cloudflare may change the scores behind each band as relevance
     * scoring is calibrated.
     */
    band: 'low' | 'medium' | 'high';

    /**
     * Beta. The pir_id requested from the article list, or otherwise the account's
     * most relevant active PIR for this article.
     */
    pir_id: string;

    /**
     * Beta. Every active PIR the article was scored against, most relevant first.
     * Draft and deleted PIRs are excluded.
     */
    pirs: Array<Relevance.Pir>;
  }

  export namespace Relevance {
    export interface Pir {
      /**
       * Beta. How relevant the article is to a Priority Intelligence Requirement: high,
       * medium, or low. Cloudflare may change the scores behind each band as relevance
       * scoring is calibrated.
       */
      band: 'low' | 'medium' | 'high';

      pir_id: string;

      /**
       * Beta. current: scored against the PIR's current requirement. saved: the PIR's
       * structured definition no longer generates a valid requirement, for example
       * because its topic was retired, so the requirement from its last save was scored
       * instead.
       */
      requirement_basis: 'current' | 'saved';
    }
  }

  export interface Tag {
    applied_by: 'ai' | 'analyst' | 'system';

    categoryId: string | null;

    uuid: string;

    value: string;
  }
}

export interface ArticleListParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Query param: Repeatable article UUID filter. Returns the union of matching
   * account-owned articles; use this to list every Threat Signals article referenced
   * by an indicator's sources.
   */
  article_id?: Array<string>;

  /**
   * Query param: Opaque cursor from a previous response's `next_cursor`. When
   * provided, pagination, ordering, totals, and article filters come from the
   * cursor. Sending `per_page`, `sort`, `include_total`, or any article filter
   * alongside it returns a 400 `CursorFilterConflictError`.
   */
  cursor?: string;

  /**
   * Query param: Exact match on a feed's legacy free-form category after trimming.
   * Omit to include every category; to filter by the categories shown on feeds, use
   * feed_category_id.
   */
  feed_category?: string;

  /**
   * Query param: Repeatable feed category UUID filter, using the ids from the feed
   * categories list. An article matches when its feed has any selected category;
   * feeds without a category never match.
   */
  feed_category_id?: Array<
    | 'b12a0fd6-f7b9-5393-9ef3-f888d506c550'
    | 'd5b70eaa-626f-5761-b55b-6d9590df49fb'
    | '3b572d2b-890d-5286-9433-f18c85079030'
    | '17f90d3b-37d3-5241-8ad4-7d6abbc2006c'
    | 'c68f28e9-7e8f-5d4b-853b-f3076893a9ee'
    | 'bb0e4a94-38ab-5c14-80a7-28cee9f4b139'
    | 'b1ef66d9-a73c-58dc-b269-22d34dfd11f4'
    | 'ab02a976-0a20-5c76-a553-7f6325afacfe'
  >;

  /**
   * Query param: Repeatable feed UUID filter. An article matches any selected feed.
   * Omit to include articles from every account feed.
   */
  feed_id?: Array<string>;

  /**
   * Query param: Include articles fetched at or after this ISO 8601 date-time with Z
   * or a numeric UTC offset; normalized to UTC.
   */
  fetched_after?: string;

  /**
   * Query param: Include articles fetched at or before this ISO 8601 date-time with
   * Z or a numeric UTC offset; normalized to UTC.
   */
  fetched_before?: string;

  /**
   * Query param: When true on the first page, count matching articles and return an
   * exact total. Defaults to false; cursor pages do not recalculate totals.
   */
  include_total?: boolean;

  /**
   * Query param: Beta. Return only articles at or above this relevance band for
   * pir_id, or for any active PIR when pir_id is omitted. Excludes articles that
   * have not been scored.
   */
  min_relevance?: 'low' | 'medium' | 'high';

  /**
   * Query param: Number of articles per cursor page, from 1 to 100. Defaults to 20.
   */
  per_page?: number;

  /**
   * Query param: Beta. Active Priority Intelligence Requirement to report, filter,
   * and sort relevance by. Omit to use each article's most relevant active PIR.
   * Returns a 400 error unless the PIR is active.
   */
  pir_id?: string;

  /**
   * Query param: Include articles published at or after this ISO 8601 date-time with
   * Z or a numeric UTC offset; normalized to UTC.
   */
  published_after?: string;

  /**
   * Query param: Include articles published at or before this ISO 8601 date-time
   * with Z or a numeric UTC offset; normalized to UTC.
   */
  published_before?: string;

  /**
   * Query param: Filter by read state. Accepts true, false, 1, or 0; omit to include
   * read and unread articles.
   */
  read?: boolean;

  /**
   * Query param: NFC-normalized, trimmed literal substring filter on article titles;
   * ASCII case-insensitive, from 1 to 500 characters.
   */
  search?: string;

  /**
   * Query param: Beta. Repeatable intrinsic severity band filter. An article matches
   * any selected band, the band reported as its severity. Excludes articles without
   * a severity. Like the severity field, severity is reported only while the account
   * has an active Priority Intelligence Requirement; otherwise no articles match.
   */
  severity?: Array<'informational' | 'low' | 'medium' | 'high' | 'critical'>;

  /**
   * Query param: Sort by fetched_at, published_at, title, or relevance (beta).
   * Prefix the field with - for descending order; defaults to -fetched_at.
   * -relevance lists the most relevant articles first, by pir_id or by each
   * article's most relevant active PIR, with unscored articles last.
   */
  sort?: string;

  /**
   * Query param: Filter by curated or custom feed source. Omit to include both
   * source types.
   */
  source_type?: 'curated' | 'custom';

  /**
   * @deprecated Query param: Legacy human-readable tag-value filter. Ignored when
   * tag_id is supplied; prefer tag_id.
   */
  tag?: string;

  /**
   * Query param: Assignment provenance filter. When combined with tag_id or
   * tag_category_id, the matching assignment must have this provenance.
   */
  tag_applied_by?: 'ai' | 'analyst' | 'system';

  /**
   * @deprecated Query param: Legacy category-name disambiguator for tag. It has no
   * effect without tag; prefer tag_category_id.
   */
  tag_category?: string;

  /**
   * Query param: Repeatable tag-category UUID filter. An article matches any
   * selected category; when tag_id is also present, the tag and category groups are
   * ANDed.
   */
  tag_category_id?: Array<string>;

  /**
   * Query param: Repeatable tag UUID filter. An article matches any selected tag.
   */
  tag_id?: Array<string>;
}

export interface ArticleBulkEditParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Body param: Array of article UUIDs to mark (1-50).
   */
  article_ids: Array<string>;

  /**
   * Body param: True to mark read, false to mark unread.
   */
  read: boolean;
}

export interface ArticleEditParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Body param: True to mark the article read, false to mark unread.
   */
  read: boolean;
}

export interface ArticleGetParams {
  account_id: string;
}

Articles.Content = Content;
Articles.BaseContent = BaseContent;
Articles.Tags = Tags;
Articles.BaseTags = BaseTags;
Articles.SkillOutputs = SkillOutputs;
Articles.BaseSkillOutputs = BaseSkillOutputs;

export declare namespace Articles {
  export {
    type ArticleListResponse as ArticleListResponse,
    type ArticleBulkEditResponse as ArticleBulkEditResponse,
    type ArticleEditResponse as ArticleEditResponse,
    type ArticleGetResponse as ArticleGetResponse,
    type ArticleListParams as ArticleListParams,
    type ArticleBulkEditParams as ArticleBulkEditParams,
    type ArticleEditParams as ArticleEditParams,
    type ArticleGetParams as ArticleGetParams,
  };

  export {
    Content as Content,
    BaseContent as BaseContent,
    type ContentGetResponse as ContentGetResponse,
    type ContentGetParams as ContentGetParams,
  };

  export {
    Tags as Tags,
    BaseTags as BaseTags,
    type TagCreateResponse as TagCreateResponse,
    type TagDeleteResponse as TagDeleteResponse,
    type TagGenerateResponse as TagGenerateResponse,
    type TagCreateParams as TagCreateParams,
    type TagDeleteParams as TagDeleteParams,
    type TagGenerateParams as TagGenerateParams,
  };

  export {
    SkillOutputs as SkillOutputs,
    BaseSkillOutputs as BaseSkillOutputs,
    type SkillOutputGetResponse as SkillOutputGetResponse,
    type SkillOutputGetParams as SkillOutputGetParams,
  };
}
