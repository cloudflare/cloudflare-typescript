// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import {
  PagePromise,
  V4PagePaginationArray,
  type V4PagePaginationArrayParams,
} from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseTLS extends APIResource {
  static override readonly _key: readonly ['hostnames', 'settings', 'tls'] = Object.freeze([
    'hostnames',
    'settings',
    'tls',
  ] as const);

  /**
   * Update the tls setting value for the hostname.
   */
  update(hostname: string, params: TLSUpdateParams, options?: RequestOptions): APIPromise<Setting> {
    const { zone_id, setting_id, ...body } = params;
    return (
      this._client.put(path`/zones/${zone_id}/hostnames/settings/${setting_id}/${hostname}`, {
        body,
        ...options,
      }) as APIPromise<{ result: Setting }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * List the requested TLS setting for the hostnames under this zone.
   */
  list(
    settingID: 'ciphers' | 'min_tls_version' | 'http2',
    params: TLSListParams,
    options?: RequestOptions,
  ): PagePromise<TLSListResponsesV4PagePaginationArray, TLSListResponse> {
    const { zone_id, ...query } = params;
    return this._client.getAPIList(
      path`/zones/${zone_id}/hostnames/settings/${settingID}`,
      V4PagePaginationArray<TLSListResponse>,
      { query, ...options },
    );
  }

  /**
   * Delete the tls setting value for the hostname.
   */
  delete(hostname: string, params: TLSDeleteParams, options?: RequestOptions): APIPromise<TLSDeleteResponse> {
    const { zone_id, setting_id } = params;
    return (
      this._client.delete(
        path`/zones/${zone_id}/hostnames/settings/${setting_id}/${hostname}`,
        options,
      ) as APIPromise<{ result: TLSDeleteResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Get the requested TLS setting for the hostname.
   */
  get(hostname: string, params: TLSGetParams, options?: RequestOptions): APIPromise<Setting> {
    const { zone_id, setting_id } = params;
    return (
      this._client.get(
        path`/zones/${zone_id}/hostnames/settings/${setting_id}/${hostname}`,
        options,
      ) as APIPromise<{ result: Setting }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class TLS extends BaseTLS {}

export type TLSListResponsesV4PagePaginationArray = V4PagePaginationArray<TLSListResponse>;

export interface Setting {
  /**
   * This is the time the tls setting was originally created for this hostname.
   */
  created_at?: string;

  /**
   * The hostname for which the tls settings are set.
   */
  hostname?: string;

  /**
   * Deployment status for the given tls setting.
   */
  status?: string;

  /**
   * This is the time the tls setting was updated.
   */
  updated_at?: string;

  /**
   * The TLS setting value. The type depends on the `setting_id` used in the request
   * path:
   *
   * - `ciphers`: an array of allowed cipher suite strings in BoringSSL format (e.g.,
   *   `["ECDHE-RSA-AES128-GCM-SHA256", "AES128-GCM-SHA256"]`).
   * - `min_tls_version`: a string indicating the minimum TLS version — one of
   *   `"1.0"`, `"1.1"`, `"1.2"`, or `"1.3"` (e.g., `"1.2"`).
   * - `http2`: a string indicating whether HTTP/2 is enabled — `"on"` or `"off"`
   *   (e.g., `"on"`).
   */
  value?: SettingValue;
}

/**
 * The TLS setting value. The type depends on the `setting_id` used in the request
 * path:
 *
 * - `ciphers`: an array of allowed cipher suite strings in BoringSSL format (e.g.,
 *   `["ECDHE-RSA-AES128-GCM-SHA256", "AES128-GCM-SHA256"]`).
 * - `min_tls_version`: a string indicating the minimum TLS version — one of
 *   `"1.0"`, `"1.1"`, `"1.2"`, or `"1.3"` (e.g., `"1.2"`).
 * - `http2`: a string indicating whether HTTP/2 is enabled — `"on"` or `"off"`
 *   (e.g., `"on"`).
 */
export type SettingValue = '1.0' | '1.1' | '1.2' | '1.3' | 'on' | 'off' | Array<string>;

/**
 * The TLS setting value. The type depends on the `setting_id` used in the request
 * path:
 *
 * - `ciphers`: an array of allowed cipher suite strings in BoringSSL format (e.g.,
 *   `["ECDHE-RSA-AES128-GCM-SHA256", "AES128-GCM-SHA256"]`).
 * - `min_tls_version`: a string indicating the minimum TLS version — one of
 *   `"1.0"`, `"1.1"`, `"1.2"`, or `"1.3"` (e.g., `"1.2"`).
 * - `http2`: a string indicating whether HTTP/2 is enabled — `"on"` or `"off"`
 *   (e.g., `"on"`).
 */
export type SettingValueParam = '1.0' | '1.1' | '1.2' | '1.3' | 'on' | 'off' | Array<string>;

export interface TLSListResponse {
  /**
   * This is the time the tls setting was originally created for this hostname.
   */
  created_at?: string;

  /**
   * The hostname for which the tls settings are set.
   */
  hostname?: string;

  /**
   * Deployment status for the given tls setting.
   */
  status?: string;

  /**
   * This is the time the tls setting was updated.
   */
  updated_at?: string;

  /**
   * The TLS setting value. The type depends on the `setting_id` used in the request
   * path:
   *
   * - `ciphers`: an array of allowed cipher suite strings in BoringSSL format (e.g.,
   *   `["ECDHE-RSA-AES128-GCM-SHA256", "AES128-GCM-SHA256"]`).
   * - `min_tls_version`: a string indicating the minimum TLS version — one of
   *   `"1.0"`, `"1.1"`, `"1.2"`, or `"1.3"` (e.g., `"1.2"`).
   * - `http2`: a string indicating whether HTTP/2 is enabled — `"on"` or `"off"`
   *   (e.g., `"on"`).
   */
  value?: SettingValue;
}

export interface TLSDeleteResponse {
  /**
   * This is the time the tls setting was originally created for this hostname.
   */
  created_at?: string;

  /**
   * The hostname for which the tls settings are set.
   */
  hostname?: string;

  /**
   * Deployment status for the given tls setting.
   */
  status?: string;

  /**
   * This is the time the tls setting was updated.
   */
  updated_at?: string;

  /**
   * The TLS setting value. The type depends on the `setting_id` used in the request
   * path:
   *
   * - `ciphers`: an array of allowed cipher suite strings in BoringSSL format (e.g.,
   *   `["ECDHE-RSA-AES128-GCM-SHA256", "AES128-GCM-SHA256"]`).
   * - `min_tls_version`: a string indicating the minimum TLS version — one of
   *   `"1.0"`, `"1.1"`, `"1.2"`, or `"1.3"` (e.g., `"1.2"`).
   * - `http2`: a string indicating whether HTTP/2 is enabled — `"on"` or `"off"`
   *   (e.g., `"on"`).
   */
  value?: SettingValue;
}

export interface TLSUpdateParams {
  /**
   * Path param: Identifier.
   */
  zone_id: string;

  /**
   * Path param: The TLS Setting name. The value type depends on the setting:
   *
   * - `ciphers`: value is an array of cipher suite strings (e.g.,
   *   `["ECDHE-RSA-AES128-GCM-SHA256", "AES128-GCM-SHA256"]`).
   * - `min_tls_version`: value is a TLS version string (`"1.0"`, `"1.1"`, `"1.2"`,
   *   or `"1.3"`).
   * - `http2`: value is `"on"` or `"off"`.
   */
  setting_id: 'ciphers' | 'min_tls_version' | 'http2';

  /**
   * Body param: The TLS setting value. The type depends on the `setting_id` used in
   * the request path:
   *
   * - `ciphers`: an array of allowed cipher suite strings in BoringSSL format (e.g.,
   *   `["ECDHE-RSA-AES128-GCM-SHA256", "AES128-GCM-SHA256"]`).
   * - `min_tls_version`: a string indicating the minimum TLS version — one of
   *   `"1.0"`, `"1.1"`, `"1.2"`, or `"1.3"` (e.g., `"1.2"`).
   * - `http2`: a string indicating whether HTTP/2 is enabled — `"on"` or `"off"`
   *   (e.g., `"on"`).
   */
  value: SettingValueParam;
}

export interface TLSListParams extends V4PagePaginationArrayParams {
  /**
   * Path param: Identifier.
   */
  zone_id: string;

  /**
   * Query param: Alias for per_page. Defaults to 50 when neither per_page nor limit
   * is provided. Takes precedence over per_page. Values above 1000 are capped
   * at 1000.
   */
  limit?: number;

  /**
   * Query param: Number of results to skip. Defaults to 0. Takes precedence over
   * page, including when offset is 0.
   */
  offset?: number;
}

export interface TLSDeleteParams {
  /**
   * Identifier.
   */
  zone_id: string;

  /**
   * The TLS Setting name. The value type depends on the setting:
   *
   * - `ciphers`: value is an array of cipher suite strings (e.g.,
   *   `["ECDHE-RSA-AES128-GCM-SHA256", "AES128-GCM-SHA256"]`).
   * - `min_tls_version`: value is a TLS version string (`"1.0"`, `"1.1"`, `"1.2"`,
   *   or `"1.3"`).
   * - `http2`: value is `"on"` or `"off"`.
   */
  setting_id: 'ciphers' | 'min_tls_version' | 'http2';
}

export interface TLSGetParams {
  /**
   * Identifier.
   */
  zone_id: string;

  /**
   * The TLS Setting name. The value type depends on the setting:
   *
   * - `ciphers`: value is an array of cipher suite strings (e.g.,
   *   `["ECDHE-RSA-AES128-GCM-SHA256", "AES128-GCM-SHA256"]`).
   * - `min_tls_version`: value is a TLS version string (`"1.0"`, `"1.1"`, `"1.2"`,
   *   or `"1.3"`).
   * - `http2`: value is `"on"` or `"off"`.
   */
  setting_id: 'ciphers' | 'min_tls_version' | 'http2';
}

export declare namespace TLS {
  export {
    type Setting as Setting,
    type SettingValue as SettingValue,
    type TLSListResponse as TLSListResponse,
    type TLSDeleteResponse as TLSDeleteResponse,
    type TLSListResponsesV4PagePaginationArray as TLSListResponsesV4PagePaginationArray,
    type TLSUpdateParams as TLSUpdateParams,
    type TLSListParams as TLSListParams,
    type TLSDeleteParams as TLSDeleteParams,
    type TLSGetParams as TLSGetParams,
  };
}
