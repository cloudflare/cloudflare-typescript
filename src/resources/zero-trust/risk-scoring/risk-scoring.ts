// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as BehavioursAPI from './behaviours';
import {
  BaseBehaviours,
  BehaviourGetParams,
  BehaviourGetResponse,
  BehaviourUpdateParams,
  BehaviourUpdateResponse,
  Behaviours,
} from './behaviours';
import * as SummaryAPI from './summary';
import { BaseSummary, Summary, SummaryGetParams, SummaryGetResponse } from './summary';
import * as IntegrationsAPI from './integrations/integrations';
import {
  BaseIntegrations,
  IntegrationCreateParams,
  IntegrationCreateResponse,
  IntegrationDeleteParams,
  IntegrationDeleteResponse,
  IntegrationGetParams,
  IntegrationGetResponse,
  IntegrationListParams,
  IntegrationListResponse,
  IntegrationListResponsesSinglePage,
  IntegrationUpdateParams,
  IntegrationUpdateResponse,
  Integrations,
} from './integrations/integrations';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseRiskScoring extends APIResource {
  static override readonly _key: readonly ['zeroTrust', 'riskScoring'] = Object.freeze([
    'zeroTrust',
    'riskScoring',
  ] as const);

  /**
   * Gets the risk level, the last reset time, and the risk events of one user. The
   * server reads risk events from at most 180 days before the current time, and
   * after the last reset of the user. Returns 404 when the request reaches a server
   * outside of the configured region of the account.
   *
   * @example
   * ```ts
   * const riskScoring = await client.zeroTrust.riskScoring.get(
   *   'f174e90a-fafe-4643-bbbc-4a0ed4fc8415',
   *   { account_id: '0ee7ea44703746e777422a5a11d797b9' },
   * );
   * ```
   */
  get(
    userID: string,
    params: RiskScoringGetParams,
    options?: RequestOptions,
  ): APIPromise<RiskScoringGetResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/zt_risk_scoring/${userID}`, {
        query,
        ...options,
      }) as APIPromise<{ result: RiskScoringGetResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Resets the risk score of one user. Risk events before the reset do not count
   * toward the score of the user.
   *
   * @example
   * ```ts
   * const response = await client.zeroTrust.riskScoring.reset(
   *   'f174e90a-fafe-4643-bbbc-4a0ed4fc8415',
   *   { account_id: '0ee7ea44703746e777422a5a11d797b9' },
   * );
   * ```
   */
  reset(
    userID: string,
    params: RiskScoringResetParams,
    options?: RequestOptions,
  ): APIPromise<RiskScoringResetResponse | null> {
    const { account_id } = params;
    return (
      this._client.post(
        path`/accounts/${account_id}/zt_risk_scoring/${userID}/reset`,
        options,
      ) as APIPromise<{ result: RiskScoringResetResponse | null }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class RiskScoring extends BaseRiskScoring {
  behaviours: BehavioursAPI.Behaviours = new BehavioursAPI.Behaviours(this._client);
  summary: SummaryAPI.Summary = new SummaryAPI.Summary(this._client);
  integrations: IntegrationsAPI.Integrations = new IntegrationsAPI.Integrations(this._client);
}

/**
 * Risk level, last reset time, and risk events of one user.
 */
export interface RiskScoringGetResponse {
  /**
   * Email address of the user.
   */
  email: string;

  /**
   * Risk events of the user on this page.
   */
  events: Array<RiskScoringGetResponse.Event>;

  /**
   * Time of the last risk score reset of the user. The value is null when the score
   * was never reset.
   */
  last_reset_time: string | null;

  /**
   * Name of the user.
   */
  name: string;

  /**
   * Risk level of a behavior or an event.
   */
  risk_level?: 'info' | 'low' | 'medium' | 'high';
}

export namespace RiskScoringGetResponse {
  /**
   * One risk event of a user.
   */
  export interface Event {
    /**
     * ID of the behavior that caused the event.
     */
    id: string;

    /**
     * Name of the behavior that caused the event.
     */
    name: string;

    /**
     * Risk score points of a behavior.
     */
    points: number;

    /**
     * Risk level of a behavior or an event.
     */
    risk_level: 'info' | 'low' | 'medium' | 'high';

    /**
     * Time of the event.
     */
    timestamp: string;

    /**
     * Details of the event. The fields depend on the behavior. The server omits the
     * field when the details are not valid JSON.
     */
    event_details?: { [key: string]: unknown };
  }
}

/**
 * Empty result.
 */
export type RiskScoringResetResponse = unknown;

export interface RiskScoringGetParams {
  /**
   * Path param: Cloudflare account tag.
   */
  account_id: string;

  /**
   * Query param: Sort direction.
   */
  direction?: 'asc' | 'desc';

  /**
   * Query param: Field to sort the events by.
   */
  order_by?: 'timestamp' | 'risk_level';

  /**
   * Query param: Page number, starting at 1.
   */
  page?: number;

  /**
   * Query param: Number of results per page. The server uses 100 for a larger value.
   */
  per_page?: number;

  /**
   * Query param: IANA time zone name. The server validates the value. The value does
   * not change the response.
   */
  time_zone?: string;

  /**
   * Query param
   */
  timestamp?: RiskScoringGetParams.Timestamp;
}

export namespace RiskScoringGetParams {
  export interface Timestamp {
    /**
     * Time range as <start_seconds>:<end_seconds> in Unix epoch seconds. The start
     * must be before the end.
     */
    between?: string;
  }
}

export interface RiskScoringResetParams {
  /**
   * Cloudflare account tag.
   */
  account_id: string;
}

RiskScoring.Behaviours = Behaviours;
RiskScoring.BaseBehaviours = BaseBehaviours;
RiskScoring.Summary = Summary;
RiskScoring.BaseSummary = BaseSummary;
RiskScoring.Integrations = Integrations;
RiskScoring.BaseIntegrations = BaseIntegrations;

export declare namespace RiskScoring {
  export {
    type RiskScoringGetResponse as RiskScoringGetResponse,
    type RiskScoringResetResponse as RiskScoringResetResponse,
    type RiskScoringGetParams as RiskScoringGetParams,
    type RiskScoringResetParams as RiskScoringResetParams,
  };

  export {
    Behaviours as Behaviours,
    BaseBehaviours as BaseBehaviours,
    type BehaviourUpdateResponse as BehaviourUpdateResponse,
    type BehaviourGetResponse as BehaviourGetResponse,
    type BehaviourUpdateParams as BehaviourUpdateParams,
    type BehaviourGetParams as BehaviourGetParams,
  };

  export {
    Summary as Summary,
    BaseSummary as BaseSummary,
    type SummaryGetResponse as SummaryGetResponse,
    type SummaryGetParams as SummaryGetParams,
  };

  export {
    Integrations as Integrations,
    BaseIntegrations as BaseIntegrations,
    type IntegrationCreateResponse as IntegrationCreateResponse,
    type IntegrationUpdateResponse as IntegrationUpdateResponse,
    type IntegrationListResponse as IntegrationListResponse,
    type IntegrationDeleteResponse as IntegrationDeleteResponse,
    type IntegrationGetResponse as IntegrationGetResponse,
    type IntegrationListResponsesSinglePage as IntegrationListResponsesSinglePage,
    type IntegrationCreateParams as IntegrationCreateParams,
    type IntegrationUpdateParams as IntegrationUpdateParams,
    type IntegrationListParams as IntegrationListParams,
    type IntegrationDeleteParams as IntegrationDeleteParams,
    type IntegrationGetParams as IntegrationGetParams,
  };
}
