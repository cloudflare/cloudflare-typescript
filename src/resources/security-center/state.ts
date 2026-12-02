// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Account-level Security Insights configuration for enabling or disabling
 * scheduled security scans.
 */
export class BaseState extends APIResource {
  static override readonly _key: readonly ['securityCenter', 'state'] = Object.freeze([
    'securityCenter',
    'state',
  ] as const);

  /**
   * Updates account-level Security Center state. Currently supports enabling or
   * disabling scans for the account. Returns the account's state after the update.
   *
   * @example
   * ```ts
   * const state = await client.securityCenter.state.update({
   *   account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *   scans_enabled: true,
   * });
   * ```
   */
  update(params: StateUpdateParams, options?: RequestOptions): APIPromise<StateUpdateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.put(path`/accounts/${account_id}/security-center/state`, {
        body,
        ...options,
      }) as APIPromise<{ result: StateUpdateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Returns account-level Security Center state: whether scans are enabled for the
   * account and whether the account was recently reactivated from a dormant state.
   *
   * @example
   * ```ts
   * const state = await client.securityCenter.state.get({
   *   account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  get(params: StateGetParams, options?: RequestOptions): APIPromise<StateGetResponse> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/security-center/state`, options) as APIPromise<{
        result: StateGetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
/**
 * Account-level Security Insights configuration for enabling or disabling
 * scheduled security scans.
 */
export class State extends BaseState {}

export interface StateUpdateResponse {
  /**
   * Whether the account was recently reactivated from a dormant state (used to show
   * the reactivation banner).
   */
  recent_dormant_reactivation: boolean;

  /**
   * Whether on-demand and scheduled scans are enabled for the account.
   */
  scans_enabled: boolean;
}

export interface StateGetResponse {
  /**
   * Whether the account was recently reactivated from a dormant state (used to show
   * the reactivation banner).
   */
  recent_dormant_reactivation: boolean;

  /**
   * Whether on-demand and scheduled scans are enabled for the account.
   */
  scans_enabled: boolean;
}

export interface StateUpdateParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;

  /**
   * Body param: Enable or disable scans for the account.
   */
  scans_enabled: boolean;
}

export interface StateGetParams {
  /**
   * Identifier.
   */
  account_id: string;
}

export declare namespace State {
  export {
    type StateUpdateResponse as StateUpdateResponse,
    type StateGetResponse as StateGetResponse,
    type StateUpdateParams as StateUpdateParams,
    type StateGetParams as StateGetParams,
  };
}
