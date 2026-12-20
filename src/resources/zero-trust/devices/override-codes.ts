// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseOverrideCodes extends APIResource {
  static override readonly _key: readonly ['zeroTrust', 'devices', 'overrideCodes'] = Object.freeze([
    'zeroTrust',
    'devices',
    'overrideCodes',
  ] as const);

  /**
   * Generates an account-wide or device-specific uninstall protection override code.
   *
   * @example
   * ```ts
   * const overrideCode =
   *   await client.zeroTrust.devices.overrideCodes.create({
   *     account_id: 'account_id',
   *     duration_hours: 1,
   *     scope: 'account',
   *     type: 'uninstall_protection',
   *   });
   * ```
   */
  create(params: OverrideCodeCreateParams, options?: RequestOptions): APIPromise<OverrideCodeCreateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/devices/override_codes`, {
        body,
        ...options,
      }) as APIPromise<{ result: OverrideCodeCreateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Fetches a one-time use admin override code for a device. This relies on the
   * **Admin Override** setting being enabled in your device configuration. Not
   * supported when
   * [multi-user mode](https://developers.cloudflare.com/cloudflare-one/connections/connect-devices/warp/deployment/mdm-deployment/windows-multiuser/)
   * is enabled for the account. **Deprecated:** please use GET
   * /accounts/{account_id}/devices/registrations/{registration_id}/override_codes
   * instead.
   *
   * @deprecated
   */
  list(
    deviceID: string,
    params: OverrideCodeListParams,
    options?: RequestOptions,
  ): APIPromise<OverrideCodeListResponse | null> {
    const { account_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/devices/${deviceID}/override_codes`,
        options,
      ) as APIPromise<{ result: OverrideCodeListResponse | null }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Fetches one-time use admin override codes for a registration. This relies on the
   * **Admin Override** setting being enabled in your device configuration.
   *
   * @example
   * ```ts
   * const overrideCode =
   *   await client.zeroTrust.devices.overrideCodes.get(
   *     'registration_id',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  get(
    registrationID: string,
    params: OverrideCodeGetParams,
    options?: RequestOptions,
  ): APIPromise<OverrideCodeGetResponse> {
    const { account_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/devices/registrations/${registrationID}/override_codes`,
        options,
      ) as APIPromise<{ result: OverrideCodeGetResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class OverrideCodes extends BaseOverrideCodes {}

export interface OverrideCodeCreateResponse {
  /**
   * Uninstall protection override code.
   */
  code: string;
}

export interface OverrideCodeListResponse {
  disable_for_time?: OverrideCodeListResponse.DisableForTime;
}

export namespace OverrideCodeListResponse {
  export interface DisableForTime {
    /**
     * Override code that is valid for 1 hour.
     */
    '1'?: string;

    /**
     * Override code that is valid for 12 hour2.
     */
    '12'?: string;

    /**
     * Override code that is valid for 24 hour.2.
     */
    '24'?: string;

    /**
     * Override code that is valid for 3 hours.
     */
    '3'?: string;

    /**
     * Override code that is valid for 6 hours.
     */
    '6'?: string;
  }
}

export interface OverrideCodeGetResponse {
  disable_for_time?: { [key: string]: string };
}

export interface OverrideCodeCreateParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Body param: Number of hours for which the override code should remain valid.
   */
  duration_hours: number;

  /**
   * Body param: Whether the code applies to every device in the account or one
   * physical device.
   */
  scope: 'account' | 'device';

  /**
   * Body param: The feature that the override code applies to.
   */
  type: 'uninstall_protection';

  /**
   * Body param: Physical device ID. Required when scope is device and forbidden when
   * scope is account.
   */
  device_id?: string;
}

export interface OverrideCodeListParams {
  account_id: string;
}

export interface OverrideCodeGetParams {
  account_id: string;
}

export declare namespace OverrideCodes {
  export {
    type OverrideCodeCreateResponse as OverrideCodeCreateResponse,
    type OverrideCodeListResponse as OverrideCodeListResponse,
    type OverrideCodeGetResponse as OverrideCodeGetResponse,
    type OverrideCodeCreateParams as OverrideCodeCreateParams,
    type OverrideCodeListParams as OverrideCodeListParams,
    type OverrideCodeGetParams as OverrideCodeGetParams,
  };
}
