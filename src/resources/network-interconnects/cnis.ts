// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseCNIs extends APIResource {
  static override readonly _key: readonly ['networkInterconnects', 'cnis'] = Object.freeze([
    'networkInterconnects',
    'cnis',
  ] as const);

  /**
   * Creates a new Cloud Network Interconnect (CNI) for private network connectivity
   * between Cloudflare and your infrastructure. CNIs enable dedicated,
   * high-performance network links.
   *
   * @example
   * ```ts
   * const cni = await client.networkInterconnects.cnis.create({
   *   account_id: 'account_id',
   *   account: 'account',
   *   interconnect: 'interconnect',
   *   magic: {
   *     conduit_name: 'conduit_name',
   *     description: 'description',
   *     mtu: 0,
   *   },
   * });
   * ```
   */
  create(params: CNICreateParams, options?: RequestOptions): APIPromise<CNICreateResponse> {
    const { account_id, ...body } = params;
    return this._client.post(path`/accounts/${account_id}/cni/cnis`, { body, ...options });
  }

  /**
   * Updates the configuration of an existing Cloud Network Interconnect (CNI),
   * including connection parameters and routing settings.
   *
   * @example
   * ```ts
   * const cni = await client.networkInterconnects.cnis.update(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   {
   *     account_id: 'account_id',
   *     id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     account: 'account',
   *     cust_ip: '192.168.3.4/31',
   *     interconnect: 'interconnect',
   *     magic: {
   *       conduit_name: 'conduit_name',
   *       description: 'description',
   *       mtu: 0,
   *     },
   *     p2p_ip: '192.168.3.4/31',
   *   },
   * );
   * ```
   */
  update(cni: string, params: CNIUpdateParams, options?: RequestOptions): APIPromise<CNIUpdateResponse> {
    const { account_id, ...body } = params;
    return this._client.put(path`/accounts/${account_id}/cni/cnis/${cni}`, { body, ...options });
  }

  /**
   * Lists all Cloud Network Interconnects (CNIs) configured for the account, showing
   * connection status and parameters.
   *
   * @example
   * ```ts
   * const cnis = await client.networkInterconnects.cnis.list({
   *   account_id: 'account_id',
   * });
   * ```
   */
  list(params: CNIListParams, options?: RequestOptions): APIPromise<CNIListResponse> {
    const { account_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/cni/cnis`, { query, ...options });
  }

  /**
   * Permanently removes a Cloud Network Interconnect (CNI) configuration. The
   * private network connection will be terminated.
   *
   * @example
   * ```ts
   * await client.networkInterconnects.cnis.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   { account_id: 'account_id' },
   * );
   * ```
   */
  delete(cni: string, params: CNIDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { account_id } = params;
    return this._client.delete(path`/accounts/${account_id}/cni/cnis/${cni}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Retrieves configuration details for a specific Cloud Network Interconnect (CNI),
   * including connection status and parameters.
   *
   * @example
   * ```ts
   * const cni = await client.networkInterconnects.cnis.get(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   { account_id: 'account_id' },
   * );
   * ```
   */
  get(cni: string, params: CNIGetParams, options?: RequestOptions): APIPromise<CNIGetResponse> {
    const { account_id } = params;
    return this._client.get(path`/accounts/${account_id}/cni/cnis/${cni}`, options);
  }
}
export class CNIs extends BaseCNIs {}

export interface CNICreateResponse {
  id: string;

  /**
   * Customer account tag
   */
  account: string;

  /**
   * Customer end of the point-to-point link
   *
   * This should always be inside the same prefix as `p2p_ip`.
   */
  cust_ip: string;

  /**
   * Interconnect identifier hosting this CNI
   */
  interconnect: string;

  magic: CNICreateResponse.Magic;

  /**
   * Cloudflare end of the point-to-point link
   */
  p2p_ip: string;

  /**
   * BGP Control settings. For non-GCP CNIs, null disables BGP Control. GCP CNIs
   * require BGP configuration, so explicit null is rejected; omission preserves
   * stored settings or repairs missing settings with the Google defaults.
   */
  bgp?: CNICreateResponse.BGP | null;

  /**
   * Controls the customer-facing route exchange behavior. Omitting this field during
   * an update preserves the current mode. When enabling BGP on a BGP-disabled CNI,
   * an omitted or null mode defaults to AdvertiseOnly. Otherwise, null clears the
   * explicitly selected mode.
   */
  bgp_mode?: 'dynamic_route_exchange' | 'advertise_only' | null;
}

export namespace CNICreateResponse {
  export interface Magic {
    conduit_name: string;

    description: string;

    mtu: number;
  }

  /**
   * BGP Control settings. For non-GCP CNIs, null disables BGP Control. GCP CNIs
   * require BGP configuration, so explicit null is rejected; omission preserves
   * stored settings or repairs missing settings with the Google defaults.
   */
  export interface BGP {
    /**
     * ASN used on the customer end of the BGP session
     */
    customer_asn: number;

    /**
     * Extra set of static prefixes to advertise to the customer's end of the session
     * Prefixes containing host bits will be normalized to contain network bits only.
     * Duplicates are not allowed.
     */
    extra_prefixes: Array<string>;

    /**
     * MD5 key to use for session authentication.
     *
     * Note that _this is not a security measure_. MD5 is not a valid security
     * mechanism, and the key is not treated as a secret value. This is _only_
     * supported for preventing misconfiguration, not for defending against malicious
     * attacks.
     *
     * The MD5 key, if set, must be of non-zero length and consist only of the
     * following types of character:
     *
     * - ASCII alphanumerics: `[a-zA-Z0-9]`
     * - Special characters in the set `'!@#$%^&*()+[]{}<>/.,;:_-~`= \|`
     *
     * In other words, MD5 keys may contain any printable ASCII character aside from
     * newline (0x0A), quotation mark (`"`), vertical tab (0x0B), carriage return
     * (0x0D), tab (0x09), form feed (0x0C), and the question mark (`?`). Requests
     * specifying an MD5 key with one or more of these disallowed characters will be
     * rejected.
     */
    md5_key?: string | null;
  }
}

export interface CNIUpdateResponse {
  id: string;

  /**
   * Customer account tag
   */
  account: string;

  /**
   * Customer end of the point-to-point link
   *
   * This should always be inside the same prefix as `p2p_ip`.
   */
  cust_ip: string;

  /**
   * Interconnect identifier hosting this CNI
   */
  interconnect: string;

  magic: CNIUpdateResponse.Magic;

  /**
   * Cloudflare end of the point-to-point link
   */
  p2p_ip: string;

  /**
   * BGP Control settings. For non-GCP CNIs, null disables BGP Control. GCP CNIs
   * require BGP configuration, so explicit null is rejected; omission preserves
   * stored settings or repairs missing settings with the Google defaults.
   */
  bgp?: CNIUpdateResponse.BGP | null;

  /**
   * Controls the customer-facing route exchange behavior. Omitting this field during
   * an update preserves the current mode. When enabling BGP on a BGP-disabled CNI,
   * an omitted or null mode defaults to AdvertiseOnly. Otherwise, null clears the
   * explicitly selected mode.
   */
  bgp_mode?: 'dynamic_route_exchange' | 'advertise_only' | null;
}

export namespace CNIUpdateResponse {
  export interface Magic {
    conduit_name: string;

    description: string;

    mtu: number;
  }

  /**
   * BGP Control settings. For non-GCP CNIs, null disables BGP Control. GCP CNIs
   * require BGP configuration, so explicit null is rejected; omission preserves
   * stored settings or repairs missing settings with the Google defaults.
   */
  export interface BGP {
    /**
     * ASN used on the customer end of the BGP session
     */
    customer_asn: number;

    /**
     * Extra set of static prefixes to advertise to the customer's end of the session
     * Prefixes containing host bits will be normalized to contain network bits only.
     * Duplicates are not allowed.
     */
    extra_prefixes: Array<string>;

    /**
     * MD5 key to use for session authentication.
     *
     * Note that _this is not a security measure_. MD5 is not a valid security
     * mechanism, and the key is not treated as a secret value. This is _only_
     * supported for preventing misconfiguration, not for defending against malicious
     * attacks.
     *
     * The MD5 key, if set, must be of non-zero length and consist only of the
     * following types of character:
     *
     * - ASCII alphanumerics: `[a-zA-Z0-9]`
     * - Special characters in the set `'!@#$%^&*()+[]{}<>/.,;:_-~`= \|`
     *
     * In other words, MD5 keys may contain any printable ASCII character aside from
     * newline (0x0A), quotation mark (`"`), vertical tab (0x0B), carriage return
     * (0x0D), tab (0x09), form feed (0x0C), and the question mark (`?`). Requests
     * specifying an MD5 key with one or more of these disallowed characters will be
     * rejected.
     */
    md5_key?: string | null;
  }
}

export interface CNIListResponse {
  items: Array<CNIListResponse.Item>;

  next?: number | null;
}

export namespace CNIListResponse {
  export interface Item {
    id: string;

    /**
     * Customer account tag
     */
    account: string;

    /**
     * Customer end of the point-to-point link
     *
     * This should always be inside the same prefix as `p2p_ip`.
     */
    cust_ip: string;

    /**
     * Interconnect identifier hosting this CNI
     */
    interconnect: string;

    magic: Item.Magic;

    /**
     * Cloudflare end of the point-to-point link
     */
    p2p_ip: string;

    /**
     * BGP Control settings. For non-GCP CNIs, null disables BGP Control. GCP CNIs
     * require BGP configuration, so explicit null is rejected; omission preserves
     * stored settings or repairs missing settings with the Google defaults.
     */
    bgp?: Item.BGP | null;

    /**
     * Controls the customer-facing route exchange behavior. Omitting this field during
     * an update preserves the current mode. When enabling BGP on a BGP-disabled CNI,
     * an omitted or null mode defaults to AdvertiseOnly. Otherwise, null clears the
     * explicitly selected mode.
     */
    bgp_mode?: 'dynamic_route_exchange' | 'advertise_only' | null;
  }

  export namespace Item {
    export interface Magic {
      conduit_name: string;

      description: string;

      mtu: number;
    }

    /**
     * BGP Control settings. For non-GCP CNIs, null disables BGP Control. GCP CNIs
     * require BGP configuration, so explicit null is rejected; omission preserves
     * stored settings or repairs missing settings with the Google defaults.
     */
    export interface BGP {
      /**
       * ASN used on the customer end of the BGP session
       */
      customer_asn: number;

      /**
       * Extra set of static prefixes to advertise to the customer's end of the session
       * Prefixes containing host bits will be normalized to contain network bits only.
       * Duplicates are not allowed.
       */
      extra_prefixes: Array<string>;

      /**
       * MD5 key to use for session authentication.
       *
       * Note that _this is not a security measure_. MD5 is not a valid security
       * mechanism, and the key is not treated as a secret value. This is _only_
       * supported for preventing misconfiguration, not for defending against malicious
       * attacks.
       *
       * The MD5 key, if set, must be of non-zero length and consist only of the
       * following types of character:
       *
       * - ASCII alphanumerics: `[a-zA-Z0-9]`
       * - Special characters in the set `'!@#$%^&*()+[]{}<>/.,;:_-~`= \|`
       *
       * In other words, MD5 keys may contain any printable ASCII character aside from
       * newline (0x0A), quotation mark (`"`), vertical tab (0x0B), carriage return
       * (0x0D), tab (0x09), form feed (0x0C), and the question mark (`?`). Requests
       * specifying an MD5 key with one or more of these disallowed characters will be
       * rejected.
       */
      md5_key?: string | null;
    }
  }
}

export interface CNIGetResponse {
  id: string;

  /**
   * Customer account tag
   */
  account: string;

  /**
   * Customer end of the point-to-point link
   *
   * This should always be inside the same prefix as `p2p_ip`.
   */
  cust_ip: string;

  /**
   * Interconnect identifier hosting this CNI
   */
  interconnect: string;

  magic: CNIGetResponse.Magic;

  /**
   * Cloudflare end of the point-to-point link
   */
  p2p_ip: string;

  /**
   * BGP Control settings. For non-GCP CNIs, null disables BGP Control. GCP CNIs
   * require BGP configuration, so explicit null is rejected; omission preserves
   * stored settings or repairs missing settings with the Google defaults.
   */
  bgp?: CNIGetResponse.BGP | null;

  /**
   * Controls the customer-facing route exchange behavior. Omitting this field during
   * an update preserves the current mode. When enabling BGP on a BGP-disabled CNI,
   * an omitted or null mode defaults to AdvertiseOnly. Otherwise, null clears the
   * explicitly selected mode.
   */
  bgp_mode?: 'dynamic_route_exchange' | 'advertise_only' | null;
}

export namespace CNIGetResponse {
  export interface Magic {
    conduit_name: string;

    description: string;

    mtu: number;
  }

  /**
   * BGP Control settings. For non-GCP CNIs, null disables BGP Control. GCP CNIs
   * require BGP configuration, so explicit null is rejected; omission preserves
   * stored settings or repairs missing settings with the Google defaults.
   */
  export interface BGP {
    /**
     * ASN used on the customer end of the BGP session
     */
    customer_asn: number;

    /**
     * Extra set of static prefixes to advertise to the customer's end of the session
     * Prefixes containing host bits will be normalized to contain network bits only.
     * Duplicates are not allowed.
     */
    extra_prefixes: Array<string>;

    /**
     * MD5 key to use for session authentication.
     *
     * Note that _this is not a security measure_. MD5 is not a valid security
     * mechanism, and the key is not treated as a secret value. This is _only_
     * supported for preventing misconfiguration, not for defending against malicious
     * attacks.
     *
     * The MD5 key, if set, must be of non-zero length and consist only of the
     * following types of character:
     *
     * - ASCII alphanumerics: `[a-zA-Z0-9]`
     * - Special characters in the set `'!@#$%^&*()+[]{}<>/.,;:_-~`= \|`
     *
     * In other words, MD5 keys may contain any printable ASCII character aside from
     * newline (0x0A), quotation mark (`"`), vertical tab (0x0B), carriage return
     * (0x0D), tab (0x09), form feed (0x0C), and the question mark (`?`). Requests
     * specifying an MD5 key with one or more of these disallowed characters will be
     * rejected.
     */
    md5_key?: string | null;
  }
}

export interface CNICreateParams {
  /**
   * Path param: Customer account tag
   */
  account_id: string;

  /**
   * Body param: Customer account tag
   */
  account: string;

  /**
   * Body param
   */
  interconnect: string;

  /**
   * Body param
   */
  magic: CNICreateParams.Magic;

  /**
   * Body param: BGP Control settings. For GCP CNIs, omitting this field or setting
   * it to null enables BGP with the Google ASN and AdvertiseOnly mode by default.
   * For other CNI types, omission or null leaves BGP disabled.
   */
  bgp?: CNICreateParams.BGP | null;
}

export namespace CNICreateParams {
  export interface Magic {
    conduit_name: string;

    description: string;

    mtu: number;
  }

  /**
   * BGP Control settings. For GCP CNIs, omitting this field or setting it to null
   * enables BGP with the Google ASN and AdvertiseOnly mode by default. For other CNI
   * types, omission or null leaves BGP disabled.
   */
  export interface BGP {
    /**
     * ASN used on the customer end of the BGP session
     */
    customer_asn: number;

    /**
     * Extra set of static prefixes to advertise to the customer's end of the session
     * Prefixes containing host bits will be normalized to contain network bits only.
     * Duplicates are not allowed.
     */
    extra_prefixes: Array<string>;

    /**
     * MD5 key to use for session authentication.
     *
     * Note that _this is not a security measure_. MD5 is not a valid security
     * mechanism, and the key is not treated as a secret value. This is _only_
     * supported for preventing misconfiguration, not for defending against malicious
     * attacks.
     *
     * The MD5 key, if set, must be of non-zero length and consist only of the
     * following types of character:
     *
     * - ASCII alphanumerics: `[a-zA-Z0-9]`
     * - Special characters in the set `'!@#$%^&*()+[]{}<>/.,;:_-~`= \|`
     *
     * In other words, MD5 keys may contain any printable ASCII character aside from
     * newline (0x0A), quotation mark (`"`), vertical tab (0x0B), carriage return
     * (0x0D), tab (0x09), form feed (0x0C), and the question mark (`?`). Requests
     * specifying an MD5 key with one or more of these disallowed characters will be
     * rejected.
     */
    md5_key?: string | null;
  }
}

export interface CNIUpdateParams {
  /**
   * Path param: Customer account tag
   */
  account_id: string;

  /**
   * Body param
   */
  id: string;

  /**
   * Body param: Customer account tag
   */
  account: string;

  /**
   * Body param: Customer end of the point-to-point link
   *
   * This should always be inside the same prefix as `p2p_ip`.
   */
  cust_ip: string;

  /**
   * Body param: Interconnect identifier hosting this CNI
   */
  interconnect: string;

  /**
   * Body param
   */
  magic: CNIUpdateParams.Magic;

  /**
   * Body param: Cloudflare end of the point-to-point link
   */
  p2p_ip: string;

  /**
   * Body param: BGP Control settings. For non-GCP CNIs, null disables BGP Control.
   * GCP CNIs require BGP configuration, so explicit null is rejected; omission
   * preserves stored settings or repairs missing settings with the Google defaults.
   */
  bgp?: CNIUpdateParams.BGP | null;

  /**
   * Body param: Controls the customer-facing route exchange behavior. Omitting this
   * field during an update preserves the current mode. When enabling BGP on a
   * BGP-disabled CNI, an omitted or null mode defaults to AdvertiseOnly. Otherwise,
   * null clears the explicitly selected mode.
   */
  bgp_mode?: 'dynamic_route_exchange' | 'advertise_only' | null;
}

export namespace CNIUpdateParams {
  export interface Magic {
    conduit_name: string;

    description: string;

    mtu: number;
  }

  /**
   * BGP Control settings. For non-GCP CNIs, null disables BGP Control. GCP CNIs
   * require BGP configuration, so explicit null is rejected; omission preserves
   * stored settings or repairs missing settings with the Google defaults.
   */
  export interface BGP {
    /**
     * ASN used on the customer end of the BGP session
     */
    customer_asn: number;

    /**
     * Extra set of static prefixes to advertise to the customer's end of the session
     * Prefixes containing host bits will be normalized to contain network bits only.
     * Duplicates are not allowed.
     */
    extra_prefixes: Array<string>;

    /**
     * MD5 key to use for session authentication.
     *
     * Note that _this is not a security measure_. MD5 is not a valid security
     * mechanism, and the key is not treated as a secret value. This is _only_
     * supported for preventing misconfiguration, not for defending against malicious
     * attacks.
     *
     * The MD5 key, if set, must be of non-zero length and consist only of the
     * following types of character:
     *
     * - ASCII alphanumerics: `[a-zA-Z0-9]`
     * - Special characters in the set `'!@#$%^&*()+[]{}<>/.,;:_-~`= \|`
     *
     * In other words, MD5 keys may contain any printable ASCII character aside from
     * newline (0x0A), quotation mark (`"`), vertical tab (0x0B), carriage return
     * (0x0D), tab (0x09), form feed (0x0C), and the question mark (`?`). Requests
     * specifying an MD5 key with one or more of these disallowed characters will be
     * rejected.
     */
    md5_key?: string | null;
  }
}

export interface CNIListParams {
  /**
   * Path param: Customer account tag
   */
  account_id: string;

  /**
   * Query param
   */
  cursor?: number | null;

  /**
   * Query param
   */
  limit?: number | null;

  /**
   * Query param: If specified, only show CNIs associated with the specified slot
   */
  slot?: string | null;

  /**
   * Query param: If specified, only show cnis associated with the specified tunnel
   * id
   */
  tunnel_id?: string | null;
}

export interface CNIDeleteParams {
  /**
   * Customer account tag
   */
  account_id: string;
}

export interface CNIGetParams {
  /**
   * Customer account tag
   */
  account_id: string;
}

export declare namespace CNIs {
  export {
    type CNICreateResponse as CNICreateResponse,
    type CNIUpdateResponse as CNIUpdateResponse,
    type CNIListResponse as CNIListResponse,
    type CNIGetResponse as CNIGetResponse,
    type CNICreateParams as CNICreateParams,
    type CNIUpdateParams as CNIUpdateParams,
    type CNIListParams as CNIListParams,
    type CNIDeleteParams as CNIDeleteParams,
    type CNIGetParams as CNIGetParams,
  };
}
