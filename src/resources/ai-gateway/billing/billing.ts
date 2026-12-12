// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as SpendingLimitAPI from './spending-limit';
import {
  BaseSpendingLimit,
  SpendingLimit,
  SpendingLimitCreateParams,
  SpendingLimitCreateResponse,
  SpendingLimitDeleteParams,
  SpendingLimitDeleteResponse,
  SpendingLimitGetParams,
  SpendingLimitGetResponse,
} from './spending-limit';
import * as TopupAPI from './topup/topup';
import {
  BaseTopup,
  Topup,
  TopupCreateParams,
  TopupCreateResponse,
  TopupEligibilityParams,
  TopupEligibilityResponse,
  TopupGetEligibilityParams,
  TopupGetEligibilityResponse,
  TopupLimitsParams,
  TopupLimitsResponse,
  TopupStatusParams,
  TopupStatusResponse,
} from './topup/topup';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseBilling extends APIResource {
  static override readonly _key: readonly ['aiGateway', 'billing'] = Object.freeze([
    'aiGateway',
    'billing',
  ] as const);

  /**
   * Retrieve the current credit balance, payment method info, and top-up
   * configuration.
   *
   * @example
   * ```ts
   * const response =
   *   await client.aiGateway.billing.creditBalance({
   *     account_id: 'account_id',
   *   });
   * ```
   */
  creditBalance(
    params: BillingCreditBalanceParams,
    options?: RequestOptions,
  ): APIPromise<BillingCreditBalanceResponse> {
    const { account_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/ai-gateway/billing/credit-balance`,
        options,
      ) as APIPromise<{ result: BillingCreditBalanceResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieve a list of past invoices with pagination, optionally filtered by type.
   *
   * @example
   * ```ts
   * const response =
   *   await client.aiGateway.billing.invoiceHistory({
   *     account_id: 'account_id',
   *   });
   * ```
   */
  invoiceHistory(
    params: BillingInvoiceHistoryParams,
    options?: RequestOptions,
  ): APIPromise<BillingInvoiceHistoryResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/ai-gateway/billing/invoice-history`, {
        query,
        ...options,
      }) as APIPromise<{ result: BillingInvoiceHistoryResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieve a preview of the upcoming invoice including line items and tax.
   *
   * @example
   * ```ts
   * const response =
   *   await client.aiGateway.billing.invoicePreview({
   *     account_id: 'account_id',
   *   });
   * ```
   */
  invoicePreview(
    params: BillingInvoicePreviewParams,
    options?: RequestOptions,
  ): APIPromise<BillingInvoicePreviewResponse> {
    const { account_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/ai-gateway/billing/invoice-preview`,
        options,
      ) as APIPromise<{ result: BillingInvoicePreviewResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieve AI Gateway usage cost, in US dollars, aggregated by hour or day for the
   * given time range.
   *
   * @example
   * ```ts
   * const response =
   *   await client.aiGateway.billing.usageHistory({
   *     account_id: 'account_id',
   *     value_grouping_window: 'day',
   *   });
   * ```
   */
  usageHistory(
    params: BillingUsageHistoryParams,
    options?: RequestOptions,
  ): APIPromise<BillingUsageHistoryResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/ai-gateway/billing/usage-history`, {
        query,
        ...options,
      }) as APIPromise<{ result: BillingUsageHistoryResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Billing extends BaseBilling {
  topup: TopupAPI.Topup = new TopupAPI.Topup(this._client);
  spendingLimit: SpendingLimitAPI.SpendingLimit = new SpendingLimitAPI.SpendingLimit(this._client);
}

export interface BillingCreditBalanceResponse {
  /**
   * Credit balance in US cents. Can be fractional, because usage is deducted in
   * fractions of a cent, and is negative when usage overdraws it.
   */
  balance: number;

  /**
   * Whether AI Gateway billing has a default payment method for the account.
   */
  has_default_payment_method: boolean;

  /**
   * The default payment method's card. Null when there is no default, it isn't a
   * card, or it couldn't be read.
   */
  payment_method: BillingCreditBalanceResponse.PaymentMethod | null;

  /**
   * Auto top-up configuration, as GET /topup/config returns it.
   */
  topup_config: BillingCreditBalanceResponse.TopupConfig;

  /**
   * Whether the account completed its first top-up. Auto top-up can be set up only
   * after it.
   */
  first_topup_success?: boolean;
}

export namespace BillingCreditBalanceResponse {
  /**
   * The default payment method's card. Null when there is no default, it isn't a
   * card, or it couldn't be read.
   */
  export interface PaymentMethod {
    /**
     * Card brand, such as `visa`.
     */
    brand?: string;

    /**
     * Last 4 digits of the card.
     */
    last4?: string;
  }

  /**
   * Auto top-up configuration, as GET /topup/config returns it.
   */
  export interface TopupConfig {
    /**
     * Amount in cents that each auto top-up adds. 0 when auto top-up is off.
     */
    amount: number | null;

    /**
     * Balance threshold in cents that triggers an auto top-up. 0 when auto top-up is
     * off.
     */
    threshold: number | null;

    /**
     * Why auto top-up was stopped. Present only once it stopped.
     */
    disabledReason?: string | null;

    /**
     * Message from the failure that stopped auto top-up. Present only once it stopped.
     */
    error?: string | null;

    /**
     * When auto top-up was stopped, as a Unix timestamp in milliseconds. Present only
     * once it stopped.
     */
    lastFailedAt?: number | null;
  }
}

export interface BillingInvoiceHistoryResponse {
  /**
   * Top-up invoices matching `type`, up to 100.
   */
  invoices: Array<BillingInvoiceHistoryResponse.Invoice>;

  /**
   * Pagination details. Results come in a single page.
   */
  pagination: BillingInvoiceHistoryResponse.Pagination;
}

export namespace BillingInvoiceHistoryResponse {
  export interface Invoice {
    /**
     * Amount due, in US cents.
     */
    amount_due: number;

    /**
     * Amount paid, in US cents.
     */
    amount_paid: number;

    /**
     * Amount still owed, in US cents.
     */
    amount_remaining: number;

    /**
     * Lowercase ISO 4217 currency code.
     */
    currency: string;

    /**
     * Invoice number, as printed on the invoice, rather than an identifier. Null until
     * the invoice is finalized.
     */
    id?: string | null;

    /**
     * Number of payment attempts.
     */
    attempt_count?: number;

    /**
     * Whether payment was attempted.
     */
    attempted?: boolean;

    /**
     * Whether the invoice is finalized and collected without an explicit action. False
     * for top-up invoices, which are charged when the top-up is made.
     */
    auto_advance?: boolean | null;

    /**
     * When the invoice was created, as a Unix timestamp in seconds.
     */
    created?: number;

    /**
     * What created the invoice. Always `AI_GATEWAY`.
     */
    created_by?: string;

    /**
     * Invoice description.
     */
    description?: string | null;

    /**
     * How the top-up was made: `auto` or `manual`.
     */
    invoice_origin?: string;

    /**
     * URL of the invoice PDF. Null until the invoice is finalized.
     */
    invoice_pdf?: string | null;

    /**
     * Invoice status: `draft`, `open`, `paid`, `uncollectible`, or `void`.
     */
    status?: string | null;
  }

  /**
   * Pagination details. Results come in a single page.
   */
  export interface Pagination {
    /**
     * Whether more invoices match than returned.
     */
    has_more: boolean;

    /**
     * Page number. Always 1.
     */
    page: number;

    /**
     * Page size.
     */
    per_page: number;

    /**
     * Number of matching invoices.
     */
    total_count: number;
  }
}

export interface BillingInvoicePreviewResponse {
  /**
   * Invoice number, as printed on the invoice, rather than an identifier. Empty
   * until the invoice is finalized.
   */
  id: string;

  /**
   * Amount due, in US cents.
   */
  amount_due: number;

  /**
   * Amount paid, in US cents.
   */
  amount_paid: number;

  /**
   * Amount still owed, in US cents.
   */
  amount_remaining: number;

  /**
   * Lowercase ISO 4217 currency code.
   */
  currency: string;

  /**
   * Invoice line items.
   */
  invoice_lines: Array<BillingInvoicePreviewResponse.InvoiceLine>;

  /**
   * End of the billing period, as a Unix timestamp in seconds.
   */
  period_end: number;

  /**
   * Start of the billing period, as a Unix timestamp in seconds.
   */
  period_start: number;

  /**
   * Invoice status.
   */
  status: 'draft' | 'open' | 'paid' | 'uncollectible' | 'void';
}

export namespace BillingInvoicePreviewResponse {
  export interface InvoiceLine {
    /**
     * Line item amount, in US cents.
     */
    amount: number;

    /**
     * Lowercase ISO 4217 currency code.
     */
    currency: string;

    /**
     * Line item description.
     */
    description: string | null;

    /**
     * Period the line item covers.
     */
    period: InvoiceLine.Period;

    /**
     * Line item pricing.
     */
    pricing: InvoiceLine.Pricing;

    /**
     * Quantity billed.
     */
    quantity: number;

    /**
     * Credits applied to the line item before tax.
     */
    pretax_credit_amounts?: Array<InvoiceLine.PretaxCreditAmount>;
  }

  export namespace InvoiceLine {
    /**
     * Period the line item covers.
     */
    export interface Period {
      /**
       * End of the period, as a Unix timestamp in seconds.
       */
      end: number;

      /**
       * Start of the period, as a Unix timestamp in seconds.
       */
      start: number;
    }

    /**
     * Line item pricing.
     */
    export interface Pricing {
      /**
       * Unit price in US cents, as a decimal string.
       */
      unit_amount_decimal: string | null;
    }

    export interface PretaxCreditAmount {
      /**
       * Credit applied, in US cents.
       */
      amount: number;

      /**
       * Credit type: `credit_balance_transaction` or `discount`.
       */
      type: string;

      /**
       * Credit balance transaction identifier, when `type` is
       * `credit_balance_transaction`.
       */
      credit_balance_transaction?: string | null;

      /**
       * Discount identifier, when `type` is `discount`.
       */
      discount?: string | null;
    }
  }
}

export interface BillingUsageHistoryResponse {
  /**
   * Usage cost per window of `value_grouping_window`.
   */
  history: Array<BillingUsageHistoryResponse.History>;
}

export namespace BillingUsageHistoryResponse {
  export interface History {
    /**
     * Usage summary identifier.
     */
    id: string;

    /**
     * AI Gateway usage cost in the window, in US dollars.
     */
    aggregated_value: number;

    /**
     * End of the window (exclusive), as a Unix timestamp in seconds.
     */
    end_time: number;

    /**
     * Start of the window, as a Unix timestamp in seconds.
     */
    start_time: number;
  }
}

export interface BillingCreditBalanceParams {
  /**
   * Cloudflare account ID.
   */
  account_id: string;
}

export interface BillingInvoiceHistoryParams {
  /**
   * Path param: Cloudflare account ID.
   */
  account_id: string;

  /**
   * Query param: Filter invoice type: auto, manual, or all.
   */
  type?: 'auto' | 'all' | 'manual';
}

export interface BillingInvoicePreviewParams {
  /**
   * Cloudflare account ID.
   */
  account_id: string;
}

export interface BillingUsageHistoryParams {
  /**
   * Path param: Cloudflare account ID.
   */
  account_id: string;

  /**
   * Query param: Grouping window for usage data.
   */
  value_grouping_window: 'day' | 'hour';

  /**
   * Query param: End time as Unix timestamp in milliseconds.
   */
  end_time?: number | null;

  /**
   * Query param: Start time as Unix timestamp in milliseconds.
   */
  start_time?: number | null;
}

Billing.Topup = Topup;
Billing.BaseTopup = BaseTopup;
Billing.SpendingLimit = SpendingLimit;
Billing.BaseSpendingLimit = BaseSpendingLimit;

export declare namespace Billing {
  export {
    type BillingCreditBalanceResponse as BillingCreditBalanceResponse,
    type BillingInvoiceHistoryResponse as BillingInvoiceHistoryResponse,
    type BillingInvoicePreviewResponse as BillingInvoicePreviewResponse,
    type BillingUsageHistoryResponse as BillingUsageHistoryResponse,
    type BillingCreditBalanceParams as BillingCreditBalanceParams,
    type BillingInvoiceHistoryParams as BillingInvoiceHistoryParams,
    type BillingInvoicePreviewParams as BillingInvoicePreviewParams,
    type BillingUsageHistoryParams as BillingUsageHistoryParams,
  };

  export {
    Topup as Topup,
    BaseTopup as BaseTopup,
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
    SpendingLimit as SpendingLimit,
    BaseSpendingLimit as BaseSpendingLimit,
    type SpendingLimitCreateResponse as SpendingLimitCreateResponse,
    type SpendingLimitDeleteResponse as SpendingLimitDeleteResponse,
    type SpendingLimitGetResponse as SpendingLimitGetResponse,
    type SpendingLimitCreateParams as SpendingLimitCreateParams,
    type SpendingLimitDeleteParams as SpendingLimitDeleteParams,
    type SpendingLimitGetParams as SpendingLimitGetParams,
  };
}
