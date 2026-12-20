// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import { APIPromise } from '../../../../core/api-promise';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

export class BaseConfig extends APIResource {
  static override readonly _key: readonly ['aiGateway', 'billing', 'topup', 'config'] = Object.freeze([
    'aiGateway',
    'billing',
    'topup',
    'config',
  ] as const);

  /**
   * Configure auto top-up with a balance threshold and top-up amount. Requests that
   * add a payment method first return authentication details. The configuration is
   * saved only after the authenticated setup is submitted. Dashboard sessions only:
   * API token, OAuth, and service credentials are rejected with 403.
   *
   * @example
   * ```ts
   * const config =
   *   await client.aiGateway.billing.topup.config.create({
   *     account_id: 'account_id',
   *     amount: 5000,
   *     threshold: 500,
   *   });
   * ```
   */
  create(params: ConfigCreateParams, options?: RequestOptions): APIPromise<ConfigCreateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/ai-gateway/billing/topup/config`, {
        body,
        ...options,
      }) as APIPromise<{ result: ConfigCreateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Remove the auto top-up configuration for the account. Dashboard sessions only:
   * API token, OAuth, and service credentials are rejected with 403.
   *
   * @example
   * ```ts
   * const config =
   *   await client.aiGateway.billing.topup.config.delete({
   *     account_id: 'account_id',
   *   });
   * ```
   */
  delete(params: ConfigDeleteParams, options?: RequestOptions): APIPromise<ConfigDeleteResponse> {
    const { account_id } = params;
    return (
      this._client.delete(
        path`/accounts/${account_id}/ai-gateway/billing/topup/config`,
        options,
      ) as APIPromise<{ result: ConfigDeleteResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Deprecated: use `auto_topup` from GET /topup/eligibility. Retrieve the current
   * auto top-up threshold, amount, and any error state.
   *
   * @deprecated
   */
  get(params: ConfigGetParams, options?: RequestOptions): APIPromise<ConfigGetResponse> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/ai-gateway/billing/topup/config`, options) as APIPromise<{
        result: ConfigGetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Config extends BaseConfig {}

export type ConfigCreateResponse =
  | ConfigCreateResponse.UnionMember0
  | ConfigCreateResponse.UnionMember1
  | ConfigCreateResponse.UnionMember2;

export namespace ConfigCreateResponse {
  export interface UnionMember0 {
    /**
     * Auto top-up amount in cents from the request.
     */
    amount: number;

    /**
     * Balance threshold in cents from the request.
     */
    threshold: number;
  }

  export interface UnionMember1 {
    /**
     * Auto top-up amount in cents from the request.
     */
    amount: number;

    /**
     * Auto top-up is saved.
     */
    status: 'configured';

    /**
     * Balance threshold in cents from the request.
     */
    threshold: number;
  }

  export interface UnionMember2 {
    /**
     * Auto top-up amount in cents from the request.
     */
    amount: number;

    /**
     * Client secret used to complete card authentication.
     */
    client_secret: string;

    /**
     * Card setup identifier to send back as `setup_intent_id` once authenticated.
     */
    setup_intent_id: string;

    /**
     * The card must be authenticated with `client_secret` before auto top-up is saved.
     * Then send the request again with `setup_intent_id`.
     */
    status: 'requires_action';

    /**
     * Balance threshold in cents from the request.
     */
    threshold: number;
  }
}

export type ConfigDeleteResponse = unknown;

export interface ConfigGetResponse {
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

export type ConfigCreateParams = ConfigCreateParams.Variant0 | ConfigCreateParams.Variant1;

export declare namespace ConfigCreateParams {
  export interface Variant0 {
    /**
     * Path param: Cloudflare account ID.
     */
    account_id: string;

    /**
     * Body param: Auto top-up amount in cents (min 1000).
     */
    amount: number;

    /**
     * Body param: Balance threshold in cents that triggers auto top-up (min 500).
     */
    threshold: number;
  }

  export interface Variant1 {
    /**
     * Path param: Cloudflare account ID.
     */
    account_id: string;

    /**
     * Body param: Auto top-up amount in cents (min 1000).
     */
    amount: number;

    /**
     * Body param: Version of the off-session auto-top-up consent accepted by the user.
     */
    consent_version: string;

    /**
     * Body param: Card to authenticate for future automatic top-ups.
     */
    payment_method_id: string;

    /**
     * Body param: Client-generated UUID that makes payment-method setup safe to retry.
     */
    setup_idempotency_key: string;

    /**
     * Body param: Balance threshold in cents that triggers auto top-up (min 500).
     */
    threshold: number;

    /**
     * Body param: Set to 2 to pin auto top-up to this card instead of the default.
     * Read when card setup starts; completion follows the setup.
     */
    contract_version?: 2;

    /**
     * Body param: Successfully confirmed payment-method setup identifier.
     */
    setup_intent_id?: string;
  }
}

export interface ConfigDeleteParams {
  /**
   * Cloudflare account ID.
   */
  account_id: string;
}

export interface ConfigGetParams {
  /**
   * Cloudflare account ID.
   */
  account_id: string;
}

export declare namespace Config {
  export {
    type ConfigCreateResponse as ConfigCreateResponse,
    type ConfigDeleteResponse as ConfigDeleteResponse,
    type ConfigGetResponse as ConfigGetResponse,
    type ConfigCreateParams as ConfigCreateParams,
    type ConfigDeleteParams as ConfigDeleteParams,
    type ConfigGetParams as ConfigGetParams,
  };
}
