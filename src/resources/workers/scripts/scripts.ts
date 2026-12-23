// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as WorkersAPI from '../workers';
import * as ContentAPI from './content';
import { BaseContent, Content, ContentGetParams, ContentUpdateParams } from './content';
import * as DeploymentsAPI from './deployments';
import {
  BaseDeployments,
  Deployment,
  DeploymentCreateParams,
  DeploymentDeleteParams,
  DeploymentDeleteResponse,
  DeploymentGetParams,
  DeploymentListParams,
  DeploymentListResponse,
  DeploymentListResponsesV4PagePagination,
  Deployments,
} from './deployments';
import * as SchedulesAPI from './schedules';
import {
  BaseSchedules,
  ScheduleGetParams,
  ScheduleGetResponse,
  ScheduleUpdateParams,
  ScheduleUpdateResponse,
  Schedules,
} from './schedules';
import * as ScriptAndVersionSettingsAPI from './script-and-version-settings';
import {
  BaseScriptAndVersionSettings,
  ScriptAndVersionSettingEditParams,
  ScriptAndVersionSettingEditResponse,
  ScriptAndVersionSettingGetParams,
  ScriptAndVersionSettingGetResponse,
  ScriptAndVersionSettings,
} from './script-and-version-settings';
import * as SecretsAPI from './secrets';
import {
  BaseSecrets,
  SecretBulkUpdateParams,
  SecretBulkUpdateResponse,
  SecretDeleteParams,
  SecretDeleteResponse,
  SecretGetParams,
  SecretGetResponse,
  SecretListParams,
  SecretListResponse,
  SecretListResponsesSinglePage,
  SecretUpdateParams,
  SecretUpdateResponse,
  Secrets,
} from './secrets';
import * as SettingsAPI from './settings';
import { BaseSettings, SettingEditParams, SettingGetParams, Settings } from './settings';
import * as SubdomainAPI from './subdomain';
import {
  BaseSubdomain,
  Subdomain,
  SubdomainCreateParams,
  SubdomainCreateResponse,
  SubdomainDeleteParams,
  SubdomainDeleteResponse,
  SubdomainGetParams,
  SubdomainGetResponse,
} from './subdomain';
import * as TailAPI from './tail';
import {
  BaseTail,
  ConsumerScript,
  Tail,
  TailCreateParams,
  TailCreateResponse,
  TailDeleteParams,
  TailDeleteResponse,
  TailGetParams,
  TailGetResponse,
} from './tail';
import * as VersionsAPI from './versions';
import {
  BaseVersions,
  VersionCreateParams,
  VersionCreateResponse,
  VersionGetParams,
  VersionGetResponse,
  VersionListParams,
  VersionListResponse,
  VersionListResponsesV4PagePagination,
  Versions,
} from './versions';
import * as AssetsAPI from './assets/assets';
import { Assets as AssetsAPIAssets, BaseAssets } from './assets/assets';
import { APIPromise } from '../../../core/api-promise';
import { PagePromise, SinglePage } from '../../../core/pagination';
import { type Uploadable } from '../../../core/uploads';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { maybeMultipartFormRequestOptions } from '../../../internal/uploads';
import { path } from '../../../internal/utils/path';

export class BaseScripts extends APIResource {
  static override readonly _key: readonly ['workers', 'scripts'] = Object.freeze([
    'workers',
    'scripts',
  ] as const);

  /**
   * Upload Worker code and configuration. For ES module and other module-based
   * Workers, use `multipart/form-data` with a JSON `metadata` part whose
   * `main_module` field names the entrypoint file. Upload each module as a separate
   * file part; JavaScript ES module parts use the `application/javascript+module`
   * content type.
   *
   * Raw `application/javascript` and `text/javascript` request bodies accept only
   * legacy service-worker syntax using `addEventListener`. They do not accept ES
   * module syntax such as `export default`. To upload a module Worker, use the
   * multipart request format instead.
   *
   * Learn more about multipart metadata in the
   * [documentation](https://developers.cloudflare.com/workers/configuration/multipart-upload-metadata/).
   *
   * @example
   * ```ts
   * const script = await client.workers.scripts.update(
   *   'this-is_my_script-01',
   *   {
   *     account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *     metadata: {},
   *   },
   * );
   * ```
   */
  update(
    scriptName: string,
    params: ScriptUpdateParams,
    options?: RequestOptions,
  ): APIPromise<ScriptUpdateResponse> {
    const { account_id, bindings_inherit, ...body } = params;
    return (
      this._client.put(
        path`/accounts/${account_id}/workers/scripts/${scriptName}`,
        maybeMultipartFormRequestOptions(
          {
            query: { bindings_inherit },
            body,
            ...options,
            headers: buildHeaders([{ 'Content-Type': 'application/javascript' }, options?.headers]),
          },
          this._client,
          'json',
        ),
      ) as APIPromise<{ result: ScriptUpdateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Fetch a list of uploaded Worker scripts.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const scriptListResponse of client.workers.scripts.list(
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    params: ScriptListParams,
    options?: RequestOptions,
  ): PagePromise<ScriptListResponsesSinglePage, ScriptListResponse> {
    const { account_id, ...query } = params;
    return this._client.getAPIList(
      path`/accounts/${account_id}/workers/scripts`,
      SinglePage<ScriptListResponse>,
      { query, ...options },
    );
  }

  /**
   * Delete your worker. This call has no response body on a successful delete.
   *
   * @example
   * ```ts
   * const script = await client.workers.scripts.delete(
   *   'this-is_my_script-01',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  delete(
    scriptName: string,
    params: ScriptDeleteParams,
    options?: RequestOptions,
  ): APIPromise<ScriptDeleteResponse | null> {
    const { account_id, force } = params;
    return (
      this._client.delete(path`/accounts/${account_id}/workers/scripts/${scriptName}`, {
        query: { force },
        ...options,
      }) as APIPromise<{ result: ScriptDeleteResponse | null }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Fetch raw content for a Worker script. Note this is the original script content,
   * not JSON encoded.
   *
   * @example
   * ```ts
   * const script = await client.workers.scripts.get(
   *   'this-is_my_script-01',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  get(scriptName: string, params: ScriptGetParams, options?: RequestOptions): APIPromise<string> {
    const { account_id } = params;
    return this._client.get(path`/accounts/${account_id}/workers/scripts/${scriptName}`, {
      ...options,
      headers: buildHeaders([{ Accept: 'application/javascript' }, options?.headers]),
    });
  }

  /**
   * Search for Worker scripts in an account.
   *
   * @example
   * ```ts
   * const response = await client.workers.scripts.search({
   *   account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  search(params: ScriptSearchParams, options?: RequestOptions): APIPromise<ScriptSearchResponse> {
    const { account_id, ...query } = params;
    return (
      this._client.get(path`/accounts/${account_id}/workers/scripts-search`, {
        query,
        ...options,
      }) as APIPromise<{ result: ScriptSearchResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Scripts extends BaseScripts {
  assets: AssetsAPI.Assets = new AssetsAPI.Assets(this._client);
  subdomain: SubdomainAPI.Subdomain = new SubdomainAPI.Subdomain(this._client);
  schedules: SchedulesAPI.Schedules = new SchedulesAPI.Schedules(this._client);
  tail: TailAPI.Tail = new TailAPI.Tail(this._client);
  content: ContentAPI.Content = new ContentAPI.Content(this._client);
  settings: SettingsAPI.Settings = new SettingsAPI.Settings(this._client);
  deployments: DeploymentsAPI.Deployments = new DeploymentsAPI.Deployments(this._client);
  versions: VersionsAPI.Versions = new VersionsAPI.Versions(this._client);
  secrets: SecretsAPI.Secrets = new SecretsAPI.Secrets(this._client);
  scriptAndVersionSettings: ScriptAndVersionSettingsAPI.ScriptAndVersionSettings =
    new ScriptAndVersionSettingsAPI.ScriptAndVersionSettings(this._client);
}

export type ScriptListResponsesSinglePage = SinglePage<ScriptListResponse>;

export interface Script {
  /**
   * The name used to identify the script.
   */
  id?: string;

  /**
   * Global CacheW configuration for the Worker. When caching is on, the platform
   * provisions a `cloudflare.app` zone for the Worker. A `type: worker` entry in the
   * `exports` map can override this value for a single entrypoint.
   */
  cache_options?: Script.CacheOptions;

  /**
   * Date indicating targeted support in the Workers runtime. Backwards incompatible
   * fixes to the runtime following this date will not affect this Worker.
   */
  compatibility_date?: string;

  /**
   * Flags that enable or disable certain features in the Workers runtime. Used to
   * enable upcoming features or opt in or out of specific changes not included in a
   * `compatibility_date`.
   */
  compatibility_flags?: Array<string>;

  /**
   * When the script was created.
   */
  created_on?: string;

  /**
   * Hashed script content, can be used in a If-None-Match header when updating.
   */
  etag?: string;

  /**
   * Declarative exports for the Worker's most recent version, including Durable
   * Object classes (with their `storage` backend) and named Worker entrypoints.
   * Tombstoned lifecycle entries are omitted, so only live exports (`created` and
   * `expecting-transfer`) are returned.
   */
  exports?: {
    [key: string]:
      | Script.WorkersWorkerExport
      | Script.WorkersDurableObjectExport
      | Script.WorkersDurableObjectDeletedExport
      | Script.WorkersDurableObjectRenamedExport
      | Script.WorkersDurableObjectTransferredExport
      | Script.WorkersDurableObjectExpectingTransferExport;
  };

  /**
   * The names of handlers exported as part of the default export.
   */
  handlers?: Array<string>;

  /**
   * Whether a Worker contains assets.
   */
  has_assets?: boolean;

  /**
   * Whether a Worker contains modules.
   */
  has_modules?: boolean;

  /**
   * The client most recently used to deploy this Worker.
   */
  last_deployed_from?: string;

  /**
   * Whether Logpush is turned on for the Worker.
   */
  logpush?: boolean;

  /**
   * The tag of the Durable Object migration that was most recently applied for this
   * Worker.
   */
  migration_tag?: string;

  /**
   * When the script was last modified.
   */
  modified_on?: string;

  /**
   * Named exports, such as Durable Object class implementations and named
   * entrypoints.
   */
  named_handlers?: Array<Script.NamedHandler>;

  /**
   * Observability settings for the Worker.
   */
  observability?: Script.Observability;

  /**
   * Configuration for
   * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
   * Specify mode='smart' for Smart Placement, or one of region/hostname/host.
   */
  placement?:
    | Script.UnionMember0
    | Script.UnionMember1
    | Script.UnionMember2
    | Script.UnionMember3
    | Script.UnionMember4
    | Script.UnionMember5
    | Script.UnionMember6
    | Script.UnionMember7;

  /**
   * @deprecated Configuration for
   * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
   * Specify mode='smart' for Smart Placement, or one of region/hostname/host.
   */
  placement_mode?: 'smart' | 'targeted';

  /**
   * @deprecated Status of
   * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
   */
  placement_status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';

  /**
   * The immutable ID of the script.
   */
  tag?: string;

  /**
   * Tags associated with the Worker.
   */
  tags?: Array<string> | null;

  /**
   * List of Workers that will consume logs from the attached Worker.
   */
  tail_consumers?: Array<TailAPI.ConsumerScript> | null;

  /**
   * Usage model for the Worker invocations.
   */
  usage_model?: 'standard' | 'bundled' | 'unbound';
}

export namespace Script {
  /**
   * Global CacheW configuration for the Worker. When caching is on, the platform
   * provisions a `cloudflare.app` zone for the Worker. A `type: worker` entry in the
   * `exports` map can override this value for a single entrypoint.
   */
  export interface CacheOptions {
    /**
     * Whether caching is enabled for this Worker.
     */
    enabled: boolean;

    /**
     * Whether cached responses are shared across Worker version uploads. This is
     * independent of `enabled`. It can stay true while caching is off, so the
     * preference survives turning caching off and back on.
     */
    cross_version_cache?: boolean;
  }

  /**
   * A named Worker entrypoint export (`type: worker`). Worker entrypoints are always
   * live (`state: created`) and carry no storage or lifecycle fields. The optional
   * `cache` block overrides the Worker's global `cache_options.enabled` for this
   * entrypoint.
   */
  export interface WorkersWorkerExport {
    /**
     * Marks this entry as a Worker entrypoint export.
     */
    type: 'worker';

    /**
     * Cache override for this entrypoint. Overrides the Worker's global
     * `cache_options.enabled` for this entrypoint only.
     */
    cache?: WorkersWorkerExport.Cache;

    /**
     * Live export. May be omitted; defaults to `created`.
     */
    state?: 'created';
  }

  export namespace WorkersWorkerExport {
    /**
     * Cache override for this entrypoint. Overrides the Worker's global
     * `cache_options.enabled` for this entrypoint only.
     */
    export interface Cache {
      /**
       * Whether caching is enabled for this entrypoint.
       */
      enabled: boolean;
    }
  }

  /**
   * A live Durable Object export (`state: created`, the default). The platform
   * auto-provisions the namespace on first deploy, matches it on subsequent deploys,
   * and never mutates or deletes it as a side effect of a code-only change.
   * `storage` is required; `renamed_to`, `transferred_to` and `transfer_from` are
   * not allowed on a live entry.
   */
  export interface WorkersDurableObjectExport {
    /**
     * Durable Object storage backend. `sqlite` is the recommended (and only) backend
     * for new namespaces. `legacy-kv` is accepted only for a class whose namespace
     * already exists as KV-backed; the `exports` flow never provisions a new
     * `legacy-kv` namespace.
     */
    storage: 'sqlite' | 'legacy-kv';

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';

    /**
     * Name of the container (declared in the upload's `metadata.containers`) that
     * backs this Durable Object. When set, the namespace is container-enabled. Valid
     * only on live entries.
     */
    container?: string;

    /**
     * Live export. May be omitted; defaults to `created`.
     */
    state?: 'created';
  }

  /**
   * A `deleted` tombstone: retires the provisioned namespace for this class and all
   * of its data. The class must be absent from the uploaded code and no other Worker
   * in the account may bind to the namespace, otherwise the deploy is rejected. No
   * other fields are allowed. Deletion is irreversible.
   */
  export interface WorkersDurableObjectDeletedExport {
    /**
     * Tombstone that deletes the namespace.
     */
    state: 'deleted';

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';
  }

  /**
   * A `renamed` tombstone: rewrites the provisioned namespace's class name from this
   * map key to `renamed_to`. The source class may stay in code during the rollout
   * window (an info notice is emitted). `storage`, `transferred_to` and
   * `transfer_from` are not allowed.
   */
  export interface WorkersDurableObjectRenamedExport {
    /**
     * Tombstone that renames the namespace's class.
     */
    state: 'renamed';

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';
  }

  /**
   * A `transferred` tombstone (source side of a two-phase transfer): hands ownership
   * of the provisioned namespace to another script in the same account, named by
   * `transferred_to`. The target must have already deployed a matching
   * `expecting-transfer` entry. The source class may stay in code during the rollout
   * window (an info notice is emitted). `storage`, `renamed_to` and `transfer_from`
   * are not allowed.
   */
  export interface WorkersDurableObjectTransferredExport {
    /**
     * Tombstone that transfers the namespace to another script.
     */
    state: 'transferred';

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';
  }

  /**
   * The target side of a two-phase transfer (`state: expecting-transfer`). Declares
   * that this script expects to receive a namespace for this class from the
   * `transfer_from` script. This is a live entry, not a tombstone: bindings resolve
   * through the source's namespace until the source commits with a `transferred`
   * tombstone. `storage` and `transfer_from` are required; `renamed_to` and
   * `transferred_to` are not allowed.
   */
  export interface WorkersDurableObjectExpectingTransferExport {
    /**
     * Target side of a two-phase transfer.
     */
    state: 'expecting-transfer';

    /**
     * Durable Object storage backend. `sqlite` is the recommended (and only) backend
     * for new namespaces. `legacy-kv` is accepted only for a class whose namespace
     * already exists as KV-backed; the `exports` flow never provisions a new
     * `legacy-kv` namespace.
     */
    storage: 'sqlite' | 'legacy-kv';

    /**
     * The source script name to receive the namespace from. Must be in the same
     * account and dispatch-namespace context. Present on reads for
     * `expecting-transfer` entries.
     */
    transfer_from: string;

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';

    /**
     * Name of the container (declared in the upload's `metadata.containers`) that
     * backs this Durable Object once the transfer settles. Valid only on live entries.
     */
    container?: string;
  }

  export interface NamedHandler {
    /**
     * The names of handlers exported as part of the named export.
     */
    handlers?: Array<string>;

    /**
     * The name of the export.
     */
    name?: string;
  }

  /**
   * Observability settings for the Worker.
   */
  export interface Observability {
    /**
     * Whether observability is enabled for the Worker.
     */
    enabled: boolean;

    /**
     * Agents observability settings for the Worker.
     */
    agents?: Observability.Agents | null;

    /**
     * The sampling rate for incoming requests. From 0 to 1 (1 = 100%, 0.1 = 10%).
     * Default is 1.
     */
    head_sampling_rate?: number | null;

    /**
     * Real-time Issues settings for the Worker.
     */
    issues?: Observability.Issues | null;

    /**
     * Log settings for the Worker.
     */
    logs?: Observability.Logs | null;

    /**
     * Whether query strings are removed from request URLs in logs and traces.
     */
    redact_query_string?: boolean;

    /**
     * Trace settings for the Worker.
     */
    traces?: Observability.Traces | null;
  }

  export namespace Observability {
    /**
     * Agents observability settings for the Worker.
     */
    export interface Agents {
      /**
       * Whether Agents observability is enabled for the Worker.
       */
      enabled?: boolean;

      /**
       * The sampling rate for Agents observability. From 0 to 1 (1 = 100%, 0.1 = 10%).
       * Defaults to the root head_sampling_rate.
       */
      head_sampling_rate?: number | null;

      /**
       * Whether Agents observability data is persisted for the Worker.
       */
      persist?: boolean;
    }

    /**
     * Real-time Issues settings for the Worker.
     */
    export interface Issues {
      /**
       * Whether real-time Issues are enabled for the Worker.
       */
      enabled?: boolean;
    }

    /**
     * Log settings for the Worker.
     */
    export interface Logs {
      /**
       * Whether logs are enabled for the Worker.
       */
      enabled: boolean;

      /**
       * Whether
       * [invocation logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#invocation-logs)
       * are enabled for the Worker.
       */
      invocation_logs: boolean;

      /**
       * A list of destinations where logs will be exported to.
       */
      destinations?: Array<string>;

      /**
       * The sampling rate for logs. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
       */
      head_sampling_rate?: number | null;

      /**
       * Whether log persistence is enabled for the Worker.
       */
      persist?: boolean;
    }

    /**
     * Trace settings for the Worker.
     */
    export interface Traces {
      /**
       * A list of destinations where traces will be exported to.
       */
      destinations?: Array<string>;

      /**
       * Whether traces are enabled for the Worker.
       */
      enabled?: boolean;

      /**
       * The sampling rate for traces. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
       */
      head_sampling_rate?: number | null;

      /**
       * Whether trace persistence is enabled for the Worker.
       */
      persist?: boolean;

      /**
       * Controls how inbound trace context (traceparent/tracestate) headers on incoming
       * requests are handled. "authenticated" honors inbound trace context only when
       * accompanied by a valid trace auth token. "accept" unconditionally accepts
       * inbound trace context. Requires the trace propagation feature to be enabled.
       * Returns null when the trace propagation feature is not enabled for the account.
       */
      propagation_policy?: 'authenticated' | 'accept' | null;
    }
  }

  export interface UnionMember0 {
    /**
     * Enables
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    mode: 'smart';

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember1 {
    /**
     * Cloud region for targeted placement in format 'provider:region'.
     */
    region: string;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember2 {
    /**
     * HTTP hostname for targeted placement.
     */
    hostname: string;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember3 {
    /**
     * TCP host and port for targeted placement.
     */
    host: string;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember4 {
    /**
     * Targeted placement mode.
     */
    mode: 'targeted';

    /**
     * Cloud region for targeted placement in format 'provider:region'.
     */
    region: string;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember5 {
    /**
     * HTTP hostname for targeted placement.
     */
    hostname: string;

    /**
     * Targeted placement mode.
     */
    mode: 'targeted';

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember6 {
    /**
     * TCP host and port for targeted placement.
     */
    host: string;

    /**
     * Targeted placement mode.
     */
    mode: 'targeted';

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember7 {
    /**
     * Targeted placement mode.
     */
    mode: 'targeted';

    /**
     * Array of placement targets (currently limited to single target).
     */
    target: Array<UnionMember7.Region | UnionMember7.Hostname | UnionMember7.Host>;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export namespace UnionMember7 {
    export interface Region {
      /**
       * Cloud region in format 'provider:region'.
       */
      region: string;
    }

    export interface Hostname {
      /**
       * HTTP hostname for targeted placement.
       */
      hostname: string;
    }

    export interface Host {
      /**
       * TCP host:port for targeted placement.
       */
      host: string;
    }
  }
}

export interface ScriptSetting {
  /**
   * Whether Logpush is turned on for the Worker.
   */
  logpush?: boolean;

  /**
   * Observability settings for the Worker.
   */
  observability?: ScriptSetting.Observability | null;

  /**
   * Tags associated with the Worker.
   */
  tags?: Array<string> | null;

  /**
   * List of Workers that will consume logs from the attached Worker.
   */
  tail_consumers?: Array<TailAPI.ConsumerScript> | null;
}

export namespace ScriptSetting {
  /**
   * Observability settings for the Worker.
   */
  export interface Observability {
    /**
     * Whether observability is enabled for the Worker.
     */
    enabled: boolean;

    /**
     * Agents observability settings for the Worker.
     */
    agents?: Observability.Agents | null;

    /**
     * The sampling rate for incoming requests. From 0 to 1 (1 = 100%, 0.1 = 10%).
     * Default is 1.
     */
    head_sampling_rate?: number | null;

    /**
     * Real-time Issues settings for the Worker.
     */
    issues?: Observability.Issues | null;

    /**
     * Log settings for the Worker.
     */
    logs?: Observability.Logs | null;

    /**
     * Whether query strings are removed from request URLs in logs and traces.
     */
    redact_query_string?: boolean;

    /**
     * Trace settings for the Worker.
     */
    traces?: Observability.Traces | null;
  }

  export namespace Observability {
    /**
     * Agents observability settings for the Worker.
     */
    export interface Agents {
      /**
       * Whether Agents observability is enabled for the Worker.
       */
      enabled?: boolean;

      /**
       * The sampling rate for Agents observability. From 0 to 1 (1 = 100%, 0.1 = 10%).
       * Defaults to the root head_sampling_rate.
       */
      head_sampling_rate?: number | null;

      /**
       * Whether Agents observability data is persisted for the Worker.
       */
      persist?: boolean;
    }

    /**
     * Real-time Issues settings for the Worker.
     */
    export interface Issues {
      /**
       * Whether real-time Issues are enabled for the Worker.
       */
      enabled?: boolean;
    }

    /**
     * Log settings for the Worker.
     */
    export interface Logs {
      /**
       * Whether logs are enabled for the Worker.
       */
      enabled: boolean;

      /**
       * Whether
       * [invocation logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#invocation-logs)
       * are enabled for the Worker.
       */
      invocation_logs: boolean;

      /**
       * A list of destinations where logs will be exported to.
       */
      destinations?: Array<string>;

      /**
       * The sampling rate for logs. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
       */
      head_sampling_rate?: number | null;

      /**
       * Whether log persistence is enabled for the Worker.
       */
      persist?: boolean;
    }

    /**
     * Trace settings for the Worker.
     */
    export interface Traces {
      /**
       * A list of destinations where traces will be exported to.
       */
      destinations?: Array<string>;

      /**
       * Whether traces are enabled for the Worker.
       */
      enabled?: boolean;

      /**
       * The sampling rate for traces. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
       */
      head_sampling_rate?: number | null;

      /**
       * Whether trace persistence is enabled for the Worker.
       */
      persist?: boolean;

      /**
       * Controls how inbound trace context (traceparent/tracestate) headers on incoming
       * requests are handled. "authenticated" honors inbound trace context only when
       * accompanied by a valid trace auth token. "accept" unconditionally accepts
       * inbound trace context. Requires the trace propagation feature to be enabled.
       * Returns null when the trace propagation feature is not enabled for the account.
       */
      propagation_policy?: 'authenticated' | 'accept' | null;
    }
  }
}

export interface ScriptUpdateResponse {
  startup_time_ms: number;

  /**
   * The name used to identify the script.
   */
  id?: string;

  /**
   * Global CacheW configuration for the Worker. When caching is on, the platform
   * provisions a `cloudflare.app` zone for the Worker. A `type: worker` entry in the
   * `exports` map can override this value for a single entrypoint.
   */
  cache_options?: ScriptUpdateResponse.CacheOptions;

  /**
   * Date indicating targeted support in the Workers runtime. Backwards incompatible
   * fixes to the runtime following this date will not affect this Worker.
   */
  compatibility_date?: string;

  /**
   * Flags that enable or disable certain features in the Workers runtime. Used to
   * enable upcoming features or opt in or out of specific changes not included in a
   * `compatibility_date`.
   */
  compatibility_flags?: Array<string>;

  /**
   * When the script was created.
   */
  created_on?: string;

  /**
   * The entry point for the script.
   */
  entry_point?: string;

  /**
   * Hashed script content, can be used in a If-None-Match header when updating.
   */
  etag?: string;

  /**
   * Declarative exports for the Worker's most recent version, including Durable
   * Object classes (with their `storage` backend) and named Worker entrypoints.
   * Tombstoned lifecycle entries are omitted, so only live exports (`created` and
   * `expecting-transfer`) are returned.
   */
  exports?: {
    [key: string]:
      | ScriptUpdateResponse.WorkersWorkerExport
      | ScriptUpdateResponse.WorkersDurableObjectExport
      | ScriptUpdateResponse.WorkersDurableObjectDeletedExport
      | ScriptUpdateResponse.WorkersDurableObjectRenamedExport
      | ScriptUpdateResponse.WorkersDurableObjectTransferredExport
      | ScriptUpdateResponse.WorkersDurableObjectExpectingTransferExport;
  };

  /**
   * The names of handlers exported as part of the default export.
   */
  handlers?: Array<string>;

  /**
   * Whether a Worker contains assets.
   */
  has_assets?: boolean;

  /**
   * Whether a Worker contains modules.
   */
  has_modules?: boolean;

  /**
   * The client most recently used to deploy this Worker.
   */
  last_deployed_from?: string;

  /**
   * Whether Logpush is turned on for the Worker.
   */
  logpush?: boolean;

  /**
   * The tag of the Durable Object migration that was most recently applied for this
   * Worker.
   */
  migration_tag?: string;

  /**
   * When the script was last modified.
   */
  modified_on?: string;

  /**
   * Named exports, such as Durable Object class implementations and named
   * entrypoints.
   */
  named_handlers?: Array<ScriptUpdateResponse.NamedHandler>;

  /**
   * Observability settings for the Worker.
   */
  observability?: ScriptUpdateResponse.Observability;

  /**
   * Configuration for
   * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
   * Specify mode='smart' for Smart Placement, or one of region/hostname/host.
   */
  placement?:
    | ScriptUpdateResponse.UnionMember0
    | ScriptUpdateResponse.UnionMember1
    | ScriptUpdateResponse.UnionMember2
    | ScriptUpdateResponse.UnionMember3
    | ScriptUpdateResponse.UnionMember4
    | ScriptUpdateResponse.UnionMember5
    | ScriptUpdateResponse.UnionMember6
    | ScriptUpdateResponse.UnionMember7;

  /**
   * @deprecated
   */
  placement_mode?: 'smart' | 'targeted';

  /**
   * @deprecated
   */
  placement_status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';

  /**
   * The immutable ID of the script.
   */
  tag?: string;

  /**
   * Tags associated with the Worker.
   */
  tags?: Array<string> | null;

  /**
   * List of Workers that will consume logs from the attached Worker.
   */
  tail_consumers?: Array<TailAPI.ConsumerScript> | null;

  /**
   * Usage model for the Worker invocations.
   */
  usage_model?: 'standard' | 'bundled' | 'unbound';
}

export namespace ScriptUpdateResponse {
  /**
   * Global CacheW configuration for the Worker. When caching is on, the platform
   * provisions a `cloudflare.app` zone for the Worker. A `type: worker` entry in the
   * `exports` map can override this value for a single entrypoint.
   */
  export interface CacheOptions {
    /**
     * Whether caching is enabled for this Worker.
     */
    enabled: boolean;

    /**
     * Whether cached responses are shared across Worker version uploads. This is
     * independent of `enabled`. It can stay true while caching is off, so the
     * preference survives turning caching off and back on.
     */
    cross_version_cache?: boolean;
  }

  /**
   * A named Worker entrypoint export (`type: worker`). Worker entrypoints are always
   * live (`state: created`) and carry no storage or lifecycle fields. The optional
   * `cache` block overrides the Worker's global `cache_options.enabled` for this
   * entrypoint.
   */
  export interface WorkersWorkerExport {
    /**
     * Marks this entry as a Worker entrypoint export.
     */
    type: 'worker';

    /**
     * Cache override for this entrypoint. Overrides the Worker's global
     * `cache_options.enabled` for this entrypoint only.
     */
    cache?: WorkersWorkerExport.Cache;

    /**
     * Live export. May be omitted; defaults to `created`.
     */
    state?: 'created';
  }

  export namespace WorkersWorkerExport {
    /**
     * Cache override for this entrypoint. Overrides the Worker's global
     * `cache_options.enabled` for this entrypoint only.
     */
    export interface Cache {
      /**
       * Whether caching is enabled for this entrypoint.
       */
      enabled: boolean;
    }
  }

  /**
   * A live Durable Object export (`state: created`, the default). The platform
   * auto-provisions the namespace on first deploy, matches it on subsequent deploys,
   * and never mutates or deletes it as a side effect of a code-only change.
   * `storage` is required; `renamed_to`, `transferred_to` and `transfer_from` are
   * not allowed on a live entry.
   */
  export interface WorkersDurableObjectExport {
    /**
     * Durable Object storage backend. `sqlite` is the recommended (and only) backend
     * for new namespaces. `legacy-kv` is accepted only for a class whose namespace
     * already exists as KV-backed; the `exports` flow never provisions a new
     * `legacy-kv` namespace.
     */
    storage: 'sqlite' | 'legacy-kv';

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';

    /**
     * Name of the container (declared in the upload's `metadata.containers`) that
     * backs this Durable Object. When set, the namespace is container-enabled. Valid
     * only on live entries.
     */
    container?: string;

    /**
     * Live export. May be omitted; defaults to `created`.
     */
    state?: 'created';
  }

  /**
   * A `deleted` tombstone: retires the provisioned namespace for this class and all
   * of its data. The class must be absent from the uploaded code and no other Worker
   * in the account may bind to the namespace, otherwise the deploy is rejected. No
   * other fields are allowed. Deletion is irreversible.
   */
  export interface WorkersDurableObjectDeletedExport {
    /**
     * Tombstone that deletes the namespace.
     */
    state: 'deleted';

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';
  }

  /**
   * A `renamed` tombstone: rewrites the provisioned namespace's class name from this
   * map key to `renamed_to`. The source class may stay in code during the rollout
   * window (an info notice is emitted). `storage`, `transferred_to` and
   * `transfer_from` are not allowed.
   */
  export interface WorkersDurableObjectRenamedExport {
    /**
     * Tombstone that renames the namespace's class.
     */
    state: 'renamed';

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';
  }

  /**
   * A `transferred` tombstone (source side of a two-phase transfer): hands ownership
   * of the provisioned namespace to another script in the same account, named by
   * `transferred_to`. The target must have already deployed a matching
   * `expecting-transfer` entry. The source class may stay in code during the rollout
   * window (an info notice is emitted). `storage`, `renamed_to` and `transfer_from`
   * are not allowed.
   */
  export interface WorkersDurableObjectTransferredExport {
    /**
     * Tombstone that transfers the namespace to another script.
     */
    state: 'transferred';

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';
  }

  /**
   * The target side of a two-phase transfer (`state: expecting-transfer`). Declares
   * that this script expects to receive a namespace for this class from the
   * `transfer_from` script. This is a live entry, not a tombstone: bindings resolve
   * through the source's namespace until the source commits with a `transferred`
   * tombstone. `storage` and `transfer_from` are required; `renamed_to` and
   * `transferred_to` are not allowed.
   */
  export interface WorkersDurableObjectExpectingTransferExport {
    /**
     * Target side of a two-phase transfer.
     */
    state: 'expecting-transfer';

    /**
     * Durable Object storage backend. `sqlite` is the recommended (and only) backend
     * for new namespaces. `legacy-kv` is accepted only for a class whose namespace
     * already exists as KV-backed; the `exports` flow never provisions a new
     * `legacy-kv` namespace.
     */
    storage: 'sqlite' | 'legacy-kv';

    /**
     * The source script name to receive the namespace from. Must be in the same
     * account and dispatch-namespace context. Present on reads for
     * `expecting-transfer` entries.
     */
    transfer_from: string;

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';

    /**
     * Name of the container (declared in the upload's `metadata.containers`) that
     * backs this Durable Object once the transfer settles. Valid only on live entries.
     */
    container?: string;
  }

  export interface NamedHandler {
    /**
     * The names of handlers exported as part of the named export.
     */
    handlers?: Array<string>;

    /**
     * The name of the export.
     */
    name?: string;
  }

  /**
   * Observability settings for the Worker.
   */
  export interface Observability {
    /**
     * Whether observability is enabled for the Worker.
     */
    enabled: boolean;

    /**
     * Agents observability settings for the Worker.
     */
    agents?: Observability.Agents | null;

    /**
     * The sampling rate for incoming requests. From 0 to 1 (1 = 100%, 0.1 = 10%).
     * Default is 1.
     */
    head_sampling_rate?: number | null;

    /**
     * Real-time Issues settings for the Worker.
     */
    issues?: Observability.Issues | null;

    /**
     * Log settings for the Worker.
     */
    logs?: Observability.Logs | null;

    /**
     * Whether query strings are removed from request URLs in logs and traces.
     */
    redact_query_string?: boolean;

    /**
     * Trace settings for the Worker.
     */
    traces?: Observability.Traces | null;
  }

  export namespace Observability {
    /**
     * Agents observability settings for the Worker.
     */
    export interface Agents {
      /**
       * Whether Agents observability is enabled for the Worker.
       */
      enabled?: boolean;

      /**
       * The sampling rate for Agents observability. From 0 to 1 (1 = 100%, 0.1 = 10%).
       * Defaults to the root head_sampling_rate.
       */
      head_sampling_rate?: number | null;

      /**
       * Whether Agents observability data is persisted for the Worker.
       */
      persist?: boolean;
    }

    /**
     * Real-time Issues settings for the Worker.
     */
    export interface Issues {
      /**
       * Whether real-time Issues are enabled for the Worker.
       */
      enabled?: boolean;
    }

    /**
     * Log settings for the Worker.
     */
    export interface Logs {
      /**
       * Whether logs are enabled for the Worker.
       */
      enabled: boolean;

      /**
       * Whether
       * [invocation logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#invocation-logs)
       * are enabled for the Worker.
       */
      invocation_logs: boolean;

      /**
       * A list of destinations where logs will be exported to.
       */
      destinations?: Array<string>;

      /**
       * The sampling rate for logs. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
       */
      head_sampling_rate?: number | null;

      /**
       * Whether log persistence is enabled for the Worker.
       */
      persist?: boolean;
    }

    /**
     * Trace settings for the Worker.
     */
    export interface Traces {
      /**
       * A list of destinations where traces will be exported to.
       */
      destinations?: Array<string>;

      /**
       * Whether traces are enabled for the Worker.
       */
      enabled?: boolean;

      /**
       * The sampling rate for traces. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
       */
      head_sampling_rate?: number | null;

      /**
       * Whether trace persistence is enabled for the Worker.
       */
      persist?: boolean;

      /**
       * Controls how inbound trace context (traceparent/tracestate) headers on incoming
       * requests are handled. "authenticated" honors inbound trace context only when
       * accompanied by a valid trace auth token. "accept" unconditionally accepts
       * inbound trace context. Requires the trace propagation feature to be enabled.
       * Returns null when the trace propagation feature is not enabled for the account.
       */
      propagation_policy?: 'authenticated' | 'accept' | null;
    }
  }

  export interface UnionMember0 {
    /**
     * Enables
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    mode: 'smart';

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember1 {
    /**
     * Cloud region for targeted placement in format 'provider:region'.
     */
    region: string;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember2 {
    /**
     * HTTP hostname for targeted placement.
     */
    hostname: string;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember3 {
    /**
     * TCP host and port for targeted placement.
     */
    host: string;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember4 {
    /**
     * Targeted placement mode.
     */
    mode: 'targeted';

    /**
     * Cloud region for targeted placement in format 'provider:region'.
     */
    region: string;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember5 {
    /**
     * HTTP hostname for targeted placement.
     */
    hostname: string;

    /**
     * Targeted placement mode.
     */
    mode: 'targeted';

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember6 {
    /**
     * TCP host and port for targeted placement.
     */
    host: string;

    /**
     * Targeted placement mode.
     */
    mode: 'targeted';

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember7 {
    /**
     * Targeted placement mode.
     */
    mode: 'targeted';

    /**
     * Array of placement targets (currently limited to single target).
     */
    target: Array<UnionMember7.Region | UnionMember7.Hostname | UnionMember7.Host>;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export namespace UnionMember7 {
    export interface Region {
      /**
       * Cloud region in format 'provider:region'.
       */
      region: string;
    }

    export interface Hostname {
      /**
       * HTTP hostname for targeted placement.
       */
      hostname: string;
    }

    export interface Host {
      /**
       * TCP host:port for targeted placement.
       */
      host: string;
    }
  }
}

export interface ScriptListResponse {
  /**
   * The name used to identify the script.
   */
  id?: string;

  /**
   * Global CacheW configuration for the Worker. When caching is on, the platform
   * provisions a `cloudflare.app` zone for the Worker. A `type: worker` entry in the
   * `exports` map can override this value for a single entrypoint.
   */
  cache_options?: ScriptListResponse.CacheOptions;

  /**
   * Date indicating targeted support in the Workers runtime. Backwards incompatible
   * fixes to the runtime following this date will not affect this Worker.
   */
  compatibility_date?: string;

  /**
   * Flags that enable or disable certain features in the Workers runtime. Used to
   * enable upcoming features or opt in or out of specific changes not included in a
   * `compatibility_date`.
   */
  compatibility_flags?: Array<string>;

  /**
   * When the script was created.
   */
  created_on?: string;

  /**
   * Hashed script content, can be used in a If-None-Match header when updating.
   */
  etag?: string;

  /**
   * Declarative exports for the Worker's most recent version, including Durable
   * Object classes (with their `storage` backend) and named Worker entrypoints.
   * Tombstoned lifecycle entries are omitted, so only live exports (`created` and
   * `expecting-transfer`) are returned.
   */
  exports?: {
    [key: string]:
      | ScriptListResponse.WorkersWorkerExport
      | ScriptListResponse.WorkersDurableObjectExport
      | ScriptListResponse.WorkersDurableObjectDeletedExport
      | ScriptListResponse.WorkersDurableObjectRenamedExport
      | ScriptListResponse.WorkersDurableObjectTransferredExport
      | ScriptListResponse.WorkersDurableObjectExpectingTransferExport;
  };

  /**
   * The names of handlers exported as part of the default export.
   */
  handlers?: Array<string>;

  /**
   * Whether a Worker contains assets.
   */
  has_assets?: boolean;

  /**
   * Whether a Worker contains modules.
   */
  has_modules?: boolean;

  /**
   * The client most recently used to deploy this Worker.
   */
  last_deployed_from?: string;

  /**
   * Whether Logpush is turned on for the Worker.
   */
  logpush?: boolean;

  /**
   * The tag of the Durable Object migration that was most recently applied for this
   * Worker.
   */
  migration_tag?: string;

  /**
   * When the script was last modified.
   */
  modified_on?: string;

  /**
   * Named exports, such as Durable Object class implementations and named
   * entrypoints.
   */
  named_handlers?: Array<ScriptListResponse.NamedHandler>;

  /**
   * Observability settings for the Worker.
   */
  observability?: ScriptListResponse.Observability;

  /**
   * Configuration for
   * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
   * Specify mode='smart' for Smart Placement, or one of region/hostname/host.
   */
  placement?:
    | ScriptListResponse.UnionMember0
    | ScriptListResponse.UnionMember1
    | ScriptListResponse.UnionMember2
    | ScriptListResponse.UnionMember3
    | ScriptListResponse.UnionMember4
    | ScriptListResponse.UnionMember5
    | ScriptListResponse.UnionMember6
    | ScriptListResponse.UnionMember7;

  /**
   * @deprecated
   */
  placement_mode?: 'smart' | 'targeted';

  /**
   * @deprecated
   */
  placement_status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';

  /**
   * Routes associated with the Worker.
   */
  routes?: Array<ScriptListResponse.Route> | null;

  /**
   * The immutable ID of the script.
   */
  tag?: string;

  /**
   * Tags associated with the Worker.
   */
  tags?: Array<string> | null;

  /**
   * List of Workers that will consume logs from the attached Worker.
   */
  tail_consumers?: Array<TailAPI.ConsumerScript> | null;

  /**
   * Usage model for the Worker invocations.
   */
  usage_model?: 'standard' | 'bundled' | 'unbound';
}

export namespace ScriptListResponse {
  /**
   * Global CacheW configuration for the Worker. When caching is on, the platform
   * provisions a `cloudflare.app` zone for the Worker. A `type: worker` entry in the
   * `exports` map can override this value for a single entrypoint.
   */
  export interface CacheOptions {
    /**
     * Whether caching is enabled for this Worker.
     */
    enabled: boolean;

    /**
     * Whether cached responses are shared across Worker version uploads. This is
     * independent of `enabled`. It can stay true while caching is off, so the
     * preference survives turning caching off and back on.
     */
    cross_version_cache?: boolean;
  }

  /**
   * A named Worker entrypoint export (`type: worker`). Worker entrypoints are always
   * live (`state: created`) and carry no storage or lifecycle fields. The optional
   * `cache` block overrides the Worker's global `cache_options.enabled` for this
   * entrypoint.
   */
  export interface WorkersWorkerExport {
    /**
     * Marks this entry as a Worker entrypoint export.
     */
    type: 'worker';

    /**
     * Cache override for this entrypoint. Overrides the Worker's global
     * `cache_options.enabled` for this entrypoint only.
     */
    cache?: WorkersWorkerExport.Cache;

    /**
     * Live export. May be omitted; defaults to `created`.
     */
    state?: 'created';
  }

  export namespace WorkersWorkerExport {
    /**
     * Cache override for this entrypoint. Overrides the Worker's global
     * `cache_options.enabled` for this entrypoint only.
     */
    export interface Cache {
      /**
       * Whether caching is enabled for this entrypoint.
       */
      enabled: boolean;
    }
  }

  /**
   * A live Durable Object export (`state: created`, the default). The platform
   * auto-provisions the namespace on first deploy, matches it on subsequent deploys,
   * and never mutates or deletes it as a side effect of a code-only change.
   * `storage` is required; `renamed_to`, `transferred_to` and `transfer_from` are
   * not allowed on a live entry.
   */
  export interface WorkersDurableObjectExport {
    /**
     * Durable Object storage backend. `sqlite` is the recommended (and only) backend
     * for new namespaces. `legacy-kv` is accepted only for a class whose namespace
     * already exists as KV-backed; the `exports` flow never provisions a new
     * `legacy-kv` namespace.
     */
    storage: 'sqlite' | 'legacy-kv';

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';

    /**
     * Name of the container (declared in the upload's `metadata.containers`) that
     * backs this Durable Object. When set, the namespace is container-enabled. Valid
     * only on live entries.
     */
    container?: string;

    /**
     * Live export. May be omitted; defaults to `created`.
     */
    state?: 'created';
  }

  /**
   * A `deleted` tombstone: retires the provisioned namespace for this class and all
   * of its data. The class must be absent from the uploaded code and no other Worker
   * in the account may bind to the namespace, otherwise the deploy is rejected. No
   * other fields are allowed. Deletion is irreversible.
   */
  export interface WorkersDurableObjectDeletedExport {
    /**
     * Tombstone that deletes the namespace.
     */
    state: 'deleted';

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';
  }

  /**
   * A `renamed` tombstone: rewrites the provisioned namespace's class name from this
   * map key to `renamed_to`. The source class may stay in code during the rollout
   * window (an info notice is emitted). `storage`, `transferred_to` and
   * `transfer_from` are not allowed.
   */
  export interface WorkersDurableObjectRenamedExport {
    /**
     * Tombstone that renames the namespace's class.
     */
    state: 'renamed';

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';
  }

  /**
   * A `transferred` tombstone (source side of a two-phase transfer): hands ownership
   * of the provisioned namespace to another script in the same account, named by
   * `transferred_to`. The target must have already deployed a matching
   * `expecting-transfer` entry. The source class may stay in code during the rollout
   * window (an info notice is emitted). `storage`, `renamed_to` and `transfer_from`
   * are not allowed.
   */
  export interface WorkersDurableObjectTransferredExport {
    /**
     * Tombstone that transfers the namespace to another script.
     */
    state: 'transferred';

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';
  }

  /**
   * The target side of a two-phase transfer (`state: expecting-transfer`). Declares
   * that this script expects to receive a namespace for this class from the
   * `transfer_from` script. This is a live entry, not a tombstone: bindings resolve
   * through the source's namespace until the source commits with a `transferred`
   * tombstone. `storage` and `transfer_from` are required; `renamed_to` and
   * `transferred_to` are not allowed.
   */
  export interface WorkersDurableObjectExpectingTransferExport {
    /**
     * Target side of a two-phase transfer.
     */
    state: 'expecting-transfer';

    /**
     * Durable Object storage backend. `sqlite` is the recommended (and only) backend
     * for new namespaces. `legacy-kv` is accepted only for a class whose namespace
     * already exists as KV-backed; the `exports` flow never provisions a new
     * `legacy-kv` namespace.
     */
    storage: 'sqlite' | 'legacy-kv';

    /**
     * The source script name to receive the namespace from. Must be in the same
     * account and dispatch-namespace context. Present on reads for
     * `expecting-transfer` entries.
     */
    transfer_from: string;

    /**
     * Marks this entry as a Durable Object export.
     */
    type: 'durable-object';

    /**
     * Name of the container (declared in the upload's `metadata.containers`) that
     * backs this Durable Object once the transfer settles. Valid only on live entries.
     */
    container?: string;
  }

  export interface NamedHandler {
    /**
     * The names of handlers exported as part of the named export.
     */
    handlers?: Array<string>;

    /**
     * The name of the export.
     */
    name?: string;
  }

  /**
   * Observability settings for the Worker.
   */
  export interface Observability {
    /**
     * Whether observability is enabled for the Worker.
     */
    enabled: boolean;

    /**
     * Agents observability settings for the Worker.
     */
    agents?: Observability.Agents | null;

    /**
     * The sampling rate for incoming requests. From 0 to 1 (1 = 100%, 0.1 = 10%).
     * Default is 1.
     */
    head_sampling_rate?: number | null;

    /**
     * Real-time Issues settings for the Worker.
     */
    issues?: Observability.Issues | null;

    /**
     * Log settings for the Worker.
     */
    logs?: Observability.Logs | null;

    /**
     * Whether query strings are removed from request URLs in logs and traces.
     */
    redact_query_string?: boolean;

    /**
     * Trace settings for the Worker.
     */
    traces?: Observability.Traces | null;
  }

  export namespace Observability {
    /**
     * Agents observability settings for the Worker.
     */
    export interface Agents {
      /**
       * Whether Agents observability is enabled for the Worker.
       */
      enabled?: boolean;

      /**
       * The sampling rate for Agents observability. From 0 to 1 (1 = 100%, 0.1 = 10%).
       * Defaults to the root head_sampling_rate.
       */
      head_sampling_rate?: number | null;

      /**
       * Whether Agents observability data is persisted for the Worker.
       */
      persist?: boolean;
    }

    /**
     * Real-time Issues settings for the Worker.
     */
    export interface Issues {
      /**
       * Whether real-time Issues are enabled for the Worker.
       */
      enabled?: boolean;
    }

    /**
     * Log settings for the Worker.
     */
    export interface Logs {
      /**
       * Whether logs are enabled for the Worker.
       */
      enabled: boolean;

      /**
       * Whether
       * [invocation logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#invocation-logs)
       * are enabled for the Worker.
       */
      invocation_logs: boolean;

      /**
       * A list of destinations where logs will be exported to.
       */
      destinations?: Array<string>;

      /**
       * The sampling rate for logs. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
       */
      head_sampling_rate?: number | null;

      /**
       * Whether log persistence is enabled for the Worker.
       */
      persist?: boolean;
    }

    /**
     * Trace settings for the Worker.
     */
    export interface Traces {
      /**
       * A list of destinations where traces will be exported to.
       */
      destinations?: Array<string>;

      /**
       * Whether traces are enabled for the Worker.
       */
      enabled?: boolean;

      /**
       * The sampling rate for traces. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
       */
      head_sampling_rate?: number | null;

      /**
       * Whether trace persistence is enabled for the Worker.
       */
      persist?: boolean;

      /**
       * Controls how inbound trace context (traceparent/tracestate) headers on incoming
       * requests are handled. "authenticated" honors inbound trace context only when
       * accompanied by a valid trace auth token. "accept" unconditionally accepts
       * inbound trace context. Requires the trace propagation feature to be enabled.
       * Returns null when the trace propagation feature is not enabled for the account.
       */
      propagation_policy?: 'authenticated' | 'accept' | null;
    }
  }

  export interface UnionMember0 {
    /**
     * Enables
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    mode: 'smart';

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember1 {
    /**
     * Cloud region for targeted placement in format 'provider:region'.
     */
    region: string;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember2 {
    /**
     * HTTP hostname for targeted placement.
     */
    hostname: string;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember3 {
    /**
     * TCP host and port for targeted placement.
     */
    host: string;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember4 {
    /**
     * Targeted placement mode.
     */
    mode: 'targeted';

    /**
     * Cloud region for targeted placement in format 'provider:region'.
     */
    region: string;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember5 {
    /**
     * HTTP hostname for targeted placement.
     */
    hostname: string;

    /**
     * Targeted placement mode.
     */
    mode: 'targeted';

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember6 {
    /**
     * TCP host and port for targeted placement.
     */
    host: string;

    /**
     * Targeted placement mode.
     */
    mode: 'targeted';

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export interface UnionMember7 {
    /**
     * Targeted placement mode.
     */
    mode: 'targeted';

    /**
     * Array of placement targets (currently limited to single target).
     */
    target: Array<UnionMember7.Region | UnionMember7.Hostname | UnionMember7.Host>;

    /**
     * The last time the script was analyzed for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    last_analyzed_at?: string;

    /**
     * Status of
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     */
    status?: 'SUCCESS' | 'UNSUPPORTED_APPLICATION' | 'INSUFFICIENT_INVOCATIONS';
  }

  export namespace UnionMember7 {
    export interface Region {
      /**
       * Cloud region in format 'provider:region'.
       */
      region: string;
    }

    export interface Hostname {
      /**
       * HTTP hostname for targeted placement.
       */
      hostname: string;
    }

    export interface Host {
      /**
       * TCP host:port for targeted placement.
       */
      host: string;
    }
  }

  export interface Route {
    /**
     * Identifier.
     */
    id: string;

    /**
     * Pattern to match incoming requests against.
     * [Learn more](https://developers.cloudflare.com/workers/configuration/routing/routes/#matching-behavior).
     */
    pattern: string;

    /**
     * Name of the script to run if the route matches.
     */
    script?: string;
  }
}

export type ScriptDeleteResponse = unknown;

/**
 * The script of a Worker in service worker syntax.
 */
export type ScriptGetResponse = string;

export type ScriptSearchResponse = Array<ScriptSearchResponse.ScriptSearchResponseItem>;

export namespace ScriptSearchResponse {
  export interface ScriptSearchResponseItem {
    /**
     * Identifier.
     */
    id: string;

    /**
     * When the script was created.
     */
    created_on: string;

    /**
     * When the script was last modified.
     */
    modified_on: string;

    /**
     * Name of the script.
     */
    script_name: string;

    /**
     * Whether the environment is the default environment.
     */
    environment_is_default?: boolean;

    /**
     * Name of the environment.
     */
    environment_name?: string;

    /**
     * Name of the service.
     */
    service_name?: string;
  }
}

export interface ScriptUpdateParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;

  /**
   * Body param: JSON-encoded metadata about the uploaded parts and Worker
   * configuration.
   */
  metadata: ScriptUpdateParams.Metadata;

  /**
   * Query param: When set to "strict", the upload will fail with error 10057 if any
   * `inherit` type bindings cannot be resolved against the latest uploaded version
   * of the Worker, which may not be the deployed version. Without this, unresolvable
   * inherit bindings are silently dropped.
   */
  bindings_inherit?: 'strict';

  /**
   * Body param: An array of modules (often JavaScript files) comprising a Worker
   * script. At least one module must be present and referenced in the metadata as
   * `main_module` or `body_part` by filename.<br/>Possible Content-Type(s) are:
   * `application/javascript+module`, `text/javascript+module`,
   * `application/javascript`, `text/javascript`, `text/x-python`,
   * `text/x-python-requirement`, `application/wasm`, `text/plain`,
   * `application/octet-stream`, `application/source-map`.
   */
  files?: Array<Uploadable>;
}

export namespace ScriptUpdateParams {
  /**
   * JSON-encoded metadata about the uploaded parts and Worker configuration.
   */
  export interface Metadata {
    /**
     * Annotations for the version created by this upload.
     */
    annotations?: Metadata.Annotations;

    /**
     * Configuration for assets within a Worker.
     */
    assets?: Metadata.Assets;

    /**
     * List of bindings attached to a Worker. You can find more about bindings on our
     * docs:
     * https://developers.cloudflare.com/workers/configuration/multipart-upload-metadata/#bindings.
     */
    bindings?: Array<
      | Metadata.WorkersBindingKindAI
      | Metadata.WorkersBindingKindAISearch
      | Metadata.WorkersBindingKindAISearchNamespace
      | Metadata.WorkersBindingKindMessaging
      | Metadata.WorkersBindingKindAnalyticsEngine
      | Metadata.WorkersBindingKindArtifacts
      | Metadata.WorkersBindingKindAssets
      | Metadata.WorkersBindingKindBrowser
      | Metadata.WorkersBindingKindD1
      | Metadata.WorkersBindingKindDataBlob
      | Metadata.WorkersBindingKindDispatchNamespace
      | Metadata.WorkersBindingKindDurableObjectNamespace
      | Metadata.WorkersBindingKindHyperdrive
      | Metadata.WorkersBindingKindInherit
      | Metadata.WorkersBindingKindImages
      | Metadata.WorkersBindingKindJson
      | Metadata.WorkersBindingKindKVNamespace
      | Metadata.WorkersBindingKindMedia
      | Metadata.WorkersBindingKindMTLSCertificate
      | Metadata.WorkersBindingKindPlainText
      | Metadata.WorkersBindingKindPipelines
      | Metadata.WorkersBindingKindK2
      | Metadata.WorkersBindingKindQueue
      | Metadata.WorkersBindingKindRatelimit
      | Metadata.WorkersBindingKindR2Bucket
      | Metadata.WorkersBindingKindSecretText
      | Metadata.WorkersBindingKindSendEmail
      | Metadata.WorkersBindingKindService
      | Metadata.WorkersBindingKindTextBlob
      | Metadata.WorkersBindingKindVectorize
      | Metadata.WorkersBindingKindVersionMetadata
      | Metadata.WorkersBindingKindSecretsStoreSecret
      | Metadata.WorkersBindingKindFlagship
      | Metadata.WorkersBindingKindSecretKey
      | Metadata.WorkersBindingKindWorkflow
      | Metadata.WorkersBindingKindWasmModule
      | Metadata.WorkersBindingKindVPCService
      | Metadata.WorkersBindingKindVPCNetwork
      | Metadata.WorkersBindingKindWorkerLoader
    >;

    /**
     * Name of the uploaded file that contains the script (e.g. the file adding a
     * listener to the `fetch` event). Indicates a `service worker syntax` Worker.
     */
    body_part?: string;

    /**
     * Global CacheW configuration for the Worker. When caching is on, the platform
     * provisions a `cloudflare.app` zone for the Worker. A `type: worker` entry in the
     * `exports` map can override this value for a single entrypoint.
     */
    cache_options?: Metadata.CacheOptions;

    /**
     * Choose whether to apply Durable Object code updates immediately or defer them.
     * When omitted, the default strategy applies.
     */
    code_update_strategy?: Metadata.Mode | Metadata.UnionMember1 | unknown;

    /**
     * Date indicating targeted support in the Workers runtime. Backwards incompatible
     * fixes to the runtime following this date will not affect this Worker.
     */
    compatibility_date?: string;

    /**
     * Flags that enable or disable certain features in the Workers runtime. Used to
     * enable upcoming features or opt in or out of specific changes not included in a
     * `compatibility_date`.
     */
    compatibility_flags?: Array<string>;

    /**
     * Declarative exports for the Worker. Worker entrypoint entries (`type: worker`)
     * carry cache configuration for that entrypoint.
     */
    exports?: {
      [key: string]:
        | Metadata.WorkersWorkerExport
        | Metadata.WorkersDurableObjectExport
        | Metadata.WorkersDurableObjectDeletedExport
        | Metadata.WorkersDurableObjectRenamedExport
        | Metadata.WorkersDurableObjectTransferredExport
        | Metadata.WorkersDurableObjectExpectingTransferExport;
    };

    /**
     * Retain assets which exist for a previously uploaded Worker version; used in lieu
     * of providing a completion token. An explicit `assets` upload takes precedence
     * over `keep_assets`.
     */
    keep_assets?: boolean;

    /**
     * List of binding types to keep from previous_upload.
     */
    keep_bindings?: Array<string>;

    /**
     * Limits to apply for this Worker.
     */
    limits?: Metadata.Limits;

    /**
     * Whether Logpush is turned on for the Worker.
     */
    logpush?: boolean;

    /**
     * Name of the uploaded file that contains the main module (e.g. the file exporting
     * a `fetch` handler). Indicates a `module syntax` Worker.
     */
    main_module?: string;

    /**
     * Migrations to apply for Durable Objects associated with this Worker.
     */
    migrations?: WorkersAPI.SingleStepMigrationParam | Metadata.WorkersMultipleStepMigrations;

    /**
     * Observability settings for the Worker.
     */
    observability?: Metadata.Observability;

    /**
     * The list of npm packages that were installed and used when this Worker version
     * was built.
     */
    package_dependencies?: Array<Metadata.PackageDependency>;

    /**
     * Configuration for
     * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
     * Specify mode='smart' for Smart Placement, or one of region/hostname/host.
     */
    placement?:
      | Metadata.UnionMember0
      | Metadata.UnionMember1
      | Metadata.UnionMember2
      | Metadata.UnionMember3
      | Metadata.UnionMember4
      | Metadata.UnionMember5
      | Metadata.UnionMember6
      | Metadata.UnionMember7;

    /**
     * List of strings to use as tags for this Worker.
     */
    tags?: Array<string>;

    /**
     * List of Workers that will consume logs from the attached Worker.
     */
    tail_consumers?: Array<TailAPI.ConsumerScriptParam> | null;

    /**
     * Usage model for the Worker invocations.
     */
    usage_model?: 'standard' | 'bundled' | 'unbound';
  }

  export namespace Metadata {
    /**
     * Annotations for the version created by this upload.
     */
    export interface Annotations {
      /**
       * Human-readable message about the version. Truncated to 1000 bytes if longer.
       */
      'workers/message'?: string;

      /**
       * User-provided identifier for the version. Maximum 100 bytes.
       */
      'workers/tag'?: string;
    }

    /**
     * Configuration for assets within a Worker.
     */
    export interface Assets {
      /**
       * Configuration for assets within a Worker.
       */
      config?: Assets.Config;

      /**
       * Token provided upon successful upload of all files from a registered manifest.
       */
      jwt?: string;
    }

    export namespace Assets {
      /**
       * Configuration for assets within a Worker.
       */
      export interface Config {
        /**
         * The contents of a \_headers file (used to attach custom headers on asset
         * responses).
         */
        _headers?: string;

        /**
         * The contents of a \_redirects file (used to apply redirects or proxy paths ahead
         * of asset serving).
         */
        _redirects?: string;

        /**
         * The public URL path prefix under which assets are served. A null request value
         * resets it to `/`; responses represent the root as `/`. All versions in a gradual
         * deployment must use the same canonical value. To change it, first deploy the
         * version containing the change at 100%.
         */
        base_path?: string | null;

        /**
         * Determines the redirects and rewrites of requests for HTML content.
         */
        html_handling?: 'auto-trailing-slash' | 'force-trailing-slash' | 'drop-trailing-slash' | 'none';

        /**
         * Determines the response when a request does not match a static asset, and there
         * is no Worker script.
         */
        not_found_handling?: 'none' | '404-page' | 'single-page-application';

        /**
         * Contains a list path rules to control routing to either the Worker or assets.
         * Glob (\*) and negative (!) rules are supported. Rules must start with either '/'
         * or '!/'. At least one non-negative rule must be provided, and negative rules
         * have higher precedence than non-negative rules.
         */
        run_worker_first?: Array<string> | boolean;

        /**
         * @deprecated When true and the incoming request matches an asset, that will be
         * served instead of invoking the Worker script. When false, requests will always
         * invoke the Worker script.
         */
        serve_directly?: boolean;
      }
    }

    export interface WorkersBindingKindAI {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'ai';
    }

    export interface WorkersBindingKindAISearch {
      /**
       * The user-chosen instance name. Must exist at deploy time. The worker can search,
       * chat, update, and manage items/jobs on this instance.
       */
      instance_name: string;

      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'ai_search';

      /**
       * The namespace the instance belongs to. Defaults to "default" if omitted.
       * Customers who don't use namespaces can simply omit this field.
       */
      namespace?: string;
    }

    export interface WorkersBindingKindAISearchNamespace {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The user-chosen namespace name. Must exist before deploy -- Wrangler handles
       * auto-creation on deploy failure (R2 bucket pattern). The "default" namespace is
       * auto-created by config-api for new accounts. Grants full access (CRUD + search +
       * chat) to all instances within the namespace.
       */
      namespace: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'ai_search_namespace';
    }

    export interface WorkersBindingKindMessaging {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The Messaging namespace to bind to.
       */
      namespace: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'messaging';
    }

    export interface WorkersBindingKindAnalyticsEngine {
      /**
       * The name of the dataset to bind to.
       */
      dataset: string;

      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'analytics_engine';
    }

    export interface WorkersBindingKindArtifacts {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The Artifacts namespace exposed to the Worker in the Worker's account. Must be
       * 2-63 characters, start with an ASCII alphanumeric character, contain only ASCII
       * alphanumeric characters, dots, underscores, and hyphens, and must not end with a
       * hyphen. The namespace does not need to be created before binding it.
       */
      namespace: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'artifacts';
    }

    export interface WorkersBindingKindAssets {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'assets';
    }

    export interface WorkersBindingKindBrowser {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'browser';
    }

    export interface WorkersBindingKindD1 {
      /**
       * Identifier of the D1 database to bind to.
       */
      database_id: string;

      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'd1';

      /**
       * @deprecated This property has been renamed to `database_id`.
       */
      id?: string;
    }

    export interface WorkersBindingKindDataBlob {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The name of the file containing the data content. Only accepted for
       * `service worker syntax` Workers.
       */
      part: string;

      /**
       * @deprecated The kind of resource that the binding provides.
       */
      type: 'data_blob';
    }

    export interface WorkersBindingKindDispatchNamespace {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The name of the dispatch namespace.
       */
      namespace: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'dispatch_namespace';

      /**
       * Outbound worker.
       */
      outbound?: WorkersBindingKindDispatchNamespace.Outbound;
    }

    export namespace WorkersBindingKindDispatchNamespace {
      /**
       * Outbound worker.
       */
      export interface Outbound {
        /**
         * Pass information from the Dispatch Worker to the Outbound Worker through the
         * parameters.
         */
        params?: Array<Outbound.Param>;

        /**
         * Outbound worker.
         */
        worker?: Outbound.Worker;
      }

      export namespace Outbound {
        export interface Param {
          /**
           * Name of the parameter.
           */
          name: string;
        }

        /**
         * Outbound worker.
         */
        export interface Worker {
          /**
           * Entrypoint to invoke on the outbound worker.
           */
          entrypoint?: string;

          /**
           * Environment of the outbound worker.
           */
          environment?: string;

          /**
           * Name of the outbound worker.
           */
          service?: string;
        }
      }
    }

    export interface WorkersBindingKindDurableObjectNamespace {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'durable_object_namespace';

      /**
       * The exported class name of the Durable Object.
       */
      class_name?: string;

      /**
       * The dispatch namespace the Durable Object script belongs to.
       */
      dispatch_namespace?: string;

      /**
       * The environment of the script_name to bind to.
       */
      environment?: string;

      /**
       * Namespace identifier tag.
       */
      namespace_id?: string;

      /**
       * The script where the Durable Object is defined, if it is external to this
       * Worker.
       */
      script_name?: string;
    }

    export interface WorkersBindingKindHyperdrive {
      /**
       * Identifier of the Hyperdrive connection to bind to.
       */
      id: string;

      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'hyperdrive';
    }

    export interface WorkersBindingKindInherit {
      /**
       * The name of the inherited binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'inherit';

      /**
       * The old name of the inherited binding. If set, the binding will be renamed from
       * `old_name` to `name` in the new version. If not set, the binding will keep the
       * same name between versions.
       */
      old_name?: string;

      /**
       * Identifier for the version to inherit the binding from. This can be a version
       * ID, or the literal "latest" to inherit from the most recently uploaded version,
       * which may not be the deployed version. Defaults to "latest". Only the Workers
       * API version endpoints under
       * `/accounts/{account_id}/workers/workers/{worker_id}/versions` accept a version
       * ID. Other endpoints, including script upload and script version upload, accept
       * only "latest" and reject a version ID with error 10057.
       */
      version_id?: string;
    }

    export interface WorkersBindingKindImages {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'images';
    }

    export interface WorkersBindingKindJson {
      /**
       * JSON data to use.
       */
      json: unknown;

      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'json';
    }

    export interface WorkersBindingKindKVNamespace {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * Namespace identifier tag.
       */
      namespace_id: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'kv_namespace';
    }

    export interface WorkersBindingKindMedia {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'media';
    }

    export interface WorkersBindingKindMTLSCertificate {
      /**
       * Identifier of the certificate to bind to.
       */
      certificate_id: string;

      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'mtls_certificate';
    }

    export interface WorkersBindingKindPlainText {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The text value to use.
       */
      text: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'plain_text';
    }

    export interface WorkersBindingKindPipelines {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * Name of the Pipeline to bind to.
       */
      pipeline: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'pipelines';
    }

    /**
     * A K2 stream binding. Available only to accounts enabled for K2.
     */
    export interface WorkersBindingKindK2 {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * ID of a K2 stream owned by the account deploying the Worker.
       */
      stream: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'k2';
    }

    export interface WorkersBindingKindQueue {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * Name of the Queue to bind to.
       */
      queue_name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'queue';
    }

    export interface WorkersBindingKindRatelimit {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * Identifier of the rate limit namespace to bind to.
       */
      namespace_id: string;

      /**
       * The rate limit configuration.
       */
      simple: WorkersBindingKindRatelimit.Simple;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'ratelimit';
    }

    export namespace WorkersBindingKindRatelimit {
      /**
       * The rate limit configuration.
       */
      export interface Simple {
        /**
         * The limit (requests per period).
         */
        limit: number;

        /**
         * The period in seconds.
         */
        period: number;

        /**
         * Duration in seconds to apply the mitigation action after the rate limit is
         * exceeded. Valid values are 0 (disabled), 10, or multiples of 60 up to 86400.
         * Must be greater than or equal to the period when non-zero.
         */
        mitigation_timeout?: number;
      }
    }

    export interface WorkersBindingKindR2Bucket {
      /**
       * R2 bucket to bind to.
       */
      bucket_name: string;

      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'r2_bucket';

      /**
       * The
       * [jurisdiction](https://developers.cloudflare.com/r2/reference/data-location/#jurisdictional-restrictions)
       * of the R2 bucket.
       */
      jurisdiction?: 'eu' | 'fedramp' | 'fedramp-high' | 'us';
    }

    export interface WorkersBindingKindSecretText {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The secret value to use.
       */
      text: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'secret_text';
    }

    export interface WorkersBindingKindSendEmail {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'send_email';

      /**
       * List of allowed destination addresses.
       */
      allowed_destination_addresses?: Array<string>;

      /**
       * List of allowed sender addresses.
       */
      allowed_sender_addresses?: Array<string>;

      /**
       * Destination address for the email.
       */
      destination_address?: string;
    }

    export interface WorkersBindingKindService {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * Name of Worker to bind to.
       */
      service: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'service';

      /**
       * Entrypoint to invoke on the target Worker.
       */
      entrypoint?: string;

      /**
       * Optional environment if the Worker utilizes one.
       */
      environment?: string;
    }

    export interface WorkersBindingKindTextBlob {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The name of the file containing the text content. Only accepted for
       * `service worker syntax` Workers.
       */
      part: string;

      /**
       * @deprecated The kind of resource that the binding provides.
       */
      type: 'text_blob';
    }

    export interface WorkersBindingKindVectorize {
      /**
       * Name of the Vectorize index to bind to.
       */
      index_name: string;

      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'vectorize';
    }

    export interface WorkersBindingKindVersionMetadata {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'version_metadata';
    }

    export interface WorkersBindingKindSecretsStoreSecret {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * Name of the secret in the store.
       */
      secret_name: string;

      /**
       * ID of the store containing the secret.
       */
      store_id: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'secrets_store_secret';
    }

    export interface WorkersBindingKindFlagship {
      /**
       * ID of the Flagship app to bind to for feature flag evaluation.
       */
      app_id: string;

      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'flagship';
    }

    export interface WorkersBindingKindSecretKey {
      /**
       * Algorithm-specific key parameters.
       * [Learn more](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/importKey#algorithm).
       */
      algorithm: unknown;

      /**
       * Data format of the key.
       * [Learn more](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/importKey#format).
       */
      format: 'raw' | 'pkcs8' | 'spki' | 'jwk';

      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'secret_key';

      /**
       * Allowed operations with the key.
       * [Learn more](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/importKey#keyUsages).
       */
      usages: Array<
        'encrypt' | 'decrypt' | 'sign' | 'verify' | 'deriveKey' | 'deriveBits' | 'wrapKey' | 'unwrapKey'
      >;

      /**
       * Base64-encoded key data. Required if `format` is "raw", "pkcs8", or "spki".
       */
      key_base64?: string;

      /**
       * Key data in
       * [JSON Web Key](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/importKey#json_web_key)
       * format. Required if `format` is "jwk".
       */
      key_jwk?: unknown;
    }

    export interface WorkersBindingKindWorkflow {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'workflow';

      /**
       * Name of the Workflow to bind to.
       */
      workflow_name: string;

      /**
       * Class name of the Workflow. Should only be provided if the Workflow belongs to
       * this script.
       */
      class_name?: string;

      /**
       * Script name that contains the Workflow. If not provided, defaults to this script
       * name.
       */
      script_name?: string;
    }

    export interface WorkersBindingKindWasmModule {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The name of the file containing the WebAssembly module content. Only accepted
       * for `service worker syntax` Workers.
       */
      part: string;

      /**
       * @deprecated The kind of resource that the binding provides.
       */
      type: 'wasm_module';
    }

    export interface WorkersBindingKindVPCService {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * Identifier of the VPC service to bind to.
       */
      service_id: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'vpc_service';
    }

    export interface WorkersBindingKindVPCNetwork {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'vpc_network';

      /**
       * Enables Gateway identity for the binding. Requires network_id to be
       * "cf1:network" and cannot be combined with tunnel_id or an explicit
       * "cf1:vnet:<UUID>" network_id.
       */
      identity?: 'runtime-email-alpha';

      /**
       * Identifier of the network to bind to. Use "cf1:network" to select the account's
       * default virtual network at runtime, or "cf1:vnet:<UUID>" to select an explicit
       * virtual network in the Worker's account. Mutually exclusive with tunnel_id.
       */
      network_id?: string;

      /**
       * UUID of the Cloudflare Tunnel to bind to. Mutually exclusive with network_id.
       */
      tunnel_id?: string;
    }

    export interface WorkersBindingKindWorkerLoader {
      /**
       * A JavaScript variable name for the binding.
       */
      name: string;

      /**
       * The kind of resource that the binding provides.
       */
      type: 'worker_loader';
    }

    /**
     * Global CacheW configuration for the Worker. When caching is on, the platform
     * provisions a `cloudflare.app` zone for the Worker. A `type: worker` entry in the
     * `exports` map can override this value for a single entrypoint.
     */
    export interface CacheOptions {
      /**
       * Whether caching is enabled for this Worker.
       */
      enabled: boolean;

      /**
       * Whether cached responses are shared across Worker version uploads. This is
       * independent of `enabled`. It can stay true while caching is off, so the
       * preference survives turning caching off and back on.
       */
      cross_version_cache?: boolean;
    }

    export interface Mode {
      /**
       * Apply Durable Object code updates immediately.
       */
      mode: 'immediate';
    }

    export interface UnionMember1 {
      /**
       * Allow active Durable Objects to hibernate before updating their code.
       */
      mode: 'deferred';

      /**
       * Set the maximum number of seconds to wait before forcing the update. When
       * omitted, the default maximum delay applies.
       */
      max_delay?: number | null;
    }

    /**
     * A named Worker entrypoint export (`type: worker`). Worker entrypoints are always
     * live (`state: created`) and carry no storage or lifecycle fields. The optional
     * `cache` block overrides the Worker's global `cache_options.enabled` for this
     * entrypoint.
     */
    export interface WorkersWorkerExport {
      /**
       * Marks this entry as a Worker entrypoint export.
       */
      type: 'worker';

      /**
       * Cache override for this entrypoint. Overrides the Worker's global
       * `cache_options.enabled` for this entrypoint only.
       */
      cache?: WorkersWorkerExport.Cache;

      /**
       * Live export. May be omitted; defaults to `created`.
       */
      state?: 'created';
    }

    export namespace WorkersWorkerExport {
      /**
       * Cache override for this entrypoint. Overrides the Worker's global
       * `cache_options.enabled` for this entrypoint only.
       */
      export interface Cache {
        /**
         * Whether caching is enabled for this entrypoint.
         */
        enabled: boolean;
      }
    }

    /**
     * A live Durable Object export (`state: created`, the default). The platform
     * auto-provisions the namespace on first deploy, matches it on subsequent deploys,
     * and never mutates or deletes it as a side effect of a code-only change.
     * `storage` is required; `renamed_to`, `transferred_to` and `transfer_from` are
     * not allowed on a live entry.
     */
    export interface WorkersDurableObjectExport {
      /**
       * Durable Object storage backend. `sqlite` is the recommended (and only) backend
       * for new namespaces. `legacy-kv` is accepted only for a class whose namespace
       * already exists as KV-backed; the `exports` flow never provisions a new
       * `legacy-kv` namespace.
       */
      storage: 'sqlite' | 'legacy-kv';

      /**
       * Marks this entry as a Durable Object export.
       */
      type: 'durable-object';

      /**
       * Name of the container (declared in the upload's `metadata.containers`) that
       * backs this Durable Object. When set, the namespace is container-enabled. Valid
       * only on live entries.
       */
      container?: string;

      /**
       * Live export. May be omitted; defaults to `created`.
       */
      state?: 'created';
    }

    /**
     * A `deleted` tombstone: retires the provisioned namespace for this class and all
     * of its data. The class must be absent from the uploaded code and no other Worker
     * in the account may bind to the namespace, otherwise the deploy is rejected. No
     * other fields are allowed. Deletion is irreversible.
     */
    export interface WorkersDurableObjectDeletedExport {
      /**
       * Tombstone that deletes the namespace.
       */
      state: 'deleted';

      /**
       * Marks this entry as a Durable Object export.
       */
      type: 'durable-object';
    }

    /**
     * A `renamed` tombstone: rewrites the provisioned namespace's class name from this
     * map key to `renamed_to`. The source class may stay in code during the rollout
     * window (an info notice is emitted). `storage`, `transferred_to` and
     * `transfer_from` are not allowed.
     */
    export interface WorkersDurableObjectRenamedExport {
      /**
       * The destination class name. Must differ from the source class (the map key) and
       * must be declared as a live (`created`) entry in the same `exports` map.
       * Write-only: never present in GET responses.
       */
      renamed_to: string;

      /**
       * Tombstone that renames the namespace's class.
       */
      state: 'renamed';

      /**
       * Marks this entry as a Durable Object export.
       */
      type: 'durable-object';
    }

    /**
     * A `transferred` tombstone (source side of a two-phase transfer): hands ownership
     * of the provisioned namespace to another script in the same account, named by
     * `transferred_to`. The target must have already deployed a matching
     * `expecting-transfer` entry. The source class may stay in code during the rollout
     * window (an info notice is emitted). `storage`, `renamed_to` and `transfer_from`
     * are not allowed.
     */
    export interface WorkersDurableObjectTransferredExport {
      /**
       * Tombstone that transfers the namespace to another script.
       */
      state: 'transferred';

      /**
       * The destination script name. Must be in the same account and the same
       * dispatch-namespace context (or both non-dispatch). Cross-dispatch-namespace
       * transfers are rejected. Write-only: never present in GET responses.
       */
      transferred_to: string;

      /**
       * Marks this entry as a Durable Object export.
       */
      type: 'durable-object';
    }

    /**
     * The target side of a two-phase transfer (`state: expecting-transfer`). Declares
     * that this script expects to receive a namespace for this class from the
     * `transfer_from` script. This is a live entry, not a tombstone: bindings resolve
     * through the source's namespace until the source commits with a `transferred`
     * tombstone. `storage` and `transfer_from` are required; `renamed_to` and
     * `transferred_to` are not allowed.
     */
    export interface WorkersDurableObjectExpectingTransferExport {
      /**
       * Target side of a two-phase transfer.
       */
      state: 'expecting-transfer';

      /**
       * Durable Object storage backend. `sqlite` is the recommended (and only) backend
       * for new namespaces. `legacy-kv` is accepted only for a class whose namespace
       * already exists as KV-backed; the `exports` flow never provisions a new
       * `legacy-kv` namespace.
       */
      storage: 'sqlite' | 'legacy-kv';

      /**
       * The source script name to receive the namespace from. Must be in the same
       * account and dispatch-namespace context. Present on reads for
       * `expecting-transfer` entries.
       */
      transfer_from: string;

      /**
       * Marks this entry as a Durable Object export.
       */
      type: 'durable-object';

      /**
       * Name of the container (declared in the upload's `metadata.containers`) that
       * backs this Durable Object once the transfer settles. Valid only on live entries.
       */
      container?: string;
    }

    /**
     * Limits to apply for this Worker.
     */
    export interface Limits {
      /**
       * The amount of CPU time this Worker can use in milliseconds.
       */
      cpu_ms?: number;

      /**
       * The number of subrequests this Worker can make per request.
       */
      subrequests?: number;
    }

    export interface WorkersMultipleStepMigrations {
      /**
       * Tag to set as the latest migration tag.
       */
      new_tag?: string;

      /**
       * Tag used to verify against the latest migration tag for this Worker. If they
       * don't match, the upload is rejected.
       */
      old_tag?: string;

      /**
       * Migrations to apply in order.
       */
      steps?: Array<WorkersAPI.MigrationStepParam>;
    }

    /**
     * Observability settings for the Worker.
     */
    export interface Observability {
      /**
       * Whether observability is enabled for the Worker.
       */
      enabled: boolean;

      /**
       * Agents observability settings for the Worker.
       */
      agents?: Observability.Agents | null;

      /**
       * The sampling rate for incoming requests. From 0 to 1 (1 = 100%, 0.1 = 10%).
       * Default is 1.
       */
      head_sampling_rate?: number | null;

      /**
       * Real-time Issues settings for the Worker.
       */
      issues?: Observability.Issues | null;

      /**
       * Log settings for the Worker.
       */
      logs?: Observability.Logs | null;

      /**
       * Whether query strings are removed from request URLs in logs and traces.
       */
      redact_query_string?: boolean;

      /**
       * Trace settings for the Worker.
       */
      traces?: Observability.Traces | null;
    }

    export namespace Observability {
      /**
       * Agents observability settings for the Worker.
       */
      export interface Agents {
        /**
         * Whether Agents observability is enabled for the Worker.
         */
        enabled?: boolean;

        /**
         * The sampling rate for Agents observability. From 0 to 1 (1 = 100%, 0.1 = 10%).
         * Defaults to the root head_sampling_rate.
         */
        head_sampling_rate?: number | null;

        /**
         * Whether Agents observability data is persisted for the Worker.
         */
        persist?: boolean;
      }

      /**
       * Real-time Issues settings for the Worker.
       */
      export interface Issues {
        /**
         * Whether real-time Issues are enabled for the Worker.
         */
        enabled?: boolean;
      }

      /**
       * Log settings for the Worker.
       */
      export interface Logs {
        /**
         * Whether logs are enabled for the Worker.
         */
        enabled: boolean;

        /**
         * Whether
         * [invocation logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#invocation-logs)
         * are enabled for the Worker.
         */
        invocation_logs: boolean;

        /**
         * A list of destinations where logs will be exported to.
         */
        destinations?: Array<string>;

        /**
         * The sampling rate for logs. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
         */
        head_sampling_rate?: number | null;

        /**
         * Whether log persistence is enabled for the Worker.
         */
        persist?: boolean;
      }

      /**
       * Trace settings for the Worker.
       */
      export interface Traces {
        /**
         * A list of destinations where traces will be exported to.
         */
        destinations?: Array<string>;

        /**
         * Whether traces are enabled for the Worker.
         */
        enabled?: boolean;

        /**
         * The sampling rate for traces. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
         */
        head_sampling_rate?: number | null;

        /**
         * Whether trace persistence is enabled for the Worker.
         */
        persist?: boolean;

        /**
         * Controls how inbound trace context (traceparent/tracestate) headers on incoming
         * requests are handled. "authenticated" honors inbound trace context only when
         * accompanied by a valid trace auth token. "accept" unconditionally accepts
         * inbound trace context. Requires the trace propagation feature to be enabled.
         * Returns null when the trace propagation feature is not enabled for the account.
         */
        propagation_policy?: 'authenticated' | 'accept' | null;
      }
    }

    export interface PackageDependency {
      /**
       * The exact version that was resolved and installed by the package manager.
       */
      installedVersion: string;

      /**
       * The npm package name.
       */
      name: string;

      /**
       * The version constraint as written in package.json.
       */
      packageJsonVersion: string;
    }

    export interface UnionMember0 {
      /**
       * Enables
       * [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement).
       */
      mode: 'smart';
    }

    export interface UnionMember1 {
      /**
       * Cloud region for targeted placement in format 'provider:region'.
       */
      region: string;
    }

    export interface UnionMember2 {
      /**
       * HTTP hostname for targeted placement.
       */
      hostname: string;
    }

    export interface UnionMember3 {
      /**
       * TCP host and port for targeted placement.
       */
      host: string;
    }

    export interface UnionMember4 {
      /**
       * Targeted placement mode.
       */
      mode: 'targeted';

      /**
       * Cloud region for targeted placement in format 'provider:region'.
       */
      region: string;
    }

    export interface UnionMember5 {
      /**
       * HTTP hostname for targeted placement.
       */
      hostname: string;

      /**
       * Targeted placement mode.
       */
      mode: 'targeted';
    }

    export interface UnionMember6 {
      /**
       * TCP host and port for targeted placement.
       */
      host: string;

      /**
       * Targeted placement mode.
       */
      mode: 'targeted';
    }

    export interface UnionMember7 {
      /**
       * Targeted placement mode.
       */
      mode: 'targeted';

      /**
       * Array of placement targets (currently limited to single target).
       */
      target: Array<UnionMember7.Region | UnionMember7.Hostname | UnionMember7.Host>;
    }

    export namespace UnionMember7 {
      export interface Region {
        /**
         * Cloud region in format 'provider:region'.
         */
        region: string;
      }

      export interface Hostname {
        /**
         * HTTP hostname for targeted placement.
         */
        hostname: string;
      }

      export interface Host {
        /**
         * TCP host:port for targeted placement.
         */
        host: string;
      }
    }
  }
}

export interface ScriptListParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;

  /**
   * Query param: Filter scripts by tags. Format: comma-separated list of tag:allowed
   * pairs where allowed is 'yes' or 'no'.
   */
  tags?: string;
}

export interface ScriptDeleteParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;

  /**
   * Query param: If true, delete the Worker even when other Workers still reference
   * it. Service bindings in those Workers may be left broken. Durable Object
   * namespaces implemented by the deleted Worker are deleted even if other Workers
   * reference them.
   */
  force?: boolean;
}

export interface ScriptGetParams {
  /**
   * Identifier.
   */
  account_id: string;
}

export interface ScriptSearchParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;

  /**
   * Query param: Worker ID (also called tag) to search for. Only exact matches are
   * returned.
   */
  id?: string;

  /**
   * Query param: Worker name to search for. Both exact and partial matches are
   * returned.
   */
  name?: string;

  /**
   * Query param: Property to sort results by. Results are sorted in ascending order.
   */
  order_by?: 'created_on' | 'modified_on' | 'name';

  /**
   * Query param: Current page.
   */
  page?: number;

  /**
   * Query param: Items per page.
   */
  per_page?: number;
}

Scripts.Assets = AssetsAPIAssets;
Scripts.BaseAssets = BaseAssets;
Scripts.Subdomain = Subdomain;
Scripts.BaseSubdomain = BaseSubdomain;
Scripts.Schedules = Schedules;
Scripts.BaseSchedules = BaseSchedules;
Scripts.Tail = Tail;
Scripts.BaseTail = BaseTail;
Scripts.Content = Content;
Scripts.BaseContent = BaseContent;
Scripts.Settings = Settings;
Scripts.BaseSettings = BaseSettings;
Scripts.Deployments = Deployments;
Scripts.BaseDeployments = BaseDeployments;
Scripts.Versions = Versions;
Scripts.BaseVersions = BaseVersions;
Scripts.Secrets = Secrets;
Scripts.BaseSecrets = BaseSecrets;
Scripts.ScriptAndVersionSettings = ScriptAndVersionSettings;
Scripts.BaseScriptAndVersionSettings = BaseScriptAndVersionSettings;

export declare namespace Scripts {
  export {
    type Script as Script,
    type ScriptSetting as ScriptSetting,
    type ScriptUpdateResponse as ScriptUpdateResponse,
    type ScriptListResponse as ScriptListResponse,
    type ScriptDeleteResponse as ScriptDeleteResponse,
    type ScriptGetResponse as ScriptGetResponse,
    type ScriptSearchResponse as ScriptSearchResponse,
    type ScriptListResponsesSinglePage as ScriptListResponsesSinglePage,
    type ScriptUpdateParams as ScriptUpdateParams,
    type ScriptListParams as ScriptListParams,
    type ScriptDeleteParams as ScriptDeleteParams,
    type ScriptGetParams as ScriptGetParams,
    type ScriptSearchParams as ScriptSearchParams,
  };

  export { AssetsAPIAssets as Assets, BaseAssets as BaseAssets };

  export {
    Subdomain as Subdomain,
    BaseSubdomain as BaseSubdomain,
    type SubdomainCreateResponse as SubdomainCreateResponse,
    type SubdomainDeleteResponse as SubdomainDeleteResponse,
    type SubdomainGetResponse as SubdomainGetResponse,
    type SubdomainCreateParams as SubdomainCreateParams,
    type SubdomainDeleteParams as SubdomainDeleteParams,
    type SubdomainGetParams as SubdomainGetParams,
  };

  export {
    Schedules as Schedules,
    BaseSchedules as BaseSchedules,
    type ScheduleUpdateResponse as ScheduleUpdateResponse,
    type ScheduleGetResponse as ScheduleGetResponse,
    type ScheduleUpdateParams as ScheduleUpdateParams,
    type ScheduleGetParams as ScheduleGetParams,
  };

  export {
    Tail as Tail,
    BaseTail as BaseTail,
    type ConsumerScript as ConsumerScript,
    type TailCreateResponse as TailCreateResponse,
    type TailDeleteResponse as TailDeleteResponse,
    type TailGetResponse as TailGetResponse,
    type TailCreateParams as TailCreateParams,
    type TailDeleteParams as TailDeleteParams,
    type TailGetParams as TailGetParams,
  };

  export {
    Content as Content,
    BaseContent as BaseContent,
    type ContentUpdateParams as ContentUpdateParams,
    type ContentGetParams as ContentGetParams,
  };

  export {
    Settings as Settings,
    BaseSettings as BaseSettings,
    type SettingEditParams as SettingEditParams,
    type SettingGetParams as SettingGetParams,
  };

  export {
    Deployments as Deployments,
    BaseDeployments as BaseDeployments,
    type Deployment as Deployment,
    type DeploymentListResponse as DeploymentListResponse,
    type DeploymentDeleteResponse as DeploymentDeleteResponse,
    type DeploymentListResponsesV4PagePagination as DeploymentListResponsesV4PagePagination,
    type DeploymentCreateParams as DeploymentCreateParams,
    type DeploymentListParams as DeploymentListParams,
    type DeploymentDeleteParams as DeploymentDeleteParams,
    type DeploymentGetParams as DeploymentGetParams,
  };

  export {
    Versions as Versions,
    BaseVersions as BaseVersions,
    type VersionCreateResponse as VersionCreateResponse,
    type VersionListResponse as VersionListResponse,
    type VersionGetResponse as VersionGetResponse,
    type VersionListResponsesV4PagePagination as VersionListResponsesV4PagePagination,
    type VersionCreateParams as VersionCreateParams,
    type VersionListParams as VersionListParams,
    type VersionGetParams as VersionGetParams,
  };

  export {
    Secrets as Secrets,
    BaseSecrets as BaseSecrets,
    type SecretUpdateResponse as SecretUpdateResponse,
    type SecretListResponse as SecretListResponse,
    type SecretDeleteResponse as SecretDeleteResponse,
    type SecretBulkUpdateResponse as SecretBulkUpdateResponse,
    type SecretGetResponse as SecretGetResponse,
    type SecretListResponsesSinglePage as SecretListResponsesSinglePage,
    type SecretUpdateParams as SecretUpdateParams,
    type SecretListParams as SecretListParams,
    type SecretDeleteParams as SecretDeleteParams,
    type SecretBulkUpdateParams as SecretBulkUpdateParams,
    type SecretGetParams as SecretGetParams,
  };

  export {
    ScriptAndVersionSettings as ScriptAndVersionSettings,
    BaseScriptAndVersionSettings as BaseScriptAndVersionSettings,
    type ScriptAndVersionSettingEditResponse as ScriptAndVersionSettingEditResponse,
    type ScriptAndVersionSettingGetResponse as ScriptAndVersionSettingGetResponse,
    type ScriptAndVersionSettingEditParams as ScriptAndVersionSettingEditParams,
    type ScriptAndVersionSettingGetParams as ScriptAndVersionSettingGetParams,
  };
}
