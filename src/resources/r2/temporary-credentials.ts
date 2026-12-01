// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseTemporaryCredentials extends APIResource {
  static override readonly _key: readonly ['r2', 'temporaryCredentials'] = Object.freeze([
    'r2',
    'temporaryCredentials',
  ] as const);

  /**
   * Creates temporary access credentials on a bucket that can be optionally scoped
   * to prefixes or objects. The credentials grant either a permission level or an
   * explicit list of S3 actions.
   *
   * @example
   * ```ts
   * const temporaryCredential =
   *   await client.r2.temporaryCredentials.create({
   *     account_id: '023e105f4ecef8ad9ca31a8372d0c353',
   *     bucket: 'example-bucket',
   *     parentAccessKeyId: 'example-access-key-id',
   *     ttlSeconds: 3600,
   *     permission: 'object-read-write',
   *     prefixes: ['example-prefix/'],
   *   });
   * ```
   */
  create(
    params: TemporaryCredentialCreateParams,
    options?: RequestOptions,
  ): APIPromise<TemporaryCredentialCreateResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/r2/temp-access-credentials`, {
        body,
        ...options,
      }) as APIPromise<{ result: TemporaryCredentialCreateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class TemporaryCredentials extends BaseTemporaryCredentials {}

export interface TemporaryCredential {
  /**
   * Name of the R2 bucket.
   */
  bucket: string;

  /**
   * Access key ID of the parent R2 API token. The temporary credentials cannot
   * exceed this token's permissions.
   */
  parentAccessKeyId: string;

  /**
   * Lifetime of the temporary credentials in seconds, up to 604800 seconds (7 days).
   */
  ttlSeconds: number;

  /**
   * S3 actions allowed on the credentials; requests for any other action are denied.
   * For example, `["GetObject", "HeadObject"]` allows reading objects without
   * listing them. Exactly one of `permission` or `actions` must be provided. The
   * parent token must have Object Read & Write permission if any action writes, and
   * Object Read otherwise.
   */
  actions?: Array<
    | 'HeadBucket'
    | 'HeadObject'
    | 'GetObject'
    | 'GetBucketLocation'
    | 'ListObjectsV1'
    | 'ListObjectsV2'
    | 'ListMultipartUploads'
    | 'ListParts'
    | 'PutObject'
    | 'DeleteObject'
    | 'DeleteObjects'
    | 'DeleteObjectsByPrefix'
    | 'CopyObject'
    | 'CreateMultipartUpload'
    | 'UploadPart'
    | 'UploadPartCopy'
    | 'AbortMultipartUpload'
    | 'CompleteMultipartUpload'
  >;

  /**
   * Optional object paths to scope the credentials to.
   */
  objects?: Array<string>;

  /**
   * Permissions allowed on the credentials. Exactly one of `permission` or `actions`
   * must be provided.
   */
  permission?: 'admin-read-write' | 'admin-read-only' | 'object-read-write' | 'object-read-only';

  /**
   * Optional prefix paths to scope the credentials to.
   */
  prefixes?: Array<string>;
}

export interface TemporaryCredentialCreateResponse {
  /**
   * ID for new access key.
   */
  accessKeyId?: string;

  /**
   * Secret access key.
   */
  secretAccessKey?: string;

  /**
   * Security token.
   */
  sessionToken?: string;
}

export interface TemporaryCredentialCreateParams {
  /**
   * Path param: Cloudflare account ID that owns the R2 resource.
   */
  account_id: string;

  /**
   * Body param: Name of the R2 bucket.
   */
  bucket: string;

  /**
   * Body param: Access key ID of the parent R2 API token. The temporary credentials
   * cannot exceed this token's permissions.
   */
  parentAccessKeyId: string;

  /**
   * Body param: Lifetime of the temporary credentials in seconds, up to 604800
   * seconds (7 days).
   */
  ttlSeconds: number;

  /**
   * Body param: S3 actions allowed on the credentials; requests for any other action
   * are denied. For example, `["GetObject", "HeadObject"]` allows reading objects
   * without listing them. Exactly one of `permission` or `actions` must be provided.
   * The parent token must have Object Read & Write permission if any action writes,
   * and Object Read otherwise.
   */
  actions?: Array<
    | 'HeadBucket'
    | 'HeadObject'
    | 'GetObject'
    | 'GetBucketLocation'
    | 'ListObjectsV1'
    | 'ListObjectsV2'
    | 'ListMultipartUploads'
    | 'ListParts'
    | 'PutObject'
    | 'DeleteObject'
    | 'DeleteObjects'
    | 'DeleteObjectsByPrefix'
    | 'CopyObject'
    | 'CreateMultipartUpload'
    | 'UploadPart'
    | 'UploadPartCopy'
    | 'AbortMultipartUpload'
    | 'CompleteMultipartUpload'
  >;

  /**
   * Body param: Optional object paths to scope the credentials to.
   */
  objects?: Array<string>;

  /**
   * Body param: Permissions allowed on the credentials. Exactly one of `permission`
   * or `actions` must be provided.
   */
  permission?: 'admin-read-write' | 'admin-read-only' | 'object-read-write' | 'object-read-only';

  /**
   * Body param: Optional prefix paths to scope the credentials to.
   */
  prefixes?: Array<string>;
}

export declare namespace TemporaryCredentials {
  export {
    type TemporaryCredential as TemporaryCredential,
    type TemporaryCredentialCreateResponse as TemporaryCredentialCreateResponse,
    type TemporaryCredentialCreateParams as TemporaryCredentialCreateParams,
  };
}
