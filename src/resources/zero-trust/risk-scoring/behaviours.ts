// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseBehaviours extends APIResource {
  static override readonly _key: readonly ['zeroTrust', 'riskScoring', 'behaviours'] = Object.freeze([
    'zeroTrust',
    'riskScoring',
    'behaviours',
  ] as const);

  /**
   * Updates the configuration of one or more risk behaviors for an account. The
   * server skips an unknown behavior, and a behavior that the account does not have
   * the gates or entitlements for. The response contains all behaviors for the
   * account.
   *
   * @example
   * ```ts
   * const behaviour =
   *   await client.zeroTrust.riskScoring.behaviours.update({
   *     account_id: '0ee7ea44703746e777422a5a11d797b9',
   *     behaviors: { foo: { enabled: true } },
   *   });
   * ```
   */
  update(params: BehaviourUpdateParams, options?: RequestOptions): APIPromise<BehaviourUpdateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.put(path`/accounts/${account_id}/zt_risk_scoring/behaviors`, {
        body,
        ...options,
      }) as APIPromise<{ result: BehaviourUpdateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Gets all risk behaviors for an account and their configuration. The response
   * omits a disabled behavior when the account does not have the gates or
   * entitlements for that behavior.
   *
   * @example
   * ```ts
   * const behaviour =
   *   await client.zeroTrust.riskScoring.behaviours.get({
   *     account_id: '0ee7ea44703746e777422a5a11d797b9',
   *   });
   * ```
   */
  get(params: BehaviourGetParams, options?: RequestOptions): APIPromise<BehaviourGetResponse> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/zt_risk_scoring/behaviors`, options) as APIPromise<{
        result: BehaviourGetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Behaviours extends BaseBehaviours {}

/**
 * Risk behaviors, keyed by behavior ID.
 */
export interface BehaviourUpdateResponse {
  /**
   * Risk behaviors, keyed by behavior ID.
   */
  behaviors: { [key: string]: BehaviourUpdateResponse.Behaviors };
}

export namespace BehaviourUpdateResponse {
  /**
   * A risk behavior and its configuration.
   */
  export interface Behaviors {
    /**
     * Explains what the behavior detects.
     */
    description: string;

    /**
     * Whether the behavior counts toward the risk score.
     */
    enabled: boolean;

    /**
     * Display name of the behavior.
     */
    name: string;

    /**
     * Risk score points of a behavior.
     */
    points: number;

    /**
     * Risk level of a behavior or an event.
     */
    risk_level: 'info' | 'low' | 'medium' | 'high';
  }
}

/**
 * Risk behaviors, keyed by behavior ID.
 */
export interface BehaviourGetResponse {
  /**
   * Risk behaviors, keyed by behavior ID.
   */
  behaviors: { [key: string]: BehaviourGetResponse.Behaviors };
}

export namespace BehaviourGetResponse {
  /**
   * A risk behavior and its configuration.
   */
  export interface Behaviors {
    /**
     * Explains what the behavior detects.
     */
    description: string;

    /**
     * Whether the behavior counts toward the risk score.
     */
    enabled: boolean;

    /**
     * Display name of the behavior.
     */
    name: string;

    /**
     * Risk score points of a behavior.
     */
    points: number;

    /**
     * Risk level of a behavior or an event.
     */
    risk_level: 'info' | 'low' | 'medium' | 'high';
  }
}

export interface BehaviourUpdateParams {
  /**
   * Path param: Cloudflare account tag.
   */
  account_id: string;

  /**
   * Body param: Settings for each behavior to update, keyed by behavior ID.
   */
  behaviors: { [key: string]: BehaviourUpdateParams.Behaviors };
}

export namespace BehaviourUpdateParams {
  /**
   * Settings for one risk behavior. Supply risk_level, points, or both. When you
   * supply both, points must be in the range of risk_level. When you supply only
   * one, the server derives the other.
   */
  export interface Behaviors {
    /**
     * Whether the behavior counts toward the risk score.
     */
    enabled: boolean;

    /**
     * Risk score points of the behavior. A null value is the same as an omitted value.
     */
    points?: number | null;

    /**
     * Risk level of a behavior or an event.
     */
    risk_level?: 'info' | 'low' | 'medium' | 'high';
  }
}

export interface BehaviourGetParams {
  /**
   * Cloudflare account tag.
   */
  account_id: string;
}

export declare namespace Behaviours {
  export {
    type BehaviourUpdateResponse as BehaviourUpdateResponse,
    type BehaviourGetResponse as BehaviourGetResponse,
    type BehaviourUpdateParams as BehaviourUpdateParams,
    type BehaviourGetParams as BehaviourGetParams,
  };
}
