// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseASNs extends APIResource {
  static override readonly _key: readonly ['radar', 'entities', 'asns'] = Object.freeze([
    'radar',
    'entities',
    'asns',
  ] as const);

  /**
   * Retrieves a list of autonomous systems.
   *
   * @example
   * ```ts
   * const asns = await client.radar.entities.asns.list();
   * ```
   */
  list(query: ASNListParams | null | undefined = {}, options?: RequestOptions): APIPromise<ASNListResponse> {
    return (
      this._client.get('/radar/entities/asns', { query, ...options }) as APIPromise<{
        result: ASNListResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves Internet Routing Registry AS-SETs that an AS is a member of.
   *
   * @example
   * ```ts
   * const response = await client.radar.entities.asns.asSet(3);
   * ```
   */
  asSet(
    asn: number,
    query: ASNAsSetParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ASNAsSetResponse> {
    return (
      this._client.get(path`/radar/entities/asns/${asn}/as_set`, { query, ...options }) as APIPromise<{
        result: ASNAsSetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves a ranked list of Autonomous Systems based on their presence in the
   * Cloudflare Botnet Threat Feed. Rankings can be sorted by offense count or number
   * of bad IPs. Optionally compare to a previous date to see rank changes.
   *
   * @example
   * ```ts
   * const response =
   *   await client.radar.entities.asns.botnetThreatFeed();
   * ```
   */
  botnetThreatFeed(
    query: ASNBotnetThreatFeedParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ASNBotnetThreatFeedResponse> {
    return (
      this._client.get('/radar/entities/asns/botnet_threat_feed', { query, ...options }) as APIPromise<{
        result: ASNBotnetThreatFeedResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves the requested autonomous system information. (A confidence level below
   * `5` indicates a low level of confidence in the traffic data - normally this
   * happens because Cloudflare has a small amount of traffic from/to this AS).
   * Population estimates come from APNIC (refer to https://labs.apnic.net/?p=526).
   *
   * @example
   * ```ts
   * const asn = await client.radar.entities.asns.get(174);
   * ```
   */
  get(
    asn: number,
    query: ASNGetParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ASNGetResponse> {
    return (
      this._client.get(path`/radar/entities/asns/${asn}`, { query, ...options }) as APIPromise<{
        result: ASNGetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves the requested autonomous system information based on IP address.
   * Population estimates come from APNIC (refer to https://labs.apnic.net/?p=526).
   *
   * @example
   * ```ts
   * const response = await client.radar.entities.asns.ip({
   *   ip: '8.8.8.8',
   * });
   * ```
   */
  ip(query: ASNIPParams, options?: RequestOptions): APIPromise<ASNIPResponse> {
    return (
      this._client.get('/radar/entities/asns/ip', { query, ...options }) as APIPromise<{
        result: ASNIPResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves AS-level relationship for given networks.
   *
   * @example
   * ```ts
   * const response = await client.radar.entities.asns.rel(3);
   * ```
   */
  rel(
    asn: number,
    query: ASNRelParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ASNRelResponse> {
    return (
      this._client.get(path`/radar/entities/asns/${asn}/rel`, { query, ...options }) as APIPromise<{
        result: ASNRelResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class ASNs extends BaseASNs {}

export interface ASNListResponse {
  asns: Array<ASNListResponse.ASN>;
}

export namespace ASNListResponse {
  export interface ASN {
    asn: number;

    /**
     * Inferred network type of the AS: `ACCESS_ISP` (networks connecting end users,
     * plus transit), `HOSTING_CLOUD_CONTENT` (hosting providers, clouds and CDNs) or
     * `ORGANIZATION` (enterprises, universities, governments, banks and IXP route
     * servers). `null` when the AS is not classified.
     */
    category: 'ACCESS_ISP' | 'HOSTING_CLOUD_CONTENT' | 'ORGANIZATION' | null;

    country: string;

    countryName: string;

    estimatedUsers: ASN.EstimatedUsers;

    name: string;

    aka?: string;

    orgName?: string;

    website?: string;
  }

  export namespace ASN {
    export interface EstimatedUsers {
      /**
       * Total estimated users.
       */
      estimatedUsers?: number;
    }
  }
}

export interface ASNAsSetResponse {
  as_sets: Array<ASNAsSetResponse.AsSet>;

  /**
   * Paths from the AS-SET that include the given AS to its upstreams recursively
   */
  paths: Array<Array<string>>;
}

export namespace ASNAsSetResponse {
  export interface AsSet {
    /**
     * The number of AS members in the AS-SET
     */
    as_members_count: number;

    /**
     * The number of AS-SET members in the AS-SET
     */
    as_set_members_count: number;

    /**
     * The number of recursive upstream AS-SETs
     */
    as_set_upstreams_count: number;

    /**
     * The number of unique ASNs in the AS-SETs recursive downstream
     */
    asn_cone_size: number;

    /**
     * The IRR sources of the AS-SET
     */
    irr_sources: Array<string>;

    /**
     * The name of the AS-SET
     */
    name: string;

    /**
     * The AS number following hierarchical AS-SET name
     */
    hierarchical_asn?: number;

    /**
     * The inferred AS number of the AS-SET
     */
    inferred_asn?: number;

    /**
     * The AS number matching PeeringDB record
     */
    peeringdb_asn?: number;
  }
}

export interface ASNBotnetThreatFeedResponse {
  ases: Array<ASNBotnetThreatFeedResponse.Ase>;

  meta: ASNBotnetThreatFeedResponse.Meta;
}

export namespace ASNBotnetThreatFeedResponse {
  export interface Ase {
    asn: number;

    country: string;

    name: string;

    rank: number;

    rankChange?: number;
  }

  export interface Meta {
    date: string;

    total: number;

    compareDate?: string;
  }
}

export interface ASNGetResponse {
  asn: ASNGetResponse.ASN;
}

export namespace ASNGetResponse {
  export interface ASN {
    asn: number;

    /**
     * Inferred network type of the AS: `ACCESS_ISP` (networks connecting end users,
     * plus transit), `HOSTING_CLOUD_CONTENT` (hosting providers, clouds and CDNs) or
     * `ORGANIZATION` (enterprises, universities, governments, banks and IXP route
     * servers). `null` when the AS is not classified.
     */
    category: 'ACCESS_ISP' | 'HOSTING_CLOUD_CONTENT' | 'ORGANIZATION' | null;

    country: string;

    countryName: string;

    estimatedUsers: ASN.EstimatedUsers;

    name: string;

    orgName: string;

    related: Array<ASN.Related>;

    /**
     * Regional Internet Registry.
     */
    source: string;

    website: string;

    aka?: string;

    /**
     * Omitted when `includeConfidenceLevel` is `false`.
     */
    confidenceLevel?: number;
  }

  export namespace ASN {
    export interface EstimatedUsers {
      locations: Array<EstimatedUsers.Location>;

      /**
       * Total estimated users.
       */
      estimatedUsers?: number;
    }

    export namespace EstimatedUsers {
      export interface Location {
        locationAlpha2: string;

        locationName: string;

        /**
         * Estimated users per location.
         */
        estimatedUsers?: number;
      }
    }

    export interface Related {
      asn: number;

      /**
       * Inferred network type of the AS: `ACCESS_ISP` (networks connecting end users,
       * plus transit), `HOSTING_CLOUD_CONTENT` (hosting providers, clouds and CDNs) or
       * `ORGANIZATION` (enterprises, universities, governments, banks and IXP route
       * servers). `null` when the AS is not classified.
       */
      category: 'ACCESS_ISP' | 'HOSTING_CLOUD_CONTENT' | 'ORGANIZATION' | null;

      name: string;

      aka?: string;

      /**
       * Total estimated users.
       */
      estimatedUsers?: number;
    }
  }
}

export interface ASNIPResponse {
  asn: ASNIPResponse.ASN;
}

export namespace ASNIPResponse {
  export interface ASN {
    asn: number;

    /**
     * Inferred network type of the AS: `ACCESS_ISP` (networks connecting end users,
     * plus transit), `HOSTING_CLOUD_CONTENT` (hosting providers, clouds and CDNs) or
     * `ORGANIZATION` (enterprises, universities, governments, banks and IXP route
     * servers). `null` when the AS is not classified.
     */
    category: 'ACCESS_ISP' | 'HOSTING_CLOUD_CONTENT' | 'ORGANIZATION' | null;

    country: string;

    countryName: string;

    estimatedUsers: ASN.EstimatedUsers;

    name: string;

    orgName: string;

    related: Array<ASN.Related>;

    /**
     * Regional Internet Registry.
     */
    source: string;

    website: string;

    aka?: string;
  }

  export namespace ASN {
    export interface EstimatedUsers {
      locations: Array<EstimatedUsers.Location>;

      /**
       * Total estimated users.
       */
      estimatedUsers?: number;
    }

    export namespace EstimatedUsers {
      export interface Location {
        locationAlpha2: string;

        locationName: string;

        /**
         * Estimated users per location.
         */
        estimatedUsers?: number;
      }
    }

    export interface Related {
      asn: number;

      /**
       * Inferred network type of the AS: `ACCESS_ISP` (networks connecting end users,
       * plus transit), `HOSTING_CLOUD_CONTENT` (hosting providers, clouds and CDNs) or
       * `ORGANIZATION` (enterprises, universities, governments, banks and IXP route
       * servers). `null` when the AS is not classified.
       */
      category: 'ACCESS_ISP' | 'HOSTING_CLOUD_CONTENT' | 'ORGANIZATION' | null;

      name: string;

      aka?: string;

      /**
       * Total estimated users.
       */
      estimatedUsers?: number;
    }
  }
}

export interface ASNRelResponse {
  meta: ASNRelResponse.Meta;

  rels: Array<ASNRelResponse.Rel>;
}

export namespace ASNRelResponse {
  export interface Meta {
    data_time: string;

    query_time: string;

    total_peers: number;
  }

  export interface Rel {
    asn1: number;

    asn1_country: string;

    asn1_name: string;

    asn2: number;

    asn2_country: string;

    asn2_name: string;

    rel: string;
  }
}

export interface ASNListParams {
  /**
   * Filters results by Autonomous System. Specify one or more Autonomous System
   * Numbers (ASNs) as a comma-separated list.
   */
  asn?: string;

  /**
   * Format in which results will be returned.
   */
  format?: 'JSON' | 'CSV';

  /**
   * Limits the number of objects returned in the response.
   */
  limit?: number;

  /**
   * Filters results by location. Specify an alpha-2 location code.
   */
  location?: string;

  /**
   * Skips the specified number of objects before fetching the results.
   */
  offset?: number;

  /**
   * Specifies the metric to order the ASNs by.
   */
  orderBy?: 'ASN' | 'POPULATION';
}

export interface ASNAsSetParams {
  /**
   * Format in which results will be returned.
   */
  format?: 'JSON' | 'CSV';
}

export interface ASNBotnetThreatFeedParams {
  /**
   * Filters results by Autonomous System. Specify one or more Autonomous System
   * Numbers (ASNs) as a comma-separated list. Prefix with `-` to exclude ASNs from
   * results. For example, `-174, 3356` excludes results from AS174, but includes
   * results from AS3356.
   */
  asn?: Array<string>;

  /**
   * Relative date range for rank change comparison (e.g., "1d", "7d", "30d").
   */
  compareDateRange?: string;

  /**
   * The date to retrieve (YYYY-MM-DD format). If not specified, returns the most
   * recent available data. Note: This is the date the report was generated. The
   * report is generated from information collected from the previous day (e.g., the
   * 2026-02-23 entry contains data from 2026-02-22).
   */
  date?: string;

  /**
   * Format in which results will be returned.
   */
  format?: 'JSON' | 'CSV';

  /**
   * Limits the number of objects returned in the response.
   */
  limit?: number;

  /**
   * Filters results by location. Specify an alpha-2 location code.
   */
  location?: string;

  /**
   * Metric to rank ASNs by.
   */
  metric?: 'OFFENSE_COUNT' | 'NUMBER_OF_OFFENDING_IPS';

  /**
   * Skips the specified number of objects before fetching the results.
   */
  offset?: number;

  /**
   * Sort order.
   */
  sortOrder?: 'ASC' | 'DESC';
}

export interface ASNGetParams {
  /**
   * Format in which results will be returned.
   */
  format?: 'JSON' | 'CSV';

  /**
   * Include the traffic data confidence level in the response. Set to `false` to
   * skip it and get a faster response.
   */
  includeConfidenceLevel?: boolean;
}

export interface ASNIPParams {
  /**
   * IP address.
   */
  ip: string;

  /**
   * Format in which results will be returned.
   */
  format?: 'JSON' | 'CSV';
}

export interface ASNRelParams {
  /**
   * Retrieves the AS relationship of ASN2 with respect to the given ASN.
   */
  asn2?: number;

  /**
   * Format in which results will be returned.
   */
  format?: 'JSON' | 'CSV';
}

export declare namespace ASNs {
  export {
    type ASNListResponse as ASNListResponse,
    type ASNAsSetResponse as ASNAsSetResponse,
    type ASNBotnetThreatFeedResponse as ASNBotnetThreatFeedResponse,
    type ASNGetResponse as ASNGetResponse,
    type ASNIPResponse as ASNIPResponse,
    type ASNRelResponse as ASNRelResponse,
    type ASNListParams as ASNListParams,
    type ASNAsSetParams as ASNAsSetParams,
    type ASNBotnetThreatFeedParams as ASNBotnetThreatFeedParams,
    type ASNGetParams as ASNGetParams,
    type ASNIPParams as ASNIPParams,
    type ASNRelParams as ASNRelParams,
  };
}
