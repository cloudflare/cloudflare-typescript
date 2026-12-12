// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Security.txt configuration for a zone, including vulnerability reporting
 * contacts, disclosure policies, and other information published at
 * `/.well-known/security.txt` when enabled.
 */
export class BaseSecurityTXT extends APIResource {
  static override readonly _key: readonly ['securityTXT'] = Object.freeze(['securityTXT'] as const);

  /**
   * Updates the security.txt file configuration for a zone, which provides security
   * researchers with vulnerability reporting information.
   *
   * @example
   * ```ts
   * const securityTXT = await client.securityTXT.update({
   *   zone_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *   contact: [
   *     'mailto:security@example.com',
   *     'tel:+1-201-555-0123',
   *     'https://example.com/security-contact.html',
   *   ],
   *   expires: '2027-12-31T23:59:59Z',
   * });
   * ```
   */
  update(params: SecurityTXTUpdateParams, options?: RequestOptions): APIPromise<SecurityTXTUpdateResponse> {
    const { zone_id, ...body } = params;
    return this._client.put(path`/zones/${zone_id}/security-center/securitytxt`, { body, ...options });
  }

  /**
   * Removes the security.txt file configuration for a zone. The
   * /.well-known/security.txt endpoint will no longer be served.
   *
   * @example
   * ```ts
   * const securityTXT = await client.securityTXT.delete({
   *   zone_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  delete(params: SecurityTXTDeleteParams, options?: RequestOptions): APIPromise<SecurityTXTDeleteResponse> {
    const { zone_id } = params;
    return this._client.delete(path`/zones/${zone_id}/security-center/securitytxt`, options);
  }

  /**
   * Retrieves the current security.txt file configuration for a zone, used for
   * security vulnerability reporting.
   *
   * @example
   * ```ts
   * const securityTXT = await client.securityTXT.get({
   *   zone_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  get(params: SecurityTXTGetParams, options?: RequestOptions): APIPromise<SecurityTXTGetResponse> {
    const { zone_id } = params;
    return (
      this._client.get(path`/zones/${zone_id}/security-center/securitytxt`, options) as APIPromise<{
        result: SecurityTXTGetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
/**
 * Security.txt configuration for a zone, including vulnerability reporting
 * contacts, disclosure policies, and other information published at
 * `/.well-known/security.txt` when enabled.
 */
export class SecurityTXT extends BaseSecurityTXT {}

export interface SecurityTXTUpdateResponse {
  errors: Array<SecurityTXTUpdateResponse.Error>;

  messages: Array<SecurityTXTUpdateResponse.Message>;

  /**
   * Whether the API call was successful.
   */
  success: true;
}

export namespace SecurityTXTUpdateResponse {
  export interface Error {
    code: number;

    message: string;

    documentation_url?: string;

    source?: Error.Source;
  }

  export namespace Error {
    export interface Source {
      pointer?: string;
    }
  }

  export interface Message {
    code: number;

    message: string;

    documentation_url?: string;

    source?: Message.Source;
  }

  export namespace Message {
    export interface Source {
      pointer?: string;
    }
  }
}

export interface SecurityTXTDeleteResponse {
  errors: Array<SecurityTXTDeleteResponse.Error>;

  messages: Array<SecurityTXTDeleteResponse.Message>;

  /**
   * Whether the API call was successful.
   */
  success: true;
}

export namespace SecurityTXTDeleteResponse {
  export interface Error {
    code: number;

    message: string;

    documentation_url?: string;

    source?: Error.Source;
  }

  export namespace Error {
    export interface Source {
      pointer?: string;
    }
  }

  export interface Message {
    code: number;

    message: string;

    documentation_url?: string;

    source?: Message.Source;
  }

  export namespace Message {
    export interface Source {
      pointer?: string;
    }
  }
}

/**
 * Configuration of the zone security.txt file
 */
export interface SecurityTXTGetResponse {
  /**
   * Methods that researchers should use for reporting vulnerabilities. Can be a URI
   * for an email address, phone number, or URL.
   */
  contact: Array<string>;

  /**
   * RFC3339-formatted date and time string indicating the time that, after which,
   * the contents of the security.txt file should be considered stale. It is
   * recommended that this value is less than a year into the future.
   */
  expires: string;

  /**
   * Link(s) to a page where security researchers are recognised for their reports.
   */
  acknowledgments?: Array<string>;

  /**
   * Canonical URI where the security.txt file is located.
   */
  canonical?: Array<string>;

  /**
   * Whether or not to serve the security.txt file in this zone. If false,
   * security.txt requests will pass through to the origin server.
   */
  enabled?: boolean;

  /**
   * URI(s) pointing to a location where an encryption key that researchers should
   * use for encrypted communications can be retrieved. The key itself must not
   * appear in this field.
   */
  encryption?: Array<string>;

  /**
   * Link(s) to any security-related job positions.
   */
  hiring?: Array<string>;

  /**
   * Link(s) to where a vulnerability disclosure policy is located.
   */
  policy?: Array<string>;

  /**
   * Comma-separated list of natural languages that are preferred when submitting
   * security reports. Language codes should be as defined in RFC5646.
   */
  preferred_languages?: string;
}

export interface SecurityTXTUpdateParams {
  /**
   * Path param: Identifier.
   */
  zone_id: string;

  /**
   * Body param: Methods that researchers should use for reporting vulnerabilities.
   * Can be a URI for an email address, phone number, or URL.
   */
  contact: Array<string>;

  /**
   * Body param: RFC3339-formatted date and time string indicating the time that,
   * after which, the contents of the security.txt file should be considered stale.
   * It is recommended that this value is less than a year into the future.
   */
  expires: string;

  /**
   * Body param: Link(s) to a page where security researchers are recognised for
   * their reports.
   */
  acknowledgments?: Array<string>;

  /**
   * Body param: Canonical URI where the security.txt file is located.
   */
  canonical?: Array<string>;

  /**
   * Body param: Whether or not to serve the security.txt file in this zone. If
   * false, security.txt requests will pass through to the origin server.
   */
  enabled?: boolean;

  /**
   * Body param: URI(s) pointing to a location where an encryption key that
   * researchers should use for encrypted communications can be retrieved. The key
   * itself must not appear in this field.
   */
  encryption?: Array<string>;

  /**
   * Body param: Link(s) to any security-related job positions.
   */
  hiring?: Array<string>;

  /**
   * Body param: Link(s) to where a vulnerability disclosure policy is located.
   */
  policy?: Array<string>;

  /**
   * Body param: Comma-separated list of natural languages that are preferred when
   * submitting security reports. Language codes should be as defined in RFC5646.
   */
  preferred_languages?: string;
}

export interface SecurityTXTDeleteParams {
  /**
   * Identifier.
   */
  zone_id: string;
}

export interface SecurityTXTGetParams {
  /**
   * Identifier.
   */
  zone_id: string;
}

export declare namespace SecurityTXT {
  export {
    type SecurityTXTUpdateResponse as SecurityTXTUpdateResponse,
    type SecurityTXTDeleteResponse as SecurityTXTDeleteResponse,
    type SecurityTXTGetResponse as SecurityTXTGetResponse,
    type SecurityTXTUpdateParams as SecurityTXTUpdateParams,
    type SecurityTXTDeleteParams as SecurityTXTDeleteParams,
    type SecurityTXTGetParams as SecurityTXTGetParams,
  };
}
