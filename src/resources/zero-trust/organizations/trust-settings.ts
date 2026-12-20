// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseTrustSettings extends APIResource {
  static override readonly _key: readonly ['zeroTrust', 'organizations', 'trustSettings'] = Object.freeze([
    'zeroTrust',
    'organizations',
    'trustSettings',
  ] as const);

  /**
   * Updates the trust settings for your Zero Trust organization.
   *
   * @example
   * ```ts
   * const trustSetting =
   *   await client.zeroTrust.organizations.trustSettings.update(
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  update(params: TrustSettingUpdateParams, options?: RequestOptions): APIPromise<TrustSettingUpdateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.patch(path`/accounts/${account_id}/access/organizations/trust_settings`, {
        body,
        ...options,
      }) as APIPromise<{ result: TrustSettingUpdateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Resets the trust settings for your Zero Trust organization.
   *
   * @example
   * ```ts
   * const trustSetting =
   *   await client.zeroTrust.organizations.trustSettings.delete(
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  delete(params: TrustSettingDeleteParams, options?: RequestOptions): APIPromise<TrustSettingDeleteResponse> {
    const { account_id } = params;
    return (
      this._client.delete(
        path`/accounts/${account_id}/access/organizations/trust_settings`,
        options,
      ) as APIPromise<{ result: TrustSettingDeleteResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Returns the trust settings for your Zero Trust organization.
   *
   * @example
   * ```ts
   * const trustSetting =
   *   await client.zeroTrust.organizations.trustSettings.get({
   *     account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *   });
   * ```
   */
  get(params: TrustSettingGetParams, options?: RequestOptions): APIPromise<TrustSettingGetResponse> {
    const { account_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/access/organizations/trust_settings`,
        options,
      ) as APIPromise<{ result: TrustSettingGetResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Replaces the trust settings for your Zero Trust organization.
   *
   * @example
   * ```ts
   * const response =
   *   await client.zeroTrust.organizations.trustSettings.replace(
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       grant_trust_to_all_accounts_in_org: false,
   *     },
   *   );
   * ```
   */
  replace(
    params: TrustSettingReplaceParams,
    options?: RequestOptions,
  ): APIPromise<TrustSettingReplaceResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.put(path`/accounts/${account_id}/access/organizations/trust_settings`, {
        body,
        ...options,
      }) as APIPromise<{ result: TrustSettingReplaceResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class TrustSettings extends BaseTrustSettings {}

export interface TrustSettingUpdateResponse {
  /**
   * Whether all accounts in the organization are trusted to use this account's
   * cross-account Access resources.
   */
  grant_trust_to_all_accounts_in_org: boolean;

  /**
   * Explicit account IDs trusted to use this account's cross-account Access
   * resources. At most 100 unique valid account IDs are accepted. Omitted from
   * responses when empty.
   */
  trusting_accounts?: Array<string>;
}

export interface TrustSettingDeleteResponse {
  /**
   * Whether all accounts in the organization are trusted to use this account's
   * cross-account Access resources.
   */
  grant_trust_to_all_accounts_in_org: boolean;

  /**
   * Explicit account IDs trusted to use this account's cross-account Access
   * resources. At most 100 unique valid account IDs are accepted. Omitted from
   * responses when empty.
   */
  trusting_accounts?: Array<string>;
}

export interface TrustSettingGetResponse {
  /**
   * Whether all accounts in the organization are trusted to use this account's
   * cross-account Access resources.
   */
  grant_trust_to_all_accounts_in_org: boolean;

  /**
   * Explicit account IDs trusted to use this account's cross-account Access
   * resources. At most 100 unique valid account IDs are accepted. Omitted from
   * responses when empty.
   */
  trusting_accounts?: Array<string>;
}

export interface TrustSettingReplaceResponse {
  /**
   * Whether all accounts in the organization are trusted to use this account's
   * cross-account Access resources.
   */
  grant_trust_to_all_accounts_in_org: boolean;

  /**
   * Explicit account IDs trusted to use this account's cross-account Access
   * resources. At most 100 unique valid account IDs are accepted. Omitted from
   * responses when empty.
   */
  trusting_accounts?: Array<string>;
}

export interface TrustSettingUpdateParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;

  /**
   * Body param: Whether all accounts in the organization are trusted to use this
   * account's cross-account Access resources.
   */
  grant_trust_to_all_accounts_in_org?: boolean;

  /**
   * Body param: Explicit account IDs trusted to use this account's cross-account
   * Access resources. At most 100 unique valid account IDs are accepted. Omitted
   * from responses when empty.
   */
  trusting_accounts?: Array<string>;
}

export interface TrustSettingDeleteParams {
  /**
   * Identifier.
   */
  account_id: string;
}

export interface TrustSettingGetParams {
  /**
   * Identifier.
   */
  account_id: string;
}

export interface TrustSettingReplaceParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;

  /**
   * Body param: Whether all accounts in the organization are trusted to use this
   * account's cross-account Access resources.
   */
  grant_trust_to_all_accounts_in_org: boolean;

  /**
   * Body param: Explicit account IDs trusted to use this account's cross-account
   * Access resources. At most 100 unique valid account IDs are accepted. Omitted
   * from responses when empty.
   */
  trusting_accounts?: Array<string>;
}

export declare namespace TrustSettings {
  export {
    type TrustSettingUpdateResponse as TrustSettingUpdateResponse,
    type TrustSettingDeleteResponse as TrustSettingDeleteResponse,
    type TrustSettingGetResponse as TrustSettingGetResponse,
    type TrustSettingReplaceResponse as TrustSettingReplaceResponse,
    type TrustSettingUpdateParams as TrustSettingUpdateParams,
    type TrustSettingDeleteParams as TrustSettingDeleteParams,
    type TrustSettingGetParams as TrustSettingGetParams,
    type TrustSettingReplaceParams as TrustSettingReplaceParams,
  };
}
