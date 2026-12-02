// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as NamespacesAPI from './namespaces/namespaces';
import {
  BaseNamespaces,
  NamespaceCreateParams,
  NamespaceCreateResponse,
  NamespaceDeleteParams,
  NamespaceDeleteResponse,
  NamespaceEditParams,
  NamespaceEditResponse,
  NamespaceGetParams,
  NamespaceGetResponse,
  NamespaceListParams,
  NamespaceListResponse,
  NamespaceListResponsesSinglePage,
  NamespaceUpdateParams,
  NamespaceUpdateResponse,
  Namespaces,
} from './namespaces/namespaces';

export class BaseDispatch extends APIResource {
  static override readonly _key: readonly ['workersForPlatforms', 'dispatch'] = Object.freeze([
    'workersForPlatforms',
    'dispatch',
  ] as const);
}
export class Dispatch extends BaseDispatch {
  namespaces: NamespacesAPI.Namespaces = new NamespacesAPI.Namespaces(this._client);
}

Dispatch.Namespaces = Namespaces;
Dispatch.BaseNamespaces = BaseNamespaces;

export declare namespace Dispatch {
  export {
    Namespaces as Namespaces,
    BaseNamespaces as BaseNamespaces,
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
}
