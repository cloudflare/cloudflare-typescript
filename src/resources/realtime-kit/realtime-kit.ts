// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ActiveSessionAPI from './active-session';
import {
  ActiveSession,
  ActiveSessionCreatePollParams,
  ActiveSessionCreatePollResponse,
  ActiveSessionGetActiveSessionParams,
  ActiveSessionGetActiveSessionResponse,
  ActiveSessionKickAllParticipantsParams,
  ActiveSessionKickAllParticipantsResponse,
  ActiveSessionKickParticipantsParams,
  ActiveSessionKickParticipantsResponse,
  ActiveSessionMuteAllParticipantsParams,
  ActiveSessionMuteAllParticipantsResponse,
  ActiveSessionMuteParticipantsParams,
  ActiveSessionMuteParticipantsResponse,
  BaseActiveSession,
} from './active-session';
import * as AnalyticsAPI from './analytics';
import {
  Analytics,
  AnalyticsGetOrgAnalyticsParams,
  AnalyticsGetOrgAnalyticsResponse,
  BaseAnalytics,
} from './analytics';
import * as AppsAPI from './apps';
import {
  AppGetAppByIDParams,
  AppGetAppByIDResponse,
  AppGetParams,
  AppGetResponse,
  AppPostParams,
  AppPostResponse,
  AppUpdateAppByIDParams,
  AppUpdateAppByIDResponse,
  Apps,
  BaseApps,
} from './apps';
import * as LivestreamsAPI from './livestreams';
import {
  BaseLivestreams,
  LivestreamGetActiveLivestreamsForLivestreamIDParams,
  LivestreamGetActiveLivestreamsForLivestreamIDResponse,
  LivestreamGetAllLivestreamsParams,
  LivestreamGetAllLivestreamsResponse,
  LivestreamGetLivestreamAnalyticsCompleteParams,
  LivestreamGetLivestreamAnalyticsCompleteResponse,
  LivestreamGetLivestreamAnalyticsDaywiseParams,
  LivestreamGetLivestreamAnalyticsDaywiseResponse,
  LivestreamGetLivestreamSessionDetailsForMeetingParams,
  LivestreamGetLivestreamSessionDetailsForMeetingResponse,
  LivestreamGetLivestreamSessionDetailsForSessionIDParams,
  LivestreamGetLivestreamSessionDetailsForSessionIDResponse,
  LivestreamGetLivestreamSessionForLivestreamIDParams,
  LivestreamGetLivestreamSessionForLivestreamIDResponse,
  LivestreamGetLivestreamSessionsForSessionParams,
  LivestreamGetLivestreamSessionsForSessionResponse,
  LivestreamGetMeetingActiveLivestreamsParams,
  LivestreamGetMeetingActiveLivestreamsResponse,
  LivestreamGetOrgAnalyticsParams,
  LivestreamGetOrgAnalyticsResponse,
  LivestreamStartLivestreamingAMeetingParams,
  LivestreamStartLivestreamingAMeetingResponse,
  LivestreamStopLivestreamingAMeetingParams,
  LivestreamStopLivestreamingAMeetingResponse,
  Livestreams,
} from './livestreams';
import * as MeetingsAPI from './meetings';
import {
  BaseMeetings,
  MeetingAddParticipantParams,
  MeetingAddParticipantResponse,
  MeetingCreateParams,
  MeetingCreateResponse,
  MeetingDeleteMeetingParticipantParams,
  MeetingDeleteMeetingParticipantResponse,
  MeetingEditParticipantParams,
  MeetingEditParticipantResponse,
  MeetingGetMeetingByIDParams,
  MeetingGetMeetingByIDResponse,
  MeetingGetMeetingParticipantParams,
  MeetingGetMeetingParticipantResponse,
  MeetingGetMeetingParticipantsParams,
  MeetingGetMeetingParticipantsResponse,
  MeetingGetParams,
  MeetingGetResponse,
  MeetingRefreshParticipantTokenParams,
  MeetingRefreshParticipantTokenResponse,
  MeetingReplaceMeetingByIDParams,
  MeetingReplaceMeetingByIDResponse,
  MeetingReplaceParticipantParams,
  MeetingReplaceParticipantResponse,
  MeetingRevokeParticipantTokenParams,
  MeetingRevokeParticipantTokenResponse,
  MeetingUpdateMeetingByIDParams,
  MeetingUpdateMeetingByIDResponse,
  Meetings,
} from './meetings';
import * as PresetsAPI from './presets';
import {
  BasePresets,
  PresetCreateParams,
  PresetCreateResponse,
  PresetDeleteParams,
  PresetDeleteResponse,
  PresetGetParams,
  PresetGetPresetByIDParams,
  PresetGetPresetByIDResponse,
  PresetGetResponse,
  PresetReplacePresetByIDParams,
  PresetReplacePresetByIDResponse,
  PresetUpdateParams,
  PresetUpdateResponse,
  Presets,
} from './presets';
import * as RecordingsAPI from './recordings';
import {
  BaseRecordings,
  RecordingGetActiveRecordingsParams,
  RecordingGetActiveRecordingsResponse,
  RecordingGetOneRecordingParams,
  RecordingGetOneRecordingResponse,
  RecordingGetRecordingsParams,
  RecordingGetRecordingsResponse,
  RecordingPauseResumeStopRecordingParams,
  RecordingPauseResumeStopRecordingResponse,
  RecordingStartRecordingsParams,
  RecordingStartRecordingsResponse,
  RecordingStartTrackRecordingParams,
  RecordingStartTrackRecordingResponse,
  Recordings,
} from './recordings';
import * as SessionsAPI from './sessions';
import {
  BaseSessions,
  SessionGenerateSummaryOfTranscriptsParams,
  SessionGenerateSummaryOfTranscriptsResponse,
  SessionGetParticipantDataFromPeerIDParams,
  SessionGetParticipantDataFromPeerIDResponse,
  SessionGetSessionChatParams,
  SessionGetSessionChatResponse,
  SessionGetSessionDetailsParams,
  SessionGetSessionDetailsResponse,
  SessionGetSessionParticipantDetailsParams,
  SessionGetSessionParticipantDetailsResponse,
  SessionGetSessionParticipantsParams,
  SessionGetSessionParticipantsResponse,
  SessionGetSessionSummaryParams,
  SessionGetSessionSummaryResponse,
  SessionGetSessionTranscriptsParams,
  SessionGetSessionTranscriptsResponse,
  SessionGetSessionsParams,
  SessionGetSessionsResponse,
  Sessions,
} from './sessions';
import * as WebhooksAPI from './webhooks';
import {
  BaseWebhooks,
  WebhookCreateWebhookParams,
  WebhookCreateWebhookResponse,
  WebhookDeleteWebhookParams,
  WebhookDeleteWebhookResponse,
  WebhookEditWebhookParams,
  WebhookEditWebhookResponse,
  WebhookGetAllWebhooksParams,
  WebhookGetAllWebhooksResponse,
  WebhookGetWebhookByIDParams,
  WebhookGetWebhookByIDResponse,
  WebhookGetWebhooksParams,
  WebhookGetWebhooksResponse,
  WebhookReplaceWebhookParams,
  WebhookReplaceWebhookResponse,
  Webhooks,
} from './webhooks';

export class BaseRealtimeKit extends APIResource {
  static override readonly _key: readonly ['realtimeKit'] = Object.freeze(['realtimeKit'] as const);
}
export class RealtimeKit extends BaseRealtimeKit {
  apps: AppsAPI.Apps = new AppsAPI.Apps(this._client);
  meetings: MeetingsAPI.Meetings = new MeetingsAPI.Meetings(this._client);
  presets: PresetsAPI.Presets = new PresetsAPI.Presets(this._client);
  sessions: SessionsAPI.Sessions = new SessionsAPI.Sessions(this._client);
  recordings: RecordingsAPI.Recordings = new RecordingsAPI.Recordings(this._client);
  webhooks: WebhooksAPI.Webhooks = new WebhooksAPI.Webhooks(this._client);
  activeSession: ActiveSessionAPI.ActiveSession = new ActiveSessionAPI.ActiveSession(this._client);
  livestreams: LivestreamsAPI.Livestreams = new LivestreamsAPI.Livestreams(this._client);
  analytics: AnalyticsAPI.Analytics = new AnalyticsAPI.Analytics(this._client);
}

RealtimeKit.Apps = Apps;
RealtimeKit.BaseApps = BaseApps;
RealtimeKit.Meetings = Meetings;
RealtimeKit.BaseMeetings = BaseMeetings;
RealtimeKit.Presets = Presets;
RealtimeKit.BasePresets = BasePresets;
RealtimeKit.Sessions = Sessions;
RealtimeKit.BaseSessions = BaseSessions;
RealtimeKit.Recordings = Recordings;
RealtimeKit.BaseRecordings = BaseRecordings;
RealtimeKit.Webhooks = Webhooks;
RealtimeKit.BaseWebhooks = BaseWebhooks;
RealtimeKit.ActiveSession = ActiveSession;
RealtimeKit.BaseActiveSession = BaseActiveSession;
RealtimeKit.Livestreams = Livestreams;
RealtimeKit.BaseLivestreams = BaseLivestreams;
RealtimeKit.Analytics = Analytics;
RealtimeKit.BaseAnalytics = BaseAnalytics;

export declare namespace RealtimeKit {
  export {
    Apps as Apps,
    BaseApps as BaseApps,
    type AppGetResponse as AppGetResponse,
    type AppGetAppByIDResponse as AppGetAppByIDResponse,
    type AppPostResponse as AppPostResponse,
    type AppUpdateAppByIDResponse as AppUpdateAppByIDResponse,
    type AppGetParams as AppGetParams,
    type AppGetAppByIDParams as AppGetAppByIDParams,
    type AppPostParams as AppPostParams,
    type AppUpdateAppByIDParams as AppUpdateAppByIDParams,
  };

  export {
    Meetings as Meetings,
    BaseMeetings as BaseMeetings,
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

  export {
    Presets as Presets,
    BasePresets as BasePresets,
    type PresetCreateResponse as PresetCreateResponse,
    type PresetUpdateResponse as PresetUpdateResponse,
    type PresetDeleteResponse as PresetDeleteResponse,
    type PresetGetResponse as PresetGetResponse,
    type PresetGetPresetByIDResponse as PresetGetPresetByIDResponse,
    type PresetReplacePresetByIDResponse as PresetReplacePresetByIDResponse,
    type PresetCreateParams as PresetCreateParams,
    type PresetUpdateParams as PresetUpdateParams,
    type PresetDeleteParams as PresetDeleteParams,
    type PresetGetParams as PresetGetParams,
    type PresetGetPresetByIDParams as PresetGetPresetByIDParams,
    type PresetReplacePresetByIDParams as PresetReplacePresetByIDParams,
  };

  export {
    Sessions as Sessions,
    BaseSessions as BaseSessions,
    type SessionGenerateSummaryOfTranscriptsResponse as SessionGenerateSummaryOfTranscriptsResponse,
    type SessionGetParticipantDataFromPeerIDResponse as SessionGetParticipantDataFromPeerIDResponse,
    type SessionGetSessionChatResponse as SessionGetSessionChatResponse,
    type SessionGetSessionDetailsResponse as SessionGetSessionDetailsResponse,
    type SessionGetSessionParticipantDetailsResponse as SessionGetSessionParticipantDetailsResponse,
    type SessionGetSessionParticipantsResponse as SessionGetSessionParticipantsResponse,
    type SessionGetSessionSummaryResponse as SessionGetSessionSummaryResponse,
    type SessionGetSessionTranscriptsResponse as SessionGetSessionTranscriptsResponse,
    type SessionGetSessionsResponse as SessionGetSessionsResponse,
    type SessionGenerateSummaryOfTranscriptsParams as SessionGenerateSummaryOfTranscriptsParams,
    type SessionGetParticipantDataFromPeerIDParams as SessionGetParticipantDataFromPeerIDParams,
    type SessionGetSessionChatParams as SessionGetSessionChatParams,
    type SessionGetSessionDetailsParams as SessionGetSessionDetailsParams,
    type SessionGetSessionParticipantDetailsParams as SessionGetSessionParticipantDetailsParams,
    type SessionGetSessionParticipantsParams as SessionGetSessionParticipantsParams,
    type SessionGetSessionSummaryParams as SessionGetSessionSummaryParams,
    type SessionGetSessionTranscriptsParams as SessionGetSessionTranscriptsParams,
    type SessionGetSessionsParams as SessionGetSessionsParams,
  };

  export {
    Recordings as Recordings,
    BaseRecordings as BaseRecordings,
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

  export {
    Webhooks as Webhooks,
    BaseWebhooks as BaseWebhooks,
    type WebhookCreateWebhookResponse as WebhookCreateWebhookResponse,
    type WebhookDeleteWebhookResponse as WebhookDeleteWebhookResponse,
    type WebhookEditWebhookResponse as WebhookEditWebhookResponse,
    type WebhookGetAllWebhooksResponse as WebhookGetAllWebhooksResponse,
    type WebhookGetWebhookByIDResponse as WebhookGetWebhookByIDResponse,
    type WebhookGetWebhooksResponse as WebhookGetWebhooksResponse,
    type WebhookReplaceWebhookResponse as WebhookReplaceWebhookResponse,
    type WebhookCreateWebhookParams as WebhookCreateWebhookParams,
    type WebhookDeleteWebhookParams as WebhookDeleteWebhookParams,
    type WebhookEditWebhookParams as WebhookEditWebhookParams,
    type WebhookGetAllWebhooksParams as WebhookGetAllWebhooksParams,
    type WebhookGetWebhookByIDParams as WebhookGetWebhookByIDParams,
    type WebhookGetWebhooksParams as WebhookGetWebhooksParams,
    type WebhookReplaceWebhookParams as WebhookReplaceWebhookParams,
  };

  export {
    ActiveSession as ActiveSession,
    BaseActiveSession as BaseActiveSession,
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

  export {
    Livestreams as Livestreams,
    BaseLivestreams as BaseLivestreams,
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

  export {
    Analytics as Analytics,
    BaseAnalytics as BaseAnalytics,
    type AnalyticsGetOrgAnalyticsResponse as AnalyticsGetOrgAnalyticsResponse,
    type AnalyticsGetOrgAnalyticsParams as AnalyticsGetOrgAnalyticsParams,
  };
}
