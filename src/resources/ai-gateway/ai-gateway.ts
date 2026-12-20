// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as CustomProvidersAPI from './custom-providers';
import {
  BaseCustomProviders,
  CustomProviderCreateParams,
  CustomProviderCreateResponse,
  CustomProviderDeleteParams,
  CustomProviderDeleteResponse,
  CustomProviderGetParams,
  CustomProviderGetResponse,
  CustomProviderListParams,
  CustomProviderListResponse,
  CustomProviderListResponsesV4PagePaginationArray,
  CustomProviders,
} from './custom-providers';
import * as DatasetsAPI from './datasets';
import {
  BaseDatasets,
  DatasetCreateParams,
  DatasetCreateResponse,
  DatasetDeleteParams,
  DatasetDeleteResponse,
  DatasetGetParams,
  DatasetGetResponse,
  DatasetListParams,
  DatasetListResponse,
  DatasetListResponsesV4PagePaginationArray,
  DatasetUpdateParams,
  DatasetUpdateResponse,
  Datasets,
} from './datasets';
import * as DynamicRoutingAPI from './dynamic-routing';
import {
  BaseDynamicRouting,
  DynamicRouting,
  DynamicRoutingCreateDeploymentParams,
  DynamicRoutingCreateDeploymentResponse,
  DynamicRoutingCreateParams,
  DynamicRoutingCreateResponse,
  DynamicRoutingCreateVersionParams,
  DynamicRoutingCreateVersionResponse,
  DynamicRoutingDeleteParams,
  DynamicRoutingDeleteResponse,
  DynamicRoutingGetParams,
  DynamicRoutingGetResponse,
  DynamicRoutingGetVersionParams,
  DynamicRoutingGetVersionResponse,
  DynamicRoutingListDeploymentsParams,
  DynamicRoutingListDeploymentsResponse,
  DynamicRoutingListParams,
  DynamicRoutingListResponse,
  DynamicRoutingListVersionsParams,
  DynamicRoutingListVersionsResponse,
  DynamicRoutingUpdateParams,
  DynamicRoutingUpdateResponse,
} from './dynamic-routing';
import * as EvaluationTypesAPI from './evaluation-types';
import {
  BaseEvaluationTypes,
  EvaluationTypeListParams,
  EvaluationTypeListResponse,
  EvaluationTypeListResponsesV4PagePaginationArray,
  EvaluationTypes,
} from './evaluation-types';
import * as EvaluationsAPI from './evaluations';
import {
  BaseEvaluations,
  EvaluationCreateParams,
  EvaluationCreateResponse,
  EvaluationDeleteParams,
  EvaluationDeleteResponse,
  EvaluationGetParams,
  EvaluationGetResponse,
  EvaluationListParams,
  EvaluationListResponse,
  EvaluationListResponsesV4PagePaginationArray,
  Evaluations,
} from './evaluations';
import * as LogsAPI from './logs';
import {
  BaseLogs,
  LogDeleteParams,
  LogDeleteResponse,
  LogEditParams,
  LogEditResponse,
  LogGetParams,
  LogGetResponse,
  LogListParams,
  LogListResponse,
  LogListResponsesV4PagePaginationArray,
  LogRequestParams,
  LogRequestResponse,
  LogResponseParams,
  LogResponseResponse,
  Logs,
} from './logs';
import * as ProviderConfigsAPI from './provider-configs';
import {
  BaseProviderConfigs,
  ProviderConfigCreateParams,
  ProviderConfigCreateResponse,
  ProviderConfigListParams,
  ProviderConfigListResponse,
  ProviderConfigListResponsesV4PagePaginationArray,
  ProviderConfigs,
} from './provider-configs';
import * as URLsAPI from './urls';
import { BaseURLs, URLGetParams, URLGetResponse, URLs } from './urls';
import * as BillingAPI from './billing/billing';
import {
  BaseBilling,
  Billing,
  BillingCreditBalanceParams,
  BillingCreditBalanceResponse,
  BillingInvoiceHistoryParams,
  BillingInvoiceHistoryResponse,
  BillingInvoicePreviewParams,
  BillingInvoicePreviewResponse,
  BillingUsageHistoryParams,
  BillingUsageHistoryResponse,
} from './billing/billing';
import { APIPromise } from '../../core/api-promise';
import { PagePromise, V4PagePaginationArray, type V4PagePaginationArrayParams } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseAIGateway extends APIResource {
  static override readonly _key: readonly ['aiGateway'] = Object.freeze(['aiGateway'] as const);

  /**
   * Creates an AI Gateway in the account with the specified caching, rate limiting,
   * logging, and authentication settings. The gateway ID appears in request URLs and
   * must be unique within the account.
   *
   * @example
   * ```ts
   * const aiGateway = await client.aiGateway.create({
   *   account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
   *   id: 'my-gateway',
   *   cache_invalidate_on_update: true,
   *   cache_ttl: 0,
   *   collect_logs: true,
   *   rate_limiting_interval: 0,
   *   rate_limiting_limit: 0,
   * });
   * ```
   */
  create(params: AIGatewayCreateParams, options?: RequestOptions): APIPromise<AIGatewayCreateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/ai-gateway/gateways`, {
        body,
        ...options,
      }) as APIPromise<{ result: AIGatewayCreateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Updates the configuration of an AI Gateway, such as its caching, rate limiting,
   * spend limits, logging, and authentication settings.
   *
   * @example
   * ```ts
   * const aiGateway = await client.aiGateway.update(
   *   'my-gateway',
   *   {
   *     account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
   *     cache_invalidate_on_update: true,
   *     cache_ttl: 0,
   *     collect_logs: true,
   *     rate_limiting_interval: 0,
   *     rate_limiting_limit: 0,
   *   },
   * );
   * ```
   */
  update(
    id: string,
    params: AIGatewayUpdateParams,
    options?: RequestOptions,
  ): APIPromise<AIGatewayUpdateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.put(path`/accounts/${account_id}/ai-gateway/gateways/${id}`, {
        body,
        ...options,
      }) as APIPromise<{ result: AIGatewayUpdateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Lists the AI Gateways in the account. Use `search` to filter by gateway ID.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const aiGatewayListResponse of client.aiGateway.list(
   *   { account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    params: AIGatewayListParams,
    options?: RequestOptions,
  ): PagePromise<AIGatewayListResponsesV4PagePaginationArray, AIGatewayListResponse> {
    const { account_id, ...query } = params;
    return this._client.getAPIList(
      path`/accounts/${account_id}/ai-gateway/gateways`,
      V4PagePaginationArray<AIGatewayListResponse>,
      { query, ...options },
    );
  }

  /**
   * Permanently deletes an AI Gateway, its configuration, and its stored logs.
   *
   * @example
   * ```ts
   * const aiGateway = await client.aiGateway.delete(
   *   'my-gateway',
   *   { account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0' },
   * );
   * ```
   */
  delete(
    id: string,
    params: AIGatewayDeleteParams,
    options?: RequestOptions,
  ): APIPromise<AIGatewayDeleteResponse> {
    const { account_id } = params;
    return (
      this._client.delete(path`/accounts/${account_id}/ai-gateway/gateways/${id}`, options) as APIPromise<{
        result: AIGatewayDeleteResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves the configuration of an AI Gateway.
   *
   * @example
   * ```ts
   * const aiGateway = await client.aiGateway.get('my-gateway', {
   *   account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
   * });
   * ```
   */
  get(id: string, params: AIGatewayGetParams, options?: RequestOptions): APIPromise<AIGatewayGetResponse> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/ai-gateway/gateways/${id}`, options) as APIPromise<{
        result: AIGatewayGetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class AIGateway extends BaseAIGateway {
  evaluationTypes: EvaluationTypesAPI.EvaluationTypes = new EvaluationTypesAPI.EvaluationTypes(this._client);
  customProviders: CustomProvidersAPI.CustomProviders = new CustomProvidersAPI.CustomProviders(this._client);
  logs: LogsAPI.Logs = new LogsAPI.Logs(this._client);
  datasets: DatasetsAPI.Datasets = new DatasetsAPI.Datasets(this._client);
  evaluations: EvaluationsAPI.Evaluations = new EvaluationsAPI.Evaluations(this._client);
  dynamicRouting: DynamicRoutingAPI.DynamicRouting = new DynamicRoutingAPI.DynamicRouting(this._client);
  providerConfigs: ProviderConfigsAPI.ProviderConfigs = new ProviderConfigsAPI.ProviderConfigs(this._client);
  urls: URLsAPI.URLs = new URLsAPI.URLs(this._client);
  billing: BillingAPI.Billing = new BillingAPI.Billing(this._client);
}

export type AIGatewayListResponsesV4PagePaginationArray = V4PagePaginationArray<AIGatewayListResponse>;

export interface AIGatewayCreateResponse {
  /**
   * Unique identifier of the AI Gateway within the account.
   */
  id: string;

  cache_invalidate_on_update: boolean;

  cache_ttl: number | null;

  collect_logs: boolean;

  created_at: string;

  /**
   * Identifier of the AI Gateway that never changes and is never reused, even after
   * the gateway is deleted. Accepted in place of the gateway ID in any gateway path.
   */
  internal_id: string;

  modified_at: string;

  rate_limiting_interval: number | null;

  rate_limiting_limit: number | null;

  /**
   * Require authentication for gateway access. New gateways must have authentication
   * enabled. Once enabled, authentication cannot be disabled.
   */
  authentication?: boolean;

  /**
   * Requires customer-provided provider credentials and prevents fallback to Unified
   * Billing.
   */
  byok_only?: boolean;

  dlp?: AIGatewayCreateResponse.UnionMember0 | AIGatewayCreateResponse.UnionMember1;

  /**
   * FedRAMP compliance level: fedramp-medium or fedramp-high.
   */
  fedramp_level?: 'fedramp-medium' | 'fedramp-high' | null;

  /**
   * FedRAMP enforcement mode. "prefer" prioritizes compliant connectors but allows
   * fallback. "require" strictly filters.
   */
  fedramp_mode?: 'prefer' | 'require' | null;

  guardrails?: AIGatewayCreateResponse.Guardrails | null;

  is_default?: boolean;

  log_classification?: boolean;

  log_management?: number | null;

  log_management_strategy?: 'STOP_INSERTING' | 'DELETE_OLDEST' | null;

  logpush?: boolean;

  logpush_public_key?: string | null;

  /**
   * Lets requests to a model use every provider that serves it. When off, a model
   * uses only the providers it launched with, so a provider added later receives
   * none of its traffic. A request that names providers (the
   * cf-aig-allowed-providers header or routing.allowedProviders) can still use any
   * of them. Model aliases (custom/) are not restricted.
   */
  multiprovider_enabled?: boolean;

  otel?: Array<AIGatewayCreateResponse.Otel> | null;

  rate_limiting_technique?: 'fixed' | 'sliding' | null;

  /**
   * Backoff strategy for retry delays
   */
  retry_backoff?: 'constant' | 'linear' | 'exponential' | null;

  /**
   * Delay between retry attempts in milliseconds (0-60000)
   */
  retry_delay?: number | null;

  /**
   * Maximum number of retry attempts for failed requests (1-5)
   */
  retry_max_attempts?: number | null;

  spend_limits?: AIGatewayCreateResponse.SpendLimits | null;

  /**
   * Secrets Store used by this gateway. Omit on update to keep the current store.
   * Cannot be cleared while stored keys or secret references depend on it.
   */
  store_id?: string | null;

  stripe?: AIGatewayCreateResponse.Stripe | null;

  /**
   * Controls how Workers AI inference calls routed through this gateway are billed.
   * 'postpaid' bills the account directly through Workers AI; 'unified' deducts
   * credits via AI Gateway using neuron-based pricing and delegates billing to AI
   * Gateway.
   */
  workers_ai_billing_mode?: 'postpaid' | 'unified';

  zdr?: boolean;
}

export namespace AIGatewayCreateResponse {
  export interface UnionMember0 {
    action: 'BLOCK' | 'FLAG';

    enabled: boolean;

    profiles: Array<string>;
  }

  export interface UnionMember1 {
    enabled: boolean;

    policies: Array<UnionMember1.Policy>;
  }

  export namespace UnionMember1 {
    export interface Policy {
      id: string;

      action: 'FLAG' | 'BLOCK';

      check: Array<'REQUEST' | 'RESPONSE'>;

      enabled: boolean;

      profiles: Array<string>;
    }
  }

  export interface Guardrails {
    prompt: Guardrails.Prompt;

    response: Guardrails.Response;
  }

  export namespace Guardrails {
    export interface Prompt {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }

    export interface Response {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }
  }

  export interface Otel {
    headers: { [key: string]: string };

    url: string;

    authorization?: string;

    content_type?: 'json' | 'protobuf';
  }

  export interface SpendLimits {
    enabled?: boolean;

    rules?: Array<SpendLimits.Rule>;
  }

  export namespace SpendLimits {
    export interface Rule {
      limit: number;

      limitType: 'cost';

      window: number;

      id?: string;

      enabled?: boolean;

      metadata?: { [key: string]: Rule.Mode | Rule.UnionMember1 };

      model?: Rule.Model;

      provider?: Rule.Provider;

      technique?: 'fixed' | 'sliding';
    }

    export namespace Rule {
      export interface Mode {
        mode: 'partition';
      }

      export interface UnionMember1 {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Model {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Provider {
        mode: 'filter';

        values: Array<string>;
      }
    }
  }

  export interface Stripe {
    authorization: string;

    usage_events: Array<Stripe.UsageEvent>;
  }

  export namespace Stripe {
    export interface UsageEvent {
      payload: string;
    }
  }
}

export interface AIGatewayUpdateResponse {
  /**
   * Unique identifier of the AI Gateway within the account.
   */
  id: string;

  cache_invalidate_on_update: boolean;

  cache_ttl: number | null;

  collect_logs: boolean;

  created_at: string;

  /**
   * Identifier of the AI Gateway that never changes and is never reused, even after
   * the gateway is deleted. Accepted in place of the gateway ID in any gateway path.
   */
  internal_id: string;

  modified_at: string;

  rate_limiting_interval: number | null;

  rate_limiting_limit: number | null;

  /**
   * Require authentication for gateway access. New gateways must have authentication
   * enabled. Once enabled, authentication cannot be disabled.
   */
  authentication?: boolean;

  /**
   * Requires customer-provided provider credentials and prevents fallback to Unified
   * Billing.
   */
  byok_only?: boolean;

  dlp?: AIGatewayUpdateResponse.UnionMember0 | AIGatewayUpdateResponse.UnionMember1;

  /**
   * FedRAMP compliance level: fedramp-medium or fedramp-high.
   */
  fedramp_level?: 'fedramp-medium' | 'fedramp-high' | null;

  /**
   * FedRAMP enforcement mode. "prefer" prioritizes compliant connectors but allows
   * fallback. "require" strictly filters.
   */
  fedramp_mode?: 'prefer' | 'require' | null;

  guardrails?: AIGatewayUpdateResponse.Guardrails | null;

  is_default?: boolean;

  log_classification?: boolean;

  log_management?: number | null;

  log_management_strategy?: 'STOP_INSERTING' | 'DELETE_OLDEST' | null;

  logpush?: boolean;

  logpush_public_key?: string | null;

  /**
   * Lets requests to a model use every provider that serves it. When off, a model
   * uses only the providers it launched with, so a provider added later receives
   * none of its traffic. A request that names providers (the
   * cf-aig-allowed-providers header or routing.allowedProviders) can still use any
   * of them. Model aliases (custom/) are not restricted.
   */
  multiprovider_enabled?: boolean;

  otel?: Array<AIGatewayUpdateResponse.Otel> | null;

  rate_limiting_technique?: 'fixed' | 'sliding' | null;

  /**
   * Backoff strategy for retry delays
   */
  retry_backoff?: 'constant' | 'linear' | 'exponential' | null;

  /**
   * Delay between retry attempts in milliseconds (0-60000)
   */
  retry_delay?: number | null;

  /**
   * Maximum number of retry attempts for failed requests (1-5)
   */
  retry_max_attempts?: number | null;

  spend_limits?: AIGatewayUpdateResponse.SpendLimits | null;

  /**
   * Secrets Store used by this gateway. Omit on update to keep the current store.
   * Cannot be cleared while stored keys or secret references depend on it.
   */
  store_id?: string | null;

  stripe?: AIGatewayUpdateResponse.Stripe | null;

  /**
   * Controls how Workers AI inference calls routed through this gateway are billed.
   * 'postpaid' bills the account directly through Workers AI; 'unified' deducts
   * credits via AI Gateway using neuron-based pricing and delegates billing to AI
   * Gateway.
   */
  workers_ai_billing_mode?: 'postpaid' | 'unified';

  zdr?: boolean;
}

export namespace AIGatewayUpdateResponse {
  export interface UnionMember0 {
    action: 'BLOCK' | 'FLAG';

    enabled: boolean;

    profiles: Array<string>;
  }

  export interface UnionMember1 {
    enabled: boolean;

    policies: Array<UnionMember1.Policy>;
  }

  export namespace UnionMember1 {
    export interface Policy {
      id: string;

      action: 'FLAG' | 'BLOCK';

      check: Array<'REQUEST' | 'RESPONSE'>;

      enabled: boolean;

      profiles: Array<string>;
    }
  }

  export interface Guardrails {
    prompt: Guardrails.Prompt;

    response: Guardrails.Response;
  }

  export namespace Guardrails {
    export interface Prompt {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }

    export interface Response {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }
  }

  export interface Otel {
    headers: { [key: string]: string };

    url: string;

    authorization?: string;

    content_type?: 'json' | 'protobuf';
  }

  export interface SpendLimits {
    enabled?: boolean;

    rules?: Array<SpendLimits.Rule>;
  }

  export namespace SpendLimits {
    export interface Rule {
      limit: number;

      limitType: 'cost';

      window: number;

      id?: string;

      enabled?: boolean;

      metadata?: { [key: string]: Rule.Mode | Rule.UnionMember1 };

      model?: Rule.Model;

      provider?: Rule.Provider;

      technique?: 'fixed' | 'sliding';
    }

    export namespace Rule {
      export interface Mode {
        mode: 'partition';
      }

      export interface UnionMember1 {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Model {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Provider {
        mode: 'filter';

        values: Array<string>;
      }
    }
  }

  export interface Stripe {
    authorization: string;

    usage_events: Array<Stripe.UsageEvent>;
  }

  export namespace Stripe {
    export interface UsageEvent {
      payload: string;
    }
  }
}

export interface AIGatewayListResponse {
  /**
   * Unique identifier of the AI Gateway within the account.
   */
  id: string;

  cache_invalidate_on_update: boolean;

  cache_ttl: number | null;

  collect_logs: boolean;

  created_at: string;

  /**
   * Identifier of the AI Gateway that never changes and is never reused, even after
   * the gateway is deleted. Accepted in place of the gateway ID in any gateway path.
   */
  internal_id: string;

  modified_at: string;

  rate_limiting_interval: number | null;

  rate_limiting_limit: number | null;

  /**
   * Require authentication for gateway access. New gateways must have authentication
   * enabled. Once enabled, authentication cannot be disabled.
   */
  authentication?: boolean;

  /**
   * Requires customer-provided provider credentials and prevents fallback to Unified
   * Billing.
   */
  byok_only?: boolean;

  dlp?: AIGatewayListResponse.UnionMember0 | AIGatewayListResponse.UnionMember1;

  /**
   * FedRAMP compliance level: fedramp-medium or fedramp-high.
   */
  fedramp_level?: 'fedramp-medium' | 'fedramp-high' | null;

  /**
   * FedRAMP enforcement mode. "prefer" prioritizes compliant connectors but allows
   * fallback. "require" strictly filters.
   */
  fedramp_mode?: 'prefer' | 'require' | null;

  guardrails?: AIGatewayListResponse.Guardrails | null;

  is_default?: boolean;

  log_classification?: boolean;

  log_management?: number | null;

  log_management_strategy?: 'STOP_INSERTING' | 'DELETE_OLDEST' | null;

  logpush?: boolean;

  logpush_public_key?: string | null;

  /**
   * Lets requests to a model use every provider that serves it. When off, a model
   * uses only the providers it launched with, so a provider added later receives
   * none of its traffic. A request that names providers (the
   * cf-aig-allowed-providers header or routing.allowedProviders) can still use any
   * of them. Model aliases (custom/) are not restricted.
   */
  multiprovider_enabled?: boolean;

  otel?: Array<AIGatewayListResponse.Otel> | null;

  rate_limiting_technique?: 'fixed' | 'sliding' | null;

  /**
   * Backoff strategy for retry delays
   */
  retry_backoff?: 'constant' | 'linear' | 'exponential' | null;

  /**
   * Delay between retry attempts in milliseconds (0-60000)
   */
  retry_delay?: number | null;

  /**
   * Maximum number of retry attempts for failed requests (1-5)
   */
  retry_max_attempts?: number | null;

  spend_limits?: AIGatewayListResponse.SpendLimits | null;

  /**
   * Secrets Store used by this gateway. Omit on update to keep the current store.
   * Cannot be cleared while stored keys or secret references depend on it.
   */
  store_id?: string | null;

  stripe?: AIGatewayListResponse.Stripe | null;

  /**
   * Controls how Workers AI inference calls routed through this gateway are billed.
   * 'postpaid' bills the account directly through Workers AI; 'unified' deducts
   * credits via AI Gateway using neuron-based pricing and delegates billing to AI
   * Gateway.
   */
  workers_ai_billing_mode?: 'postpaid' | 'unified';

  zdr?: boolean;
}

export namespace AIGatewayListResponse {
  export interface UnionMember0 {
    action: 'BLOCK' | 'FLAG';

    enabled: boolean;

    profiles: Array<string>;
  }

  export interface UnionMember1 {
    enabled: boolean;

    policies: Array<UnionMember1.Policy>;
  }

  export namespace UnionMember1 {
    export interface Policy {
      id: string;

      action: 'FLAG' | 'BLOCK';

      check: Array<'REQUEST' | 'RESPONSE'>;

      enabled: boolean;

      profiles: Array<string>;
    }
  }

  export interface Guardrails {
    prompt: Guardrails.Prompt;

    response: Guardrails.Response;
  }

  export namespace Guardrails {
    export interface Prompt {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }

    export interface Response {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }
  }

  export interface Otel {
    headers: { [key: string]: string };

    url: string;

    authorization?: string;

    content_type?: 'json' | 'protobuf';
  }

  export interface SpendLimits {
    enabled?: boolean;

    rules?: Array<SpendLimits.Rule>;
  }

  export namespace SpendLimits {
    export interface Rule {
      limit: number;

      limitType: 'cost';

      window: number;

      id?: string;

      enabled?: boolean;

      metadata?: { [key: string]: Rule.Mode | Rule.UnionMember1 };

      model?: Rule.Model;

      provider?: Rule.Provider;

      technique?: 'fixed' | 'sliding';
    }

    export namespace Rule {
      export interface Mode {
        mode: 'partition';
      }

      export interface UnionMember1 {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Model {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Provider {
        mode: 'filter';

        values: Array<string>;
      }
    }
  }

  export interface Stripe {
    authorization: string;

    usage_events: Array<Stripe.UsageEvent>;
  }

  export namespace Stripe {
    export interface UsageEvent {
      payload: string;
    }
  }
}

export interface AIGatewayDeleteResponse {
  /**
   * Unique identifier of the AI Gateway within the account.
   */
  id: string;

  cache_invalidate_on_update: boolean;

  cache_ttl: number | null;

  collect_logs: boolean;

  created_at: string;

  /**
   * Identifier of the AI Gateway that never changes and is never reused, even after
   * the gateway is deleted. Accepted in place of the gateway ID in any gateway path.
   */
  internal_id: string;

  modified_at: string;

  rate_limiting_interval: number | null;

  rate_limiting_limit: number | null;

  /**
   * Require authentication for gateway access. New gateways must have authentication
   * enabled. Once enabled, authentication cannot be disabled.
   */
  authentication?: boolean;

  /**
   * Requires customer-provided provider credentials and prevents fallback to Unified
   * Billing.
   */
  byok_only?: boolean;

  dlp?: AIGatewayDeleteResponse.UnionMember0 | AIGatewayDeleteResponse.UnionMember1;

  /**
   * FedRAMP compliance level: fedramp-medium or fedramp-high.
   */
  fedramp_level?: 'fedramp-medium' | 'fedramp-high' | null;

  /**
   * FedRAMP enforcement mode. "prefer" prioritizes compliant connectors but allows
   * fallback. "require" strictly filters.
   */
  fedramp_mode?: 'prefer' | 'require' | null;

  guardrails?: AIGatewayDeleteResponse.Guardrails | null;

  is_default?: boolean;

  log_classification?: boolean;

  log_management?: number | null;

  log_management_strategy?: 'STOP_INSERTING' | 'DELETE_OLDEST' | null;

  logpush?: boolean;

  logpush_public_key?: string | null;

  /**
   * Lets requests to a model use every provider that serves it. When off, a model
   * uses only the providers it launched with, so a provider added later receives
   * none of its traffic. A request that names providers (the
   * cf-aig-allowed-providers header or routing.allowedProviders) can still use any
   * of them. Model aliases (custom/) are not restricted.
   */
  multiprovider_enabled?: boolean;

  otel?: Array<AIGatewayDeleteResponse.Otel> | null;

  rate_limiting_technique?: 'fixed' | 'sliding' | null;

  /**
   * Backoff strategy for retry delays
   */
  retry_backoff?: 'constant' | 'linear' | 'exponential' | null;

  /**
   * Delay between retry attempts in milliseconds (0-60000)
   */
  retry_delay?: number | null;

  /**
   * Maximum number of retry attempts for failed requests (1-5)
   */
  retry_max_attempts?: number | null;

  spend_limits?: AIGatewayDeleteResponse.SpendLimits | null;

  /**
   * Secrets Store used by this gateway. Omit on update to keep the current store.
   * Cannot be cleared while stored keys or secret references depend on it.
   */
  store_id?: string | null;

  stripe?: AIGatewayDeleteResponse.Stripe | null;

  /**
   * Controls how Workers AI inference calls routed through this gateway are billed.
   * 'postpaid' bills the account directly through Workers AI; 'unified' deducts
   * credits via AI Gateway using neuron-based pricing and delegates billing to AI
   * Gateway.
   */
  workers_ai_billing_mode?: 'postpaid' | 'unified';

  zdr?: boolean;
}

export namespace AIGatewayDeleteResponse {
  export interface UnionMember0 {
    action: 'BLOCK' | 'FLAG';

    enabled: boolean;

    profiles: Array<string>;
  }

  export interface UnionMember1 {
    enabled: boolean;

    policies: Array<UnionMember1.Policy>;
  }

  export namespace UnionMember1 {
    export interface Policy {
      id: string;

      action: 'FLAG' | 'BLOCK';

      check: Array<'REQUEST' | 'RESPONSE'>;

      enabled: boolean;

      profiles: Array<string>;
    }
  }

  export interface Guardrails {
    prompt: Guardrails.Prompt;

    response: Guardrails.Response;
  }

  export namespace Guardrails {
    export interface Prompt {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }

    export interface Response {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }
  }

  export interface Otel {
    headers: { [key: string]: string };

    url: string;

    authorization?: string;

    content_type?: 'json' | 'protobuf';
  }

  export interface SpendLimits {
    enabled?: boolean;

    rules?: Array<SpendLimits.Rule>;
  }

  export namespace SpendLimits {
    export interface Rule {
      limit: number;

      limitType: 'cost';

      window: number;

      id?: string;

      enabled?: boolean;

      metadata?: { [key: string]: Rule.Mode | Rule.UnionMember1 };

      model?: Rule.Model;

      provider?: Rule.Provider;

      technique?: 'fixed' | 'sliding';
    }

    export namespace Rule {
      export interface Mode {
        mode: 'partition';
      }

      export interface UnionMember1 {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Model {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Provider {
        mode: 'filter';

        values: Array<string>;
      }
    }
  }

  export interface Stripe {
    authorization: string;

    usage_events: Array<Stripe.UsageEvent>;
  }

  export namespace Stripe {
    export interface UsageEvent {
      payload: string;
    }
  }
}

export interface AIGatewayGetResponse {
  /**
   * Unique identifier of the AI Gateway within the account.
   */
  id: string;

  cache_invalidate_on_update: boolean;

  cache_ttl: number | null;

  collect_logs: boolean;

  created_at: string;

  /**
   * Identifier of the AI Gateway that never changes and is never reused, even after
   * the gateway is deleted. Accepted in place of the gateway ID in any gateway path.
   */
  internal_id: string;

  modified_at: string;

  rate_limiting_interval: number | null;

  rate_limiting_limit: number | null;

  /**
   * Require authentication for gateway access. New gateways must have authentication
   * enabled. Once enabled, authentication cannot be disabled.
   */
  authentication?: boolean;

  /**
   * Requires customer-provided provider credentials and prevents fallback to Unified
   * Billing.
   */
  byok_only?: boolean;

  dlp?: AIGatewayGetResponse.UnionMember0 | AIGatewayGetResponse.UnionMember1;

  /**
   * FedRAMP compliance level: fedramp-medium or fedramp-high.
   */
  fedramp_level?: 'fedramp-medium' | 'fedramp-high' | null;

  /**
   * FedRAMP enforcement mode. "prefer" prioritizes compliant connectors but allows
   * fallback. "require" strictly filters.
   */
  fedramp_mode?: 'prefer' | 'require' | null;

  guardrails?: AIGatewayGetResponse.Guardrails | null;

  is_default?: boolean;

  log_classification?: boolean;

  log_management?: number | null;

  log_management_strategy?: 'STOP_INSERTING' | 'DELETE_OLDEST' | null;

  logpush?: boolean;

  logpush_public_key?: string | null;

  /**
   * Lets requests to a model use every provider that serves it. When off, a model
   * uses only the providers it launched with, so a provider added later receives
   * none of its traffic. A request that names providers (the
   * cf-aig-allowed-providers header or routing.allowedProviders) can still use any
   * of them. Model aliases (custom/) are not restricted.
   */
  multiprovider_enabled?: boolean;

  otel?: Array<AIGatewayGetResponse.Otel> | null;

  rate_limiting_technique?: 'fixed' | 'sliding' | null;

  /**
   * Backoff strategy for retry delays
   */
  retry_backoff?: 'constant' | 'linear' | 'exponential' | null;

  /**
   * Delay between retry attempts in milliseconds (0-60000)
   */
  retry_delay?: number | null;

  /**
   * Maximum number of retry attempts for failed requests (1-5)
   */
  retry_max_attempts?: number | null;

  spend_limits?: AIGatewayGetResponse.SpendLimits | null;

  /**
   * Secrets Store used by this gateway. Omit on update to keep the current store.
   * Cannot be cleared while stored keys or secret references depend on it.
   */
  store_id?: string | null;

  stripe?: AIGatewayGetResponse.Stripe | null;

  /**
   * Controls how Workers AI inference calls routed through this gateway are billed.
   * 'postpaid' bills the account directly through Workers AI; 'unified' deducts
   * credits via AI Gateway using neuron-based pricing and delegates billing to AI
   * Gateway.
   */
  workers_ai_billing_mode?: 'postpaid' | 'unified';

  zdr?: boolean;
}

export namespace AIGatewayGetResponse {
  export interface UnionMember0 {
    action: 'BLOCK' | 'FLAG';

    enabled: boolean;

    profiles: Array<string>;
  }

  export interface UnionMember1 {
    enabled: boolean;

    policies: Array<UnionMember1.Policy>;
  }

  export namespace UnionMember1 {
    export interface Policy {
      id: string;

      action: 'FLAG' | 'BLOCK';

      check: Array<'REQUEST' | 'RESPONSE'>;

      enabled: boolean;

      profiles: Array<string>;
    }
  }

  export interface Guardrails {
    prompt: Guardrails.Prompt;

    response: Guardrails.Response;
  }

  export namespace Guardrails {
    export interface Prompt {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }

    export interface Response {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }
  }

  export interface Otel {
    headers: { [key: string]: string };

    url: string;

    authorization?: string;

    content_type?: 'json' | 'protobuf';
  }

  export interface SpendLimits {
    enabled?: boolean;

    rules?: Array<SpendLimits.Rule>;
  }

  export namespace SpendLimits {
    export interface Rule {
      limit: number;

      limitType: 'cost';

      window: number;

      id?: string;

      enabled?: boolean;

      metadata?: { [key: string]: Rule.Mode | Rule.UnionMember1 };

      model?: Rule.Model;

      provider?: Rule.Provider;

      technique?: 'fixed' | 'sliding';
    }

    export namespace Rule {
      export interface Mode {
        mode: 'partition';
      }

      export interface UnionMember1 {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Model {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Provider {
        mode: 'filter';

        values: Array<string>;
      }
    }
  }

  export interface Stripe {
    authorization: string;

    usage_events: Array<Stripe.UsageEvent>;
  }

  export namespace Stripe {
    export interface UsageEvent {
      payload: string;
    }
  }
}

export interface AIGatewayCreateParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Body param: Unique identifier of the AI Gateway within the account.
   */
  id: string;

  /**
   * Body param
   */
  cache_invalidate_on_update: boolean;

  /**
   * Body param
   */
  cache_ttl: number | null;

  /**
   * Body param
   */
  collect_logs: boolean;

  /**
   * Body param
   */
  rate_limiting_interval: number | null;

  /**
   * Body param
   */
  rate_limiting_limit: number | null;

  /**
   * Body param: Require authentication for gateway access. New gateways must have
   * authentication enabled. Once enabled, authentication cannot be disabled.
   */
  authentication?: boolean;

  /**
   * Body param: Requires customer-provided provider credentials and prevents
   * fallback to Unified Billing.
   */
  byok_only?: boolean;

  /**
   * Body param
   */
  dlp?: AIGatewayCreateParams.UnionMember0 | AIGatewayCreateParams.UnionMember1;

  /**
   * Body param
   */
  guardrails?: AIGatewayCreateParams.Guardrails | null;

  /**
   * Body param
   */
  log_classification?: boolean;

  /**
   * Body param
   */
  log_management?: number | null;

  /**
   * Body param
   */
  log_management_strategy?: 'STOP_INSERTING' | 'DELETE_OLDEST' | null;

  /**
   * Body param
   */
  logpush?: boolean;

  /**
   * Body param
   */
  logpush_public_key?: string | null;

  /**
   * Body param: Lets requests to a model use every provider that serves it. When
   * off, a model uses only the providers it launched with, so a provider added later
   * receives none of its traffic. A request that names providers (the
   * cf-aig-allowed-providers header or routing.allowedProviders) can still use any
   * of them. Model aliases (custom/) are not restricted.
   */
  multiprovider_enabled?: boolean;

  /**
   * Body param
   */
  otel?: Array<AIGatewayCreateParams.Otel> | null;

  /**
   * Body param
   */
  rate_limiting_technique?: 'fixed' | 'sliding' | null;

  /**
   * Body param: Backoff strategy for retry delays
   */
  retry_backoff?: 'constant' | 'linear' | 'exponential' | null;

  /**
   * Body param: Delay between retry attempts in milliseconds (0-60000)
   */
  retry_delay?: number | null;

  /**
   * Body param: Maximum number of retry attempts for failed requests (1-5)
   */
  retry_max_attempts?: number | null;

  /**
   * Body param
   */
  spend_limits?: AIGatewayCreateParams.SpendLimits | null;

  /**
   * Body param: Secrets Store used by this gateway. Omit on update to keep the
   * current store. Cannot be cleared while stored keys or secret references depend
   * on it.
   */
  store_id?: string | null;

  /**
   * Body param
   */
  stripe?: AIGatewayCreateParams.Stripe | null;

  /**
   * Body param: Controls how Workers AI inference calls routed through this gateway
   * are billed. 'postpaid' bills the account directly through Workers AI; 'unified'
   * deducts credits via AI Gateway using neuron-based pricing and delegates billing
   * to AI Gateway.
   */
  workers_ai_billing_mode?: 'postpaid' | 'unified';

  /**
   * Body param
   */
  zdr?: boolean;
}

export namespace AIGatewayCreateParams {
  export interface UnionMember0 {
    action: 'BLOCK' | 'FLAG';

    enabled: boolean;

    profiles: Array<string>;
  }

  export interface UnionMember1 {
    enabled: boolean;

    policies: Array<UnionMember1.Policy>;
  }

  export namespace UnionMember1 {
    export interface Policy {
      id: string;

      action: 'FLAG' | 'BLOCK';

      check: Array<'REQUEST' | 'RESPONSE'>;

      enabled: boolean;

      profiles: Array<string>;
    }
  }

  export interface Guardrails {
    prompt: Guardrails.Prompt;

    response: Guardrails.Response;
  }

  export namespace Guardrails {
    export interface Prompt {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }

    export interface Response {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }
  }

  export interface Otel {
    headers: { [key: string]: string };

    url: string;

    authorization?: string;

    content_type?: 'json' | 'protobuf';
  }

  export interface SpendLimits {
    enabled?: boolean;

    rules?: Array<SpendLimits.Rule>;
  }

  export namespace SpendLimits {
    export interface Rule {
      limit: number;

      limitType: 'cost';

      window: number;

      id?: string;

      enabled?: boolean;

      metadata?: { [key: string]: Rule.Mode | Rule.UnionMember1 };

      model?: Rule.Model;

      provider?: Rule.Provider;

      technique?: 'fixed' | 'sliding';
    }

    export namespace Rule {
      export interface Mode {
        mode: 'partition';
      }

      export interface UnionMember1 {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Model {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Provider {
        mode: 'filter';

        values: Array<string>;
      }
    }
  }

  export interface Stripe {
    authorization: string;

    usage_events: Array<Stripe.UsageEvent>;
  }

  export namespace Stripe {
    export interface UsageEvent {
      payload: string;
    }
  }
}

export interface AIGatewayUpdateParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Body param
   */
  cache_invalidate_on_update: boolean;

  /**
   * Body param
   */
  cache_ttl: number | null;

  /**
   * Body param
   */
  collect_logs: boolean;

  /**
   * Body param
   */
  rate_limiting_interval: number | null;

  /**
   * Body param
   */
  rate_limiting_limit: number | null;

  /**
   * Body param: Require authentication for gateway access. New gateways must have
   * authentication enabled. Once enabled, authentication cannot be disabled.
   */
  authentication?: boolean;

  /**
   * Body param: Requires customer-provided provider credentials and prevents
   * fallback to Unified Billing.
   */
  byok_only?: boolean;

  /**
   * Body param
   */
  dlp?: AIGatewayUpdateParams.UnionMember0 | AIGatewayUpdateParams.UnionMember1;

  /**
   * Body param
   */
  guardrails?: AIGatewayUpdateParams.Guardrails | null;

  /**
   * Body param
   */
  log_classification?: boolean;

  /**
   * Body param
   */
  log_management?: number | null;

  /**
   * Body param
   */
  log_management_strategy?: 'STOP_INSERTING' | 'DELETE_OLDEST' | null;

  /**
   * Body param
   */
  logpush?: boolean;

  /**
   * Body param
   */
  logpush_public_key?: string | null;

  /**
   * Body param: Lets requests to a model use every provider that serves it. When
   * off, a model uses only the providers it launched with, so a provider added later
   * receives none of its traffic. A request that names providers (the
   * cf-aig-allowed-providers header or routing.allowedProviders) can still use any
   * of them. Model aliases (custom/) are not restricted.
   */
  multiprovider_enabled?: boolean;

  /**
   * Body param
   */
  otel?: Array<AIGatewayUpdateParams.Otel> | null;

  /**
   * Body param
   */
  rate_limiting_technique?: 'fixed' | 'sliding' | null;

  /**
   * Body param: Backoff strategy for retry delays
   */
  retry_backoff?: 'constant' | 'linear' | 'exponential' | null;

  /**
   * Body param: Delay between retry attempts in milliseconds (0-60000)
   */
  retry_delay?: number | null;

  /**
   * Body param: Maximum number of retry attempts for failed requests (1-5)
   */
  retry_max_attempts?: number | null;

  /**
   * Body param
   */
  spend_limits?: AIGatewayUpdateParams.SpendLimits | null;

  /**
   * Body param: Secrets Store used by this gateway. Omit on update to keep the
   * current store. Cannot be cleared while stored keys or secret references depend
   * on it.
   */
  store_id?: string | null;

  /**
   * Body param
   */
  stripe?: AIGatewayUpdateParams.Stripe | null;

  /**
   * Body param: Controls how Workers AI inference calls routed through this gateway
   * are billed. 'postpaid' bills the account directly through Workers AI; 'unified'
   * deducts credits via AI Gateway using neuron-based pricing and delegates billing
   * to AI Gateway.
   */
  workers_ai_billing_mode?: 'postpaid' | 'unified';

  /**
   * Body param
   */
  zdr?: boolean;
}

export namespace AIGatewayUpdateParams {
  export interface UnionMember0 {
    action: 'BLOCK' | 'FLAG';

    enabled: boolean;

    profiles: Array<string>;
  }

  export interface UnionMember1 {
    enabled: boolean;

    policies: Array<UnionMember1.Policy>;
  }

  export namespace UnionMember1 {
    export interface Policy {
      id: string;

      action: 'FLAG' | 'BLOCK';

      check: Array<'REQUEST' | 'RESPONSE'>;

      enabled: boolean;

      profiles: Array<string>;
    }
  }

  export interface Guardrails {
    prompt: Guardrails.Prompt;

    response: Guardrails.Response;
  }

  export namespace Guardrails {
    export interface Prompt {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }

    export interface Response {
      P1?: 'FLAG' | 'BLOCK';

      S1?: 'FLAG' | 'BLOCK';

      S10?: 'FLAG' | 'BLOCK';

      S11?: 'FLAG' | 'BLOCK';

      S12?: 'FLAG' | 'BLOCK';

      S13?: 'FLAG' | 'BLOCK';

      S14?: 'FLAG' | 'BLOCK';

      S2?: 'FLAG' | 'BLOCK';

      S3?: 'FLAG' | 'BLOCK';

      S4?: 'FLAG' | 'BLOCK';

      S5?: 'FLAG' | 'BLOCK';

      S6?: 'FLAG' | 'BLOCK';

      S7?: 'FLAG' | 'BLOCK';

      S8?: 'FLAG' | 'BLOCK';

      S9?: 'FLAG' | 'BLOCK';
    }
  }

  export interface Otel {
    headers: { [key: string]: string };

    url: string;

    authorization?: string;

    content_type?: 'json' | 'protobuf';
  }

  export interface SpendLimits {
    enabled?: boolean;

    rules?: Array<SpendLimits.Rule>;
  }

  export namespace SpendLimits {
    export interface Rule {
      limit: number;

      limitType: 'cost';

      window: number;

      id?: string;

      enabled?: boolean;

      metadata?: { [key: string]: Rule.Mode | Rule.UnionMember1 };

      model?: Rule.Model;

      provider?: Rule.Provider;

      technique?: 'fixed' | 'sliding';
    }

    export namespace Rule {
      export interface Mode {
        mode: 'partition';
      }

      export interface UnionMember1 {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Model {
        mode: 'filter';

        values: Array<string>;
      }

      export interface Provider {
        mode: 'filter';

        values: Array<string>;
      }
    }
  }

  export interface Stripe {
    authorization: string;

    usage_events: Array<Stripe.UsageEvent>;
  }

  export namespace Stripe {
    export interface UsageEvent {
      payload: string;
    }
  }
}

export interface AIGatewayListParams extends V4PagePaginationArrayParams {
  /**
   * Path param
   */
  account_id: string;

  /**
   * Query param: Search by id
   */
  search?: string;
}

export interface AIGatewayDeleteParams {
  account_id: string;
}

export interface AIGatewayGetParams {
  account_id: string;
}

AIGateway.EvaluationTypes = EvaluationTypes;
AIGateway.BaseEvaluationTypes = BaseEvaluationTypes;
AIGateway.CustomProviders = CustomProviders;
AIGateway.BaseCustomProviders = BaseCustomProviders;
AIGateway.Logs = Logs;
AIGateway.BaseLogs = BaseLogs;
AIGateway.Datasets = Datasets;
AIGateway.BaseDatasets = BaseDatasets;
AIGateway.Evaluations = Evaluations;
AIGateway.BaseEvaluations = BaseEvaluations;
AIGateway.DynamicRouting = DynamicRouting;
AIGateway.BaseDynamicRouting = BaseDynamicRouting;
AIGateway.ProviderConfigs = ProviderConfigs;
AIGateway.BaseProviderConfigs = BaseProviderConfigs;
AIGateway.URLs = URLs;
AIGateway.BaseURLs = BaseURLs;
AIGateway.Billing = Billing;
AIGateway.BaseBilling = BaseBilling;

export declare namespace AIGateway {
  export {
    type AIGatewayCreateResponse as AIGatewayCreateResponse,
    type AIGatewayUpdateResponse as AIGatewayUpdateResponse,
    type AIGatewayListResponse as AIGatewayListResponse,
    type AIGatewayDeleteResponse as AIGatewayDeleteResponse,
    type AIGatewayGetResponse as AIGatewayGetResponse,
    type AIGatewayListResponsesV4PagePaginationArray as AIGatewayListResponsesV4PagePaginationArray,
    type AIGatewayCreateParams as AIGatewayCreateParams,
    type AIGatewayUpdateParams as AIGatewayUpdateParams,
    type AIGatewayListParams as AIGatewayListParams,
    type AIGatewayDeleteParams as AIGatewayDeleteParams,
    type AIGatewayGetParams as AIGatewayGetParams,
  };

  export {
    EvaluationTypes as EvaluationTypes,
    BaseEvaluationTypes as BaseEvaluationTypes,
    type EvaluationTypeListResponse as EvaluationTypeListResponse,
    type EvaluationTypeListResponsesV4PagePaginationArray as EvaluationTypeListResponsesV4PagePaginationArray,
    type EvaluationTypeListParams as EvaluationTypeListParams,
  };

  export {
    CustomProviders as CustomProviders,
    BaseCustomProviders as BaseCustomProviders,
    type CustomProviderCreateResponse as CustomProviderCreateResponse,
    type CustomProviderListResponse as CustomProviderListResponse,
    type CustomProviderDeleteResponse as CustomProviderDeleteResponse,
    type CustomProviderGetResponse as CustomProviderGetResponse,
    type CustomProviderListResponsesV4PagePaginationArray as CustomProviderListResponsesV4PagePaginationArray,
    type CustomProviderCreateParams as CustomProviderCreateParams,
    type CustomProviderListParams as CustomProviderListParams,
    type CustomProviderDeleteParams as CustomProviderDeleteParams,
    type CustomProviderGetParams as CustomProviderGetParams,
  };

  export {
    Logs as Logs,
    BaseLogs as BaseLogs,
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

  export {
    Datasets as Datasets,
    BaseDatasets as BaseDatasets,
    type DatasetCreateResponse as DatasetCreateResponse,
    type DatasetUpdateResponse as DatasetUpdateResponse,
    type DatasetListResponse as DatasetListResponse,
    type DatasetDeleteResponse as DatasetDeleteResponse,
    type DatasetGetResponse as DatasetGetResponse,
    type DatasetListResponsesV4PagePaginationArray as DatasetListResponsesV4PagePaginationArray,
    type DatasetCreateParams as DatasetCreateParams,
    type DatasetUpdateParams as DatasetUpdateParams,
    type DatasetListParams as DatasetListParams,
    type DatasetDeleteParams as DatasetDeleteParams,
    type DatasetGetParams as DatasetGetParams,
  };

  export {
    Evaluations as Evaluations,
    BaseEvaluations as BaseEvaluations,
    type EvaluationCreateResponse as EvaluationCreateResponse,
    type EvaluationListResponse as EvaluationListResponse,
    type EvaluationDeleteResponse as EvaluationDeleteResponse,
    type EvaluationGetResponse as EvaluationGetResponse,
    type EvaluationListResponsesV4PagePaginationArray as EvaluationListResponsesV4PagePaginationArray,
    type EvaluationCreateParams as EvaluationCreateParams,
    type EvaluationListParams as EvaluationListParams,
    type EvaluationDeleteParams as EvaluationDeleteParams,
    type EvaluationGetParams as EvaluationGetParams,
  };

  export {
    DynamicRouting as DynamicRouting,
    BaseDynamicRouting as BaseDynamicRouting,
    type DynamicRoutingCreateResponse as DynamicRoutingCreateResponse,
    type DynamicRoutingUpdateResponse as DynamicRoutingUpdateResponse,
    type DynamicRoutingListResponse as DynamicRoutingListResponse,
    type DynamicRoutingDeleteResponse as DynamicRoutingDeleteResponse,
    type DynamicRoutingCreateDeploymentResponse as DynamicRoutingCreateDeploymentResponse,
    type DynamicRoutingCreateVersionResponse as DynamicRoutingCreateVersionResponse,
    type DynamicRoutingGetResponse as DynamicRoutingGetResponse,
    type DynamicRoutingGetVersionResponse as DynamicRoutingGetVersionResponse,
    type DynamicRoutingListDeploymentsResponse as DynamicRoutingListDeploymentsResponse,
    type DynamicRoutingListVersionsResponse as DynamicRoutingListVersionsResponse,
    type DynamicRoutingCreateParams as DynamicRoutingCreateParams,
    type DynamicRoutingUpdateParams as DynamicRoutingUpdateParams,
    type DynamicRoutingListParams as DynamicRoutingListParams,
    type DynamicRoutingDeleteParams as DynamicRoutingDeleteParams,
    type DynamicRoutingCreateDeploymentParams as DynamicRoutingCreateDeploymentParams,
    type DynamicRoutingCreateVersionParams as DynamicRoutingCreateVersionParams,
    type DynamicRoutingGetParams as DynamicRoutingGetParams,
    type DynamicRoutingGetVersionParams as DynamicRoutingGetVersionParams,
    type DynamicRoutingListDeploymentsParams as DynamicRoutingListDeploymentsParams,
    type DynamicRoutingListVersionsParams as DynamicRoutingListVersionsParams,
  };

  export {
    ProviderConfigs as ProviderConfigs,
    BaseProviderConfigs as BaseProviderConfigs,
    type ProviderConfigCreateResponse as ProviderConfigCreateResponse,
    type ProviderConfigListResponse as ProviderConfigListResponse,
    type ProviderConfigListResponsesV4PagePaginationArray as ProviderConfigListResponsesV4PagePaginationArray,
    type ProviderConfigCreateParams as ProviderConfigCreateParams,
    type ProviderConfigListParams as ProviderConfigListParams,
  };

  export {
    URLs as URLs,
    BaseURLs as BaseURLs,
    type URLGetResponse as URLGetResponse,
    type URLGetParams as URLGetParams,
  };

  export {
    Billing as Billing,
    BaseBilling as BaseBilling,
    type BillingCreditBalanceResponse as BillingCreditBalanceResponse,
    type BillingInvoiceHistoryResponse as BillingInvoiceHistoryResponse,
    type BillingInvoicePreviewResponse as BillingInvoicePreviewResponse,
    type BillingUsageHistoryResponse as BillingUsageHistoryResponse,
    type BillingCreditBalanceParams as BillingCreditBalanceParams,
    type BillingInvoiceHistoryParams as BillingInvoiceHistoryParams,
    type BillingInvoicePreviewParams as BillingInvoicePreviewParams,
    type BillingUsageHistoryParams as BillingUsageHistoryParams,
  };
}
