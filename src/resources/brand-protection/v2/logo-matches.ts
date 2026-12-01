// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseLogoMatches extends APIResource {
  static override readonly _key: readonly ['brandProtection', 'v2', 'logoMatches'] = Object.freeze([
    'brandProtection',
    'v2',
    'logoMatches',
  ] as const);

  /**
   * Lists images that matched a saved logo query, most recently matched first by
   * default. Set `download=true` to include each matched image as base64 data.
   */
  get(params: LogoMatchGetParams, options?: RequestOptions): APIPromise<LogoMatchGetResponse> {
    const { account_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/cloudforce-one/v2/brand-protection/logo/matches`, {
      query,
      ...options,
    });
  }
}
export class LogoMatches extends BaseLogoMatches {}

export interface LogoMatchGetResponse {
  matches: Array<LogoMatchGetResponse.Match>;

  total: number;
}

export namespace LogoMatchGetResponse {
  export interface Match {
    /**
     * ID of the logo match.
     */
    id: number;

    /**
     * Domain where the matching image was found, if known.
     */
    domain: string | null;

    /**
     * When the match was recorded.
     */
    matched_at: string | null;

    /**
     * ID of the logo query that produced this match.
     */
    query_id: number;

    /**
     * Registrar of `domain`, if known.
     */
    registrar: string | null;

    /**
     * Visual similarity between the matched image and the query logo. Higher is
     * closer.
     */
    similarity_score: number;

    url_scan_id: string | null;

    /**
     * MIME type of the matched image (only present when download=true)
     */
    content_type?: string;

    /**
     * Base64-encoded matched image (only present when download=true)
     */
    image_data?: string;
  }
}

export interface LogoMatchGetParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Query param: ID of the logo query whose matches to list.
   */
  query_id: string;

  /**
   * Query param: Set to `true` to include each matched image as base64 data in
   * `image_data`, with its MIME type in `content_type`.
   */
  download?: string;

  /**
   * Query param: Maximum number of matches to return. Defaults to 50.
   */
  limit?: string;

  /**
   * Query param: Number of matches to skip, for pagination. Defaults to 0.
   */
  offset?: string;

  /**
   * Query param: Sort direction: `asc` or `desc`. Defaults to `desc`.
   */
  order?: 'asc' | 'desc';

  /**
   * Query param: Field to sort by: `matchedAt`, `domain`, `similarityScore`, or
   * `registrar`. Defaults to `matchedAt`.
   */
  orderBy?: 'matchedAt' | 'domain' | 'similarityScore' | 'registrar';
}

export declare namespace LogoMatches {
  export { type LogoMatchGetResponse as LogoMatchGetResponse, type LogoMatchGetParams as LogoMatchGetParams };
}
