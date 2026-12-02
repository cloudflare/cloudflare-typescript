// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as ScriptsAPI from './scripts/scripts';
import {
  BaseScripts,
  Script,
  ScriptDeleteParams,
  ScriptDeleteResponse,
  ScriptGetParams,
  ScriptUpdateParams,
  ScriptUpdateResponse,
  Scripts,
} from './scripts/scripts';
import { APIPromise } from '../../../../core/api-promise';
import { PagePromise, SinglePage } from '../../../../core/pagination';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

export class BaseNamespaces extends APIResource {
  static override readonly _key: readonly ['workersForPlatforms', 'dispatch', 'namespaces'] = Object.freeze([
    'workersForPlatforms',
    'dispatch',
    'namespaces',
  ] as const);

  /**
   * Create a new Workers for Platforms dispatch namespace.
   *
   * @example
   * ```ts
   * const namespace =
   *   await client.workersForPlatforms.dispatch.namespaces.create(
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  create(params: NamespaceCreateParams, options?: RequestOptions): APIPromise<NamespaceCreateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/workers/dispatch/namespaces`, {
        body,
        ...options,
      }) as APIPromise<{ result: NamespaceCreateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Update a Workers for Platforms dispatch namespace.
   *
   * @example
   * ```ts
   * const namespace =
   *   await client.workersForPlatforms.dispatch.namespaces.update(
   *     'my-dispatch-namespace',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  update(
    dispatchNamespace: string,
    params: NamespaceUpdateParams,
    options?: RequestOptions,
  ): APIPromise<NamespaceUpdateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.put(path`/accounts/${account_id}/workers/dispatch/namespaces/${dispatchNamespace}`, {
        body,
        ...options,
      }) as APIPromise<{ result: NamespaceUpdateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Fetch a list of Workers for Platforms dispatch namespaces.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const namespaceListResponse of client.workersForPlatforms.dispatch.namespaces.list(
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    params: NamespaceListParams,
    options?: RequestOptions,
  ): PagePromise<NamespaceListResponsesSinglePage, NamespaceListResponse> {
    const { account_id } = params;
    return this._client.getAPIList(
      path`/accounts/${account_id}/workers/dispatch/namespaces`,
      SinglePage<NamespaceListResponse>,
      options,
    );
  }

  /**
   * Delete a Workers for Platforms dispatch namespace.
   *
   * @example
   * ```ts
   * const namespace =
   *   await client.workersForPlatforms.dispatch.namespaces.delete(
   *     'my-dispatch-namespace',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  delete(
    dispatchNamespace: string,
    params: NamespaceDeleteParams,
    options?: RequestOptions,
  ): APIPromise<NamespaceDeleteResponse | null> {
    const { account_id } = params;
    return (
      this._client.delete(
        path`/accounts/${account_id}/workers/dispatch/namespaces/${dispatchNamespace}`,
        options,
      ) as APIPromise<{ result: NamespaceDeleteResponse | null }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Patch a Workers for Platforms dispatch namespace. Omitted fields are left
   * unchanged.
   *
   * @example
   * ```ts
   * const response =
   *   await client.workersForPlatforms.dispatch.namespaces.edit(
   *     'my-dispatch-namespace',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  edit(
    dispatchNamespace: string,
    params: NamespaceEditParams,
    options?: RequestOptions,
  ): APIPromise<NamespaceEditResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.patch(path`/accounts/${account_id}/workers/dispatch/namespaces/${dispatchNamespace}`, {
        body,
        ...options,
      }) as APIPromise<{ result: NamespaceEditResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Get a Workers for Platforms dispatch namespace.
   *
   * @example
   * ```ts
   * const namespace =
   *   await client.workersForPlatforms.dispatch.namespaces.get(
   *     'my-dispatch-namespace',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  get(
    dispatchNamespace: string,
    params: NamespaceGetParams,
    options?: RequestOptions,
  ): APIPromise<NamespaceGetResponse> {
    const { account_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/workers/dispatch/namespaces/${dispatchNamespace}`,
        options,
      ) as APIPromise<{ result: NamespaceGetResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Namespaces extends BaseNamespaces {
  scripts: ScriptsAPI.Scripts = new ScriptsAPI.Scripts(this._client);
}

export type NamespaceListResponsesSinglePage = SinglePage<NamespaceListResponse>;

export interface NamespaceCreateResponse {
  /**
   * Identifier.
   */
  created_by?: string;

  /**
   * When the script was created.
   */
  created_on?: string;

  /**
   * Identifier.
   */
  modified_by?: string;

  /**
   * When the script was last modified.
   */
  modified_on?: string;

  /**
   * API Resource UUID tag.
   */
  namespace_id?: string;

  /**
   * Name of the Workers for Platforms dispatch namespace.
   */
  namespace_name?: string;

  /**
   * The current number of scripts in this Dispatch Namespace.
   */
  script_count?: number;

  /**
   * Whether the Workers in the namespace are executed in a "trusted" manner. When a
   * Worker is trusted, it has access to the shared caches for the zone in the Cache
   * API, and has access to the `request.cf` object on incoming Requests. When a
   * Worker is untrusted, caches are not shared across the zone, and `request.cf` is
   * undefined. By default, Workers in a namespace are "untrusted".
   */
  trusted_workers?: boolean;
}

export interface NamespaceUpdateResponse {
  /**
   * Identifier.
   */
  created_by?: string;

  /**
   * When the script was created.
   */
  created_on?: string;

  /**
   * Identifier.
   */
  modified_by?: string;

  /**
   * When the script was last modified.
   */
  modified_on?: string;

  /**
   * API Resource UUID tag.
   */
  namespace_id?: string;

  /**
   * Name of the Workers for Platforms dispatch namespace.
   */
  namespace_name?: string;

  /**
   * The current number of scripts in this Dispatch Namespace.
   */
  script_count?: number;

  /**
   * Whether the Workers in the namespace are executed in a "trusted" manner. When a
   * Worker is trusted, it has access to the shared caches for the zone in the Cache
   * API, and has access to the `request.cf` object on incoming Requests. When a
   * Worker is untrusted, caches are not shared across the zone, and `request.cf` is
   * undefined. By default, Workers in a namespace are "untrusted".
   */
  trusted_workers?: boolean;
}

export interface NamespaceListResponse {
  /**
   * Identifier.
   */
  created_by?: string;

  /**
   * When the script was created.
   */
  created_on?: string;

  /**
   * Identifier.
   */
  modified_by?: string;

  /**
   * When the script was last modified.
   */
  modified_on?: string;

  /**
   * API Resource UUID tag.
   */
  namespace_id?: string;

  /**
   * Name of the Workers for Platforms dispatch namespace.
   */
  namespace_name?: string;

  /**
   * The current number of scripts in this Dispatch Namespace.
   */
  script_count?: number;

  /**
   * Whether the Workers in the namespace are executed in a "trusted" manner. When a
   * Worker is trusted, it has access to the shared caches for the zone in the Cache
   * API, and has access to the `request.cf` object on incoming Requests. When a
   * Worker is untrusted, caches are not shared across the zone, and `request.cf` is
   * undefined. By default, Workers in a namespace are "untrusted".
   */
  trusted_workers?: boolean;
}

export type NamespaceDeleteResponse = unknown;

export interface NamespaceEditResponse {
  /**
   * Identifier.
   */
  created_by?: string;

  /**
   * When the script was created.
   */
  created_on?: string;

  /**
   * Identifier.
   */
  modified_by?: string;

  /**
   * When the script was last modified.
   */
  modified_on?: string;

  /**
   * API Resource UUID tag.
   */
  namespace_id?: string;

  /**
   * Name of the Workers for Platforms dispatch namespace.
   */
  namespace_name?: string;

  /**
   * The current number of scripts in this Dispatch Namespace.
   */
  script_count?: number;

  /**
   * Whether the Workers in the namespace are executed in a "trusted" manner. When a
   * Worker is trusted, it has access to the shared caches for the zone in the Cache
   * API, and has access to the `request.cf` object on incoming Requests. When a
   * Worker is untrusted, caches are not shared across the zone, and `request.cf` is
   * undefined. By default, Workers in a namespace are "untrusted".
   */
  trusted_workers?: boolean;
}

export interface NamespaceGetResponse {
  /**
   * Identifier.
   */
  created_by?: string;

  /**
   * When the script was created.
   */
  created_on?: string;

  /**
   * Identifier.
   */
  modified_by?: string;

  /**
   * When the script was last modified.
   */
  modified_on?: string;

  /**
   * API Resource UUID tag.
   */
  namespace_id?: string;

  /**
   * Name of the Workers for Platforms dispatch namespace.
   */
  namespace_name?: string;

  /**
   * The current number of scripts in this Dispatch Namespace.
   */
  script_count?: number;

  /**
   * Whether the Workers in the namespace are executed in a "trusted" manner. When a
   * Worker is trusted, it has access to the shared caches for the zone in the Cache
   * API, and has access to the `request.cf` object on incoming Requests. When a
   * Worker is untrusted, caches are not shared across the zone, and `request.cf` is
   * undefined. By default, Workers in a namespace are "untrusted".
   */
  trusted_workers?: boolean;
}

export interface NamespaceCreateParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;

  /**
   * Body param: The name of the dispatch namespace.
   */
  name?: string;

  /**
   * Body param: Whether the Workers in the namespace are executed in a "trusted"
   * manner. When a Worker is trusted, it has access to the shared caches for the
   * zone in the Cache API, and has access to the `request.cf` object on incoming
   * Requests. When a Worker is untrusted, caches are not shared across the zone, and
   * `request.cf` is undefined. By default, Workers in a namespace are "untrusted".
   */
  trusted_workers?: boolean;
}

export interface NamespaceUpdateParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;

  /**
   * Body param: The name of the dispatch namespace. Must match the namespace's
   * current name. Dispatch namespaces cannot be renamed.
   */
  name?: string;

  /**
   * Body param: Whether the Workers in the namespace are executed in a "trusted"
   * manner. When a Worker is trusted, it has access to the shared caches for the
   * zone in the Cache API, and has access to the `request.cf` object on incoming
   * Requests. When a Worker is untrusted, caches are not shared across the zone, and
   * `request.cf` is undefined. By default, Workers in a namespace are "untrusted".
   */
  trusted_workers?: boolean;
}

export interface NamespaceListParams {
  /**
   * Identifier.
   */
  account_id: string;
}

export interface NamespaceDeleteParams {
  /**
   * Identifier.
   */
  account_id: string;
}

export interface NamespaceEditParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;

  /**
   * Body param: The name of the dispatch namespace. If set, must match the
   * namespace's current name. Dispatch namespaces cannot be renamed.
   */
  name?: string;

  /**
   * Body param: Whether the Workers in the namespace are executed in a "trusted"
   * manner. When a Worker is trusted, it has access to the shared caches for the
   * zone in the Cache API, and has access to the `request.cf` object on incoming
   * Requests. When a Worker is untrusted, caches are not shared across the zone, and
   * `request.cf` is undefined. By default, Workers in a namespace are "untrusted".
   */
  trusted_workers?: boolean;
}

export interface NamespaceGetParams {
  /**
   * Identifier.
   */
  account_id: string;
}

Namespaces.Scripts = Scripts;
Namespaces.BaseScripts = BaseScripts;

export declare namespace Namespaces {
  export {
    type NamespaceCreateResponse as NamespaceCreateResponse,
    type NamespaceUpdateResponse as NamespaceUpdateResponse,
    type NamespaceListResponse as NamespaceListResponse,
    type NamespaceDeleteResponse as NamespaceDeleteResponse,
    type NamespaceEditResponse as NamespaceEditResponse,
    type NamespaceGetResponse as NamespaceGetResponse,
    type NamespaceListResponsesSinglePage as NamespaceListResponsesSinglePage,
    type NamespaceCreateParams as NamespaceCreateParams,
    type NamespaceUpdateParams as NamespaceUpdateParams,
    type NamespaceListParams as NamespaceListParams,
    type NamespaceDeleteParams as NamespaceDeleteParams,
    type NamespaceEditParams as NamespaceEditParams,
    type NamespaceGetParams as NamespaceGetParams,
  };

  export {
    Scripts as Scripts,
    BaseScripts as BaseScripts,
    type Script as Script,
    type ScriptUpdateResponse as ScriptUpdateResponse,
    type ScriptDeleteResponse as ScriptDeleteResponse,
    type ScriptUpdateParams as ScriptUpdateParams,
    type ScriptDeleteParams as ScriptDeleteParams,
    type ScriptGetParams as ScriptGetParams,
  };
}
