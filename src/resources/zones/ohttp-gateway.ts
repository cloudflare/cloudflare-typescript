// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseOhttpGateway extends APIResource {
  static override readonly _key: readonly ['zones', 'ohttpGateway'] = Object.freeze([
    'zones',
    'ohttpGateway',
  ] as const);

  /**
   * Idempotently enables OHTTP Gateway for the zone. Requires product subscription
   * to call.
   *
   * @example
   * ```ts
   * const ohttpGateway = await client.zones.ohttpGateway.create(
   *   { zone_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  create(params: OhttpGatewayCreateParams, options?: RequestOptions): APIPromise<OhttpGatewayCreateResponse> {
    const { zone_id } = params;
    return (
      this._client.put(path`/zones/${zone_id}/settings/ohttp-gateway`, options) as APIPromise<{
        result: OhttpGatewayCreateResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Idempotently disables Oblivious HTTP Gateway for the zone. Requires product
   * subscription to call.
   *
   * @example
   * ```ts
   * const ohttpGateway = await client.zones.ohttpGateway.delete(
   *   { zone_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  delete(params: OhttpGatewayDeleteParams, options?: RequestOptions): APIPromise<OhttpGatewayDeleteResponse> {
    const { zone_id } = params;
    return (
      this._client.delete(path`/zones/${zone_id}/settings/ohttp-gateway`, options) as APIPromise<{
        result: OhttpGatewayDeleteResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Returns the state of Oblivious HTTP enablement for the zone. Requires product
   * subscription to call.
   *
   * @example
   * ```ts
   * const ohttpGateway = await client.zones.ohttpGateway.get({
   *   zone_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  get(params: OhttpGatewayGetParams, options?: RequestOptions): APIPromise<OhttpGatewayGetResponse> {
    const { zone_id } = params;
    return (
      this._client.get(path`/zones/${zone_id}/settings/ohttp-gateway`, options) as APIPromise<{
        result: OhttpGatewayGetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class OhttpGateway extends BaseOhttpGateway {}

export type OhttpGatewayCreateResponse = 'on' | 'off';

export type OhttpGatewayDeleteResponse = 'on' | 'off';

export type OhttpGatewayGetResponse = 'on' | 'off';

export interface OhttpGatewayCreateParams {
  /**
   * The zone tag.
   */
  zone_id: string;
}

export interface OhttpGatewayDeleteParams {
  /**
   * The zone tag.
   */
  zone_id: string;
}

export interface OhttpGatewayGetParams {
  /**
   * The zone tag.
   */
  zone_id: string;
}

export declare namespace OhttpGateway {
  export {
    type OhttpGatewayCreateResponse as OhttpGatewayCreateResponse,
    type OhttpGatewayDeleteResponse as OhttpGatewayDeleteResponse,
    type OhttpGatewayGetResponse as OhttpGatewayGetResponse,
    type OhttpGatewayCreateParams as OhttpGatewayCreateParams,
    type OhttpGatewayDeleteParams as OhttpGatewayDeleteParams,
    type OhttpGatewayGetParams as OhttpGatewayGetParams,
  };
}
