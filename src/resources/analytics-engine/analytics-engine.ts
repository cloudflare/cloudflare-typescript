// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as SqlAPI from './sql';
import { BaseSql, Sql, SqlQueryParams, SqlQueryResponse } from './sql';

export class BaseAnalyticsEngine extends APIResource {
  static override readonly _key: readonly ['analyticsEngine'] = Object.freeze(['analyticsEngine'] as const);
}
export class AnalyticsEngine extends BaseAnalyticsEngine {
  sql: SqlAPI.Sql = new SqlAPI.Sql(this._client);
}

AnalyticsEngine.Sql = Sql;
AnalyticsEngine.BaseSql = BaseSql;

export declare namespace AnalyticsEngine {
  export {
    Sql as Sql,
    BaseSql as BaseSql,
    type SqlQueryResponse as SqlQueryResponse,
    type SqlQueryParams as SqlQueryParams,
  };
}
