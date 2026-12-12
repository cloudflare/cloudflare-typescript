// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { PagePromise, V4PagePaginationArray, type V4PagePaginationArrayParams } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseLogs extends APIResource {
  static override readonly _key: readonly ['aiGateway', 'logs'] = Object.freeze([
    'aiGateway',
    'logs',
  ] as const);

  /**
   * Lists request/response log entries for the AI gateway with filtering and
   * pagination.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const logListResponse of client.aiGateway.logs.list(
   *   'my-gateway',
   *   { account_id: '0d37909e38d3e99c29fa2cd343ac421a' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    gatewayID: string,
    params: LogListParams,
    options?: RequestOptions,
  ): PagePromise<LogListResponsesV4PagePaginationArray, LogListResponse> {
    const { account_id, ...query } = params;
    return this._client.getAPIList(
      path`/accounts/${account_id}/ai-gateway/gateways/${gatewayID}/logs`,
      V4PagePaginationArray<LogListResponse>,
      { query, ...options },
    );
  }

  /**
   * Deletes gateway log entries matching the specified criteria.
   *
   * @example
   * ```ts
   * const log = await client.aiGateway.logs.delete(
   *   'my-gateway',
   *   { account_id: '0d37909e38d3e99c29fa2cd343ac421a' },
   * );
   * ```
   */
  delete(
    gatewayID: string,
    params: LogDeleteParams,
    options?: RequestOptions,
  ): APIPromise<LogDeleteResponse> {
    const { account_id, filters, limit, order_by, order_by_direction } = params;
    return this._client.delete(path`/accounts/${account_id}/ai-gateway/gateways/${gatewayID}/logs`, {
      query: { filters, limit, order_by, order_by_direction },
      ...options,
    });
  }

  /**
   * Updates metadata for an AI Gateway log entry.
   *
   * @example
   * ```ts
   * const response = await client.aiGateway.logs.edit('id', {
   *   account_id: '0d37909e38d3e99c29fa2cd343ac421a',
   *   gateway_id: 'my-gateway',
   * });
   * ```
   */
  edit(id: string, params: LogEditParams, options?: RequestOptions): APIPromise<LogEditResponse> {
    const { account_id, gateway_id, ...body } = params;
    return (
      this._client.patch(path`/accounts/${account_id}/ai-gateway/gateways/${gateway_id}/logs/${id}`, {
        body,
        ...options,
      }) as APIPromise<{ result: LogEditResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves detailed information for a specific AI Gateway log entry.
   *
   * @example
   * ```ts
   * const log = await client.aiGateway.logs.get('id', {
   *   account_id: '0d37909e38d3e99c29fa2cd343ac421a',
   *   gateway_id: 'my-gateway',
   * });
   * ```
   */
  get(id: string, params: LogGetParams, options?: RequestOptions): APIPromise<LogGetResponse> {
    const { account_id, gateway_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/ai-gateway/gateways/${gateway_id}/logs/${id}`,
        options,
      ) as APIPromise<{ result: LogGetResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves the original request payload for an AI Gateway log entry.
   *
   * @example
   * ```ts
   * const response = await client.aiGateway.logs.request('id', {
   *   account_id: '0d37909e38d3e99c29fa2cd343ac421a',
   *   gateway_id: 'my-gateway',
   * });
   * ```
   */
  request(id: string, params: LogRequestParams, options?: RequestOptions): APIPromise<unknown> {
    const { account_id, gateway_id } = params;
    return this._client.get(
      path`/accounts/${account_id}/ai-gateway/gateways/${gateway_id}/logs/${id}/request`,
      options,
    );
  }

  /**
   * Retrieves the response payload for an AI Gateway log entry.
   *
   * @example
   * ```ts
   * const response = await client.aiGateway.logs.response(
   *   'id',
   *   {
   *     account_id: '0d37909e38d3e99c29fa2cd343ac421a',
   *     gateway_id: 'my-gateway',
   *   },
   * );
   * ```
   */
  response(id: string, params: LogResponseParams, options?: RequestOptions): APIPromise<unknown> {
    const { account_id, gateway_id } = params;
    return this._client.get(
      path`/accounts/${account_id}/ai-gateway/gateways/${gateway_id}/logs/${id}/response`,
      options,
    );
  }
}
export class Logs extends BaseLogs {}

export type LogListResponsesV4PagePaginationArray = V4PagePaginationArray<LogListResponse>;

export interface LogListResponse {
  id: string;

  cached: boolean;

  created_at: string;

  duration: number;

  model: string;

  path: string;

  provider: string;

  success: boolean;

  tokens_in: number | null;

  tokens_out: number | null;

  /**
   * Whether the request and response bodies were eligible to be stored. False when
   * the request sent `cf-aig-collect-log-payload: false`, logging was off, or the
   * gateway does not store bodies for the request. Null for logs written before this
   * field existed.
   */
  collect_log_payload?: boolean | null;

  cost?: number;

  custom_cost?: boolean;

  metadata?: string;

  model_type?: string;

  request_content_type?: string;

  request_type?: string;

  response_content_type?: string;

  status_code?: number;

  step?: number;
}

export interface LogDeleteResponse {
  success: boolean;
}

export type LogEditResponse = unknown;

export interface LogGetResponse {
  id: string;

  cached: boolean;

  created_at: string;

  duration: number;

  model: string;

  path: string;

  provider: string;

  success: boolean;

  tokens_in: number | null;

  tokens_out: number | null;

  /**
   * Whether the request and response bodies were eligible to be stored. False when
   * the request sent `cf-aig-collect-log-payload: false`, logging was off, or the
   * gateway does not store bodies for the request. Null for logs written before this
   * field existed.
   */
  collect_log_payload?: boolean | null;

  cost?: number;

  custom_cost?: boolean;

  metadata?: string;

  model_type?: string;

  request_content_type?: string;

  request_head?: string | null;

  request_head_complete?: boolean;

  request_size?: number;

  request_type?: string;

  response_content_type?: string;

  response_head?: string | null;

  response_head_complete?: boolean;

  response_size?: number;

  status_code?: number;

  step?: number;
}

export type LogRequestResponse = unknown;

export type LogResponseResponse = unknown;

export interface LogListParams extends V4PagePaginationArrayParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * @deprecated Query param
   */
  cached?: boolean;

  /**
   * @deprecated Query param
   */
  direction?: 'asc' | 'desc';

  /**
   * @deprecated Query param
   */
  end_date?: string;

  /**
   * @deprecated Query param
   */
  feedback?: 0 | 1;

  /**
   * Query param
   */
  filters?: Array<LogListParams.Filter>;

  /**
   * @deprecated Query param
   */
  max_cost?: number;

  /**
   * @deprecated Query param
   */
  max_duration?: number;

  /**
   * @deprecated Query param
   */
  max_tokens_in?: number;

  /**
   * @deprecated Query param
   */
  max_tokens_out?: number;

  /**
   * @deprecated Query param
   */
  max_total_tokens?: number;

  /**
   * Query param
   */
  meta_info?: boolean;

  /**
   * @deprecated Query param
   */
  min_cost?: number;

  /**
   * @deprecated Query param
   */
  min_duration?: number;

  /**
   * @deprecated Query param
   */
  min_tokens_in?: number;

  /**
   * @deprecated Query param
   */
  min_tokens_out?: number;

  /**
   * @deprecated Query param
   */
  min_total_tokens?: number;

  /**
   * @deprecated Query param: Model filter.
   */
  model?: string;

  /**
   * @deprecated Query param
   */
  model_type?: string;

  /**
   * Query param
   */
  order_by?: 'created_at' | 'provider' | 'model' | 'model_type' | 'success' | 'cached';

  /**
   * Query param
   */
  order_by_direction?: 'asc' | 'desc';

  /**
   * @deprecated Query param
   */
  provider?: string;

  /**
   * @deprecated Query param
   */
  request_content_type?: string;

  /**
   * @deprecated Query param
   */
  response_content_type?: string;

  /**
   * Query param: Free-text search over log metadata.
   */
  search?: string;

  /**
   * @deprecated Query param
   */
  start_date?: string;

  /**
   * @deprecated Query param
   */
  success?: boolean;
}

export namespace LogListParams {
  export interface Filter {
    key:
      | 'id'
      | 'created_at'
      | 'request_content_type'
      | 'response_content_type'
      | 'request_type'
      | 'success'
      | 'cached'
      | 'provider'
      | 'model'
      | 'model_type'
      | 'cost'
      | 'tokens'
      | 'tokens_in'
      | 'tokens_out'
      | 'duration'
      | 'feedback'
      | 'event_id'
      | 'metadata.key'
      | 'metadata.value'
      | 'authentication'
      | 'wholesale'
      | 'compatibilityMode'
      | 'dlp_action'
      | 'user_agent';

    operator: 'eq' | 'neq' | 'contains' | 'lt' | 'gt';

    /**
     * Filter values.
     */
    value: Array<string | null | number | boolean>;
  }
}

export interface LogDeleteParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Query param
   */
  filters?: Array<LogDeleteParams.Filter>;

  /**
   * Query param
   */
  limit?: number;

  /**
   * Query param
   */
  order_by?:
    | 'created_at'
    | 'provider'
    | 'model'
    | 'model_type'
    | 'success'
    | 'cached'
    | 'cost'
    | 'tokens_in'
    | 'tokens_out'
    | 'duration'
    | 'feedback';

  /**
   * Query param
   */
  order_by_direction?: 'asc' | 'desc';
}

export namespace LogDeleteParams {
  export interface Filter {
    key:
      | 'id'
      | 'created_at'
      | 'request_content_type'
      | 'response_content_type'
      | 'request_type'
      | 'success'
      | 'cached'
      | 'provider'
      | 'model'
      | 'model_type'
      | 'cost'
      | 'tokens'
      | 'tokens_in'
      | 'tokens_out'
      | 'duration'
      | 'feedback'
      | 'event_id'
      | 'metadata.key'
      | 'metadata.value'
      | 'authentication'
      | 'wholesale'
      | 'compatibilityMode'
      | 'dlp_action'
      | 'user_agent';

    operator: 'eq' | 'neq' | 'contains' | 'lt' | 'gt';

    /**
     * Filter values.
     */
    value: Array<string | null | number | boolean>;
  }
}

export interface LogEditParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Path param: Unique identifier of the AI Gateway within the account.
   */
  gateway_id: string;

  /**
   * Body param
   */
  feedback?: number | null;

  /**
   * Body param
   */
  metadata?: { [key: string]: string | number | boolean } | null;

  /**
   * Body param
   */
  score?: number | null;
}

export interface LogGetParams {
  account_id: string;

  /**
   * Unique identifier of the AI Gateway within the account.
   */
  gateway_id: string;
}

export interface LogRequestParams {
  account_id: string;

  /**
   * Unique identifier of the AI Gateway within the account.
   */
  gateway_id: string;
}

export interface LogResponseParams {
  account_id: string;

  /**
   * Unique identifier of the AI Gateway within the account.
   */
  gateway_id: string;
}

export declare namespace Logs {
  export {
    type LogListResponse as LogListResponse,
    type LogDeleteResponse as LogDeleteResponse,
    type LogEditResponse as LogEditResponse,
    type LogGetResponse as LogGetResponse,
    type LogRequestResponse as LogRequestResponse,
    type LogResponseResponse as LogResponseResponse,
    type LogListResponsesV4PagePaginationArray as LogListResponsesV4PagePaginationArray,
    type LogListParams as LogListParams,
    type LogDeleteParams as LogDeleteParams,
    type LogEditParams as LogEditParams,
    type LogGetParams as LogGetParams,
    type LogRequestParams as LogRequestParams,
    type LogResponseParams as LogResponseParams,
  };
}
