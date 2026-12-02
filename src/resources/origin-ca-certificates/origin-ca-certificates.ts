// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as CertificatePacksAPI from '../ssl/certificate-packs/certificate-packs';
import { APIPromise } from '../../core/api-promise';
import { PagePromise, V4PagePaginationArray, type V4PagePaginationArrayParams } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseOriginCACertificates extends APIResource {
  static override readonly _key: readonly ['originCACertificates'] = Object.freeze([
    'originCACertificates',
  ] as const);

  /**
   * Create an Origin CA certificate. For `keyless-certificate` requests, `zone_id`
   * is required and the response contains only `id`, `certificate`, and
   * `expires_on`. You can use an Origin CA Key as your User Service Key or an API
   * token when calling this endpoint ([see above](#requests)).
   *
   * @example
   * ```ts
   * const originCACertificate =
   *   await client.originCACertificates.create({
   *     csr: '-----BEGIN CERTIFICATE REQUEST-----\nMIICxzCCAa8CAQAwSDELMAkGA1UEBhMCVVMxFjAUBgNVBAgTDVNhbiBGcmFuY2lz\nY28xCzAJBgNVBAcTAkNBMRQwEgYDVQQDEwtleGFtcGxlLm5ldDCCASIwDQYJKoZI\nhvcNAQEBBQADggEPADCCAQoCggEBALxejtu4b+jPdFeFi6OUsye8TYJQBm3WfCvL\nHu5EvijMO/4Z2TImwASbwUF7Ir8OLgH+mGlQZeqyNvGoSOMEaZVXcYfpR1hlVak8\n4GGVr+04IGfOCqaBokaBFIwzclGZbzKmLGwIQioNxGfqFm6RGYGA3be2Je2iseBc\nN8GV1wYmvYE0RR+yWweJCTJ157exyRzu7sVxaEW9F87zBQLyOnwXc64rflXslRqi\ng7F7w5IaQYOl8yvmk/jEPCAha7fkiUfEpj4N12+oPRiMvleJF98chxjD4MH39c5I\nuOslULhrWunfh7GB1jwWNA9y44H0snrf+xvoy2TcHmxvma9Eln8CAwEAAaA6MDgG\nCSqGSIb3DQEJDjErMCkwJwYDVR0RBCAwHoILZXhhbXBsZS5uZXSCD3d3dy5leGFt\ncGxlLm5ldDANBgkqhkiG9w0BAQsFAAOCAQEAcBaX6dOnI8ncARrI9ZSF2AJX+8mx\npTHY2+Y2C0VvrVDGMtbBRH8R9yMbqWtlxeeNGf//LeMkSKSFa4kbpdx226lfui8/\nauRDBTJGx2R1ccUxmLZXx4my0W5iIMxunu+kez+BDlu7bTT2io0uXMRHue4i6quH\nyc5ibxvbJMjR7dqbcanVE10/34oprzXQsJ/VmSuZNXtjbtSKDlmcpw6To/eeAJ+J\nhXykcUihvHyG4A1m2R6qpANBjnA0pHexfwM/SgfzvpbvUg0T1ubmer8BgTwCKIWs\ndcWYTthM51JIqRBfNqy4QcBnX+GY05yltEEswQI55wdiS3CjTTA67sdbcQ==\n-----END CERTIFICATE REQUEST-----',
   *     hostnames: [
   *       'example.com',
   *       '*.example.com',
   *       'sub.example.com',
   *     ],
   *     request_type: 'origin-rsa',
   *   });
   * ```
   */
  create(body: OriginCACertificateCreateParams, options?: RequestOptions): APIPromise<OriginCACertificate> {
    return (
      this._client.post('/certificates', { body, ...options }) as APIPromise<{ result: OriginCACertificate }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * List all existing Origin CA certificates for a given zone. Revoked certificates
   * are not included. You can use an Origin CA Key as your User Service Key or an
   * API token when calling this endpoint ([see above](#requests)).
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const originCACertificate of client.originCACertificates.list(
   *   { zone_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    query: OriginCACertificateListParams,
    options?: RequestOptions,
  ): PagePromise<OriginCACertificatesV4PagePaginationArray, OriginCACertificate> {
    return this._client.getAPIList('/certificates', V4PagePaginationArray<OriginCACertificate>, {
      query,
      ...options,
    });
  }

  /**
   * Revoke an existing Origin CA certificate by its serial number. You can use an
   * Origin CA Key as your User Service Key or an API token when calling this
   * endpoint ([see above](#requests)).
   *
   * @example
   * ```ts
   * const originCACertificate =
   *   await client.originCACertificates.delete(
   *     '328578533902268680212849205732770752308931942346',
   *   );
   * ```
   */
  delete(certificateID: string, options?: RequestOptions): APIPromise<OriginCACertificateDeleteResponse> {
    return (
      this._client.delete(path`/certificates/${certificateID}`, options) as APIPromise<{
        result: OriginCACertificateDeleteResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Get an existing Origin CA certificate by its serial number. You can use an
   * Origin CA Key as your User Service Key or an API token when calling this
   * endpoint ([see above](#requests)).
   *
   * @example
   * ```ts
   * const originCACertificate =
   *   await client.originCACertificates.get(
   *     '328578533902268680212849205732770752308931942346',
   *   );
   * ```
   */
  get(certificateID: string, options?: RequestOptions): APIPromise<OriginCACertificate> {
    return (
      this._client.get(path`/certificates/${certificateID}`, options) as APIPromise<{
        result: OriginCACertificate;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class OriginCACertificates extends BaseOriginCACertificates {}

export type OriginCACertificatesV4PagePaginationArray = V4PagePaginationArray<OriginCACertificate>;

export interface OriginCACertificate {
  /**
   * The x509 serial number of the Origin CA certificate.
   */
  id?: string;

  /**
   * The Origin CA certificate. Will be newline-encoded.
   */
  certificate?: string;

  /**
   * The Certificate Signing Request (CSR). Must be newline-encoded.
   */
  csr?: string;

  /**
   * When the certificate will expire.
   */
  expires_on?: string;

  /**
   * Array of hostnames or wildcard names bound to the certificate. Hostnames must be
   * fully qualified domain names (FQDNs) belonging to zones on your account (e.g.,
   * `example.com` or `sub.example.com`). Wildcards are supported only as a `*.`
   * prefix for a single level (e.g., `*.example.com`). Double wildcards
   * (`*.*.example.com`) and interior wildcards (`foo.*.example.com`) are not
   * allowed. The wildcard suffix must be a multi-label domain (`*.example.com` is
   * valid, but `*.com` is not). Unicode/IDN hostnames are accepted and automatically
   * converted to punycode.
   */
  hostnames?: Array<string>;

  /**
   * Signature type desired on certificate ("origin-rsa" (rsa), "origin-ecc" (ecdsa),
   * or "keyless-certificate" (for Keyless SSL servers).
   */
  request_type?: Shared.CertificateRequestType;

  /**
   * The number of days for which the certificate was requested to be valid. Only
   * returned in the Create Certificate response, where it echoes the requested
   * value. Not returned when getting or listing certificates.
   */
  requested_validity?: 7 | 30 | 90 | 365 | 730 | 1095 | 5475;

  /**
   * When the certificate was revoked.
   */
  revoked_at?: string;
}

export interface OriginCACertificateDeleteResponse {
  /**
   * The x509 serial number of the Origin CA certificate.
   */
  id?: string;

  /**
   * When the certificate was revoked.
   */
  revoked_at?: string;
}

export interface OriginCACertificateCreateParams {
  /**
   * The Certificate Signing Request (CSR). Must be newline-encoded.
   */
  csr: string;

  /**
   * Array of hostnames or wildcard names bound to the certificate. Hostnames must be
   * fully qualified domain names (FQDNs) belonging to zones on your account (e.g.,
   * `example.com` or `sub.example.com`). Wildcards are supported only as a `*.`
   * prefix for a single level (e.g., `*.example.com`). Double wildcards
   * (`*.*.example.com`) and interior wildcards (`foo.*.example.com`) are not
   * allowed. The wildcard suffix must be a multi-label domain (`*.example.com` is
   * valid, but `*.com` is not). Unicode/IDN hostnames are accepted and automatically
   * converted to punycode.
   */
  hostnames: Array<string>;

  /**
   * Signature type desired on certificate ("origin-rsa" (rsa), "origin-ecc" (ecdsa),
   * or "keyless-certificate" (for Keyless SSL servers).
   */
  request_type: Shared.CertificateRequestTypeParam;

  /**
   * The number of days for which the certificate should be valid.
   */
  requested_validity?: CertificatePacksAPI.RequestValidityParam;

  /**
   * Identifier of the zone whose keyless servers the certificate is for. Required
   * when `request_type` is `keyless-certificate`; ignored otherwise.
   */
  zone_id?: string;
}

export interface OriginCACertificateListParams extends V4PagePaginationArrayParams {
  /**
   * Identifier.
   */
  zone_id: string;
}

export declare namespace OriginCACertificates {
  export {
    type OriginCACertificate as OriginCACertificate,
    type OriginCACertificateDeleteResponse as OriginCACertificateDeleteResponse,
    type OriginCACertificatesV4PagePaginationArray as OriginCACertificatesV4PagePaginationArray,
    type OriginCACertificateCreateParams as OriginCACertificateCreateParams,
    type OriginCACertificateListParams as OriginCACertificateListParams,
  };
}
