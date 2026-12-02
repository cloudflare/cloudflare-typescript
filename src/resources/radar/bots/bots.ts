// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as WebCrawlersAPI from './web-crawlers';
import {
  BaseWebCrawlers,
  WebCrawlerSummaryParams,
  WebCrawlerSummaryResponse,
  WebCrawlerTimeseriesGroupsParams,
  WebCrawlerTimeseriesGroupsResponse,
  WebCrawlers,
} from './web-crawlers';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseBots extends APIResource {
  static override readonly _key: readonly ['radar', 'bots'] = Object.freeze(['radar', 'bots'] as const);

  /**
   * Retrieves a list of bots.
   *
   * @example
   * ```ts
   * const bots = await client.radar.bots.list();
   * ```
   */
  list(query: BotListParams | null | undefined = {}, options?: RequestOptions): APIPromise<BotListResponse> {
    return (
      this._client.get('/radar/bots', { query, ...options }) as APIPromise<{ result: BotListResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves the requested bot information.
   *
   * @example
   * ```ts
   * const bot = await client.radar.bots.get('gptbot');
   * ```
   */
  get(
    botSlug: string,
    query: BotGetParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BotGetResponse> {
    return (
      this._client.get(path`/radar/bots/${botSlug}`, { query, ...options }) as APIPromise<{
        result: BotGetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves an aggregated summary of bots HTTP requests grouped by the specified
   * dimension.
   *
   * @example
   * ```ts
   * const response = await client.radar.bots.summary('BOT');
   * ```
   */
  summary(
    dimension: 'BOT' | 'BOT_KIND' | 'BOT_OPERATOR' | 'BOT_CATEGORY',
    query: BotSummaryParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BotSummaryResponse> {
    return (
      this._client.get(path`/radar/bots/summary/${dimension}`, { query, ...options }) as APIPromise<{
        result: BotSummaryResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves bots HTTP request volume over time.
   *
   * @example
   * ```ts
   * const response = await client.radar.bots.timeseries();
   * ```
   */
  timeseries(
    query: BotTimeseriesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BotTimeseriesResponse> {
    return (
      this._client.get('/radar/bots/timeseries', { query, ...options }) as APIPromise<{
        result: BotTimeseriesResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieves the distribution of HTTP requests from bots, grouped by the specified
   * dimension over time.
   *
   * @example
   * ```ts
   * const response = await client.radar.bots.timeseriesGroups(
   *   'BOT',
   * );
   * ```
   */
  timeseriesGroups(
    dimension: 'BOT' | 'BOT_KIND' | 'BOT_OPERATOR' | 'BOT_CATEGORY',
    query: BotTimeseriesGroupsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BotTimeseriesGroupsResponse> {
    return (
      this._client.get(path`/radar/bots/timeseries_groups/${dimension}`, {
        query,
        ...options,
      }) as APIPromise<{ result: BotTimeseriesGroupsResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Bots extends BaseBots {
  webCrawlers: WebCrawlersAPI.WebCrawlers = new WebCrawlersAPI.WebCrawlers(this._client);
}

export interface BotListResponse {
  bots: Array<BotListResponse.Bot>;
}

export namespace BotListResponse {
  export interface Bot {
    /**
     * Who can operate the bot: DIRECT bots reach origins under their own identity,
     * while INTERMEDIARY bots forward requests on behalf of another agent or a person.
     */
    accessLevel: string | null;

    /**
     * The categories of the bot.
     */
    categories: Array<string>;

    /**
     * @deprecated The category of the bot. Deprecated: use `categories`.
     */
    category: string;

    /**
     * How the bot uses the content it fetches (e.g., immediate, reference or full).
     */
    contentUse: string | null;

    /**
     * A summary for the bot (e.g., purpose).
     */
    description: string;

    /**
     * @deprecated The kind of the bot.
     */
    kind: string;

    /**
     * The name of the bot.
     */
    name: string;

    /**
     * The organization that owns and operates the bot.
     */
    operator: string;

    /**
     * A kebab-case identifier derived from the bot name.
     */
    slug: string;

    userAgentPatterns: Array<string>;
  }
}

export interface BotGetResponse {
  bot: BotGetResponse.Bot;
}

export namespace BotGetResponse {
  export interface Bot {
    /**
     * Who can operate the bot: DIRECT bots reach origins under their own identity,
     * while INTERMEDIARY bots forward requests on behalf of another agent or a person.
     */
    accessLevel: string | null;

    /**
     * The categories of the bot.
     */
    categories: Array<string>;

    /**
     * @deprecated The category of the bot. Deprecated: use `categories`.
     */
    category: string;

    /**
     * How the bot uses the content it fetches (e.g., immediate, reference or full).
     */
    contentUse: string | null;

    /**
     * A summary for the bot (e.g., purpose).
     */
    description: string;

    /**
     * The link to the bot documentation.
     */
    documentationUrl: string | null;

    /**
     * @deprecated The kind of the bot.
     */
    kind: string;

    /**
     * The name of the bot.
     */
    name: string;

    /**
     * The organization that owns and operates the bot.
     */
    operator: string;

    /**
     * @deprecated The link to the bot documentation. Deprecated: use
     * `documentationUrl`.
     */
    operatorUrl: string;

    /**
     * The link to the operator's website.
     */
    operatorWebsiteUrl: string | null;

    /**
     * A kebab-case identifier derived from the bot name.
     */
    slug: string;

    userAgentPatterns: Array<string>;

    userAgents: Array<string>;

    /**
     * The URL of the agent's [Web Bot Auth](https://blog.cloudflare.com/web-bot-auth/)
     * resource. Null for bots not verified via request signature.
     */
    signatureAgentUrl?: string | null;
  }
}

export interface BotSummaryResponse {
  /**
   * Metadata for the results.
   */
  meta: BotSummaryResponse.Meta;

  summary_0: { [key: string]: string };
}

export namespace BotSummaryResponse {
  /**
   * Metadata for the results.
   */
  export interface Meta {
    confidenceInfo: Meta.ConfidenceInfo;

    dateRange: Array<Meta.DateRange>;

    /**
     * Timestamp of the last dataset update.
     */
    lastUpdated: string;

    /**
     * Normalization method applied to the results. Refer to
     * [Normalization methods](https://developers.cloudflare.com/radar/concepts/normalization/).
     */
    normalization:
      | 'PERCENTAGE'
      | 'MIN0_MAX'
      | 'MIN_MAX'
      | 'RAW_VALUES'
      | 'PERCENTAGE_CHANGE'
      | 'ROLLING_AVERAGE'
      | 'OVERLAPPED_PERCENTAGE'
      | 'RATIO';

    /**
     * Measurement units for the results.
     */
    units: Array<Meta.Unit>;
  }

  export namespace Meta {
    export interface ConfidenceInfo {
      annotations: Array<ConfidenceInfo.Annotation>;

      /**
       * Provides an indication of how much confidence Cloudflare has in the data.
       */
      level: number;
    }

    export namespace ConfidenceInfo {
      /**
       * Annotation associated with the result (e.g. outage or other type of event).
       */
      export interface Annotation {
        /**
         * Data source for annotations.
         */
        dataSource:
          | 'ALL'
          | 'AI_BOTS'
          | 'AI_GATEWAY'
          | 'BGP'
          | 'BOTS'
          | 'CONNECTION_ANOMALY'
          | 'CT'
          | 'DNS'
          | 'DNS_MAGNITUDE'
          | 'DNS_AS112'
          | 'DOS'
          | 'EMAIL_ROUTING'
          | 'EMAIL_SECURITY'
          | 'FW'
          | 'FW_PG'
          | 'HTTP'
          | 'HTTP_CONTROL'
          | 'HTTP_CRAWLER_REFERER'
          | 'HTTP_ORIGINS'
          | 'IQI'
          | 'LEAKED_CREDENTIALS'
          | 'NET'
          | 'ROBOTS_TXT'
          | 'SPEED'
          | 'WORKERS_AI';

        description: string;

        endDate: string;

        /**
         * Event type for annotations.
         */
        eventType: 'GENERAL' | 'OUTAGE' | 'PARTIAL_PROJECTION' | 'PIPELINE' | 'TRAFFIC_ANOMALY';

        /**
         * Whether event is a single point in time or a time range.
         */
        isInstantaneous: boolean;

        linkedUrl: string;

        startDate: string;

        tags?: Array<string>;
      }
    }

    export interface DateRange {
      /**
       * Adjusted end of date range.
       */
      endTime: string;

      /**
       * Adjusted start of date range.
       */
      startTime: string;
    }

    export interface Unit {
      name: string;

      value: string;
    }
  }
}

export interface BotTimeseriesResponse {
  /**
   * Metadata for the results.
   */
  meta: BotTimeseriesResponse.Meta;

  [k: string]:
    | BotTimeseriesResponse.unnamed_schema_ref_75bae70cf28e6bcef364b9840db3bdeb
    | BotTimeseriesResponse.Meta
    | undefined;
}

export namespace BotTimeseriesResponse {
  /**
   * Metadata for the results.
   */
  export interface Meta {
    /**
     * Aggregation interval of the results (e.g., in 15 minutes or 1 hour intervals).
     * Refer to
     * [Aggregation intervals](https://developers.cloudflare.com/radar/concepts/aggregation-intervals/).
     */
    aggInterval: 'FIFTEEN_MINUTES' | 'ONE_HOUR' | 'ONE_DAY' | 'ONE_WEEK' | 'ONE_MONTH';

    confidenceInfo: Meta.ConfidenceInfo;

    dateRange: Array<Meta.DateRange>;

    /**
     * Timestamp of the last dataset update.
     */
    lastUpdated: string;

    /**
     * Normalization method applied to the results. Refer to
     * [Normalization methods](https://developers.cloudflare.com/radar/concepts/normalization/).
     */
    normalization:
      | 'PERCENTAGE'
      | 'MIN0_MAX'
      | 'MIN_MAX'
      | 'RAW_VALUES'
      | 'PERCENTAGE_CHANGE'
      | 'ROLLING_AVERAGE'
      | 'OVERLAPPED_PERCENTAGE'
      | 'RATIO';

    /**
     * Measurement units for the results.
     */
    units: Array<Meta.Unit>;
  }

  export namespace Meta {
    export interface ConfidenceInfo {
      annotations: Array<ConfidenceInfo.Annotation>;

      /**
       * Provides an indication of how much confidence Cloudflare has in the data.
       */
      level: number;
    }

    export namespace ConfidenceInfo {
      /**
       * Annotation associated with the result (e.g. outage or other type of event).
       */
      export interface Annotation {
        /**
         * Data source for annotations.
         */
        dataSource:
          | 'ALL'
          | 'AI_BOTS'
          | 'AI_GATEWAY'
          | 'BGP'
          | 'BOTS'
          | 'CONNECTION_ANOMALY'
          | 'CT'
          | 'DNS'
          | 'DNS_MAGNITUDE'
          | 'DNS_AS112'
          | 'DOS'
          | 'EMAIL_ROUTING'
          | 'EMAIL_SECURITY'
          | 'FW'
          | 'FW_PG'
          | 'HTTP'
          | 'HTTP_CONTROL'
          | 'HTTP_CRAWLER_REFERER'
          | 'HTTP_ORIGINS'
          | 'IQI'
          | 'LEAKED_CREDENTIALS'
          | 'NET'
          | 'ROBOTS_TXT'
          | 'SPEED'
          | 'WORKERS_AI';

        description: string;

        endDate: string;

        /**
         * Event type for annotations.
         */
        eventType: 'GENERAL' | 'OUTAGE' | 'PARTIAL_PROJECTION' | 'PIPELINE' | 'TRAFFIC_ANOMALY';

        /**
         * Whether event is a single point in time or a time range.
         */
        isInstantaneous: boolean;

        linkedUrl: string;

        startDate: string;

        tags?: Array<string>;
      }
    }

    export interface DateRange {
      /**
       * Adjusted end of date range.
       */
      endTime: string;

      /**
       * Adjusted start of date range.
       */
      startTime: string;
    }

    export interface Unit {
      name: string;

      value: string;
    }
  }

  export interface unnamed_schema_ref_75bae70cf28e6bcef364b9840db3bdeb {
    timestamps: Array<string>;

    values: Array<string>;
  }
}

export interface BotTimeseriesGroupsResponse {
  /**
   * Metadata for the results.
   */
  meta: BotTimeseriesGroupsResponse.Meta;

  serie_0: BotTimeseriesGroupsResponse.Serie0;
}

export namespace BotTimeseriesGroupsResponse {
  /**
   * Metadata for the results.
   */
  export interface Meta {
    /**
     * Aggregation interval of the results (e.g., in 15 minutes or 1 hour intervals).
     * Refer to
     * [Aggregation intervals](https://developers.cloudflare.com/radar/concepts/aggregation-intervals/).
     */
    aggInterval: 'FIFTEEN_MINUTES' | 'ONE_HOUR' | 'ONE_DAY' | 'ONE_WEEK' | 'ONE_MONTH';

    confidenceInfo: Meta.ConfidenceInfo;

    dateRange: Array<Meta.DateRange>;

    /**
     * Timestamp of the last dataset update.
     */
    lastUpdated: string;

    /**
     * Normalization method applied to the results. Refer to
     * [Normalization methods](https://developers.cloudflare.com/radar/concepts/normalization/).
     */
    normalization:
      | 'PERCENTAGE'
      | 'MIN0_MAX'
      | 'MIN_MAX'
      | 'RAW_VALUES'
      | 'PERCENTAGE_CHANGE'
      | 'ROLLING_AVERAGE'
      | 'OVERLAPPED_PERCENTAGE'
      | 'RATIO';

    /**
     * Measurement units for the results.
     */
    units: Array<Meta.Unit>;
  }

  export namespace Meta {
    export interface ConfidenceInfo {
      annotations: Array<ConfidenceInfo.Annotation>;

      /**
       * Provides an indication of how much confidence Cloudflare has in the data.
       */
      level: number;
    }

    export namespace ConfidenceInfo {
      /**
       * Annotation associated with the result (e.g. outage or other type of event).
       */
      export interface Annotation {
        /**
         * Data source for annotations.
         */
        dataSource:
          | 'ALL'
          | 'AI_BOTS'
          | 'AI_GATEWAY'
          | 'BGP'
          | 'BOTS'
          | 'CONNECTION_ANOMALY'
          | 'CT'
          | 'DNS'
          | 'DNS_MAGNITUDE'
          | 'DNS_AS112'
          | 'DOS'
          | 'EMAIL_ROUTING'
          | 'EMAIL_SECURITY'
          | 'FW'
          | 'FW_PG'
          | 'HTTP'
          | 'HTTP_CONTROL'
          | 'HTTP_CRAWLER_REFERER'
          | 'HTTP_ORIGINS'
          | 'IQI'
          | 'LEAKED_CREDENTIALS'
          | 'NET'
          | 'ROBOTS_TXT'
          | 'SPEED'
          | 'WORKERS_AI';

        description: string;

        endDate: string;

        /**
         * Event type for annotations.
         */
        eventType: 'GENERAL' | 'OUTAGE' | 'PARTIAL_PROJECTION' | 'PIPELINE' | 'TRAFFIC_ANOMALY';

        /**
         * Whether event is a single point in time or a time range.
         */
        isInstantaneous: boolean;

        linkedUrl: string;

        startDate: string;

        tags?: Array<string>;
      }
    }

    export interface DateRange {
      /**
       * Adjusted end of date range.
       */
      endTime: string;

      /**
       * Adjusted start of date range.
       */
      startTime: string;
    }

    export interface Unit {
      name: string;

      value: string;
    }
  }

  export interface Serie0 {
    timestamps: Array<string>;

    [k: string]: Array<string> | Array<string> | undefined;
  }
}

export interface BotListParams {
  /**
   * Filters results by bot category. `ACCESSIBILITY`, `AGGREGATOR`, `AI_SEARCH`,
   * `ARCHIVER`, `SOCIAL_MEDIA_MARKETING` and `WEBHOOKS` are deprecated legacy
   * categories that match only that exact category.
   */
  botCategory?:
    | 'ACADEMIC_RESEARCH'
    | 'ADVERTISING_AND_MARKETING'
    | 'AI_ASSISTANT'
    | 'AI_CRAWLER'
    | 'COMMERCE'
    | 'FEED_FETCHER'
    | 'MONITORING_AND_ANALYTICS'
    | 'OTHER'
    | 'PAGE_PREVIEW'
    | 'SEARCH_ENGINE_CRAWLER'
    | 'SEARCH_ENGINE_OPTIMIZATION'
    | 'SECURITY'
    | 'ACCESSIBILITY'
    | 'AGGREGATOR'
    | 'AI_SEARCH'
    | 'ARCHIVER'
    | 'SOCIAL_MEDIA_MARKETING'
    | 'WEBHOOKS';

  /**
   * Filters results by bot operator.
   */
  botOperator?: string;

  /**
   * Filters results by bot verification status.
   */
  botVerificationStatus?: 'VERIFIED';

  /**
   * Format in which results will be returned.
   */
  format?: 'JSON' | 'CSV';

  /**
   * Filters results by bot kind. Deprecated: the Verified Bot / Signed Agent
   * distinction is being removed.
   */
  kind?: 'AGENT' | 'BOT';

  /**
   * Limits the number of objects returned in the response.
   */
  limit?: number;

  /**
   * Skips the specified number of objects before fetching the results.
   */
  offset?: number;
}

export interface BotGetParams {
  /**
   * Format in which results will be returned.
   */
  format?: 'JSON' | 'CSV';
}

export interface BotSummaryParams {
  /**
   * Filters results by Autonomous System. Specify one or more Autonomous System
   * Numbers (ASNs) as a comma-separated list. Prefix with `-` to exclude ASNs from
   * results. For example, `-174, 3356` excludes results from AS174, but includes
   * results from AS3356.
   */
  asn?: Array<string>;

  /**
   * Filters results by bot name.
   */
  bot?: Array<string>;

  /**
   * Filters results by bot category. `ACCESSIBILITY`, `AGGREGATOR`, `AI_SEARCH`,
   * `ARCHIVER`, `SOCIAL_MEDIA_MARKETING` and `WEBHOOKS` are deprecated legacy
   * categories that match only that exact category.
   */
  botCategory?: Array<
    | 'ACADEMIC_RESEARCH'
    | 'ADVERTISING_AND_MARKETING'
    | 'AI_ASSISTANT'
    | 'AI_CRAWLER'
    | 'COMMERCE'
    | 'FEED_FETCHER'
    | 'MONITORING_AND_ANALYTICS'
    | 'OTHER'
    | 'PAGE_PREVIEW'
    | 'SEARCH_ENGINE_CRAWLER'
    | 'SEARCH_ENGINE_OPTIMIZATION'
    | 'SECURITY'
    | 'ACCESSIBILITY'
    | 'AGGREGATOR'
    | 'AI_SEARCH'
    | 'ARCHIVER'
    | 'SOCIAL_MEDIA_MARKETING'
    | 'WEBHOOKS'
  >;

  /**
   * Filters results by bot kind. Deprecated: the Verified Bot / Signed Agent
   * distinction is being removed.
   */
  botKind?: Array<'AGENT' | 'BOT'>;

  /**
   * Filters results by bot operator.
   */
  botOperator?: Array<string>;

  /**
   * Filters results by bot verification status (Verified vs. Unverified).
   */
  botVerificationStatus?: Array<'VERIFIED'>;

  /**
   * Filters results by continent. Specify a comma-separated list of alpha-2 codes.
   * Prefix with `-` to exclude continents from results. For example, `-EU,NA`
   * excludes results from EU, but includes results from NA.
   */
  continent?: Array<string>;

  /**
   * End of the date range (inclusive). Alternative to `dateRange`; provide together
   * with `dateStart`. When requesting comparison series, every series must resolve
   * to the same duration as the main series. Each `dateStart`/`dateEnd` is floored
   * to the nearest 15 minutes before evaluation, so windows whose durations match
   * only before alignment may be rejected.
   */
  dateEnd?: Array<string>;

  /**
   * Filters results by relative date range ending at the current time, with each
   * value producing a separate series. Use `<n>d` for days (up to `364d`) or `<n>w`
   * for weeks (up to `52w`). Append `control` to request the equivalent previous
   * period for comparison: the comparison window is shifted back by the current
   * window's length rounded up to a whole number of weeks, so it keeps the same
   * weekday alignment and does not overlap the current window (e.g. `7dcontrol`
   * covers days -14 to -7, `10dcontrol` covers days -24 to -14). For example, pass
   * `7d` and `7dcontrol` to compare this week with the previous week. All series
   * must resolve to the same duration as the main series; relative ranges (including
   * `control`) satisfy this automatically. Use this parameter or set specific start
   * and end dates (`dateStart` and `dateEnd` parameters).
   */
  dateRange?: Array<string>;

  /**
   * Start of the date range. Alternative to `dateRange`; provide together with
   * `dateEnd`. When requesting comparison series, every series must resolve to the
   * same duration as the main series. Each `dateStart`/`dateEnd` is floored to the
   * nearest 15 minutes before evaluation, so windows whose durations match only
   * before alignment may be rejected.
   */
  dateStart?: Array<string>;

  /**
   * Format in which results will be returned.
   */
  format?: 'JSON' | 'CSV';

  /**
   * Limits the number of objects per group to the top items within the specified
   * time range. When item count exceeds the limit, extra items appear grouped under
   * an "other" category. Only supported on high-cardinality dimensions; otherwise
   * the request is rejected. Minimum value is 2.
   */
  limitPerGroup?: number;

  /**
   * Filters results by location. Specify a comma-separated list of alpha-2 codes.
   * Prefix with `-` to exclude locations from results. For example, `-US,PT`
   * excludes results from the US, but includes results from PT.
   */
  location?: Array<string>;

  /**
   * Array of names used to label the series in the response.
   */
  name?: Array<string>;
}

export interface BotTimeseriesParams {
  /**
   * Aggregation interval of the results (e.g., in 15 minutes or 1 hour intervals).
   * Refer to
   * [Aggregation intervals](https://developers.cloudflare.com/radar/concepts/aggregation-intervals/).
   * When omitted, the interval is auto-selected from the requested date range; finer
   * intervals are only available for shorter ranges. If the requested interval is
   * too granular for the date range, the request is rejected.
   */
  aggInterval?: '15m' | '1h' | '1d' | '1w';

  /**
   * Filters results by Autonomous System. Specify one or more Autonomous System
   * Numbers (ASNs) as a comma-separated list. Prefix with `-` to exclude ASNs from
   * results. For example, `-174, 3356` excludes results from AS174, but includes
   * results from AS3356.
   */
  asn?: Array<string>;

  /**
   * Filters results by bot name.
   */
  bot?: Array<string>;

  /**
   * Filters results by bot category. `ACCESSIBILITY`, `AGGREGATOR`, `AI_SEARCH`,
   * `ARCHIVER`, `SOCIAL_MEDIA_MARKETING` and `WEBHOOKS` are deprecated legacy
   * categories that match only that exact category.
   */
  botCategory?: Array<
    | 'ACADEMIC_RESEARCH'
    | 'ADVERTISING_AND_MARKETING'
    | 'AI_ASSISTANT'
    | 'AI_CRAWLER'
    | 'COMMERCE'
    | 'FEED_FETCHER'
    | 'MONITORING_AND_ANALYTICS'
    | 'OTHER'
    | 'PAGE_PREVIEW'
    | 'SEARCH_ENGINE_CRAWLER'
    | 'SEARCH_ENGINE_OPTIMIZATION'
    | 'SECURITY'
    | 'ACCESSIBILITY'
    | 'AGGREGATOR'
    | 'AI_SEARCH'
    | 'ARCHIVER'
    | 'SOCIAL_MEDIA_MARKETING'
    | 'WEBHOOKS'
  >;

  /**
   * Filters results by bot kind. Deprecated: the Verified Bot / Signed Agent
   * distinction is being removed.
   */
  botKind?: Array<'AGENT' | 'BOT'>;

  /**
   * Filters results by bot operator.
   */
  botOperator?: Array<string>;

  /**
   * Filters results by bot verification status (Verified vs. Unverified).
   */
  botVerificationStatus?: Array<'VERIFIED'>;

  /**
   * Filters results by continent. Specify a comma-separated list of alpha-2 codes.
   * Prefix with `-` to exclude continents from results. For example, `-EU,NA`
   * excludes results from EU, but includes results from NA.
   */
  continent?: Array<string>;

  /**
   * End of the date range (inclusive). Alternative to `dateRange`; provide together
   * with `dateStart`. When requesting comparison series, every series must resolve
   * to the same duration as the main series. Each `dateStart`/`dateEnd` is floored
   * to the nearest 15 minutes before evaluation, so windows whose durations match
   * only before alignment may be rejected.
   */
  dateEnd?: Array<string>;

  /**
   * Filters results by relative date range ending at the current time, with each
   * value producing a separate series. Use `<n>d` for days (up to `364d`) or `<n>w`
   * for weeks (up to `52w`). Append `control` to request the equivalent previous
   * period for comparison: the comparison window is shifted back by the current
   * window's length rounded up to a whole number of weeks, so it keeps the same
   * weekday alignment and does not overlap the current window (e.g. `7dcontrol`
   * covers days -14 to -7, `10dcontrol` covers days -24 to -14). For example, pass
   * `7d` and `7dcontrol` to compare this week with the previous week. All series
   * must resolve to the same duration as the main series; relative ranges (including
   * `control`) satisfy this automatically. Use this parameter or set specific start
   * and end dates (`dateStart` and `dateEnd` parameters).
   */
  dateRange?: Array<string>;

  /**
   * Start of the date range. Alternative to `dateRange`; provide together with
   * `dateEnd`. When requesting comparison series, every series must resolve to the
   * same duration as the main series. Each `dateStart`/`dateEnd` is floored to the
   * nearest 15 minutes before evaluation, so windows whose durations match only
   * before alignment may be rejected.
   */
  dateStart?: Array<string>;

  /**
   * Format in which results will be returned.
   */
  format?: 'JSON' | 'CSV';

  /**
   * Filters results by location. Specify a comma-separated list of alpha-2 codes.
   * Prefix with `-` to exclude locations from results. For example, `-US,PT`
   * excludes results from the US, but includes results from PT.
   */
  location?: Array<string>;

  /**
   * Array of names used to label the series in the response.
   */
  name?: Array<string>;
}

export interface BotTimeseriesGroupsParams {
  /**
   * Aggregation interval of the results (e.g., in 15 minutes or 1 hour intervals).
   * Refer to
   * [Aggregation intervals](https://developers.cloudflare.com/radar/concepts/aggregation-intervals/).
   * When omitted, the interval is auto-selected from the requested date range; finer
   * intervals are only available for shorter ranges. If the requested interval is
   * too granular for the date range, the request is rejected.
   */
  aggInterval?: '15m' | '1h' | '1d' | '1w';

  /**
   * Filters results by Autonomous System. Specify one or more Autonomous System
   * Numbers (ASNs) as a comma-separated list. Prefix with `-` to exclude ASNs from
   * results. For example, `-174, 3356` excludes results from AS174, but includes
   * results from AS3356.
   */
  asn?: Array<string>;

  /**
   * Filters results by bot name.
   */
  bot?: Array<string>;

  /**
   * Filters results by bot category. `ACCESSIBILITY`, `AGGREGATOR`, `AI_SEARCH`,
   * `ARCHIVER`, `SOCIAL_MEDIA_MARKETING` and `WEBHOOKS` are deprecated legacy
   * categories that match only that exact category.
   */
  botCategory?: Array<
    | 'ACADEMIC_RESEARCH'
    | 'ADVERTISING_AND_MARKETING'
    | 'AI_ASSISTANT'
    | 'AI_CRAWLER'
    | 'COMMERCE'
    | 'FEED_FETCHER'
    | 'MONITORING_AND_ANALYTICS'
    | 'OTHER'
    | 'PAGE_PREVIEW'
    | 'SEARCH_ENGINE_CRAWLER'
    | 'SEARCH_ENGINE_OPTIMIZATION'
    | 'SECURITY'
    | 'ACCESSIBILITY'
    | 'AGGREGATOR'
    | 'AI_SEARCH'
    | 'ARCHIVER'
    | 'SOCIAL_MEDIA_MARKETING'
    | 'WEBHOOKS'
  >;

  /**
   * Filters results by bot kind. Deprecated: the Verified Bot / Signed Agent
   * distinction is being removed.
   */
  botKind?: Array<'AGENT' | 'BOT'>;

  /**
   * Filters results by bot operator.
   */
  botOperator?: Array<string>;

  /**
   * Filters results by bot verification status (Verified vs. Unverified).
   */
  botVerificationStatus?: Array<'VERIFIED'>;

  /**
   * Filters results by continent. Specify a comma-separated list of alpha-2 codes.
   * Prefix with `-` to exclude continents from results. For example, `-EU,NA`
   * excludes results from EU, but includes results from NA.
   */
  continent?: Array<string>;

  /**
   * End of the date range (inclusive). Alternative to `dateRange`; provide together
   * with `dateStart`. When requesting comparison series, every series must resolve
   * to the same duration as the main series. Each `dateStart`/`dateEnd` is floored
   * to the nearest 15 minutes before evaluation, so windows whose durations match
   * only before alignment may be rejected.
   */
  dateEnd?: Array<string>;

  /**
   * Filters results by relative date range ending at the current time, with each
   * value producing a separate series. Use `<n>d` for days (up to `364d`) or `<n>w`
   * for weeks (up to `52w`). Append `control` to request the equivalent previous
   * period for comparison: the comparison window is shifted back by the current
   * window's length rounded up to a whole number of weeks, so it keeps the same
   * weekday alignment and does not overlap the current window (e.g. `7dcontrol`
   * covers days -14 to -7, `10dcontrol` covers days -24 to -14). For example, pass
   * `7d` and `7dcontrol` to compare this week with the previous week. All series
   * must resolve to the same duration as the main series; relative ranges (including
   * `control`) satisfy this automatically. Use this parameter or set specific start
   * and end dates (`dateStart` and `dateEnd` parameters).
   */
  dateRange?: Array<string>;

  /**
   * Start of the date range. Alternative to `dateRange`; provide together with
   * `dateEnd`. When requesting comparison series, every series must resolve to the
   * same duration as the main series. Each `dateStart`/`dateEnd` is floored to the
   * nearest 15 minutes before evaluation, so windows whose durations match only
   * before alignment may be rejected.
   */
  dateStart?: Array<string>;

  /**
   * Format in which results will be returned.
   */
  format?: 'JSON' | 'CSV';

  /**
   * Limits the number of objects per group to the top items within the specified
   * time range. When item count exceeds the limit, extra items appear grouped under
   * an "other" category. Only supported on high-cardinality dimensions; otherwise
   * the request is rejected. Minimum value is 2.
   */
  limitPerGroup?: number;

  /**
   * Filters results by location. Specify a comma-separated list of alpha-2 codes.
   * Prefix with `-` to exclude locations from results. For example, `-US,PT`
   * excludes results from the US, but includes results from PT.
   */
  location?: Array<string>;

  /**
   * Array of names used to label the series in the response.
   */
  name?: Array<string>;
}

Bots.WebCrawlers = WebCrawlers;
Bots.BaseWebCrawlers = BaseWebCrawlers;

export declare namespace Bots {
  export {
    type BotListResponse as BotListResponse,
    type BotGetResponse as BotGetResponse,
    type BotSummaryResponse as BotSummaryResponse,
    type BotTimeseriesResponse as BotTimeseriesResponse,
    type BotTimeseriesGroupsResponse as BotTimeseriesGroupsResponse,
    type BotListParams as BotListParams,
    type BotGetParams as BotGetParams,
    type BotSummaryParams as BotSummaryParams,
    type BotTimeseriesParams as BotTimeseriesParams,
    type BotTimeseriesGroupsParams as BotTimeseriesGroupsParams,
  };

  export {
    WebCrawlers as WebCrawlers,
    BaseWebCrawlers as BaseWebCrawlers,
    type WebCrawlerSummaryResponse as WebCrawlerSummaryResponse,
    type WebCrawlerTimeseriesGroupsResponse as WebCrawlerTimeseriesGroupsResponse,
    type WebCrawlerSummaryParams as WebCrawlerSummaryParams,
    type WebCrawlerTimeseriesGroupsParams as WebCrawlerTimeseriesGroupsParams,
  };
}
