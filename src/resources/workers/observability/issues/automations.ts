// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import { APIPromise } from '../../../../core/api-promise';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

export class BaseAutomations extends APIResource {
  static override readonly _key: readonly ['workers', 'observability', 'issues', 'automations'] =
    Object.freeze(['workers', 'observability', 'issues', 'automations'] as const);

  /**
   * Create an account or service issue automation.
   *
   * @example
   * ```ts
   * const automation =
   *   await client.workers.observability.issues.automations.create(
   *     { account_id: 'account_id', policyId: 'x' },
   *   );
   * ```
   */
  create(params: AutomationCreateParams, options?: RequestOptions): APIPromise<AutomationCreateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/workers/observability/issues/automations`, {
        body,
        ...options,
      }) as APIPromise<{ result: AutomationCreateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Replace an issue automation configuration.
   *
   * @example
   * ```ts
   * const automation =
   *   await client.workers.observability.issues.automations.update(
   *     'x',
   *     { account_id: 'account_id', policyId: 'x' },
   *   );
   * ```
   */
  update(
    automationID: string,
    params: AutomationUpdateParams,
    options?: RequestOptions,
  ): APIPromise<AutomationUpdateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.put(
        path`/accounts/${account_id}/workers/observability/issues/automations/${automationID}`,
        { body, ...options },
      ) as APIPromise<{ result: AutomationUpdateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * List account and service issue automations.
   *
   * @example
   * ```ts
   * const automations =
   *   await client.workers.observability.issues.automations.list(
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  list(params: AutomationListParams, options?: RequestOptions): APIPromise<AutomationListResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/workers/observability/issues/automations`, {
        query,
        ...options,
      }) as APIPromise<{ result: AutomationListResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Delete an issue automation while preserving its historical runs.
   *
   * @example
   * ```ts
   * const automation =
   *   await client.workers.observability.issues.automations.delete(
   *     'x',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  delete(
    automationID: string,
    params: AutomationDeleteParams,
    options?: RequestOptions,
  ): APIPromise<AutomationDeleteResponse> {
    const { account_id } = params;
    return (
      this._client.delete(
        path`/accounts/${account_id}/workers/observability/issues/automations/${automationID}`,
        options,
      ) as APIPromise<{ result: AutomationDeleteResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieve an issue automation.
   *
   * @example
   * ```ts
   * const automation =
   *   await client.workers.observability.issues.automations.get(
   *     'x',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  get(
    automationID: string,
    params: AutomationGetParams,
    options?: RequestOptions,
  ): APIPromise<AutomationGetResponse> {
    const { account_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/workers/observability/issues/automations/${automationID}`,
        options,
      ) as APIPromise<{ result: AutomationGetResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Automations extends BaseAutomations {}

export interface AutomationCreateResponse {
  automation: AutomationCreateResponse.Automation;
}

export namespace AutomationCreateResponse {
  export interface Automation {
    id: string;

    ansPolicyId: string;

    created: number;

    createdByUserId: string | null;

    enabled: boolean;

    inactivitySeconds: number | null;

    name: string;

    revision: number;

    scope: 'account' | 'service';

    service: string | null;

    serviceType: string | null;

    threshold: number | null;

    triggerType: 'occurrence_threshold' | 'recurrence_after_inactivity';

    updated: number;

    updatedByUserId: string | null;
  }
}

export interface AutomationUpdateResponse {
  automation: AutomationUpdateResponse.Automation;
}

export namespace AutomationUpdateResponse {
  export interface Automation {
    id: string;

    ansPolicyId: string;

    created: number;

    createdByUserId: string | null;

    enabled: boolean;

    inactivitySeconds: number | null;

    name: string;

    revision: number;

    scope: 'account' | 'service';

    service: string | null;

    serviceType: string | null;

    threshold: number | null;

    triggerType: 'occurrence_threshold' | 'recurrence_after_inactivity';

    updated: number;

    updatedByUserId: string | null;
  }
}

export interface AutomationListResponse {
  automations: Array<AutomationListResponse.Automation>;
}

export namespace AutomationListResponse {
  export interface Automation {
    id: string;

    ansPolicyId: string;

    created: number;

    createdByUserId: string | null;

    enabled: boolean;

    inactivitySeconds: number | null;

    name: string;

    revision: number;

    scope: 'account' | 'service';

    service: string | null;

    serviceType: string | null;

    threshold: number | null;

    triggerType: 'occurrence_threshold' | 'recurrence_after_inactivity';

    updated: number;

    updatedByUserId: string | null;
  }
}

export interface AutomationDeleteResponse {
  automation: AutomationDeleteResponse.Automation;
}

export namespace AutomationDeleteResponse {
  export interface Automation {
    id: string;

    ansPolicyId: string;

    created: number;

    createdByUserId: string | null;

    enabled: boolean;

    inactivitySeconds: number | null;

    name: string;

    revision: number;

    scope: 'account' | 'service';

    service: string | null;

    serviceType: string | null;

    threshold: number | null;

    triggerType: 'occurrence_threshold' | 'recurrence_after_inactivity';

    updated: number;

    updatedByUserId: string | null;
  }
}

export interface AutomationGetResponse {
  automation: AutomationGetResponse.Automation;
}

export namespace AutomationGetResponse {
  export interface Automation {
    id: string;

    ansPolicyId: string;

    created: number;

    createdByUserId: string | null;

    enabled: boolean;

    inactivitySeconds: number | null;

    name: string;

    revision: number;

    scope: 'account' | 'service';

    service: string | null;

    serviceType: string | null;

    threshold: number | null;

    triggerType: 'occurrence_threshold' | 'recurrence_after_inactivity';

    updated: number;

    updatedByUserId: string | null;
  }
}

export interface AutomationCreateParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Body param
   */
  policyId: string;

  /**
   * Body param
   */
  afterInactivitySeconds?: number;

  /**
   * Body param
   */
  afterOccurrences?: number;

  /**
   * Body param
   */
  enabled?: boolean;

  /**
   * Body param
   */
  name?: string;

  /**
   * Body param
   */
  service?: string;
}

export interface AutomationUpdateParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Body param
   */
  policyId: string;

  /**
   * Body param
   */
  afterInactivitySeconds?: number;

  /**
   * Body param
   */
  afterOccurrences?: number;

  /**
   * Body param
   */
  enabled?: boolean;

  /**
   * Body param
   */
  name?: string;

  /**
   * Body param
   */
  service?: string;
}

export interface AutomationListParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Query param
   */
  service?: string;
}

export interface AutomationDeleteParams {
  /**
   * Your Cloudflare account ID.
   */
  account_id: string;
}

export interface AutomationGetParams {
  /**
   * Your Cloudflare account ID.
   */
  account_id: string;
}

export declare namespace Automations {
  export {
    type AutomationCreateResponse as AutomationCreateResponse,
    type AutomationUpdateResponse as AutomationUpdateResponse,
    type AutomationListResponse as AutomationListResponse,
    type AutomationDeleteResponse as AutomationDeleteResponse,
    type AutomationGetResponse as AutomationGetResponse,
    type AutomationCreateParams as AutomationCreateParams,
    type AutomationUpdateParams as AutomationUpdateParams,
    type AutomationListParams as AutomationListParams,
    type AutomationDeleteParams as AutomationDeleteParams,
    type AutomationGetParams as AutomationGetParams,
  };
}
