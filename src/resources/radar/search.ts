// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class BaseSearch extends APIResource {
  static override readonly _key: readonly ['radar', 'search'] = Object.freeze(['radar', 'search'] as const);

  /**
   * Searches for locations, autonomous systems, reports, bots, bot operators,
   * certificate logs, certificate authorities, industries and verticals. Location
   * names can be localized by sending an `Accept-Language` HTTP header with a BCP 47
   * language tag (e.g., `Accept-Language: pt-PT`). The full quality-value chain is
   * supported (e.g., `pt-PT,pt;q=0.9,en;q=0.8`). ASN, ADM1 and ADM2 results include
   * an `entity` with details about the matched entity.
   *
   * @example
   * ```ts
   * const response = await client.radar.search.global({
   *   query: 'United',
   * });
   * ```
   */
  global(query: SearchGlobalParams, options?: RequestOptions): APIPromise<SearchGlobalResponse> {
    return (
      this._client.get('/radar/search/global', { query, ...options }) as APIPromise<{
        result: SearchGlobalResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Search extends BaseSearch {}

export interface SearchGlobalResponse {
  search: Array<SearchGlobalResponse.Search>;
}

export namespace SearchGlobalResponse {
  export interface Search {
    code: string;

    name: string;

    type: string;

    /**
     * Matched entity: an AS for `asn` results, a geolocation for `adm1` and `adm2`.
     * Null for other types.
     */
    entity?: Search.UnionMember0 | null | Search.UnionMember1 | null;
  }

  export namespace Search {
    export interface UnionMember0 {
      /**
       * Alternative name of the AS.
       */
      aka: string | null;

      /**
       * AS number.
       */
      asn: number;

      /**
       * Inferred network type of the AS: `ACCESS_ISP` (networks connecting end users,
       * plus transit), `HOSTING_CLOUD_CONTENT` (hosting providers, clouds and CDNs) or
       * `ORGANIZATION` (enterprises, universities, governments, banks and IXP route
       * servers). `null` when the AS is not classified.
       */
      category: 'ACCESS_ISP' | 'HOSTING_CLOUD_CONTENT' | 'ORGANIZATION' | null;

      /**
       * Alpha-2 code of the country or territory where the AS is registered.
       */
      country: string | null;

      /**
       * AS name.
       */
      name: string | null;
    }

    export interface UnionMember1 {
      /**
       * GeoNames ID of the geolocation.
       */
      geoId: string;

      /**
       * Localized name of the geolocation.
       */
      name: string;

      /**
       * Parent geolocation (country for `adm1`, `adm1` for `adm2`).
       */
      parent: UnionMember1.Parent | null;
    }

    export namespace UnionMember1 {
      /**
       * Parent geolocation (country for `adm1`, `adm1` for `adm2`).
       */
      export interface Parent {
        /**
         * Code of the parent: alpha-2 code for a country, subdivision code for an `adm1`.
         */
        code: string | null;

        /**
         * Localized name of the parent geolocation.
         */
        name: string;

        /**
         * Type of the parent geolocation, such as `COUNTRY` or `ADM1`.
         */
        type: string;
      }
    }
  }
}

export interface SearchGlobalParams {
  /**
   * String used to perform the search operation.
   */
  query: string;

  /**
   * Search types excluded from results.
   */
  exclude?: Array<
    | 'ADM1S'
    | 'ASNS'
    | 'BOTS'
    | 'BOT_OPERATORS'
    | 'CERTIFICATE_AUTHORITIES'
    | 'CERTIFICATE_LOGS'
    | 'ORIGINS'
    | 'ORIGIN_REGIONS'
    | 'INDUSTRIES'
    | 'LOCATIONS'
    | 'NOTEBOOKS'
    | 'TLDS'
    | 'VERTICALS'
  >;

  /**
   * Format in which results will be returned.
   */
  format?: 'JSON' | 'CSV';

  /**
   * Search types included in results.
   */
  include?: Array<
    | 'ADM1S'
    | 'ASNS'
    | 'BOTS'
    | 'BOT_OPERATORS'
    | 'CERTIFICATE_AUTHORITIES'
    | 'CERTIFICATE_LOGS'
    | 'ORIGINS'
    | 'ORIGIN_REGIONS'
    | 'INDUSTRIES'
    | 'LOCATIONS'
    | 'NOTEBOOKS'
    | 'TLDS'
    | 'VERTICALS'
  >;

  /**
   * Limits the number of objects returned in the response.
   */
  limit?: number;

  /**
   * Limits the number of objects per search category.
   */
  limitPerGroup?: number;
}

export declare namespace Search {
  export { type SearchGlobalResponse as SearchGlobalResponse, type SearchGlobalParams as SearchGlobalParams };
}
