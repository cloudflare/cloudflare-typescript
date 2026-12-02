// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseQueries extends APIResource {
  static override readonly _key: readonly ['brandProtection', 'v2', 'queries'] = Object.freeze([
    'brandProtection',
    'v2',
    'queries',
  ] as const);

  /**
   * Lists the account's saved domain queries, most recently updated first. Set `id`
   * to return a single query object instead of an array. Set `page` or `per_page` to
   * paginate the list; the response then includes `result_info`. Without them, every
   * query is returned.
   */
  get(params: QueryGetParams, options?: RequestOptions): APIPromise<QueryGetResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/cloudforce-one/v2/brand-protection/domain/queries`, {
        query,
        ...options,
      }) as APIPromise<{ result: QueryGetResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Queries extends BaseQueries {}

export type QueryGetResponse = Array<QueryGetResponse.UnionMember0> | QueryGetResponse.UnionMember1;

export namespace QueryGetResponse {
  export interface UnionMember0 {
    created: string;

    parameters: UnionMember0.Parameters | null;

    query_id: number;

    query_tag: string;

    scan: boolean;

    updated: string;
  }

  export namespace UnionMember0 {
    export interface Parameters {
      string_matches: Array<Parameters.StringMatch>;

      max_time?: string;

      min_time?: string;
    }

    export namespace Parameters {
      export interface StringMatch {
        pattern: string;
      }
    }
  }

  export interface UnionMember1 {
    created: string;

    parameters: UnionMember1.Parameters | null;

    query_id: number;

    query_tag: string;

    scan: boolean;

    updated: string;
  }

  export namespace UnionMember1 {
    export interface Parameters {
      string_matches: Array<Parameters.StringMatch>;

      max_time?: string;

      min_time?: string;
    }

    export namespace Parameters {
      export interface StringMatch {
        pattern: string;
      }
    }
  }
}

export interface QueryGetParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Query param: ID of a domain query. When set, `result` is that single query
   * object instead of an array, and `page` and `per_page` are ignored.
   */
  id?: string;

  /**
   * Query param: Page number for paginated list requests. Defaults to 1 when only
   * per_page is supplied. Omit page and per_page to return every query.
   */
  page?: number;

  /**
   * Query param: Number of queries per page for paginated list requests. Defaults to
   * 100 when only page is supplied. Maximum 100. Omit page and per_page to return
   * every query.
   */
  per_page?: number;
}

export declare namespace Queries {
  export { type QueryGetResponse as QueryGetResponse, type QueryGetParams as QueryGetParams };
}
