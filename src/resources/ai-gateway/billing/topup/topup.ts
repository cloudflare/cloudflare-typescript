// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as ConfigAPI from './config';
import {
  BaseConfig,
  Config as ConfigAPIConfig,
  ConfigCreateParams,
  ConfigCreateResponse,
  ConfigDeleteParams,
  ConfigDeleteResponse,
  ConfigGetParams,
  ConfigGetResponse,
} from './config';
import { APIPromise } from '../../../../core/api-promise';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

export class BaseTopup extends APIResource {
  static override readonly _key: readonly ['aiGateway', 'billing', 'topup'] = Object.freeze([
    'aiGateway',
    'billing',
    'topup',
  ] as const);

  /**
   * Create a credit top-up for the given account, charged to the account's default
   * payment method. Requires a dashboard session; API token, OAuth, and service
   * credentials receive 403.
   *
   * @example
   * ```ts
   * const topup = await client.aiGateway.billing.topup.create({
   *   account_id: 'account_id',
   *   amount: 5000,
   * });
   * ```
   */
  create(params: TopupCreateParams, options?: RequestOptions): APIPromise<TopupCreateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/ai-gateway/billing/topup`, {
        body,
        ...options,
      }) as APIPromise<{ result: TopupCreateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Deprecated: use GET /topup/eligibility, which reads the account's payment
   * methods itself. This endpoint keeps working while that one answers 409 for the
   * account. Reports whether the account can make a manual top-up, given the payment
   * methods in the request body. Advisory only: every top-up checks again.
   *
   * @deprecated
   */
  eligibility(
    params: TopupEligibilityParams,
    options?: RequestOptions,
  ): APIPromise<TopupEligibilityResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/ai-gateway/billing/topup/eligibility`, {
        body,
        ...options,
      }) as APIPromise<{ result: TopupEligibilityResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Reports whether the account can top up: its payment methods and whether each can
   * pay for a top-up, whether a manual top-up is available and its limits, and the
   * auto top-up state. Advisory only: every top-up checks again. Answers 409 while
   * this endpoint isn't available for the account yet.
   *
   * @example
   * ```ts
   * const response =
   *   await client.aiGateway.billing.topup.getEligibility({
   *     account_id: 'account_id',
   *   });
   * ```
   */
  getEligibility(
    params: TopupGetEligibilityParams,
    options?: RequestOptions,
  ): APIPromise<TopupGetEligibilityResponse> {
    const { account_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/ai-gateway/billing/topup/eligibility`,
        options,
      ) as APIPromise<{ result: TopupGetEligibilityResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Deprecated: use `manual_topup.limits` from GET /topup/eligibility. Retrieve the
   * minimum and maximum allowed top-up amounts (in cents) for this account.
   *
   * @deprecated
   */
  limits(params: TopupLimitsParams, options?: RequestOptions): APIPromise<TopupLimitsResponse> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/ai-gateway/billing/topup/limits`, options) as APIPromise<{
        result: TopupLimitsResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Get the payment processing status of a top-up by its top-up identifier.
   *
   * @example
   * ```ts
   * const response =
   *   await client.aiGateway.billing.topup.status({
   *     account_id: 'account_id',
   *     payment_intent_id: 'in_1abc',
   *   });
   * ```
   */
  status(params: TopupStatusParams, options?: RequestOptions): APIPromise<TopupStatusResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/ai-gateway/billing/topup/status`, {
        body,
        ...options,
      }) as APIPromise<{ result: TopupStatusResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Topup extends BaseTopup {
  config: ConfigAPI.Config = new ConfigAPI.Config(this._client);
}

export interface TopupCreateResponse {
  /**
   * Client secret used to complete payment authentication.
   */
  client_secret: string | null;

  /**
   * Whether the user was already onboarded.
   */
  onboarding: boolean;

  /**
   * Top-up payment identifier.
   */
  payment_intent_id: string;

  /**
   * Card brand (visa, mastercard, etc.).
   */
  brand?: string;

  /**
   * Last 4 digits of card.
   */
  last4?: string;
}

export interface TopupEligibilityResponse {
  /**
   * Account-level payment-method state derived from the provided list.
   */
  account_payment_method_state: 'NONE' | 'UNSUPPORTED_ONLY' | 'SUPPORTED_PRESENT' | 'UNKNOWN';

  /**
   * AI Gateway billing profile resolution outcome.
   */
  aig_customer_state: 'RESOLVED' | 'RESOLUTION_FAILED';

  /**
   * Whether AI Gateway billing has a default payment method.
   */
  aig_default_payment_method_state: 'PRESENT' | 'MISSING';

  /**
   * Card to reference in the UI, e.g. "use card ending 1234".
   */
  display_payment_method: TopupEligibilityResponse.DisplayPaymentMethod | null;

  /**
   * True only when reason === ELIGIBLE.
   */
  eligible: boolean;

  /**
   * Canonical eligibility outcome for display and support triage.
   */
  reason:
    | 'ELIGIBLE'
    | 'NO_ACCOUNT_PAYMENT_METHOD'
    | 'UNSUPPORTED_ACCOUNT_PAYMENT_METHOD'
    | 'ACCOUNT_PAYMENT_METHOD_NOT_DEFAULT'
    | 'ACCOUNT_PAYMENT_METHOD_NOT_LINKED_TO_AIG'
    | 'CONTRACT_BILLING_NOT_SELF_SERVE'
    | 'AIG_CUSTOMER_RESOLUTION_FAILED'
    | 'PENDING_3DS_AUTHENTICATION'
    | 'PAYMENT_AUTHENTICATION_FAILED';

  /**
   * Machine-readable next step.
   */
  recommended_action:
    | 'NONE'
    | 'ADD_SUPPORTED_PAYMENT_METHOD'
    | 'USE_EXISTING_CARD'
    | 'SET_CARD_AS_DEFAULT'
    | 'CONTACT_SUPPORT'
    | 'RESUME_AUTHENTICATION'
    | 'RETRY';

  /**
   * Whether the customer can resolve this themselves (vs contact support).
   */
  recoverable: boolean;
}

export namespace TopupEligibilityResponse {
  /**
   * Card to reference in the UI, e.g. "use card ending 1234".
   */
  export interface DisplayPaymentMethod {
    /**
     * Last 4 digits of the card.
     */
    last4: string;

    /**
     * Card brand, when known.
     */
    brand?: string;
  }
}

export interface TopupGetEligibilityResponse {
  /**
   * Auto top-up state.
   */
  auto_topup: TopupGetEligibilityResponse.AutoTopup;

  /**
   * Response contract version. Always `2`.
   */
  contract_version: 2;

  /**
   * When eligibility was evaluated, as an ISO 8601 timestamp.
   */
  evaluated_at: string;

  /**
   * Manual top-up availability.
   */
  manual_topup: TopupGetEligibilityResponse.ManualTopup;

  /**
   * The account's payment methods, and whether each can pay for a top-up.
   */
  payment_methods: Array<TopupGetEligibilityResponse.PaymentMethod>;

  /**
   * What prevents a manual top-up, or `NONE`. `CONTRACT_BILLING`: the account is
   * billed by contract. `ACCOUNT_RESTRICTED`: the account is restricted.
   * `ELIGIBILITY_UNAVAILABLE`: eligibility could not be determined.
   * `NO_ELIGIBLE_PAYMENT_METHOD`: no payment method can pay for a top-up.
   * `DAILY_LIMIT_REACHED`: the account reached its daily top-up limit.
   */
  reason:
    | 'NONE'
    | 'CONTRACT_BILLING'
    | 'ACCOUNT_RESTRICTED'
    | 'ELIGIBILITY_UNAVAILABLE'
    | 'NO_ELIGIBLE_PAYMENT_METHOD'
    | 'DAILY_LIMIT_REACHED';

  /**
   * `ready` when a manual top-up is available, `blocked` when `reason` prevents one,
   * or `unavailable` when eligibility could not be determined and the request can be
   * retried.
   */
  status: 'ready' | 'blocked' | 'unavailable';
}

export namespace TopupGetEligibilityResponse {
  /**
   * Auto top-up state.
   */
  export interface AutoTopup {
    /**
     * Whether auto top-up can be set up or changed now.
     */
    can_configure: boolean;

    /**
     * Configured threshold and amount. Null unless `state` is `active` or
     * `needs_confirmation`.
     */
    config: AutoTopup.Config | null;

    /**
     * Allowed auto top-up values.
     */
    limits: AutoTopup.Limits;

    /**
     * Payment method auto top-up charges or, once stopped, the one it stopped on. Null
     * when there is none to name.
     */
    payment_method_id: string | null;

    /**
     * `first_topup_required`: auto top-up can be set up after the first manual top-up.
     * `not_configured`: auto top-up is off. `active`: auto top-up is on.
     * `needs_confirmation`: auto top-up is on, but its card has to be confirmed or
     * replaced. `stopped`: auto top-up was turned off; `stopped_reason` says why, when
     * known.
     */
    state: 'first_topup_required' | 'not_configured' | 'active' | 'needs_confirmation' | 'stopped';

    /**
     * Why auto top-up stopped. Present only when `state` is `stopped` and the reason
     * is known.
     */
    stopped_reason?:
      | 'payment_method_removed'
      | 'payment_method_changed'
      | 'expired_card'
      | 'payment_method_not_supported'
      | 'prepaid_card_not_supported'
      | 'payment_declined'
      | 'amount_out_of_range';
  }

  export namespace AutoTopup {
    /**
     * Configured threshold and amount. Null unless `state` is `active` or
     * `needs_confirmation`.
     */
    export interface Config {
      /**
       * Amount in cents that each auto top-up adds.
       */
      amount_cents: number;

      /**
       * Balance threshold in cents that triggers an auto top-up.
       */
      threshold_cents: number;
    }

    /**
     * Allowed auto top-up values.
     */
    export interface Limits {
      /**
       * Maximum auto top-up amount in cents.
       */
      amount_max_cents: number;

      /**
       * Minimum auto top-up amount in cents.
       */
      amount_min_cents: number;

      /**
       * Minimum threshold in cents.
       */
      threshold_min_cents: number;
    }
  }

  /**
   * Manual top-up availability.
   */
  export interface ManualTopup {
    /**
     * Whether a manual top-up can be made now. True only when `status` is `ready`.
     */
    available: boolean;

    /**
     * Payment method to preselect: the default when it can pay, otherwise the first
     * that can. Null when none can.
     */
    default_payment_method_id: string | null;

    /**
     * Allowed manual top-up amounts.
     */
    limits: ManualTopup.Limits;
  }

  export namespace ManualTopup {
    /**
     * Allowed manual top-up amounts.
     */
    export interface Limits {
      /**
       * Currency of the amounts. Always `USD`.
       */
      currency: 'USD';

      /**
       * Maximum top-up amount in cents.
       */
      max_cents: number;

      /**
       * Minimum top-up amount in cents.
       */
      min_cents: number;
    }
  }

  export interface PaymentMethod {
    /**
     * Payment method identifier.
     */
    id: string;

    /**
     * Whether this is the account's default payment method.
     */
    is_default: boolean;

    /**
     * Payment method type. A card saved in a wallet has the wallet type and its card
     * details. `link` is a card saved with Link, which has card details, or a Link
     * payment that no card funds, which has none.
     */
    type: 'card' | 'apple_pay' | 'google_pay' | 'link' | 'paypal' | 'other';

    /**
     * Whether this payment method can pay for a top-up.
     */
    usable: boolean;

    /**
     * Card brand. Present for cards, including cards saved in a wallet.
     */
    brand?: string;

    /**
     * Expiration month, 1 to 12. Present for cards, including cards saved in a wallet.
     */
    exp_month?: number;

    /**
     * Four-digit expiration year. Present for cards, including cards saved in a
     * wallet.
     */
    exp_year?: number;

    /**
     * Last 4 digits. Present for cards, including cards saved in a wallet.
     */
    last4?: string;

    /**
     * Why this payment method can't pay for a top-up. Present only when `usable` is
     * false.
     */
    unusable_reason?:
      | 'payment_method_not_supported'
      | 'expired_card'
      | 'prepaid_card_not_supported'
      | 'card_not_3ds_capable';
  }
}

export interface TopupLimitsResponse {
  /**
   * ISO 4217 currency code.
   */
  currency: string;

  /**
   * Maximum allowed top-up amount in cents.
   */
  max_cents: number;

  /**
   * Minimum allowed top-up amount in cents.
   */
  min_cents: number;
}

export interface TopupStatusResponse {
  /**
   * Top-up identifier from the request.
   */
  payment_intent_id: string;

  /**
   * `completed` once the top-up payment is processed and its credits are added to
   * the balance, `pending` until then.
   */
  status: 'completed' | 'pending';
}

export interface TopupCreateParams {
  /**
   * Path param: Cloudflare account ID.
   */
  account_id: string;

  /**
   * Body param: Top-up amount in cents (min 1000).
   */
  amount: number;

  /**
   * Body param: Payment method to charge instead of the customer's default payment
   * method.
   */
  payment_method_id?: string;
}

export interface TopupEligibilityParams {
  /**
   * Path param: Cloudflare account ID.
   */
  account_id: string;

  /**
   * Body param: Not accepted: any value answers 400. Read the current eligibility
   * with GET /topup/eligibility.
   */
  contract_version?: number;

  /**
   * Body param: The account's payment methods. Omit it, or send an empty list, when
   * there are none.
   */
  payment_methods?: Array<TopupEligibilityParams.PaymentMethod>;
}

export namespace TopupEligibilityParams {
  export interface PaymentMethod {
    /**
     * Whether this is the account default payment method.
     */
    default?: boolean;

    /**
     * Last 4 digits, for display copy only.
     */
    last_four?: string;

    /**
     * Payment-method type. Absent or unrecognized is treated as non-card (does not
     * error). Known values: PAYPAL, CREDIT_CARD, APPLE_PAY, GOOGLE_PAY,
     * ACH_DIRECT_DEBIT, SEPA_DEBIT, CASHAPP, LINK, CRYPTO.
     */
    type?: string;
  }
}

export interface TopupGetEligibilityParams {
  /**
   * Cloudflare account ID.
   */
  account_id: string;
}

export interface TopupLimitsParams {
  /**
   * Cloudflare account ID.
   */
  account_id: string;
}

export interface TopupStatusParams {
  /**
   * Path param: Cloudflare account ID.
   */
  account_id: string;

  /**
   * Body param: Top-up identifier to check status for.
   */
  payment_intent_id: string;
}

Topup.Config = ConfigAPIConfig;
Topup.BaseConfig = BaseConfig;

export declare namespace Topup {
  export {
    type TopupCreateResponse as TopupCreateResponse,
    type TopupEligibilityResponse as TopupEligibilityResponse,
    type TopupGetEligibilityResponse as TopupGetEligibilityResponse,
    type TopupLimitsResponse as TopupLimitsResponse,
    type TopupStatusResponse as TopupStatusResponse,
    type TopupCreateParams as TopupCreateParams,
    type TopupEligibilityParams as TopupEligibilityParams,
    type TopupGetEligibilityParams as TopupGetEligibilityParams,
    type TopupLimitsParams as TopupLimitsParams,
    type TopupStatusParams as TopupStatusParams,
  };

  export {
    ConfigAPIConfig as Config,
    BaseConfig as BaseConfig,
    type ConfigCreateResponse as ConfigCreateResponse,
    type ConfigDeleteResponse as ConfigDeleteResponse,
    type ConfigGetResponse as ConfigGetResponse,
    type ConfigCreateParams as ConfigCreateParams,
    type ConfigDeleteParams as ConfigDeleteParams,
    type ConfigGetParams as ConfigGetParams,
  };
}
