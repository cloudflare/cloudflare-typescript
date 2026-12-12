// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseEmail extends APIResource {
  static override readonly _key: readonly ['alerting', 'policies', 'email'] = Object.freeze([
    'alerting',
    'policies',
    'email',
  ] as const);

  /**
   * Shows details for unsubscribing an email address from a notification policy.
   *
   * @example
   * ```ts
   * const response =
   *   await client.alerting.policies.email.details(
   *     '0da2b59ef118439d8097bdfb215203c9',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       token: 'token',
   *       email: 'dev@stainless.com',
   *     },
   *   );
   * ```
   */
  details(
    policyID: string,
    params: EmailDetailsParams,
    options?: RequestOptions,
  ): APIPromise<EmailDetailsResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/alerting/v3/policies/${policyID}/email/unsubscribe`, {
        query,
        ...options,
      }) as APIPromise<{ result: EmailDetailsResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Unsubscribes an email address from a notification policy.
   *
   * @example
   * ```ts
   * const response =
   *   await client.alerting.policies.email.unsubscribe(
   *     '0da2b59ef118439d8097bdfb215203c9',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       token: 'token',
   *       email: 'dev@stainless.com',
   *     },
   *   );
   * ```
   */
  unsubscribe(
    policyID: string,
    params: EmailUnsubscribeParams,
    options?: RequestOptions,
  ): APIPromise<EmailUnsubscribeResponse> {
    const { account_id, token, email } = params;
    return (
      this._client.post(path`/accounts/${account_id}/alerting/v3/policies/${policyID}/email/unsubscribe`, {
        query: { token, email },
        ...options,
      }) as APIPromise<{ result: EmailUnsubscribeResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Email extends BaseEmail {}

/**
 * Response body for the GET show-unsubscribe-details endpoint. All fields are
 * populated.
 */
export interface EmailDetailsResponse {
  /**
   * The unique identifier of a notification policy
   */
  id?: string;

  token?: string;

  /**
   * The account id
   */
  account_id?: string;

  email?: string;

  /**
   * Name of the policy.
   */
  name?: string;
}

/**
 * Response body for the POST unsubscribe endpoint. name and token are not
 * returned.
 */
export interface EmailUnsubscribeResponse {
  /**
   * The unique identifier of a notification policy
   */
  id?: string;

  /**
   * The account id
   */
  account_id?: string;

  email?: string;
}

export interface EmailDetailsParams {
  /**
   * Path param: The account id
   */
  account_id: string;

  /**
   * Query param
   */
  token: string;

  /**
   * Query param
   */
  email: string;
}

export interface EmailUnsubscribeParams {
  /**
   * Path param: The account id
   */
  account_id: string;

  /**
   * Query param
   */
  token: string;

  /**
   * Query param
   */
  email: string;
}

export declare namespace Email {
  export {
    type EmailDetailsResponse as EmailDetailsResponse,
    type EmailUnsubscribeResponse as EmailUnsubscribeResponse,
    type EmailDetailsParams as EmailDetailsParams,
    type EmailUnsubscribeParams as EmailUnsubscribeParams,
  };
}
