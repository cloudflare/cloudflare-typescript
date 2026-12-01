// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseLivestreams extends APIResource {
  static override readonly _key: readonly ['realtimeKit', 'livestreams'] = Object.freeze([
    'realtimeKit',
    'livestreams',
  ] as const);

  /**
   * Returns details of all active livestreams for the given livestream ID. Retreive
   * the livestream ID using the `Start livestreaming a meeting` API.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.livestreams.getActiveLivestreamsForLivestreamID(
   *     'livestream_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  getActiveLivestreamsForLivestreamID(
    livestreamID: string,
    params: LivestreamGetActiveLivestreamsForLivestreamIDParams,
    options?: RequestOptions,
  ): APIPromise<LivestreamGetActiveLivestreamsForLivestreamIDResponse> {
    const { account_id, app_id } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${app_id}/livestreams/${livestreamID}/active-livestream-session`,
      options,
    );
  }

  /**
   * Returns details of livestreams associated with the given App ID. It includes
   * livestreams created by your App and RealtimeKit meetings that are livestreamed
   * by your App. If you only want details of livestreams created by your App and not
   * RealtimeKit meetings, you can use the `exclude_meetings` query parameter.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.livestreams.getAllLivestreams(
   *     '14a396e7-ca44-4937-bf1f-050a69118543',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  getAllLivestreams(
    appID: string,
    params: LivestreamGetAllLivestreamsParams,
    options?: RequestOptions,
  ): APIPromise<LivestreamGetAllLivestreamsResponse> {
    const { account_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/realtime/kit/${appID}/livestreams`, {
      query,
      ...options,
    });
  }

  /**
   * Returns livestream analytics for the specified time range.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.livestreams.getLivestreamAnalyticsComplete(
   *     '14a396e7-ca44-4937-bf1f-050a69118543',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  getLivestreamAnalyticsComplete(
    appID: string,
    params: LivestreamGetLivestreamAnalyticsCompleteParams,
    options?: RequestOptions,
  ): APIPromise<LivestreamGetLivestreamAnalyticsCompleteResponse> {
    const { account_id, ...query } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${appID}/analytics/livestreams/overall`,
      { query, ...options },
    );
  }

  /**
   * Returns day-wise livestream analytics for the specified time range.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.livestreams.getLivestreamAnalyticsDaywise(
   *     '14a396e7-ca44-4937-bf1f-050a69118543',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  getLivestreamAnalyticsDaywise(
    appID: string,
    params: LivestreamGetLivestreamAnalyticsDaywiseParams,
    options?: RequestOptions,
  ): APIPromise<LivestreamGetLivestreamAnalyticsDaywiseResponse> {
    const { account_id, ...query } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${appID}/analytics/livestreams/daywise`,
      { query, ...options },
    );
  }

  /**
   * Returns livestream session details for the given meeting ID. Retreive the
   * meeting ID using the `Create a meeting` API.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.livestreams.getLivestreamSessionDetailsForMeeting(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  getLivestreamSessionDetailsForMeeting(
    meetingID: string,
    params: LivestreamGetLivestreamSessionDetailsForMeetingParams,
    options?: RequestOptions,
  ): APIPromise<LivestreamGetLivestreamSessionDetailsForMeetingResponse> {
    const { account_id, app_id, ...query } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}/livestream`,
      { query, ...options },
    );
  }

  /**
   * Returns livestream session details for the given livestream session ID. Retrieve
   * the `livestream_session_id`using the
   * `Fetch livestream session details using a session ID` API.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.livestreams.getLivestreamSessionDetailsForSessionID(
   *     'livestream-session-id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  getLivestreamSessionDetailsForSessionID(
    livestreamSessionID: string,
    params: LivestreamGetLivestreamSessionDetailsForSessionIDParams,
    options?: RequestOptions,
  ): APIPromise<LivestreamGetLivestreamSessionDetailsForSessionIDResponse> {
    const { account_id, app_id } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${app_id}/livestreams/sessions/${livestreamSessionID}`,
      options,
    );
  }

  /**
   * Returns details of a livestream with sessions for the given livestream ID.
   * Retreive the livestream ID using the `Start livestreaming a meeting` API.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.livestreams.getLivestreamSessionForLivestreamID(
   *     'livestream_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  getLivestreamSessionForLivestreamID(
    livestreamID: string,
    params: LivestreamGetLivestreamSessionForLivestreamIDParams,
    options?: RequestOptions,
  ): APIPromise<LivestreamGetLivestreamSessionForLivestreamIDResponse> {
    const { account_id, app_id, ...query } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${app_id}/livestreams/${livestreamID}`,
      { query, ...options },
    );
  }

  /**
   * Returns livestream session details for the given session ID. Retreive the
   * session ID using the `Fetch all sessions of an App` API.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.livestreams.getLivestreamSessionsForSession(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  getLivestreamSessionsForSession(
    sessionID: string,
    params: LivestreamGetLivestreamSessionsForSessionParams,
    options?: RequestOptions,
  ): APIPromise<LivestreamGetLivestreamSessionsForSessionResponse> {
    const { account_id, app_id, ...query } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${app_id}/sessions/${sessionID}/livestream-sessions`,
      { query, ...options },
    );
  }

  /**
   * Returns details of all active livestreams for the given meeting ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.livestreams.getMeetingActiveLivestreams(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  getMeetingActiveLivestreams(
    meetingID: string,
    params: LivestreamGetMeetingActiveLivestreamsParams,
    options?: RequestOptions,
  ): APIPromise<LivestreamGetMeetingActiveLivestreamsResponse> {
    const { account_id, app_id } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}/active-livestream`,
      options,
    );
  }

  /**
   * Returns day-wise session and recording analytics data of an App for the
   * specified time range start_date to end_date. If start_date and end_date are not
   * provided, the default time range is set from 30 days ago to the current date.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.livestreams.getOrgAnalytics(
   *     '14a396e7-ca44-4937-bf1f-050a69118543',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  getOrgAnalytics(
    appID: string,
    params: LivestreamGetOrgAnalyticsParams,
    options?: RequestOptions,
  ): APIPromise<LivestreamGetOrgAnalyticsResponse> {
    const { account_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/realtime/kit/${appID}/analytics/daywise`, {
      query,
      ...options,
    });
  }

  /**
   * Starts livestream of a meeting associated with the given meeting ID. Retreive
   * the meeting ID using the `Create a meeting` API.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.livestreams.startLivestreamingAMeeting(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       name: 'prdmmp-xhycsl',
   *     },
   *   );
   * ```
   */
  startLivestreamingAMeeting(
    meetingID: string,
    params: LivestreamStartLivestreamingAMeetingParams,
    options?: RequestOptions,
  ): APIPromise<LivestreamStartLivestreamingAMeetingResponse> {
    const { account_id, app_id, ...body } = params;
    return this._client.post(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}/livestreams`,
      { body, ...options },
    );
  }

  /**
   * Stops the active livestream of a meeting associated with the given meeting ID.
   * Retreive the meeting ID using the `Create a meeting` API.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.livestreams.stopLivestreamingAMeeting(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  stopLivestreamingAMeeting(
    meetingID: string,
    params: LivestreamStopLivestreamingAMeetingParams,
    options?: RequestOptions,
  ): APIPromise<LivestreamStopLivestreamingAMeetingResponse> {
    const { account_id, app_id } = params;
    return this._client.post(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}/active-livestream/stop`,
      options,
    );
  }
}
export class Livestreams extends BaseLivestreams {}

export interface LivestreamGetActiveLivestreamsForLivestreamIDResponse {
  data: LivestreamGetActiveLivestreamsForLivestreamIDResponse.Data;

  success: boolean;
}

export namespace LivestreamGetActiveLivestreamsForLivestreamIDResponse {
  export interface Data {
    livestream: Data.Livestream;

    session: Data.Session;
  }

  export namespace Data {
    export interface Livestream {
      /**
       * ID of the livestream.
       */
      id: string;

      /**
       * Timestamp the livestream was created at, in ISO format.
       */
      created_at: string;

      /**
       * Specifies if the livestream is disabled.
       */
      disabled: boolean;

      /**
       * ID of the underlying Cloudflare Stream live input.
       */
      external_id: string;

      /**
       * The server URL to which the RTMP encoder sends the video and audio data.
       */
      ingest_server: string;

      /**
       * Specifies if the livestream is ingested manually by an RTMP encoder.
       */
      manual_ingest: boolean;

      /**
       * ID of the meeting being livestreamed, if any.
       */
      meeting_id: string | null;

      /**
       * Name of the livestream.
       */
      name: string | null;

      /**
       * The web address that viewers can use to watch the livestream.
       */
      playback_url: string;

      /**
       * Status of the livestream.
       */
      status: 'LIVE' | 'IDLE' | 'ERRORED' | 'INVOKED' | 'METRICS_READY';

      /**
       * Unique key for accessing each livestream. Empty if the livestream is disabled.
       */
      stream_key: string;

      /**
       * Timestamp the livestream was last updated at, in ISO format.
       */
      updated_at: string;
    }

    export interface Session {
      /**
       * ID of the livestream session.
       */
      id: string;

      /**
       * Timestamp the livestream session was created at, in ISO format.
       */
      created_at: string;

      /**
       * Error message, if the livestream session failed.
       */
      err_message: string | null;

      /**
       * The time duration for which the input was given or the meeting was streamed.
       */
      ingest_seconds: number;

      /**
       * Timestamp the livestream session was invoked at, in ISO format.
       */
      invoked_time: string | null;

      /**
       * ID of the livestream.
       */
      livestream_id: string;

      /**
       * Timestamp the livestream session started at, in ISO format.
       */
      started_time: string | null;

      /**
       * Timestamp the livestream session stopped at, in ISO format.
       */
      stopped_time: string | null;

      /**
       * Timestamp the livestream session was last updated at, in ISO format.
       */
      updated_at: string;

      /**
       * The total view time for which the viewers watched the stream.
       */
      viewer_seconds: number;
    }
  }
}

export interface LivestreamGetAllLivestreamsResponse {
  data: Array<LivestreamGetAllLivestreamsResponse.Data>;

  paging: LivestreamGetAllLivestreamsResponse.Paging;

  success: boolean;
}

export namespace LivestreamGetAllLivestreamsResponse {
  export interface Data {
    /**
     * ID of the livestream.
     */
    id: string;

    /**
     * Timestamp the livestream was created at, in ISO format.
     */
    created_at: string;

    /**
     * Specifies if the livestream is disabled.
     */
    disabled: boolean;

    /**
     * ID of the underlying Cloudflare Stream live input.
     */
    external_id: string;

    /**
     * The server URL to which the RTMP encoder sends the video and audio data.
     */
    ingest_server: string;

    /**
     * Specifies if the livestream is ingested manually by an RTMP encoder.
     */
    manual_ingest: boolean;

    /**
     * ID of the meeting being livestreamed, if any.
     */
    meeting_id: string | null;

    /**
     * Name of the livestream.
     */
    name: string | null;

    /**
     * The web address that viewers can use to watch the livestream.
     */
    playback_url: string;

    /**
     * Status of the livestream.
     */
    status: 'LIVE' | 'IDLE' | 'ERRORED' | 'INVOKED' | 'METRICS_READY';

    /**
     * Unique key for accessing each livestream. Empty if the livestream is disabled.
     */
    stream_key: string;

    /**
     * Timestamp the livestream was last updated at, in ISO format.
     */
    updated_at: string;
  }

  export interface Paging {
    end_offset: number;

    start_offset: number;

    total_count: number;
  }
}

export interface LivestreamGetLivestreamAnalyticsCompleteResponse {
  data?: LivestreamGetLivestreamAnalyticsCompleteResponse.Data;

  success?: boolean;
}

export namespace LivestreamGetLivestreamAnalyticsCompleteResponse {
  export interface Data {
    /**
     * Count of total livestreams.
     */
    count?: number;

    /**
     * Total time duration for which the input was given or the meeting was streamed.
     */
    total_ingest_seconds?: number;

    /**
     * Total view time for which the viewers watched the stream.
     */
    total_viewer_seconds?: number;
  }
}

export interface LivestreamGetLivestreamAnalyticsDaywiseResponse {
  data?: Array<LivestreamGetLivestreamAnalyticsDaywiseResponse.Data>;

  success?: boolean;
}

export namespace LivestreamGetLivestreamAnalyticsDaywiseResponse {
  export interface Data {
    /**
     * Count of total livestream sessions.
     */
    count?: number;

    /**
     * Analytics date.
     */
    date?: string | null;

    /**
     * Total time duration for which the input was given or the meeting was streamed.
     */
    total_ingest_seconds?: number;

    /**
     * Total view time for which the viewers watched the stream.
     */
    total_viewer_seconds?: number;
  }
}

export interface LivestreamGetLivestreamSessionDetailsForMeetingResponse {
  data: LivestreamGetLivestreamSessionDetailsForMeetingResponse.Data;

  success: boolean;
}

export namespace LivestreamGetLivestreamSessionDetailsForMeetingResponse {
  export interface Data {
    data: Data.Data;

    paging: Data.Paging;
  }

  export namespace Data {
    export interface Data {
      livestream: Data.Livestream;

      sessions: Array<Data.Session>;
    }

    export namespace Data {
      export interface Livestream {
        /**
         * ID of the livestream.
         */
        id: string;

        /**
         * Timestamp the livestream was created at, in ISO format.
         */
        created_at: string;

        /**
         * Specifies if the livestream is disabled.
         */
        disabled: boolean;

        /**
         * ID of the underlying Cloudflare Stream live input.
         */
        external_id: string;

        /**
         * The server URL to which the RTMP encoder sends the video and audio data.
         */
        ingest_server: string;

        /**
         * Specifies if the livestream is ingested manually by an RTMP encoder.
         */
        manual_ingest: boolean;

        /**
         * ID of the meeting being livestreamed, if any.
         */
        meeting_id: string | null;

        /**
         * Name of the livestream.
         */
        name: string | null;

        /**
         * The web address that viewers can use to watch the livestream.
         */
        playback_url: string;

        /**
         * Status of the livestream.
         */
        status: 'LIVE' | 'IDLE' | 'ERRORED' | 'INVOKED' | 'METRICS_READY';

        /**
         * Unique key for accessing each livestream. Empty if the livestream is disabled.
         */
        stream_key: string;

        /**
         * Timestamp the livestream was last updated at, in ISO format.
         */
        updated_at: string;
      }

      export interface Session {
        /**
         * ID of the livestream session.
         */
        id: string;

        /**
         * Timestamp the livestream session was created at, in ISO format.
         */
        created_at: string;

        /**
         * Error message, if the livestream session failed.
         */
        err_message: string | null;

        /**
         * The time duration for which the input was given or the meeting was streamed.
         */
        ingest_seconds: number;

        /**
         * Timestamp the livestream session was invoked at, in ISO format.
         */
        invoked_time: string | null;

        /**
         * ID of the livestream.
         */
        livestream_id: string;

        /**
         * Timestamp the livestream session started at, in ISO format.
         */
        started_time: string | null;

        /**
         * Timestamp the livestream session stopped at, in ISO format.
         */
        stopped_time: string | null;

        /**
         * Timestamp the livestream session was last updated at, in ISO format.
         */
        updated_at: string;

        /**
         * The total view time for which the viewers watched the stream.
         */
        viewer_seconds: number;
      }
    }

    export interface Paging {
      end_offset: number;

      start_offset: number;

      total_count: number;
    }
  }
}

export interface LivestreamGetLivestreamSessionDetailsForSessionIDResponse {
  data: LivestreamGetLivestreamSessionDetailsForSessionIDResponse.Data;

  success: boolean;
}

export namespace LivestreamGetLivestreamSessionDetailsForSessionIDResponse {
  export interface Data {
    /**
     * ID of the livestream session.
     */
    id: string;

    /**
     * Timestamp the livestream session was created at, in ISO format.
     */
    created_at: string;

    /**
     * Error message, if the livestream session failed.
     */
    err_message: string | null;

    /**
     * The time duration for which the input was given or the meeting was streamed.
     */
    ingest_seconds: number;

    /**
     * Timestamp the livestream session was invoked at, in ISO format.
     */
    invoked_time: string | null;

    /**
     * ID of the livestream.
     */
    livestream_id: string;

    /**
     * Timestamp the livestream session started at, in ISO format.
     */
    started_time: string | null;

    /**
     * Timestamp the livestream session stopped at, in ISO format.
     */
    stopped_time: string | null;

    /**
     * Timestamp the livestream session was last updated at, in ISO format.
     */
    updated_at: string;

    /**
     * The total view time for which the viewers watched the stream.
     */
    viewer_seconds: number;
  }
}

export interface LivestreamGetLivestreamSessionForLivestreamIDResponse {
  data: LivestreamGetLivestreamSessionForLivestreamIDResponse.Data;

  paging: LivestreamGetLivestreamSessionForLivestreamIDResponse.Paging;

  success: boolean;
}

export namespace LivestreamGetLivestreamSessionForLivestreamIDResponse {
  export interface Data {
    livestream: Data.Livestream;

    sessions: Array<Data.Session>;
  }

  export namespace Data {
    export interface Livestream {
      /**
       * ID of the livestream.
       */
      id: string;

      /**
       * Timestamp the livestream was created at, in ISO format.
       */
      created_at: string;

      /**
       * Specifies if the livestream is disabled.
       */
      disabled: boolean;

      /**
       * ID of the underlying Cloudflare Stream live input.
       */
      external_id: string;

      /**
       * The server URL to which the RTMP encoder sends the video and audio data.
       */
      ingest_server: string;

      /**
       * Specifies if the livestream is ingested manually by an RTMP encoder.
       */
      manual_ingest: boolean;

      /**
       * ID of the meeting being livestreamed, if any.
       */
      meeting_id: string | null;

      /**
       * Name of the livestream.
       */
      name: string | null;

      /**
       * The web address that viewers can use to watch the livestream.
       */
      playback_url: string;

      /**
       * Status of the livestream.
       */
      status: 'LIVE' | 'IDLE' | 'ERRORED' | 'INVOKED' | 'METRICS_READY';

      /**
       * Unique key for accessing each livestream. Empty if the livestream is disabled.
       */
      stream_key: string;

      /**
       * Timestamp the livestream was last updated at, in ISO format.
       */
      updated_at: string;
    }

    export interface Session {
      /**
       * ID of the livestream session.
       */
      id: string;

      /**
       * Timestamp the livestream session was created at, in ISO format.
       */
      created_at: string;

      /**
       * Error message, if the livestream session failed.
       */
      err_message: string | null;

      /**
       * The time duration for which the input was given or the meeting was streamed.
       */
      ingest_seconds: number;

      /**
       * Timestamp the livestream session was invoked at, in ISO format.
       */
      invoked_time: string | null;

      /**
       * ID of the livestream.
       */
      livestream_id: string;

      /**
       * Timestamp the livestream session started at, in ISO format.
       */
      started_time: string | null;

      /**
       * Timestamp the livestream session stopped at, in ISO format.
       */
      stopped_time: string | null;

      /**
       * Timestamp the livestream session was last updated at, in ISO format.
       */
      updated_at: string;

      /**
       * The total view time for which the viewers watched the stream.
       */
      viewer_seconds: number;
    }
  }

  export interface Paging {
    end_offset: number;

    start_offset: number;

    total_count: number;
  }
}

export interface LivestreamGetLivestreamSessionsForSessionResponse {
  data: LivestreamGetLivestreamSessionsForSessionResponse.Data;

  success: boolean;
}

export namespace LivestreamGetLivestreamSessionsForSessionResponse {
  export interface Data {
    data: Array<Data.Data>;

    paging: Data.Paging;
  }

  export namespace Data {
    export interface Data {
      /**
       * ID of the livestream session.
       */
      id: string;

      /**
       * Timestamp the livestream session was created at, in ISO format.
       */
      created_at: string;

      /**
       * Error message, if the livestream session failed.
       */
      err_message: string | null;

      /**
       * The time duration for which the input was given or the meeting was streamed.
       */
      ingest_seconds: number;

      /**
       * Timestamp the livestream session was invoked at, in ISO format.
       */
      invoked_time: string | null;

      /**
       * ID of the livestream.
       */
      livestream_id: string;

      /**
       * Timestamp the livestream session started at, in ISO format.
       */
      started_time: string | null;

      /**
       * Timestamp the livestream session stopped at, in ISO format.
       */
      stopped_time: string | null;

      /**
       * Timestamp the livestream session was last updated at, in ISO format.
       */
      updated_at: string;

      /**
       * The total view time for which the viewers watched the stream.
       */
      viewer_seconds: number;
    }

    export interface Paging {
      end_offset: number;

      start_offset: number;

      total_count: number;
    }
  }
}

export interface LivestreamGetMeetingActiveLivestreamsResponse {
  data: LivestreamGetMeetingActiveLivestreamsResponse.Data;

  success: boolean;
}

export namespace LivestreamGetMeetingActiveLivestreamsResponse {
  export interface Data {
    /**
     * ID of the livestream.
     */
    id: string;

    /**
     * Timestamp the livestream was created at, in ISO format.
     */
    created_at: string;

    /**
     * Specifies if the livestream is disabled.
     */
    disabled: boolean;

    /**
     * ID of the underlying Cloudflare Stream live input.
     */
    external_id: string;

    /**
     * The server URL to which the RTMP encoder sends the video and audio data.
     */
    ingest_server: string;

    /**
     * Specifies if the livestream is ingested manually by an RTMP encoder.
     */
    manual_ingest: boolean;

    /**
     * ID of the meeting being livestreamed, if any.
     */
    meeting_id: string | null;

    /**
     * Name of the livestream.
     */
    name: string | null;

    /**
     * The web address that viewers can use to watch the livestream.
     */
    playback_url: string;

    /**
     * Status of the livestream.
     */
    status: 'LIVE' | 'IDLE' | 'ERRORED' | 'INVOKED' | 'METRICS_READY';

    /**
     * Unique key for accessing each livestream. Empty if the livestream is disabled.
     */
    stream_key: string;

    /**
     * Timestamp the livestream was last updated at, in ISO format.
     */
    updated_at: string;
  }
}

export interface LivestreamGetOrgAnalyticsResponse {
  data?: LivestreamGetOrgAnalyticsResponse.Data;

  success?: boolean;
}

export namespace LivestreamGetOrgAnalyticsResponse {
  export interface Data {
    /**
     * Recording statistics of an App during the range specified
     */
    recording_stats?: Data.RecordingStats;

    /**
     * Session statistics of an App during the range specified
     */
    session_stats?: Data.SessionStats;
  }

  export namespace Data {
    /**
     * Recording statistics of an App during the range specified
     */
    export interface RecordingStats {
      /**
       * Day wise recording stats
       */
      day_stats?: Array<RecordingStats.DayStat>;

      /**
       * Total number of recordings during the range specified
       */
      recording_count?: number;

      /**
       * Total recording minutes during the range specified
       */
      recording_minutes_consumed?: number;
    }

    export namespace RecordingStats {
      export interface DayStat {
        day?: string;

        /**
         * Total recording minutes for a specific day
         */
        total_recording_minutes?: number;

        /**
         * Total number of recordings for a specific day
         */
        total_recordings?: number;
      }
    }

    /**
     * Session statistics of an App during the range specified
     */
    export interface SessionStats {
      /**
       * Day wise session stats
       */
      day_stats?: Array<SessionStats.DayStat>;

      /**
       * Total number of sessions during the range specified
       */
      sessions_count?: number;

      /**
       * Total session minutes during the range specified
       */
      sessions_minutes_consumed?: number;
    }

    export namespace SessionStats {
      export interface DayStat {
        day?: string;

        /**
         * Total session minutes for a specific day
         */
        total_session_minutes?: number;

        /**
         * Total number of sessions for a specific day
         */
        total_sessions?: number;
      }
    }
  }
}

export interface LivestreamStartLivestreamingAMeetingResponse {
  data: LivestreamStartLivestreamingAMeetingResponse.Data;

  success: boolean;
}

export namespace LivestreamStartLivestreamingAMeetingResponse {
  export interface Data {
    /**
     * ID of the livestream.
     */
    id: string;

    /**
     * The server URL to which the RTMP encoder sends the video and audio data.
     */
    ingest_server: string;

    /**
     * ID of the meeting being livestreamed, if any.
     */
    meeting_id: string | null;

    /**
     * Name of the livestream.
     */
    name: string | null;

    /**
     * The web address that viewers can use to watch the livestream.
     */
    playback_url: string;

    /**
     * Status of the livestream.
     */
    status: 'LIVE' | 'IDLE' | 'ERRORED' | 'INVOKED' | 'METRICS_READY';

    /**
     * Unique key for accessing each livestream. Empty if the livestream is disabled.
     */
    stream_key: string;
  }
}

export interface LivestreamStopLivestreamingAMeetingResponse {
  data?: LivestreamStopLivestreamingAMeetingResponse.Data;

  success?: boolean;
}

export namespace LivestreamStopLivestreamingAMeetingResponse {
  export interface Data {
    message?: string;
  }
}

export interface LivestreamGetActiveLivestreamsForLivestreamIDParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;
}

export interface LivestreamGetAllLivestreamsParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Query param: Specify the end time range in ISO format to access the live stream.
   */
  end_time?: string;

  /**
   * Query param: Exclude the RealtimeKit meetings that are livestreamed.
   */
  exclude_meetings?: boolean;

  /**
   * Query param: The page number from which you want your page search results to be
   * displayed.
   */
  page_no?: number;

  /**
   * Query param: Number of results per page.
   */
  per_page?: number;

  /**
   * Query param: Specifies the sorting order for the results.
   */
  sort_order?: 'ASC' | 'DSC';

  /**
   * Query param: Specify the start time range in ISO format to access the live
   * stream.
   */
  start_time?: string;

  /**
   * Query param: Specifies the status of the operation.
   */
  status?: 'LIVE' | 'IDLE' | 'ERRORED' | 'INVOKED';
}

export interface LivestreamGetLivestreamAnalyticsCompleteParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Query param: Specify the end time as a Unix timestamp in seconds to access the
   * livestream analytics.
   */
  end_time?: number;

  /**
   * Query param: Optional filters for livestream analytics.
   */
  filters?: string;

  /**
   * Query param: Specify the start time as a Unix timestamp in seconds to access the
   * livestream analytics.
   */
  start_time?: number;
}

export interface LivestreamGetLivestreamAnalyticsDaywiseParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Query param: Specify the end time as a Unix timestamp in seconds to access the
   * livestream analytics.
   */
  end_time?: number;

  /**
   * Query param: Optional filters for livestream analytics.
   */
  filters?: string;

  /**
   * Query param: Specify the start time as a Unix timestamp in seconds to access the
   * livestream analytics.
   */
  start_time?: number;
}

export interface LivestreamGetLivestreamSessionDetailsForMeetingParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Query param: The page number from which you want your page search results to be
   * displayed.
   */
  page_no?: number;

  /**
   * Query param: Number of results per page.
   */
  per_page?: number;
}

export interface LivestreamGetLivestreamSessionDetailsForSessionIDParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;
}

export interface LivestreamGetLivestreamSessionForLivestreamIDParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Query param: The page number from which you want your page search results to be
   * displayed.
   */
  page_no?: number;

  /**
   * Query param: Number of results per page.
   */
  per_page?: number;
}

export interface LivestreamGetLivestreamSessionsForSessionParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Query param: The page number from which you want your page search results to be
   * displayed.
   */
  page_no?: number;

  /**
   * Query param: Number of results per page.
   */
  per_page?: number;
}

export interface LivestreamGetMeetingActiveLivestreamsParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;
}

export interface LivestreamGetOrgAnalyticsParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Query param: end date in YYYY-MM-DD format
   */
  end_date?: string;

  /**
   * Query param: start date in YYYY-MM-DD format
   */
  start_date?: string;
}

export interface LivestreamStartLivestreamingAMeetingParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Body param
   */
  name?: string | null;

  /**
   * Body param
   */
  video_config?: LivestreamStartLivestreamingAMeetingParams.VideoConfig;
}

export namespace LivestreamStartLivestreamingAMeetingParams {
  export interface VideoConfig {
    /**
     * Height of the livestreaming video in pixels
     */
    height?: number;

    /**
     * Width of the livestreaming video in pixels
     */
    width?: number;
  }
}

export interface LivestreamStopLivestreamingAMeetingParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;
}

export declare namespace Livestreams {
  export {
    type LivestreamGetActiveLivestreamsForLivestreamIDResponse as LivestreamGetActiveLivestreamsForLivestreamIDResponse,
    type LivestreamGetAllLivestreamsResponse as LivestreamGetAllLivestreamsResponse,
    type LivestreamGetLivestreamAnalyticsCompleteResponse as LivestreamGetLivestreamAnalyticsCompleteResponse,
    type LivestreamGetLivestreamAnalyticsDaywiseResponse as LivestreamGetLivestreamAnalyticsDaywiseResponse,
    type LivestreamGetLivestreamSessionDetailsForMeetingResponse as LivestreamGetLivestreamSessionDetailsForMeetingResponse,
    type LivestreamGetLivestreamSessionDetailsForSessionIDResponse as LivestreamGetLivestreamSessionDetailsForSessionIDResponse,
    type LivestreamGetLivestreamSessionForLivestreamIDResponse as LivestreamGetLivestreamSessionForLivestreamIDResponse,
    type LivestreamGetLivestreamSessionsForSessionResponse as LivestreamGetLivestreamSessionsForSessionResponse,
    type LivestreamGetMeetingActiveLivestreamsResponse as LivestreamGetMeetingActiveLivestreamsResponse,
    type LivestreamGetOrgAnalyticsResponse as LivestreamGetOrgAnalyticsResponse,
    type LivestreamStartLivestreamingAMeetingResponse as LivestreamStartLivestreamingAMeetingResponse,
    type LivestreamStopLivestreamingAMeetingResponse as LivestreamStopLivestreamingAMeetingResponse,
    type LivestreamGetActiveLivestreamsForLivestreamIDParams as LivestreamGetActiveLivestreamsForLivestreamIDParams,
    type LivestreamGetAllLivestreamsParams as LivestreamGetAllLivestreamsParams,
    type LivestreamGetLivestreamAnalyticsCompleteParams as LivestreamGetLivestreamAnalyticsCompleteParams,
    type LivestreamGetLivestreamAnalyticsDaywiseParams as LivestreamGetLivestreamAnalyticsDaywiseParams,
    type LivestreamGetLivestreamSessionDetailsForMeetingParams as LivestreamGetLivestreamSessionDetailsForMeetingParams,
    type LivestreamGetLivestreamSessionDetailsForSessionIDParams as LivestreamGetLivestreamSessionDetailsForSessionIDParams,
    type LivestreamGetLivestreamSessionForLivestreamIDParams as LivestreamGetLivestreamSessionForLivestreamIDParams,
    type LivestreamGetLivestreamSessionsForSessionParams as LivestreamGetLivestreamSessionsForSessionParams,
    type LivestreamGetMeetingActiveLivestreamsParams as LivestreamGetMeetingActiveLivestreamsParams,
    type LivestreamGetOrgAnalyticsParams as LivestreamGetOrgAnalyticsParams,
    type LivestreamStartLivestreamingAMeetingParams as LivestreamStartLivestreamingAMeetingParams,
    type LivestreamStopLivestreamingAMeetingParams as LivestreamStopLivestreamingAMeetingParams,
  };
}
