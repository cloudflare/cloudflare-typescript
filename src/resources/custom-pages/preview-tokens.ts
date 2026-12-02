// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { CloudflareError } from '../../core/error';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BasePreviewTokens extends APIResource {
  static override readonly _key: readonly ['customPages', 'previewTokens'] = Object.freeze([
    'customPages',
    'previewTokens',
  ] as const);

  /**
   * Creates a signed JWT for previewing an account or zone-level custom page before
   * it is published.
   *
   * @example
   * ```ts
   * const previewToken =
   *   await client.customPages.previewTokens.create({
   *     act: 'preview',
   *     target: 'block:waf',
   *     url: 'https://example.com/error.html',
   *     account_id: 'account_id',
   *   });
   * ```
   */
  create(params: PreviewTokenCreateParams, options?: RequestOptions): APIPromise<PreviewTokenCreateResponse> {
    const { account_id, zone_id, ...body } = params;
    if (!account_id && !zone_id) {
      throw new CloudflareError('You must provide either account_id or zone_id.');
    }
    if (account_id && zone_id) {
      throw new CloudflareError('You cannot provide both account_id and zone_id.');
    }
    const { accountOrZone, accountOrZoneId } =
      account_id ?
        {
          accountOrZone: 'accounts',
          accountOrZoneId: account_id,
        }
      : {
          accountOrZone: 'zones',
          accountOrZoneId: zone_id,
        };
    return (
      this._client.post(path`/${accountOrZone}/${accountOrZoneId}/custom_pages/preview_tokens`, {
        body,
        ...options,
      }) as APIPromise<{ result: PreviewTokenCreateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class PreviewTokens extends BasePreviewTokens {}

export interface PreviewTokenCreateResponse {
  /**
   * A signed JWT token used to authenticate the preview request.
   */
  cep_jwt: string;
}

export interface PreviewTokenCreateParams {
  /**
   * Body param: The preview action type. Required for request parsing but not used
   * in token generation. Typically set to "preview".
   */
  act: string;

  /**
   * Body param: The target custom page type to preview (e.g. "block:waf"). Encoded
   * as the "endpoint" claim in the resulting JWT.
   */
  target: string;

  /**
   * Body param: The URL of the custom page content to preview. Encoded as the "zone"
   * claim in the resulting JWT.
   */
  url: string;

  /**
   * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
   * Zone ID.
   */
  account_id?: string;

  /**
   * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
   * Account ID.
   */
  zone_id?: string;
}

export declare namespace PreviewTokens {
  export {
    type PreviewTokenCreateResponse as PreviewTokenCreateResponse,
    type PreviewTokenCreateParams as PreviewTokenCreateParams,
  };
}
