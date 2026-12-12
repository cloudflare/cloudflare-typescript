// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import { APIPromise } from '../../../../core/api-promise';
import { CursorPagination, type CursorPaginationParams, PagePromise } from '../../../../core/pagination';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

export class BaseTraces extends APIResource {
  static override readonly _key: readonly ['workers', 'observability', 'agents', 'traces'] = Object.freeze([
    'workers',
    'observability',
    'agents',
    'traces',
  ] as const);

  /**
   * Lists Traces with Agent activity in the window, newest activity first, including
   * work without a Conversation ID. The window defaults to the last 24 hours. Each
   * summary covers the Trace's Agent spans (invoke_agent, chat, execute_tool): the
   * Agents and Conversation IDs seen, duration, token usage, models, providers, and
   * LLM call, tool call and error counts.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const traceListResponse of client.workers.observability.agents.traces.list(
   *   { account_id: 'account_id' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    params: TraceListParams,
    options?: RequestOptions,
  ): PagePromise<TraceListResponsesCursorPagination, TraceListResponse> {
    const { account_id, ...query } = params;
    return this._client.getAPIList(
      path`/accounts/${account_id}/workers/observability/agents/traces`,
      CursorPagination<TraceListResponse>,
      { query, ...options },
    );
  }

  /**
   * Returns a page of a Trace's Agent spans (invoke_agent, chat, execute_tool) and
   * their events, newest first. Trace and span IDs are the same as in the Worker's
   * trace, and each span's parentSpanId links it into the Agent tree. Searches the
   * full 7-day retention unless from or to narrow it. Continue with
   * result_info.cursors.after; one page may not hold the whole tree.
   *
   * @example
   * ```ts
   * const response =
   *   await client.workers.observability.agents.traces.events(
   *     'traceId',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  events(
    traceID: string,
    params: TraceEventsParams,
    options?: RequestOptions,
  ): APIPromise<TraceEventsResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/workers/observability/agents/traces/${traceID}/events`, {
        query,
        ...options,
      }) as APIPromise<{ result: TraceEventsResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Returns the summary of one Trace with Agent activity, with the same fields as
   * the Trace list. Searches the full 7-day retention unless from or to narrow it.
   * List the Trace's Agent spans with /agents/traces/{traceId}/events.
   *
   * @example
   * ```ts
   * const trace =
   *   await client.workers.observability.agents.traces.get(
   *     'traceId',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  get(traceID: string, params: TraceGetParams, options?: RequestOptions): APIPromise<TraceGetResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/workers/observability/agents/traces/${traceID}`, {
        query,
        ...options,
      }) as APIPromise<{ result: TraceGetResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Traces extends BaseTraces {}

export type TraceListResponsesCursorPagination = CursorPagination<TraceListResponse>;

export interface TraceListResponse {
  /**
   * Sorted distinct gen_ai.agent.name values of authorized Agent invocations in the
   * Trace within the effective window. Includes every Agent in the Trace, not only
   * those matching the agent filter.
   */
  agents: Array<string>;

  /**
   * Sorted distinct gen_ai.conversation.id values of authorized Agent invocations in
   * the Trace within the effective window. Empty when none are recorded.
   */
  conversationIds: Array<string>;

  /**
   * Agent spans that recorded an error.
   */
  errorCount: number;

  /**
   * Input tokens reported by chat spans in the authorized Trace window; null when
   * none report input usage. Informational, not billing data.
   */
  inputTokens: number | null;

  /**
   * Latest start of an authorized Agent invocation in the Trace within the effective
   * window, as Unix epoch milliseconds. The Trace list is ordered by this value,
   * newest first.
   */
  lastActivityMs: number;

  /**
   * Recorded chat spans in the authorized Trace window.
   */
  llmCallCount: number;

  /**
   * Recorded chat spans with a nonempty error or ERROR status.
   */
  llmErrorCount: number;

  /**
   * Sorted distinct response models, falling back to request models, from chat spans
   * in the authorized Trace window.
   */
  models: Array<string>;

  /**
   * Output tokens reported by chat spans in the authorized Trace window; null when
   * none report output usage. Informational, not billing data.
   */
  outputTokens: number | null;

  /**
   * Sorted distinct GenAI providers from chat spans in the authorized Trace window.
   */
  providers: Array<string>;

  /**
   * Name of the first Agent span in the Trace.
   */
  rootSpanName: string;

  /**
   * Transaction name of the first Agent span in the Trace.
   */
  rootTransactionName: string;

  /**
   * Authorized Worker services represented in the trace.
   */
  services: Array<string>;

  /**
   * Agent spans in the Trace.
   */
  spans: number;

  /**
   * Recorded execute_tool spans in the authorized Trace window. Custom-named
   * approval spans are not counted.
   */
  toolCallCount: number;

  /**
   * Recorded execute_tool spans with a nonempty error or ERROR status.
   */
  toolErrorCount: number;

  /**
   * Input plus output tokens; null if either direction is unreported. Does not add
   * cache or reasoning breakdowns.
   */
  totalTokens: number | null;

  /**
   * Duration of the Trace's Agent activity, in milliseconds.
   */
  traceDurationMs: number;

  /**
   * End of the Trace's Agent activity, as Unix epoch milliseconds.
   */
  traceEndMs: number;

  /**
   * Unique identifier for the distributed trace.
   */
  traceId: string;

  /**
   * Start of the Trace's Agent activity, as Unix epoch milliseconds.
   */
  traceStartMs: number;

  /**
   * Error messages encountered during the trace, if any.
   */
  errors?: Array<string>;
}

export type TraceEventsResponse = Array<TraceEventsResponse.TraceEventsResponseItem>;

export namespace TraceEventsResponse {
  /**
   * A single telemetry event representing a log line, span, or metric data point
   * emitted by a Worker.
   */
  export interface TraceEventsResponseItem {
    /**
     * Structured metadata extracted from the event. These fields are indexed and
     * available for filtering and aggregation.
     */
    $metadata: TraceEventsResponseItem.Metadata;

    /**
     * The dataset this event belongs to (e.g. cloudflare-workers).
     */
    dataset: string;

    /**
     * Raw log payload. May be a string or a structured object depending on how the log
     * was emitted.
     */
    source: string | { [key: string]: unknown };

    /**
     * Event timestamp as a Unix epoch in milliseconds.
     */
    timestamp: number;

    /**
     * Cloudflare Containers event information that enriches your logs for identifying
     * and debugging issues.
     */
    $containers?: { [key: string]: unknown };

    /**
     * Cloudflare Workers event information that enriches your logs for identifying and
     * debugging issues.
     */
    $workers?: TraceEventsResponseItem.UnionMember0 | TraceEventsResponseItem.UnionMember1;
  }

  export namespace TraceEventsResponseItem {
    /**
     * Structured metadata extracted from the event. These fields are indexed and
     * available for filtering and aggregation.
     */
    export interface Metadata {
      /**
       * Unique event ID. Use as the cursor value for offset-based pagination.
       */
      id: string;

      /**
       * Cloudflare account identifier.
       */
      account?: string;

      /**
       * Cloudflare product that generated this event (e.g. workers, pages).
       */
      cloudService?: string;

      coldStart?: number;

      /**
       * Estimated cost units for this invocation.
       */
      cost?: number;

      /**
       * Span duration in milliseconds.
       */
      duration?: number;

      /**
       * Span end time as a Unix epoch in milliseconds.
       */
      endTime?: number;

      /**
       * Span end time as a Unix epoch in nanoseconds.
       */
      endTimeNs?: string;

      /**
       * Error message, present when the log represents an error.
       */
      error?: string;

      /**
       * Templatized version of the error message used for grouping similar errors.
       */
      errorTemplate?: string;

      /**
       * Size of the stored telemetry event in bytes.
       */
      eventSize?: number;

      /**
       * Content-based fingerprint used to group similar events.
       */
      fingerprint?: string;

      /**
       * Log level (e.g. log, debug, info, warn, error).
       */
      level?: string;

      /**
       * Log message text.
       */
      message?: string;

      /**
       * Templatized version of the log message used for grouping similar messages.
       */
      messageTemplate?: string;

      /**
       * Metric name when the event represents a metric data point.
       */
      metricName?: string;

      /**
       * Origin of the event (e.g. fetch, scheduled, queue).
       */
      origin?: string;

      /**
       * Span ID of the parent span in the trace hierarchy.
       */
      parentSpanId?: string;

      /**
       * Infrastructure provider identifier.
       */
      provider?: string;

      /**
       * Cloudflare Ray ID from the `cf-ray` header of the request that triggered the
       * invocation.
       */
      rayId?: string;

      /**
       * Cloudflare data center / region that handled the request.
       */
      region?: string;

      /**
       * Cloudflare request ID that ties all logs from a single invocation together.
       */
      requestId?: string;

      /**
       * Worker script name that produced this event.
       */
      service?: string;

      /**
       * Span ID for this individual unit of work within a trace.
       */
      spanId?: string;

      /**
       * Human-readable name for this span.
       */
      spanName?: string;

      /**
       * OpenTelemetry span status. Present only on spans. `unset` when the span did not
       * set a status, including spans recorded before status was captured.
       */
      spanStatus?: 'unset' | 'ok' | 'error';

      /**
       * OpenTelemetry span status message. Present only on spans when the status is
       * `error` and a message was set.
       */
      spanStatusMessage?: string;

      /**
       * Stack / deployment identifier.
       */
      stackId?: string;

      /**
       * Span start time as a Unix epoch in milliseconds.
       */
      startTime?: number;

      /**
       * Span start time as a Unix epoch in nanoseconds.
       */
      startTimeNs?: string;

      /**
       * HTTP response status code returned by the Worker.
       */
      statusCode?: number;

      /**
       * Event time as a Unix epoch in nanoseconds.
       */
      timestampNs?: string;

      /**
       * Total duration of the entire trace in milliseconds.
       */
      traceDuration?: number;

      /**
       * Distributed trace ID linking spans across services.
       */
      traceId?: string;

      /**
       * Logical transaction name for this request.
       */
      transactionName?: string;

      /**
       * What triggered the invocation (e.g. GET /users, POST /orders, queue message).
       */
      trigger?: string;

      /**
       * Event type classifier (e.g. cf-worker-event, cf-worker-log).
       */
      type?: string;

      /**
       * Request URL that triggered the Worker invocation.
       */
      url?: string;
    }

    export interface UnionMember0 {
      eventType:
        | 'fetch'
        | 'scheduled'
        | 'alarm'
        | 'cron'
        | 'queue'
        | 'email'
        | 'tail'
        | 'rpc'
        | 'jsrpc'
        | 'websocket'
        | 'workflow'
        | 'unknown';

      scriptName: string;

      durableObjectId?: string;

      entrypoint?: string;

      event?: { [key: string]: unknown };

      executionModel?: 'durableObject' | 'stateless';

      gateway?: UnionMember0.Gateway;

      outcome?: string;

      preview?: UnionMember0.Preview;

      requestId?: string;

      scriptVersion?: UnionMember0.ScriptVersion;

      spanId?: string;

      traceId?: string;

      truncated?: boolean;
    }

    export namespace UnionMember0 {
      export interface Gateway {
        requestId: string;

        [k: string]: unknown;
      }

      export interface Preview {
        id?: string;

        name?: string;

        slug?: string;
      }

      export interface ScriptVersion {
        id?: string;

        message?: string;

        tag?: string;
      }
    }

    export interface UnionMember1 {
      cpuTimeMs: number;

      eventType:
        | 'fetch'
        | 'scheduled'
        | 'alarm'
        | 'cron'
        | 'queue'
        | 'email'
        | 'tail'
        | 'rpc'
        | 'jsrpc'
        | 'websocket'
        | 'workflow'
        | 'unknown';

      outcome: string;

      scriptName: string;

      wallTimeMs: number;

      diagnosticsChannelEvents?: Array<UnionMember1.DiagnosticsChannelEvent>;

      dispatchNamespace?: string;

      durableObjectId?: string;

      entrypoint?: string;

      event?: { [key: string]: unknown };

      executionModel?: 'durableObject' | 'stateless';

      gateway?: UnionMember1.Gateway;

      preview?: UnionMember1.Preview;

      requestId?: string;

      scriptVersion?: UnionMember1.ScriptVersion;

      spanId?: string;

      traceId?: string;

      truncated?: boolean;
    }

    export namespace UnionMember1 {
      export interface DiagnosticsChannelEvent {
        channel: string;

        message: string;

        timestamp: number;
      }

      export interface Gateway {
        requestId: string;

        [k: string]: unknown;
      }

      export interface Preview {
        id?: string;

        name?: string;

        slug?: string;
      }

      export interface ScriptVersion {
        id?: string;

        message?: string;

        tag?: string;
      }
    }
  }
}

export interface TraceGetResponse {
  /**
   * Sorted distinct gen_ai.agent.name values of authorized Agent invocations in the
   * Trace within the effective window. Includes every Agent in the Trace, not only
   * those matching the agent filter.
   */
  agents: Array<string>;

  /**
   * Sorted distinct gen_ai.conversation.id values of authorized Agent invocations in
   * the Trace within the effective window. Empty when none are recorded.
   */
  conversationIds: Array<string>;

  /**
   * Agent spans that recorded an error.
   */
  errorCount: number;

  /**
   * Input tokens reported by chat spans in the authorized Trace window; null when
   * none report input usage. Informational, not billing data.
   */
  inputTokens: number | null;

  /**
   * Latest start of an authorized Agent invocation in the Trace within the effective
   * window, as Unix epoch milliseconds. The Trace list is ordered by this value,
   * newest first.
   */
  lastActivityMs: number;

  /**
   * Recorded chat spans in the authorized Trace window.
   */
  llmCallCount: number;

  /**
   * Recorded chat spans with a nonempty error or ERROR status.
   */
  llmErrorCount: number;

  /**
   * Sorted distinct response models, falling back to request models, from chat spans
   * in the authorized Trace window.
   */
  models: Array<string>;

  /**
   * Output tokens reported by chat spans in the authorized Trace window; null when
   * none report output usage. Informational, not billing data.
   */
  outputTokens: number | null;

  /**
   * Sorted distinct GenAI providers from chat spans in the authorized Trace window.
   */
  providers: Array<string>;

  /**
   * Name of the first Agent span in the Trace.
   */
  rootSpanName: string;

  /**
   * Transaction name of the first Agent span in the Trace.
   */
  rootTransactionName: string;

  /**
   * Authorized Worker services represented in the trace.
   */
  services: Array<string>;

  /**
   * Agent spans in the Trace.
   */
  spans: number;

  /**
   * Recorded execute_tool spans in the authorized Trace window. Custom-named
   * approval spans are not counted.
   */
  toolCallCount: number;

  /**
   * Recorded execute_tool spans with a nonempty error or ERROR status.
   */
  toolErrorCount: number;

  /**
   * Input plus output tokens; null if either direction is unreported. Does not add
   * cache or reasoning breakdowns.
   */
  totalTokens: number | null;

  /**
   * Duration of the Trace's Agent activity, in milliseconds.
   */
  traceDurationMs: number;

  /**
   * End of the Trace's Agent activity, as Unix epoch milliseconds.
   */
  traceEndMs: number;

  /**
   * Unique identifier for the distributed trace.
   */
  traceId: string;

  /**
   * Start of the Trace's Agent activity, as Unix epoch milliseconds.
   */
  traceStartMs: number;

  /**
   * Error messages encountered during the trace, if any.
   */
  errors?: Array<string>;
}

export interface TraceListParams extends CursorPaginationParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Query param: Only include work in which an Agent with this gen_ai.agent.name
   * took part. With service, both must match the same Agent.
   */
  agent?: string;

  /**
   * Query param: Start of the search window, as Unix epoch milliseconds. Defaults to
   * 24 hours before to. Clamped to the 7-day retention boundary; the effective value
   * is in result_info.from.
   */
  from?: number;

  /**
   * Query param: Only include work in which an Agent of this Worker service took
   * part.
   */
  service?: string;

  /**
   * Query param: End of the search window, as Unix epoch milliseconds. Defaults to
   * now.
   */
  to?: number;
}

export interface TraceEventsParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Query param: Opaque cursor from result_info.cursors.after in the previous
   * response. Send it with the same filters; its window replaces from and to.
   */
  cursor?: string;

  /**
   * Query param: Optional. Narrows the search, which by default covers the full
   * 7-day retention, so any retained Trace ID can be fetched without a window. Start
   * as Unix epoch milliseconds; the effective value is in result_info.from.
   */
  from?: number;

  /**
   * Query param: Maximum items to return per page. Defaults to 100.
   */
  per_page?: number;

  /**
   * Query param: Optional. Narrows the search; end as Unix epoch milliseconds.
   * Defaults to now.
   */
  to?: number;
}

export interface TraceGetParams {
  /**
   * Path param: Your Cloudflare account ID.
   */
  account_id: string;

  /**
   * Query param: Optional. Narrows the search, which by default covers the full
   * 7-day retention, so any retained Trace ID can be fetched without a window. Start
   * as Unix epoch milliseconds; the effective value is in result_info.from.
   */
  from?: number;

  /**
   * Query param: Optional. Narrows the search; end as Unix epoch milliseconds.
   * Defaults to now.
   */
  to?: number;
}

export declare namespace Traces {
  export {
    type TraceListResponse as TraceListResponse,
    type TraceEventsResponse as TraceEventsResponse,
    type TraceGetResponse as TraceGetResponse,
    type TraceListResponsesCursorPagination as TraceListResponsesCursorPagination,
    type TraceListParams as TraceListParams,
    type TraceEventsParams as TraceEventsParams,
    type TraceGetParams as TraceGetParams,
  };
}
