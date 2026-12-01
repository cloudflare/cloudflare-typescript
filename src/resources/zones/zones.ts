// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ActivationCheckAPI from './activation-check';
import {
  ActivationCheck,
  ActivationCheckTriggerParams,
  ActivationCheckTriggerResponse,
  BaseActivationCheck,
} from './activation-check';
import * as CustomNameserversAPI from './custom-nameservers';
import {
  BaseCustomNameservers,
  CustomNameserverGetParams,
  CustomNameserverGetResponse,
  CustomNameserverUpdateParams,
  CustomNameserverUpdateResponse,
  CustomNameserverUpdateResponsesSinglePage,
  CustomNameservers,
} from './custom-nameservers';
import * as EntitlementsAPI from './entitlements';
import {
  BaseEntitlements,
  EntitlementListParams,
  EntitlementListResponse,
  EntitlementListResponsesSinglePage,
  Entitlements,
} from './entitlements';
import * as EnvironmentsAPI from './environments';
import {
  BaseEnvironments,
  EnvironmentCreateParams,
  EnvironmentCreateResponse,
  EnvironmentDeleteParams,
  EnvironmentDeleteResponse,
  EnvironmentEditParams,
  EnvironmentEditResponse,
  EnvironmentListParams,
  EnvironmentListResponse,
  EnvironmentRollbackParams,
  EnvironmentRollbackResponse,
  EnvironmentUpdateParams,
  EnvironmentUpdateResponse,
  Environments,
} from './environments';
import * as HoldsAPI from './holds';
import {
  BaseHolds,
  HoldCreateParams,
  HoldDeleteParams,
  HoldEditParams,
  HoldGetParams,
  Holds,
  ZoneHold,
} from './holds';
import * as NELAPI from './nel';
import { BaseNEL, NEL as NELResource, NELEditParams, NELGetParams, Setting } from './nel';
import * as OhttpGatewayAPI from './ohttp-gateway';
import {
  BaseOhttpGateway,
  OhttpGateway,
  OhttpGatewayCreateParams,
  OhttpGatewayCreateResponse,
  OhttpGatewayDeleteParams,
  OhttpGatewayDeleteResponse,
  OhttpGatewayGetParams,
  OhttpGatewayGetResponse,
} from './ohttp-gateway';
import * as PlansAPI from './plans';
import {
  AvailableRatePlan,
  AvailableRatePlansSinglePage,
  BasePlans,
  PlanGetParams,
  PlanListParams,
  Plans,
} from './plans';
import * as RatePlansAPI from './rate-plans';
import {
  BaseRatePlans,
  RatePlanGetParams,
  RatePlanGetResponse,
  RatePlanGetResponsesSinglePage,
  RatePlans,
} from './rate-plans';
import * as SettingsAPI from './settings';
import {
  AdvancedDDoS,
  AlwaysOnline,
  AlwaysUseHTTPS,
  AutomaticHTTPSRewrites,
  AutomaticPlatformOptimization,
  BaseSettings,
  Brotli,
  BrowserCacheTTL,
  BrowserCheck,
  CacheLevel,
  ChallengeTTL,
  Ciphers,
  DevelopmentMode,
  EarlyHints,
  EmailObfuscation,
  FontSettings,
  H2Prioritization,
  HTTP2,
  HTTP3,
  HotlinkProtection,
  IPGeolocation,
  IPV6,
  ImageResizing,
  MinTLSVersion,
  Mirage,
  NEL as SettingsAPINEL,
  OpportunisticEncryption,
  OpportunisticOnion,
  OrangeToOrange,
  OriginErrorPagePassThru,
  OriginMaxHTTPVersion,
  Polish,
  PrefetchPreload,
  ProxyReadTimeout,
  PseudoIPV4,
  ResponseBuffering,
  RocketLoader,
  SSL,
  SSLRecommender,
  SecurityHeaders,
  SecurityLevel,
  ServerSideExcludes,
  SettingEditParams,
  SettingEditResponse,
  SettingGetParams,
  SettingGetResponse,
  Settings,
  SortQueryStringForCache,
  TLS1_3,
  TLSClientAuth,
  TrueClientIPHeader,
  WAF,
  WebP,
  Websocket,
  ZeroRTT,
} from './settings';
import * as SubscriptionsAPI from './subscriptions';
import {
  BaseSubscriptions,
  SubscriptionCreateParams,
  SubscriptionCreateResponse,
  SubscriptionGetParams,
  SubscriptionGetResponse,
  SubscriptionUpdateParams,
  SubscriptionUpdateResponse,
  Subscriptions,
} from './subscriptions';
import * as TransformationsAllowedOriginsAPI from './transformations-allowed-origins';
import {
  BaseTransformationsAllowedOrigins,
  TransformationsAllowedOriginEditParams,
  TransformationsAllowedOriginGetParams,
  TransformationsAllowedOrigins,
} from './transformations-allowed-origins';
import * as TransformationsC2paAPI from './transformations-c2pa';
import {
  BaseTransformationsC2paResource,
  TransformationsC2pa,
  TransformationsC2paEditParams,
  TransformationsC2paGetParams,
  TransformationsC2paResource,
} from './transformations-c2pa';
import * as CTAPI from './ct/ct';
import { BaseCT, CT } from './ct/ct';
import * as ObservabilityAPI from './observability/observability';
import { BaseObservability, Observability } from './observability/observability';
import { APIPromise } from '../../core/api-promise';
import { PagePromise, V4PagePaginationArray, type V4PagePaginationArrayParams } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseZones extends APIResource {
  static override readonly _key: readonly ['zones'] = Object.freeze(['zones'] as const);

  /**
   * Creates a new zone (domain) in your Cloudflare account.
   *
   * The zone is created in a pending state and must be activated by updating your
   * domain's nameservers to point to Cloudflare, or by completing the verification
   * process for partial (CNAME) setups.
   *
   * @example
   * ```ts
   * const zone = await client.zones.create({
   *   account: {},
   *   name: 'example.com',
   * });
   * ```
   */
  create(body: ZoneCreateParams, options?: RequestOptions): APIPromise<Zone> {
    return (this._client.post('/zones', { body, ...options }) as APIPromise<{ result: Zone }>)._thenUnwrap(
      (obj) => obj.result,
    );
  }

  /**
   * Lists, searches, sorts, and filters your zones. Listing zones across more than
   * 500 accounts is currently not allowed.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const zone of client.zones.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: ZoneListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ZonesV4PagePaginationArray, Zone> {
    return this._client.getAPIList('/zones', V4PagePaginationArray<Zone>, { query, ...options });
  }

  /**
   * Deletes an existing zone.
   *
   * @example
   * ```ts
   * const zone = await client.zones.delete({
   *   zone_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  delete(params: ZoneDeleteParams, options?: RequestOptions): APIPromise<ZoneDeleteResponse | null> {
    const { zone_id } = params;
    return (
      this._client.delete(path`/zones/${zone_id}`, options) as APIPromise<{
        result: ZoneDeleteResponse | null;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Edits a zone. Only one zone property can be changed at a time.
   *
   * @example
   * ```ts
   * const zone = await client.zones.edit({
   *   zone_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  edit(params: ZoneEditParams, options?: RequestOptions): APIPromise<Zone> {
    const { zone_id, ...body } = params;
    return (
      this._client.patch(path`/zones/${zone_id}`, { body, ...options }) as APIPromise<{ result: Zone }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves detailed information about a specific zone identified by its zone ID.
   *
   * Returns zone configuration, status, nameservers, and associated metadata.
   *
   * @example
   * ```ts
   * const zone = await client.zones.get({
   *   zone_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  get(params: ZoneGetParams, options?: RequestOptions): APIPromise<Zone> {
    const { zone_id } = params;
    return (this._client.get(path`/zones/${zone_id}`, options) as APIPromise<{ result: Zone }>)._thenUnwrap(
      (obj) => obj.result,
    );
  }
}
export class Zones extends BaseZones {
  activationCheck: ActivationCheckAPI.ActivationCheck = new ActivationCheckAPI.ActivationCheck(this._client);
  observability: ObservabilityAPI.Observability = new ObservabilityAPI.Observability(this._client);
  settings: SettingsAPI.Settings = new SettingsAPI.Settings(this._client);
  transformationsAllowedOrigins: TransformationsAllowedOriginsAPI.TransformationsAllowedOrigins =
    new TransformationsAllowedOriginsAPI.TransformationsAllowedOrigins(this._client);
  transformationsC2pa: TransformationsC2paAPI.TransformationsC2paResource =
    new TransformationsC2paAPI.TransformationsC2paResource(this._client);
  nel: NELAPI.NEL = new NELAPI.NEL(this._client);
  environments: EnvironmentsAPI.Environments = new EnvironmentsAPI.Environments(this._client);
  customNameservers: CustomNameserversAPI.CustomNameservers = new CustomNameserversAPI.CustomNameservers(
    this._client,
  );
  holds: HoldsAPI.Holds = new HoldsAPI.Holds(this._client);
  subscriptions: SubscriptionsAPI.Subscriptions = new SubscriptionsAPI.Subscriptions(this._client);
  plans: PlansAPI.Plans = new PlansAPI.Plans(this._client);
  ratePlans: RatePlansAPI.RatePlans = new RatePlansAPI.RatePlans(this._client);
  ohttpGateway: OhttpGatewayAPI.OhttpGateway = new OhttpGatewayAPI.OhttpGateway(this._client);
  entitlements: EntitlementsAPI.Entitlements = new EntitlementsAPI.Entitlements(this._client);
  ct: CTAPI.CT = new CTAPI.CT(this._client);
}

export type ZonesV4PagePaginationArray = V4PagePaginationArray<Zone>;

/**
 * A full zone implies that DNS is hosted with Cloudflare. A partial zone is
 * typically a partner-hosted zone or a CNAME setup.
 */
export type Type = 'full' | 'partial' | 'secondary' | 'internal';

/**
 * A full zone implies that DNS is hosted with Cloudflare. A partial zone is
 * typically a partner-hosted zone or a CNAME setup.
 */
export type TypeParam = 'full' | 'partial' | 'secondary' | 'internal';

export interface Zone {
  /**
   * Identifier
   */
  id: string;

  /**
   * The account the zone belongs to.
   */
  account: Zone.Account;

  /**
   * The last time proof of ownership was detected and the zone was made active.
   */
  activated_on: string | null;

  /**
   * When the zone was created.
   */
  created_on: string;

  /**
   * The interval (in seconds) from when development mode expires (positive integer)
   * or last expired (negative integer) for the domain. If development mode has never
   * been enabled, this value is 0.
   */
  development_mode: number;

  /**
   * Metadata about the zone.
   */
  meta: Zone.Meta;

  /**
   * When the zone was last modified.
   */
  modified_on: string;

  /**
   * The domain name. Per
   * [RFC 1035](https://datatracker.ietf.org/doc/html/rfc1035#section-2.3.4) the
   * overall zone name can be up to 253 characters, with each segment ("label") not
   * exceeding 63 characters.
   */
  name: string;

  /**
   * The name servers Cloudflare assigns to a zone.
   */
  name_servers: Array<string>;

  /**
   * DNS host at the time of switching to Cloudflare.
   */
  original_dnshost: string | null;

  /**
   * Original name servers before moving to Cloudflare.
   */
  original_name_servers: Array<string> | null;

  /**
   * Registrar for the domain at the time of switching to Cloudflare.
   */
  original_registrar: string | null;

  /**
   * The owner of the zone.
   */
  owner: Zone.Owner;

  /**
   * @deprecated Please use the `/zones/{zone_id}/subscription` API to update a
   * zone's plan. Changing this value will create/cancel associated subscriptions. To
   * view available plans for this zone, see
   * [Zone Plans](https://developers.cloudflare.com/api/resources/zones/subresources/plans/).
   */
  plan: Zone.Plan;

  /**
   * Allows the customer to use a custom apex. _Tenants Only Configuration_.
   */
  cname_suffix?: string;

  /**
   * Indicates whether the zone is only using Cloudflare DNS services. A true value
   * means the zone will not receive security or performance benefits.
   */
  paused?: boolean;

  /**
   * @deprecated This has been replaced by Account memberships.
   */
  permissions?: Array<string>;

  /**
   * The zone status on Cloudflare.
   */
  status?: 'initializing' | 'pending' | 'active' | 'moved';

  /**
   * The root organizational unit that this zone belongs to (such as a tenant or
   * organization).
   */
  tenant?: Zone.Tenant;

  /**
   * The immediate parent organizational unit that this zone belongs to (such as
   * under a tenant or sub-organization).
   */
  tenant_unit?: Zone.TenantUnit;

  /**
   * A full zone implies that DNS is hosted with Cloudflare. A partial zone is
   * typically a partner-hosted zone or a CNAME setup.
   */
  type?: Type;

  /**
   * An array of domains used for custom name servers. This is only available for
   * Business and Enterprise plans.
   */
  vanity_name_servers?: Array<string>;

  /**
   * Verification key for partial zone setup.
   */
  verification_key?: string;
}

export namespace Zone {
  /**
   * The account the zone belongs to.
   */
  export interface Account {
    /**
     * Identifier
     */
    id?: string;

    /**
     * The name of the account.
     */
    name?: string;
  }

  /**
   * Metadata about the zone.
   */
  export interface Meta {
    /**
     * The zone is only configured for CDN.
     */
    cdn_only?: boolean;

    /**
     * Number of Custom Certificates the zone can have.
     */
    custom_certificate_quota?: number;

    /**
     * The zone is only configured for DNS.
     */
    dns_only?: boolean;

    /**
     * The zone is setup with Foundation DNS.
     */
    foundation_dns?: boolean;

    /**
     * Number of Page Rules a zone can have.
     */
    page_rule_quota?: number;

    /**
     * The zone has been flagged for phishing.
     */
    phishing_detected?: boolean;

    step?: number;
  }

  /**
   * The owner of the zone.
   */
  export interface Owner {
    /**
     * Identifier
     */
    id?: string;

    /**
     * Name of the owner.
     */
    name?: string;

    /**
     * The type of owner.
     */
    type?: string;
  }

  /**
   * @deprecated Please use the `/zones/{zone_id}/subscription` API to update a
   * zone's plan. Changing this value will create/cancel associated subscriptions. To
   * view available plans for this zone, see
   * [Zone Plans](https://developers.cloudflare.com/api/resources/zones/subresources/plans/).
   */
  export interface Plan {
    /**
     * Identifier
     */
    id?: string;

    /**
     * States if the subscription can be activated.
     */
    can_subscribe?: boolean;

    /**
     * The denomination of the customer.
     */
    currency?: string;

    /**
     * If this Zone is managed by another company.
     */
    externally_managed?: boolean;

    /**
     * How often the customer is billed.
     */
    frequency?: string;

    /**
     * States if the subscription active.
     */
    is_subscribed?: boolean;

    /**
     * If the legacy discount applies to this Zone.
     */
    legacy_discount?: boolean;

    /**
     * The legacy name of the plan.
     */
    legacy_id?: string;

    /**
     * Name of the owner.
     */
    name?: string;

    /**
     * How much the customer is paying.
     */
    price?: number;
  }

  /**
   * The root organizational unit that this zone belongs to (such as a tenant or
   * organization).
   */
  export interface Tenant {
    /**
     * Identifier
     */
    id?: string;

    /**
     * The name of the Tenant account.
     */
    name?: string;
  }

  /**
   * The immediate parent organizational unit that this zone belongs to (such as
   * under a tenant or sub-organization).
   */
  export interface TenantUnit {
    /**
     * Identifier
     */
    id?: string;
  }
}

export interface ZoneDeleteResponse {
  /**
   * Identifier
   */
  id: string;
}

export interface ZoneCreateParams {
  account: ZoneCreateParams.Account;

  /**
   * The domain name. Per
   * [RFC 1035](https://datatracker.ietf.org/doc/html/rfc1035#section-2.3.4) the
   * overall zone name can be up to 253 characters, with each segment ("label") not
   * exceeding 63 characters.
   */
  name: string;

  /**
   * A full zone implies that DNS is hosted with Cloudflare. A partial zone is
   * typically a partner-hosted zone or a CNAME setup.
   */
  type?: TypeParam;
}

export namespace ZoneCreateParams {
  export interface Account {
    /**
     * Identifier
     */
    id?: string;
  }
}

export interface ZoneListParams extends V4PagePaginationArrayParams {
  account?: ZoneListParams.Account;

  /**
   * Direction to order zones.
   */
  direction?: 'asc' | 'desc';

  /**
   * Whether to match all search requirements or at least one (any).
   */
  match?: 'any' | 'all';

  /**
   * A domain name. Optional filter operators can be provided to extend refine the
   * search:
   *
   * - `equal` (default)
   * - `not_equal`
   * - `starts_with`
   * - `ends_with`
   * - `contains`
   * - `starts_with_case_sensitive`
   * - `ends_with_case_sensitive`
   * - `contains_case_sensitive`
   */
  name?: string;

  /**
   * Field to order zones by.
   */
  order?: 'name' | 'status' | 'account.id' | 'account.name' | 'plan.id';

  /**
   * Specify a zone status to filter by.
   */
  status?: 'initializing' | 'pending' | 'active' | 'moved';

  /**
   * Zone types to filter by. Multiple types can be specified as a comma-separated
   * list (e.g., ?type=full,partial,secondary). When this parameter is not provided,
   * zones with type "internal" are excluded from the results.
   */
  type?: Array<'full' | 'partial' | 'secondary' | 'internal'>;
}

export namespace ZoneListParams {
  export interface Account {
    /**
     * Filter by an account ID.
     */
    id?: string;

    /**
     * An account Name. Optional filter operators can be provided to extend refine the
     * search:
     *
     * - `equal` (default)
     * - `not_equal`
     * - `starts_with`
     * - `ends_with`
     * - `contains`
     * - `starts_with_case_sensitive`
     * - `ends_with_case_sensitive`
     * - `contains_case_sensitive`
     */
    name?: string;
  }
}

export interface ZoneDeleteParams {
  /**
   * Identifier
   */
  zone_id: string;
}

export interface ZoneEditParams {
  /**
   * Path param: Identifier
   */
  zone_id: string;

  /**
   * Body param: Indicates whether the zone is only using Cloudflare DNS services. A
   * true value means the zone will not receive security or performance benefits.
   */
  paused?: boolean;

  /**
   * Body param: A full zone implies that DNS is hosted with Cloudflare. A partial
   * zone is typically a partner-hosted zone or a CNAME setup. This parameter is only
   * available to Enterprise customers or if it has been explicitly enabled on a
   * zone.
   */
  type?: 'full' | 'partial' | 'secondary' | 'internal';

  /**
   * Body param: An array of domains used for custom name servers. This is only
   * available for Business and Enterprise plans.
   */
  vanity_name_servers?: Array<string>;
}

export interface ZoneGetParams {
  /**
   * Identifier
   */
  zone_id: string;
}

Zones.ActivationCheck = ActivationCheck;
Zones.BaseActivationCheck = BaseActivationCheck;
Zones.Observability = Observability;
Zones.BaseObservability = BaseObservability;
Zones.Settings = Settings;
Zones.BaseSettings = BaseSettings;
Zones.BaseTransformationsAllowedOrigins = BaseTransformationsAllowedOrigins;
Zones.TransformationsC2paResource = TransformationsC2paResource;
Zones.BaseTransformationsC2paResource = BaseTransformationsC2paResource;
Zones.NELResource = NELResource;
Zones.BaseNEL = BaseNEL;
Zones.Environments = Environments;
Zones.BaseEnvironments = BaseEnvironments;
Zones.CustomNameservers = CustomNameservers;
Zones.BaseCustomNameservers = BaseCustomNameservers;
Zones.Holds = Holds;
Zones.BaseHolds = BaseHolds;
Zones.Subscriptions = Subscriptions;
Zones.BaseSubscriptions = BaseSubscriptions;
Zones.Plans = Plans;
Zones.BasePlans = BasePlans;
Zones.RatePlans = RatePlans;
Zones.BaseRatePlans = BaseRatePlans;
Zones.OhttpGateway = OhttpGateway;
Zones.BaseOhttpGateway = BaseOhttpGateway;
Zones.Entitlements = Entitlements;
Zones.BaseEntitlements = BaseEntitlements;
Zones.CT = CT;
Zones.BaseCT = BaseCT;

export declare namespace Zones {
  export {
    type Type as Type,
    type Zone as Zone,
    type ZoneDeleteResponse as ZoneDeleteResponse,
    type ZonesV4PagePaginationArray as ZonesV4PagePaginationArray,
    type ZoneCreateParams as ZoneCreateParams,
    type ZoneListParams as ZoneListParams,
    type ZoneDeleteParams as ZoneDeleteParams,
    type ZoneEditParams as ZoneEditParams,
    type ZoneGetParams as ZoneGetParams,
  };

  export {
    ActivationCheck as ActivationCheck,
    BaseActivationCheck as BaseActivationCheck,
    type ActivationCheckTriggerResponse as ActivationCheckTriggerResponse,
    type ActivationCheckTriggerParams as ActivationCheckTriggerParams,
  };

  export { Observability as Observability, BaseObservability as BaseObservability };

  export {
    Settings as Settings,
    BaseSettings as BaseSettings,
    type AdvancedDDoS as AdvancedDDoS,
    type AlwaysOnline as AlwaysOnline,
    type AlwaysUseHTTPS as AlwaysUseHTTPS,
    type AutomaticHTTPSRewrites as AutomaticHTTPSRewrites,
    type AutomaticPlatformOptimization as AutomaticPlatformOptimization,
    type Brotli as Brotli,
    type BrowserCacheTTL as BrowserCacheTTL,
    type BrowserCheck as BrowserCheck,
    type CacheLevel as CacheLevel,
    type ChallengeTTL as ChallengeTTL,
    type Ciphers as Ciphers,
    type DevelopmentMode as DevelopmentMode,
    type EarlyHints as EarlyHints,
    type EmailObfuscation as EmailObfuscation,
    type FontSettings as FontSettings,
    type H2Prioritization as H2Prioritization,
    type HotlinkProtection as HotlinkProtection,
    type HTTP2 as HTTP2,
    type HTTP3 as HTTP3,
    type ImageResizing as ImageResizing,
    type IPGeolocation as IPGeolocation,
    type IPV6 as IPV6,
    type MinTLSVersion as MinTLSVersion,
    type Mirage as Mirage,
    type SettingsAPINEL as NEL,
    type OpportunisticEncryption as OpportunisticEncryption,
    type OpportunisticOnion as OpportunisticOnion,
    type OrangeToOrange as OrangeToOrange,
    type OriginErrorPagePassThru as OriginErrorPagePassThru,
    type OriginMaxHTTPVersion as OriginMaxHTTPVersion,
    type Polish as Polish,
    type PrefetchPreload as PrefetchPreload,
    type ProxyReadTimeout as ProxyReadTimeout,
    type PseudoIPV4 as PseudoIPV4,
    type ResponseBuffering as ResponseBuffering,
    type RocketLoader as RocketLoader,
    type SecurityHeaders as SecurityHeaders,
    type SecurityLevel as SecurityLevel,
    type ServerSideExcludes as ServerSideExcludes,
    type SortQueryStringForCache as SortQueryStringForCache,
    type SSL as SSL,
    type SSLRecommender as SSLRecommender,
    type TLS1_3 as TLS1_3,
    type TLSClientAuth as TLSClientAuth,
    type TrueClientIPHeader as TrueClientIPHeader,
    type WAF as WAF,
    type WebP as WebP,
    type Websocket as Websocket,
    type ZeroRTT as ZeroRTT,
    type SettingEditResponse as SettingEditResponse,
    type SettingGetResponse as SettingGetResponse,
    type SettingEditParams as SettingEditParams,
    type SettingGetParams as SettingGetParams,
  };

  export {
    type TransformationsAllowedOrigins as TransformationsAllowedOrigins,
    BaseTransformationsAllowedOrigins as BaseTransformationsAllowedOrigins,
    type TransformationsAllowedOriginEditParams as TransformationsAllowedOriginEditParams,
    type TransformationsAllowedOriginGetParams as TransformationsAllowedOriginGetParams,
  };

  export {
    TransformationsC2paResource as TransformationsC2paResource,
    BaseTransformationsC2paResource as BaseTransformationsC2paResource,
    type TransformationsC2pa as TransformationsC2pa,
    type TransformationsC2paEditParams as TransformationsC2paEditParams,
    type TransformationsC2paGetParams as TransformationsC2paGetParams,
  };

  export {
    NELResource as NELResource,
    BaseNEL as BaseNEL,
    type Setting as Setting,
    type NELEditParams as NELEditParams,
    type NELGetParams as NELGetParams,
  };

  export {
    Environments as Environments,
    BaseEnvironments as BaseEnvironments,
    type EnvironmentCreateResponse as EnvironmentCreateResponse,
    type EnvironmentUpdateResponse as EnvironmentUpdateResponse,
    type EnvironmentListResponse as EnvironmentListResponse,
    type EnvironmentDeleteResponse as EnvironmentDeleteResponse,
    type EnvironmentEditResponse as EnvironmentEditResponse,
    type EnvironmentRollbackResponse as EnvironmentRollbackResponse,
    type EnvironmentCreateParams as EnvironmentCreateParams,
    type EnvironmentUpdateParams as EnvironmentUpdateParams,
    type EnvironmentListParams as EnvironmentListParams,
    type EnvironmentDeleteParams as EnvironmentDeleteParams,
    type EnvironmentEditParams as EnvironmentEditParams,
    type EnvironmentRollbackParams as EnvironmentRollbackParams,
  };

  export {
    CustomNameservers as CustomNameservers,
    BaseCustomNameservers as BaseCustomNameservers,
    type CustomNameserverUpdateResponse as CustomNameserverUpdateResponse,
    type CustomNameserverGetResponse as CustomNameserverGetResponse,
    type CustomNameserverUpdateResponsesSinglePage as CustomNameserverUpdateResponsesSinglePage,
    type CustomNameserverUpdateParams as CustomNameserverUpdateParams,
    type CustomNameserverGetParams as CustomNameserverGetParams,
  };

  export {
    Holds as Holds,
    BaseHolds as BaseHolds,
    type ZoneHold as ZoneHold,
    type HoldCreateParams as HoldCreateParams,
    type HoldDeleteParams as HoldDeleteParams,
    type HoldEditParams as HoldEditParams,
    type HoldGetParams as HoldGetParams,
  };

  export {
    Subscriptions as Subscriptions,
    BaseSubscriptions as BaseSubscriptions,
    type SubscriptionCreateResponse as SubscriptionCreateResponse,
    type SubscriptionUpdateResponse as SubscriptionUpdateResponse,
    type SubscriptionGetResponse as SubscriptionGetResponse,
    type SubscriptionCreateParams as SubscriptionCreateParams,
    type SubscriptionUpdateParams as SubscriptionUpdateParams,
    type SubscriptionGetParams as SubscriptionGetParams,
  };

  export {
    Plans as Plans,
    BasePlans as BasePlans,
    type AvailableRatePlan as AvailableRatePlan,
    type AvailableRatePlansSinglePage as AvailableRatePlansSinglePage,
    type PlanListParams as PlanListParams,
    type PlanGetParams as PlanGetParams,
  };

  export {
    RatePlans as RatePlans,
    BaseRatePlans as BaseRatePlans,
    type RatePlanGetResponse as RatePlanGetResponse,
    type RatePlanGetResponsesSinglePage as RatePlanGetResponsesSinglePage,
    type RatePlanGetParams as RatePlanGetParams,
  };

  export {
    OhttpGateway as OhttpGateway,
    BaseOhttpGateway as BaseOhttpGateway,
    type OhttpGatewayCreateResponse as OhttpGatewayCreateResponse,
    type OhttpGatewayDeleteResponse as OhttpGatewayDeleteResponse,
    type OhttpGatewayGetResponse as OhttpGatewayGetResponse,
    type OhttpGatewayCreateParams as OhttpGatewayCreateParams,
    type OhttpGatewayDeleteParams as OhttpGatewayDeleteParams,
    type OhttpGatewayGetParams as OhttpGatewayGetParams,
  };

  export {
    Entitlements as Entitlements,
    BaseEntitlements as BaseEntitlements,
    type EntitlementListResponse as EntitlementListResponse,
    type EntitlementListResponsesSinglePage as EntitlementListResponsesSinglePage,
    type EntitlementListParams as EntitlementListParams,
  };

  export { CT as CT, BaseCT as BaseCT };
}
