// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseSummary extends APIResource {
  static override readonly _key: readonly ['zeroTrust', 'riskScoring', 'summary'] = Object.freeze([
    'zeroTrust',
    'riskScoring',
    'summary',
  ] as const);

  /**
   * Gets the users in an account that have risk events, with the highest risk level,
   * the event count, and the time of the last event for each user. The server reads
   * risk events from at most 180 days before the current time, and after the last
   * reset of each user. Returns 404 when the request reaches a server outside of the
   * configured region of the account.
   *
   * @example
   * ```ts
   * const summary =
   *   await client.zeroTrust.riskScoring.summary.get({
   *     account_id: '0ee7ea44703746e777422a5a11d797b9',
   *   });
   * ```
   */
  get(params: SummaryGetParams, options?: RequestOptions): APIPromise<SummaryGetResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/zt_risk_scoring/summary`, {
        query,
        ...options,
      }) as APIPromise<{ result: SummaryGetResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Summary extends BaseSummary {}

/**
 * Risk summary of the users in an account.
 */
export interface SummaryGetResponse {
  /**
   * Users on this page, with their risk summary.
   */
  users: Array<SummaryGetResponse.User>;
}

export namespace SummaryGetResponse {
  /**
   * Risk summary of one user.
   */
  export interface User {
    /**
     * Email address of the user.
     */
    email: string;

    /**
     * Number of risk events of the user.
     */
    event_count: number;

    /**
     * Time of the most recent risk event of the user.
     */
    last_event: string;

    /**
     * Highest risk level. The value is unset when no event maps to a configured
     * behavior.
     */
    max_risk_level: 'unset' | 'info' | 'low' | 'medium' | 'high';

    /**
     * Name of the user.
     */
    name: string;

    /**
     * User ID (UUID v4).
     */
    user_id: string;
  }
}

export interface SummaryGetParams {
  /**
   * Path param: Cloudflare account tag.
   */
  account_id: string;

  /**
   * Query param: Sort direction.
   */
  direction?: 'asc' | 'desc';

  /**
   * Query param: Field to sort the users by.
   */
  order_by?: 'last_event' | 'event_count' | 'max_risk_level';

  /**
   * Query param: Page number, starting at 1.
   */
  page?: number;

  /**
   * Query param: Number of results per page. The server uses 100 for a larger value.
   */
  per_page?: number;
}

export declare namespace Summary {
  export { type SummaryGetResponse as SummaryGetResponse, type SummaryGetParams as SummaryGetParams };
}
