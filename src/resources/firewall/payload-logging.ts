// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { CloudflareError } from '../../core/error';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BasePayloadLogging extends APIResource {
  static override readonly _key: readonly ['firewall', 'payloadLogging'] = Object.freeze([
    'firewall',
    'payloadLogging',
  ] as const);

  /**
   * Creates or replaces the public key that payload logging uses to encrypt matched
   * payloads for the account or zone. It applies to every zone in the account or
   * zone that has no zone key. Requires a plan that includes payload logging
   * (Enterprise); otherwise it returns 403.
   *
   * @example
   * ```ts
   * const payloadLoggingKey =
   *   await client.firewall.payloadLogging.update({
   *     public_key:
   *       'Ycig/Zr/pZmklmFUN99nr+taURlYItL91g+NcHGYpB8=',
   *     account_id: 'account_id',
   *   });
   * ```
   */
  update(params: PayloadLoggingUpdateParams, options?: RequestOptions): APIPromise<PayloadLoggingKey> {
    const { account_id, zone_id, ...body } = params;
    if (!account_id && !zone_id) {
      throw new CloudflareError('You must provide either account_id or zone_id.');
    }
    if (account_id && zone_id) {
      throw new CloudflareError('You cannot provide both account_id and zone_id.');
    }
    const { accountOrZone, accountOrZoneId } =
      account_id ?
        {
          accountOrZone: 'accounts',
          accountOrZoneId: account_id,
        }
      : {
          accountOrZone: 'zones',
          accountOrZoneId: zone_id,
        };
    return (
      this._client.put(path`/${accountOrZone}/${accountOrZoneId}/firewall/payload_logging/key`, {
        body,
        ...options,
      }) as APIPromise<{ result: PayloadLoggingKey }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Deletes the payload logging public key of the account or zone.
   *
   * @example
   * ```ts
   * const payloadLoggingKey =
   *   await client.firewall.payloadLogging.delete({
   *     account_id: 'account_id',
   *   });
   * ```
   */
  delete(
    params: PayloadLoggingDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PayloadLoggingKey> {
    const { account_id, zone_id } = params ?? {};
    if (!account_id && !zone_id) {
      throw new CloudflareError('You must provide either account_id or zone_id.');
    }
    if (account_id && zone_id) {
      throw new CloudflareError('You cannot provide both account_id and zone_id.');
    }
    const { accountOrZone, accountOrZoneId } =
      account_id ?
        {
          accountOrZone: 'accounts',
          accountOrZoneId: account_id,
        }
      : {
          accountOrZone: 'zones',
          accountOrZoneId: zone_id,
        };
    return (
      this._client.delete(
        path`/${accountOrZone}/${accountOrZoneId}/firewall/payload_logging/key`,
        options,
      ) as APIPromise<{ result: PayloadLoggingKey }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Fetches the public key that payload logging uses to encrypt matched payloads for
   * the account or zone.
   *
   * @example
   * ```ts
   * const payloadLoggingKey =
   *   await client.firewall.payloadLogging.get({
   *     account_id: 'account_id',
   *   });
   * ```
   */
  get(
    params: PayloadLoggingGetParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PayloadLoggingKey> {
    const { account_id, zone_id } = params ?? {};
    if (!account_id && !zone_id) {
      throw new CloudflareError('You must provide either account_id or zone_id.');
    }
    if (account_id && zone_id) {
      throw new CloudflareError('You cannot provide both account_id and zone_id.');
    }
    const { accountOrZone, accountOrZoneId } =
      account_id ?
        {
          accountOrZone: 'accounts',
          accountOrZoneId: account_id,
        }
      : {
          accountOrZone: 'zones',
          accountOrZoneId: zone_id,
        };
    return (
      this._client.get(
        path`/${accountOrZone}/${accountOrZoneId}/firewall/payload_logging/key`,
        options,
      ) as APIPromise<{ result: PayloadLoggingKey }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class PayloadLogging extends BasePayloadLogging {}

export interface PayloadLoggingKey {
  /**
   * Defines the X25519 public key, as standard base64 of exactly 32 bytes, that
   * encrypts matched payloads. Cloudflare stores only the public key; keep the
   * private key to decrypt logged payloads.
   */
  public_key: string;
}

export interface PayloadLoggingUpdateParams {
  /**
   * Body param: Defines the X25519 public key, as standard base64 of exactly 32
   * bytes, that encrypts matched payloads. Cloudflare stores only the public key;
   * keep the private key to decrypt logged payloads.
   */
  public_key: string;

  /**
   * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
   * Zone ID.
   */
  account_id?: string;

  /**
   * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
   * Account ID.
   */
  zone_id?: string;
}

export interface PayloadLoggingDeleteParams {
  /**
   * The Account ID to use for this endpoint. Mutually exclusive with the Zone ID.
   */
  account_id?: string;

  /**
   * The Zone ID to use for this endpoint. Mutually exclusive with the Account ID.
   */
  zone_id?: string;
}

export interface PayloadLoggingGetParams {
  /**
   * The Account ID to use for this endpoint. Mutually exclusive with the Zone ID.
   */
  account_id?: string;

  /**
   * The Zone ID to use for this endpoint. Mutually exclusive with the Account ID.
   */
  zone_id?: string;
}

export declare namespace PayloadLogging {
  export {
    type PayloadLoggingKey as PayloadLoggingKey,
    type PayloadLoggingUpdateParams as PayloadLoggingUpdateParams,
    type PayloadLoggingDeleteParams as PayloadLoggingDeleteParams,
    type PayloadLoggingGetParams as PayloadLoggingGetParams,
  };
}
