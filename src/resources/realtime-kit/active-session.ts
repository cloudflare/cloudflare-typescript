// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseActiveSession extends APIResource {
  static override readonly _key: readonly ['realtimeKit', 'activeSession'] = Object.freeze([
    'realtimeKit',
    'activeSession',
  ] as const);

  /**
   * Creates a new poll in an active session for the given meeting ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.activeSession.createPoll(
   *     'meeting_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       options: ['string'],
   *       question: 'question',
   *     },
   *   );
   * ```
   */
  createPoll(
    meetingID: string,
    params: ActiveSessionCreatePollParams,
    options?: RequestOptions,
  ): APIPromise<ActiveSessionCreatePollResponse> {
    const { account_id, app_id, ...body } = params;
    return this._client.post(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}/active-session/poll`,
      { body, ...options },
    );
  }

  /**
   * Returns details of an ongoing active session for the given meeting ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.activeSession.getActiveSession(
   *     'meeting_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  getActiveSession(
    meetingID: string,
    params: ActiveSessionGetActiveSessionParams,
    options?: RequestOptions,
  ): APIPromise<ActiveSessionGetActiveSessionResponse> {
    const { account_id, app_id } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}/active-session`,
      options,
    );
  }

  /**
   * Kicks all participants from an active session for the given meeting ID and ends
   * the session. Participants in connected breakout rooms are kicked as well.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.activeSession.kickAllParticipants(
   *     'meeting_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  kickAllParticipants(
    meetingID: string,
    params: ActiveSessionKickAllParticipantsParams,
    options?: RequestOptions,
  ): APIPromise<ActiveSessionKickAllParticipantsResponse> {
    const { account_id, app_id } = params;
    return this._client.post(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}/active-session/kick-all`,
      options,
    );
  }

  /**
   * Kicks one or more participants from an active session using their participant
   * IDs. Every connection of each participant is removed from the session.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.activeSession.kickParticipants(
   *     'meeting_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       participant_ids: [
   *         '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *       ],
   *     },
   *   );
   * ```
   */
  kickParticipants(
    meetingID: string,
    params: ActiveSessionKickParticipantsParams,
    options?: RequestOptions,
  ): APIPromise<ActiveSessionKickParticipantsResponse> {
    const { account_id, app_id, ...body } = params;
    return this._client.post(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}/active-session/kick`,
      { body, ...options },
    );
  }

  /**
   * Mutes the microphone of all participants of an active session for the given
   * meeting ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.activeSession.muteAllParticipants(
   *     'meeting_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  muteAllParticipants(
    meetingID: string,
    params: ActiveSessionMuteAllParticipantsParams,
    options?: RequestOptions,
  ): APIPromise<ActiveSessionMuteAllParticipantsResponse> {
    const { account_id, app_id, ...body } = params;
    return this._client.post(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}/active-session/mute-all`,
      { body, ...options },
    );
  }

  /**
   * Mutes the microphone of one or more participants of an active session using
   * their participant IDs.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.activeSession.muteParticipants(
   *     'meeting_id',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       participant_ids: ['string'],
   *     },
   *   );
   * ```
   */
  muteParticipants(
    meetingID: string,
    params: ActiveSessionMuteParticipantsParams,
    options?: RequestOptions,
  ): APIPromise<ActiveSessionMuteParticipantsResponse> {
    const { account_id, app_id, ...body } = params;
    return this._client.post(
      path`/accounts/${account_id}/realtime/kit/${app_id}/meetings/${meetingID}/active-session/mute`,
      { body, ...options },
    );
  }
}
export class ActiveSession extends BaseActiveSession {}

export interface ActiveSessionCreatePollResponse {
  data?: ActiveSessionCreatePollResponse.Data;

  success?: boolean;
}

export namespace ActiveSessionCreatePollResponse {
  export interface Data {
    action?: string;

    poll?: Data.Poll;
  }

  export namespace Data {
    export interface Poll {
      /**
       * ID of the poll
       */
      id: string;

      /**
       * Answer options
       */
      options: Array<Poll.Option>;

      /**
       * Question asked by the poll
       */
      question: string;

      anonymous?: boolean;

      created_by?: string;

      hide_votes?: boolean;

      voted?: Array<string>;
    }

    export namespace Poll {
      export interface Option {
        count: number;

        /**
         * Text of the answer option
         */
        text: string;

        votes: Array<Option.Vote>;
      }

      export namespace Option {
        export interface Vote {
          id: string;

          name: string;
        }
      }
    }
  }
}

export interface ActiveSessionGetActiveSessionResponse {
  data?: ActiveSessionGetActiveSessionResponse.Data;

  success?: boolean;
}

export namespace ActiveSessionGetActiveSessionResponse {
  export interface Data {
    /**
     * ID of the session
     */
    id: string;

    /**
     * ID of the meeting this session is associated with. In the case of V2 meetings,
     * it is always a UUID. In V1 meetings, it is a room name of the form
     * `abcdef-ghijkl`
     */
    associated_id: string;

    /**
     * timestamp when session created
     */
    created_at: string;

    /**
     * number of participants currently in the session
     */
    live_participants: number;

    /**
     * number of maximum participants that were in the session
     */
    max_concurrent_participants: number;

    /**
     * Title of the meeting this session belongs to
     */
    meeting_display_name: string;

    /**
     * number of minutes consumed since the session started
     */
    minutes_consumed: number;

    /**
     * App id that hosted this session
     */
    organization_id: string;

    /**
     * timestamp when session started
     */
    started_at: string;

    /**
     * current status of session
     */
    status: 'LIVE' | 'ENDED';

    /**
     * type of session
     */
    type: 'meeting' | 'livestream' | 'participant';

    /**
     * timestamp when session was last updated
     */
    updated_at: string;

    breakout_rooms?: Array<unknown>;

    /**
     * timestamp when session ended
     */
    ended_at?: string | null;
  }
}

export interface ActiveSessionKickAllParticipantsResponse {
  data?: ActiveSessionKickAllParticipantsResponse.Data;

  success?: boolean;
}

export namespace ActiveSessionKickAllParticipantsResponse {
  export interface Data {
    action?: 'kick-all';

    /**
     * Number of connections (peers) that were in the session when it was ended.
     */
    kicked_participants_count?: number;
  }
}

export interface ActiveSessionKickParticipantsResponse {
  data?: ActiveSessionKickParticipantsResponse.Data;

  success?: boolean;
}

export namespace ActiveSessionKickParticipantsResponse {
  export interface Data {
    action?: 'kick';

    /**
     * Participants the kick was requested for.
     */
    participants?: Array<Data.Participant>;
  }

  export namespace Data {
    export interface Participant {
      /**
       * ID of the participant
       */
      id: string;
    }
  }
}

export interface ActiveSessionMuteAllParticipantsResponse {
  data?: ActiveSessionMuteAllParticipantsResponse.Data;

  success?: boolean;
}

export namespace ActiveSessionMuteAllParticipantsResponse {
  export interface Data {
    action?: 'mute-all';

    /**
     * Number of connections (peers) whose microphone was unmuted and has been muted by
     * this request.
     */
    muted_participants_count?: number;
  }
}

export interface ActiveSessionMuteParticipantsResponse {
  data?: ActiveSessionMuteParticipantsResponse.Data;

  success?: boolean;
}

export namespace ActiveSessionMuteParticipantsResponse {
  export interface Data {
    action?: 'mute';

    /**
     * Participants the mute was requested for.
     */
    participants?: Array<Data.Participant>;
  }

  export namespace Data {
    export interface Participant {
      /**
       * ID of the participant
       */
      id: string;
    }
  }
}

export interface ActiveSessionCreatePollParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Body param: Different options for the question
   */
  options: Array<string>;

  /**
   * Body param: Question of the poll
   */
  question: string;

  /**
   * Body param: if voters on a poll are anonymous
   */
  anonymous?: boolean;

  /**
   * Body param: if votes on an option are visible before a person votes
   */
  hide_votes?: boolean;
}

export interface ActiveSessionGetActiveSessionParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;
}

export interface ActiveSessionKickAllParticipantsParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;
}

export interface ActiveSessionKickParticipantsParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Body param: IDs of the participants to kick, as returned when the participants
   * were added to the meeting.
   */
  participant_ids: Array<string>;
}

export interface ActiveSessionMuteAllParticipantsParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * @deprecated Body param: This field is ignored. Muted participants can unmute
   * themselves if their preset allows them to produce audio.
   */
  allow_unmute?: boolean;
}

export interface ActiveSessionMuteParticipantsParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Body param: IDs of the participants to mute, as returned when the participants
   * were added to the meeting.
   */
  participant_ids: Array<string>;
}

export declare namespace ActiveSession {
  export {
    type ActiveSessionCreatePollResponse as ActiveSessionCreatePollResponse,
    type ActiveSessionGetActiveSessionResponse as ActiveSessionGetActiveSessionResponse,
    type ActiveSessionKickAllParticipantsResponse as ActiveSessionKickAllParticipantsResponse,
    type ActiveSessionKickParticipantsResponse as ActiveSessionKickParticipantsResponse,
    type ActiveSessionMuteAllParticipantsResponse as ActiveSessionMuteAllParticipantsResponse,
    type ActiveSessionMuteParticipantsResponse as ActiveSessionMuteParticipantsResponse,
    type ActiveSessionCreatePollParams as ActiveSessionCreatePollParams,
    type ActiveSessionGetActiveSessionParams as ActiveSessionGetActiveSessionParams,
    type ActiveSessionKickAllParticipantsParams as ActiveSessionKickAllParticipantsParams,
    type ActiveSessionKickParticipantsParams as ActiveSessionKickParticipantsParams,
    type ActiveSessionMuteAllParticipantsParams as ActiveSessionMuteAllParticipantsParams,
    type ActiveSessionMuteParticipantsParams as ActiveSessionMuteParticipantsParams,
  };
}
