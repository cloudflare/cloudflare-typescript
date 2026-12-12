// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as DestinationsAPI from './destinations';
import {
  BaseDestinations,
  DestinationCreateParams,
  DestinationCreateResponse,
  DestinationDeleteParams,
  DestinationDeleteResponse,
  DestinationListParams,
  DestinationListResponse,
  DestinationListResponsesSinglePage,
  DestinationUpdateParams,
  DestinationUpdateResponse,
  Destinations,
} from './destinations';
import * as QueriesAPI from './queries';
import {
  BaseQueries,
  Queries,
  QueryCreateParams,
  QueryCreateResponse,
  QueryListParams,
  QueryListResponse,
  QueryListResponsesSinglePage,
} from './queries';
import * as SharedQueriesAPI from './shared-queries';
import {
  BaseSharedQueries,
  SharedQueries,
  SharedQueryCreateParams,
  SharedQueryCreateResponse,
  SharedQueryGetParams,
  SharedQueryGetResponse,
} from './shared-queries';
import * as TelemetryAPI from './telemetry';
import {
  BaseTelemetry,
  Telemetry,
  TelemetryKeysParams,
  TelemetryKeysResponse,
  TelemetryKeysResponsesSinglePage,
  TelemetryLiveTailHeartbeatParams,
  TelemetryLiveTailHeartbeatResponse,
  TelemetryLiveTailParams,
  TelemetryLiveTailResponse,
  TelemetryQueryParams,
  TelemetryQueryResponse,
  TelemetryValuesParams,
  TelemetryValuesResponse,
  TelemetryValuesResponsesSinglePage,
} from './telemetry';
import * as AgentsAPI from './agents/agents';
import { Agents, BaseAgents } from './agents/agents';
import * as IssuesAPI from './issues/issues';
import {
  BaseIssues,
  IssueAddParams,
  IssueAddResponse,
  IssueGetParams,
  IssueGetResponse,
  IssueGroupParams,
  IssueGroupResponse,
  IssueListParams,
  IssueListResponse,
  IssueListResponsesSinglePage,
  IssueNotifyParams,
  IssueNotifyResponse,
  IssueOccurrencesParams,
  IssueOccurrencesResponse,
  IssueRemoveParams,
  IssueRemoveResponse,
  IssueSummaryParams,
  IssueSummaryResponse,
  IssueUngroupParams,
  IssueUngroupResponse,
  IssueUpdateParams,
  IssueUpdateResponse,
  Issues,
} from './issues/issues';

export class BaseObservability extends APIResource {
  static override readonly _key: readonly ['workers', 'observability'] = Object.freeze([
    'workers',
    'observability',
  ] as const);
}
export class Observability extends BaseObservability {
  telemetry: TelemetryAPI.Telemetry = new TelemetryAPI.Telemetry(this._client);
  agents: AgentsAPI.Agents = new AgentsAPI.Agents(this._client);
  issues: IssuesAPI.Issues = new IssuesAPI.Issues(this._client);
  destinations: DestinationsAPI.Destinations = new DestinationsAPI.Destinations(this._client);
  queries: QueriesAPI.Queries = new QueriesAPI.Queries(this._client);
  sharedQueries: SharedQueriesAPI.SharedQueries = new SharedQueriesAPI.SharedQueries(this._client);
}

Observability.Telemetry = Telemetry;
Observability.BaseTelemetry = BaseTelemetry;
Observability.Agents = Agents;
Observability.BaseAgents = BaseAgents;
Observability.Issues = Issues;
Observability.BaseIssues = BaseIssues;
Observability.Destinations = Destinations;
Observability.BaseDestinations = BaseDestinations;
Observability.Queries = Queries;
Observability.BaseQueries = BaseQueries;
Observability.SharedQueries = SharedQueries;
Observability.BaseSharedQueries = BaseSharedQueries;

export declare namespace Observability {
  export {
    Telemetry as Telemetry,
    BaseTelemetry as BaseTelemetry,
    type TelemetryKeysResponse as TelemetryKeysResponse,
    type TelemetryLiveTailResponse as TelemetryLiveTailResponse,
    type TelemetryLiveTailHeartbeatResponse as TelemetryLiveTailHeartbeatResponse,
    type TelemetryQueryResponse as TelemetryQueryResponse,
    type TelemetryValuesResponse as TelemetryValuesResponse,
    type TelemetryKeysResponsesSinglePage as TelemetryKeysResponsesSinglePage,
    type TelemetryValuesResponsesSinglePage as TelemetryValuesResponsesSinglePage,
    type TelemetryKeysParams as TelemetryKeysParams,
    type TelemetryLiveTailParams as TelemetryLiveTailParams,
    type TelemetryLiveTailHeartbeatParams as TelemetryLiveTailHeartbeatParams,
    type TelemetryQueryParams as TelemetryQueryParams,
    type TelemetryValuesParams as TelemetryValuesParams,
  };

  export { Agents as Agents, BaseAgents as BaseAgents };

  export {
    Issues as Issues,
    BaseIssues as BaseIssues,
    type IssueUpdateResponse as IssueUpdateResponse,
    type IssueListResponse as IssueListResponse,
    type IssueAddResponse as IssueAddResponse,
    type IssueGetResponse as IssueGetResponse,
    type IssueGroupResponse as IssueGroupResponse,
    type IssueNotifyResponse as IssueNotifyResponse,
    type IssueOccurrencesResponse as IssueOccurrencesResponse,
    type IssueRemoveResponse as IssueRemoveResponse,
    type IssueSummaryResponse as IssueSummaryResponse,
    type IssueUngroupResponse as IssueUngroupResponse,
    type IssueListResponsesSinglePage as IssueListResponsesSinglePage,
    type IssueUpdateParams as IssueUpdateParams,
    type IssueListParams as IssueListParams,
    type IssueAddParams as IssueAddParams,
    type IssueGetParams as IssueGetParams,
    type IssueGroupParams as IssueGroupParams,
    type IssueNotifyParams as IssueNotifyParams,
    type IssueOccurrencesParams as IssueOccurrencesParams,
    type IssueRemoveParams as IssueRemoveParams,
    type IssueSummaryParams as IssueSummaryParams,
    type IssueUngroupParams as IssueUngroupParams,
  };

  export {
    Destinations as Destinations,
    BaseDestinations as BaseDestinations,
    type DestinationCreateResponse as DestinationCreateResponse,
    type DestinationUpdateResponse as DestinationUpdateResponse,
    type DestinationListResponse as DestinationListResponse,
    type DestinationDeleteResponse as DestinationDeleteResponse,
    type DestinationListResponsesSinglePage as DestinationListResponsesSinglePage,
    type DestinationCreateParams as DestinationCreateParams,
    type DestinationUpdateParams as DestinationUpdateParams,
    type DestinationListParams as DestinationListParams,
    type DestinationDeleteParams as DestinationDeleteParams,
  };

  export {
    Queries as Queries,
    BaseQueries as BaseQueries,
    type QueryCreateResponse as QueryCreateResponse,
    type QueryListResponse as QueryListResponse,
    type QueryListResponsesSinglePage as QueryListResponsesSinglePage,
    type QueryCreateParams as QueryCreateParams,
    type QueryListParams as QueryListParams,
  };

  export {
    SharedQueries as SharedQueries,
    BaseSharedQueries as BaseSharedQueries,
    type SharedQueryCreateResponse as SharedQueryCreateResponse,
    type SharedQueryGetResponse as SharedQueryGetResponse,
    type SharedQueryCreateParams as SharedQueryCreateParams,
    type SharedQueryGetParams as SharedQueryGetParams,
  };
}
