// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseInterconnects extends APIResource {
  static override readonly _key: readonly ['networkInterconnects', 'interconnects'] = Object.freeze([
    'networkInterconnects',
    'interconnects',
  ] as const);

  /**
   * Creates a new network interconnect for connecting Cloudflare's network to
   * external networks. Interconnects provide dedicated bandwidth and reduced latency
   * for traffic exchange.
   *
   * @example
   * ```ts
   * const interconnect =
   *   await client.networkInterconnects.interconnects.create({
   *     account_id: 'account_id',
   *     account: 'account',
   *     slot_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     type: 'type',
   *   });
   * ```
   */
  create(params: InterconnectCreateParams, options?: RequestOptions): APIPromise<InterconnectCreateResponse> {
    const { account_id, ...body } = params;
    return this._client.post(path`/accounts/${account_id}/cni/interconnects`, { body, ...options });
  }

  /**
   * Lists network interconnects of a single type configured for the account. The
   * `type` query parameter selects the type to list; when omitted, only `direct`
   * interconnects are returned.
   *
   * @example
   * ```ts
   * const interconnects =
   *   await client.networkInterconnects.interconnects.list({
   *     account_id: 'account_id',
   *   });
   * ```
   */
  list(params: InterconnectListParams, options?: RequestOptions): APIPromise<InterconnectListResponse> {
    const { account_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/cni/interconnects`, { query, ...options });
  }

  /**
   * Permanently removes a network interconnect configuration. The physical or
   * virtual connection will be terminated.
   *
   * @example
   * ```ts
   * await client.networkInterconnects.interconnects.delete(
   *   'icon',
   *   { account_id: 'account_id' },
   * );
   * ```
   */
  delete(icon: string, params: InterconnectDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { account_id } = params;
    return this._client.delete(path`/accounts/${account_id}/cni/interconnects/${icon}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Retrieves configuration and status details for a specific network interconnect.
   *
   * @example
   * ```ts
   * const interconnect =
   *   await client.networkInterconnects.interconnects.get(
   *     'icon',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  get(
    icon: string,
    params: InterconnectGetParams,
    options?: RequestOptions,
  ): APIPromise<InterconnectGetResponse> {
    const { account_id } = params;
    return this._client.get(path`/accounts/${account_id}/cni/interconnects/${icon}`, options);
  }

  /**
   * Downloads the Letter of Authorization (LOA) for a network interconnect, required
   * for physical cross-connect provisioning.
   *
   * @example
   * ```ts
   * await client.networkInterconnects.interconnects.loa(
   *   'icon',
   *   { account_id: 'account_id' },
   * );
   * ```
   */
  loa(icon: string, params: InterconnectLOAParams, options?: RequestOptions): APIPromise<void> {
    const { account_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/cni/interconnects/${icon}/loa`, {
      query,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Retrieves the default customer name that will be used in the LOA if no name is
   * provided to the `/accounts/{account_id}/cni/interconnects/{icon}/loa` endpoint.
   *
   * @example
   * ```ts
   * const response =
   *   await client.networkInterconnects.interconnects.loaDefaultName(
   *     'icon',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  loaDefaultName(
    icon: string,
    params: InterconnectLOADefaultNameParams,
    options?: RequestOptions,
  ): APIPromise<InterconnectLOADefaultNameResponse> {
    const { account_id } = params;
    return this._client.get(path`/accounts/${account_id}/cni/interconnects/${icon}/loa/default`, options);
  }

  /**
   * Gets the current operational status of a network interconnect, including link
   * state and traffic metrics.
   *
   * @example
   * ```ts
   * const response =
   *   await client.networkInterconnects.interconnects.status(
   *     'icon',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  status(
    icon: string,
    params: InterconnectStatusParams,
    options?: RequestOptions,
  ): APIPromise<InterconnectStatusResponse> {
    const { account_id } = params;
    return this._client.get(path`/accounts/${account_id}/cni/interconnects/${icon}/status`, options);
  }
}
export class Interconnects extends BaseInterconnects {}

export type InterconnectCreateResponse =
  | InterconnectCreateResponse.NscInterconnectPhysicalBody
  | InterconnectCreateResponse.NscInterconnectGcpPartnerBody;

export namespace InterconnectCreateResponse {
  export interface NscInterconnectPhysicalBody {
    facility: NscInterconnectPhysicalBody.Facility;

    name: string;

    /**
     * A Cloudflare site name.
     */
    site: string;

    slot_id: string;

    speed: string;

    type: string;

    virtual_port_reservation_id: string;

    ccr_device_name?: string | null;
  }

  export namespace NscInterconnectPhysicalBody {
    export interface Facility {
      address: Array<string>;

      name: string;
    }
  }

  export interface NscInterconnectGcpPartnerBody {
    name: string;

    region: string;

    type: string;

    virtual_port_reservation_id: string;

    /**
     * Bandwidth structure as visible through the customer-facing API.
     */
    speed?: '50M' | '100M' | '200M' | '300M' | '400M' | '500M' | '1G' | '2G' | '5G' | '10G' | '20G' | '50G';
  }
}

export interface InterconnectListResponse {
  items: Array<
    | InterconnectListResponse.NscInterconnectPhysicalBody
    | InterconnectListResponse.NscInterconnectGcpPartnerBody
  >;

  next?: number | null;
}

export namespace InterconnectListResponse {
  export interface NscInterconnectPhysicalBody {
    facility: NscInterconnectPhysicalBody.Facility;

    name: string;

    /**
     * A Cloudflare site name.
     */
    site: string;

    slot_id: string;

    speed: string;

    type: string;

    virtual_port_reservation_id: string;

    ccr_device_name?: string | null;
  }

  export namespace NscInterconnectPhysicalBody {
    export interface Facility {
      address: Array<string>;

      name: string;
    }
  }

  export interface NscInterconnectGcpPartnerBody {
    name: string;

    region: string;

    type: string;

    virtual_port_reservation_id: string;

    /**
     * Bandwidth structure as visible through the customer-facing API.
     */
    speed?: '50M' | '100M' | '200M' | '300M' | '400M' | '500M' | '1G' | '2G' | '5G' | '10G' | '20G' | '50G';
  }
}

export type InterconnectGetResponse =
  | InterconnectGetResponse.NscInterconnectPhysicalBody
  | InterconnectGetResponse.NscInterconnectGcpPartnerBody;

export namespace InterconnectGetResponse {
  export interface NscInterconnectPhysicalBody {
    facility: NscInterconnectPhysicalBody.Facility;

    name: string;

    /**
     * A Cloudflare site name.
     */
    site: string;

    slot_id: string;

    speed: string;

    type: string;

    virtual_port_reservation_id: string;

    ccr_device_name?: string | null;
  }

  export namespace NscInterconnectPhysicalBody {
    export interface Facility {
      address: Array<string>;

      name: string;
    }
  }

  export interface NscInterconnectGcpPartnerBody {
    name: string;

    region: string;

    type: string;

    virtual_port_reservation_id: string;

    /**
     * Bandwidth structure as visible through the customer-facing API.
     */
    speed?: '50M' | '100M' | '200M' | '300M' | '400M' | '500M' | '1G' | '2G' | '5G' | '10G' | '20G' | '50G';
  }
}

export interface InterconnectLOADefaultNameResponse {
  /**
   * The default customer name for the interconnect
   */
  name: string;
}

export type InterconnectStatusResponse =
  | InterconnectStatusResponse.Pending
  | InterconnectStatusResponse.Down
  | InterconnectStatusResponse.Unhealthy
  | InterconnectStatusResponse.Healthy;

export namespace InterconnectStatusResponse {
  export interface Pending {
    state: 'Pending';
  }

  export interface Down {
    state: 'Down';

    /**
     * Diagnostic information, if available
     */
    reason?: string | null;
  }

  export interface Unhealthy {
    state: 'Unhealthy';

    /**
     * Diagnostic information, if available
     */
    reason?: string | null;
  }

  export interface Healthy {
    state: 'Healthy';
  }
}

export type InterconnectCreateParams =
  | InterconnectCreateParams.NscInterconnectCreatePhysicalBody
  | InterconnectCreateParams.NscInterconnectCreateGcpPartnerBody;

export declare namespace InterconnectCreateParams {
  export interface NscInterconnectCreatePhysicalBody {
    /**
     * Path param: Customer account tag
     */
    account_id: string;

    /**
     * Body param
     */
    account: string;

    /**
     * Body param
     */
    slot_id: string;

    /**
     * Body param
     */
    type: string;

    /**
     * Body param
     */
    speed?: string | null;
  }

  export interface NscInterconnectCreateGcpPartnerBody {
    /**
     * Path param: Customer account tag
     */
    account_id: string;

    /**
     * Body param
     */
    account: string;

    /**
     * Body param: Bandwidth structure as visible through the customer-facing API.
     */
    bandwidth:
      | '50M'
      | '100M'
      | '200M'
      | '300M'
      | '400M'
      | '500M'
      | '1G'
      | '2G'
      | '5G'
      | '10G'
      | '20G'
      | '50G';

    /**
     * Body param: Pairing key provided by GCP
     */
    pairing_key: string;

    /**
     * Body param
     */
    type: string;
  }
}

export interface InterconnectListParams {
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
   * Query param: If specified, only show interconnects located at the given site
   */
  site?: string | null;

  /**
   * Query param: Type of interconnect to list, such as `direct` or `gcp_partner`.
   * Defaults to `direct`.
   */
  type?: string | null;
}

export interface InterconnectDeleteParams {
  /**
   * Customer account tag
   */
  account_id: string;
}

export interface InterconnectGetParams {
  /**
   * Customer account tag
   */
  account_id: string;
}

export interface InterconnectLOAParams {
  /**
   * Path param: Customer account tag
   */
  account_id: string;

  /**
   * Query param: Custom name to use in the LOA instead of the account name (200
   * Character limit)
   */
  name?: string | null;
}

export interface InterconnectLOADefaultNameParams {
  /**
   * Customer account tag
   */
  account_id: string;
}

export interface InterconnectStatusParams {
  /**
   * Customer account tag
   */
  account_id: string;
}

export declare namespace Interconnects {
  export {
    type InterconnectCreateResponse as InterconnectCreateResponse,
    type InterconnectListResponse as InterconnectListResponse,
    type InterconnectGetResponse as InterconnectGetResponse,
    type InterconnectLOADefaultNameResponse as InterconnectLOADefaultNameResponse,
    type InterconnectStatusResponse as InterconnectStatusResponse,
    type InterconnectCreateParams as InterconnectCreateParams,
    type InterconnectListParams as InterconnectListParams,
    type InterconnectDeleteParams as InterconnectDeleteParams,
    type InterconnectGetParams as InterconnectGetParams,
    type InterconnectLOAParams as InterconnectLOAParams,
    type InterconnectLOADefaultNameParams as InterconnectLOADefaultNameParams,
    type InterconnectStatusParams as InterconnectStatusParams,
  };
}
