// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as ConsumersAPI from './consumers';
import {
  BaseConsumers,
  Consumer,
  ConsumerCreateParams,
  ConsumerDeleteParams,
  ConsumerDeleteResponse,
  ConsumerGetParams,
  ConsumerListParams,
  ConsumerUpdateParams,
  Consumers,
  ConsumersSinglePage,
} from './consumers';
import * as MessagesAPI from './messages';
import {
  BaseMessages,
  MessageAckParams,
  MessageAckResponse,
  MessageBulkPushParams,
  MessageBulkPushResponse,
  MessagePeekParams,
  MessagePeekResponse,
  MessagePullParams,
  MessagePullResponse,
  MessagePurgeParams,
  MessagePurgeResponse,
  MessagePushParams,
  MessagePushResponse,
  Messages,
} from './messages';
import * as PurgeAPI from './purge';
import { BasePurge, Purge, PurgeStartParams, PurgeStatusParams, PurgeStatusResponse } from './purge';
import * as SubscriptionsAPI from './subscriptions';
import {
  BaseSubscriptions,
  SubscriptionCreateParams,
  SubscriptionCreateResponse,
  SubscriptionDeleteParams,
  SubscriptionDeleteResponse,
  SubscriptionGetParams,
  SubscriptionGetResponse,
  SubscriptionListParams,
  SubscriptionListResponse,
  SubscriptionListResponsesV4PagePaginationArray,
  SubscriptionUpdateParams,
  SubscriptionUpdateResponse,
  Subscriptions,
} from './subscriptions';
import { APIPromise } from '../../core/api-promise';
import { PagePromise, V4PagePaginationArray, type V4PagePaginationArrayParams } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseQueues extends APIResource {
  static override readonly _key: readonly ['queues'] = Object.freeze(['queues'] as const);

  /**
   * Creates a Queue in the account.
   *
   * @example
   * ```ts
   * const queue = await client.queues.create({
   *   account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *   queue_name: 'example-queue',
   * });
   * ```
   */
  create(params: QueueCreateParams, options?: RequestOptions): APIPromise<Queue> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/queues`, { body, ...options }) as APIPromise<{
        result: Queue;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Replaces a Queue's configuration with the supplied configuration. This endpoint
   * does not support partial updates.
   *
   * @example
   * ```ts
   * const queue = await client.queues.update(
   *   '023e105f4ecef8ad9ca31a8372d0c353',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  update(queueID: string, params: QueueUpdateParams, options?: RequestOptions): APIPromise<Queue> {
    const { account_id, ...body } = params;
    return (
      this._client.put(path`/accounts/${account_id}/queues/${queueID}`, { body, ...options }) as APIPromise<{
        result: Queue;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Returns the queues owned by an account.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const queue of client.queues.list({
   *   account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * })) {
   *   // ...
   * }
   * ```
   */
  list(params: QueueListParams, options?: RequestOptions): PagePromise<QueuesV4PagePaginationArray, Queue> {
    const { account_id, ...query } = params;
    return this._client.getAPIList(path`/accounts/${account_id}/queues`, V4PagePaginationArray<Queue>, {
      query,
      ...options,
    });
  }

  /**
   * Deletes a Queue.
   *
   * @example
   * ```ts
   * const queue = await client.queues.delete(
   *   '023e105f4ecef8ad9ca31a8372d0c353',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  delete(
    queueID: string,
    params: QueueDeleteParams,
    options?: RequestOptions,
  ): APIPromise<QueueDeleteResponse> {
    const { account_id } = params;
    return this._client.delete(path`/accounts/${account_id}/queues/${queueID}`, options);
  }

  /**
   * Updates part of a Queue's configuration.
   *
   * @example
   * ```ts
   * const queue = await client.queues.edit(
   *   '023e105f4ecef8ad9ca31a8372d0c353',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  edit(queueID: string, params: QueueEditParams, options?: RequestOptions): APIPromise<Queue> {
    const { account_id, ...body } = params;
    return (
      this._client.patch(path`/accounts/${account_id}/queues/${queueID}`, {
        body,
        ...options,
      }) as APIPromise<{ result: Queue }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Returns details about a specific Queue.
   *
   * @example
   * ```ts
   * const queue = await client.queues.get(
   *   '023e105f4ecef8ad9ca31a8372d0c353',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  get(queueID: string, params: QueueGetParams, options?: RequestOptions): APIPromise<Queue> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/queues/${queueID}`, options) as APIPromise<{
        result: Queue;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Returns best-effort metrics for a Queue. Values may be approximate due to the
   * distributed nature of Queues.
   *
   * @example
   * ```ts
   * const response = await client.queues.getMetrics(
   *   '023e105f4ecef8ad9ca31a8372d0c353',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  getMetrics(
    queueID: string,
    params: QueueGetMetricsParams,
    options?: RequestOptions,
  ): APIPromise<QueueGetMetricsResponse> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/queues/${queueID}/metrics`, options) as APIPromise<{
        result: QueueGetMetricsResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Queues extends BaseQueues {
  messages: MessagesAPI.Messages = new MessagesAPI.Messages(this._client);
  purge: PurgeAPI.Purge = new PurgeAPI.Purge(this._client);
  consumers: ConsumersAPI.Consumers = new ConsumersAPI.Consumers(this._client);
  subscriptions: SubscriptionsAPI.Subscriptions = new SubscriptionsAPI.Subscriptions(this._client);
}

export type QueuesV4PagePaginationArray = V4PagePaginationArray<Queue>;

export interface Queue {
  consumers?: Array<ConsumersAPI.Consumer>;

  consumers_total_count?: number;

  created_on?: string;

  jurisdiction?: 'eu' | 'us' | 'fedramp';

  modified_on?: string;

  producers?: Array<Queue.MqWorkerProducer | Queue.MqR2Producer>;

  producers_total_count?: number;

  queue_id?: string;

  queue_name?: string;

  settings?: Queue.Settings;
}

export namespace Queue {
  export interface MqWorkerProducer {
    script?: string;

    type?: 'worker';
  }

  export interface MqR2Producer {
    bucket_name?: string;

    type?: 'r2_bucket';
  }

  export interface Settings {
    /**
     * Number of seconds to delay delivery of all messages to consumers.
     */
    delivery_delay?: number;

    /**
     * Indicates if message delivery to consumers is currently paused.
     */
    delivery_paused?: boolean;

    /**
     * Number of seconds after which an unconsumed message will be delayed.
     */
    message_retention_period?: number;
  }
}

export interface QueueDeleteResponse {
  errors?: Array<Shared.ResponseInfo>;

  messages?: Array<string>;

  /**
   * Indicates if the API call was successful or not.
   */
  success?: true;
}

/**
 * Best-effort metrics for the queue. Values may be approximate due to the
 * distributed nature of queues.
 */
export interface QueueGetMetricsResponse {
  /**
   * The size in bytes of unacknowledged messages in the queue.
   */
  backlog_bytes: number;

  /**
   * The number of unacknowledged messages in the queue.
   */
  backlog_count: number;

  /**
   * Unix timestamp in milliseconds of the oldest unacknowledged message in the
   * queue. Returns 0 if unknown.
   */
  oldest_message_timestamp_ms: number;
}

export interface QueueCreateParams {
  /**
   * Path param: A Resource identifier.
   */
  account_id: string;

  /**
   * Body param
   */
  queue_name: string;

  /**
   * Body param
   */
  jurisdiction?: 'eu' | 'us' | 'fedramp';

  /**
   * Body param: Optional delivery and message retention settings for the new queue.
   */
  settings?: QueueCreateParams.Settings;
}

export namespace QueueCreateParams {
  /**
   * Optional delivery and message retention settings for the new queue.
   */
  export interface Settings {
    /**
     * Number of seconds to delay delivery of all messages to consumers.
     */
    delivery_delay?: number;

    /**
     * Number of seconds to retain unconsumed messages before they expire. The maximum
     * is 86400 seconds (24 hours) on the Workers Free plan.
     */
    message_retention_period?: number;
  }
}

export interface QueueUpdateParams {
  /**
   * Path param: A Resource identifier.
   */
  account_id: string;

  /**
   * Body param
   */
  jurisdiction?: 'eu' | 'us' | 'fedramp';

  /**
   * Body param
   */
  queue_name?: string;

  /**
   * Body param
   */
  settings?: QueueUpdateParams.Settings;
}

export namespace QueueUpdateParams {
  export interface Settings {
    /**
     * Number of seconds to delay delivery of all messages to consumers.
     */
    delivery_delay?: number;

    /**
     * Indicates if message delivery to consumers is currently paused.
     */
    delivery_paused?: boolean;

    /**
     * Number of seconds after which an unconsumed message will be delayed.
     */
    message_retention_period?: number;
  }
}

export interface QueueListParams extends V4PagePaginationArrayParams {
  /**
   * Path param: A Resource identifier.
   */
  account_id: string;
}

export interface QueueDeleteParams {
  /**
   * A Resource identifier.
   */
  account_id: string;
}

export interface QueueEditParams {
  /**
   * Path param: A Resource identifier.
   */
  account_id: string;

  /**
   * Body param
   */
  jurisdiction?: 'eu' | 'us' | 'fedramp';

  /**
   * Body param
   */
  queue_name?: string;

  /**
   * Body param
   */
  settings?: QueueEditParams.Settings;
}

export namespace QueueEditParams {
  export interface Settings {
    /**
     * Number of seconds to delay delivery of all messages to consumers.
     */
    delivery_delay?: number;

    /**
     * Indicates if message delivery to consumers is currently paused.
     */
    delivery_paused?: boolean;

    /**
     * Number of seconds after which an unconsumed message will be delayed.
     */
    message_retention_period?: number;
  }
}

export interface QueueGetParams {
  /**
   * A Resource identifier.
   */
  account_id: string;
}

export interface QueueGetMetricsParams {
  /**
   * A Resource identifier.
   */
  account_id: string;
}

Queues.Messages = Messages;
Queues.BaseMessages = BaseMessages;
Queues.Purge = Purge;
Queues.BasePurge = BasePurge;
Queues.Consumers = Consumers;
Queues.BaseConsumers = BaseConsumers;
Queues.Subscriptions = Subscriptions;
Queues.BaseSubscriptions = BaseSubscriptions;

export declare namespace Queues {
  export {
    type Queue as Queue,
    type QueueDeleteResponse as QueueDeleteResponse,
    type QueueGetMetricsResponse as QueueGetMetricsResponse,
    type QueuesV4PagePaginationArray as QueuesV4PagePaginationArray,
    type QueueCreateParams as QueueCreateParams,
    type QueueUpdateParams as QueueUpdateParams,
    type QueueListParams as QueueListParams,
    type QueueDeleteParams as QueueDeleteParams,
    type QueueEditParams as QueueEditParams,
    type QueueGetParams as QueueGetParams,
    type QueueGetMetricsParams as QueueGetMetricsParams,
  };

  export {
    Messages as Messages,
    BaseMessages as BaseMessages,
    type MessageAckResponse as MessageAckResponse,
    type MessageBulkPushResponse as MessageBulkPushResponse,
    type MessagePeekResponse as MessagePeekResponse,
    type MessagePullResponse as MessagePullResponse,
    type MessagePurgeResponse as MessagePurgeResponse,
    type MessagePushResponse as MessagePushResponse,
    type MessageAckParams as MessageAckParams,
    type MessageBulkPushParams as MessageBulkPushParams,
    type MessagePeekParams as MessagePeekParams,
    type MessagePullParams as MessagePullParams,
    type MessagePurgeParams as MessagePurgeParams,
    type MessagePushParams as MessagePushParams,
  };

  export {
    Purge as Purge,
    BasePurge as BasePurge,
    type PurgeStatusResponse as PurgeStatusResponse,
    type PurgeStartParams as PurgeStartParams,
    type PurgeStatusParams as PurgeStatusParams,
  };

  export {
    Consumers as Consumers,
    BaseConsumers as BaseConsumers,
    type Consumer as Consumer,
    type ConsumerDeleteResponse as ConsumerDeleteResponse,
    type ConsumersSinglePage as ConsumersSinglePage,
    type ConsumerCreateParams as ConsumerCreateParams,
    type ConsumerUpdateParams as ConsumerUpdateParams,
    type ConsumerListParams as ConsumerListParams,
    type ConsumerDeleteParams as ConsumerDeleteParams,
    type ConsumerGetParams as ConsumerGetParams,
  };

  export {
    Subscriptions as Subscriptions,
    BaseSubscriptions as BaseSubscriptions,
    type SubscriptionCreateResponse as SubscriptionCreateResponse,
    type SubscriptionUpdateResponse as SubscriptionUpdateResponse,
    type SubscriptionListResponse as SubscriptionListResponse,
    type SubscriptionDeleteResponse as SubscriptionDeleteResponse,
    type SubscriptionGetResponse as SubscriptionGetResponse,
    type SubscriptionListResponsesV4PagePaginationArray as SubscriptionListResponsesV4PagePaginationArray,
    type SubscriptionCreateParams as SubscriptionCreateParams,
    type SubscriptionUpdateParams as SubscriptionUpdateParams,
    type SubscriptionListParams as SubscriptionListParams,
    type SubscriptionDeleteParams as SubscriptionDeleteParams,
    type SubscriptionGetParams as SubscriptionGetParams,
  };
}
