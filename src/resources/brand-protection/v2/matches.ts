// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseMatches extends APIResource {
  static override readonly _key: readonly ['brandProtection', 'v2', 'matches'] = Object.freeze([
    'brandProtection',
    'v2',
    'matches',
  ] as const);

  /**
   * Lists domains that matched one or more saved domain queries, most recently
   * matched first by default. When you pass several comma-separated `query_id`
   * values, matches are deduplicated by domain and each match includes a
   * `match_details` array with per-query dismissed state. Set
   * `include_domain_id=true` to get the `domain_id` needed to dismiss or undismiss a
   * match.
   */
  get(params: MatchGetParams, options?: RequestOptions): APIPromise<MatchGetResponse> {
    const { account_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/cloudforce-one/v2/brand-protection/domain/matches`, {
      query,
      ...options,
    });
  }
}
export class Matches extends BaseMatches {}

export interface MatchGetResponse {
  matches: Array<MatchGetResponse.Match>;

  /**
   * Number of matching domains available for pagination. For requests with several
   * `query_id` values, matches are deduplicated from at most 5,000 query-domain
   * rows, so `total` can be lower than the actual number of matches.
   */
  total: number;
}

export namespace MatchGetResponse {
  export interface Match {
    ai_verdict: 'confirmed' | 'rejected' | 'unavailable' | 'not_sent' | null;

    /**
     * The matched domain name.
     */
    domain: string;

    edit_distance: number | null;

    /**
     * When the domain was matched. For multi-query requests, the most recent match
     * time across the requested queries.
     */
    first_seen: string;

    match_category: string | null;

    public_scans: Match.PublicScans | null;

    quality: 'high' | 'low';

    /**
     * Registrar of the matched domain, if known.
     */
    registrar: string | null;

    scan_status: string;

    scan_submission_id: number | null;

    source: string | null;

    /**
     * Whether the match is dismissed. Only present for single-query requests. For
     * multi-query requests, use the dismissed field in each match_details entry.
     */
    dismissed?: boolean;

    /**
     * ID of the matched domain. Present only when `include_domain_id=true`. Use it
     * with `query_id` to dismiss or undismiss the match.
     */
    domain_id?: number;

    /**
     * Per-match detail objects with query metadata and individual dismissed state.
     * Only present when multiple query_ids are requested.
     */
    match_details?: Array<Match.MatchDetail>;
  }

  export namespace Match {
    export interface PublicScans {
      submission_id: string;
    }

    export interface MatchDetail {
      ai_verdict: 'confirmed' | 'rejected' | 'unavailable' | 'not_sent' | null;

      /**
       * Individual dismissed state for this specific match.
       */
      dismissed: boolean;

      edit_distance: number | null;

      match_category: string | null;

      /**
       * ID of the match. Accepted by the legacy `match_ids` format.
       */
      match_id: number;

      quality: 'high' | 'low';

      /**
       * ID of the domain query that produced this match.
       */
      query_id: number;

      /**
       * Tag associated with the query, if one exists.
       */
      query_tag: string | null;
    }
  }
}

export interface MatchGetParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Query param: ID of a domain query, or a comma-separated list of domain query
   * IDs. When you pass several IDs, matches are deduplicated by domain and each
   * match includes a `match_details` array with per-query metadata and dismissed
   * state.
   */
  query_id: Array<string>;

  /**
   * Query param: Return only matches whose domain contains this text
   * (case-insensitive).
   */
  domain_search?: string;

  /**
   * Query param: Set to `false` to exclude dismissed matches. Dismissed matches are
   * included when this is omitted or `true`.
   */
  include_dismissed?: string;

  /**
   * Query param: Set to `true` to include `domain_id` on each match. Required to
   * dismiss or undismiss a match. Defaults to `false`.
   */
  include_domain_id?: string;

  /**
   * Query param: Maximum number of matches to return. Defaults to 50.
   */
  limit?: string;

  /**
   * Query param: Number of matches to skip, for pagination. Defaults to 0.
   */
  offset?: string;

  /**
   * Query param: Sort direction: `asc` or `desc`. Defaults to `desc`. For
   * single-query requests, `asc` applies only when `orderBy` is set.
   */
  order?: 'asc' | 'desc';

  /**
   * Query param: Field to sort by: `domain`, `first_seen`, or `registrar`. Defaults
   * to `first_seen`.
   */
  orderBy?: 'domain' | 'first_seen' | 'registrar';

  /**
   * Query param: Filter matches by quality. Options: 'high' or 'low'
   */
  quality?: 'high' | 'low';
}

export declare namespace Matches {
  export { type MatchGetResponse as MatchGetResponse, type MatchGetParams as MatchGetParams };
}
