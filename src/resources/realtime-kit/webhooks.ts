// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseWebhooks extends APIResource {
  static override readonly _key: readonly ['realtimeKit', 'webhooks'] = Object.freeze([
    'realtimeKit',
    'webhooks',
  ] as const);

  /**
   * Adds a new webhook to an App.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.webhooks.createWebhook(
   *     '14a396e7-ca44-4937-bf1f-050a69118543',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       events: [
   *         'meeting.started',
   *         'meeting.ended',
   *         'meeting.participantJoined',
   *         'meeting.participantLeft',
   *         'meeting.chatSynced',
   *         'recording.statusUpdate',
   *         'livestreaming.statusUpdate',
   *         'meeting.transcript',
   *         'meeting.summary',
   *       ],
   *       name: 'All events webhook',
   *       url: 'https://webhook.site/b23a5bbd-c7b0-4ced-a9e2-78ae7889897e',
   *     },
   *   );
   * ```
   */
  createWebhook(
    appID: string,
    params: WebhookCreateWebhookParams,
    options?: RequestOptions,
  ): APIPromise<WebhookCreateWebhookResponse> {
    const { account_id, ...body } = params;
    return this._client.post(path`/accounts/${account_id}/realtime/kit/${appID}/webhooks`, {
      body,
      ...options,
    });
  }

  /**
   * Removes a webhook for the given webhook ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.webhooks.deleteWebhook(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  deleteWebhook(
    webhookID: string,
    params: WebhookDeleteWebhookParams,
    options?: RequestOptions,
  ): APIPromise<WebhookDeleteWebhookResponse> {
    const { account_id, app_id } = params;
    return this._client.delete(
      path`/accounts/${account_id}/realtime/kit/${app_id}/webhooks/${webhookID}`,
      options,
    );
  }

  /**
   * Edits the webhook details for the given webhook ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.webhooks.editWebhook(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  editWebhook(
    webhookID: string,
    params: WebhookEditWebhookParams,
    options?: RequestOptions,
  ): APIPromise<WebhookEditWebhookResponse> {
    const { account_id, app_id, ...body } = params;
    return this._client.patch(path`/accounts/${account_id}/realtime/kit/${app_id}/webhooks/${webhookID}`, {
      body,
      ...options,
    });
  }

  /**
   * Returns the list of webhook event names supported by RealtimeKit.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.webhooks.getAllWebhooks(
   *     '14a396e7-ca44-4937-bf1f-050a69118543',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  getAllWebhooks(
    appID: string,
    params: WebhookGetAllWebhooksParams,
    options?: RequestOptions,
  ): APIPromise<WebhookGetAllWebhooksResponse> {
    const { account_id } = params;
    return this._client.get(path`/accounts/${account_id}/realtime/kit/${appID}/webhooks/all`, options);
  }

  /**
   * Returns webhook details for the given webhook ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.webhooks.getWebhookByID(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *     },
   *   );
   * ```
   */
  getWebhookByID(
    webhookID: string,
    params: WebhookGetWebhookByIDParams,
    options?: RequestOptions,
  ): APIPromise<WebhookGetWebhookByIDResponse> {
    const { account_id, app_id } = params;
    return this._client.get(
      path`/accounts/${account_id}/realtime/kit/${app_id}/webhooks/${webhookID}`,
      options,
    );
  }

  /**
   * Returns details of all webhooks for an App.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.webhooks.getWebhooks(
   *     '14a396e7-ca44-4937-bf1f-050a69118543',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  getWebhooks(
    appID: string,
    params: WebhookGetWebhooksParams,
    options?: RequestOptions,
  ): APIPromise<WebhookGetWebhooksResponse> {
    const { account_id } = params;
    return this._client.get(path`/accounts/${account_id}/realtime/kit/${appID}/webhooks`, options);
  }

  /**
   * Replace all details for the given webhook ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.realtimeKit.webhooks.replaceWebhook(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *       app_id: '14a396e7-ca44-4937-bf1f-050a69118543',
   *       events: ['meeting.started'],
   *       name: 'My Webhook',
   *       url: 'https://example.com/webhook',
   *     },
   *   );
   * ```
   */
  replaceWebhook(
    webhookID: string,
    params: WebhookReplaceWebhookParams,
    options?: RequestOptions,
  ): APIPromise<WebhookReplaceWebhookResponse> {
    const { account_id, app_id, ...body } = params;
    return this._client.put(path`/accounts/${account_id}/realtime/kit/${app_id}/webhooks/${webhookID}`, {
      body,
      ...options,
    });
  }
}
export class Webhooks extends BaseWebhooks {}

export interface WebhookCreateWebhookResponse {
  data: WebhookCreateWebhookResponse.Data;

  success: boolean;
}

export namespace WebhookCreateWebhookResponse {
  export interface Data {
    /**
     * ID of the webhook
     */
    id: string;

    /**
     * Timestamp when this webhook was created
     */
    created_at: string;

    /**
     * Set to true if the webhook is active
     */
    enabled: boolean;

    /**
     * Events this webhook will send updates for
     */
    events: Array<
      | 'meeting.started'
      | 'meeting.ended'
      | 'meeting.participantJoined'
      | 'meeting.participantLeft'
      | 'meeting.chatSynced'
      | 'recording.statusUpdate'
      | 'livestreaming.statusUpdate'
      | 'meeting.transcript'
      | 'meeting.summary'
    >;

    /**
     * Name of the webhook
     */
    name: string;

    /**
     * Timestamp when this webhook was updated
     */
    updated_at: string;

    /**
     * URL the webhook will send events to
     */
    url: string;
  }
}

export interface WebhookDeleteWebhookResponse {
  data: WebhookDeleteWebhookResponse.Data;

  success: boolean;
}

export namespace WebhookDeleteWebhookResponse {
  export interface Data {
    /**
     * ID of the webhook
     */
    id: string;

    /**
     * Timestamp when this webhook was created
     */
    created_at: string;

    /**
     * Set to true if the webhook is active
     */
    enabled: boolean;

    /**
     * Events this webhook will send updates for
     */
    events: Array<
      | 'meeting.started'
      | 'meeting.ended'
      | 'meeting.participantJoined'
      | 'meeting.participantLeft'
      | 'meeting.chatSynced'
      | 'recording.statusUpdate'
      | 'livestreaming.statusUpdate'
      | 'meeting.transcript'
      | 'meeting.summary'
    >;

    /**
     * Name of the webhook
     */
    name: string;

    /**
     * Timestamp when this webhook was updated
     */
    updated_at: string;

    /**
     * URL the webhook will send events to
     */
    url: string;
  }
}

export interface WebhookEditWebhookResponse {
  data: WebhookEditWebhookResponse.Data;

  success: boolean;
}

export namespace WebhookEditWebhookResponse {
  export interface Data {
    /**
     * ID of the webhook
     */
    id: string;

    /**
     * Timestamp when this webhook was created
     */
    created_at: string;

    /**
     * Set to true if the webhook is active
     */
    enabled: boolean;

    /**
     * Events this webhook will send updates for
     */
    events: Array<
      | 'meeting.started'
      | 'meeting.ended'
      | 'meeting.participantJoined'
      | 'meeting.participantLeft'
      | 'meeting.chatSynced'
      | 'recording.statusUpdate'
      | 'livestreaming.statusUpdate'
      | 'meeting.transcript'
      | 'meeting.summary'
    >;

    /**
     * Name of the webhook
     */
    name: string;

    /**
     * Timestamp when this webhook was updated
     */
    updated_at: string;

    /**
     * URL the webhook will send events to
     */
    url: string;
  }
}

export interface WebhookGetAllWebhooksResponse {
  data: Array<
    | 'meeting.started'
    | 'meeting.ended'
    | 'meeting.participantJoined'
    | 'meeting.participantLeft'
    | 'meeting.chatSynced'
    | 'recording.statusUpdate'
    | 'livestreaming.statusUpdate'
    | 'meeting.transcript'
    | 'meeting.summary'
  >;

  success: boolean;
}

export interface WebhookGetWebhookByIDResponse {
  data: WebhookGetWebhookByIDResponse.Data;

  success: boolean;
}

export namespace WebhookGetWebhookByIDResponse {
  export interface Data {
    /**
     * ID of the webhook
     */
    id: string;

    /**
     * Timestamp when this webhook was created
     */
    created_at: string;

    /**
     * Set to true if the webhook is active
     */
    enabled: boolean;

    /**
     * Events this webhook will send updates for
     */
    events: Array<
      | 'meeting.started'
      | 'meeting.ended'
      | 'meeting.participantJoined'
      | 'meeting.participantLeft'
      | 'meeting.chatSynced'
      | 'recording.statusUpdate'
      | 'livestreaming.statusUpdate'
      | 'meeting.transcript'
      | 'meeting.summary'
    >;

    /**
     * Name of the webhook
     */
    name: string;

    /**
     * Timestamp when this webhook was updated
     */
    updated_at: string;

    /**
     * URL the webhook will send events to
     */
    url: string;
  }
}

export interface WebhookGetWebhooksResponse {
  data: Array<WebhookGetWebhooksResponse.Data>;

  success: boolean;
}

export namespace WebhookGetWebhooksResponse {
  export interface Data {
    /**
     * ID of the webhook
     */
    id: string;

    /**
     * Timestamp when this webhook was created
     */
    created_at: string;

    /**
     * Set to true if the webhook is active
     */
    enabled: boolean;

    /**
     * Events this webhook will send updates for
     */
    events: Array<
      | 'meeting.started'
      | 'meeting.ended'
      | 'meeting.participantJoined'
      | 'meeting.participantLeft'
      | 'meeting.chatSynced'
      | 'recording.statusUpdate'
      | 'livestreaming.statusUpdate'
      | 'meeting.transcript'
      | 'meeting.summary'
    >;

    /**
     * Name of the webhook
     */
    name: string;

    /**
     * Timestamp when this webhook was updated
     */
    updated_at: string;

    /**
     * URL the webhook will send events to
     */
    url: string;
  }
}

export interface WebhookReplaceWebhookResponse {
  data: WebhookReplaceWebhookResponse.Data;

  success: boolean;
}

export namespace WebhookReplaceWebhookResponse {
  export interface Data {
    /**
     * ID of the webhook
     */
    id: string;

    /**
     * Timestamp when this webhook was created
     */
    created_at: string;

    /**
     * Set to true if the webhook is active
     */
    enabled: boolean;

    /**
     * Events this webhook will send updates for
     */
    events: Array<
      | 'meeting.started'
      | 'meeting.ended'
      | 'meeting.participantJoined'
      | 'meeting.participantLeft'
      | 'meeting.chatSynced'
      | 'recording.statusUpdate'
      | 'livestreaming.statusUpdate'
      | 'meeting.transcript'
      | 'meeting.summary'
    >;

    /**
     * Name of the webhook
     */
    name: string;

    /**
     * Timestamp when this webhook was updated
     */
    updated_at: string;

    /**
     * URL the webhook will send events to
     */
    url: string;
  }
}

export interface WebhookCreateWebhookParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Body param: Events that this webhook will get triggered by
   */
  events: Array<
    | 'meeting.started'
    | 'meeting.ended'
    | 'meeting.participantJoined'
    | 'meeting.participantLeft'
    | 'meeting.chatSynced'
    | 'recording.statusUpdate'
    | 'livestreaming.statusUpdate'
    | 'meeting.transcript'
    | 'meeting.summary'
  >;

  /**
   * Body param: Name of the webhook
   */
  name: string;

  /**
   * Body param: URL this webhook will send events to
   */
  url: string;

  /**
   * Body param: Set whether or not the webhook should be active when created
   */
  enabled?: boolean;
}

export interface WebhookDeleteWebhookParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;
}

export interface WebhookEditWebhookParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Body param: Omit to keep the current value.
   */
  enabled?: boolean;

  /**
   * Body param: Events that the webhook will get triggered by
   */
  events?: Array<
    | 'meeting.started'
    | 'meeting.ended'
    | 'meeting.participantJoined'
    | 'meeting.participantLeft'
    | 'recording.statusUpdate'
    | 'livestreaming.statusUpdate'
    | 'meeting.chatSynced'
    | 'meeting.transcript'
    | 'meeting.summary'
  >;

  /**
   * Body param: Name of the webhook
   */
  name?: string;

  /**
   * Body param: URL the webhook will send events to
   */
  url?: string;
}

export interface WebhookGetAllWebhooksParams {
  /**
   * The account identifier tag.
   */
  account_id: string;
}

export interface WebhookGetWebhookByIDParams {
  /**
   * The account identifier tag.
   */
  account_id: string;

  /**
   * The app identifier tag.
   */
  app_id: string;
}

export interface WebhookGetWebhooksParams {
  /**
   * The account identifier tag.
   */
  account_id: string;
}

export interface WebhookReplaceWebhookParams {
  /**
   * Path param: The account identifier tag.
   */
  account_id: string;

  /**
   * Path param: The app identifier tag.
   */
  app_id: string;

  /**
   * Body param: Events that this webhook will get triggered by
   */
  events: Array<
    | 'meeting.started'
    | 'meeting.ended'
    | 'meeting.participantJoined'
    | 'meeting.participantLeft'
    | 'meeting.chatSynced'
    | 'recording.statusUpdate'
    | 'livestreaming.statusUpdate'
    | 'meeting.transcript'
    | 'meeting.summary'
  >;

  /**
   * Body param: Name of the webhook
   */
  name: string;

  /**
   * Body param: URL this webhook will send events to
   */
  url: string;

  /**
   * Body param: Set whether or not the webhook should be active when created
   */
  enabled?: boolean;
}

export declare namespace Webhooks {
  export {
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
}
