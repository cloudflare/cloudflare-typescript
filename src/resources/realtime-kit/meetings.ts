// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseMeetings extends APIResource {
  static override readonly _key: readonly ['realtimeKit', 'meetings'] = Object.freeze([
    'realtimeKit',
    'meetings',
  ] as const);

  /**
   * Create a meeting for the given App ID.
   *
   * @example
   * ```ts
   * const meeting = await client.realtimeKit.meetings.create(
   *   '14a396e7-ca44-4937-bf1f-050a69118543',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  create(
    appID: string,
    params: MeetingCreateParams,
    options?: RequestOptions,
  ): APIPromise<MeetingCreateResponse> {
    const { account_id, ...body } = params;
    return this._client.post(path`/accounts/${account_id}/realtime/kit/${appID}/meetings`, {
      body,
      ...options,
    });
  }

  /**
   * Adds a participant to the given meeting ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.meetings.addParticipant(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       custom_participant_id: 'custom_participant_id',
   *       preset_name: 'preset_name',
   *     },
   *   );
   * ```
   */
  addParticipant(
    meetingID: string,
    params: MeetingAddParticipantParams,
    options?: RequestOptions,
  ): APIPromise<MeetingAddParticipantResponse> {
    const { account_id, app_id, ...body } = params;
    return this._client.post(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}/participants`,
      { body, ...options },
    );
  }

  /**
   * Deletes a participant for the given meeting and participant ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.meetings.deleteMeetingParticipant(
   *     'participant_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       meeting_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     },
   *   );
   * ```
   */
  deleteMeetingParticipant(
    participantID: string,
    params: MeetingDeleteMeetingParticipantParams,
    options?: RequestOptions,
  ): APIPromise<MeetingDeleteMeetingParticipantResponse> {
    const { account_id, app_id, meeting_id } = params;
    return this._client.delete(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meeting_id}/participants/${participantID}`,
      options,
    );
  }

  /**
   * Updates a participant's details for the given meeting and participant ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.meetings.editParticipant(
   *     'participant_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       meeting_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     },
   *   );
   * ```
   */
  editParticipant(
    participantID: string,
    params: MeetingEditParticipantParams,
    options?: RequestOptions,
  ): APIPromise<MeetingEditParticipantResponse> {
    const { account_id, app_id, meeting_id, ...body } = params;
    return this._client.patch(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meeting_id}/participants/${participantID}`,
      { body, ...options },
    );
  }

  /**
   * Returns all meetings for the given App ID.
   *
   * @example
   * ```ts
   * const meeting = await client.realtimeKit.meetings.get(
   *   '14a396e7-ca44-4937-bf1f-050a69118543',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  get(appID: string, params: MeetingGetParams, options?: RequestOptions): APIPromise<MeetingGetResponse> {
    const { account_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/realtime/kit/${appID}/meetings`, {
      query,
      ...options,
    });
  }

  /**
   * Returns a meeting details in an App for the given meeting ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.meetings.getMeetingByID(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  getMeetingByID(
    meetingID: string,
    params: MeetingGetMeetingByIDParams,
    options?: RequestOptions,
  ): APIPromise<MeetingGetMeetingByIDResponse> {
    const { account_id, app_id, ...query } = params;
    return this._client.get(path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}`, {
      query,
      ...options,
    });
  }

  /**
   * Returns a participant details for the given meeting and participant ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.meetings.getMeetingParticipant(
   *     'participant_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       meeting_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     },
   *   );
   * ```
   */
  getMeetingParticipant(
    participantID: string,
    params: MeetingGetMeetingParticipantParams,
    options?: RequestOptions,
  ): APIPromise<MeetingGetMeetingParticipantResponse> {
    const { account_id, app_id, meeting_id } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meeting_id}/participants/${participantID}`,
      options,
    );
  }

  /**
   * Returns all participants detail for the given meeting ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.meetings.getMeetingParticipants(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  getMeetingParticipants(
    meetingID: string,
    params: MeetingGetMeetingParticipantsParams,
    options?: RequestOptions,
  ): APIPromise<MeetingGetMeetingParticipantsResponse> {
    const { account_id, app_id, ...query } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}/participants`,
      { query, ...options },
    );
  }

  /**
   * Regenerates participant's authentication token for the given meeting and
   * participant ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.meetings.refreshParticipantToken(
   *     'participant_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       meeting_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     },
   *   );
   * ```
   */
  refreshParticipantToken(
    participantID: string,
    params: MeetingRefreshParticipantTokenParams,
    options?: RequestOptions,
  ): APIPromise<MeetingRefreshParticipantTokenResponse> {
    const { account_id, app_id, meeting_id, ...body } = params;
    return this._client.post(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meeting_id}/participants/${participantID}/token`,
      { body, ...options },
    );
  }

  /**
   * Replaces all the details for the given meeting ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.meetings.replaceMeetingByID(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  replaceMeetingByID(
    meetingID: string,
    params: MeetingReplaceMeetingByIDParams,
    options?: RequestOptions,
  ): APIPromise<MeetingReplaceMeetingByIDResponse> {
    const { account_id, app_id, ...body } = params;
    return this._client.put(path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}`, {
      body,
      ...options,
    });
  }

  /**
   * Replaces a participant's details for the given meeting and participant ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.meetings.replaceParticipant(
   *     'participant_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       meeting_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *       custom_participant_id: 'custom_participant_id',
   *       preset_name: 'preset_name',
   *     },
   *   );
   * ```
   */
  replaceParticipant(
    participantID: string,
    params: MeetingReplaceParticipantParams,
    options?: RequestOptions,
  ): APIPromise<MeetingReplaceParticipantResponse> {
    const { account_id, app_id, meeting_id, ...body } = params;
    return this._client.put(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meeting_id}/participants/${participantID}`,
      { body, ...options },
    );
  }

  /**
   * Revokes a previously issued participant authentication token without deleting
   * the participant. Other tokens issued to the participant remain valid.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.meetings.revokeParticipantToken(
   *     'participant_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       meeting_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     },
   *   );
   * ```
   */
  revokeParticipantToken(
    participantID: string,
    params: MeetingRevokeParticipantTokenParams,
    options?: RequestOptions,
  ): APIPromise<MeetingRevokeParticipantTokenResponse> {
    const { account_id, app_id, meeting_id } = params;
    return this._client.delete(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meeting_id}/participants/${participantID}/token`,
      options,
    );
  }

  /**
   * Updates a meeting in an App for the given meeting ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.meetings.updateMeetingByID(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  updateMeetingByID(
    meetingID: string,
    params: MeetingUpdateMeetingByIDParams,
    options?: RequestOptions,
  ): APIPromise<MeetingUpdateMeetingByIDResponse> {
    const { account_id, app_id, ...body } = params;
    return this._client.patch(path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}`, {
      body,
      ...options,
    });
  }
}
export class Meetings extends BaseMeetings {}

export interface MeetingCreateResponse {
  /**
   * Success status of the operation
   */
  success: boolean;

  /**
   * Data returned by the operation
   */
  data?: MeetingCreateResponse.Data;
}

export namespace MeetingCreateResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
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
     * The AI Config allows you to customize the behavior of meeting transcriptions and
     * summaries
     */
    ai_config?: Data.AIConfig;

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
    recording_config?: Data.RecordingConfig;

    /**
     * Time in seconds, for which a session remains active, after the last participant
     * has left the meeting.
     */
    session_keep_alive_time_in_secs?: number;

    /**
     * SIP dial-in details. `null` if SIP is not enabled for the meeting.
     */
    sip?: Data.Sip | null;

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

  export namespace Data {
    /**
     * The AI Config allows you to customize the behavior of meeting transcriptions and
     * summaries
     */
    export interface AIConfig {
      /**
       * Summary Config
       */
      summarization?: AIConfig.Summarization;

      /**
       * Transcription Configurations
       */
      transcription?: AIConfig.Transcription;
    }

    export namespace AIConfig {
      /**
       * Summary Config
       */
      export interface Summarization {
        /**
         * Defines the style of the summary, such as general, team meeting, or sales call.
         */
        summary_type?:
          | 'general'
          | 'team_meeting'
          | 'sales_call'
          | 'client_check_in'
          | 'interview'
          | 'daily_standup'
          | 'one_on_one_meeting'
          | 'lecture'
          | 'code_review';

        /**
         * Determines the text format of the summary, such as plain text or markdown.
         */
        text_format?: 'plain_text' | 'markdown';

        /**
         * Sets the maximum number of words in the meeting summary.
         */
        word_limit?: number;
      }

      /**
       * Transcription Configurations
       */
      export interface Transcription {
        /**
         * Adds specific terms to improve accurate detection during transcription.
         */
        keywords?: Array<string>;

        /**
         * Specifies the language code for transcription to ensure accurate results. If
         * omitted, the language is auto-detected for post-meeting (Whisper) transcription.
         */
        language?: 'en-US' | 'en-IN' | 'de' | 'hi' | 'sv' | 'ru' | 'pl' | 'el' | 'fr' | 'nl';

        /**
         * Control the inclusion of offensive language in transcriptions.
         */
        profanity_filter?: boolean;
      }
    }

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
}

export interface MeetingAddParticipantResponse {
  /**
   * Success status of the operation
   */
  success: boolean;

  /**
   * Represents a participant.
   */
  data?: MeetingAddParticipantResponse.Data;
}

export namespace MeetingAddParticipantResponse {
  /**
   * Represents a participant.
   */
  export interface Data {
    /**
     * ID of the participant.
     */
    id: string;

    /**
     * The participant's auth token that can be used for joining a meeting from the
     * client side.
     */
    token: string;

    /**
     * When this object was created. The time is returned in ISO format.
     */
    created_at: string;

    /**
     * A unique participant ID generated by the client.
     */
    custom_participant_id: string;

    /**
     * Preset applied to the participant.
     */
    preset_name: string;

    /**
     * When this object was updated. The time is returned in ISO format.
     */
    updated_at: string;

    /**
     * Time at which the token stops being valid, in UTC. Returned when adding a
     * participant.
     */
    expires_on?: string;

    /**
     * Name of the participant.
     */
    name?: string | null;

    /**
     * Time from which the token is valid, in UTC. Returned when adding a participant.
     */
    not_before?: string;

    /**
     * URL to a picture of the participant.
     */
    picture?: string | null;
  }
}

export interface MeetingDeleteMeetingParticipantResponse {
  /**
   * Success status of the operation
   */
  success: boolean;

  /**
   * Data returned by the operation
   */
  data?: MeetingDeleteMeetingParticipantResponse.Data;
}

export namespace MeetingDeleteMeetingParticipantResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
    /**
     * Timestamp this object was created at. The time is returned in ISO format.
     */
    created_at: string;

    /**
     * A unique participant ID generated by the client.
     */
    custom_participant_id: string;

    /**
     * ID of the preset applied to this participant.
     */
    preset_id: string;

    /**
     * Timestamp this object was updated at. The time is returned in ISO format.
     */
    updated_at: string;
  }
}

export interface MeetingEditParticipantResponse {
  /**
   * Success status of the operation
   */
  success: boolean;

  /**
   * Represents a participant.
   */
  data?: MeetingEditParticipantResponse.Data;
}

export namespace MeetingEditParticipantResponse {
  /**
   * Represents a participant.
   */
  export interface Data {
    /**
     * ID of the participant.
     */
    id: string;

    /**
     * The participant's auth token that can be used for joining a meeting from the
     * client side.
     */
    token: string;

    /**
     * When this object was created. The time is returned in ISO format.
     */
    created_at: string;

    /**
     * A unique participant ID generated by the client.
     */
    custom_participant_id: string;

    /**
     * Preset applied to the participant.
     */
    preset_name: string;

    /**
     * When this object was updated. The time is returned in ISO format.
     */
    updated_at: string;

    /**
     * Time at which the token stops being valid, in UTC. Returned when adding a
     * participant.
     */
    expires_on?: string;

    /**
     * Name of the participant.
     */
    name?: string | null;

    /**
     * Time from which the token is valid, in UTC. Returned when adding a participant.
     */
    not_before?: string;

    /**
     * URL to a picture of the participant.
     */
    picture?: string | null;
  }
}

export interface MeetingGetResponse {
  data: Array<MeetingGetResponse.Data>;

  paging: MeetingGetResponse.Paging;

  success: boolean;
}

export namespace MeetingGetResponse {
  export interface Data {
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
    recording_config?: Data.RecordingConfig;

    /**
     * Time in seconds, for which a session remains active, after the last participant
     * has left the meeting.
     */
    session_keep_alive_time_in_secs?: number;

    /**
     * SIP dial-in details. `null` if SIP is not enabled for the meeting.
     */
    sip?: Data.Sip | null;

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

  export namespace Data {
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

  export interface Paging {
    end_offset: number;

    start_offset: number;

    total_count: number;
  }
}

export interface MeetingGetMeetingByIDResponse {
  /**
   * Success status of the operation
   */
  success: boolean;

  /**
   * Data returned by the operation
   */
  data?: MeetingGetMeetingByIDResponse.Data;
}

export namespace MeetingGetMeetingByIDResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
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
     * The AI Config allows you to customize the behavior of meeting transcriptions and
     * summaries
     */
    ai_config?: Data.AIConfig;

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
    recording_config?: Data.RecordingConfig;

    /**
     * Time in seconds, for which a session remains active, after the last participant
     * has left the meeting.
     */
    session_keep_alive_time_in_secs?: number;

    /**
     * SIP dial-in details. `null` if SIP is not enabled for the meeting.
     */
    sip?: Data.Sip | null;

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

  export namespace Data {
    /**
     * The AI Config allows you to customize the behavior of meeting transcriptions and
     * summaries
     */
    export interface AIConfig {
      /**
       * Summary Config
       */
      summarization?: AIConfig.Summarization;

      /**
       * Transcription Configurations
       */
      transcription?: AIConfig.Transcription;
    }

    export namespace AIConfig {
      /**
       * Summary Config
       */
      export interface Summarization {
        /**
         * Defines the style of the summary, such as general, team meeting, or sales call.
         */
        summary_type?:
          | 'general'
          | 'team_meeting'
          | 'sales_call'
          | 'client_check_in'
          | 'interview'
          | 'daily_standup'
          | 'one_on_one_meeting'
          | 'lecture'
          | 'code_review';

        /**
         * Determines the text format of the summary, such as plain text or markdown.
         */
        text_format?: 'plain_text' | 'markdown';

        /**
         * Sets the maximum number of words in the meeting summary.
         */
        word_limit?: number;
      }

      /**
       * Transcription Configurations
       */
      export interface Transcription {
        /**
         * Adds specific terms to improve accurate detection during transcription.
         */
        keywords?: Array<string>;

        /**
         * Specifies the language code for transcription to ensure accurate results. If
         * omitted, the language is auto-detected for post-meeting (Whisper) transcription.
         */
        language?: 'en-US' | 'en-IN' | 'de' | 'hi' | 'sv' | 'ru' | 'pl' | 'el' | 'fr' | 'nl';

        /**
         * Control the inclusion of offensive language in transcriptions.
         */
        profanity_filter?: boolean;
      }
    }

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
}

export interface MeetingGetMeetingParticipantResponse {
  /**
   * Data returned by the operation
   */
  data: MeetingGetMeetingParticipantResponse.Data;

  /**
   * Success status of the operation
   */
  success: boolean;
}

export namespace MeetingGetMeetingParticipantResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
    /**
     * ID of the participant.
     */
    id: string;

    /**
     * When this object was created. The time is returned in ISO format.
     */
    created_at: string;

    /**
     * A unique participant ID generated by the client.
     */
    custom_participant_id: string;

    /**
     * Preset applied to the participant.
     */
    preset_name: string;

    /**
     * When this object was updated. The time is returned in ISO format.
     */
    updated_at: string;

    /**
     * Name of the participant.
     */
    name?: string | null;

    /**
     * URL to a picture of the participant.
     */
    picture?: string | null;
  }
}

export interface MeetingGetMeetingParticipantsResponse {
  data: Array<MeetingGetMeetingParticipantsResponse.Data>;

  paging: MeetingGetMeetingParticipantsResponse.Paging;

  success: boolean;
}

export namespace MeetingGetMeetingParticipantsResponse {
  /**
   * Represents a participant.
   */
  export interface Data {
    /**
     * ID of the participant.
     */
    id: string;

    /**
     * When this object was created. The time is returned in ISO format.
     */
    created_at: string;

    /**
     * A unique participant ID generated by the client.
     */
    custom_participant_id: string;

    /**
     * Preset applied to the participant.
     */
    preset_name: string;

    /**
     * When this object was updated. The time is returned in ISO format.
     */
    updated_at: string;

    /**
     * Name of the participant.
     */
    name?: string | null;

    /**
     * URL to a picture of the participant.
     */
    picture?: string | null;
  }

  export interface Paging {
    end_offset: number;

    start_offset: number;

    total_count: number;
  }
}

export interface MeetingRefreshParticipantTokenResponse {
  /**
   * Data returned by the operation
   */
  data: MeetingRefreshParticipantTokenResponse.Data;

  /**
   * Success status of the operation
   */
  success: boolean;
}

export namespace MeetingRefreshParticipantTokenResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
    /**
     * Regenerated participant's authentication token.
     */
    token: string;

    /**
     * Time at which the token stops being valid, in UTC.
     */
    expires_on: string;

    /**
     * Time from which the token is valid, in UTC.
     */
    not_before: string;
  }
}

export interface MeetingReplaceMeetingByIDResponse {
  /**
   * Success status of the operation
   */
  success: boolean;

  /**
   * Data returned by the operation
   */
  data?: MeetingReplaceMeetingByIDResponse.Data;
}

export namespace MeetingReplaceMeetingByIDResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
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
     * The AI Config allows you to customize the behavior of meeting transcriptions and
     * summaries
     */
    ai_config?: Data.AIConfig;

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
    recording_config?: Data.RecordingConfig;

    /**
     * Time in seconds, for which a session remains active, after the last participant
     * has left the meeting.
     */
    session_keep_alive_time_in_secs?: number;

    /**
     * SIP dial-in details. `null` if SIP is not enabled for the meeting.
     */
    sip?: Data.Sip | null;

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

  export namespace Data {
    /**
     * The AI Config allows you to customize the behavior of meeting transcriptions and
     * summaries
     */
    export interface AIConfig {
      /**
       * Summary Config
       */
      summarization?: AIConfig.Summarization;

      /**
       * Transcription Configurations
       */
      transcription?: AIConfig.Transcription;
    }

    export namespace AIConfig {
      /**
       * Summary Config
       */
      export interface Summarization {
        /**
         * Defines the style of the summary, such as general, team meeting, or sales call.
         */
        summary_type?:
          | 'general'
          | 'team_meeting'
          | 'sales_call'
          | 'client_check_in'
          | 'interview'
          | 'daily_standup'
          | 'one_on_one_meeting'
          | 'lecture'
          | 'code_review';

        /**
         * Determines the text format of the summary, such as plain text or markdown.
         */
        text_format?: 'plain_text' | 'markdown';

        /**
         * Sets the maximum number of words in the meeting summary.
         */
        word_limit?: number;
      }

      /**
       * Transcription Configurations
       */
      export interface Transcription {
        /**
         * Adds specific terms to improve accurate detection during transcription.
         */
        keywords?: Array<string>;

        /**
         * Specifies the language code for transcription to ensure accurate results. If
         * omitted, the language is auto-detected for post-meeting (Whisper) transcription.
         */
        language?: 'en-US' | 'en-IN' | 'de' | 'hi' | 'sv' | 'ru' | 'pl' | 'el' | 'fr' | 'nl';

        /**
         * Control the inclusion of offensive language in transcriptions.
         */
        profanity_filter?: boolean;
      }
    }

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
}

export interface MeetingReplaceParticipantResponse {
  /**
   * Success status of the operation
   */
  success: boolean;

  /**
   * Represents a participant.
   */
  data?: MeetingReplaceParticipantResponse.Data;
}

export namespace MeetingReplaceParticipantResponse {
  /**
   * Represents a participant.
   */
  export interface Data {
    /**
     * ID of the participant.
     */
    id: string;

    /**
     * The participant's auth token that can be used for joining a meeting from the
     * client side.
     */
    token: string;

    /**
     * When this object was created. The time is returned in ISO format.
     */
    created_at: string;

    /**
     * A unique participant ID generated by the client.
     */
    custom_participant_id: string;

    /**
     * Preset applied to the participant.
     */
    preset_name: string;

    /**
     * When this object was updated. The time is returned in ISO format.
     */
    updated_at: string;

    /**
     * Time at which the token stops being valid, in UTC. Returned when adding a
     * participant.
     */
    expires_on?: string;

    /**
     * Name of the participant.
     */
    name?: string | null;

    /**
     * Time from which the token is valid, in UTC. Returned when adding a participant.
     */
    not_before?: string;

    /**
     * URL to a picture of the participant.
     */
    picture?: string | null;
  }
}

export interface MeetingRevokeParticipantTokenResponse {
  /**
   * Data returned by the operation
   */
  data: MeetingRevokeParticipantTokenResponse.Data;

  /**
   * Success status of the operation
   */
  success: boolean;
}

export namespace MeetingRevokeParticipantTokenResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
    /**
     * The revoked participant authentication token.
     */
    token: string;
  }
}

export interface MeetingUpdateMeetingByIDResponse {
  /**
   * Success status of the operation
   */
  success: boolean;

  /**
   * Data returned by the operation
   */
  data?: MeetingUpdateMeetingByIDResponse.Data;
}

export namespace MeetingUpdateMeetingByIDResponse {
  /**
   * Data returned by the operation
   */
  export interface Data {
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
     * The AI Config allows you to customize the behavior of meeting transcriptions and
     * summaries
     */
    ai_config?: Data.AIConfig;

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
    recording_config?: Data.RecordingConfig;

    /**
     * Time in seconds, for which a session remains active, after the last participant
     * has left the meeting.
     */
    session_keep_alive_time_in_secs?: number;

    /**
     * SIP dial-in details. `null` if SIP is not enabled for the meeting.
     */
    sip?: Data.Sip | null;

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

  export namespace Data {
    /**
     * The AI Config allows you to customize the behavior of meeting transcriptions and
     * summaries
     */
    export interface AIConfig {
      /**
       * Summary Config
       */
      summarization?: AIConfig.Summarization;

      /**
       * Transcription Configurations
       */
      transcription?: AIConfig.Transcription;
    }

    export namespace AIConfig {
      /**
       * Summary Config
       */
      export interface Summarization {
        /**
         * Defines the style of the summary, such as general, team meeting, or sales call.
         */
        summary_type?:
          | 'general'
          | 'team_meeting'
          | 'sales_call'
          | 'client_check_in'
          | 'interview'
          | 'daily_standup'
          | 'one_on_one_meeting'
          | 'lecture'
          | 'code_review';

        /**
         * Determines the text format of the summary, such as plain text or markdown.
         */
        text_format?: 'plain_text' | 'markdown';

        /**
         * Sets the maximum number of words in the meeting summary.
         */
        word_limit?: number;
      }

      /**
       * Transcription Configurations
       */
      export interface Transcription {
        /**
         * Adds specific terms to improve accurate detection during transcription.
         */
        keywords?: Array<string>;

        /**
         * Specifies the language code for transcription to ensure accurate results. If
         * omitted, the language is auto-detected for post-meeting (Whisper) transcription.
         */
        language?: 'en-US' | 'en-IN' | 'de' | 'hi' | 'sv' | 'ru' | 'pl' | 'el' | 'fr' | 'nl';

        /**
         * Control the inclusion of offensive language in transcriptions.
         */
        profanity_filter?: boolean;
      }
    }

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
}

export interface MeetingCreateParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Body param: The AI Config allows you to customize the behavior of meeting
   * transcriptions and summaries
   */
  ai_config?: MeetingCreateParams.AIConfig;

  /**
   * Body param: Lets phones and SIP systems dial in to the meeting. The response
   * includes the SIP URI and credentials in `sip`. Ignored when replacing a meeting
   * with `PUT`.
   */
  enable_sip?: boolean;

  /**
   * Body param: Specifies if the meeting should start getting livestreamed on start.
   */
  live_stream_on_start?: boolean | null;

  /**
   * Body param: If a meeting is set to persist_chat, meeting chat would remain for a
   * week within the meeting space.
   */
  persist_chat?: boolean;

  /**
   * Body param: Specifies if the meeting should start getting recorded as soon as
   * someone joins the meeting.
   */
  record_on_start?: boolean | null;

  /**
   * Body param: Recording Configurations to be used for this meeting. This level of
   * configs takes higher preference over App level configs on the RealtimeKit
   * developer portal.
   */
  recording_config?: MeetingCreateParams.RecordingConfig;

  /**
   * Body param: Time in seconds, for which a session remains active, after the last
   * participant has left the meeting.
   */
  session_keep_alive_time_in_secs?: number;

  /**
   * Body param: Automatically generate summary of meetings using transcripts.
   * Requires Transcriptions to be enabled, and can be retrieved via Webhooks or
   * summary API.
   */
  summarize_on_end?: boolean;

  /**
   * Body param: Title of the meeting
   */
  title?: string | null;

  /**
   * Body param: Automatically generate transcripts when the meeting ends.
   */
  transcribe_on_end?: boolean;
}

export namespace MeetingCreateParams {
  /**
   * The AI Config allows you to customize the behavior of meeting transcriptions and
   * summaries
   */
  export interface AIConfig {
    /**
     * Summary Config
     */
    summarization?: AIConfig.Summarization;

    /**
     * Transcription Configurations
     */
    transcription?: AIConfig.Transcription;
  }

  export namespace AIConfig {
    /**
     * Summary Config
     */
    export interface Summarization {
      /**
       * Defines the style of the summary, such as general, team meeting, or sales call.
       */
      summary_type?:
        | 'general'
        | 'team_meeting'
        | 'sales_call'
        | 'client_check_in'
        | 'interview'
        | 'daily_standup'
        | 'one_on_one_meeting'
        | 'lecture'
        | 'code_review';

      /**
       * Determines the text format of the summary, such as plain text or markdown.
       */
      text_format?: 'plain_text' | 'markdown';

      /**
       * Sets the maximum number of words in the meeting summary.
       */
      word_limit?: number;
    }

    /**
     * Transcription Configurations
     */
    export interface Transcription {
      /**
       * Adds specific terms to improve accurate detection during transcription.
       */
      keywords?: Array<string>;

      /**
       * Specifies the language code for transcription to ensure accurate results. If
       * omitted, the language is auto-detected for post-meeting (Whisper) transcription.
       */
      language?: 'en-US' | 'en-IN' | 'de' | 'hi' | 'sv' | 'ru' | 'pl' | 'el' | 'fr' | 'nl';

      /**
       * Control the inclusion of offensive language in transcriptions.
       */
      profanity_filter?: boolean;
    }
  }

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
}

export interface MeetingAddParticipantParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Body param: A unique participant ID. You must specify a unique ID for the
   * participant, for example, UUID, email address, and so on.
   */
  custom_participant_id: string;

  /**
   * Body param: Name of the preset to apply to this participant.
   */
  preset_name: string;

  /**
   * Body param: Validity window of the participant authentication token. The window
   * is [not_before, expires_on) and cannot be longer than 100 days. Defaults to a
   * token valid from now for 100 days.
   */
  token?: MeetingAddParticipantParams.Token;

  /**
   * Body param: (Optional) Name of the participant.
   */
  name?: string | null;

  /**
   * Body param: (Optional) A URL to a picture to be used for the participant.
   */
  picture?: string | null;
}

export namespace MeetingAddParticipantParams {
  /**
   * Validity window of the participant authentication token. The window is
   * [not_before, expires_on) and cannot be longer than 100 days. Defaults to a token
   * valid from now for 100 days.
   */
  export interface Token {
    /**
     * RFC 3339 timestamp with a timezone at or after which the token cannot be used.
     * Must be in the future. Defaults to not_before plus 100 days.
     */
    expires_on?: string;

    /**
     * RFC 3339 timestamp with a timezone before which the token cannot be used.
     * Defaults to the current time. May be in the past.
     */
    not_before?: string;
  }
}

export interface MeetingDeleteMeetingParticipantParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;

  /**
   * ID of the meeting. You can fetch the meeting ID using the create a meeting API.
   */
  meeting_id: string;
}

export interface MeetingEditParticipantParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Path param: ID of the meeting. You can fetch the meeting ID using the create a
   * meeting API.
   */
  meeting_id: string;

  /**
   * Body param: (Optional) Name of the participant.
   */
  name?: string | null;

  /**
   * Body param: (Optional) A URL to a picture to be used for the participant.
   */
  picture?: string | null;

  /**
   * Body param: (Optional) Name of the preset to apply to this participant.
   */
  preset_name?: string | null;
}

export interface MeetingGetParams {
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
   * Query param: The start time range for which you want to retrieve the meetings.
   * The time must be specified in ISO format.
   */
  start_time?: string;

  /**
   * Query param: Filter meetings by status.
   */
  status?: 'ACTIVE' | 'INACTIVE';
}

export interface MeetingGetMeetingByIDParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Query param
   */
  name?: string;
}

export interface MeetingGetMeetingParticipantParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;

  /**
   * ID of the meeting. You can fetch the meeting ID using the create a meeting API.
   */
  meeting_id: string;
}

export interface MeetingGetMeetingParticipantsParams {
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
   * Query param: Number of results per page
   */
  per_page?: number;
}

export interface MeetingRefreshParticipantTokenParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Path param: ID of the meeting. You can fetch the meeting ID using the create a
   * meeting API.
   */
  meeting_id: string;

  /**
   * Body param: RFC 3339 timestamp with a timezone at or after which the token
   * cannot be used. Must be in the future. Defaults to not_before plus 100 days.
   */
  expires_on?: string;

  /**
   * Body param: RFC 3339 timestamp with a timezone before which the token cannot be
   * used. Defaults to the current time. May be in the past.
   */
  not_before?: string;
}

export interface MeetingReplaceMeetingByIDParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Body param: The AI Config allows you to customize the behavior of meeting
   * transcriptions and summaries
   */
  ai_config?: MeetingReplaceMeetingByIDParams.AIConfig;

  /**
   * Body param: Lets phones and SIP systems dial in to the meeting. The response
   * includes the SIP URI and credentials in `sip`. Ignored when replacing a meeting
   * with `PUT`.
   */
  enable_sip?: boolean;

  /**
   * Body param: Specifies if the meeting should start getting livestreamed on start.
   */
  live_stream_on_start?: boolean | null;

  /**
   * Body param: If a meeting is set to persist_chat, meeting chat would remain for a
   * week within the meeting space.
   */
  persist_chat?: boolean;

  /**
   * Body param: Specifies if the meeting should start getting recorded as soon as
   * someone joins the meeting.
   */
  record_on_start?: boolean | null;

  /**
   * Body param: Recording Configurations to be used for this meeting. This level of
   * configs takes higher preference over App level configs on the RealtimeKit
   * developer portal.
   */
  recording_config?: MeetingReplaceMeetingByIDParams.RecordingConfig;

  /**
   * Body param: Time in seconds, for which a session remains active, after the last
   * participant has left the meeting.
   */
  session_keep_alive_time_in_secs?: number;

  /**
   * Body param: Automatically generate summary of meetings using transcripts.
   * Requires Transcriptions to be enabled, and can be retrieved via Webhooks or
   * summary API.
   */
  summarize_on_end?: boolean;

  /**
   * Body param: Title of the meeting
   */
  title?: string | null;

  /**
   * Body param: Automatically generate transcripts when the meeting ends.
   */
  transcribe_on_end?: boolean;
}

export namespace MeetingReplaceMeetingByIDParams {
  /**
   * The AI Config allows you to customize the behavior of meeting transcriptions and
   * summaries
   */
  export interface AIConfig {
    /**
     * Summary Config
     */
    summarization?: AIConfig.Summarization;

    /**
     * Transcription Configurations
     */
    transcription?: AIConfig.Transcription;
  }

  export namespace AIConfig {
    /**
     * Summary Config
     */
    export interface Summarization {
      /**
       * Defines the style of the summary, such as general, team meeting, or sales call.
       */
      summary_type?:
        | 'general'
        | 'team_meeting'
        | 'sales_call'
        | 'client_check_in'
        | 'interview'
        | 'daily_standup'
        | 'one_on_one_meeting'
        | 'lecture'
        | 'code_review';

      /**
       * Determines the text format of the summary, such as plain text or markdown.
       */
      text_format?: 'plain_text' | 'markdown';

      /**
       * Sets the maximum number of words in the meeting summary.
       */
      word_limit?: number;
    }

    /**
     * Transcription Configurations
     */
    export interface Transcription {
      /**
       * Adds specific terms to improve accurate detection during transcription.
       */
      keywords?: Array<string>;

      /**
       * Specifies the language code for transcription to ensure accurate results. If
       * omitted, the language is auto-detected for post-meeting (Whisper) transcription.
       */
      language?: 'en-US' | 'en-IN' | 'de' | 'hi' | 'sv' | 'ru' | 'pl' | 'el' | 'fr' | 'nl';

      /**
       * Control the inclusion of offensive language in transcriptions.
       */
      profanity_filter?: boolean;
    }
  }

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
}

export interface MeetingReplaceParticipantParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Path param: ID of the meeting. You can fetch the meeting ID using the create a
   * meeting API.
   */
  meeting_id: string;

  /**
   * Body param: Unique participant ID accepted by the replace participant API.
   */
  custom_participant_id: string;

  /**
   * Body param: Name of the preset to apply to this participant.
   */
  preset_name: string;

  /**
   * Body param: (Optional) Name of the participant.
   */
  name?: string | null;

  /**
   * Body param: (Optional) A URL to a picture to be used for the participant.
   */
  picture?: string | null;
}

export interface MeetingRevokeParticipantTokenParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;

  /**
   * ID of the meeting. You can fetch the meeting ID using the create a meeting API.
   */
  meeting_id: string;
}

export interface MeetingUpdateMeetingByIDParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Body param: The AI Config allows you to customize the behavior of meeting
   * transcriptions and summaries
   */
  ai_config?: MeetingUpdateMeetingByIDParams.AIConfig;

  /**
   * Body param: Turns SIP dial-in on or off. Turning it off deletes the SIP URI and
   * credentials; calls already in progress continue. Turning it on again creates a
   * new SIP URI and credentials.
   */
  enable_sip?: boolean;

  /**
   * Body param: Specifies if the meeting should start getting livestreamed on start.
   */
  live_stream_on_start?: boolean;

  /**
   * Body param: If a meeting is updated to persist_chat, meeting chat would remain
   * for a week within the meeting space.
   */
  persist_chat?: boolean;

  /**
   * Body param: Specifies if the meeting should start getting recorded as soon as
   * someone joins the meeting.
   */
  record_on_start?: boolean;

  /**
   * Body param: Recording Configurations to be used for this meeting. This level of
   * configs takes higher preference over App level configs on the RealtimeKit
   * developer portal.
   */
  recording_config?: MeetingUpdateMeetingByIDParams.RecordingConfig;

  /**
   * Body param: Time in seconds, for which a session remains active, after the last
   * participant has left the meeting.
   */
  session_keep_alive_time_in_secs?: number;

  /**
   * Body param: Whether the meeting is `ACTIVE` or `INACTIVE`. Users will not be
   * able to join an `INACTIVE` meeting.
   */
  status?: 'ACTIVE' | 'INACTIVE';

  /**
   * Body param: Automatically generate summary of meetings using transcripts.
   * Requires Transcriptions to be enabled, and can be retrieved via Webhooks or
   * summary API.
   */
  summarize_on_end?: boolean;

  /**
   * Body param: Title of the meeting
   */
  title?: string;

  /**
   * Body param: Automatically generate transcripts when the meeting ends.
   */
  transcribe_on_end?: boolean;
}

export namespace MeetingUpdateMeetingByIDParams {
  /**
   * The AI Config allows you to customize the behavior of meeting transcriptions and
   * summaries
   */
  export interface AIConfig {
    /**
     * Summary Config
     */
    summarization?: AIConfig.Summarization;

    /**
     * Transcription Configurations
     */
    transcription?: AIConfig.Transcription;
  }

  export namespace AIConfig {
    /**
     * Summary Config
     */
    export interface Summarization {
      /**
       * Defines the style of the summary, such as general, team meeting, or sales call.
       */
      summary_type?:
        | 'general'
        | 'team_meeting'
        | 'sales_call'
        | 'client_check_in'
        | 'interview'
        | 'daily_standup'
        | 'one_on_one_meeting'
        | 'lecture'
        | 'code_review';

      /**
       * Determines the text format of the summary, such as plain text or markdown.
       */
      text_format?: 'plain_text' | 'markdown';

      /**
       * Sets the maximum number of words in the meeting summary.
       */
      word_limit?: number;
    }

    /**
     * Transcription Configurations
     */
    export interface Transcription {
      /**
       * Adds specific terms to improve accurate detection during transcription.
       */
      keywords?: Array<string>;

      /**
       * Specifies the language code for transcription to ensure accurate results. If
       * omitted, the language is auto-detected for post-meeting (Whisper) transcription.
       */
      language?: 'en-US' | 'en-IN' | 'de' | 'hi' | 'sv' | 'ru' | 'pl' | 'el' | 'fr' | 'nl';

      /**
       * Control the inclusion of offensive language in transcriptions.
       */
      profanity_filter?: boolean;
    }
  }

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
}

export declare namespace Meetings {
  export {
    type MeetingCreateResponse as MeetingCreateResponse,
    type MeetingAddParticipantResponse as MeetingAddParticipantResponse,
    type MeetingDeleteMeetingParticipantResponse as MeetingDeleteMeetingParticipantResponse,
    type MeetingEditParticipantResponse as MeetingEditParticipantResponse,
    type MeetingGetResponse as MeetingGetResponse,
    type MeetingGetMeetingByIDResponse as MeetingGetMeetingByIDResponse,
    type MeetingGetMeetingParticipantResponse as MeetingGetMeetingParticipantResponse,
    type MeetingGetMeetingParticipantsResponse as MeetingGetMeetingParticipantsResponse,
    type MeetingRefreshParticipantTokenResponse as MeetingRefreshParticipantTokenResponse,
    type MeetingReplaceMeetingByIDResponse as MeetingReplaceMeetingByIDResponse,
    type MeetingReplaceParticipantResponse as MeetingReplaceParticipantResponse,
    type MeetingRevokeParticipantTokenResponse as MeetingRevokeParticipantTokenResponse,
    type MeetingUpdateMeetingByIDResponse as MeetingUpdateMeetingByIDResponse,
    type MeetingCreateParams as MeetingCreateParams,
    type MeetingAddParticipantParams as MeetingAddParticipantParams,
    type MeetingDeleteMeetingParticipantParams as MeetingDeleteMeetingParticipantParams,
    type MeetingEditParticipantParams as MeetingEditParticipantParams,
    type MeetingGetParams as MeetingGetParams,
    type MeetingGetMeetingByIDParams as MeetingGetMeetingByIDParams,
    type MeetingGetMeetingParticipantParams as MeetingGetMeetingParticipantParams,
    type MeetingGetMeetingParticipantsParams as MeetingGetMeetingParticipantsParams,
    type MeetingRefreshParticipantTokenParams as MeetingRefreshParticipantTokenParams,
    type MeetingReplaceMeetingByIDParams as MeetingReplaceMeetingByIDParams,
    type MeetingReplaceParticipantParams as MeetingReplaceParticipantParams,
    type MeetingRevokeParticipantTokenParams as MeetingRevokeParticipantTokenParams,
    type MeetingUpdateMeetingByIDParams as MeetingUpdateMeetingByIDParams,
  };
}
