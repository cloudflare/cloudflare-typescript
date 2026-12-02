// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { PagePromise, SinglePage } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseRegions extends APIResource {
  static override readonly _key: readonly ['zeroTrust', 'regions'] = Object.freeze([
    'zeroTrust',
    'regions',
  ] as const);

  /**
   * Selects the region that the account uses for Cloudflare One. The region must be
   * one of the account's available regions. Selecting the active region again has no
   * effect.
   *
   * @example
   * ```ts
   * const activeAccountRegion =
   *   await client.zeroTrust.regions.update({
   *     account_id: '699d98642c564d2e855e9661899b7252',
   *     region_key: 'eu',
   *   });
   * ```
   */
  update(params: RegionUpdateParams, options?: RequestOptions): APIPromise<ActiveAccountRegion> {
    const { account_id, ...body } = params;
    return (
      this._client.put(path`/accounts/${account_id}/zerotrust/region`, {
        body,
        defaultBaseURL: 'https://api.cloudflare.com/client/v4',
        ...options,
      }) as APIPromise<{ result: ActiveAccountRegion }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Lists the regions that the account can select for Cloudflare One. Returns an
   * empty list if no regions are available to the account.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const accountRegion of client.zeroTrust.regions.list(
   *   { account_id: '699d98642c564d2e855e9661899b7252' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    params: RegionListParams,
    options?: RequestOptions,
  ): PagePromise<AccountRegionsSinglePage, AccountRegion> {
    const { account_id } = params;
    return this._client.getAPIList(
      path`/accounts/${account_id}/zerotrust/regions`,
      SinglePage<AccountRegion>,
      { defaultBaseURL: 'https://api.cloudflare.com/client/v4', ...options },
    );
  }

  /**
   * Clears the account's active region. This operation is idempotent. Clearing an
   * account without an active region returns success with a `null` `region_key`.
   *
   * @example
   * ```ts
   * const activeAccountRegion =
   *   await client.zeroTrust.regions.delete({
   *     account_id: '699d98642c564d2e855e9661899b7252',
   *   });
   * ```
   */
  delete(params: RegionDeleteParams, options?: RequestOptions): APIPromise<ActiveAccountRegion> {
    const { account_id } = params;
    return (
      this._client.delete(path`/accounts/${account_id}/zerotrust/region`, {
        defaultBaseURL: 'https://api.cloudflare.com/client/v4',
        ...options,
      }) as APIPromise<{ result: ActiveAccountRegion }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Gets the region that the account is using for Cloudflare One. `region_key` is
   * `null` if the account has not selected a region.
   *
   * @example
   * ```ts
   * const activeAccountRegion =
   *   await client.zeroTrust.regions.get({
   *     account_id: '699d98642c564d2e855e9661899b7252',
   *   });
   * ```
   */
  get(params: RegionGetParams, options?: RequestOptions): APIPromise<ActiveAccountRegion> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/zerotrust/region`, {
        defaultBaseURL: 'https://api.cloudflare.com/client/v4',
        ...options,
      }) as APIPromise<{ result: ActiveAccountRegion }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Regions extends BaseRegions {}

export type AccountRegionsSinglePage = SinglePage<AccountRegion>;

export interface AccountRegion {
  /**
   * The key of a Data Localization Suite region.
   */
  region_key: string;
}

export interface ActiveAccountRegion {
  /**
   * The key of the account's active Data Localization Suite region, or `null` if the
   * account has not selected a region.
   */
  region_key: string | null;
}

export interface RegionUpdateParams {
  /**
   * Path param: Cloudflare account ID
   */
  account_id: string;

  /**
   * Body param: The key of a Data Localization Suite region.
   */
  region_key: string;
}

export interface RegionListParams {
  /**
   * Cloudflare account ID
   */
  account_id: string;
}

export interface RegionDeleteParams {
  /**
   * Cloudflare account ID
   */
  account_id: string;
}

export interface RegionGetParams {
  /**
   * Cloudflare account ID
   */
  account_id: string;
}

export declare namespace Regions {
  export {
    type AccountRegion as AccountRegion,
    type ActiveAccountRegion as ActiveAccountRegion,
    type AccountRegionsSinglePage as AccountRegionsSinglePage,
    type RegionUpdateParams as RegionUpdateParams,
    type RegionListParams as RegionListParams,
    type RegionDeleteParams as RegionDeleteParams,
    type RegionGetParams as RegionGetParams,
  };
}
