// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseRecordings extends APIResource {
  static override readonly _key: readonly ['realtimeKit', 'recordings'] = Object.freeze([
    'realtimeKit',
    'recordings',
  ] as const);

  /**
   * Returns the active recording details for the given meeting ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.recordings.getActiveRecordings(
   *     'meeting_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  getActiveRecordings(
    meetingID: string,
    params: RecordingGetActiveRecordingsParams,
    options?: RequestOptions,
  ): APIPromise<RecordingGetActiveRecordingsResponse> {
    const { account_id, app_id } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${app_id}/recordings/active-recording/${meetingID}`,
      options,
    );
  }

  /**
   * Returns details of a recording for the given recording ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.recordings.getOneRecording(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  getOneRecording(
    recordingID: string,
    params: RecordingGetOneRecordingParams,
    options?: RequestOptions,
  ): APIPromise<RecordingGetOneRecordingResponse> {
    const { account_id, app_id } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${app_id}/recordings/${recordingID}`,
      options,
    );
  }

  /**
   * Returns all recordings for an App. If the `meeting_id` parameter is passed,
   * returns all recordings for the given meeting ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.recordings.getRecordings(
   *     '14a396e7-ca44-4937-bf1f-050a69118543',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  getRecordings(
    appID: string,
    params: RecordingGetRecordingsParams,
    options?: RequestOptions,
  ): APIPromise<RecordingGetRecordingsResponse> {
    const { account_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/realtime/kit/${appID}/recordings`, {
      query,
      ...options,
    });
  }

  /**
   * Pause/Resume/Stop a given recording ID. A recording can stay paused for a
   * maximum of 12 hours. After that, it automatically resumes and finishes.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.recordings.pauseResumeStopRecording(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       action: 'stop',
   *     },
   *   );
   * ```
   */
  pauseResumeStopRecording(
    recordingID: string,
    params: RecordingPauseResumeStopRecordingParams,
    options?: RequestOptions,
  ): APIPromise<RecordingPauseResumeStopRecordingResponse> {
    const { account_id, app_id, ...body } = params;
    return this._client.put(path`/accounts/${account_id}/realtime/kit/${app_id}/recordings/${recordingID}`, {
      body,
      ...options,
    });
  }

  /**
   * Starts recording a meeting. The meeting can be started by an App admin directly,
   * or a participant with permissions to start a recording, based on the type of
   * authorization used.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.recordings.startRecordings(
   *     '14a396e7-ca44-4937-bf1f-050a69118543',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       meeting_id: '97440c6a-140b-40a9-9499-b23fd7a3868a',
   *       audio_config: {
   *         channel: 'stereo',
   *         codec: 'AAC',
   *         export_file: true,
   *       },
   *       file_name_prefix: 'string',
   *       interactive_config: { type: 'ID3' },
   *       max_seconds: 60,
   *       realtimekit_bucket_config: { enabled: true },
   *       video_config: {
   *         codec: 'H264',
   *         export_file: true,
   *         height: 720,
   *         watermark: {
   *           position: 'left top',
   *           size: { height: 1, width: 1 },
   *           url: 'http://example.com',
   *         },
   *         width: 1280,
   *       },
   *     },
   *   );
   * ```
   */
  startRecordings(
    appID: string,
    params: RecordingStartRecordingsParams,
    options?: RequestOptions,
  ): APIPromise<RecordingStartRecordingsResponse> {
    const { account_id, ...body } = params;
    return this._client.post(path`/accounts/${account_id}/realtime/kit/${appID}/recordings`, {
      body,
      ...options,
    });
  }

  /**
   * Starts track recording for a meeting. Track recording currently records separate
   * participant audio tracks as WebM files in the RealtimeKit bucket. Video track
   * recording is in development. For more information, refer to
   * [Track recording](/realtime/realtimekit/recording-guide/track-recording/).
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.recordings.startTrackRecording(
   *     '14a396e7-ca44-4937-bf1f-050a69118543',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       meeting_id: '97440c6a-140b-40a9-9499-b23fd7a3868a',
   *     },
   *   );
   * ```
   */
  startTrackRecording(
    appID: string,
    params: RecordingStartTrackRecordingParams,
    options?: RequestOptions,
  ): APIPromise<RecordingStartTrackRecordingResponse> {
    const { account_id, ...body } = params;
    return this._client.post(path`/accounts/${account_id}/realtime/kit/${appID}/recordings/track`, {
      body,
      ...options,
    });
  }
}
export class Recordings extends BaseRecordings {}

export interface RecordingGetActiveRecordingsResponse {
  /**
   * Data returned by the operation
   */
  data: RecordingGetActiveRecordingsResponse.Data;

  /**
   * Success status of the operation
   */
  success: boolean;
}

export namespace RecordingGetActiveRecordingsResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
    /**
     * ID of the recording
     */
    id: string;

    /**
     * If the audio_config is passed, the URL for downloading the audio recording is
     * returned.
     */
    audio_download_url: string | null;

    /**
     * URL where the recording can be downloaded.
     */
    download_url: string | null;

    /**
     * Timestamp when the download URL expires.
     */
    download_url_expiry: string | null;

    /**
     * File size of the recording, in bytes.
     */
    file_size: number | null;

    /**
     * Timestamp when this recording was invoked.
     */
    invoked_time: string;

    /**
     * File name of the recording.
     */
    output_file_name: string;

    /**
     * ID of the meeting session this recording is for.
     */
    session_id: string | null;

    /**
     * Timestamp when this recording actually started after being invoked. Usually a
     * few seconds after `invoked_time`.
     */
    started_time: string | null;

    /**
     * Current status of the recording.
     */
    status: 'INVOKED' | 'RECORDING' | 'UPLOADING' | 'UPLOADED' | 'ERRORED' | 'PAUSED';

    /**
     * Timestamp when this recording was stopped. Optional; is present only when the
     * recording has actually been stopped.
     */
    stopped_time: string | null;

    /**
     * Total recording time in seconds.
     */
    recording_duration?: number;
  }
}

export interface RecordingGetOneRecordingResponse {
  /**
   * Success status of the operation
   */
  success: boolean;

  /**
   * Data returned by the operation
   */
  data?: RecordingGetOneRecordingResponse.Data;
}

export namespace RecordingGetOneRecordingResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
    /**
     * ID of the recording
     */
    id: string;

    /**
     * If the audio_config is passed, the URL for downloading the audio recording is
     * returned.
     */
    audio_download_url: string | null;

    /**
     * URL where the recording can be downloaded.
     */
    download_url: string | null;

    /**
     * Timestamp when the download URL expires.
     */
    download_url_expiry: string | null;

    /**
     * File size of the recording, in bytes.
     */
    file_size: number | null;

    /**
     * Timestamp when this recording was invoked.
     */
    invoked_time: string;

    /**
     * File name of the recording.
     */
    output_file_name: string;

    /**
     * ID of the meeting session this recording is for.
     */
    session_id: string | null;

    /**
     * Timestamp when this recording actually started after being invoked. Usually a
     * few seconds after `invoked_time`.
     */
    started_time: string | null;

    /**
     * Current status of the recording.
     */
    status: 'INVOKED' | 'RECORDING' | 'UPLOADING' | 'UPLOADED' | 'ERRORED' | 'PAUSED';

    /**
     * Timestamp when this recording was stopped. Optional; is present only when the
     * recording has actually been stopped.
     */
    stopped_time: string | null;

    /**
     * Total recording time in seconds.
     */
    recording_duration?: number;

    start_reason?: Data.StartReason;

    stop_reason?: Data.StopReason;

    storage_config?:
      | Data.UnionMember0
      | Data.UnionMember1
      | Data.UnionMember2
      | Data.UnionMember3
      | Data.UnionMember4
      | Data.UnionMember5
      | null;
  }

  export namespace Data {
    export interface StartReason {
      caller?: StartReason.Caller;

      /**
       * Specifies if the recording was started using the "Start a Recording"API or using
       * the parameter RECORD_ON_START in the "Create a meeting" API.
       *
       * If the recording is initiated using the "RECORD_ON_START" parameter, the user
       * details will not be populated.
       */
      reason?: 'API_CALL' | 'RECORD_ON_START';
    }

    export namespace StartReason {
      export interface Caller {
        /**
         * Name of the user who started the recording.
         */
        name?: string;

        /**
         * The type can be an App or a user. If the type is `user`, then only the `user_Id`
         * and `name` are returned.
         */
        type?: 'ORGANIZATION' | 'USER';

        /**
         * The user ID of the person who started the recording.
         */
        user_Id?: string;
      }
    }

    export interface StopReason {
      caller?: StopReason.Caller;

      /**
       * Specifies the reason why the recording stopped.
       */
      reason?: 'API_CALL' | 'INTERNAL_ERROR' | 'ALL_PEERS_LEFT';
    }

    export namespace StopReason {
      export interface Caller {
        /**
         * Name of the user who stopped the recording.
         */
        name?: string;

        /**
         * The type can be an App or a user. If the type is `user`, then only the `user_Id`
         * and `name` are returned.
         */
        type?: 'ORGANIZATION' | 'USER';

        /**
         * The user ID of the person who stopped the recording.
         */
        user_Id?: string;
      }
    }

    export interface UnionMember0 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      type?: 'gcs';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember1 {
      access_key: unknown;

      region: unknown;

      secret: unknown;

      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      type?: 'aws';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember2 {
      access_key: unknown;

      region: unknown;

      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      type?: 'azure' | 'digitalocean';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember3 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      auth_method?: 'KEY';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      /**
       * Type of storage media.
       */
      type?: 'aws' | 'azure' | 'digitalocean' | 'gcs' | 'sftp' | 'cloudflare';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember4 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      auth_method?: 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      /**
       * Type of storage media.
       */
      type?: 'aws' | 'azure' | 'digitalocean' | 'gcs' | 'sftp' | 'cloudflare';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember5 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      type?: 'cloudflare';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }
  }
}

export interface RecordingGetRecordingsResponse {
  data: Array<RecordingGetRecordingsResponse.Data>;

  paging: RecordingGetRecordingsResponse.Paging;

  success: boolean;
}

export namespace RecordingGetRecordingsResponse {
  export interface Data {
    /**
     * ID of the recording
     */
    id: string;

    /**
     * If the audio_config is passed, the URL for downloading the audio recording is
     * returned.
     */
    audio_download_url: string | null;

    /**
     * URL where the recording can be downloaded.
     */
    download_url: string | null;

    /**
     * Timestamp when the download URL expires.
     */
    download_url_expiry: string | null;

    /**
     * File size of the recording, in bytes.
     */
    file_size: number | null;

    /**
     * Timestamp when this recording was invoked.
     */
    invoked_time: string;

    /**
     * File name of the recording.
     */
    output_file_name: string;

    /**
     * ID of the meeting session this recording is for.
     */
    session_id: string | null;

    /**
     * Timestamp when this recording actually started after being invoked. Usually a
     * few seconds after `invoked_time`.
     */
    started_time: string | null;

    /**
     * Current status of the recording.
     */
    status: 'INVOKED' | 'RECORDING' | 'UPLOADING' | 'UPLOADED' | 'ERRORED' | 'PAUSED';

    /**
     * Timestamp when this recording was stopped. Optional; is present only when the
     * recording has actually been stopped.
     */
    stopped_time: string | null;

    meeting?: Data.Meeting;

    /**
     * Total recording time in seconds.
     */
    recording_duration?: number;

    storage_config?:
      | Data.UnionMember0
      | Data.UnionMember1
      | Data.UnionMember2
      | Data.UnionMember3
      | Data.UnionMember4
      | Data.UnionMember5
      | null;
  }

  export namespace Data {
    export interface Meeting {
      /**
       * ID of the meeting.
       */
      id: string;

      /**
       * Timestamp the object was created at. The time is returned in ISO format.
       */
      created_at: string;

      /**
       * Timestamp the object was updated at. The time is returned in ISO format.
       */
      updated_at: string;

      /**
       * Specifies if the meeting should start getting livestreamed on start.
       */
      live_stream_on_start?: boolean;

      /**
       * Specifies if Chat within a meeting should persist for a week.
       */
      persist_chat?: boolean;

      /**
       * Specifies if the meeting should start getting recorded as soon as someone joins
       * the meeting.
       */
      record_on_start?: boolean;

      /**
       * Recording Configurations to be used for this meeting. This level of configs
       * takes higher preference over App level configs on the RealtimeKit developer
       * portal.
       */
      recording_config?: Meeting.RecordingConfig;

      /**
       * Time in seconds, for which a session remains active, after the last participant
       * has left the meeting.
       */
      session_keep_alive_time_in_secs?: number;

      /**
       * SIP dial-in details. `null` if SIP is not enabled for the meeting.
       */
      sip?: Meeting.Sip | null;

      /**
       * Whether the meeting is `ACTIVE` or `INACTIVE`. Users will not be able to join an
       * `INACTIVE` meeting.
       */
      status?: 'ACTIVE' | 'INACTIVE';

      /**
       * Automatically generate summary of meetings using transcripts. Requires
       * Transcriptions to be enabled, and can be retrieved via Webhooks or summary API.
       */
      summarize_on_end?: boolean;

      /**
       * Title of the meeting.
       */
      title?: string;

      /**
       * Automatically generate transcripts when the meeting ends.
       */
      transcribe_on_end?: boolean;
    }

    export namespace Meeting {
      /**
       * Recording Configurations to be used for this meeting. This level of configs
       * takes higher preference over App level configs on the RealtimeKit developer
       * portal.
       */
      export interface RecordingConfig {
        /**
         * Object containing configuration regarding the audio that is being recorded.
         */
        audio_config?: RecordingConfig.AudioConfig;

        /**
         * Adds a prefix to the beginning of the file name of the recording.
         */
        file_name_prefix?: string;

        live_streaming_config?: RecordingConfig.LiveStreamingConfig;

        /**
         * Specifies the maximum duration for recording in seconds, ranging from a minimum
         * of 60 seconds to a maximum of 24 hours.
         */
        max_seconds?: number;

        realtimekit_bucket_config?: RecordingConfig.RealtimekitBucketConfig;

        storage_config?:
          | RecordingConfig.UnionMember0
          | RecordingConfig.UnionMember1
          | RecordingConfig.UnionMember2
          | RecordingConfig.UnionMember3
          | RecordingConfig.UnionMember4
          | RecordingConfig.UnionMember5
          | null;

        video_config?: RecordingConfig.VideoConfig;
      }

      export namespace RecordingConfig {
        /**
         * Object containing configuration regarding the audio that is being recorded.
         */
        export interface AudioConfig {
          /**
           * Audio signal pathway within an audio file that carries a specific sound source.
           */
          channel?: 'mono' | 'stereo';

          /**
           * Codec using which the recording will be encoded. If VP8/VP9 is selected for
           * videoConfig, changing audioConfig is not allowed. In this case, the codec in the
           * audioConfig is automatically set to vorbis.
           */
          codec?: 'MP3' | 'AAC';

          /**
           * Controls whether to export audio file seperately
           */
          export_file?: boolean;
        }

        export interface LiveStreamingConfig {
          /**
           * RTMP URL to stream to
           */
          rtmp_url?: string;
        }

        export interface RealtimekitBucketConfig {
          /**
           * Controls whether recordings are uploaded to RealtimeKit's bucket. If set to
           * false, `download_url`, `audio_download_url`, `download_url_expiry` won't be
           * generated for a recording.
           */
          enabled: boolean;
        }

        export interface UnionMember0 {
          /**
           * Cloudflare account ID, a 32-character hexadecimal string. Required for
           * `cloudflare` storage.
           */
          account_id?: string;

          /**
           * Authentication method used for "sftp" type storage medium
           */
          auth_method?: 'KEY' | 'PASSWORD';

          /**
           * Name of the storage medium's bucket.
           */
          bucket?: string;

          /**
           * SSH destination server host for SFTP type storage medium
           */
          host?: string;

          /**
           * Path relative to the bucket root at which the recording will be placed.
           */
          path?: string;

          /**
           * SSH destination server port for SFTP type storage medium
           */
          port?: number;

          /**
           * Region of the storage medium.
           */
          region?: string;

          type?: 'gcs';

          /**
           * SSH destination server username for SFTP type storage medium
           */
          username?: string;
        }

        export interface UnionMember1 {
          access_key: unknown;

          region: unknown;

          secret: unknown;

          /**
           * Cloudflare account ID, a 32-character hexadecimal string. Required for
           * `cloudflare` storage.
           */
          account_id?: string;

          /**
           * Authentication method used for "sftp" type storage medium
           */
          auth_method?: 'KEY' | 'PASSWORD';

          /**
           * Name of the storage medium's bucket.
           */
          bucket?: string;

          /**
           * SSH destination server host for SFTP type storage medium
           */
          host?: string;

          /**
           * Path relative to the bucket root at which the recording will be placed.
           */
          path?: string;

          /**
           * SSH destination server port for SFTP type storage medium
           */
          port?: number;

          type?: 'aws';

          /**
           * SSH destination server username for SFTP type storage medium
           */
          username?: string;
        }

        export interface UnionMember2 {
          access_key: unknown;

          region: unknown;

          /**
           * Cloudflare account ID, a 32-character hexadecimal string. Required for
           * `cloudflare` storage.
           */
          account_id?: string;

          /**
           * Authentication method used for "sftp" type storage medium
           */
          auth_method?: 'KEY' | 'PASSWORD';

          /**
           * Name of the storage medium's bucket.
           */
          bucket?: string;

          /**
           * SSH destination server host for SFTP type storage medium
           */
          host?: string;

          /**
           * Path relative to the bucket root at which the recording will be placed.
           */
          path?: string;

          /**
           * SSH destination server port for SFTP type storage medium
           */
          port?: number;

          type?: 'azure' | 'digitalocean';

          /**
           * SSH destination server username for SFTP type storage medium
           */
          username?: string;
        }

        export interface UnionMember3 {
          /**
           * Cloudflare account ID, a 32-character hexadecimal string. Required for
           * `cloudflare` storage.
           */
          account_id?: string;

          auth_method?: 'KEY';

          /**
           * Name of the storage medium's bucket.
           */
          bucket?: string;

          /**
           * SSH destination server host for SFTP type storage medium
           */
          host?: string;

          /**
           * Path relative to the bucket root at which the recording will be placed.
           */
          path?: string;

          /**
           * SSH destination server port for SFTP type storage medium
           */
          port?: number;

          /**
           * Region of the storage medium.
           */
          region?: string;

          /**
           * Type of storage media.
           */
          type?: 'aws' | 'azure' | 'digitalocean' | 'gcs' | 'sftp' | 'cloudflare';

          /**
           * SSH destination server username for SFTP type storage medium
           */
          username?: string;
        }

        export interface UnionMember4 {
          /**
           * Cloudflare account ID, a 32-character hexadecimal string. Required for
           * `cloudflare` storage.
           */
          account_id?: string;

          auth_method?: 'PASSWORD';

          /**
           * Name of the storage medium's bucket.
           */
          bucket?: string;

          /**
           * SSH destination server host for SFTP type storage medium
           */
          host?: string;

          /**
           * Path relative to the bucket root at which the recording will be placed.
           */
          path?: string;

          /**
           * SSH destination server port for SFTP type storage medium
           */
          port?: number;

          /**
           * Region of the storage medium.
           */
          region?: string;

          /**
           * Type of storage media.
           */
          type?: 'aws' | 'azure' | 'digitalocean' | 'gcs' | 'sftp' | 'cloudflare';

          /**
           * SSH destination server username for SFTP type storage medium
           */
          username?: string;
        }

        export interface UnionMember5 {
          /**
           * Cloudflare account ID, a 32-character hexadecimal string. Required for
           * `cloudflare` storage.
           */
          account_id: string;

          /**
           * Authentication method used for "sftp" type storage medium
           */
          auth_method?: 'KEY' | 'PASSWORD';

          /**
           * Name of the storage medium's bucket.
           */
          bucket?: string;

          /**
           * SSH destination server host for SFTP type storage medium
           */
          host?: string;

          /**
           * Path relative to the bucket root at which the recording will be placed.
           */
          path?: string;

          /**
           * SSH destination server port for SFTP type storage medium
           */
          port?: number;

          /**
           * Region of the storage medium.
           */
          region?: string;

          type?: 'cloudflare';

          /**
           * SSH destination server username for SFTP type storage medium
           */
          username?: string;
        }

        export interface VideoConfig {
          /**
           * Codec using which the recording will be encoded.
           */
          codec?: 'H264' | 'VP8' | 'VP9';

          /**
           * Controls whether to export video file seperately
           */
          export_file?: boolean;

          /**
           * Height of the recording video in pixels
           */
          height?: number;

          /**
           * Watermark to be added to the recording
           */
          watermark?: VideoConfig.Watermark;

          /**
           * Width of the recording video in pixels
           */
          width?: number;
        }

        export namespace VideoConfig {
          /**
           * Watermark to be added to the recording
           */
          export interface Watermark {
            /**
             * Position of the watermark
             */
            position?: 'left top' | 'right top' | 'left bottom' | 'right bottom';

            /**
             * Size of the watermark
             */
            size?: Watermark.Size;

            /**
             * URL of the watermark image
             */
            url?: string;
          }

          export namespace Watermark {
            /**
             * Size of the watermark
             */
            export interface Size {
              /**
               * Height of the watermark in px
               */
              height?: number;

              /**
               * Width of the watermark in px
               */
              width?: number;
            }
          }
        }
      }

      /**
       * SIP dial-in details. `null` if SIP is not enabled for the meeting.
       */
      export interface Sip {
        /**
         * Password for SIP digest authentication. Keep it secret.
         */
        password: string;

        /**
         * SIP URI to dial. Configure it in your SIP provider or PBX.
         */
        sip_uri: string;

        /**
         * Username for SIP digest authentication.
         */
        username: string;
      }
    }

    export interface UnionMember0 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      type?: 'gcs';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember1 {
      access_key: unknown;

      region: unknown;

      secret: unknown;

      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      type?: 'aws';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember2 {
      access_key: unknown;

      region: unknown;

      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      type?: 'azure' | 'digitalocean';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember3 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      auth_method?: 'KEY';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      /**
       * Type of storage media.
       */
      type?: 'aws' | 'azure' | 'digitalocean' | 'gcs' | 'sftp' | 'cloudflare';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember4 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      auth_method?: 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      /**
       * Type of storage media.
       */
      type?: 'aws' | 'azure' | 'digitalocean' | 'gcs' | 'sftp' | 'cloudflare';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember5 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      type?: 'cloudflare';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }
  }

  export interface Paging {
    end_offset: number;

    start_offset: number;

    total_count: number;
  }
}

export interface RecordingPauseResumeStopRecordingResponse {
  /**
   * Success status of the operation
   */
  success: boolean;

  /**
   * Data returned by the operation
   */
  data?: RecordingPauseResumeStopRecordingResponse.Data;
}

export namespace RecordingPauseResumeStopRecordingResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
    /**
     * ID of the recording
     */
    id: string;

    /**
     * If the audio_config is passed, the URL for downloading the audio recording is
     * returned.
     */
    audio_download_url: string | null;

    /**
     * URL where the recording can be downloaded.
     */
    download_url: string | null;

    /**
     * Timestamp when the download URL expires.
     */
    download_url_expiry: string | null;

    /**
     * File size of the recording, in bytes.
     */
    file_size: number | null;

    /**
     * Timestamp when this recording was invoked.
     */
    invoked_time: string;

    /**
     * File name of the recording.
     */
    output_file_name: string;

    /**
     * ID of the meeting session this recording is for.
     */
    session_id: string | null;

    /**
     * Timestamp when this recording actually started after being invoked. Usually a
     * few seconds after `invoked_time`.
     */
    started_time: string | null;

    /**
     * Current status of the recording.
     */
    status: 'INVOKED' | 'RECORDING' | 'UPLOADING' | 'UPLOADED' | 'ERRORED' | 'PAUSED';

    /**
     * Timestamp when this recording was stopped. Optional; is present only when the
     * recording has actually been stopped.
     */
    stopped_time: string | null;

    /**
     * Total recording time in seconds.
     */
    recording_duration?: number;

    start_reason?: Data.StartReason;

    stop_reason?: Data.StopReason;

    storage_config?:
      | Data.UnionMember0
      | Data.UnionMember1
      | Data.UnionMember2
      | Data.UnionMember3
      | Data.UnionMember4
      | Data.UnionMember5
      | null;
  }

  export namespace Data {
    export interface StartReason {
      caller?: StartReason.Caller;

      /**
       * Specifies if the recording was started using the "Start a Recording"API or using
       * the parameter RECORD_ON_START in the "Create a meeting" API.
       *
       * If the recording is initiated using the "RECORD_ON_START" parameter, the user
       * details will not be populated.
       */
      reason?: 'API_CALL' | 'RECORD_ON_START';
    }

    export namespace StartReason {
      export interface Caller {
        /**
         * Name of the user who started the recording.
         */
        name?: string;

        /**
         * The type can be an App or a user. If the type is `user`, then only the `user_Id`
         * and `name` are returned.
         */
        type?: 'ORGANIZATION' | 'USER';

        /**
         * The user ID of the person who started the recording.
         */
        user_Id?: string;
      }
    }

    export interface StopReason {
      caller?: StopReason.Caller;

      /**
       * Specifies the reason why the recording stopped.
       */
      reason?: 'API_CALL' | 'INTERNAL_ERROR' | 'ALL_PEERS_LEFT';
    }

    export namespace StopReason {
      export interface Caller {
        /**
         * Name of the user who stopped the recording.
         */
        name?: string;

        /**
         * The type can be an App or a user. If the type is `user`, then only the `user_Id`
         * and `name` are returned.
         */
        type?: 'ORGANIZATION' | 'USER';

        /**
         * The user ID of the person who stopped the recording.
         */
        user_Id?: string;
      }
    }

    export interface UnionMember0 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      type?: 'gcs';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember1 {
      access_key: unknown;

      region: unknown;

      secret: unknown;

      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      type?: 'aws';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember2 {
      access_key: unknown;

      region: unknown;

      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      type?: 'azure' | 'digitalocean';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember3 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      auth_method?: 'KEY';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      /**
       * Type of storage media.
       */
      type?: 'aws' | 'azure' | 'digitalocean' | 'gcs' | 'sftp' | 'cloudflare';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember4 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      auth_method?: 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      /**
       * Type of storage media.
       */
      type?: 'aws' | 'azure' | 'digitalocean' | 'gcs' | 'sftp' | 'cloudflare';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember5 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      type?: 'cloudflare';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }
  }
}

export interface RecordingStartRecordingsResponse {
  /**
   * Success status of the operation
   */
  success: boolean;

  /**
   * Data returned by the operation
   */
  data?: RecordingStartRecordingsResponse.Data;
}

export namespace RecordingStartRecordingsResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
    /**
     * ID of the recording
     */
    id: string;

    /**
     * If the audio_config is passed, the URL for downloading the audio recording is
     * returned.
     */
    audio_download_url: string | null;

    /**
     * URL where the recording can be downloaded.
     */
    download_url: string | null;

    /**
     * Timestamp when the download URL expires.
     */
    download_url_expiry: string | null;

    /**
     * File size of the recording, in bytes.
     */
    file_size: number | null;

    /**
     * Timestamp when this recording was invoked.
     */
    invoked_time: string;

    /**
     * File name of the recording.
     */
    output_file_name: string;

    /**
     * ID of the meeting session this recording is for.
     */
    session_id: string | null;

    /**
     * Timestamp when this recording actually started after being invoked. Usually a
     * few seconds after `invoked_time`.
     */
    started_time: string | null;

    /**
     * Current status of the recording.
     */
    status: 'INVOKED' | 'RECORDING' | 'UPLOADING' | 'UPLOADED' | 'ERRORED' | 'PAUSED';

    /**
     * Timestamp when this recording was stopped. Optional; is present only when the
     * recording has actually been stopped.
     */
    stopped_time: string | null;

    /**
     * Total recording time in seconds.
     */
    recording_duration?: number;

    start_reason?: Data.StartReason;

    stop_reason?: Data.StopReason;

    storage_config?:
      | Data.UnionMember0
      | Data.UnionMember1
      | Data.UnionMember2
      | Data.UnionMember3
      | Data.UnionMember4
      | Data.UnionMember5
      | null;
  }

  export namespace Data {
    export interface StartReason {
      caller?: StartReason.Caller;

      /**
       * Specifies if the recording was started using the "Start a Recording"API or using
       * the parameter RECORD_ON_START in the "Create a meeting" API.
       *
       * If the recording is initiated using the "RECORD_ON_START" parameter, the user
       * details will not be populated.
       */
      reason?: 'API_CALL' | 'RECORD_ON_START';
    }

    export namespace StartReason {
      export interface Caller {
        /**
         * Name of the user who started the recording.
         */
        name?: string;

        /**
         * The type can be an App or a user. If the type is `user`, then only the `user_Id`
         * and `name` are returned.
         */
        type?: 'ORGANIZATION' | 'USER';

        /**
         * The user ID of the person who started the recording.
         */
        user_Id?: string;
      }
    }

    export interface StopReason {
      caller?: StopReason.Caller;

      /**
       * Specifies the reason why the recording stopped.
       */
      reason?: 'API_CALL' | 'INTERNAL_ERROR' | 'ALL_PEERS_LEFT';
    }

    export namespace StopReason {
      export interface Caller {
        /**
         * Name of the user who stopped the recording.
         */
        name?: string;

        /**
         * The type can be an App or a user. If the type is `user`, then only the `user_Id`
         * and `name` are returned.
         */
        type?: 'ORGANIZATION' | 'USER';

        /**
         * The user ID of the person who stopped the recording.
         */
        user_Id?: string;
      }
    }

    export interface UnionMember0 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      type?: 'gcs';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember1 {
      access_key: unknown;

      region: unknown;

      secret: unknown;

      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      type?: 'aws';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember2 {
      access_key: unknown;

      region: unknown;

      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      type?: 'azure' | 'digitalocean';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember3 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      auth_method?: 'KEY';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      /**
       * Type of storage media.
       */
      type?: 'aws' | 'azure' | 'digitalocean' | 'gcs' | 'sftp' | 'cloudflare';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember4 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id?: string;

      auth_method?: 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      /**
       * Type of storage media.
       */
      type?: 'aws' | 'azure' | 'digitalocean' | 'gcs' | 'sftp' | 'cloudflare';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }

    export interface UnionMember5 {
      /**
       * Cloudflare account ID, a 32-character hexadecimal string. Required for
       * `cloudflare` storage.
       */
      account_id: string;

      /**
       * Authentication method used for "sftp" type storage medium
       */
      auth_method?: 'KEY' | 'PASSWORD';

      /**
       * Name of the storage medium's bucket.
       */
      bucket?: string;

      /**
       * SSH destination server host for SFTP type storage medium
       */
      host?: string;

      /**
       * Path relative to the bucket root at which the recording will be placed.
       */
      path?: string;

      /**
       * SSH destination server port for SFTP type storage medium
       */
      port?: number;

      /**
       * Region of the storage medium.
       */
      region?: string;

      type?: 'cloudflare';

      /**
       * SSH destination server username for SFTP type storage medium
       */
      username?: string;
    }
  }
}

export interface RecordingStartTrackRecordingResponse {
  /**
   * Success status of the operation
   */
  success: boolean;

  /**
   * Data returned by the operation
   */
  data?: RecordingStartTrackRecordingResponse.Data;
}

export namespace RecordingStartTrackRecordingResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
    recording: Data.Recording;
  }

  export namespace Data {
    export interface Recording {
      /**
       * ID of the recording
       */
      id: string;

      /**
       * If the audio_config is passed, the URL for downloading the audio recording is
       * returned.
       */
      audio_download_url: string | null;

      /**
       * URL where the recording can be downloaded.
       */
      download_url: string | null;

      /**
       * Timestamp when the download URL expires.
       */
      download_url_expiry: string | null;

      /**
       * File size of the recording, in bytes.
       */
      file_size: number | null;

      /**
       * Timestamp when this recording was invoked.
       */
      invoked_time: string;

      /**
       * File name of the recording.
       */
      output_file_name: string;

      /**
       * ID of the meeting session this recording is for.
       */
      session_id: string | null;

      /**
       * Timestamp when this recording actually started after being invoked. Usually a
       * few seconds after `invoked_time`.
       */
      started_time: string | null;

      /**
       * Current status of the recording.
       */
      status: 'INVOKED' | 'RECORDING' | 'UPLOADING' | 'UPLOADED' | 'ERRORED' | 'PAUSED';

      /**
       * Timestamp when this recording was stopped. Optional; is present only when the
       * recording has actually been stopped.
       */
      stopped_time: string | null;

      /**
       * Total recording time in seconds.
       */
      recording_duration?: number;
    }
  }
}

export interface RecordingGetActiveRecordingsParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;
}

export interface RecordingGetOneRecordingParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;
}

export interface RecordingGetRecordingsParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Query param: The end time range for which you want to retrieve the meetings. The
   * time must be specified in ISO format.
   */
  end_time?: string;

  /**
   * Query param: If passed, only shows expired/non-expired recordings on
   * RealtimeKit's bucket
   */
  expired?: boolean;

  /**
   * Query param: ID of a meeting. Optional. Will limit results to only this meeting
   * if passed.
   */
  meeting_id?: string;

  /**
   * Query param: The page number from which you want your page search results to be
   * displayed.
   */
  page_no?: number;

  /**
   * Query param: Number of results per page
   */
  per_page?: number;

  /**
   * Query param: The search query string. You can search using the meeting ID or
   * title.
   */
  search?: string;

  /**
   * Query param
   */
  sort_by?: 'invokedTime';

  /**
   * Query param
   */
  sort_order?: 'ASC' | 'DESC';

  /**
   * Query param: The start time range for which you want to retrieve the meetings.
   * The time must be specified in ISO format.
   */
  start_time?: string;

  /**
   * Query param: Filter by one or more recording status
   */
  status?: Array<'INVOKED' | 'RECORDING' | 'UPLOADING' | 'UPLOADED' | 'ERRORED' | 'PAUSED'>;
}

export interface RecordingPauseResumeStopRecordingParams {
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
  action: 'stop' | 'pause' | 'resume';
}

export interface RecordingStartRecordingsParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Body param: ID of the meeting to record.
   */
  meeting_id: string;

  /**
   * Body param: By default, a meeting allows only one recording to run at a time.
   * Enabling the `allow_multiple_recordings` parameter to true allows you to
   * initiate multiple recordings concurrently in the same meeting. This allows you
   * to record separate videos of the same meeting with different configurations,
   * such as portrait mode or landscape mode.
   */
  allow_multiple_recordings?: boolean;

  /**
   * Body param: Object containing configuration regarding the audio that is being
   * recorded.
   */
  audio_config?: RecordingStartRecordingsParams.AudioConfig;

  /**
   * Body param: Update the recording file name.
   */
  file_name_prefix?: string;

  /**
   * Body param: Allows you to add timed metadata to your recordings, which are
   * digital markers inserted into a video file to provide contextual information at
   * specific points in the content range. The ID3 tags containing this information
   * are available to clients on the playback timeline in HLS format. The output
   * files are generated in a compressed .tar format.
   */
  interactive_config?: RecordingStartRecordingsParams.InteractiveConfig;

  /**
   * Body param: Specifies the maximum duration for recording in seconds, ranging
   * from a minimum of 60 seconds to a maximum of 24 hours.
   */
  max_seconds?: number;

  /**
   * Body param
   */
  realtimekit_bucket_config?: RecordingStartRecordingsParams.RealtimekitBucketConfig;

  /**
   * Body param
   */
  rtmp_out_config?: RecordingStartRecordingsParams.RtmpOutConfig;

  /**
   * Body param
   */
  storage_config?:
    | RecordingStartRecordingsParams.UnionMember0
    | RecordingStartRecordingsParams.UnionMember1
    | RecordingStartRecordingsParams.UnionMember2
    | RecordingStartRecordingsParams.UnionMember3
    | RecordingStartRecordingsParams.UnionMember4
    | RecordingStartRecordingsParams.UnionMember5
    | null;

  /**
   * Body param: Pass a custom url to record arbitary screen
   */
  url?: string;

  /**
   * Body param
   */
  video_config?: RecordingStartRecordingsParams.VideoConfig;
}

export namespace RecordingStartRecordingsParams {
  /**
   * Object containing configuration regarding the audio that is being recorded.
   */
  export interface AudioConfig {
    /**
     * Audio signal pathway within an audio file that carries a specific sound source.
     */
    channel?: 'mono' | 'stereo';

    /**
     * Codec using which the recording will be encoded. If VP8/VP9 is selected for
     * videoConfig, changing audioConfig is not allowed. In this case, the codec in the
     * audioConfig is automatically set to vorbis.
     */
    codec?: 'MP3' | 'AAC';

    /**
     * Controls whether to export audio file seperately
     */
    export_file?: boolean;
  }

  /**
   * Allows you to add timed metadata to your recordings, which are digital markers
   * inserted into a video file to provide contextual information at specific points
   * in the content range. The ID3 tags containing this information are available to
   * clients on the playback timeline in HLS format. The output files are generated
   * in a compressed .tar format.
   */
  export interface InteractiveConfig {
    /**
     * The metadata is presented in the form of ID3 tags.
     */
    type?: 'ID3';
  }

  export interface RealtimekitBucketConfig {
    /**
     * Controls whether recordings are uploaded to RealtimeKit's bucket. If set to
     * false, `download_url`, `audio_download_url`, `download_url_expiry` won't be
     * generated for a recording.
     */
    enabled: boolean;
  }

  export interface RtmpOutConfig {
    /**
     * RTMP URL to stream to
     */
    rtmp_url?: string;
  }

  export interface UnionMember0 {
    /**
     * Access key of the storage medium. Access key is not required for the `gcs`
     * storage media type.
     *
     * Note that this field is not readable by clients, only writeable.
     */
    access_key?: string;

    /**
     * Cloudflare account ID, a 32-character hexadecimal string. Required for
     * `cloudflare` storage.
     */
    account_id?: string;

    /**
     * Authentication method used for "sftp" type storage medium
     */
    auth_method?: 'KEY' | 'PASSWORD';

    /**
     * Name of the storage medium's bucket.
     */
    bucket?: string;

    /**
     * SSH destination server host for SFTP type storage medium
     */
    host?: string;

    /**
     * SSH destination server password for SFTP type storage medium when auth_method is
     * "PASSWORD". If auth_method is "KEY", this specifies the password for the ssh
     * private key.
     */
    password?: string;

    /**
     * Path relative to the bucket root at which the recording will be placed.
     */
    path?: string;

    /**
     * SSH destination server port for SFTP type storage medium
     */
    port?: number;

    /**
     * Private key used to login to destination SSH server for SFTP type storage
     * medium, when auth_method used is "KEY"
     */
    private_key?: string;

    /**
     * Region of the storage medium.
     */
    region?: string;

    /**
     * Secret key of the storage medium. Required for `aws` storage. Similar to
     * `access_key`, it is only writeable by clients, not readable.
     */
    secret?: string;

    type?: 'gcs';

    /**
     * SSH destination server username for SFTP type storage medium
     */
    username?: string;
  }

  export interface UnionMember1 {
    access_key: unknown;

    region: unknown;

    secret: unknown;

    /**
     * Cloudflare account ID, a 32-character hexadecimal string. Required for
     * `cloudflare` storage.
     */
    account_id?: string;

    /**
     * Authentication method used for "sftp" type storage medium
     */
    auth_method?: 'KEY' | 'PASSWORD';

    /**
     * Name of the storage medium's bucket.
     */
    bucket?: string;

    /**
     * SSH destination server host for SFTP type storage medium
     */
    host?: string;

    /**
     * SSH destination server password for SFTP type storage medium when auth_method is
     * "PASSWORD". If auth_method is "KEY", this specifies the password for the ssh
     * private key.
     */
    password?: string;

    /**
     * Path relative to the bucket root at which the recording will be placed.
     */
    path?: string;

    /**
     * SSH destination server port for SFTP type storage medium
     */
    port?: number;

    /**
     * Private key used to login to destination SSH server for SFTP type storage
     * medium, when auth_method used is "KEY"
     */
    private_key?: string;

    type?: 'aws';

    /**
     * SSH destination server username for SFTP type storage medium
     */
    username?: string;
  }

  export interface UnionMember2 {
    access_key: unknown;

    region: unknown;

    /**
     * Cloudflare account ID, a 32-character hexadecimal string. Required for
     * `cloudflare` storage.
     */
    account_id?: string;

    /**
     * Authentication method used for "sftp" type storage medium
     */
    auth_method?: 'KEY' | 'PASSWORD';

    /**
     * Name of the storage medium's bucket.
     */
    bucket?: string;

    /**
     * SSH destination server host for SFTP type storage medium
     */
    host?: string;

    /**
     * SSH destination server password for SFTP type storage medium when auth_method is
     * "PASSWORD". If auth_method is "KEY", this specifies the password for the ssh
     * private key.
     */
    password?: string;

    /**
     * Path relative to the bucket root at which the recording will be placed.
     */
    path?: string;

    /**
     * SSH destination server port for SFTP type storage medium
     */
    port?: number;

    /**
     * Private key used to login to destination SSH server for SFTP type storage
     * medium, when auth_method used is "KEY"
     */
    private_key?: string;

    /**
     * Secret key of the storage medium. Required for `aws` storage. Similar to
     * `access_key`, it is only writeable by clients, not readable.
     */
    secret?: string;

    type?: 'azure' | 'digitalocean';

    /**
     * SSH destination server username for SFTP type storage medium
     */
    username?: string;
  }

  export interface UnionMember3 {
    /**
     * Private key used to login to destination SSH server for SFTP type storage
     * medium, when auth_method used is "KEY"
     */
    private_key: string;

    /**
     * Access key of the storage medium. Access key is not required for the `gcs`
     * storage media type.
     *
     * Note that this field is not readable by clients, only writeable.
     */
    access_key?: string;

    /**
     * Cloudflare account ID, a 32-character hexadecimal string. Required for
     * `cloudflare` storage.
     */
    account_id?: string;

    auth_method?: 'KEY';

    /**
     * Name of the storage medium's bucket.
     */
    bucket?: string;

    /**
     * SSH destination server host for SFTP type storage medium
     */
    host?: string;

    /**
     * SSH destination server password for SFTP type storage medium when auth_method is
     * "PASSWORD". If auth_method is "KEY", this specifies the password for the ssh
     * private key.
     */
    password?: string;

    /**
     * Path relative to the bucket root at which the recording will be placed.
     */
    path?: string;

    /**
     * SSH destination server port for SFTP type storage medium
     */
    port?: number;

    /**
     * Region of the storage medium.
     */
    region?: string;

    /**
     * Secret key of the storage medium. Required for `aws` storage. Similar to
     * `access_key`, it is only writeable by clients, not readable.
     */
    secret?: string;

    /**
     * Type of storage media.
     */
    type?: 'aws' | 'azure' | 'digitalocean' | 'gcs' | 'sftp' | 'cloudflare';

    /**
     * SSH destination server username for SFTP type storage medium
     */
    username?: string;
  }

  export interface UnionMember4 {
    /**
     * SSH destination server password for SFTP type storage medium when auth_method is
     * "PASSWORD". If auth_method is "KEY", this specifies the password for the ssh
     * private key.
     */
    password: string;

    /**
     * Access key of the storage medium. Access key is not required for the `gcs`
     * storage media type.
     *
     * Note that this field is not readable by clients, only writeable.
     */
    access_key?: string;

    /**
     * Cloudflare account ID, a 32-character hexadecimal string. Required for
     * `cloudflare` storage.
     */
    account_id?: string;

    auth_method?: 'PASSWORD';

    /**
     * Name of the storage medium's bucket.
     */
    bucket?: string;

    /**
     * SSH destination server host for SFTP type storage medium
     */
    host?: string;

    /**
     * Path relative to the bucket root at which the recording will be placed.
     */
    path?: string;

    /**
     * SSH destination server port for SFTP type storage medium
     */
    port?: number;

    /**
     * Private key used to login to destination SSH server for SFTP type storage
     * medium, when auth_method used is "KEY"
     */
    private_key?: string;

    /**
     * Region of the storage medium.
     */
    region?: string;

    /**
     * Secret key of the storage medium. Required for `aws` storage. Similar to
     * `access_key`, it is only writeable by clients, not readable.
     */
    secret?: string;

    /**
     * Type of storage media.
     */
    type?: 'aws' | 'azure' | 'digitalocean' | 'gcs' | 'sftp' | 'cloudflare';

    /**
     * SSH destination server username for SFTP type storage medium
     */
    username?: string;
  }

  export interface UnionMember5 {
    /**
     * Access key of the storage medium. Access key is not required for the `gcs`
     * storage media type.
     *
     * Note that this field is not readable by clients, only writeable.
     */
    access_key: string;

    /**
     * Cloudflare account ID, a 32-character hexadecimal string. Required for
     * `cloudflare` storage.
     */
    account_id: string;

    /**
     * Authentication method used for "sftp" type storage medium
     */
    auth_method?: 'KEY' | 'PASSWORD';

    /**
     * Name of the storage medium's bucket.
     */
    bucket?: string;

    /**
     * SSH destination server host for SFTP type storage medium
     */
    host?: string;

    /**
     * SSH destination server password for SFTP type storage medium when auth_method is
     * "PASSWORD". If auth_method is "KEY", this specifies the password for the ssh
     * private key.
     */
    password?: string;

    /**
     * Path relative to the bucket root at which the recording will be placed.
     */
    path?: string;

    /**
     * SSH destination server port for SFTP type storage medium
     */
    port?: number;

    /**
     * Private key used to login to destination SSH server for SFTP type storage
     * medium, when auth_method used is "KEY"
     */
    private_key?: string;

    /**
     * Region of the storage medium.
     */
    region?: string;

    /**
     * Secret key of the storage medium. Required for `aws` storage. Similar to
     * `access_key`, it is only writeable by clients, not readable.
     */
    secret?: string;

    type?: 'cloudflare';

    /**
     * SSH destination server username for SFTP type storage medium
     */
    username?: string;
  }

  export interface VideoConfig {
    /**
     * Codec using which the recording will be encoded.
     */
    codec?: 'H264' | 'VP8' | 'VP9';

    /**
     * Controls whether to export video file seperately
     */
    export_file?: boolean;

    /**
     * Height of the recording video in pixels
     */
    height?: number;

    /**
     * Watermark to be added to the recording
     */
    watermark?: VideoConfig.Watermark;

    /**
     * Width of the recording video in pixels
     */
    width?: number;
  }

  export namespace VideoConfig {
    /**
     * Watermark to be added to the recording
     */
    export interface Watermark {
      /**
       * Position of the watermark
       */
      position?: 'left top' | 'right top' | 'left bottom' | 'right bottom';

      /**
       * Size of the watermark
       */
      size?: Watermark.Size;

      /**
       * URL of the watermark image
       */
      url?: string;
    }

    export namespace Watermark {
      /**
       * Size of the watermark
       */
      export interface Size {
        /**
         * Height of the watermark in px
         */
        height?: number;

        /**
         * Width of the watermark in px
         */
        width?: number;
      }
    }
  }
}

export interface RecordingStartTrackRecordingParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Body param: ID of the meeting to record.
   */
  meeting_id: string;

  /**
   * Body param: Optional audio layer configuration. If omitted, RealtimeKit records
   * all participant audio using the default file name prefix.
   */
  layers?: { [key: string]: RecordingStartTrackRecordingParams.Layers };

  /**
   * Body param: Optional list of participant user IDs to record. Selective track
   * recording (`user_ids`) is in early beta contact support to use this feature.
   */
  user_ids?: Array<string>;
}

export namespace RecordingStartTrackRecordingParams {
  export interface Layers {
    /**
     * A file name prefix to apply for files generated from this layer
     */
    file_name_prefix?: string;

    /**
     * Media kind to record. Track recording currently supports audio only.
     */
    media_kind?: 'audio';
  }
}

export declare namespace Recordings {
  export {
    type RecordingGetActiveRecordingsResponse as RecordingGetActiveRecordingsResponse,
    type RecordingGetOneRecordingResponse as RecordingGetOneRecordingResponse,
    type RecordingGetRecordingsResponse as RecordingGetRecordingsResponse,
    type RecordingPauseResumeStopRecordingResponse as RecordingPauseResumeStopRecordingResponse,
    type RecordingStartRecordingsResponse as RecordingStartRecordingsResponse,
    type RecordingStartTrackRecordingResponse as RecordingStartTrackRecordingResponse,
    type RecordingGetActiveRecordingsParams as RecordingGetActiveRecordingsParams,
    type RecordingGetOneRecordingParams as RecordingGetOneRecordingParams,
    type RecordingGetRecordingsParams as RecordingGetRecordingsParams,
    type RecordingPauseResumeStopRecordingParams as RecordingPauseResumeStopRecordingParams,
    type RecordingStartRecordingsParams as RecordingStartRecordingsParams,
    type RecordingStartTrackRecordingParams as RecordingStartTrackRecordingParams,
  };
}
