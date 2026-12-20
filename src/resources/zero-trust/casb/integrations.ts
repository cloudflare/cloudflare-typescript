// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { PagePromise, SinglePage } from '../../../core/pagination';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseIntegrations extends APIResource {
  static override readonly _key: readonly ['zeroTrust', 'casb', 'integrations'] = Object.freeze([
    'zeroTrust',
    'casb',
    'integrations',
  ] as const);

  /**
   * Creates a new integration for the specified application. For other auth methods,
   * use `GET /v2/applications/{application_id}/credential-guide` to see the required
   * credential structure and example payloads for each vendor.
   *
   * @example
   * ```ts
   * const integration =
   *   await client.zeroTrust.casb.integrations.create({
   *     account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *     application: 'GOOGLE_WORKSPACE',
   *     credentials: { admin_email: 'admin@corp.com' },
   *     name: 'My Google Workspace',
   *     use_cases: ['casb', 'ces'],
   *     auth_method: 'service_account',
   *     dlp_profiles: ['e91a2360-da51-4fdf-9711-bcdecd462614'],
   *     permissions: [
   *       'https://www.googleapis.com/auth/drive.readonly',
   *     ],
   *   });
   * ```
   */
  create(params: IntegrationCreateParams, options?: RequestOptions): APIPromise<IntegrationCreateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/one/integrations`, { body, ...options }) as APIPromise<{
        result: IntegrationCreateResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Updates an integration's name, permissions, DLP profiles, use cases,
   * credentials, or GitLab resources.
   *
   * @example
   * ```ts
   * const integration =
   *   await client.zeroTrust.casb.integrations.update('id', {
   *     account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *     credentials: {
   *       access_token: 'new_access_token',
   *       refresh_token: 'new_refresh_token',
   *     },
   *   });
   * ```
   */
  update(
    id: string,
    params: IntegrationUpdateParams,
    options?: RequestOptions,
  ): APIPromise<IntegrationUpdateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.patch(path`/accounts/${account_id}/one/integrations/${id}`, {
        body,
        ...options,
      }) as APIPromise<{ result: IntegrationUpdateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Returns a paginated list of integrations for the account.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const integrationListResponse of client.zeroTrust.casb.integrations.list(
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    params: IntegrationListParams,
    options?: RequestOptions,
  ): PagePromise<IntegrationListResponsesSinglePage, IntegrationListResponse> {
    const { account_id, ...query } = params;
    return this._client.getAPIList(
      path`/accounts/${account_id}/one/integrations`,
      SinglePage<IntegrationListResponse>,
      { query, ...options },
    );
  }

  /**
   * Delete an integration by soft-deleting it.
   *
   * @example
   * ```ts
   * await client.zeroTrust.casb.integrations.delete('id', {
   *   account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  delete(id: string, params: IntegrationDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { account_id } = params;
    return this._client.delete(path`/accounts/${account_id}/one/integrations/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns full integration details including use cases and permissions.
   *
   * @example
   * ```ts
   * const integration =
   *   await client.zeroTrust.casb.integrations.get('id', {
   *     account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *   });
   * ```
   */
  get(
    id: string,
    params: IntegrationGetParams,
    options?: RequestOptions,
  ): APIPromise<IntegrationGetResponse> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/one/integrations/${id}`, options) as APIPromise<{
        result: IntegrationGetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Pauses an integration, stopping all crawlers.
   *
   * @example
   * ```ts
   * const response =
   *   await client.zeroTrust.casb.integrations.pause('id', {
   *     account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *   });
   * ```
   */
  pause(
    id: string,
    params: IntegrationPauseParams,
    options?: RequestOptions,
  ): APIPromise<IntegrationPauseResponse> {
    const { account_id } = params;
    return (
      this._client.post(path`/accounts/${account_id}/one/integrations/${id}/pause`, options) as APIPromise<{
        result: IntegrationPauseResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Resumes a paused integration, restarting crawlers.
   *
   * @example
   * ```ts
   * const response =
   *   await client.zeroTrust.casb.integrations.resume('id', {
   *     account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *   });
   * ```
   */
  resume(
    id: string,
    params: IntegrationResumeParams,
    options?: RequestOptions,
  ): APIPromise<IntegrationResumeResponse> {
    const { account_id } = params;
    return (
      this._client.post(path`/accounts/${account_id}/one/integrations/${id}/resume`, options) as APIPromise<{
        result: IntegrationResumeResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Integrations extends BaseIntegrations {}

export type IntegrationListResponsesSinglePage = SinglePage<IntegrationListResponse>;

/**
 * The requested item.
 */
export interface IntegrationCreateResponse {
  /**
   * Integration ID.
   */
  id: string;

  application: { [key: string]: string | null };

  /**
   * The integration's authentication method.
   */
  auth_method: { [key: string]: string } | null;

  /**
   * Authorization link for the integration.
   */
  authorization_link: IntegrationCreateResponse.AuthorizationLink | null;

  /**
   * Vendor-specific integration configuration.
   */
  config: IntegrationCreateResponse.Config;

  /**
   * When the integration was created.
   */
  created: string;

  /**
   * Credentials expiry time.
   */
  credentials_expiry: string;

  /**
   * DLP Profiles enabled for the integration.
   */
  dlp_profiles: Array<string>;

  /**
   * Health details with remediation hints.
   */
  health_details: Array<{ [key: string]: unknown }>;

  /**
   * Whether the user paused the integration.
   */
  is_paused: boolean;

  /**
   * Last time the integration was hydrated.
   */
  last_hydrated: string;

  /**
   * Name of the integration.
   */
  name: string;

  /**
   * Integration status.
   */
  status: string;

  /**
   * When the integration was last updated.
   */
  updated: string;

  /**
   * Use cases enabled for the integration.
   */
  use_cases: Array<{ [key: string]: unknown }>;
}

export namespace IntegrationCreateResponse {
  /**
   * Authorization link for the integration.
   */
  export interface AuthorizationLink {
    components: { [key: string]: unknown } | null;

    link: string | null;
  }

  /**
   * Vendor-specific integration configuration.
   */
  export interface Config {
    /**
     * GitLab-specific configuration. Present only for GitLab integrations.
     */
    gitlab?: Config.Gitlab;
  }

  export namespace Config {
    /**
     * GitLab-specific configuration. Present only for GitLab integrations.
     */
    export interface Gitlab {
      /**
       * Selected top-level GitLab groups.
       */
      groups: Array<Gitlab.Group>;

      /**
       * Selected GitLab projects.
       */
      projects: Array<Gitlab.Project>;
    }

    export namespace Gitlab {
      export interface Group {
        /**
         * GitLab resource ID as a string-encoded positive integer.
         */
        id: string;

        /**
         * Human-readable GitLab resource name.
         */
        display_name: string;

        /**
         * Full GitLab resource path.
         */
        path: string;
      }

      export interface Project {
        /**
         * GitLab resource ID as a string-encoded positive integer.
         */
        id: string;

        /**
         * Human-readable GitLab resource name.
         */
        display_name: string;

        /**
         * Full GitLab resource path.
         */
        path: string;
      }
    }
  }
}

/**
 * The requested item.
 */
export interface IntegrationUpdateResponse {
  /**
   * Integration ID.
   */
  id: string;

  application: { [key: string]: string | null };

  /**
   * The integration's authentication method.
   */
  auth_method: { [key: string]: string } | null;

  /**
   * Authorization link for the integration.
   */
  authorization_link: IntegrationUpdateResponse.AuthorizationLink | null;

  /**
   * Vendor-specific integration configuration.
   */
  config: IntegrationUpdateResponse.Config;

  /**
   * When the integration was created.
   */
  created: string;

  /**
   * Credentials expiry time.
   */
  credentials_expiry: string;

  /**
   * DLP Profiles enabled for the integration.
   */
  dlp_profiles: Array<string>;

  /**
   * Health details with remediation hints.
   */
  health_details: Array<{ [key: string]: unknown }>;

  /**
   * Whether the user paused the integration.
   */
  is_paused: boolean;

  /**
   * Last time the integration was hydrated.
   */
  last_hydrated: string;

  /**
   * Name of the integration.
   */
  name: string;

  /**
   * Integration status.
   */
  status: string;

  /**
   * When the integration was last updated.
   */
  updated: string;

  /**
   * Use cases enabled for the integration.
   */
  use_cases: Array<{ [key: string]: unknown }>;
}

export namespace IntegrationUpdateResponse {
  /**
   * Authorization link for the integration.
   */
  export interface AuthorizationLink {
    components: { [key: string]: unknown } | null;

    link: string | null;
  }

  /**
   * Vendor-specific integration configuration.
   */
  export interface Config {
    /**
     * GitLab-specific configuration. Present only for GitLab integrations.
     */
    gitlab?: Config.Gitlab;
  }

  export namespace Config {
    /**
     * GitLab-specific configuration. Present only for GitLab integrations.
     */
    export interface Gitlab {
      /**
       * Selected top-level GitLab groups.
       */
      groups: Array<Gitlab.Group>;

      /**
       * Selected GitLab projects.
       */
      projects: Array<Gitlab.Project>;
    }

    export namespace Gitlab {
      export interface Group {
        /**
         * GitLab resource ID as a string-encoded positive integer.
         */
        id: string;

        /**
         * Human-readable GitLab resource name.
         */
        display_name: string;

        /**
         * Full GitLab resource path.
         */
        path: string;
      }

      export interface Project {
        /**
         * GitLab resource ID as a string-encoded positive integer.
         */
        id: string;

        /**
         * Human-readable GitLab resource name.
         */
        display_name: string;

        /**
         * Full GitLab resource path.
         */
        path: string;
      }
    }
  }
}

/**
 * Serializer for v2 integration list responses.
 */
export interface IntegrationListResponse {
  /**
   * Integration ID.
   */
  id: string;

  application: { [key: string]: string | null };

  /**
   * The integration's authentication method.
   */
  auth_method: IntegrationListResponse.AuthMethod | null;

  /**
   * Vendor-specific integration configuration.
   */
  config: IntegrationListResponse.Config;

  /**
   * When the integration was created.
   */
  created: string;

  /**
   * Whether the user paused the integration.
   */
  is_paused: boolean;

  /**
   * Name of the integration.
   */
  name: string;

  /**
   * Integration status.
   */
  status: string;

  /**
   * When the integration was last updated.
   */
  updated: string;

  /**
   * Use cases enabled for the integration.
   */
  use_cases: Array<string>;
}

export namespace IntegrationListResponse {
  /**
   * The integration's authentication method.
   */
  export interface AuthMethod {
    id: string;

    display_name: string;
  }

  /**
   * Vendor-specific integration configuration.
   */
  export interface Config {
    /**
     * GitLab-specific configuration. Present only for GitLab integrations.
     */
    gitlab?: Config.Gitlab;
  }

  export namespace Config {
    /**
     * GitLab-specific configuration. Present only for GitLab integrations.
     */
    export interface Gitlab {
      /**
       * Selected top-level GitLab groups.
       */
      groups: Array<Gitlab.Group>;

      /**
       * Selected GitLab projects.
       */
      projects: Array<Gitlab.Project>;
    }

    export namespace Gitlab {
      export interface Group {
        /**
         * GitLab resource ID as a string-encoded positive integer.
         */
        id: string;

        /**
         * Human-readable GitLab resource name.
         */
        display_name: string;

        /**
         * Full GitLab resource path.
         */
        path: string;
      }

      export interface Project {
        /**
         * GitLab resource ID as a string-encoded positive integer.
         */
        id: string;

        /**
         * Human-readable GitLab resource name.
         */
        display_name: string;

        /**
         * Full GitLab resource path.
         */
        path: string;
      }
    }
  }
}

/**
 * The requested item.
 */
export interface IntegrationGetResponse {
  /**
   * Integration ID.
   */
  id: string;

  application: { [key: string]: string | null };

  /**
   * The integration's authentication method.
   */
  auth_method: { [key: string]: string } | null;

  /**
   * Authorization link for the integration.
   */
  authorization_link: IntegrationGetResponse.AuthorizationLink | null;

  /**
   * Vendor-specific integration configuration.
   */
  config: IntegrationGetResponse.Config;

  /**
   * When the integration was created.
   */
  created: string;

  /**
   * Credentials expiry time.
   */
  credentials_expiry: string;

  /**
   * DLP Profiles enabled for the integration.
   */
  dlp_profiles: Array<string>;

  /**
   * Health details with remediation hints.
   */
  health_details: Array<{ [key: string]: unknown }>;

  /**
   * Whether the user paused the integration.
   */
  is_paused: boolean;

  /**
   * Last time the integration was hydrated.
   */
  last_hydrated: string;

  /**
   * Name of the integration.
   */
  name: string;

  /**
   * Integration status.
   */
  status: string;

  /**
   * When the integration was last updated.
   */
  updated: string;

  /**
   * Use cases enabled for the integration.
   */
  use_cases: Array<{ [key: string]: unknown }>;
}

export namespace IntegrationGetResponse {
  /**
   * Authorization link for the integration.
   */
  export interface AuthorizationLink {
    components: { [key: string]: unknown } | null;

    link: string | null;
  }

  /**
   * Vendor-specific integration configuration.
   */
  export interface Config {
    /**
     * GitLab-specific configuration. Present only for GitLab integrations.
     */
    gitlab?: Config.Gitlab;
  }

  export namespace Config {
    /**
     * GitLab-specific configuration. Present only for GitLab integrations.
     */
    export interface Gitlab {
      /**
       * Selected top-level GitLab groups.
       */
      groups: Array<Gitlab.Group>;

      /**
       * Selected GitLab projects.
       */
      projects: Array<Gitlab.Project>;
    }

    export namespace Gitlab {
      export interface Group {
        /**
         * GitLab resource ID as a string-encoded positive integer.
         */
        id: string;

        /**
         * Human-readable GitLab resource name.
         */
        display_name: string;

        /**
         * Full GitLab resource path.
         */
        path: string;
      }

      export interface Project {
        /**
         * GitLab resource ID as a string-encoded positive integer.
         */
        id: string;

        /**
         * Human-readable GitLab resource name.
         */
        display_name: string;

        /**
         * Full GitLab resource path.
         */
        path: string;
      }
    }
  }
}

/**
 * The requested item.
 */
export interface IntegrationPauseResponse {
  /**
   * Integration ID.
   */
  id: string;

  application: { [key: string]: string | null };

  /**
   * The integration's authentication method.
   */
  auth_method: { [key: string]: string } | null;

  /**
   * Authorization link for the integration.
   */
  authorization_link: IntegrationPauseResponse.AuthorizationLink | null;

  /**
   * Vendor-specific integration configuration.
   */
  config: IntegrationPauseResponse.Config;

  /**
   * When the integration was created.
   */
  created: string;

  /**
   * Credentials expiry time.
   */
  credentials_expiry: string;

  /**
   * DLP Profiles enabled for the integration.
   */
  dlp_profiles: Array<string>;

  /**
   * Health details with remediation hints.
   */
  health_details: Array<{ [key: string]: unknown }>;

  /**
   * Whether the user paused the integration.
   */
  is_paused: boolean;

  /**
   * Last time the integration was hydrated.
   */
  last_hydrated: string;

  /**
   * Name of the integration.
   */
  name: string;

  /**
   * Integration status.
   */
  status: string;

  /**
   * When the integration was last updated.
   */
  updated: string;

  /**
   * Use cases enabled for the integration.
   */
  use_cases: Array<{ [key: string]: unknown }>;
}

export namespace IntegrationPauseResponse {
  /**
   * Authorization link for the integration.
   */
  export interface AuthorizationLink {
    components: { [key: string]: unknown } | null;

    link: string | null;
  }

  /**
   * Vendor-specific integration configuration.
   */
  export interface Config {
    /**
     * GitLab-specific configuration. Present only for GitLab integrations.
     */
    gitlab?: Config.Gitlab;
  }

  export namespace Config {
    /**
     * GitLab-specific configuration. Present only for GitLab integrations.
     */
    export interface Gitlab {
      /**
       * Selected top-level GitLab groups.
       */
      groups: Array<Gitlab.Group>;

      /**
       * Selected GitLab projects.
       */
      projects: Array<Gitlab.Project>;
    }

    export namespace Gitlab {
      export interface Group {
        /**
         * GitLab resource ID as a string-encoded positive integer.
         */
        id: string;

        /**
         * Human-readable GitLab resource name.
         */
        display_name: string;

        /**
         * Full GitLab resource path.
         */
        path: string;
      }

      export interface Project {
        /**
         * GitLab resource ID as a string-encoded positive integer.
         */
        id: string;

        /**
         * Human-readable GitLab resource name.
         */
        display_name: string;

        /**
         * Full GitLab resource path.
         */
        path: string;
      }
    }
  }
}

/**
 * The requested item.
 */
export interface IntegrationResumeResponse {
  /**
   * Integration ID.
   */
  id: string;

  application: { [key: string]: string | null };

  /**
   * The integration's authentication method.
   */
  auth_method: { [key: string]: string } | null;

  /**
   * Authorization link for the integration.
   */
  authorization_link: IntegrationResumeResponse.AuthorizationLink | null;

  /**
   * Vendor-specific integration configuration.
   */
  config: IntegrationResumeResponse.Config;

  /**
   * When the integration was created.
   */
  created: string;

  /**
   * Credentials expiry time.
   */
  credentials_expiry: string;

  /**
   * DLP Profiles enabled for the integration.
   */
  dlp_profiles: Array<string>;

  /**
   * Health details with remediation hints.
   */
  health_details: Array<{ [key: string]: unknown }>;

  /**
   * Whether the user paused the integration.
   */
  is_paused: boolean;

  /**
   * Last time the integration was hydrated.
   */
  last_hydrated: string;

  /**
   * Name of the integration.
   */
  name: string;

  /**
   * Integration status.
   */
  status: string;

  /**
   * When the integration was last updated.
   */
  updated: string;

  /**
   * Use cases enabled for the integration.
   */
  use_cases: Array<{ [key: string]: unknown }>;
}

export namespace IntegrationResumeResponse {
  /**
   * Authorization link for the integration.
   */
  export interface AuthorizationLink {
    components: { [key: string]: unknown } | null;

    link: string | null;
  }

  /**
   * Vendor-specific integration configuration.
   */
  export interface Config {
    /**
     * GitLab-specific configuration. Present only for GitLab integrations.
     */
    gitlab?: Config.Gitlab;
  }

  export namespace Config {
    /**
     * GitLab-specific configuration. Present only for GitLab integrations.
     */
    export interface Gitlab {
      /**
       * Selected top-level GitLab groups.
       */
      groups: Array<Gitlab.Group>;

      /**
       * Selected GitLab projects.
       */
      projects: Array<Gitlab.Project>;
    }

    export namespace Gitlab {
      export interface Group {
        /**
         * GitLab resource ID as a string-encoded positive integer.
         */
        id: string;

        /**
         * Human-readable GitLab resource name.
         */
        display_name: string;

        /**
         * Full GitLab resource path.
         */
        path: string;
      }

      export interface Project {
        /**
         * GitLab resource ID as a string-encoded positive integer.
         */
        id: string;

        /**
         * Human-readable GitLab resource name.
         */
        display_name: string;

        /**
         * Full GitLab resource path.
         */
        path: string;
      }
    }
  }
}

export interface IntegrationCreateParams {
  /**
   * Path param: Cloudflare account identifier.
   */
  account_id: string;

  /**
   * Body param: Vendor/application slug (e.g., GOOGLE_WORKSPACE).
   *
   * - `ANTHROPIC` - ANTHROPIC
   * - `AWS` - AWS
   * - `BITBUCKET` - BITBUCKET
   * - `BOX` - BOX
   * - `CONFLUENCE` - CONFLUENCE
   * - `DROPBOX` - DROPBOX
   * - `GITHUB` - GITHUB
   * - `GOOGLE_CLOUD_PLATFORM` - GOOGLE_CLOUD_PLATFORM
   * - `GOOGLE_WORKSPACE` - GOOGLE_WORKSPACE
   * - `JIRA` - JIRA
   * - `MICROSOFT_INTERNAL` - MICROSOFT_INTERNAL
   * - `OPENAI` - OPENAI
   * - `SALESFORCE` - SALESFORCE
   * - `SERVICENOW` - SERVICENOW
   * - `SLACK` - SLACK
   * - `ZOOM` - ZOOM
   */
  application:
    | 'ANTHROPIC'
    | 'AWS'
    | 'BITBUCKET'
    | 'BOX'
    | 'CONFLUENCE'
    | 'DROPBOX'
    | 'GITHUB'
    | 'GOOGLE_CLOUD_PLATFORM'
    | 'GOOGLE_WORKSPACE'
    | 'JIRA'
    | 'MICROSOFT_INTERNAL'
    | 'OPENAI'
    | 'SALESFORCE'
    | 'SERVICENOW'
    | 'SLACK'
    | 'ZOOM';

  /**
   * Body param: Credentials for the integration.
   */
  credentials: { [key: string]: unknown };

  /**
   * Body param: Name of the integration.
   */
  name: string;

  /**
   * Body param: List of use case or feature slugs to enroll. At least one use case
   * (casb, ces) is required; auto_remediation may be added alongside casb (e.g.,
   * ['casb', 'ces', 'auto_remediation']).
   */
  use_cases: Array<'casb' | 'ces' | 'auto_remediation'>;

  /**
   * Body param: Authentication method slug (uses default if omitted).
   */
  auth_method?: string | null;

  /**
   * Body param: List of DLP profile IDs to associate.
   */
  dlp_profiles?: Array<string>;

  /**
   * Body param: List of permission scopes (uses policy defaults if empty).
   */
  permissions?: Array<string>;
}

export interface IntegrationUpdateParams {
  /**
   * Path param: Cloudflare account identifier.
   */
  account_id: string;

  /**
   * Body param: Vendor-specific integration configuration.
   */
  config?: IntegrationUpdateParams.Config;

  /**
   * Body param: Partial credential fields to merge with existing.
   */
  credentials?: { [key: string]: unknown };

  /**
   * Body param: List of DLP profile IDs to associate with the integration.
   */
  dlp_profiles?: Array<string>;

  /**
   * Body param: Name of the integration.
   */
  name?: string;

  /**
   * Body param: List of permission scopes granted to the integration.
   */
  permissions?: Array<string>;

  /**
   * Body param: List of use case or feature slugs to enroll (e.g., ['casb', 'ces',
   * 'auto_remediation']).
   */
  use_cases?: Array<'casb' | 'ces' | 'auto_remediation'>;
}

export namespace IntegrationUpdateParams {
  /**
   * Vendor-specific integration configuration.
   */
  export interface Config {
    /**
     * GitLab-specific configuration. Accepted only for GitLab integrations.
     */
    gitlab?: Config.Gitlab;
  }

  export namespace Config {
    /**
     * GitLab-specific configuration. Accepted only for GitLab integrations.
     */
    export interface Gitlab {
      /**
       * Selected top-level GitLab group IDs as string-encoded positive integers.
       */
      group_ids?: Array<string>;

      /**
       * Selected GitLab project IDs as string-encoded positive integers.
       */
      project_ids?: Array<string>;
    }
  }
}

export interface IntegrationListParams {
  /**
   * Path param: Cloudflare account identifier.
   */
  account_id: string;

  /**
   * Query param: Filter by application/vendor (e.g., GOOGLE_WORKSPACE,
   * MICROSOFT_INTERNAL).
   */
  application?: string;

  /**
   * Query param: Direction to order results.
   */
  direction?: 'asc' | 'desc';

  /**
   * Query param: Filter by DLP enabled status (true/false).
   */
  dlp_enabled?: boolean;

  /**
   * Query param: Field to order results by.
   */
  order?: 'application' | 'created' | 'name' | 'status';

  /**
   * Query param: Page number within the paginated result set.
   */
  page?: number;

  /**
   * Query param: Number of results per page.
   */
  page_size?: number;

  /**
   * Query param: Search integrations by name or application.
   */
  search?: string;

  /**
   * Query param: Filter by integration status.
   */
  status?: 'Healthy' | 'Initializing' | 'Offline' | 'Unhealthy';

  /**
   * Query param: Filter by enabled use cases (e.g., casb, ces). Matches integrations
   * enrolled in any of the specified values. Can be specified multiple times.
   */
  use_cases?: string;
}

export interface IntegrationDeleteParams {
  /**
   * Cloudflare account identifier.
   */
  account_id: string;
}

export interface IntegrationGetParams {
  /**
   * Cloudflare account identifier.
   */
  account_id: string;
}

export interface IntegrationPauseParams {
  /**
   * Cloudflare account identifier.
   */
  account_id: string;
}

export interface IntegrationResumeParams {
  /**
   * Cloudflare account identifier.
   */
  account_id: string;
}

export declare namespace Integrations {
  export {
    type IntegrationCreateResponse as IntegrationCreateResponse,
    type IntegrationUpdateResponse as IntegrationUpdateResponse,
    type IntegrationListResponse as IntegrationListResponse,
    type IntegrationGetResponse as IntegrationGetResponse,
    type IntegrationPauseResponse as IntegrationPauseResponse,
    type IntegrationResumeResponse as IntegrationResumeResponse,
    type IntegrationListResponsesSinglePage as IntegrationListResponsesSinglePage,
    type IntegrationCreateParams as IntegrationCreateParams,
    type IntegrationUpdateParams as IntegrationUpdateParams,
    type IntegrationListParams as IntegrationListParams,
    type IntegrationDeleteParams as IntegrationDeleteParams,
    type IntegrationGetParams as IntegrationGetParams,
    type IntegrationPauseParams as IntegrationPauseParams,
    type IntegrationResumeParams as IntegrationResumeParams,
  };
}
