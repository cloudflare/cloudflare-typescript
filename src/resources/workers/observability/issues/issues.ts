// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as AutomationsAPI from './automations';
import {
  AutomationCreateParams,
  AutomationCreateResponse,
  AutomationDeleteParams,
  AutomationDeleteResponse,
  AutomationGetParams,
  AutomationGetResponse,
  AutomationListParams,
  AutomationListResponse,
  AutomationUpdateParams,
  AutomationUpdateResponse,
  Automations,
  BaseAutomations,
} from './automations';
import { APIPromise } from '../../../../core/api-promise';
import { PagePromise, SinglePage } from '../../../../core/pagination';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

export class BaseIssues extends APIResource {
  static override readonly _key: readonly ['workers', 'observability', 'issues'] = Object.freeze([
    'workers',
    'observability',
    'issues',
  ] as const);

  /**
   * Modify an issue status or group title.
   *
   * @example
   * ```ts
   * const issue =
   *   await client.workers.observability.issues.update('x', {
   *     account_id: 'account_id',
   *   });
   * ```
   */
  update(
    issueID: string,
    params: IssueUpdateParams,
    options?: RequestOptions,
  ): APIPromise<IssueUpdateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.patch(path`/accounts/${account_id}/workers/observability/issues/${issueID}`, {
        body,
        ...options,
      }) as APIPromise<{ result: IssueUpdateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * List detected issues.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const issueListResponse of client.workers.observability.issues.list(
   *   { account_id: 'account_id' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    params: IssueListParams,
    options?: RequestOptions,
  ): PagePromise<IssueListResponsesSinglePage, IssueListResponse> {
    const { account_id, ...query } = params;
    return this._client.getAPIList(
      path`/accounts/${account_id}/workers/observability/issues`,
      SinglePage<IssueListResponse>,
      { query, ...options },
    );
  }

  /**
   * Add one or more ungrouped issues to an existing issue group.
   *
   * @example
   * ```ts
   * const response =
   *   await client.workers.observability.issues.add('x', {
   *     account_id: 'account_id',
   *     issueIds: ['x'],
   *   });
   * ```
   */
  add(groupID: string, params: IssueAddParams, options?: RequestOptions): APIPromise<IssueAddResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(
        path`/accounts/${account_id}/workers/observability/issues/groups/${groupID}/members`,
        { body, ...options },
      ) as APIPromise<{ result: IssueAddResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieve an issue.
   *
   * @example
   * ```ts
   * const issue = await client.workers.observability.issues.get(
   *   'x',
   *   { account_id: 'account_id' },
   * );
   * ```
   */
  get(issueID: string, params: IssueGetParams, options?: RequestOptions): APIPromise<IssueGetResponse> {
    const { account_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/workers/observability/issues/${issueID}`,
        options,
      ) as APIPromise<{ result: IssueGetResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Group two or more issues under a new customer-defined identity.
   *
   * @example
   * ```ts
   * const response =
   *   await client.workers.observability.issues.group({
   *     account_id: 'account_id',
   *     issueIds: ['x', 'x'],
   *     title: 'x',
   *   });
   * ```
   */
  group(params: IssueGroupParams, options?: RequestOptions): APIPromise<IssueGroupResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/workers/observability/issues/groups`, {
        body,
        ...options,
      }) as APIPromise<{ result: IssueGroupResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Send the issue to one ANS policy, or every matching Real-Time Issue policy when
   * no policy ID is provided.
   *
   * @example
   * ```ts
   * const response =
   *   await client.workers.observability.issues.notify('x', {
   *     account_id: 'account_id',
   *   });
   * ```
   */
  notify(
    issueID: string,
    params: IssueNotifyParams,
    options?: RequestOptions,
  ): APIPromise<IssueNotifyResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(
        path`/accounts/${account_id}/workers/observability/issues/${issueID}/notification-runs`,
        { body, ...options },
      ) as APIPromise<{ result: IssueNotifyResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * List the retained error occurrences grouped into an issue, newest first.
   *
   * @example
   * ```ts
   * const response =
   *   await client.workers.observability.issues.occurrences(
   *     'x',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  occurrences(
    issueID: string,
    params: IssueOccurrencesParams,
    options?: RequestOptions,
  ): APIPromise<IssueOccurrencesResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/workers/observability/issues/${issueID}/occurrences`, {
        query,
        ...options,
      }) as APIPromise<{ result: IssueOccurrencesResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Remove an issue from a group, dissolving the group when fewer than two members
   * remain.
   *
   * @example
   * ```ts
   * const issue =
   *   await client.workers.observability.issues.remove('x', {
   *     account_id: 'account_id',
   *     groupId: 'x',
   *   });
   * ```
   */
  remove(
    issueID: string,
    params: IssueRemoveParams,
    options?: RequestOptions,
  ): APIPromise<IssueRemoveResponse | null> {
    const { account_id, groupId } = params;
    return (
      this._client.delete(
        path`/accounts/${account_id}/workers/observability/issues/groups/${groupId}/members/${issueID}`,
        options,
      ) as APIPromise<{ result: IssueRemoveResponse | null }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieve aggregate issue counts for the account.
   *
   * @example
   * ```ts
   * const response =
   *   await client.workers.observability.issues.summary({
   *     account_id: 'account_id',
   *   });
   * ```
   */
  summary(params: IssueSummaryParams, options?: RequestOptions): APIPromise<IssueSummaryResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/workers/observability/issues/summary`, {
        query,
        ...options,
      }) as APIPromise<{ result: IssueSummaryResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Dissolve an issue group and restore its members as standalone issues.
   *
   * @example
   * ```ts
   * const response =
   *   await client.workers.observability.issues.ungroup('x', {
   *     account_id: 'account_id',
   *   });
   * ```
   */
  ungroup(
    groupID: string,
    params: IssueUngroupParams,
    options?: RequestOptions,
  ): APIPromise<IssueUngroupResponse> {
    const { account_id } = params;
    return (
      this._client.delete(
        path`/accounts/${account_id}/workers/observability/issues/groups/${groupID}`,
        options,
      ) as APIPromise<{ result: IssueUngroupResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Issues extends BaseIssues {
  automations: AutomationsAPI.Automations = new AutomationsAPI.Automations(this._client);
}

export type IssueListResponsesSinglePage = SinglePage<IssueListResponse>;

export interface IssueUpdateResponse {
  id: string;

  count: number;

  created: number;

  firstObserved: number;

  lastObserved: number;

  service: string;

  status: 'active' | 'resolved' | 'ignored';

  statusUpdated: number;

  title: string;

  updated: number;

  fingerprint?: string;

  members?: Array<IssueUpdateResponse.Member>;

  type?: string;
}

export namespace IssueUpdateResponse {
  export interface Member {
    fingerprint: string;

    issueId: string;

    title: string;
  }
}

export interface IssueListResponse {
  id: string;

  activity: Array<IssueListResponse.Activity>;

  count: number;

  created: number;

  firstObserved: number;

  lastObserved: number;

  service: string;

  status: 'active' | 'resolved' | 'ignored';

  statusUpdated: number;

  title: string;

  updated: number;

  fingerprint?: string;

  members?: Array<IssueListResponse.Member>;

  type?: string;
}

export namespace IssueListResponse {
  export interface Activity {
    id: string;

    created: number;

    inactivitySeconds: number | null;

    initiatedBy: 'automatic' | 'manual';

    issueCount: number;

    issueId: string;

    lastError: string | null;

    policyId: string;

    status: 'pending' | 'succeeded' | 'failed';

    terminalAt: number | null;

    threshold: number | null;

    type: 'notification';

    automationId?: string;

    automationName?: string;

    automationRevision?: number;

    scope?: 'account' | 'service';

    triggerType?: 'occurrence_threshold' | 'recurrence_after_inactivity';
  }

  export interface Member {
    fingerprint: string;

    issueId: string;

    title: string;
  }
}

export interface IssueAddResponse {
  id: string;

  count: number;

  created: number;

  firstObserved: number;

  lastObserved: number;

  service: string;

  status: 'active' | 'resolved' | 'ignored';

  statusUpdated: number;

  title: string;

  updated: number;

  fingerprint?: string;

  members?: Array<IssueAddResponse.Member>;

  type?: string;
}

export namespace IssueAddResponse {
  export interface Member {
    fingerprint: string;

    issueId: string;

    title: string;
  }
}

export interface IssueGetResponse {
  issue: IssueGetResponse.Issue;
}

export namespace IssueGetResponse {
  export interface Issue {
    id: string;

    activity: Array<Issue.Activity>;

    count: number;

    created: number;

    firstObserved: number;

    lastObserved: number;

    service: string;

    status: 'active' | 'resolved' | 'ignored';

    statusUpdated: number;

    title: string;

    updated: number;

    fingerprint?: string;

    members?: Array<Issue.Member>;

    type?: string;
  }

  export namespace Issue {
    export interface Activity {
      id: string;

      created: number;

      inactivitySeconds: number | null;

      initiatedBy: 'automatic' | 'manual';

      issueCount: number;

      issueId: string;

      lastError: string | null;

      policyId: string;

      status: 'pending' | 'succeeded' | 'failed';

      terminalAt: number | null;

      threshold: number | null;

      type: 'notification';

      automationId?: string;

      automationName?: string;

      automationRevision?: number;

      scope?: 'account' | 'service';

      triggerType?: 'occurrence_threshold' | 'recurrence_after_inactivity';
    }

    export interface Member {
      fingerprint: string;

      issueId: string;

      title: string;
    }
  }
}

export interface IssueGroupResponse {
  id: string;

  count: number;

  created: number;

  firstObserved: number;

  lastObserved: number;

  service: string;

  status: 'active' | 'resolved' | 'ignored';

  statusUpdated: number;

  title: string;

  updated: number;

  fingerprint?: string;

  members?: Array<IssueGroupResponse.Member>;

  type?: string;
}

export namespace IssueGroupResponse {
  export interface Member {
    fingerprint: string;

    issueId: string;

    title: string;
  }
}

export interface IssueNotifyResponse {
  run: IssueNotifyResponse.Run;
}

export namespace IssueNotifyResponse {
  export interface Run {
    id: string;

    created: number;

    inactivitySeconds: number | null;

    initiatedBy: 'automatic' | 'manual';

    issueCount: number;

    issueId: string;

    lastError: string | null;

    policyId: string;

    status: 'pending' | 'succeeded' | 'failed';

    terminalAt: number | null;

    threshold: number | null;

    automationId?: string;

    automationName?: string;

    automationRevision?: number;

    scope?: 'account' | 'service';

    triggerType?: 'occurrence_threshold' | 'recurrence_after_inactivity';
  }
}

export type IssueOccurrencesResponse = Array<IssueOccurrencesResponse.IssueOccurrencesResponseItem>;

export namespace IssueOccurrencesResponse {
  export interface IssueOccurrencesResponseItem {
    /**
     * Unique occurrence ID.
     */
    id: string;

    error: IssueOccurrencesResponseItem.Error;

    invocation: IssueOccurrencesResponseItem.Invocation;

    /**
     * Occurrence timestamp as Unix epoch milliseconds.
     */
    timestamp: number;

    trail: Array<IssueOccurrencesResponseItem.UnionMember0 | IssueOccurrencesResponseItem.UnionMember1>;

    worker: IssueOccurrencesResponseItem.Worker;

    context?: IssueOccurrencesResponseItem.Context;

    request?: IssueOccurrencesResponseItem.Request;
  }

  export namespace IssueOccurrencesResponseItem {
    export interface Error {
      handled: boolean;

      mechanism: 'structured-log' | 'error-log' | 'stack-log' | 'http-status' | 'exception' | 'outcome';

      message: string;

      name: string;

      signature: string;

      stack?: string;
    }

    export interface Invocation {
      /**
       * Worker invocation request ID.
       */
      id: string;

      traceId: string;

      type: string;

      batchSize?: number;

      cron?: string;

      jsrpcMethod?: string;

      mailFrom?: string;

      method?: string;

      path?: string;

      queue?: string;

      rawSize?: number;

      rayId?: string;

      rcptTo?: string;

      scheduledTime?: number;

      spanId?: string;

      statusCode?: number;

      /**
       * Redacted request URL without query parameters.
       */
      url?: string;

      websocketCloseCode?: number;

      websocketEvent?: string;
    }

    export interface UnionMember0 {
      level: string;

      message: string;

      timestamp: number;

      type: 'log';
    }

    export interface UnionMember1 {
      name: string;

      ongoing: boolean;

      spanId: string;

      timestamp: number;

      type: 'span';

      parentSpanId?: string;
    }

    export interface Worker {
      executionModel: string;

      scriptName: string;

      scriptTags: Array<string>;

      dispatchNamespace?: string;

      entrypoint?: string;

      scriptVersion?: Worker.ScriptVersion;
    }

    export namespace Worker {
      export interface ScriptVersion {
        id: string;

        tag?: string;
      }
    }

    export interface Context {
      account?: string;

      session?: string;

      user?: string;
    }

    export interface Request {
      headers: { [key: string]: string };
    }
  }
}

export interface IssueRemoveResponse {
  id: string;

  count: number;

  created: number;

  firstObserved: number;

  lastObserved: number;

  service: string;

  status: 'active' | 'resolved' | 'ignored';

  statusUpdated: number;

  title: string;

  updated: number;

  fingerprint?: string;

  members?: Array<IssueRemoveResponse.Member>;

  type?: string;
}

export namespace IssueRemoveResponse {
  export interface Member {
    fingerprint: string;

    issueId: string;

    title: string;
  }
}

export interface IssueSummaryResponse {
  activeIssues: number;

  activeOccurrences: number;

  lastIssue: number | null;

  resolvedIssues: number;
}

export interface IssueUngroupResponse {
  deleted: true;
}

export interface IssueUpdateParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Body param
   */
  status?: 'active' | 'resolved' | 'ignored';

  /**
   * Body param
   */
  title?: string;
}

export interface IssueListParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Query param
   */
  order?: 'asc' | 'desc';

  /**
   * Query param
   */
  orderBy?:
    | 'id'
    | 'service'
    | 'title'
    | 'type'
    | 'status'
    | 'statusUpdated'
    | 'count'
    | 'firstObserved'
    | 'lastObserved'
    | 'created'
    | 'updated';

  /**
   * Query param
   */
  page?: number;

  /**
   * Query param
   */
  perPage?: number;

  /**
   * Query param
   */
  search?: string;

  /**
   * Query param
   */
  service?: string;

  /**
   * Query param
   */
  status?: 'active' | 'resolved' | 'ignored';

  /**
   * Query param
   */
  type?: string;
}

export interface IssueAddParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Body param
   */
  issueIds: Array<string>;
}

export interface IssueGetParams {
  /**
   * Your Cloudflare account ID.
   */
  account_id: string;
}

export interface IssueGroupParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Body param
   */
  issueIds: Array<string>;

  /**
   * Body param
   */
  title: string;
}

export interface IssueNotifyParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Body param
   */
  policyId?: string;
}

export interface IssueOccurrencesParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Query param: Opaque cursor returned in result_info.cursors.after.
   */
  cursor?: string;

  /**
   * Query param
   */
  per_page?: number;
}

export interface IssueRemoveParams {
  /**
   * Your Cloudflare account ID.
   */
  account_id: string;

  groupId: string;
}

export interface IssueSummaryParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Query param
   */
  service?: string;
}

export interface IssueUngroupParams {
  /**
   * Your Cloudflare account ID.
   */
  account_id: string;
}

Issues.Automations = Automations;
Issues.BaseAutomations = BaseAutomations;

export declare namespace Issues {
  export {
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
    Automations as Automations,
    BaseAutomations as BaseAutomations,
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
