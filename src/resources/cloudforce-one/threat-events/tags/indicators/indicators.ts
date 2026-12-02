// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../../core/resource';
import * as ByDatasetAPI from './by-dataset';
import { BaseByDataset, ByDataset, ByDatasetListParams, ByDatasetListResponse } from './by-dataset';
import { APIPromise } from '../../../../../core/api-promise';
import { RequestOptions } from '../../../../../internal/request-options';
import { path } from '../../../../../internal/utils/path';

export class BaseIndicators extends APIResource {
  static override readonly _key: readonly ['cloudforceOne', 'threatEvents', 'tags', 'indicators'] =
    Object.freeze(['cloudforceOne', 'threatEvents', 'tags', 'indicators'] as const);

  /**
   * Lists the indicators that carry a tag, with pagination. By default, every
   * intelligence dataset you can read is searched; use `datasetIds` to limit the
   * search to specific datasets or a scope value. Analytics datasets don't store tag
   * associations, so the `analytics` scope returns no results.
   *
   * @example
   * ```ts
   * const indicators =
   *   await client.cloudforceOne.threatEvents.tags.indicators.list(
   *     'tag_uuid',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  list(
    tagUUID: string,
    params: IndicatorListParams,
    options?: RequestOptions,
  ): APIPromise<IndicatorListResponse> {
    const { account_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/cloudforce-one/events/tags/${tagUUID}/indicators`, {
      query,
      ...options,
    });
  }
}
export class Indicators extends BaseIndicators {
  byDataset: ByDatasetAPI.ByDataset = new ByDatasetAPI.ByDataset(this._client);
}

export interface IndicatorListResponse {
  indicators: Array<IndicatorListResponse.Indicator>;

  pagination: IndicatorListResponse.Pagination;

  /**
   * Number of shards that failed or timed out. Present only with partialResults.
   */
  failedShardCount?: number;

  /**
   * Present and true when one or more shards failed or timed out. Indicators from
   * those shards may be missing from this page and from totalCount.
   */
  partialResults?: boolean;
}

export namespace IndicatorListResponse {
  export interface Indicator {
    createdAt: string;

    indicatorType: string;

    updatedAt: string;

    uuid: string;

    value: string;

    /**
     * The dataset ID this indicator belongs to. Included in list responses.
     */
    datasetId?: string;

    /**
     * Related events, capped by `relatedEventsLimit` (default 2). Check
     * `relatedEventsHasMore` to detect a capped list; pass `relatedEventsLimit=-1` to
     * retrieve all of them.
     */
    relatedEvents?: Array<Indicator.RelatedEvent>;

    /**
     * True when this indicator appears in more events than `relatedEvents` contains
     * because `relatedEventsLimit` capped the list. Pass `relatedEventsLimit=-1` to
     * retrieve every related event.
     */
    relatedEventsHasMore?: boolean;

    tags?: Array<Indicator.Tag>;

    /**
     * Traffic Light Protocol designation. UPPERCASE. Possible values: CLEAR, GREEN,
     * AMBER, AMBER-STRICT, RED, PURPLE. Null when not set.
     */
    tlp?: string | null;
  }

  export namespace Indicator {
    export interface RelatedEvent {
      datasetId: string;

      eventId: string;

      /**
       * ISO 8601 date of the related event. Null for legacy relationships created before
       * event-date tracking was added.
       */
      eventDate?: string | null;
    }

    export interface Tag {
      /**
       * The UUID of the tag category, or null when the tag is uncategorized.
       */
      categoryId?: string | null;

      categoryName?: string;

      uuid?: string;

      value?: string;
    }
  }

  export interface Pagination {
    page: number;

    pageSize: number;

    totalCount: number;

    totalPages: number;
  }
}

export interface IndicatorListParams {
  /**
   * Path param: Account ID.
   */
  account_id: string;

  /**
   * Query param: Dataset UUIDs to scope to (repeat the param for multiple), or one
   * standalone scope value: 'all'/'\*' or 'operational' for readable intelligence
   * datasets (isAnalytics=false), or 'analytics' for readable analytics datasets
   * (isAnalytics=true). Analytics datasets do not expose tag associations, so
   * 'analytics' returns an empty result. Omit for 'all'.
   */
  datasetIds?: Array<string>;

  /**
   * Query param
   */
  indicatorType?: string;

  /**
   * Query param: Page number (default 1). page × pageSize may not exceed 10000.
   */
  page?: number;

  /**
   * Query param: Results per page (default 100, maximum 1000; larger values are
   * clamped).
   */
  pageSize?: number;

  /**
   * Query param: Filter indicators by related event UUID(s). Multiple UUIDs can be
   * provided by repeating the parameter.
   */
  relatedEvent?: Array<string>;

  /**
   * Query param: Structured search as a JSON array of {field, op, value} objects.
   * Searchable fields: value, indicatorType. Multiple conditions are AND'd together.
   * Max 10 conditions per request.
   */
  search?: Array<IndicatorListParams.Search>;
}

export namespace IndicatorListParams {
  export interface Search {
    /**
     * The indicator field to search on. Allowed: value, indicatorType, uuid.
     */
    field: 'value' | 'indicatorType' | 'uuid';

    /**
     * Search operator. Use 'in' for bulk lookup of up to 100 values at once, e.g.
     * {field:'value', op:'in', value:['evil.com','bad.org']}.
     */
    op:
      | 'equals'
      | 'not'
      | 'gt'
      | 'gte'
      | 'lt'
      | 'lte'
      | 'like'
      | 'contains'
      | 'startsWith'
      | 'endsWith'
      | 'in'
      | 'find';

    /**
     * Search value. String for most operators. Array of strings for 'in' operator (max
     * 100 items).
     */
    value: string | Array<string>;
  }
}

Indicators.ByDataset = ByDataset;
Indicators.BaseByDataset = BaseByDataset;

export declare namespace Indicators {
  export {
    type IndicatorListResponse as IndicatorListResponse,
    type IndicatorListParams as IndicatorListParams,
  };

  export {
    ByDataset as ByDataset,
    BaseByDataset as BaseByDataset,
    type ByDatasetListResponse as ByDatasetListResponse,
    type ByDatasetListParams as ByDatasetListParams,
  };
}
