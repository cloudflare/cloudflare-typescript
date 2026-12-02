// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseSql extends APIResource {
  static override readonly _key: readonly ['analyticsEngine', 'sql'] = Object.freeze([
    'analyticsEngine',
    'sql',
  ] as const);

  /**
   * Executes a SQL query against Workers Analytics Engine data. Pass the SQL query
   * in the request body as plain text. The response uses newline-delimited JSON
   * (NDJSON) by default, or a single JSON object when the query includes a FORMAT
   * JSON clause. Prefer this method for longer queries that may exceed URL length
   * limits.
   *
   * @example
   * ```ts
   * const response = await client.analyticsEngine.sql.query({
   *   account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *   body: "SELECT blob1, sum(double1) as total\nFROM my_dataset\nWHERE timestamp > NOW() - INTERVAL '7' DAY\nGROUP BY blob1\nORDER BY total DESC\nLIMIT 100\n",
   * });
   * ```
   */
  query(params: SqlQueryParams, options?: RequestOptions): APIPromise<SqlQueryResponse> {
    const { account_id, body } = params;
    return this._client.post(path`/accounts/${account_id}/analytics_engine/sql`, {
      body: body,
      ...options,
      headers: buildHeaders([{ 'Content-Type': 'text/plain' }, options?.headers]),
    });
  }
}
export class Sql extends BaseSql {}

/**
 * Response structure when FORMAT JSON is specified in the query. Contains the
 * query result rows, column metadata, and a row count.
 */
export interface SqlQueryResponse {
  /**
   * Array of result rows. Each row is an object with keys corresponding to the
   * selected columns.
   */
  data: Array<{ [key: string]: unknown }>;

  /**
   * Column metadata describing the name and type of each column in the result set.
   */
  meta: Array<SqlQueryResponse.Meta>;

  /**
   * Total number of rows in the result set.
   */
  rows: number;
}

export namespace SqlQueryResponse {
  export interface Meta {
    /**
     * Column name.
     */
    name: string;

    /**
     * Column data type.
     */
    type: string;
  }
}

export interface SqlQueryParams {
  /**
   * Path param: Cloudflare account identifier.
   */
  account_id: string;

  /**
   * Body param: Supply a SQL query to run against your Analytics Engine datasets.
   * Use only SELECT statements. The service validates the query against a restricted
   * SQL grammar before execution.
   */
  body: string;
}

export declare namespace Sql {
  export { type SqlQueryResponse as SqlQueryResponse, type SqlQueryParams as SqlQueryParams };
}
