// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseLogos extends APIResource {
  static override readonly _key: readonly ['brandProtection', 'v2', 'logos'] = Object.freeze([
    'brandProtection',
    'v2',
    'logos',
  ] as const);

  /**
   * Uploads a logo and creates a saved logo query that finds visually similar images
   * on scanned websites. The tag must be unique among the account's logo queries. By
   * default, the new query also searches previously scanned images (see
   * `search_lookback`). Creation fails when the account has reached its Brand
   * Protection query limit, which counts domain and logo queries together.
   */
  create(params: LogoCreateParams, options?: RequestOptions): APIPromise<LogoCreateResponse> {
    const { account_id, ...body } = params;
    return this._client.post(path`/accounts/${account_id}/cloudforce-one/v2/brand-protection/logo/queries`, {
      body,
      ...options,
    });
  }

  /**
   * Permanently deletes a saved logo query and all of its matches. If the query does
   * not exist in this account, the request fails with error code 404.
   */
  delete(
    queryID: string,
    params: LogoDeleteParams,
    options?: RequestOptions,
  ): APIPromise<LogoDeleteResponse> {
    const { account_id } = params;
    return this._client.delete(
      path`/accounts/${account_id}/cloudforce-one/v2/brand-protection/logo/queries/${queryID}`,
      options,
    );
  }

  /**
   * Lists the account's saved logo queries. Set `id` to return a single query object
   * instead of an array. Set `download=true` to include each logo image as base64
   * data.
   */
  get(params: LogoGetParams, options?: RequestOptions): APIPromise<LogoGetResponse> {
    const { account_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/cloudforce-one/v2/brand-protection/logo/queries`, {
      query,
      ...options,
    });
  }
}
export class Logos extends BaseLogos {}

export interface LogoCreateResponse {
  message: string;

  success: boolean;

  /**
   * ID of the created logo query.
   */
  query_id?: number;
}

export interface LogoDeleteResponse {
  message: string;

  success: boolean;
}

export type LogoGetResponse = Array<LogoGetResponse.LogoGetResponseItem>;

export namespace LogoGetResponse {
  export interface LogoGetResponseItem {
    /**
     * ID of the logo query.
     */
    id: number;

    r2_path: string;

    /**
     * Minimum similarity score (0-1) required for a visual match.
     */
    similarity_threshold: number;

    /**
     * Name of the logo query.
     */
    tag: string;

    /**
     * When the logo was uploaded.
     */
    uploaded_at: string | null;

    /**
     * MIME type of the image (only present when download=true)
     */
    content_type?: string;

    /**
     * Base64-encoded image data (only present when download=true)
     */
    image_data?: string;
  }
}

export interface LogoCreateParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Body param: Base64 encoded image data. Can include data URI prefix (e.g.,
   * 'data:image/png;base64,...') or just the base64 string. Supported formats: PNG,
   * JPEG, GIF, WebP, BMP, and SVG. ICO is also accepted when the data includes a
   * `data:image/x-icon;base64,` prefix.
   */
  image_data: string;

  /**
   * Body param: Minimum similarity score (0-1) required for visual matches
   */
  similarity_threshold: number;

  /**
   * Body param: Name of the logo query. Must be unique among the account's logo
   * queries.
   */
  tag: string;

  /**
   * Body param: If true, also search previously scanned images for matches above the
   * similarity threshold. Defaults to `true`.
   */
  search_lookback?: boolean;
}

export interface LogoDeleteParams {
  account_id: string;
}

export interface LogoGetParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Query param: ID of a logo query. When set, `result` is that single query object
   * instead of an array.
   */
  id?: string;

  /**
   * Query param: Set to `true` to include each logo image as base64 data in
   * `image_data`, with its MIME type in `content_type`.
   */
  download?: string;
}

export declare namespace Logos {
  export {
    type LogoCreateResponse as LogoCreateResponse,
    type LogoDeleteResponse as LogoDeleteResponse,
    type LogoGetResponse as LogoGetResponse,
    type LogoCreateParams as LogoCreateParams,
    type LogoDeleteParams as LogoDeleteParams,
    type LogoGetParams as LogoGetParams,
  };
}
