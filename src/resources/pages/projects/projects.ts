// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as DomainsAPI from './domains';
import {
  BaseDomains,
  DomainCreateParams,
  DomainCreateResponse,
  DomainDeleteParams,
  DomainDeleteResponse,
  DomainEditParams,
  DomainEditResponse,
  DomainGetParams,
  DomainGetResponse,
  DomainListParams,
  DomainListResponse,
  DomainListResponsesV4PagePaginationArray,
  Domains,
} from './domains';
import * as DeploymentsAPI from './deployments/deployments';
import {
  BaseDeployments,
  DeploymentCreateParams,
  DeploymentDeleteParams,
  DeploymentDeleteResponse,
  DeploymentGetParams,
  DeploymentListParams,
  DeploymentRetryParams,
  DeploymentRollbackParams,
  Deployments,
} from './deployments/deployments';
import { APIPromise } from '../../../core/api-promise';
import {
  PagePromise,
  V4PagePaginationArray,
  type V4PagePaginationArrayParams,
} from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseProjects extends APIResource {
  static override readonly _key: readonly ['pages', 'projects'] = Object.freeze([
    'pages',
    'projects',
  ] as const);

  /**
   * Create a Cloudflare Pages project for configuring and deploying a site or
   * application.
   *
   * @example
   * ```ts
   * const project = await client.pages.projects.create({
   *   account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *   name: 'my-pages-app',
   *   production_branch: 'main',
   * });
   * ```
   */
  create(params: ProjectCreateParams, options?: RequestOptions): APIPromise<Project> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/pages/projects`, { body, ...options }) as APIPromise<{
        result: Project;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * List the Cloudflare Pages projects in an account.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const project of client.pages.projects.list({
   *   account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * })) {
   *   // ...
   * }
   * ```
   */
  list(
    params: ProjectListParams,
    options?: RequestOptions,
  ): PagePromise<ProjectsV4PagePaginationArray, Project> {
    const { account_id, ...query } = params;
    return this._client.getAPIList(
      path`/accounts/${account_id}/pages/projects`,
      V4PagePaginationArray<Project>,
      { query, ...options },
    );
  }

  /**
   * Permanently delete a Cloudflare Pages project and its deployments.
   *
   * @example
   * ```ts
   * const project = await client.pages.projects.delete(
   *   'this-is-my-project-01',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  delete(
    projectName: string,
    params: ProjectDeleteParams,
    options?: RequestOptions,
  ): APIPromise<ProjectDeleteResponse | null> {
    const { account_id } = params;
    return (
      this._client.delete(
        path`/accounts/${account_id}/pages/projects/${projectName}`,
        options,
      ) as APIPromise<{ result: ProjectDeleteResponse | null }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Update the build, deployment, source, or environment settings for a Cloudflare
   * Pages project. To delete an environment variable, set its key to `null`.
   *
   * @example
   * ```ts
   * const project = await client.pages.projects.edit(
   *   'this-is-my-project-01',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  edit(projectName: string, params: ProjectEditParams, options?: RequestOptions): APIPromise<Project> {
    const { account_id, ...body } = params;
    return (
      this._client.patch(path`/accounts/${account_id}/pages/projects/${projectName}`, {
        body,
        ...options,
      }) as APIPromise<{ result: Project }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieve the configuration and deployment settings for a Cloudflare Pages
   * project.
   *
   * @example
   * ```ts
   * const project = await client.pages.projects.get(
   *   'this-is-my-project-01',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  get(projectName: string, params: ProjectGetParams, options?: RequestOptions): APIPromise<Project> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/pages/projects/${projectName}`, options) as APIPromise<{
        result: Project;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Get a short-lived JWT for Pages Direct Upload asset operations.
   *
   * @example
   * ```ts
   * const response = await client.pages.projects.getUploadToken(
   *   'this-is-my-project-01',
   *   { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   * );
   * ```
   */
  getUploadToken(
    projectName: string,
    params: ProjectGetUploadTokenParams,
    options?: RequestOptions,
  ): APIPromise<ProjectGetUploadTokenResponse> {
    const { account_id } = params;
    return (
      this._client.get(
        path`/accounts/${account_id}/pages/projects/${projectName}/upload-token`,
        options,
      ) as APIPromise<{ result: ProjectGetUploadTokenResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Remove cached build artifacts so subsequent builds run without the project's
   * existing build cache.
   *
   * @example
   * ```ts
   * const response =
   *   await client.pages.projects.purgeBuildCache(
   *     'this-is-my-project-01',
   *     { account_id: '023e105f4ecef8ad9ca31a8372d0c353' },
   *   );
   * ```
   */
  purgeBuildCache(
    projectName: string,
    params: ProjectPurgeBuildCacheParams,
    options?: RequestOptions,
  ): APIPromise<ProjectPurgeBuildCacheResponse | null> {
    const { account_id } = params;
    return (
      this._client.post(
        path`/accounts/${account_id}/pages/projects/${projectName}/purge_build_cache`,
        options,
      ) as APIPromise<{ result: ProjectPurgeBuildCacheResponse | null }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Projects extends BaseProjects {
  deployments: DeploymentsAPI.Deployments = new DeploymentsAPI.Deployments(this._client);
  domains: DomainsAPI.Domains = new DomainsAPI.Domains(this._client);
}

export type ProjectsV4PagePaginationArray = V4PagePaginationArray<Project>;

export type DeploymentsV4PagePaginationArray = V4PagePaginationArray<Deployment>;

export interface Deployment {
  /**
   * Id of the deployment.
   */
  id: string;

  /**
   * A list of alias URLs pointing to this deployment.
   */
  aliases: Array<string> | null;

  /**
   * Configs for the project build process.
   */
  build_config: Deployment.BuildConfig;

  /**
   * When the deployment was created.
   */
  created_on: string;

  /**
   * Info about what caused the deployment.
   */
  deployment_trigger: Deployment.DeploymentTrigger;

  /**
   * Environment variables used for builds and Pages Functions.
   */
  env_vars: {
    [key: string]: Deployment.PagesPlainTextEnvVar | null | Deployment.PagesSecretTextEnvVar | null;
  } | null;

  /**
   * Type of deploy.
   */
  environment: 'preview' | 'production';

  /**
   * Whether the deployment was skipped.
   */
  is_skipped: boolean;

  /**
   * The status of the deployment.
   */
  latest_stage: Stage;

  /**
   * When the deployment was last modified.
   */
  modified_on: string;

  /**
   * Id of the project.
   */
  project_id: string;

  /**
   * Name of the Pages project. Must begin with a lowercase letter or digit and
   * contain only lowercase letters, digits, and hyphens.
   */
  project_name: string;

  /**
   * Short Id (8 character) of the deployment.
   */
  short_id: string;

  /**
   * Configs for the project source control.
   */
  source: Deployment.Source;

  /**
   * List of past stages.
   */
  stages: Array<Stage>;

  /**
   * The live URL to view this deployment.
   */
  url: string;

  /**
   * Why the deployment was skipped.
   */
  skip_reason?:
    | 'commit_message'
    | 'preview_deployments_disabled'
    | 'production_deployments_disabled'
    | 'path_config'
    | 'branch_config'
    | 'pages_to_workers_conversion'
    | 'superseded_queued_build'
    | null;

  /**
   * Whether the deployment uses functions.
   */
  uses_functions?: boolean | null;
}

export namespace Deployment {
  /**
   * Configs for the project build process.
   */
  export interface BuildConfig {
    /**
     * The classifying tag for analytics.
     */
    web_analytics_tag: string | null;

    /**
     * The auth token for analytics.
     */
    web_analytics_token: string | null;

    /**
     * Enable build caching for the project.
     */
    build_caching?: boolean | null;

    /**
     * Command used to build project.
     */
    build_command?: string | null;

    /**
     * Assets output directory of the build.
     */
    destination_dir?: string | null;

    /**
     * Directory to run the command.
     */
    root_dir?: string | null;
  }

  /**
   * Info about what caused the deployment.
   */
  export interface DeploymentTrigger {
    /**
     * Additional info about the trigger.
     */
    metadata: DeploymentTrigger.Metadata;

    /**
     * What caused the deployment.
     */
    type: 'github:push' | 'ad_hoc' | 'deploy_hook';
  }

  export namespace DeploymentTrigger {
    /**
     * Additional info about the trigger.
     */
    export interface Metadata {
      /**
       * Where the trigger happened.
       */
      branch: string;

      /**
       * Whether the deployment trigger commit was dirty.
       */
      commit_dirty: boolean;

      /**
       * Hash of the deployment trigger commit.
       */
      commit_hash: string;

      /**
       * Message of the deployment trigger commit.
       */
      commit_message: string;
    }
  }

  /**
   * A plaintext environment variable.
   */
  export interface PagesPlainTextEnvVar {
    type: 'plain_text';

    /**
     * Environment variable value.
     */
    value: string;
  }

  /**
   * An encrypted environment variable.
   */
  export interface PagesSecretTextEnvVar {
    type: 'secret_text';

    /**
     * Secret value.
     */
    value: string;
  }

  /**
   * Configs for the project source control.
   */
  export interface Source {
    config: Source.Config;

    /**
     * The source control management provider.
     */
    type: 'github' | 'gitlab';
  }

  export namespace Source {
    export interface Config {
      /**
       * @deprecated Use `production_deployments_enabled` and
       * `preview_deployment_setting` for more granular control.
       */
      deployments_enabled: boolean;

      /**
       * The owner of the repository.
       */
      owner: string;

      /**
       * The owner ID of the repository.
       */
      owner_id: string;

      /**
       * A list of paths that should be excluded from triggering a preview deployment.
       * Wildcard syntax (`*`) is supported.
       */
      path_excludes: Array<string>;

      /**
       * A list of paths that should be watched to trigger a preview deployment. Wildcard
       * syntax (`*`) is supported.
       */
      path_includes: Array<string>;

      /**
       * Whether to enable PR comments.
       */
      pr_comments_enabled: boolean;

      /**
       * A list of branches that should not trigger a preview deployment. Wildcard syntax
       * (`*`) is supported. Must be used with `preview_deployment_setting` set to
       * `custom`.
       */
      preview_branch_excludes: Array<string>;

      /**
       * A list of branches that should trigger a preview deployment. Wildcard syntax
       * (`*`) is supported. Must be used with `preview_deployment_setting` set to
       * `custom`.
       */
      preview_branch_includes: Array<string>;

      /**
       * Controls whether commits to preview branches trigger a preview deployment.
       */
      preview_deployment_setting: 'all' | 'none' | 'custom';

      /**
       * The production branch of the repository.
       */
      production_branch: string;

      /**
       * Whether to trigger a production deployment on commits to the production branch.
       */
      production_deployments_enabled: boolean;

      /**
       * The ID of the repository.
       */
      repo_id: string;

      /**
       * The name of the repository.
       */
      repo_name: string;
    }
  }
}

export interface Project {
  /**
   * ID of the project.
   */
  id: string;

  /**
   * Most recent production deployment of the project.
   */
  canonical_deployment: Deployment | null;

  /**
   * When the project was created.
   */
  created_on: string;

  /**
   * Configs for deployments in a project.
   */
  deployment_configs: Project.DeploymentConfigs;

  /**
   * Framework the project is using.
   */
  framework: string;

  /**
   * Version of the framework the project is using.
   */
  framework_version: string;

  /**
   * Most recent deployment of the project.
   */
  latest_deployment: Deployment | null;

  /**
   * Name of the Pages project. Must begin with a lowercase letter or digit and
   * contain only lowercase letters, digits, and hyphens.
   */
  name: string;

  /**
   * Name of the preview script.
   */
  preview_script_name: string;

  /**
   * Production branch of the project. Used to identify production deployments.
   */
  production_branch: string;

  /**
   * Name of the production script.
   */
  production_script_name: string;

  /**
   * Whether the project uses functions.
   */
  uses_functions: boolean | null;

  /**
   * Configs for the project build process.
   */
  build_config?: Project.BuildConfig;

  /**
   * Present when the project is set to a retired build image major version and its
   * builds have been moved to a newer one. `build_image_major_version` in
   * `deployment_configs` then reports the version the builds run on.
   */
  build_image_auto_upgrade?: Project.BuildImageAutoUpgrade;

  /**
   * A list of associated custom domains for the project.
   */
  domains?: Array<string>;

  /**
   * Configs for the project source control.
   */
  source?: Project.Source;

  /**
   * The Cloudflare subdomain associated with the project.
   */
  subdomain?: string;
}

export namespace Project {
  /**
   * Configs for deployments in a project.
   */
  export interface DeploymentConfigs {
    /**
     * Configs for preview deploys.
     */
    preview: DeploymentConfigs.Preview;

    /**
     * Configs for production deploys.
     */
    production: DeploymentConfigs.Production;
  }

  export namespace DeploymentConfigs {
    /**
     * Configs for preview deploys.
     */
    export interface Preview {
      /**
       * Whether to always use the latest compatibility date for Pages Functions.
       */
      always_use_latest_compatibility_date: boolean;

      /**
       * The major version of the build image to use for Pages Functions. Version 1 is
       * retired and its projects are moved to version 3. Once a project's builds have
       * been moved, this is the version the builds run on and `build_image_auto_upgrade`
       * is set on the project.
       */
      build_image_major_version: number;

      /**
       * Compatibility date used for Pages Functions.
       */
      compatibility_date: string;

      /**
       * Compatibility flags used for Pages Functions.
       */
      compatibility_flags: Array<string>;

      /**
       * Environment variables used for builds and Pages Functions.
       */
      env_vars: {
        [key: string]: Preview.PagesPlainTextEnvVar | null | Preview.PagesSecretTextEnvVar | null;
      } | null;

      /**
       * Whether to fail open when the deployment config cannot be applied.
       */
      fail_open: boolean;

      /**
       * @deprecated All new projects now use the Standard usage model.
       */
      usage_model: 'standard' | 'bundled' | 'unbound';

      /**
       * Constellation bindings used for Pages Functions.
       */
      ai_bindings?: { [key: string]: Preview.AIBindings };

      /**
       * Analytics Engine bindings used for Pages Functions.
       */
      analytics_engine_datasets?: { [key: string]: Preview.AnalyticsEngineDatasets };

      /**
       * Browser bindings used for Pages Functions.
       */
      browsers?: { [key: string]: Preview.Browsers | null };

      /**
       * D1 databases used for Pages Functions.
       */
      d1_databases?: { [key: string]: Preview.D1Databases };

      /**
       * Durable Object namespaces used for Pages Functions.
       */
      durable_object_namespaces?: { [key: string]: Preview.DurableObjectNamespaces };

      /**
       * Hyperdrive bindings used for Pages Functions.
       */
      hyperdrive_bindings?: { [key: string]: Preview.HyperdriveBindings };

      /**
       * KV namespaces used for Pages Functions.
       */
      kv_namespaces?: { [key: string]: Preview.KVNamespaces };

      /**
       * Limits for Pages Functions.
       */
      limits?: Preview.Limits;

      /**
       * mTLS bindings used for Pages Functions.
       */
      mtls_certificates?: { [key: string]: Preview.MTLSCertificates };

      /**
       * Placement setting used for Pages Functions.
       */
      placement?: Preview.Placement;

      /**
       * Queue Producer bindings used for Pages Functions.
       */
      queue_producers?: { [key: string]: Preview.QueueProducers };

      /**
       * R2 buckets used for Pages Functions.
       */
      r2_buckets?: { [key: string]: Preview.R2Buckets };

      /**
       * Services used for Pages Functions.
       */
      services?: { [key: string]: Preview.Services };

      /**
       * Vectorize bindings used for Pages Functions.
       */
      vectorize_bindings?: { [key: string]: Preview.VectorizeBindings };

      /**
       * Hash of the Wrangler configuration used for the deployment.
       */
      wrangler_config_hash?: string;
    }

    export namespace Preview {
      /**
       * A plaintext environment variable.
       */
      export interface PagesPlainTextEnvVar {
        type: 'plain_text';

        /**
         * Environment variable value.
         */
        value: string;
      }

      /**
       * An encrypted environment variable.
       */
      export interface PagesSecretTextEnvVar {
        type: 'secret_text';

        /**
         * Secret value.
         */
        value: string;
      }

      /**
       * AI binding.
       */
      export interface AIBindings {
        project_id: string;
      }

      /**
       * Analytics Engine binding.
       */
      export interface AnalyticsEngineDatasets {
        /**
         * Name of the dataset.
         */
        dataset: string;
      }

      /**
       * Browser binding.
       */
      export interface Browsers {}

      /**
       * D1 binding.
       */
      export interface D1Databases {
        /**
         * UUID of the D1 database.
         */
        id: string;
      }

      /**
       * Durable Object binding.
       */
      export interface DurableObjectNamespaces {
        /**
         * ID of the Durable Object namespace.
         */
        namespace_id: string;
      }

      /**
       * Hyperdrive binding.
       */
      export interface HyperdriveBindings {
        id: string;
      }

      /**
       * KV namespace binding.
       */
      export interface KVNamespaces {
        /**
         * ID of the KV namespace.
         */
        namespace_id: string;
      }

      /**
       * Limits for Pages Functions.
       */
      export interface Limits {
        /**
         * CPU time limit in milliseconds.
         */
        cpu_ms: number;
      }

      /**
       * mTLS binding.
       */
      export interface MTLSCertificates {
        certificate_id: string;
      }

      /**
       * Placement setting used for Pages Functions.
       */
      export interface Placement {
        /**
         * Placement mode.
         */
        mode: string;
      }

      /**
       * Queue Producer binding.
       */
      export interface QueueProducers {
        /**
         * Name of the Queue.
         */
        name: string;
      }

      /**
       * R2 binding.
       */
      export interface R2Buckets {
        /**
         * Name of the R2 bucket.
         */
        name: string;

        /**
         * Jurisdiction of the R2 bucket.
         */
        jurisdiction?: string | null;
      }

      /**
       * Service binding.
       */
      export interface Services {
        /**
         * The Service environment.
         */
        environment: string;

        /**
         * The Service name.
         */
        service: string;

        /**
         * The entrypoint to bind to.
         */
        entrypoint?: string | null;
      }

      /**
       * Vectorize binding.
       */
      export interface VectorizeBindings {
        index_name: string;
      }
    }

    /**
     * Configs for production deploys.
     */
    export interface Production {
      /**
       * Whether to always use the latest compatibility date for Pages Functions.
       */
      always_use_latest_compatibility_date: boolean;

      /**
       * The major version of the build image to use for Pages Functions. Version 1 is
       * retired and its projects are moved to version 3. Once a project's builds have
       * been moved, this is the version the builds run on and `build_image_auto_upgrade`
       * is set on the project.
       */
      build_image_major_version: number;

      /**
       * Compatibility date used for Pages Functions.
       */
      compatibility_date: string;

      /**
       * Compatibility flags used for Pages Functions.
       */
      compatibility_flags: Array<string>;

      /**
       * Environment variables used for builds and Pages Functions.
       */
      env_vars: {
        [key: string]: Production.PagesPlainTextEnvVar | null | Production.PagesSecretTextEnvVar | null;
      } | null;

      /**
       * Whether to fail open when the deployment config cannot be applied.
       */
      fail_open: boolean;

      /**
       * @deprecated All new projects now use the Standard usage model.
       */
      usage_model: 'standard' | 'bundled' | 'unbound';

      /**
       * Constellation bindings used for Pages Functions.
       */
      ai_bindings?: { [key: string]: Production.AIBindings };

      /**
       * Analytics Engine bindings used for Pages Functions.
       */
      analytics_engine_datasets?: { [key: string]: Production.AnalyticsEngineDatasets };

      /**
       * Browser bindings used for Pages Functions.
       */
      browsers?: { [key: string]: Production.Browsers | null };

      /**
       * D1 databases used for Pages Functions.
       */
      d1_databases?: { [key: string]: Production.D1Databases };

      /**
       * Durable Object namespaces used for Pages Functions.
       */
      durable_object_namespaces?: { [key: string]: Production.DurableObjectNamespaces };

      /**
       * Hyperdrive bindings used for Pages Functions.
       */
      hyperdrive_bindings?: { [key: string]: Production.HyperdriveBindings };

      /**
       * KV namespaces used for Pages Functions.
       */
      kv_namespaces?: { [key: string]: Production.KVNamespaces };

      /**
       * Limits for Pages Functions.
       */
      limits?: Production.Limits;

      /**
       * mTLS bindings used for Pages Functions.
       */
      mtls_certificates?: { [key: string]: Production.MTLSCertificates };

      /**
       * Placement setting used for Pages Functions.
       */
      placement?: Production.Placement;

      /**
       * Queue Producer bindings used for Pages Functions.
       */
      queue_producers?: { [key: string]: Production.QueueProducers };

      /**
       * R2 buckets used for Pages Functions.
       */
      r2_buckets?: { [key: string]: Production.R2Buckets };

      /**
       * Services used for Pages Functions.
       */
      services?: { [key: string]: Production.Services };

      /**
       * Vectorize bindings used for Pages Functions.
       */
      vectorize_bindings?: { [key: string]: Production.VectorizeBindings };

      /**
       * Hash of the Wrangler configuration used for the deployment.
       */
      wrangler_config_hash?: string;
    }

    export namespace Production {
      /**
       * A plaintext environment variable.
       */
      export interface PagesPlainTextEnvVar {
        type: 'plain_text';

        /**
         * Environment variable value.
         */
        value: string;
      }

      /**
       * An encrypted environment variable.
       */
      export interface PagesSecretTextEnvVar {
        type: 'secret_text';

        /**
         * Secret value.
         */
        value: string;
      }

      /**
       * AI binding.
       */
      export interface AIBindings {
        project_id: string;
      }

      /**
       * Analytics Engine binding.
       */
      export interface AnalyticsEngineDatasets {
        /**
         * Name of the dataset.
         */
        dataset: string;
      }

      /**
       * Browser binding.
       */
      export interface Browsers {}

      /**
       * D1 binding.
       */
      export interface D1Databases {
        /**
         * UUID of the D1 database.
         */
        id: string;
      }

      /**
       * Durable Object binding.
       */
      export interface DurableObjectNamespaces {
        /**
         * ID of the Durable Object namespace.
         */
        namespace_id: string;
      }

      /**
       * Hyperdrive binding.
       */
      export interface HyperdriveBindings {
        id: string;
      }

      /**
       * KV namespace binding.
       */
      export interface KVNamespaces {
        /**
         * ID of the KV namespace.
         */
        namespace_id: string;
      }

      /**
       * Limits for Pages Functions.
       */
      export interface Limits {
        /**
         * CPU time limit in milliseconds.
         */
        cpu_ms: number;
      }

      /**
       * mTLS binding.
       */
      export interface MTLSCertificates {
        certificate_id: string;
      }

      /**
       * Placement setting used for Pages Functions.
       */
      export interface Placement {
        /**
         * Placement mode.
         */
        mode: string;
      }

      /**
       * Queue Producer binding.
       */
      export interface QueueProducers {
        /**
         * Name of the Queue.
         */
        name: string;
      }

      /**
       * R2 binding.
       */
      export interface R2Buckets {
        /**
         * Name of the R2 bucket.
         */
        name: string;

        /**
         * Jurisdiction of the R2 bucket.
         */
        jurisdiction?: string | null;
      }

      /**
       * Service binding.
       */
      export interface Services {
        /**
         * The Service environment.
         */
        environment: string;

        /**
         * The Service name.
         */
        service: string;

        /**
         * The entrypoint to bind to.
         */
        entrypoint?: string | null;
      }

      /**
       * Vectorize binding.
       */
      export interface VectorizeBindings {
        index_name: string;
      }
    }
  }

  /**
   * Configs for the project build process.
   */
  export interface BuildConfig {
    /**
     * The classifying tag for analytics.
     */
    web_analytics_tag: string | null;

    /**
     * The auth token for analytics.
     */
    web_analytics_token: string | null;

    /**
     * Enable build caching for the project.
     */
    build_caching?: boolean | null;

    /**
     * Command used to build project.
     */
    build_command?: string | null;

    /**
     * Assets output directory of the build.
     */
    destination_dir?: string | null;

    /**
     * Directory to run the command.
     */
    root_dir?: string | null;
  }

  /**
   * Present when the project is set to a retired build image major version and its
   * builds have been moved to a newer one. `build_image_major_version` in
   * `deployment_configs` then reports the version the builds run on.
   */
  export interface BuildImageAutoUpgrade {
    /**
     * The retired build image major version the project is set to.
     */
    from_version: number;

    /**
     * The build image major version the project's builds run on.
     */
    to_version: number;
  }

  /**
   * Configs for the project source control.
   */
  export interface Source {
    config: Source.Config;

    /**
     * The source control management provider.
     */
    type: 'github' | 'gitlab';
  }

  export namespace Source {
    export interface Config {
      /**
       * @deprecated Use `production_deployments_enabled` and
       * `preview_deployment_setting` for more granular control.
       */
      deployments_enabled: boolean;

      /**
       * The owner of the repository.
       */
      owner: string;

      /**
       * The owner ID of the repository.
       */
      owner_id: string;

      /**
       * A list of paths that should be excluded from triggering a preview deployment.
       * Wildcard syntax (`*`) is supported.
       */
      path_excludes: Array<string>;

      /**
       * A list of paths that should be watched to trigger a preview deployment. Wildcard
       * syntax (`*`) is supported.
       */
      path_includes: Array<string>;

      /**
       * Whether to enable PR comments.
       */
      pr_comments_enabled: boolean;

      /**
       * A list of branches that should not trigger a preview deployment. Wildcard syntax
       * (`*`) is supported. Must be used with `preview_deployment_setting` set to
       * `custom`.
       */
      preview_branch_excludes: Array<string>;

      /**
       * A list of branches that should trigger a preview deployment. Wildcard syntax
       * (`*`) is supported. Must be used with `preview_deployment_setting` set to
       * `custom`.
       */
      preview_branch_includes: Array<string>;

      /**
       * Controls whether commits to preview branches trigger a preview deployment.
       */
      preview_deployment_setting: 'all' | 'none' | 'custom';

      /**
       * The production branch of the repository.
       */
      production_branch: string;

      /**
       * Whether to trigger a production deployment on commits to the production branch.
       */
      production_deployments_enabled: boolean;

      /**
       * The ID of the repository.
       */
      repo_id: string;

      /**
       * The name of the repository.
       */
      repo_name: string;
    }
  }
}

/**
 * The status of the deployment.
 */
export interface Stage {
  /**
   * When the stage ended.
   */
  ended_on: string | null;

  /**
   * The current build stage.
   */
  name: 'queued' | 'initialize' | 'clone_repo' | 'build' | 'deploy';

  /**
   * When the stage started.
   */
  started_on: string | null;

  /**
   * State of the current stage.
   */
  status: 'success' | 'idle' | 'active' | 'failure' | 'canceled' | 'skipped';
}

export type ProjectDeleteResponse = unknown;

export interface ProjectGetUploadTokenResponse {
  /**
   * Short-lived JWT used to authenticate Pages Direct Upload asset operations.
   */
  jwt: string;
}

export type ProjectPurgeBuildCacheResponse = unknown;

export interface ProjectCreateParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;

  /**
   * Body param: Name for the Pages project. Must begin with a lowercase letter or
   * digit and contain only lowercase letters, digits, and hyphens.
   */
  name: string;

  /**
   * Body param: Production branch of the project. Used to identify production
   * deployments.
   */
  production_branch: string;

  /**
   * Body param: Configs for the project build process.
   */
  build_config?: ProjectCreateParams.BuildConfig;

  /**
   * Body param: Configs for deployments in a project.
   */
  deployment_configs?: ProjectCreateParams.DeploymentConfigs;

  /**
   * Body param: Configs for the project source control.
   */
  source?: ProjectCreateParams.Source;
}

export namespace ProjectCreateParams {
  /**
   * Configs for the project build process.
   */
  export interface BuildConfig {
    /**
     * Enable build caching for the project.
     */
    build_caching?: boolean;

    /**
     * Command used to build project.
     */
    build_command?: string;

    /**
     * Output directory of the build.
     */
    destination_dir?: string;

    /**
     * Directory to run the command.
     */
    root_dir?: string;

    /**
     * The classifying tag for analytics.
     */
    web_analytics_tag?: string | null;

    /**
     * The auth token for analytics.
     */
    web_analytics_token?: string | null;
  }

  /**
   * Configs for deployments in a project.
   */
  export interface DeploymentConfigs {
    /**
     * Configs for preview deploys.
     */
    preview?: DeploymentConfigs.Preview;

    /**
     * Configs for production deploys.
     */
    production?: DeploymentConfigs.Production;
  }

  export namespace DeploymentConfigs {
    /**
     * Configs for preview deploys.
     */
    export interface Preview {
      /**
       * Constellation bindings used for Pages Functions.
       */
      ai_bindings?: { [key: string]: Preview.AIBindings | null };

      /**
       * Whether to always use the latest compatibility date for Pages Functions.
       */
      always_use_latest_compatibility_date?: boolean;

      /**
       * Analytics Engine bindings used for Pages Functions.
       */
      analytics_engine_datasets?: { [key: string]: Preview.AnalyticsEngineDatasets | null };

      /**
       * Browser bindings used for Pages Functions.
       */
      browsers?: { [key: string]: Preview.Browsers | null };

      /**
       * The major version of the build image to use for Pages Functions. Version 1 is
       * retired and its projects are moved to version 3. Once a project's builds have
       * been moved, a request that sets version 1 is rejected.
       */
      build_image_major_version?: number;

      /**
       * Compatibility date used for Pages Functions.
       */
      compatibility_date?: string;

      /**
       * Compatibility flags used for Pages Functions.
       */
      compatibility_flags?: Array<string>;

      /**
       * D1 databases used for Pages Functions.
       */
      d1_databases?: { [key: string]: Preview.D1Databases | null };

      /**
       * Durable Object namespaces used for Pages Functions.
       */
      durable_object_namespaces?: { [key: string]: Preview.DurableObjectNamespaces | null };

      /**
       * Environment variables used for builds and Pages Functions.
       */
      env_vars?: {
        [key: string]: Preview.PagesPlainTextEnvVar | null | Preview.PagesSecretTextEnvVar | null;
      };

      /**
       * Whether to fail open when the deployment config cannot be applied.
       */
      fail_open?: boolean;

      /**
       * Hyperdrive bindings used for Pages Functions.
       */
      hyperdrive_bindings?: { [key: string]: Preview.HyperdriveBindings | null };

      /**
       * KV namespaces used for Pages Functions.
       */
      kv_namespaces?: { [key: string]: Preview.KVNamespaces | null };

      /**
       * Limits for Pages Functions.
       */
      limits?: Preview.Limits;

      /**
       * mTLS bindings used for Pages Functions.
       */
      mtls_certificates?: { [key: string]: Preview.MTLSCertificates | null };

      /**
       * Placement setting used for Pages Functions.
       */
      placement?: Preview.Placement;

      /**
       * Queue Producer bindings used for Pages Functions.
       */
      queue_producers?: { [key: string]: Preview.QueueProducers | null };

      /**
       * R2 buckets used for Pages Functions.
       */
      r2_buckets?: { [key: string]: Preview.R2Buckets | null };

      /**
       * Services used for Pages Functions.
       */
      services?: { [key: string]: Preview.Services | null };

      /**
       * @deprecated All new projects now use the Standard usage model.
       */
      usage_model?: 'standard' | 'bundled' | 'unbound';

      /**
       * Vectorize bindings used for Pages Functions.
       */
      vectorize_bindings?: { [key: string]: Preview.VectorizeBindings | null };

      /**
       * Hash of the Wrangler configuration used for the deployment.
       */
      wrangler_config_hash?: string;
    }

    export namespace Preview {
      /**
       * AI binding.
       */
      export interface AIBindings {
        project_id: string;
      }

      /**
       * Analytics Engine binding.
       */
      export interface AnalyticsEngineDatasets {
        /**
         * Name of the dataset.
         */
        dataset: string;
      }

      /**
       * Browser binding.
       */
      export interface Browsers {}

      /**
       * D1 binding.
       */
      export interface D1Databases {
        /**
         * UUID of the D1 database.
         */
        id: string;
      }

      /**
       * Durable Object binding.
       */
      export interface DurableObjectNamespaces {
        /**
         * ID of the Durable Object namespace.
         */
        namespace_id: string;
      }

      /**
       * A plaintext environment variable.
       */
      export interface PagesPlainTextEnvVar {
        type: 'plain_text';

        /**
         * Environment variable value.
         */
        value: string;
      }

      /**
       * An encrypted environment variable.
       */
      export interface PagesSecretTextEnvVar {
        type: 'secret_text';

        /**
         * Secret value.
         */
        value: string;
      }

      /**
       * Hyperdrive binding.
       */
      export interface HyperdriveBindings {
        id: string;
      }

      /**
       * KV namespace binding.
       */
      export interface KVNamespaces {
        /**
         * ID of the KV namespace.
         */
        namespace_id: string;
      }

      /**
       * Limits for Pages Functions.
       */
      export interface Limits {
        /**
         * CPU time limit in milliseconds.
         */
        cpu_ms: number;
      }

      /**
       * mTLS binding.
       */
      export interface MTLSCertificates {
        certificate_id: string;
      }

      /**
       * Placement setting used for Pages Functions.
       */
      export interface Placement {
        /**
         * Placement mode.
         */
        mode: string;
      }

      /**
       * Queue Producer binding.
       */
      export interface QueueProducers {
        /**
         * Name of the Queue.
         */
        name: string;
      }

      /**
       * R2 binding.
       */
      export interface R2Buckets {
        /**
         * Name of the R2 bucket.
         */
        name: string;

        /**
         * Jurisdiction of the R2 bucket.
         */
        jurisdiction?: string | null;
      }

      /**
       * Service binding.
       */
      export interface Services {
        /**
         * The Service name.
         */
        service: string;

        /**
         * The entrypoint to bind to.
         */
        entrypoint?: string | null;

        /**
         * The Service environment.
         */
        environment?: string;
      }

      /**
       * Vectorize binding.
       */
      export interface VectorizeBindings {
        index_name: string;
      }
    }

    /**
     * Configs for production deploys.
     */
    export interface Production {
      /**
       * Constellation bindings used for Pages Functions.
       */
      ai_bindings?: { [key: string]: Production.AIBindings | null };

      /**
       * Whether to always use the latest compatibility date for Pages Functions.
       */
      always_use_latest_compatibility_date?: boolean;

      /**
       * Analytics Engine bindings used for Pages Functions.
       */
      analytics_engine_datasets?: { [key: string]: Production.AnalyticsEngineDatasets | null };

      /**
       * Browser bindings used for Pages Functions.
       */
      browsers?: { [key: string]: Production.Browsers | null };

      /**
       * The major version of the build image to use for Pages Functions. Version 1 is
       * retired and its projects are moved to version 3. Once a project's builds have
       * been moved, a request that sets version 1 is rejected.
       */
      build_image_major_version?: number;

      /**
       * Compatibility date used for Pages Functions.
       */
      compatibility_date?: string;

      /**
       * Compatibility flags used for Pages Functions.
       */
      compatibility_flags?: Array<string>;

      /**
       * D1 databases used for Pages Functions.
       */
      d1_databases?: { [key: string]: Production.D1Databases | null };

      /**
       * Durable Object namespaces used for Pages Functions.
       */
      durable_object_namespaces?: { [key: string]: Production.DurableObjectNamespaces | null };

      /**
       * Environment variables used for builds and Pages Functions.
       */
      env_vars?: {
        [key: string]: Production.PagesPlainTextEnvVar | null | Production.PagesSecretTextEnvVar | null;
      };

      /**
       * Whether to fail open when the deployment config cannot be applied.
       */
      fail_open?: boolean;

      /**
       * Hyperdrive bindings used for Pages Functions.
       */
      hyperdrive_bindings?: { [key: string]: Production.HyperdriveBindings | null };

      /**
       * KV namespaces used for Pages Functions.
       */
      kv_namespaces?: { [key: string]: Production.KVNamespaces | null };

      /**
       * Limits for Pages Functions.
       */
      limits?: Production.Limits;

      /**
       * mTLS bindings used for Pages Functions.
       */
      mtls_certificates?: { [key: string]: Production.MTLSCertificates | null };

      /**
       * Placement setting used for Pages Functions.
       */
      placement?: Production.Placement;

      /**
       * Queue Producer bindings used for Pages Functions.
       */
      queue_producers?: { [key: string]: Production.QueueProducers | null };

      /**
       * R2 buckets used for Pages Functions.
       */
      r2_buckets?: { [key: string]: Production.R2Buckets | null };

      /**
       * Services used for Pages Functions.
       */
      services?: { [key: string]: Production.Services | null };

      /**
       * @deprecated All new projects now use the Standard usage model.
       */
      usage_model?: 'standard' | 'bundled' | 'unbound';

      /**
       * Vectorize bindings used for Pages Functions.
       */
      vectorize_bindings?: { [key: string]: Production.VectorizeBindings | null };

      /**
       * Hash of the Wrangler configuration used for the deployment.
       */
      wrangler_config_hash?: string;
    }

    export namespace Production {
      /**
       * AI binding.
       */
      export interface AIBindings {
        project_id: string;
      }

      /**
       * Analytics Engine binding.
       */
      export interface AnalyticsEngineDatasets {
        /**
         * Name of the dataset.
         */
        dataset: string;
      }

      /**
       * Browser binding.
       */
      export interface Browsers {}

      /**
       * D1 binding.
       */
      export interface D1Databases {
        /**
         * UUID of the D1 database.
         */
        id: string;
      }

      /**
       * Durable Object binding.
       */
      export interface DurableObjectNamespaces {
        /**
         * ID of the Durable Object namespace.
         */
        namespace_id: string;
      }

      /**
       * A plaintext environment variable.
       */
      export interface PagesPlainTextEnvVar {
        type: 'plain_text';

        /**
         * Environment variable value.
         */
        value: string;
      }

      /**
       * An encrypted environment variable.
       */
      export interface PagesSecretTextEnvVar {
        type: 'secret_text';

        /**
         * Secret value.
         */
        value: string;
      }

      /**
       * Hyperdrive binding.
       */
      export interface HyperdriveBindings {
        id: string;
      }

      /**
       * KV namespace binding.
       */
      export interface KVNamespaces {
        /**
         * ID of the KV namespace.
         */
        namespace_id: string;
      }

      /**
       * Limits for Pages Functions.
       */
      export interface Limits {
        /**
         * CPU time limit in milliseconds.
         */
        cpu_ms: number;
      }

      /**
       * mTLS binding.
       */
      export interface MTLSCertificates {
        certificate_id: string;
      }

      /**
       * Placement setting used for Pages Functions.
       */
      export interface Placement {
        /**
         * Placement mode.
         */
        mode: string;
      }

      /**
       * Queue Producer binding.
       */
      export interface QueueProducers {
        /**
         * Name of the Queue.
         */
        name: string;
      }

      /**
       * R2 binding.
       */
      export interface R2Buckets {
        /**
         * Name of the R2 bucket.
         */
        name: string;

        /**
         * Jurisdiction of the R2 bucket.
         */
        jurisdiction?: string | null;
      }

      /**
       * Service binding.
       */
      export interface Services {
        /**
         * The Service name.
         */
        service: string;

        /**
         * The entrypoint to bind to.
         */
        entrypoint?: string | null;

        /**
         * The Service environment.
         */
        environment?: string;
      }

      /**
       * Vectorize binding.
       */
      export interface VectorizeBindings {
        index_name: string;
      }
    }
  }

  /**
   * Configs for the project source control.
   */
  export interface Source {
    config: Source.Config;

    /**
     * The source control management provider.
     */
    type: 'github' | 'gitlab';
  }

  export namespace Source {
    export interface Config {
      /**
       * @deprecated Use `production_deployments_enabled` and
       * `preview_deployment_setting` for more granular control.
       */
      deployments_enabled?: boolean;

      /**
       * The owner of the repository.
       */
      owner?: string;

      /**
       * The owner ID of the repository.
       */
      owner_id?: string;

      /**
       * A list of paths that should be excluded from triggering a preview deployment.
       * Wildcard syntax (`*`) is supported.
       */
      path_excludes?: Array<string>;

      /**
       * A list of paths that should be watched to trigger a preview deployment. Wildcard
       * syntax (`*`) is supported.
       */
      path_includes?: Array<string>;

      /**
       * Whether to enable PR comments.
       */
      pr_comments_enabled?: boolean;

      /**
       * A list of branches that should not trigger a preview deployment. Wildcard syntax
       * (`*`) is supported. Must be used with `preview_deployment_setting` set to
       * `custom`.
       */
      preview_branch_excludes?: Array<string>;

      /**
       * A list of branches that should trigger a preview deployment. Wildcard syntax
       * (`*`) is supported. Must be used with `preview_deployment_setting` set to
       * `custom`.
       */
      preview_branch_includes?: Array<string>;

      /**
       * Controls whether commits to preview branches trigger a preview deployment.
       */
      preview_deployment_setting?: 'all' | 'none' | 'custom';

      /**
       * The production branch of the repository.
       */
      production_branch?: string;

      /**
       * Whether to trigger a production deployment on commits to the production branch.
       */
      production_deployments_enabled?: boolean;

      /**
       * The ID of the repository.
       */
      repo_id?: string;

      /**
       * The name of the repository.
       */
      repo_name?: string;
    }
  }
}

export interface ProjectListParams extends V4PagePaginationArrayParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;
}

export interface ProjectDeleteParams {
  /**
   * Identifier.
   */
  account_id: string;
}

export interface ProjectEditParams {
  /**
   * Path param: Identifier.
   */
  account_id: string;

  /**
   * Body param: Configs for the project build process.
   */
  build_config?: ProjectEditParams.BuildConfig;

  /**
   * Body param: Configs for deployments in a project.
   */
  deployment_configs?: ProjectEditParams.DeploymentConfigs;

  /**
   * Body param: Name for the Pages project. Must begin with a lowercase letter or
   * digit and contain only lowercase letters, digits, and hyphens.
   */
  name?: string;

  /**
   * Body param: Production branch of the project. Used to identify production
   * deployments.
   */
  production_branch?: string;

  /**
   * Body param: Configs for the project source control.
   */
  source?: ProjectEditParams.Source;
}

export namespace ProjectEditParams {
  /**
   * Configs for the project build process.
   */
  export interface BuildConfig {
    /**
     * Enable build caching for the project.
     */
    build_caching?: boolean;

    /**
     * Command used to build project.
     */
    build_command?: string;

    /**
     * Output directory of the build.
     */
    destination_dir?: string;

    /**
     * Directory to run the command.
     */
    root_dir?: string;

    /**
     * The classifying tag for analytics.
     */
    web_analytics_tag?: string | null;

    /**
     * The auth token for analytics.
     */
    web_analytics_token?: string | null;
  }

  /**
   * Configs for deployments in a project.
   */
  export interface DeploymentConfigs {
    /**
     * Configs for preview deploys.
     */
    preview?: DeploymentConfigs.Preview;

    /**
     * Configs for production deploys.
     */
    production?: DeploymentConfigs.Production;
  }

  export namespace DeploymentConfigs {
    /**
     * Configs for preview deploys.
     */
    export interface Preview {
      /**
       * Constellation bindings used for Pages Functions.
       */
      ai_bindings?: { [key: string]: Preview.AIBindings | null };

      /**
       * Whether to always use the latest compatibility date for Pages Functions.
       */
      always_use_latest_compatibility_date?: boolean;

      /**
       * Analytics Engine bindings used for Pages Functions.
       */
      analytics_engine_datasets?: { [key: string]: Preview.AnalyticsEngineDatasets | null };

      /**
       * Browser bindings used for Pages Functions.
       */
      browsers?: { [key: string]: Preview.Browsers | null };

      /**
       * The major version of the build image to use for Pages Functions. Version 1 is
       * retired and its projects are moved to version 3. Once a project's builds have
       * been moved, a request that sets version 1 is rejected.
       */
      build_image_major_version?: number;

      /**
       * Compatibility date used for Pages Functions.
       */
      compatibility_date?: string;

      /**
       * Compatibility flags used for Pages Functions.
       */
      compatibility_flags?: Array<string>;

      /**
       * D1 databases used for Pages Functions.
       */
      d1_databases?: { [key: string]: Preview.D1Databases | null };

      /**
       * Durable Object namespaces used for Pages Functions.
       */
      durable_object_namespaces?: { [key: string]: Preview.DurableObjectNamespaces | null };

      /**
       * Environment variables used for builds and Pages Functions.
       */
      env_vars?: {
        [key: string]: Preview.PagesPlainTextEnvVar | null | Preview.PagesSecretTextEnvVar | null;
      };

      /**
       * Whether to fail open when the deployment config cannot be applied.
       */
      fail_open?: boolean;

      /**
       * Hyperdrive bindings used for Pages Functions.
       */
      hyperdrive_bindings?: { [key: string]: Preview.HyperdriveBindings | null };

      /**
       * KV namespaces used for Pages Functions.
       */
      kv_namespaces?: { [key: string]: Preview.KVNamespaces | null };

      /**
       * Limits for Pages Functions.
       */
      limits?: Preview.Limits;

      /**
       * mTLS bindings used for Pages Functions.
       */
      mtls_certificates?: { [key: string]: Preview.MTLSCertificates | null };

      /**
       * Placement setting used for Pages Functions.
       */
      placement?: Preview.Placement;

      /**
       * Queue Producer bindings used for Pages Functions.
       */
      queue_producers?: { [key: string]: Preview.QueueProducers | null };

      /**
       * R2 buckets used for Pages Functions.
       */
      r2_buckets?: { [key: string]: Preview.R2Buckets | null };

      /**
       * Services used for Pages Functions.
       */
      services?: { [key: string]: Preview.Services | null };

      /**
       * @deprecated All new projects now use the Standard usage model.
       */
      usage_model?: 'standard' | 'bundled' | 'unbound';

      /**
       * Vectorize bindings used for Pages Functions.
       */
      vectorize_bindings?: { [key: string]: Preview.VectorizeBindings | null };

      /**
       * Hash of the Wrangler configuration used for the deployment.
       */
      wrangler_config_hash?: string;
    }

    export namespace Preview {
      /**
       * AI binding.
       */
      export interface AIBindings {
        project_id: string;
      }

      /**
       * Analytics Engine binding.
       */
      export interface AnalyticsEngineDatasets {
        /**
         * Name of the dataset.
         */
        dataset: string;
      }

      /**
       * Browser binding.
       */
      export interface Browsers {}

      /**
       * D1 binding.
       */
      export interface D1Databases {
        /**
         * UUID of the D1 database.
         */
        id: string;
      }

      /**
       * Durable Object binding.
       */
      export interface DurableObjectNamespaces {
        /**
         * ID of the Durable Object namespace.
         */
        namespace_id: string;
      }

      /**
       * A plaintext environment variable.
       */
      export interface PagesPlainTextEnvVar {
        type: 'plain_text';

        /**
         * Environment variable value.
         */
        value: string;
      }

      /**
       * An encrypted environment variable.
       */
      export interface PagesSecretTextEnvVar {
        type: 'secret_text';

        /**
         * Secret value.
         */
        value: string;
      }

      /**
       * Hyperdrive binding.
       */
      export interface HyperdriveBindings {
        id: string;
      }

      /**
       * KV namespace binding.
       */
      export interface KVNamespaces {
        /**
         * ID of the KV namespace.
         */
        namespace_id: string;
      }

      /**
       * Limits for Pages Functions.
       */
      export interface Limits {
        /**
         * CPU time limit in milliseconds.
         */
        cpu_ms: number;
      }

      /**
       * mTLS binding.
       */
      export interface MTLSCertificates {
        certificate_id: string;
      }

      /**
       * Placement setting used for Pages Functions.
       */
      export interface Placement {
        /**
         * Placement mode.
         */
        mode: string;
      }

      /**
       * Queue Producer binding.
       */
      export interface QueueProducers {
        /**
         * Name of the Queue.
         */
        name: string;
      }

      /**
       * R2 binding.
       */
      export interface R2Buckets {
        /**
         * Name of the R2 bucket.
         */
        name: string;

        /**
         * Jurisdiction of the R2 bucket.
         */
        jurisdiction?: string | null;
      }

      /**
       * Service binding.
       */
      export interface Services {
        /**
         * The Service name.
         */
        service: string;

        /**
         * The entrypoint to bind to.
         */
        entrypoint?: string | null;

        /**
         * The Service environment.
         */
        environment?: string;
      }

      /**
       * Vectorize binding.
       */
      export interface VectorizeBindings {
        index_name: string;
      }
    }

    /**
     * Configs for production deploys.
     */
    export interface Production {
      /**
       * Constellation bindings used for Pages Functions.
       */
      ai_bindings?: { [key: string]: Production.AIBindings | null };

      /**
       * Whether to always use the latest compatibility date for Pages Functions.
       */
      always_use_latest_compatibility_date?: boolean;

      /**
       * Analytics Engine bindings used for Pages Functions.
       */
      analytics_engine_datasets?: { [key: string]: Production.AnalyticsEngineDatasets | null };

      /**
       * Browser bindings used for Pages Functions.
       */
      browsers?: { [key: string]: Production.Browsers | null };

      /**
       * The major version of the build image to use for Pages Functions. Version 1 is
       * retired and its projects are moved to version 3. Once a project's builds have
       * been moved, a request that sets version 1 is rejected.
       */
      build_image_major_version?: number;

      /**
       * Compatibility date used for Pages Functions.
       */
      compatibility_date?: string;

      /**
       * Compatibility flags used for Pages Functions.
       */
      compatibility_flags?: Array<string>;

      /**
       * D1 databases used for Pages Functions.
       */
      d1_databases?: { [key: string]: Production.D1Databases | null };

      /**
       * Durable Object namespaces used for Pages Functions.
       */
      durable_object_namespaces?: { [key: string]: Production.DurableObjectNamespaces | null };

      /**
       * Environment variables used for builds and Pages Functions.
       */
      env_vars?: {
        [key: string]: Production.PagesPlainTextEnvVar | null | Production.PagesSecretTextEnvVar | null;
      };

      /**
       * Whether to fail open when the deployment config cannot be applied.
       */
      fail_open?: boolean;

      /**
       * Hyperdrive bindings used for Pages Functions.
       */
      hyperdrive_bindings?: { [key: string]: Production.HyperdriveBindings | null };

      /**
       * KV namespaces used for Pages Functions.
       */
      kv_namespaces?: { [key: string]: Production.KVNamespaces | null };

      /**
       * Limits for Pages Functions.
       */
      limits?: Production.Limits;

      /**
       * mTLS bindings used for Pages Functions.
       */
      mtls_certificates?: { [key: string]: Production.MTLSCertificates | null };

      /**
       * Placement setting used for Pages Functions.
       */
      placement?: Production.Placement;

      /**
       * Queue Producer bindings used for Pages Functions.
       */
      queue_producers?: { [key: string]: Production.QueueProducers | null };

      /**
       * R2 buckets used for Pages Functions.
       */
      r2_buckets?: { [key: string]: Production.R2Buckets | null };

      /**
       * Services used for Pages Functions.
       */
      services?: { [key: string]: Production.Services | null };

      /**
       * @deprecated All new projects now use the Standard usage model.
       */
      usage_model?: 'standard' | 'bundled' | 'unbound';

      /**
       * Vectorize bindings used for Pages Functions.
       */
      vectorize_bindings?: { [key: string]: Production.VectorizeBindings | null };

      /**
       * Hash of the Wrangler configuration used for the deployment.
       */
      wrangler_config_hash?: string;
    }

    export namespace Production {
      /**
       * AI binding.
       */
      export interface AIBindings {
        project_id: string;
      }

      /**
       * Analytics Engine binding.
       */
      export interface AnalyticsEngineDatasets {
        /**
         * Name of the dataset.
         */
        dataset: string;
      }

      /**
       * Browser binding.
       */
      export interface Browsers {}

      /**
       * D1 binding.
       */
      export interface D1Databases {
        /**
         * UUID of the D1 database.
         */
        id: string;
      }

      /**
       * Durable Object binding.
       */
      export interface DurableObjectNamespaces {
        /**
         * ID of the Durable Object namespace.
         */
        namespace_id: string;
      }

      /**
       * A plaintext environment variable.
       */
      export interface PagesPlainTextEnvVar {
        type: 'plain_text';

        /**
         * Environment variable value.
         */
        value: string;
      }

      /**
       * An encrypted environment variable.
       */
      export interface PagesSecretTextEnvVar {
        type: 'secret_text';

        /**
         * Secret value.
         */
        value: string;
      }

      /**
       * Hyperdrive binding.
       */
      export interface HyperdriveBindings {
        id: string;
      }

      /**
       * KV namespace binding.
       */
      export interface KVNamespaces {
        /**
         * ID of the KV namespace.
         */
        namespace_id: string;
      }

      /**
       * Limits for Pages Functions.
       */
      export interface Limits {
        /**
         * CPU time limit in milliseconds.
         */
        cpu_ms: number;
      }

      /**
       * mTLS binding.
       */
      export interface MTLSCertificates {
        certificate_id: string;
      }

      /**
       * Placement setting used for Pages Functions.
       */
      export interface Placement {
        /**
         * Placement mode.
         */
        mode: string;
      }

      /**
       * Queue Producer binding.
       */
      export interface QueueProducers {
        /**
         * Name of the Queue.
         */
        name: string;
      }

      /**
       * R2 binding.
       */
      export interface R2Buckets {
        /**
         * Name of the R2 bucket.
         */
        name: string;

        /**
         * Jurisdiction of the R2 bucket.
         */
        jurisdiction?: string | null;
      }

      /**
       * Service binding.
       */
      export interface Services {
        /**
         * The Service name.
         */
        service: string;

        /**
         * The entrypoint to bind to.
         */
        entrypoint?: string | null;

        /**
         * The Service environment.
         */
        environment?: string;
      }

      /**
       * Vectorize binding.
       */
      export interface VectorizeBindings {
        index_name: string;
      }
    }
  }

  /**
   * Configs for the project source control.
   */
  export interface Source {
    config: Source.Config;

    /**
     * The source control management provider.
     */
    type: 'github' | 'gitlab';
  }

  export namespace Source {
    export interface Config {
      /**
       * @deprecated Use `production_deployments_enabled` and
       * `preview_deployment_setting` for more granular control.
       */
      deployments_enabled?: boolean;

      /**
       * The owner of the repository.
       */
      owner?: string;

      /**
       * The owner ID of the repository.
       */
      owner_id?: string;

      /**
       * A list of paths that should be excluded from triggering a preview deployment.
       * Wildcard syntax (`*`) is supported.
       */
      path_excludes?: Array<string>;

      /**
       * A list of paths that should be watched to trigger a preview deployment. Wildcard
       * syntax (`*`) is supported.
       */
      path_includes?: Array<string>;

      /**
       * Whether to enable PR comments.
       */
      pr_comments_enabled?: boolean;

      /**
       * A list of branches that should not trigger a preview deployment. Wildcard syntax
       * (`*`) is supported. Must be used with `preview_deployment_setting` set to
       * `custom`.
       */
      preview_branch_excludes?: Array<string>;

      /**
       * A list of branches that should trigger a preview deployment. Wildcard syntax
       * (`*`) is supported. Must be used with `preview_deployment_setting` set to
       * `custom`.
       */
      preview_branch_includes?: Array<string>;

      /**
       * Controls whether commits to preview branches trigger a preview deployment.
       */
      preview_deployment_setting?: 'all' | 'none' | 'custom';

      /**
       * The production branch of the repository.
       */
      production_branch?: string;

      /**
       * Whether to trigger a production deployment on commits to the production branch.
       */
      production_deployments_enabled?: boolean;

      /**
       * The ID of the repository.
       */
      repo_id?: string;

      /**
       * The name of the repository.
       */
      repo_name?: string;
    }
  }
}

export interface ProjectGetParams {
  /**
   * Identifier.
   */
  account_id: string;
}

export interface ProjectGetUploadTokenParams {
  /**
   * Identifier.
   */
  account_id: string;
}

export interface ProjectPurgeBuildCacheParams {
  /**
   * Identifier.
   */
  account_id: string;
}

Projects.Deployments = Deployments;
Projects.BaseDeployments = BaseDeployments;
Projects.Domains = Domains;
Projects.BaseDomains = BaseDomains;

export declare namespace Projects {
  export {
    type Deployment as Deployment,
    type Project as Project,
    type Stage as Stage,
    type ProjectDeleteResponse as ProjectDeleteResponse,
    type ProjectGetUploadTokenResponse as ProjectGetUploadTokenResponse,
    type ProjectPurgeBuildCacheResponse as ProjectPurgeBuildCacheResponse,
    type ProjectsV4PagePaginationArray as ProjectsV4PagePaginationArray,
    type ProjectCreateParams as ProjectCreateParams,
    type ProjectListParams as ProjectListParams,
    type ProjectDeleteParams as ProjectDeleteParams,
    type ProjectEditParams as ProjectEditParams,
    type ProjectGetParams as ProjectGetParams,
    type ProjectGetUploadTokenParams as ProjectGetUploadTokenParams,
    type ProjectPurgeBuildCacheParams as ProjectPurgeBuildCacheParams,
  };

  export {
    Deployments as Deployments,
    BaseDeployments as BaseDeployments,
    type DeploymentDeleteResponse as DeploymentDeleteResponse,
    type DeploymentCreateParams as DeploymentCreateParams,
    type DeploymentListParams as DeploymentListParams,
    type DeploymentDeleteParams as DeploymentDeleteParams,
    type DeploymentGetParams as DeploymentGetParams,
    type DeploymentRetryParams as DeploymentRetryParams,
    type DeploymentRollbackParams as DeploymentRollbackParams,
  };

  export {
    Domains as Domains,
    BaseDomains as BaseDomains,
    type DomainCreateResponse as DomainCreateResponse,
    type DomainListResponse as DomainListResponse,
    type DomainDeleteResponse as DomainDeleteResponse,
    type DomainEditResponse as DomainEditResponse,
    type DomainGetResponse as DomainGetResponse,
    type DomainListResponsesV4PagePaginationArray as DomainListResponsesV4PagePaginationArray,
    type DomainCreateParams as DomainCreateParams,
    type DomainListParams as DomainListParams,
    type DomainDeleteParams as DomainDeleteParams,
    type DomainEditParams as DomainEditParams,
    type DomainGetParams as DomainGetParams,
  };
}
