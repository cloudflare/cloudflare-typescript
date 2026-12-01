// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as TracesAPI from './traces';
import {
  BaseTraces,
  TraceEventsParams,
  TraceEventsResponse,
  TraceGetParams,
  TraceGetResponse,
  TraceListParams,
  TraceListResponse,
  TraceListResponsesCursorPagination,
  Traces,
} from './traces';

export class BaseAgents extends APIResource {
  static override readonly _key: readonly ['workers', 'observability', 'agents'] = Object.freeze([
    'workers',
    'observability',
    'agents',
  ] as const);
}
export class Agents extends BaseAgents {
  traces: TracesAPI.Traces = new TracesAPI.Traces(this._client);
}

Agents.Traces = Traces;
Agents.BaseTraces = BaseTraces;

export declare namespace Agents {
  export {
    Traces as Traces,
    BaseTraces as BaseTraces,
    type TraceListResponse as TraceListResponse,
    type TraceEventsResponse as TraceEventsResponse,
    type TraceGetResponse as TraceGetResponse,
    type TraceListResponsesCursorPagination as TraceListResponsesCursorPagination,
    type TraceListParams as TraceListParams,
    type TraceEventsParams as TraceEventsParams,
    type TraceGetParams as TraceGetParams,
  };
}
