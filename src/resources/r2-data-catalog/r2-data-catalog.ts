// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as CredentialsAPI from './credentials';
import {
  BaseCredentials,
  CredentialCreateParams,
  CredentialCreateResponse,
  Credentials,
} from './credentials';
import * as MaintenanceConfigsAPI from './maintenance-configs';
import {
  BaseMaintenanceConfigs,
  MaintenanceConfigGetParams,
  MaintenanceConfigGetResponse,
  MaintenanceConfigUpdateParams,
  MaintenanceConfigUpdateResponse,
  MaintenanceConfigs,
} from './maintenance-configs';
import * as NamespacesAPI from './namespaces/namespaces';
import {
  BaseNamespaces,
  NamespaceListParams,
  NamespaceListResponse,
  Namespaces,
} from './namespaces/namespaces';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseR2DataCatalog extends APIResource {
  static override readonly _key: readonly ['r2DataCatalog'] = Object.freeze(['r2DataCatalog'] as const);

  /**
   * Returns a list of R2 buckets that have been enabled as Apache Iceberg catalogs
   * for the specified account. Each catalog represents an R2 bucket configured to
   * store Iceberg metadata and data files.
   *
   * @deprecated Use `GET /accounts/{account_id}/basin-catalog` instead.
   */
  list(params: R2DataCatalogListParams, options?: RequestOptions): APIPromise<R2DataCatalogListResponse> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/r2-catalog`, options) as APIPromise<{
        result: R2DataCatalogListResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Removes the catalog from the control plane without deleting R2 bucket objects.
   * Set force=true to remove catalog namespaces, tables, views, and maintenance
   * metadata. Force deletion is limited to a configured catalog object count.
   *
   * @deprecated Use `POST /accounts/{account_id}/basin-catalog/{bucket_name}/delete` instead.
   */
  delete(bucketName: string, params: R2DataCatalogDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { account_id, force } = params;
    return this._client.post(path`/accounts/${account_id}/r2-catalog/${bucketName}/delete`, {
      query: { force },
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Disable an R2 bucket as a catalog. This operation deactivates the catalog but
   * preserves existing metadata and data files. The catalog can be re-enabled later.
   *
   * @deprecated Use `POST /accounts/{account_id}/basin-catalog/{bucket_name}/disable` instead.
   */
  disable(
    bucketName: string,
    params: R2DataCatalogDisableParams,
    options?: RequestOptions,
  ): APIPromise<void> {
    const { account_id } = params;
    return this._client.post(path`/accounts/${account_id}/r2-catalog/${bucketName}/disable`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Enable an R2 bucket as an Apache Iceberg catalog. This operation creates the
   * necessary catalog infrastructure and activates the bucket for storing Iceberg
   * metadata and data files.
   *
   * @deprecated Use `POST /accounts/{account_id}/basin-catalog/{bucket_name}/enable` instead.
   */
  enable(
    bucketName: string,
    params: R2DataCatalogEnableParams,
    options?: RequestOptions,
  ): APIPromise<R2DataCatalogEnableResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/r2-catalog/${bucketName}/enable`, {
        body,
        ...options,
      }) as APIPromise<{ result: R2DataCatalogEnableResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieve detailed information about a specific R2 catalog by bucket name.
   * Returns catalog status, maintenance configuration, and credential status.
   *
   * @deprecated Use `GET /accounts/{account_id}/basin-catalog/{bucket_name}` instead.
   */
  get(
    bucketName: string,
    params: R2DataCatalogGetParams,
    options?: RequestOptions,
  ): APIPromise<R2DataCatalogGetResponse> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/r2-catalog/${bucketName}`, options) as APIPromise<{
        result: R2DataCatalogGetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class R2DataCatalog extends BaseR2DataCatalog {
  maintenanceConfigs: MaintenanceConfigsAPI.MaintenanceConfigs = new MaintenanceConfigsAPI.MaintenanceConfigs(
    this._client,
  );
  credentials: CredentialsAPI.Credentials = new CredentialsAPI.Credentials(this._client);
  namespaces: NamespacesAPI.Namespaces = new NamespacesAPI.Namespaces(this._client);
}

/**
 * Contains the list of catalogs.
 */
export interface R2DataCatalogListResponse {
  /**
   * Lists catalogs in the account.
   */
  warehouses: Array<R2DataCatalogListResponse.Warehouse>;
}

export namespace R2DataCatalogListResponse {
  /**
   * Contains catalog information.
   */
  export interface Warehouse {
    /**
     * Use this to uniquely identify the catalog.
     */
    id: string;

    /**
     * Specifies the associated R2 bucket name.
     */
    bucket: string;

    /**
     * Specifies the catalog name (generated from account and bucket name).
     */
    name: string;

    /**
     * Indicates the status of the catalog.
     */
    status: 'active' | 'inactive';

    /**
     * Specifies the Iceberg REST catalog URI that clients use to connect to the
     * catalog.
     */
    catalog_uri?: string;

    /**
     * Shows the credential configuration status.
     */
    credential_status?: 'present' | 'absent' | null;

    /**
     * Specifies the data-locality jurisdiction of the catalog. The first enable sets
     * it, and it cannot change. Currently always `default`.
     */
    jurisdiction?: string;

    /**
     * Configures maintenance for the catalog.
     */
    maintenance_config?: Warehouse.MaintenanceConfig | null;
  }

  export namespace Warehouse {
    /**
     * Configures maintenance for the catalog.
     */
    export interface MaintenanceConfig {
      /**
       * Configures compaction for catalog maintenance.
       */
      compaction?: MaintenanceConfig.Compaction;

      /**
       * Scheduling interval between normal table maintenance runs.
       */
      interval?: string;

      /**
       * Configures snapshot expiration settings.
       */
      snapshot_expiration?: MaintenanceConfig.SnapshotExpiration;
    }

    export namespace MaintenanceConfig {
      /**
       * Configures compaction for catalog maintenance.
       */
      export interface Compaction {
        /**
         * Specifies the state of maintenance operations.
         */
        state: 'enabled' | 'disabled';

        /**
         * Sets the target file size for compaction in megabytes. Defaults to "128".
         */
        target_size_mb: '64' | '128' | '256' | '512';
      }

      /**
       * Configures snapshot expiration settings.
       */
      export interface SnapshotExpiration {
        /**
         * Specifies the maximum age for snapshots. The system deletes snapshots older than
         * this age. Format: <number><unit> where unit is d (days), h (hours), m (minutes),
         * or s (seconds). Examples: "7d" (7 days), "48h" (48 hours), "2880m" (2,880
         * minutes). Defaults to "7d".
         */
        max_snapshot_age: string;

        /**
         * Specifies the minimum number of snapshots to retain. Defaults to 100.
         */
        min_snapshots_to_keep: number;

        /**
         * Specifies the state of maintenance operations.
         */
        state: 'enabled' | 'disabled';
      }
    }
  }
}

/**
 * Contains response from activating an R2 bucket as a catalog.
 */
export interface R2DataCatalogEnableResponse {
  /**
   * Use this to uniquely identify the activated catalog.
   */
  id: string;

  /**
   * Specifies the name of the activated catalog.
   */
  name: string;

  /**
   * Specifies the Iceberg REST catalog URI that clients use to connect to the
   * catalog.
   */
  catalog_uri?: string;
}

/**
 * Contains catalog information.
 */
export interface R2DataCatalogGetResponse {
  /**
   * Use this to uniquely identify the catalog.
   */
  id: string;

  /**
   * Specifies the associated R2 bucket name.
   */
  bucket: string;

  /**
   * Specifies the catalog name (generated from account and bucket name).
   */
  name: string;

  /**
   * Indicates the status of the catalog.
   */
  status: 'active' | 'inactive';

  /**
   * Specifies the Iceberg REST catalog URI that clients use to connect to the
   * catalog.
   */
  catalog_uri?: string;

  /**
   * Shows the credential configuration status.
   */
  credential_status?: 'present' | 'absent' | null;

  /**
   * Specifies the data-locality jurisdiction of the catalog. The first enable sets
   * it, and it cannot change. Currently always `default`.
   */
  jurisdiction?: string;

  /**
   * Configures maintenance for the catalog.
   */
  maintenance_config?: R2DataCatalogGetResponse.MaintenanceConfig | null;
}

export namespace R2DataCatalogGetResponse {
  /**
   * Configures maintenance for the catalog.
   */
  export interface MaintenanceConfig {
    /**
     * Configures compaction for catalog maintenance.
     */
    compaction?: MaintenanceConfig.Compaction;

    /**
     * Scheduling interval between normal table maintenance runs.
     */
    interval?: string;

    /**
     * Configures snapshot expiration settings.
     */
    snapshot_expiration?: MaintenanceConfig.SnapshotExpiration;
  }

  export namespace MaintenanceConfig {
    /**
     * Configures compaction for catalog maintenance.
     */
    export interface Compaction {
      /**
       * Specifies the state of maintenance operations.
       */
      state: 'enabled' | 'disabled';

      /**
       * Sets the target file size for compaction in megabytes. Defaults to "128".
       */
      target_size_mb: '64' | '128' | '256' | '512';
    }

    /**
     * Configures snapshot expiration settings.
     */
    export interface SnapshotExpiration {
      /**
       * Specifies the maximum age for snapshots. The system deletes snapshots older than
       * this age. Format: <number><unit> where unit is d (days), h (hours), m (minutes),
       * or s (seconds). Examples: "7d" (7 days), "48h" (48 hours), "2880m" (2,880
       * minutes). Defaults to "7d".
       */
      max_snapshot_age: string;

      /**
       * Specifies the minimum number of snapshots to retain. Defaults to 100.
       */
      min_snapshots_to_keep: number;

      /**
       * Specifies the state of maintenance operations.
       */
      state: 'enabled' | 'disabled';
    }
  }
}

export interface R2DataCatalogListParams {
  /**
   * Identifies the account.
   */
  account_id: string;
}

export interface R2DataCatalogDeleteParams {
  /**
   * Path param: Use this to identify the account.
   */
  account_id: string;

  /**
   * Query param: Remove child metadata before deleting the catalog.
   */
  force?: boolean;
}

export interface R2DataCatalogDisableParams {
  /**
   * Identifies the account.
   */
  account_id: string;
}

export interface R2DataCatalogEnableParams {
  /**
   * Path param: Identifies the account.
   */
  account_id: string;

  /**
   * Body param: Contains request to store catalog credentials.
   */
  credential?: R2DataCatalogEnableParams.Credential;
}

export namespace R2DataCatalogEnableParams {
  /**
   * Contains request to store catalog credentials.
   */
  export interface Credential {
    /**
     * Provides the Cloudflare API token for accessing R2.
     */
    token: string;
  }
}

export interface R2DataCatalogGetParams {
  /**
   * Identifies the account.
   */
  account_id: string;
}

R2DataCatalog.MaintenanceConfigs = MaintenanceConfigs;
R2DataCatalog.BaseMaintenanceConfigs = BaseMaintenanceConfigs;
R2DataCatalog.Credentials = Credentials;
R2DataCatalog.BaseCredentials = BaseCredentials;
R2DataCatalog.Namespaces = Namespaces;
R2DataCatalog.BaseNamespaces = BaseNamespaces;

export declare namespace R2DataCatalog {
  export {
    type R2DataCatalogListResponse as R2DataCatalogListResponse,
    type R2DataCatalogEnableResponse as R2DataCatalogEnableResponse,
    type R2DataCatalogGetResponse as R2DataCatalogGetResponse,
    type R2DataCatalogListParams as R2DataCatalogListParams,
    type R2DataCatalogDeleteParams as R2DataCatalogDeleteParams,
    type R2DataCatalogDisableParams as R2DataCatalogDisableParams,
    type R2DataCatalogEnableParams as R2DataCatalogEnableParams,
    type R2DataCatalogGetParams as R2DataCatalogGetParams,
  };

  export {
    MaintenanceConfigs as MaintenanceConfigs,
    BaseMaintenanceConfigs as BaseMaintenanceConfigs,
    type MaintenanceConfigUpdateResponse as MaintenanceConfigUpdateResponse,
    type MaintenanceConfigGetResponse as MaintenanceConfigGetResponse,
    type MaintenanceConfigUpdateParams as MaintenanceConfigUpdateParams,
    type MaintenanceConfigGetParams as MaintenanceConfigGetParams,
  };

  export {
    Credentials as Credentials,
    BaseCredentials as BaseCredentials,
    type CredentialCreateResponse as CredentialCreateResponse,
    type CredentialCreateParams as CredentialCreateParams,
  };

  export {
    Namespaces as Namespaces,
    BaseNamespaces as BaseNamespaces,
    type NamespaceListResponse as NamespaceListResponse,
    type NamespaceListParams as NamespaceListParams,
  };
}
