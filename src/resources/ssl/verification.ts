// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as CertificatePacksAPI from './certificate-packs/certificate-packs';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseVerificationResource extends APIResource {
  static override readonly _key: readonly ['ssl', 'verification'] = Object.freeze([
    'ssl',
    'verification',
  ] as const);

  /**
   * Update the configured SSL validation method for a Universal SSL certificate
   * pack, or request another validation attempt for a pack in pending_validation.
   * This endpoint does not change the validation method for advanced certificates.
   * For an active certificate pack, a method-only update saves the method without
   * rerunning validation or replacing the active certificate. For a pack pending
   * validation, changing the method initializes validation using the requested
   * method. Cloudflare may select a different method during automatic renewal. Omit
   * validation_method, send an empty JSON object, or omit the request body to use
   * the current or default method. For a pack in pending_validation, keeping the
   * current method requests another validation attempt. Cloudflare may queue this
   * attempt rather than complete validation before returning. For an active pack, an
   * empty JSON object or a request without a body does not rerun DCV. The response
   * returns the current status and does not guarantee that validation has completed.
   * Available methods depend on the DNS setup and certificate authority. For Google
   * Trust Services, Let's Encrypt, and SSL.com, full DNS setups support txt only,
   * while partial DNS setups support txt or http. HTTP validation does not support
   * wildcard certificates. This endpoint allows four PATCH requests per zone per 60
   * seconds.
   *
   * @example
   * ```ts
   * const response = await client.ssl.verification.edit(
   *   'a77f8bd7-3b47-46b4-a6f1-75cf98109948',
   *   { zone_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  edit(
    certificatePackID: string,
    params: VerificationEditParams,
    options?: RequestOptions,
  ): APIPromise<VerificationEditResponse> {
    const { zone_id, ...body } = params;
    return (
      this._client.patch(path`/zones/${zone_id}/ssl/verification/${certificatePackID}`, {
        body,
        ...options,
      }) as APIPromise<{ result: VerificationEditResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Get SSL Verification Info for a Zone.
   *
   * @example
   * ```ts
   * const verifications = await client.ssl.verification.get({
   *   zone_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  get(params: VerificationGetParams, options?: RequestOptions): APIPromise<VerificationGetResponse> {
    const { zone_id, ...query } = params;
    return (
      this._client.get(path`/zones/${zone_id}/ssl/verification`, { query, ...options }) as APIPromise<{
        result: VerificationGetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class VerificationResource extends BaseVerificationResource {}

export interface Verification {
  /**
   * Current status of certificate.
   */
  certificate_status:
    | 'initializing'
    | 'authorizing'
    | 'active'
    | 'expired'
    | 'issuing'
    | 'timing_out'
    | 'pending_deployment';

  /**
   * Certificate Authority is manually reviewing the order.
   */
  brand_check?: boolean;

  /**
   * Certificate Pack UUID.
   */
  cert_pack_uuid?: string;

  /**
   * Certificate's signature algorithm.
   */
  signature?: 'ECDSAWithSHA256' | 'SHA1WithRSA' | 'SHA256WithRSA';

  /**
   * Validation method in use for a certificate pack order.
   */
  validation_method?: CertificatePacksAPI.ValidationMethod;

  /**
   * Certificate's required verification information.
   */
  verification_info?: Verification.VerificationInfo;

  /**
   * Status of the required verification information, omitted if verification status
   * is unknown.
   */
  verification_status?: boolean;

  /**
   * Method of verification.
   */
  verification_type?: 'cname' | 'meta tag';
}

export namespace Verification {
  /**
   * Certificate's required verification information.
   */
  export interface VerificationInfo {
    /**
     * Name of CNAME record.
     */
    record_name?: 'record_name' | 'http_url' | 'cname' | 'txt_name';

    /**
     * Target of CNAME record.
     */
    record_target?: 'record_value' | 'http_body' | 'cname_target' | 'txt_value';
  }
}

export interface VerificationEditResponse {
  /**
   * Result status.
   */
  status?: string;

  /**
   * SSL validation method.
   */
  validation_method?: 'http' | 'cname' | 'txt' | 'email';
}

export type VerificationGetResponse = Array<Verification>;

export interface VerificationEditParams {
  /**
   * Path param: Identifier.
   */
  zone_id: string;

  /**
   * Body param: SSL validation method.
   */
  validation_method?: 'http' | 'cname' | 'txt' | 'email';
}

export interface VerificationGetParams {
  /**
   * Path param: Identifier.
   */
  zone_id: string;

  /**
   * Query param: Immediately retry SSL Verification.
   */
  retry?: true;
}

export declare namespace VerificationResource {
  export {
    type Verification as Verification,
    type VerificationEditResponse as VerificationEditResponse,
    type VerificationGetResponse as VerificationGetResponse,
    type VerificationEditParams as VerificationEditParams,
    type VerificationGetParams as VerificationGetParams,
  };
}
