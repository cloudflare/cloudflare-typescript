// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseApps extends APIResource {
  static override readonly _key: readonly ['realtimeKit', 'apps'] = Object.freeze([
    'realtimeKit',
    'apps',
  ] as const);

  /**
   * Fetch all apps for your account
   *
   * @example
   * ```ts
   * const app = await client.realtimeKit.apps.get({
   *   account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  get(params: AppGetParams, options?: RequestOptions): APIPromise<AppGetResponse> {
    const { account_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/realtime/kit/apps`, { query, ...options });
  }

  /**
   * Fetch details for an app in your account.
   *
   * @example
   * ```ts
   * const response = await client.realtimeKit.apps.getAppByID(
   *   '14a396e7-ca44-4937-bf1f-050a69118543',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  getAppByID(
    appID: string,
    params: AppGetAppByIDParams,
    options?: RequestOptions,
  ): APIPromise<AppGetAppByIDResponse> {
    const { account_id } = params;
    return this._client.get(path`/accounts/${account_id}/realtime/kit/apps/${appID}`, options);
  }

  /**
   * Create new app for your account
   *
   * @example
   * ```ts
   * const response = await client.realtimeKit.apps.post({
   *   account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *   name: 'x',
   * });
   * ```
   */
  post(params: AppPostParams, options?: RequestOptions): APIPromise<AppPostResponse> {
    const { account_id, ...body } = params;
    return this._client.post(path`/accounts/${account_id}/realtime/kit/apps`, { body, ...options });
  }

  /**
   * Update the name of an app in your account.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.apps.updateAppByID(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       name: 'name',
   *     },
   *   );
   * ```
   */
  updateAppByID(
    appID: string,
    params: AppUpdateAppByIDParams,
    options?: RequestOptions,
  ): APIPromise<AppUpdateAppByIDResponse> {
    const { account_id, ...body } = params;
    return this._client.patch(path`/accounts/${account_id}/realtime/kit/apps/${appID}`, { body, ...options });
  }
}
export class Apps extends BaseApps {}

export interface AppGetResponse {
  data?: Array<AppGetResponse.Data>;

  paging?: AppGetResponse.Paging;

  success?: boolean;
}

export namespace AppGetResponse {
  export interface Data {
    id?: string;

    created_at?: string;

    name?: string;
  }

  export interface Paging {
    end_offset?: number;

    start_offset?: number;

    total_count?: number;
  }
}

export interface AppGetAppByIDResponse {
  data?: AppGetAppByIDResponse.Data;

  success?: boolean;
}

export namespace AppGetAppByIDResponse {
  export interface Data {
    id?: string;

    created_at?: string;

    name?: string | null;
  }
}

export interface AppPostResponse {
  data?: AppPostResponse.Data;

  success?: boolean;
}

export namespace AppPostResponse {
  export interface Data {
    app?: Data.App;
  }

  export namespace Data {
    export interface App {
      id?: string;

      created_at?: string;

      name?: string;
    }
  }
}

export interface AppUpdateAppByIDResponse {
  data: AppUpdateAppByIDResponse.Data;

  success: true;
}

export namespace AppUpdateAppByIDResponse {
  export interface Data {
    id?: string;

    created_at?: string;

    name?: string | null;
  }
}

export interface AppGetParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Query param: The page number from which you want your page search results to be
   * displayed.
   */
  page_no?: number;

  /**
   * Query param: Number of results per page.
   */
  per_page?: number;

  /**
   * Query param: Search string that matches apps by name.
   */
  search?: string;

  /**
   * Query param: Sort order for apps by creation time.
   */
  sort_order?: 'ASC' | 'DESC';
}

export interface AppGetAppByIDParams {
  /**
   * The account identifier tag.
   */
  account_id: string;
}

export interface AppPostParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Body param
   */
  name: string;
}

export interface AppUpdateAppByIDParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Body param: The app name. Leading and trailing whitespace is removed, and the
   * name must contain at least one non-whitespace character.
   */
  name: string;
}

export declare namespace Apps {
  export {
    type AppGetResponse as AppGetResponse,
    type AppGetAppByIDResponse as AppGetAppByIDResponse,
    type AppPostResponse as AppPostResponse,
    type AppUpdateAppByIDResponse as AppUpdateAppByIDResponse,
    type AppGetParams as AppGetParams,
    type AppGetAppByIDParams as AppGetAppByIDParams,
    type AppPostParams as AppPostParams,
    type AppUpdateAppByIDParams as AppUpdateAppByIDParams,
  };
}
