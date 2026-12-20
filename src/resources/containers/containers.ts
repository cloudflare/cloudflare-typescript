// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ImagesAPI from './images';
import { BaseImages, ImagePrepareParams, ImagePrepareResponse, Images } from './images';
import * as ApplicationsAPI from './applications/applications';
import {
  ApplicationCreateParams,
  ApplicationCreateResponse,
  ApplicationDeleteParams,
  ApplicationDeleteResponse,
  ApplicationEditParams,
  ApplicationEditResponse,
  ApplicationGetParams,
  ApplicationGetResponse,
  ApplicationListParams,
  ApplicationListResponse,
  ApplicationListResponsesPageTokenPagination,
  Applications,
  BaseApplications,
} from './applications/applications';
import * as RegistriesAPI from './registries/registries';
import {
  BaseRegistries,
  Registries,
  RegistryCreateParams,
  RegistryCreateResponse,
  RegistryDeleteParams,
  RegistryDeleteResponse,
  RegistryListParams,
  RegistryListResponse,
  RegistryListResponsesSinglePage,
} from './registries/registries';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseContainers extends APIResource {
  static override readonly _key: readonly ['containers'] = Object.freeze(['containers'] as const);

  /**
   * Get current live resource usage and maximum limits for your account. Usage
   * includes active and assigned instances.
   *
   * @example
   * ```ts
   * const response = await client.containers.usage({
   *   account_id: 'account-123',
   * });
   * ```
   */
  usage(params: ContainerUsageParams, options?: RequestOptions): APIPromise<ContainerUsageResponse> {
    const { account_id } = params;
    return (
      this._client.get(path`/accounts/${account_id}/containers/usage`, options) as APIPromise<{
        result: ContainerUsageResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Containers extends BaseContainers {
  applications: ApplicationsAPI.Applications = new ApplicationsAPI.Applications(this._client);
  images: ImagesAPI.Images = new ImagesAPI.Images(this._client);
  registries: RegistriesAPI.Registries = new RegistriesAPI.Registries(this._client);
}

/**
 * Current live usage, maximum limits, and utilization percentages for your
 * account. Usage includes active and assigned instances and is a current snapshot,
 * not a historical or billable metric.
 */
export interface ContainerUsageResponse {
  /**
   * Lists account limits for the resources reported in usage.
   */
  maximum: ContainerUsageResponse.Maximum;

  /**
   * Lists current resource consumption for active and assigned instances.
   */
  usage: ContainerUsageResponse.Usage;

  /**
   * Live resource utilization percentages. A value of 100 represents full
   * utilization. Values can exceed 100 when usage exceeds quota. The API omits
   * fields whose corresponding maximum is zero.
   */
  utilization: ContainerUsageResponse.Utilization;
}

export namespace ContainerUsageResponse {
  /**
   * Lists account limits for the resources reported in usage.
   */
  export interface Maximum {
    /**
     * Maximum disk in MB for the account.
     */
    disk_mb: number;

    /**
     * Maximum memory in MiB for the account.
     */
    memory_mib: number;

    /**
     * Maximum vCPU for the account.
     */
    vcpus: number;
  }

  /**
   * Lists current resource consumption for active and assigned instances.
   */
  export interface Usage {
    disk_mb: number;

    instances: number;

    memory_mib: number;

    vcpus: number;
  }

  /**
   * Live resource utilization percentages. A value of 100 represents full
   * utilization. Values can exceed 100 when usage exceeds quota. The API omits
   * fields whose corresponding maximum is zero.
   */
  export interface Utilization {
    /**
     * Live disk usage as a percentage of maximum disk.
     */
    disk_mb?: number;

    /**
     * Live memory usage as a percentage of maximum memory.
     */
    memory_mib?: number;

    /**
     * Live vCPU usage as a percentage of maximum vCPU.
     */
    vcpus?: number;
  }
}

export interface ContainerUsageParams {
  /**
   * Account identifier.
   */
  account_id: string;
}

Containers.Applications = Applications;
Containers.BaseApplications = BaseApplications;
Containers.Images = Images;
Containers.BaseImages = BaseImages;
Containers.Registries = Registries;
Containers.BaseRegistries = BaseRegistries;

export declare namespace Containers {
  export {
    type ContainerUsageResponse as ContainerUsageResponse,
    type ContainerUsageParams as ContainerUsageParams,
  };

  export {
    Applications as Applications,
    BaseApplications as BaseApplications,
    type ApplicationCreateResponse as ApplicationCreateResponse,
    type ApplicationListResponse as ApplicationListResponse,
    type ApplicationDeleteResponse as ApplicationDeleteResponse,
    type ApplicationEditResponse as ApplicationEditResponse,
    type ApplicationGetResponse as ApplicationGetResponse,
    type ApplicationListResponsesPageTokenPagination as ApplicationListResponsesPageTokenPagination,
    type ApplicationCreateParams as ApplicationCreateParams,
    type ApplicationListParams as ApplicationListParams,
    type ApplicationDeleteParams as ApplicationDeleteParams,
    type ApplicationEditParams as ApplicationEditParams,
    type ApplicationGetParams as ApplicationGetParams,
  };

  export {
    Images as Images,
    BaseImages as BaseImages,
    type ImagePrepareResponse as ImagePrepareResponse,
    type ImagePrepareParams as ImagePrepareParams,
  };

  export {
    Registries as Registries,
    BaseRegistries as BaseRegistries,
    type RegistryCreateResponse as RegistryCreateResponse,
    type RegistryListResponse as RegistryListResponse,
    type RegistryDeleteResponse as RegistryDeleteResponse,
    type RegistryListResponsesSinglePage as RegistryListResponsesSinglePage,
    type RegistryCreateParams as RegistryCreateParams,
    type RegistryListParams as RegistryListParams,
    type RegistryDeleteParams as RegistryDeleteParams,
  };
}
