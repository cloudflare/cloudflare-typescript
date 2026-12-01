// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as AdvertisementStatusAPI from './advertisement-status';
import {
  AdvertisementStatus,
  AdvertisementStatusEditParams,
  AdvertisementStatusEditResponse,
  AdvertisementStatusGetParams,
  AdvertisementStatusGetResponse,
  BaseAdvertisementStatus,
} from './advertisement-status';
import * as BGPPrefixesAPI from './bgp-prefixes';
import {
  BGPPrefix,
  BGPPrefixCreateParams,
  BGPPrefixDeleteParams,
  BGPPrefixDeleteResponse,
  BGPPrefixEditParams,
  BGPPrefixGetParams,
  BGPPrefixListParams,
  BGPPrefixes,
  BGPPrefixesSinglePage,
  BaseBGPPrefixes,
} from './bgp-prefixes';
import * as DelegationsAPI from './delegations';
import {
  BaseDelegations,
  DelegationCreateParams,
  DelegationDeleteParams,
  DelegationDeleteResponse,
  DelegationListParams,
  Delegations,
  DelegationsSinglePage,
} from './delegations';
import * as ServiceBindingsAPI from './service-bindings';
import {
  BaseServiceBindings,
  ServiceBinding,
  ServiceBindingCreateParams,
  ServiceBindingDeleteParams,
  ServiceBindingDeleteResponse,
  ServiceBindingGetParams,
  ServiceBindingListParams,
  ServiceBindings,
  ServiceBindingsSinglePage,
} from './service-bindings';
import { APIPromise } from '../../../core/api-promise';
import { PagePromise, SinglePage } from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BasePrefixes extends APIResource {
  static override readonly _key: readonly ['addressing', 'prefixes'] = Object.freeze([
    'addressing',
    'prefixes',
  ] as const);

  /**
   * Add a new prefix under the account.
   *
   * @example
   * ```ts
   * const prefix = await client.addressing.prefixes.create({
   *   account_id: '258def64c72dae45f3e4c8516e2111f2',
   *   asn: 13335,
   *   cidr: '192.0.2.0/24',
   * });
   * ```
   */
  create(params: PrefixCreateParams, options?: RequestOptions): APIPromise<Prefix> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/addressing/prefixes`, {
        body,
        ...options,
      }) as APIPromise<{ result: Prefix }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * List all prefixes owned by the account.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const prefix of client.addressing.prefixes.list({
   *   account_id: '258def64c72dae45f3e4c8516e2111f2',
   * })) {
   *   // ...
   * }
   * ```
   */
  list(params: PrefixListParams, options?: RequestOptions): PagePromise<PrefixesSinglePage, Prefix> {
    const { account_id } = params;
    return this._client.getAPIList(
      path`/accounts/${account_id}/addressing/prefixes`,
      SinglePage<Prefix>,
      options,
    );
  }

  /**
   * Delete an unapproved prefix owned by the account.
   *
   * @example
   * ```ts
   * const prefix = await client.addressing.prefixes.delete(
   *   '2af39739cc4e3b5910c918468bb89828',
   *   { account_id: '258def64c72dae45f3e4c8516e2111f2' },
   * );
   * ```
   */
  delete(
    prefixID: string,
    params: PrefixDeleteParams,
    options?: RequestOptions,
  ): APIPromise<PrefixDeleteResponse> {
    const { account_id } = params;
    return this._client.delete(path`/accounts/${account_id}/addressing/prefixes/${prefixID}`, options);
  }

  /**
   * Modify the description for a prefix owned by the account.
   *
   * @example
   * ```ts
   * const prefix = await client.addressing.prefixes.edit(
   *   '2af39739cc4e3b5910c918468bb89828',
   *   {
   *     account_id: '258def64c72dae45f3e4c8516e2111f2',
   *     description: 'Internal test prefix',
   *   },
   * );
   * ```
   */
  edit(prefixID: string, params: PrefixEditParams, options?: RequestOptions): APIPromise<Prefix> {
    const { account_id, ...body } = params;
    return (
      this._client.patch(path`/accounts/${account_id}/addressing/prefixes/${prefixID}`, {
        body,
        ...options,
      }) as APIPromise<{ result: Prefix }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * List a particular prefix owned by the account.
   *
   * @example
   * ```ts
   * const prefix = await client.addressing.prefixes.get(
   *   '2af39739cc4e3b5910c918468bb89828',
   *   { account_id: '258def64c72dae45f3e4c8516e2111f2' },
   * );
   * ```
   */
  get(prefixID: string, params: PrefixGetParams, options?: RequestOptions): APIPromise<Prefix> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/addressing/prefixes/${prefixID}`, options) as APIPromise<{
        result: Prefix;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Triggers a new prefix validation. The checks run asynchronously and include IRR,
   * RPKI, prefix ownership, and, when applicable, ASN ownership and Autonomous
   * System Provider Authorization (ASPA). Use Prefix Details to monitor the results.
   * Approval does not advertise the prefix or activate traffic.
   *
   * @example
   * ```ts
   * const prefix = await client.addressing.prefixes.validate(
   *   '2af39739cc4e3b5910c918468bb89828',
   *   { account_id: '258def64c72dae45f3e4c8516e2111f2' },
   * );
   * ```
   */
  validate(prefixID: string, params: PrefixValidateParams, options?: RequestOptions): APIPromise<Prefix> {
    const { account_id } = params;
    return (
      this._client.post(
        path`/accounts/${account_id}/addressing/prefixes/${prefixID}/validate`,
        options,
      ) as APIPromise<{ result: Prefix }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Prefixes extends BasePrefixes {
  serviceBindings: ServiceBindingsAPI.ServiceBindings = new ServiceBindingsAPI.ServiceBindings(this._client);
  bgpPrefixes: BGPPrefixesAPI.BGPPrefixes = new BGPPrefixesAPI.BGPPrefixes(this._client);
  advertisementStatus: AdvertisementStatusAPI.AdvertisementStatus =
    new AdvertisementStatusAPI.AdvertisementStatus(this._client);
  delegations: DelegationsAPI.Delegations = new DelegationsAPI.Delegations(this._client);
}

export type PrefixesSinglePage = SinglePage<Prefix>;

export interface Prefix {
  /**
   * Identifier of an IP Prefix.
   */
  id?: string;

  /**
   * Identifier of a Cloudflare account.
   */
  account_id?: string;

  /**
   * @deprecated Prefer the
   * [BGP Prefixes API](https://developers.cloudflare.com/api/resources/addressing/subresources/prefixes/subresources/bgp_prefixes/)
   * instead, which allows for advertising multiple BGP routes within a single IP
   * Prefix.
   */
  advertised?: boolean | null;

  /**
   * @deprecated Prefer the
   * [BGP Prefixes API](https://developers.cloudflare.com/api/resources/addressing/subresources/prefixes/subresources/bgp_prefixes/)
   * instead, which allows for advertising multiple BGP routes within a single IP
   * Prefix.
   */
  advertised_modified_at?: string | null;

  /**
   * Approval state of the prefix (P = pending, V = approved). Approval does not
   * advertise the prefix or activate traffic.
   */
  approved?: string;

  /**
   * Autonomous System Number (ASN) the prefix will be advertised under. Use 13335
   * for Cloudflare's ASN, or your own ASN as an integer without the AS prefix. The
   * IRR route and RPKI ROA must authorize this ASN.
   */
  asn?: number;

  /**
   * State of ASN ownership validation for a customer-owned Autonomous System Number
   * (ASN). Returned when an ASN ownership validation result exists. Omitted when
   * validation does not apply, such as for Cloudflare-owned ASNs. Verification is
   * reused for prefixes with the same account and ASN. Refer to
   * [ASN ownership validation states](https://developers.cloudflare.com/byoip/troubleshooting/prefix-validation/#asn-ownership-validation)
   * for state meanings and resolutions.
   */
  asn_ownership_validation_state?: 'pending' | 'valid' | 'missing' | 'invalid';

  /**
   * State of Autonomous System Provider Authorization (ASPA) validation for a
   * customer-owned ASN. Returned when an ASPA validation result exists. Publishing
   * an ASPA is optional. A published ASPA must authorize AS13335 as a provider. An
   * invalid result blocks approval. If omitted, no ASPA validation result is
   * available. Omission does not indicate successful validation or confirm that no
   * ASPA exists. Refer to
   * [ASPA validation states](https://developers.cloudflare.com/byoip/troubleshooting/prefix-validation/#aspa-validation)
   * for state meanings and resolutions, and
   * [ASPA authorization](https://developers.cloudflare.com/byoip/concepts/route-filtering-rpki/#aspa-authorization)
   * for publication guidance.
   */
  aspa_validation_state?: 'pending' | 'valid' | 'invalid';

  /**
   * IP Prefix in Classless Inter-Domain Routing format.
   */
  cidr?: string;

  created_at?: string;

  /**
   * Whether Cloudflare is allowed to generate the LOA document on behalf of the
   * prefix owner.
   */
  delegate_loa_creation?: boolean;

  /**
   * Description of the prefix.
   */
  description?: string;

  /**
   * State of one kind of validation for an IP prefix.
   */
  irr_validation_state?: string;

  /**
   * Identifier for the uploaded LOA document.
   */
  loa_document_id?: string | null;

  modified_at?: string;

  /**
   * @deprecated Prefer the
   * [BGP Prefixes API](https://developers.cloudflare.com/api/resources/addressing/subresources/prefixes/subresources/bgp_prefixes/)
   * instead, which allows for advertising multiple BGP routes within a single IP
   * Prefix.
   */
  on_demand_enabled?: boolean;

  /**
   * @deprecated Prefer the
   * [BGP Prefixes API](https://developers.cloudflare.com/api/resources/addressing/subresources/prefixes/subresources/bgp_prefixes/)
   * instead, which allows for advertising multiple BGP routes within a single IP
   * Prefix.
   */
  on_demand_locked?: boolean;

  /**
   * State of one kind of validation for an IP prefix.
   */
  ownership_validation_state?: string;

  /**
   * Token used to verify ownership of the prefix and, when applicable, its ASN. Use
   * the same token for both checks. Refer to the
   * [BYOIP onboarding guide](https://developers.cloudflare.com/byoip/get-started/)
   * for verification instructions.
   */
  ownership_validation_token?: string;

  /**
   * State of one kind of validation for an IP prefix.
   */
  rpki_validation_state?: string;
}

export interface PrefixDeleteResponse {
  errors: Array<PrefixDeleteResponse.Error>;

  messages: Array<PrefixDeleteResponse.Message>;

  /**
   * Whether the API call was successful.
   */
  success: true;
}

export namespace PrefixDeleteResponse {
  export interface Error {
    code: number;

    message: string;

    documentation_url?: string;

    source?: Error.Source;
  }

  export namespace Error {
    export interface Source {
      pointer?: string;
    }
  }

  export interface Message {
    code: number;

    message: string;

    documentation_url?: string;

    source?: Message.Source;
  }

  export namespace Message {
    export interface Source {
      pointer?: string;
    }
  }
}

export interface PrefixCreateParams {
  /**
   * Path param: Identifier of a Cloudflare account.
   */
  account_id: string;

  /**
   * Body param: Autonomous System Number (ASN) the prefix will be advertised under.
   * Use 13335 for Cloudflare's ASN, or your own ASN as an integer without the AS
   * prefix. The IRR route and RPKI ROA must authorize this ASN.
   */
  asn: number;

  /**
   * Body param: IP Prefix in Classless Inter-Domain Routing format.
   */
  cidr: string;

  /**
   * Body param: Whether Cloudflare is allowed to generate the LOA document on behalf
   * of the prefix owner.
   */
  delegate_loa_creation?: boolean;

  /**
   * Body param: Description of the prefix.
   */
  description?: string;

  /**
   * Body param: Identifier for the uploaded LOA document.
   */
  loa_document_id?: string | null;
}

export interface PrefixListParams {
  /**
   * Identifier of a Cloudflare account.
   */
  account_id: string;
}

export interface PrefixDeleteParams {
  /**
   * Identifier of a Cloudflare account.
   */
  account_id: string;
}

export interface PrefixEditParams {
  /**
   * Path param: Identifier of a Cloudflare account.
   */
  account_id: string;

  /**
   * Body param: Description of the prefix.
   */
  description: string;
}

export interface PrefixGetParams {
  /**
   * Identifier of a Cloudflare account.
   */
  account_id: string;
}

export interface PrefixValidateParams {
  /**
   * Identifier of a Cloudflare account.
   */
  account_id: string;
}

Prefixes.ServiceBindings = ServiceBindings;
Prefixes.BaseServiceBindings = BaseServiceBindings;
Prefixes.BGPPrefixes = BGPPrefixes;
Prefixes.BaseBGPPrefixes = BaseBGPPrefixes;
Prefixes.AdvertisementStatus = AdvertisementStatus;
Prefixes.BaseAdvertisementStatus = BaseAdvertisementStatus;
Prefixes.BaseDelegations = BaseDelegations;

export declare namespace Prefixes {
  export {
    type Prefix as Prefix,
    type PrefixDeleteResponse as PrefixDeleteResponse,
    type PrefixesSinglePage as PrefixesSinglePage,
    type PrefixCreateParams as PrefixCreateParams,
    type PrefixListParams as PrefixListParams,
    type PrefixDeleteParams as PrefixDeleteParams,
    type PrefixEditParams as PrefixEditParams,
    type PrefixGetParams as PrefixGetParams,
    type PrefixValidateParams as PrefixValidateParams,
  };

  export {
    ServiceBindings as ServiceBindings,
    BaseServiceBindings as BaseServiceBindings,
    type ServiceBinding as ServiceBinding,
    type ServiceBindingDeleteResponse as ServiceBindingDeleteResponse,
    type ServiceBindingsSinglePage as ServiceBindingsSinglePage,
    type ServiceBindingCreateParams as ServiceBindingCreateParams,
    type ServiceBindingListParams as ServiceBindingListParams,
    type ServiceBindingDeleteParams as ServiceBindingDeleteParams,
    type ServiceBindingGetParams as ServiceBindingGetParams,
  };

  export {
    BGPPrefixes as BGPPrefixes,
    BaseBGPPrefixes as BaseBGPPrefixes,
    type BGPPrefix as BGPPrefix,
    type BGPPrefixDeleteResponse as BGPPrefixDeleteResponse,
    type BGPPrefixesSinglePage as BGPPrefixesSinglePage,
    type BGPPrefixCreateParams as BGPPrefixCreateParams,
    type BGPPrefixListParams as BGPPrefixListParams,
    type BGPPrefixDeleteParams as BGPPrefixDeleteParams,
    type BGPPrefixEditParams as BGPPrefixEditParams,
    type BGPPrefixGetParams as BGPPrefixGetParams,
  };

  export {
    AdvertisementStatus as AdvertisementStatus,
    BaseAdvertisementStatus as BaseAdvertisementStatus,
    type AdvertisementStatusEditResponse as AdvertisementStatusEditResponse,
    type AdvertisementStatusGetResponse as AdvertisementStatusGetResponse,
    type AdvertisementStatusEditParams as AdvertisementStatusEditParams,
    type AdvertisementStatusGetParams as AdvertisementStatusGetParams,
  };

  export {
    type Delegations as Delegations,
    BaseDelegations as BaseDelegations,
    type DelegationDeleteResponse as DelegationDeleteResponse,
    type DelegationsSinglePage as DelegationsSinglePage,
    type DelegationCreateParams as DelegationCreateParams,
    type DelegationListParams as DelegationListParams,
    type DelegationDeleteParams as DelegationDeleteParams,
  };
}
