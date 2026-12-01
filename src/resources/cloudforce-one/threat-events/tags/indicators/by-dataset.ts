// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../../core/resource';
import { APIPromise } from '../../../../../core/api-promise';
import { RequestOptions } from '../../../../../internal/request-options';
import { path } from '../../../../../internal/utils/path';

export class BaseByDataset extends APIResource {
  static override readonly _key: readonly [
    'cloudforceOne',
    'threatEvents',
    'tags',
    'indicators',
    'byDataset',
  ] = Object.freeze(['cloudforceOne', 'threatEvents', 'tags', 'indicators', 'byDataset'] as const);

  /**
   * This endpoint is deprecated. Use GET
   * /:account_id/events/tags/:tag_uuid/indicators with the optional datasetIds query
   * parameter instead. Returns indicators associated with the provided tag UUID
   * within a single dataset's indicator shards, with pagination.
   *
   * @deprecated Use list instead (GET /accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}/indicators).
   */
  list(
    tagUUID: string,
    params: ByDatasetListParams,
    options?: RequestOptions,
  ): APIPromise<ByDatasetListResponse> {
    const { account_id, dataset_id, ...query } = params;
    return this._client.get(
      path`/accounts/${account_id}/cloudforce-one/events/dataset/${dataset_id}/tags/${tagUUID}/indicators`,
      { query, ...options },
    );
  }
}
export class ByDataset extends BaseByDataset {}

export interface ByDatasetListResponse {
  indicators: Array<ByDatasetListResponse.Indicator>;

  pagination: ByDatasetListResponse.Pagination;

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

export namespace ByDatasetListResponse {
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

export interface ByDatasetListParams {
  /**
   * Path param: Account ID.
   */
  account_id: string;

  /**
   * Path param: Dataset UUID.
   */
  dataset_id: string;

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
  search?: Array<ByDatasetListParams.Search>;
}

export namespace ByDatasetListParams {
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

export declare namespace ByDataset {
  export {
    type ByDatasetListResponse as ByDatasetListResponse,
    type ByDatasetListParams as ByDatasetListParams,
  };
}
