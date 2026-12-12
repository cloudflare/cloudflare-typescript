// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as IdentityProvidersAPI from './identity-providers';
import * as SAMLCertificateAPI from './saml-certificate';
import {
  BaseSAMLCertificate,
  SAMLCertificate,
  SAMLCertificateCreateParams,
  SAMLCertificateCreateResponse,
} from './saml-certificate';
import * as SCIMAPI from './scim/scim';
import { BaseSCIM, SCIM } from './scim/scim';
import { APIPromise } from '../../../core/api-promise';
import { CloudflareError } from '../../../core/error';
import {
  PagePromise,
  V4PagePaginationArray,
  type V4PagePaginationArrayParams,
} from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BaseIdentityProviders extends APIResource {
  static override readonly _key: readonly ['zeroTrust', 'identityProviders'] = Object.freeze([
    'zeroTrust',
    'identityProviders',
  ] as const);

  /**
   * Adds a new identity provider to Access.
   *
   * @example
   * ```ts
   * const identityProvider =
   *   await client.zeroTrust.identityProviders.create({
   *     config: {},
   *     name: 'Widget Corps IDP',
   *     type: 'onetimepin',
   *     account_id: 'account_id',
   *   });
   * ```
   */
  create(params: IdentityProviderCreateParams, options?: RequestOptions): APIPromise<IdentityProvider> {
    const { account_id, zone_id, ...body } = params;
    if (!account_id && !zone_id) {
      throw new CloudflareError('You must provide either account_id or zone_id.');
    }
    if (account_id && zone_id) {
      throw new CloudflareError('You cannot provide both account_id and zone_id.');
    }
    const { accountOrZone, accountOrZoneId } =
      account_id ?
        {
          accountOrZone: 'accounts',
          accountOrZoneId: account_id,
        }
      : {
          accountOrZone: 'zones',
          accountOrZoneId: zone_id,
        };
    return (
      this._client.post(path`/${accountOrZone}/${accountOrZoneId}/access/identity_providers`, {
        body,
        ...options,
      }) as APIPromise<{ result: IdentityProvider }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Updates a configured identity provider.
   *
   * @example
   * ```ts
   * const identityProvider =
   *   await client.zeroTrust.identityProviders.update(
   *     'f174e90a-fafe-4643-bbbc-4a0ed4fc8415',
   *     {
   *       config: {},
   *       name: 'Widget Corps IDP',
   *       type: 'onetimepin',
   *       account_id: 'account_id',
   *     },
   *   );
   * ```
   */
  update(
    identityProviderID: string,
    params: IdentityProviderUpdateParams,
    options?: RequestOptions,
  ): APIPromise<IdentityProvider> {
    const { account_id, zone_id, ...body } = params;
    if (!account_id && !zone_id) {
      throw new CloudflareError('You must provide either account_id or zone_id.');
    }
    if (account_id && zone_id) {
      throw new CloudflareError('You cannot provide both account_id and zone_id.');
    }
    const { accountOrZone, accountOrZoneId } =
      account_id ?
        {
          accountOrZone: 'accounts',
          accountOrZoneId: account_id,
        }
      : {
          accountOrZone: 'zones',
          accountOrZoneId: zone_id,
        };
    return (
      this._client.put(
        path`/${accountOrZone}/${accountOrZoneId}/access/identity_providers/${identityProviderID}`,
        { body, ...options },
      ) as APIPromise<{ result: IdentityProvider }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Lists all configured identity providers.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const identityProviderListResponse of client.zeroTrust.identityProviders.list(
   *   { account_id: 'account_id' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    params: IdentityProviderListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<IdentityProviderListResponsesV4PagePaginationArray, IdentityProviderListResponse> {
    const { account_id, zone_id, ...query } = params ?? {};
    if (!account_id && !zone_id) {
      throw new CloudflareError('You must provide either account_id or zone_id.');
    }
    if (account_id && zone_id) {
      throw new CloudflareError('You cannot provide both account_id and zone_id.');
    }
    const { accountOrZone, accountOrZoneId } =
      account_id ?
        {
          accountOrZone: 'accounts',
          accountOrZoneId: account_id,
        }
      : {
          accountOrZone: 'zones',
          accountOrZoneId: zone_id,
        };
    return this._client.getAPIList(
      path`/${accountOrZone}/${accountOrZoneId}/access/identity_providers`,
      V4PagePaginationArray<IdentityProviderListResponse>,
      { query, ...options },
    );
  }

  /**
   * Deletes an identity provider from Access.
   *
   * @example
   * ```ts
   * const identityProvider =
   *   await client.zeroTrust.identityProviders.delete(
   *     'f174e90a-fafe-4643-bbbc-4a0ed4fc8415',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  delete(
    identityProviderID: string,
    params: IdentityProviderDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<IdentityProviderDeleteResponse> {
    const { account_id, zone_id } = params ?? {};
    if (!account_id && !zone_id) {
      throw new CloudflareError('You must provide either account_id or zone_id.');
    }
    if (account_id && zone_id) {
      throw new CloudflareError('You cannot provide both account_id and zone_id.');
    }
    const { accountOrZone, accountOrZoneId } =
      account_id ?
        {
          accountOrZone: 'accounts',
          accountOrZoneId: account_id,
        }
      : {
          accountOrZone: 'zones',
          accountOrZoneId: zone_id,
        };
    return (
      this._client.delete(
        path`/${accountOrZone}/${accountOrZoneId}/access/identity_providers/${identityProviderID}`,
        options,
      ) as APIPromise<{ result: IdentityProviderDeleteResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Fetches a configured identity provider.
   *
   * @example
   * ```ts
   * const identityProvider =
   *   await client.zeroTrust.identityProviders.get(
   *     'f174e90a-fafe-4643-bbbc-4a0ed4fc8415',
   *     { account_id: 'account_id' },
   *   );
   * ```
   */
  get(
    identityProviderID: string,
    params: IdentityProviderGetParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<IdentityProvider> {
    const { account_id, zone_id } = params ?? {};
    if (!account_id && !zone_id) {
      throw new CloudflareError('You must provide either account_id or zone_id.');
    }
    if (account_id && zone_id) {
      throw new CloudflareError('You cannot provide both account_id and zone_id.');
    }
    const { accountOrZone, accountOrZoneId } =
      account_id ?
        {
          accountOrZone: 'accounts',
          accountOrZoneId: account_id,
        }
      : {
          accountOrZone: 'zones',
          accountOrZoneId: zone_id,
        };
    return (
      this._client.get(
        path`/${accountOrZone}/${accountOrZoneId}/access/identity_providers/${identityProviderID}`,
        options,
      ) as APIPromise<{ result: IdentityProvider }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class IdentityProviders extends BaseIdentityProviders {
  scim: SCIMAPI.SCIM = new SCIMAPI.SCIM(this._client);
  samlCertificate: SAMLCertificateAPI.SAMLCertificate = new SAMLCertificateAPI.SAMLCertificate(this._client);
}

export type IdentityProviderListResponsesV4PagePaginationArray =
  V4PagePaginationArray<IdentityProviderListResponse>;

export interface AzureAD {
  /**
   * The configuration parameters for the identity provider. To view the required
   * parameters for a specific provider, refer to our
   * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
   */
  config: AzureAD.Config;

  /**
   * The name of the identity provider, shown to users on the login page.
   */
  name: string;

  /**
   * The type of identity provider. To determine the value for a specific provider,
   * refer to our
   * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
   */
  type: IdentityProviderType;

  /**
   * UUID.
   */
  id?: string;

  /**
   * Indicates that the identity provider is immutable and cannot be updated or
   * deleted via the API.
   */
  read_only?: boolean;

  /**
   * The SAML encryption certificate set details, including current and previous
   * certificates. Only present for SAML identity providers with a certificate set
   * assigned.
   */
  saml_certificate_set?: AzureAD.SAMLCertificateSet;

  /**
   * The UID of the SAML encryption certificate set assigned to this Identity
   * Provider. Only present for SAML identity providers with encryption configured.
   * Create a certificate set via POST to
   * `/identity_providers/{id}/saml_certificate`.
   */
  saml_certificate_set_id?: string;

  /**
   * The configuration settings for enabling a System for Cross-Domain Identity
   * Management (SCIM) with the identity provider.
   */
  scim_config?: IdentityProviderSCIMConfig;
}

export namespace AzureAD {
  /**
   * The configuration parameters for the identity provider. To view the required
   * parameters for a specific provider, refer to our
   * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
   */
  export interface Config {
    /**
     * Custom claims
     */
    claims?: Array<string>;

    /**
     * Your OAuth Client ID
     */
    client_id?: string;

    /**
     * Your OAuth Client Secret
     */
    client_secret?: string;

    /**
     * Should Cloudflare try to load authentication contexts from your account
     */
    conditional_access_enabled?: boolean;

    /**
     * Your Azure directory uuid
     */
    directory_id?: string;

    /**
     * The claim name for email in the id_token response.
     */
    email_claim_name?: string;

    /**
     * Indicates the type of user interaction that is required. prompt=login forces the
     * user to enter their credentials on that request, negating single-sign on.
     * prompt=none is the opposite. It ensures that the user isn't presented with any
     * interactive prompt. If the request can't be completed silently by using
     * single-sign on, the Microsoft identity platform returns an interaction_required
     * error. prompt=select_account interrupts single sign-on providing account
     * selection experience listing all the accounts either in session or any
     * remembered account or an option to choose to use a different account altogether.
     */
    prompt?: 'login' | 'select_account' | 'none';

    /**
     * Should Cloudflare try to load groups from your account
     */
    support_groups?: boolean;
  }

  /**
   * The SAML encryption certificate set details, including current and previous
   * certificates. Only present for SAML identity providers with a certificate set
   * assigned.
   */
  export interface SAMLCertificateSet {
    /**
     * Timestamp when the certificate set was created
     */
    created_at: string;

    /**
     * Unique identifier for the certificate set
     */
    uid: string;

    /**
     * Timestamp when the certificate set was last updated (e.g., during rotation)
     */
    updated_at: string;

    /**
     * The currently active certificate used for encrypting SAML assertions
     */
    current_certificate?: SAMLCertificateSet.CurrentCertificate;

    /**
     * The previous certificate, maintained during rotation to ensure continuity. Null
     * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
     */
    previous_certificate?: unknown | null;
  }

  export namespace SAMLCertificateSet {
    /**
     * The currently active certificate used for encrypting SAML assertions
     */
    export interface CurrentCertificate {
      /**
       * Indicates whether this is the currently active certificate
       */
      is_current: boolean;

      /**
       * Certificate expiration date. Certificates are automatically rotated 30 days
       * before expiration.
       */
      not_after: string;

      /**
       * PEM-encoded X.509 certificate containing the public key. Configure this
       * certificate in your external SAML Identity Provider to enable encryption.
       */
      public_certificate: string;

      /**
       * Unique identifier for the certificate
       */
      uid: string;
    }
  }
}

export interface AzureADParam {
  /**
   * The configuration parameters for the identity provider. To view the required
   * parameters for a specific provider, refer to our
   * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
   */
  config: AzureADParam.Config;

  /**
   * The name of the identity provider, shown to users on the login page.
   */
  name: string;

  /**
   * The type of identity provider. To determine the value for a specific provider,
   * refer to our
   * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
   */
  type: IdentityProviderTypeParam;

  /**
   * The UID of the SAML encryption certificate set assigned to this Identity
   * Provider. Only present for SAML identity providers with encryption configured.
   * Create a certificate set via POST to
   * `/identity_providers/{id}/saml_certificate`.
   */
  saml_certificate_set_id?: string;

  /**
   * The configuration settings for enabling a System for Cross-Domain Identity
   * Management (SCIM) with the identity provider.
   */
  scim_config?: IdentityProviderSCIMConfigParam;
}

export namespace AzureADParam {
  /**
   * The configuration parameters for the identity provider. To view the required
   * parameters for a specific provider, refer to our
   * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
   */
  export interface Config {
    /**
     * Custom claims
     */
    claims?: Array<string>;

    /**
     * Your OAuth Client ID
     */
    client_id?: string;

    /**
     * Your OAuth Client Secret
     */
    client_secret?: string;

    /**
     * Should Cloudflare try to load authentication contexts from your account
     */
    conditional_access_enabled?: boolean;

    /**
     * Your Azure directory uuid
     */
    directory_id?: string;

    /**
     * The claim name for email in the id_token response.
     */
    email_claim_name?: string;

    /**
     * Indicates the type of user interaction that is required. prompt=login forces the
     * user to enter their credentials on that request, negating single-sign on.
     * prompt=none is the opposite. It ensures that the user isn't presented with any
     * interactive prompt. If the request can't be completed silently by using
     * single-sign on, the Microsoft identity platform returns an interaction_required
     * error. prompt=select_account interrupts single sign-on providing account
     * selection experience listing all the accounts either in session or any
     * remembered account or an option to choose to use a different account altogether.
     */
    prompt?: 'login' | 'select_account' | 'none';

    /**
     * Should Cloudflare try to load groups from your account
     */
    support_groups?: boolean;
  }
}

export interface GenericOAuthConfig {
  /**
   * Your OAuth Client ID
   */
  client_id?: string;

  /**
   * Your OAuth Client Secret
   */
  client_secret?: string;
}

export interface GenericOAuthConfigParam {
  /**
   * Your OAuth Client ID
   */
  client_id?: string;

  /**
   * Your OAuth Client Secret
   */
  client_secret?: string;
}

export type IdentityProvider =
  | AzureAD
  | IdentityProvider.AccessCentrify
  | IdentityProvider.AccessFacebook
  | IdentityProvider.AccessGitHub
  | IdentityProvider.AccessGoogle
  | IdentityProvider.AccessGoogleApps
  | IdentityProvider.AccessLinkedin
  | IdentityProvider.AccessOIDC
  | IdentityProvider.AccessDuo
  | IdentityProvider.AccessOkta
  | IdentityProvider.AccessOnelogin
  | IdentityProvider.AccessPingone
  | IdentityProvider.AccessSAML
  | IdentityProvider.AccessYandex
  | IdentityProvider.AccessOnetimepin
  | IdentityProvider.AccessCloudflare
  | IdentityProvider.AccessPasskeys;

export namespace IdentityProvider {
  export interface AccessCentrify {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessCentrify.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessCentrify.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessCentrify {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your centrify account url
       */
      centrify_account?: string;

      /**
       * Your centrify app id
       */
      centrify_app_id?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessFacebook {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: IdentityProvidersAPI.GenericOAuthConfig;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessFacebook.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessFacebook {
    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessGitHub {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: IdentityProvidersAPI.GenericOAuthConfig;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessGitHub.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessGitHub {
    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessGoogle {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessGoogle.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessGoogle.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessGoogle {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessGoogleApps {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessGoogleApps.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessGoogleApps.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessGoogleApps {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your companies TLD
       */
      apps_domain?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Configures the prompt behavior for Google authentication.
       */
      prompt?: 'none' | 'consent' | 'select_account';

      /**
       * Whether to use a previously authenticated Access email as a Google login hint
       * when exactly one email matches the Workspace domain.
       */
      use_login_hint?: boolean;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessLinkedin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: IdentityProvidersAPI.GenericOAuthConfig;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessLinkedin.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessLinkedin {
    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessOIDC {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOIDC.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessOIDC.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessOIDC {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * The authorization_endpoint URL of your IdP
       */
      auth_url?: string;

      /**
       * The jwks_uri endpoint of your IdP to allow the IdP keys to sign the tokens
       */
      certs_url?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Enable Proof Key for Code Exchange (PKCE)
       */
      pkce_enabled?: boolean;

      /**
       * OAuth scopes
       */
      scopes?: Array<string>;

      /**
       * The token_endpoint URL of your IdP. Updates that change its origin (scheme,
       * host, or port) require client_secret in the request. Path-only changes do not
       * require client_secret.
       */
      token_url?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessDuo {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessDuo.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessDuo.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessDuo {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * The client ID from the Duo Generic OIDC Relying Party metadata.
       */
      client_id?: string;

      /**
       * The client secret from the Duo Generic OIDC Relying Party metadata.
       */
      client_secret?: string;

      /**
       * The issuer URL from the Duo Generic OIDC Relying Party metadata.
       */
      issuer_url?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessOkta {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOkta.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessOkta.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessOkta {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your okta authorization server id
       */
      authorization_server_id?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your okta account url
       */
      okta_account?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessOnelogin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOnelogin.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessOnelogin.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessOnelogin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your OneLogin account url
       */
      onelogin_account?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessPingone {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessPingone.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessPingone.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessPingone {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your PingOne environment identifier
       */
      ping_env_id?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessSAML {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessSAML.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessSAML.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessSAML {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * A list of SAML attribute names that will be added to your signed JWT token and
       * can be used in SAML policy rules.
       */
      attributes?: Array<string>;

      /**
       * The attribute name for email in the SAML response.
       */
      email_attribute_name?: string;

      /**
       * Enable SAML assertion encryption. When enabled, the Identity Provider will
       * encrypt SAML assertions using the certificate from the assigned certificate set.
       *
       * To enable encryption:
       *
       * 1. Create a certificate set via POST to
       *    `/identity_providers/{id}/saml_certificate`
       * 2. Set this field to `true` and include `saml_certificate_set_id` in the PUT
       *    request
       * 3. Configure the public certificate in your external Identity Provider
       *
       * Note: Requires `saml_certificate_set_id` to be set when `true`.
       */
      enable_encryption?: boolean;

      /**
       * Asks the IdP to reauthenticate the user for each SAML authentication request.
       */
      force_authn?: boolean;

      /**
       * Add a list of attribute names that will be returned in the response header from
       * the Access callback.
       */
      header_attributes?: Array<Config.HeaderAttribute>;

      /**
       * X509 certificate to verify the signature in the SAML authentication response.
       * Mutually exclusive with `metadata_url`.
       */
      idp_public_certs?: Array<string>;

      /**
       * IdP Entity ID or Issuer URL
       */
      issuer_url?: string;

      /**
       * The maximum URL length the IdP accepts for the SSO redirect URL. When the
       * constructed SSO URL would exceed this length, the RelayState is stored
       * server-side and a short nonce is passed to the IdP instead. Set this if your IdP
       * enforces a URL length limit.
       */
      max_sso_url_length?: number;

      /**
       * HTTPS URL of the IdP's SAML metadata document from which Access reads the
       * signing certificates used to verify SAML authentication responses. Mutually
       * exclusive with `idp_public_certs`.
       */
      metadata_url?: string;

      /**
       * Sign the SAML authentication request with Access credentials. To verify the
       * signature, use the public key from the Access certs endpoints.
       */
      sign_request?: boolean;

      /**
       * URL to send the SAML authentication requests to
       */
      sso_target_url?: string;
    }

    export namespace Config {
      export interface HeaderAttribute {
        /**
         * attribute name from the IDP
         */
        attribute_name?: string;

        /**
         * header that will be added on the request to the origin
         */
        header_name?: string;
      }
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessYandex {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: IdentityProvidersAPI.GenericOAuthConfig;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessYandex.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessYandex {
    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessOnetimepin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOnetimepin.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessOnetimepin.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessOnetimepin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      redirect_url?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessCloudflare {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessCloudflare.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessCloudflare.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessCloudflare {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      redirect_url?: string;

      /**
       * When enabled, only users who are members of your Cloudflare account can
       * authenticate through this identity provider. When disabled, any user with a
       * Cloudflare account can authenticate, subject to your Access policies.
       */
      restrict_to_account_members?: boolean;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessPasskeys {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessPasskeys.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessPasskeys.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessPasskeys {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * When enabled, the Access login page automatically prompts the user to
       * authenticate with a passkey.
       */
      login_page_auto_prompt?: boolean;

      redirect_url?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }
}

export type IdentityProviderParam =
  | AzureADParam
  | IdentityProviderParam.AccessCentrify
  | IdentityProviderParam.AccessFacebook
  | IdentityProviderParam.AccessGitHub
  | IdentityProviderParam.AccessGoogle
  | IdentityProviderParam.AccessGoogleApps
  | IdentityProviderParam.AccessLinkedin
  | IdentityProviderParam.AccessOIDC
  | IdentityProviderParam.AccessDuo
  | IdentityProviderParam.AccessOkta
  | IdentityProviderParam.AccessOnelogin
  | IdentityProviderParam.AccessPingone
  | IdentityProviderParam.AccessSAML
  | IdentityProviderParam.AccessYandex
  | IdentityProviderParam.AccessOnetimepin
  | IdentityProviderParam.AccessCloudflare
  | IdentityProviderParam.AccessPasskeys;

export namespace IdentityProviderParam {
  export interface AccessCentrify {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessCentrify.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export namespace AccessCentrify {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your centrify account url
       */
      centrify_account?: string;

      /**
       * Your centrify app id
       */
      centrify_app_id?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;
    }
  }

  export interface AccessFacebook {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: IdentityProvidersAPI.GenericOAuthConfigParam;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export interface AccessGitHub {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: IdentityProvidersAPI.GenericOAuthConfigParam;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export interface AccessGoogle {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessGoogle.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export namespace AccessGoogle {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;
    }
  }

  export interface AccessGoogleApps {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessGoogleApps.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export namespace AccessGoogleApps {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your companies TLD
       */
      apps_domain?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Configures the prompt behavior for Google authentication.
       */
      prompt?: 'none' | 'consent' | 'select_account';

      /**
       * Whether to use a previously authenticated Access email as a Google login hint
       * when exactly one email matches the Workspace domain.
       */
      use_login_hint?: boolean;
    }
  }

  export interface AccessLinkedin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: IdentityProvidersAPI.GenericOAuthConfigParam;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export interface AccessOIDC {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOIDC.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export namespace AccessOIDC {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * The authorization_endpoint URL of your IdP
       */
      auth_url?: string;

      /**
       * The jwks_uri endpoint of your IdP to allow the IdP keys to sign the tokens
       */
      certs_url?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Enable Proof Key for Code Exchange (PKCE)
       */
      pkce_enabled?: boolean;

      /**
       * OAuth scopes
       */
      scopes?: Array<string>;

      /**
       * The token_endpoint URL of your IdP. Updates that change its origin (scheme,
       * host, or port) require client_secret in the request. Path-only changes do not
       * require client_secret.
       */
      token_url?: string;
    }
  }

  export interface AccessDuo {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessDuo.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export namespace AccessDuo {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * The client ID from the Duo Generic OIDC Relying Party metadata.
       */
      client_id?: string;

      /**
       * The client secret from the Duo Generic OIDC Relying Party metadata.
       */
      client_secret?: string;

      /**
       * The issuer URL from the Duo Generic OIDC Relying Party metadata.
       */
      issuer_url?: string;
    }
  }

  export interface AccessOkta {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOkta.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export namespace AccessOkta {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your okta authorization server id
       */
      authorization_server_id?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your okta account url
       */
      okta_account?: string;
    }
  }

  export interface AccessOnelogin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOnelogin.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export namespace AccessOnelogin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your OneLogin account url
       */
      onelogin_account?: string;
    }
  }

  export interface AccessPingone {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessPingone.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export namespace AccessPingone {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your PingOne environment identifier
       */
      ping_env_id?: string;
    }
  }

  export interface AccessSAML {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessSAML.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export namespace AccessSAML {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * A list of SAML attribute names that will be added to your signed JWT token and
       * can be used in SAML policy rules.
       */
      attributes?: Array<string>;

      /**
       * The attribute name for email in the SAML response.
       */
      email_attribute_name?: string;

      /**
       * Enable SAML assertion encryption. When enabled, the Identity Provider will
       * encrypt SAML assertions using the certificate from the assigned certificate set.
       *
       * To enable encryption:
       *
       * 1. Create a certificate set via POST to
       *    `/identity_providers/{id}/saml_certificate`
       * 2. Set this field to `true` and include `saml_certificate_set_id` in the PUT
       *    request
       * 3. Configure the public certificate in your external Identity Provider
       *
       * Note: Requires `saml_certificate_set_id` to be set when `true`.
       */
      enable_encryption?: boolean;

      /**
       * Asks the IdP to reauthenticate the user for each SAML authentication request.
       */
      force_authn?: boolean;

      /**
       * Add a list of attribute names that will be returned in the response header from
       * the Access callback.
       */
      header_attributes?: Array<Config.HeaderAttribute>;

      /**
       * X509 certificate to verify the signature in the SAML authentication response.
       * Mutually exclusive with `metadata_url`.
       */
      idp_public_certs?: Array<string>;

      /**
       * IdP Entity ID or Issuer URL
       */
      issuer_url?: string;

      /**
       * The maximum URL length the IdP accepts for the SSO redirect URL. When the
       * constructed SSO URL would exceed this length, the RelayState is stored
       * server-side and a short nonce is passed to the IdP instead. Set this if your IdP
       * enforces a URL length limit.
       */
      max_sso_url_length?: number;

      /**
       * HTTPS URL of the IdP's SAML metadata document from which Access reads the
       * signing certificates used to verify SAML authentication responses. Mutually
       * exclusive with `idp_public_certs`.
       */
      metadata_url?: string;

      /**
       * Sign the SAML authentication request with Access credentials. To verify the
       * signature, use the public key from the Access certs endpoints.
       */
      sign_request?: boolean;

      /**
       * URL to send the SAML authentication requests to
       */
      sso_target_url?: string;
    }

    export namespace Config {
      export interface HeaderAttribute {
        /**
         * attribute name from the IDP
         */
        attribute_name?: string;

        /**
         * header that will be added on the request to the origin
         */
        header_name?: string;
      }
    }
  }

  export interface AccessYandex {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: IdentityProvidersAPI.GenericOAuthConfigParam;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export interface AccessOnetimepin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOnetimepin.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export namespace AccessOnetimepin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {}
  }

  export interface AccessCloudflare {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessCloudflare.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export namespace AccessCloudflare {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * When enabled, only users who are members of your Cloudflare account can
       * authenticate through this identity provider. When disabled, any user with a
       * Cloudflare account can authenticate, subject to your Access policies.
       */
      restrict_to_account_members?: boolean;
    }
  }

  export interface AccessPasskeys {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessPasskeys.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderTypeParam;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfigParam;
  }

  export namespace AccessPasskeys {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * When enabled, the Access login page automatically prompts the user to
       * authenticate with a passkey.
       */
      login_page_auto_prompt?: boolean;
    }
  }
}

/**
 * The configuration settings for enabling a System for Cross-Domain Identity
 * Management (SCIM) with the identity provider.
 */
export interface IdentityProviderSCIMConfig {
  /**
   * A flag to enable or disable SCIM for the identity provider.
   */
  enabled?: boolean;

  /**
   * Indicates how a SCIM event updates a user identity used for policy evaluation.
   * Use "automatic" to automatically update a user's identity and augment it with
   * fields from the SCIM user resource. Use "reauth" to force re-authentication on
   * group membership updates, user identity update will only occur after successful
   * re-authentication. With "reauth" identities will not contain fields from the
   * SCIM user resource. With "no_action" identities will not be changed by SCIM
   * updates in any way and users will not be prompted to reauthenticate.
   */
  identity_update_behavior?: 'automatic' | 'reauth' | 'no_action';

  /**
   * The base URL of Cloudflare's SCIM V2.0 API endpoint.
   */
  scim_base_url?: string;

  /**
   * A flag to remove a user's seat in Zero Trust when they have been deprovisioned
   * in the Identity Provider. This cannot be enabled unless user_deprovision is also
   * enabled.
   */
  seat_deprovision?: boolean;

  /**
   * A read-only token generated when the SCIM integration is enabled for the first
   * time. It is redacted on subsequent requests. If you lose this you will need to
   * refresh it at /access/identity_providers/:idpID/refresh_scim_secret.
   */
  secret?: string;

  /**
   * A flag to enable revoking a user's session in Access and Gateway when they have
   * been deprovisioned in the Identity Provider.
   */
  user_deprovision?: boolean;
}

/**
 * The configuration settings for enabling a System for Cross-Domain Identity
 * Management (SCIM) with the identity provider.
 */
export interface IdentityProviderSCIMConfigParam {
  /**
   * A flag to enable or disable SCIM for the identity provider.
   */
  enabled?: boolean;

  /**
   * Indicates how a SCIM event updates a user identity used for policy evaluation.
   * Use "automatic" to automatically update a user's identity and augment it with
   * fields from the SCIM user resource. Use "reauth" to force re-authentication on
   * group membership updates, user identity update will only occur after successful
   * re-authentication. With "reauth" identities will not contain fields from the
   * SCIM user resource. With "no_action" identities will not be changed by SCIM
   * updates in any way and users will not be prompted to reauthenticate.
   */
  identity_update_behavior?: 'automatic' | 'reauth' | 'no_action';

  /**
   * A flag to remove a user's seat in Zero Trust when they have been deprovisioned
   * in the Identity Provider. This cannot be enabled unless user_deprovision is also
   * enabled.
   */
  seat_deprovision?: boolean;

  /**
   * A flag to enable revoking a user's session in Access and Gateway when they have
   * been deprovisioned in the Identity Provider.
   */
  user_deprovision?: boolean;
}

/**
 * The type of identity provider. To determine the value for a specific provider,
 * refer to our
 * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
 */
export type IdentityProviderType =
  | 'onetimepin'
  | 'azureAD'
  | 'saml'
  | 'centrify'
  | 'facebook'
  | 'github'
  | 'google-apps'
  | 'google'
  | 'linkedin'
  | 'oidc'
  | 'duo'
  | 'okta'
  | 'onelogin'
  | 'pingone'
  | 'yandex'
  | 'cloudflare'
  | 'passkeys';

/**
 * The type of identity provider. To determine the value for a specific provider,
 * refer to our
 * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
 */
export type IdentityProviderTypeParam =
  | 'onetimepin'
  | 'azureAD'
  | 'saml'
  | 'centrify'
  | 'facebook'
  | 'github'
  | 'google-apps'
  | 'google'
  | 'linkedin'
  | 'oidc'
  | 'duo'
  | 'okta'
  | 'onelogin'
  | 'pingone'
  | 'yandex'
  | 'cloudflare'
  | 'passkeys';

export type IdentityProviderListResponse =
  | AzureAD
  | IdentityProviderListResponse.AccessCentrify
  | IdentityProviderListResponse.AccessFacebook
  | IdentityProviderListResponse.AccessGitHub
  | IdentityProviderListResponse.AccessGoogle
  | IdentityProviderListResponse.AccessGoogleApps
  | IdentityProviderListResponse.AccessLinkedin
  | IdentityProviderListResponse.AccessOIDC
  | IdentityProviderListResponse.AccessDuo
  | IdentityProviderListResponse.AccessOkta
  | IdentityProviderListResponse.AccessOnelogin
  | IdentityProviderListResponse.AccessPingone
  | IdentityProviderListResponse.AccessSAML
  | IdentityProviderListResponse.AccessYandex
  | IdentityProviderListResponse.AccessOnetimepin
  | IdentityProviderListResponse.AccessCloudflare
  | IdentityProviderListResponse.AccessPasskeys;

export namespace IdentityProviderListResponse {
  export interface AccessCentrify {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessCentrify.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessCentrify.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessCentrify {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your centrify account url
       */
      centrify_account?: string;

      /**
       * Your centrify app id
       */
      centrify_app_id?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessFacebook {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: IdentityProvidersAPI.GenericOAuthConfig;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessFacebook.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessFacebook {
    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessGitHub {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: IdentityProvidersAPI.GenericOAuthConfig;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessGitHub.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessGitHub {
    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessGoogle {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessGoogle.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessGoogle.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessGoogle {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessGoogleApps {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessGoogleApps.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessGoogleApps.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessGoogleApps {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your companies TLD
       */
      apps_domain?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Configures the prompt behavior for Google authentication.
       */
      prompt?: 'none' | 'consent' | 'select_account';

      /**
       * Whether to use a previously authenticated Access email as a Google login hint
       * when exactly one email matches the Workspace domain.
       */
      use_login_hint?: boolean;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessLinkedin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: IdentityProvidersAPI.GenericOAuthConfig;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessLinkedin.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessLinkedin {
    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessOIDC {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOIDC.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessOIDC.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessOIDC {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * The authorization_endpoint URL of your IdP
       */
      auth_url?: string;

      /**
       * The jwks_uri endpoint of your IdP to allow the IdP keys to sign the tokens
       */
      certs_url?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Enable Proof Key for Code Exchange (PKCE)
       */
      pkce_enabled?: boolean;

      /**
       * OAuth scopes
       */
      scopes?: Array<string>;

      /**
       * The token_endpoint URL of your IdP. Updates that change its origin (scheme,
       * host, or port) require client_secret in the request. Path-only changes do not
       * require client_secret.
       */
      token_url?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessDuo {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessDuo.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessDuo.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessDuo {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * The client ID from the Duo Generic OIDC Relying Party metadata.
       */
      client_id?: string;

      /**
       * The client secret from the Duo Generic OIDC Relying Party metadata.
       */
      client_secret?: string;

      /**
       * The issuer URL from the Duo Generic OIDC Relying Party metadata.
       */
      issuer_url?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessOkta {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOkta.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessOkta.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessOkta {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your okta authorization server id
       */
      authorization_server_id?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your okta account url
       */
      okta_account?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessOnelogin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOnelogin.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessOnelogin.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessOnelogin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your OneLogin account url
       */
      onelogin_account?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessPingone {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessPingone.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessPingone.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessPingone {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your PingOne environment identifier
       */
      ping_env_id?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessSAML {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessSAML.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessSAML.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessSAML {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * A list of SAML attribute names that will be added to your signed JWT token and
       * can be used in SAML policy rules.
       */
      attributes?: Array<string>;

      /**
       * The attribute name for email in the SAML response.
       */
      email_attribute_name?: string;

      /**
       * Enable SAML assertion encryption. When enabled, the Identity Provider will
       * encrypt SAML assertions using the certificate from the assigned certificate set.
       *
       * To enable encryption:
       *
       * 1. Create a certificate set via POST to
       *    `/identity_providers/{id}/saml_certificate`
       * 2. Set this field to `true` and include `saml_certificate_set_id` in the PUT
       *    request
       * 3. Configure the public certificate in your external Identity Provider
       *
       * Note: Requires `saml_certificate_set_id` to be set when `true`.
       */
      enable_encryption?: boolean;

      /**
       * Asks the IdP to reauthenticate the user for each SAML authentication request.
       */
      force_authn?: boolean;

      /**
       * Add a list of attribute names that will be returned in the response header from
       * the Access callback.
       */
      header_attributes?: Array<Config.HeaderAttribute>;

      /**
       * X509 certificate to verify the signature in the SAML authentication response.
       * Mutually exclusive with `metadata_url`.
       */
      idp_public_certs?: Array<string>;

      /**
       * IdP Entity ID or Issuer URL
       */
      issuer_url?: string;

      /**
       * The maximum URL length the IdP accepts for the SSO redirect URL. When the
       * constructed SSO URL would exceed this length, the RelayState is stored
       * server-side and a short nonce is passed to the IdP instead. Set this if your IdP
       * enforces a URL length limit.
       */
      max_sso_url_length?: number;

      /**
       * HTTPS URL of the IdP's SAML metadata document from which Access reads the
       * signing certificates used to verify SAML authentication responses. Mutually
       * exclusive with `idp_public_certs`.
       */
      metadata_url?: string;

      /**
       * Sign the SAML authentication request with Access credentials. To verify the
       * signature, use the public key from the Access certs endpoints.
       */
      sign_request?: boolean;

      /**
       * URL to send the SAML authentication requests to
       */
      sso_target_url?: string;
    }

    export namespace Config {
      export interface HeaderAttribute {
        /**
         * attribute name from the IDP
         */
        attribute_name?: string;

        /**
         * header that will be added on the request to the origin
         */
        header_name?: string;
      }
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessYandex {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: IdentityProvidersAPI.GenericOAuthConfig;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessYandex.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessYandex {
    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessOnetimepin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOnetimepin.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessOnetimepin.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessOnetimepin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      redirect_url?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessCloudflare {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessCloudflare.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessCloudflare.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessCloudflare {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      redirect_url?: string;

      /**
       * When enabled, only users who are members of your Cloudflare account can
       * authenticate through this identity provider. When disabled, any user with a
       * Cloudflare account can authenticate, subject to your Access policies.
       */
      restrict_to_account_members?: boolean;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }

  export interface AccessPasskeys {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessPasskeys.Config;

    /**
     * The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * The type of identity provider. To determine the value for a specific provider,
     * refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProvidersAPI.IdentityProviderType;

    /**
     * UUID.
     */
    id?: string;

    /**
     * Indicates that the identity provider is immutable and cannot be updated or
     * deleted via the API.
     */
    read_only?: boolean;

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    saml_certificate_set?: AccessPasskeys.SAMLCertificateSet;

    /**
     * The UID of the SAML encryption certificate set assigned to this Identity
     * Provider. Only present for SAML identity providers with encryption configured.
     * Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * The configuration settings for enabling a System for Cross-Domain Identity
     * Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProvidersAPI.IdentityProviderSCIMConfig;
  }

  export namespace AccessPasskeys {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * When enabled, the Access login page automatically prompts the user to
       * authenticate with a passkey.
       */
      login_page_auto_prompt?: boolean;

      redirect_url?: string;
    }

    /**
     * The SAML encryption certificate set details, including current and previous
     * certificates. Only present for SAML identity providers with a certificate set
     * assigned.
     */
    export interface SAMLCertificateSet {
      /**
       * Timestamp when the certificate set was created
       */
      created_at: string;

      /**
       * Unique identifier for the certificate set
       */
      uid: string;

      /**
       * Timestamp when the certificate set was last updated (e.g., during rotation)
       */
      updated_at: string;

      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      current_certificate?: SAMLCertificateSet.CurrentCertificate;

      /**
       * The previous certificate, maintained during rotation to ensure continuity. Null
       * if no rotation has occurred. Mirrors the structure of `saml_certificate`.
       */
      previous_certificate?: unknown | null;
    }

    export namespace SAMLCertificateSet {
      /**
       * The currently active certificate used for encrypting SAML assertions
       */
      export interface CurrentCertificate {
        /**
         * Indicates whether this is the currently active certificate
         */
        is_current: boolean;

        /**
         * Certificate expiration date. Certificates are automatically rotated 30 days
         * before expiration.
         */
        not_after: string;

        /**
         * PEM-encoded X.509 certificate containing the public key. Configure this
         * certificate in your external SAML Identity Provider to enable encryption.
         */
        public_certificate: string;

        /**
         * Unique identifier for the certificate
         */
        uid: string;
      }
    }
  }
}

export interface IdentityProviderDeleteResponse {
  /**
   * UUID.
   */
  id?: string;
}

export type IdentityProviderCreateParams =
  | IdentityProviderCreateParams.AzureAD
  | IdentityProviderCreateParams.AccessCentrify
  | IdentityProviderCreateParams.AccessFacebook
  | IdentityProviderCreateParams.AccessGitHub
  | IdentityProviderCreateParams.AccessGoogle
  | IdentityProviderCreateParams.AccessGoogleApps
  | IdentityProviderCreateParams.AccessLinkedin
  | IdentityProviderCreateParams.AccessOIDC
  | IdentityProviderCreateParams.AccessDuo
  | IdentityProviderCreateParams.AccessOkta
  | IdentityProviderCreateParams.AccessOnelogin
  | IdentityProviderCreateParams.AccessPingone
  | IdentityProviderCreateParams.AccessSAML
  | IdentityProviderCreateParams.AccessYandex
  | IdentityProviderCreateParams.AccessOnetimepin
  | IdentityProviderCreateParams.AccessCloudflare
  | IdentityProviderCreateParams.AccessPasskeys;

export declare namespace IdentityProviderCreateParams {
  export interface AzureAD {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AzureAD.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AzureAD {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * Should Cloudflare try to load authentication contexts from your account
       */
      conditional_access_enabled?: boolean;

      /**
       * Your Azure directory uuid
       */
      directory_id?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Indicates the type of user interaction that is required. prompt=login forces the
       * user to enter their credentials on that request, negating single-sign on.
       * prompt=none is the opposite. It ensures that the user isn't presented with any
       * interactive prompt. If the request can't be completed silently by using
       * single-sign on, the Microsoft identity platform returns an interaction_required
       * error. prompt=select_account interrupts single sign-on providing account
       * selection experience listing all the accounts either in session or any
       * remembered account or an option to choose to use a different account altogether.
       */
      prompt?: 'login' | 'select_account' | 'none';

      /**
       * Should Cloudflare try to load groups from your account
       */
      support_groups?: boolean;
    }
  }

  export interface AccessCentrify {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessCentrify.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessCentrify {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your centrify account url
       */
      centrify_account?: string;

      /**
       * Your centrify app id
       */
      centrify_app_id?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;
    }
  }

  export interface AccessFacebook {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: GenericOAuthConfigParam;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export interface AccessGitHub {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: GenericOAuthConfigParam;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export interface AccessGoogle {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessGoogle.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessGoogle {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;
    }
  }

  export interface AccessGoogleApps {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessGoogleApps.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessGoogleApps {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your companies TLD
       */
      apps_domain?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Configures the prompt behavior for Google authentication.
       */
      prompt?: 'none' | 'consent' | 'select_account';

      /**
       * Whether to use a previously authenticated Access email as a Google login hint
       * when exactly one email matches the Workspace domain.
       */
      use_login_hint?: boolean;
    }
  }

  export interface AccessLinkedin {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: GenericOAuthConfigParam;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export interface AccessOIDC {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOIDC.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessOIDC {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * The authorization_endpoint URL of your IdP
       */
      auth_url?: string;

      /**
       * The jwks_uri endpoint of your IdP to allow the IdP keys to sign the tokens
       */
      certs_url?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Enable Proof Key for Code Exchange (PKCE)
       */
      pkce_enabled?: boolean;

      /**
       * OAuth scopes
       */
      scopes?: Array<string>;

      /**
       * The token_endpoint URL of your IdP. Updates that change its origin (scheme,
       * host, or port) require client_secret in the request. Path-only changes do not
       * require client_secret.
       */
      token_url?: string;
    }
  }

  export interface AccessDuo {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessDuo.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessDuo {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * The client ID from the Duo Generic OIDC Relying Party metadata.
       */
      client_id?: string;

      /**
       * The client secret from the Duo Generic OIDC Relying Party metadata.
       */
      client_secret?: string;

      /**
       * The issuer URL from the Duo Generic OIDC Relying Party metadata.
       */
      issuer_url?: string;
    }
  }

  export interface AccessOkta {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOkta.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessOkta {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your okta authorization server id
       */
      authorization_server_id?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your okta account url
       */
      okta_account?: string;
    }
  }

  export interface AccessOnelogin {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOnelogin.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessOnelogin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your OneLogin account url
       */
      onelogin_account?: string;
    }
  }

  export interface AccessPingone {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessPingone.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessPingone {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your PingOne environment identifier
       */
      ping_env_id?: string;
    }
  }

  export interface AccessSAML {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessSAML.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessSAML {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * A list of SAML attribute names that will be added to your signed JWT token and
       * can be used in SAML policy rules.
       */
      attributes?: Array<string>;

      /**
       * The attribute name for email in the SAML response.
       */
      email_attribute_name?: string;

      /**
       * Enable SAML assertion encryption. When enabled, the Identity Provider will
       * encrypt SAML assertions using the certificate from the assigned certificate set.
       *
       * To enable encryption:
       *
       * 1. Create a certificate set via POST to
       *    `/identity_providers/{id}/saml_certificate`
       * 2. Set this field to `true` and include `saml_certificate_set_id` in the PUT
       *    request
       * 3. Configure the public certificate in your external Identity Provider
       *
       * Note: Requires `saml_certificate_set_id` to be set when `true`.
       */
      enable_encryption?: boolean;

      /**
       * Asks the IdP to reauthenticate the user for each SAML authentication request.
       */
      force_authn?: boolean;

      /**
       * Add a list of attribute names that will be returned in the response header from
       * the Access callback.
       */
      header_attributes?: Array<Config.HeaderAttribute>;

      /**
       * X509 certificate to verify the signature in the SAML authentication response.
       * Mutually exclusive with `metadata_url`.
       */
      idp_public_certs?: Array<string>;

      /**
       * IdP Entity ID or Issuer URL
       */
      issuer_url?: string;

      /**
       * The maximum URL length the IdP accepts for the SSO redirect URL. When the
       * constructed SSO URL would exceed this length, the RelayState is stored
       * server-side and a short nonce is passed to the IdP instead. Set this if your IdP
       * enforces a URL length limit.
       */
      max_sso_url_length?: number;

      /**
       * HTTPS URL of the IdP's SAML metadata document from which Access reads the
       * signing certificates used to verify SAML authentication responses. Mutually
       * exclusive with `idp_public_certs`.
       */
      metadata_url?: string;

      /**
       * Sign the SAML authentication request with Access credentials. To verify the
       * signature, use the public key from the Access certs endpoints.
       */
      sign_request?: boolean;

      /**
       * URL to send the SAML authentication requests to
       */
      sso_target_url?: string;
    }

    export namespace Config {
      export interface HeaderAttribute {
        /**
         * attribute name from the IDP
         */
        attribute_name?: string;

        /**
         * header that will be added on the request to the origin
         */
        header_name?: string;
      }
    }
  }

  export interface AccessYandex {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: GenericOAuthConfigParam;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export interface AccessOnetimepin {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOnetimepin.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessOnetimepin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {}
  }

  export interface AccessCloudflare {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessCloudflare.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessCloudflare {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * When enabled, only users who are members of your Cloudflare account can
       * authenticate through this identity provider. When disabled, any user with a
       * Cloudflare account can authenticate, subject to your Access policies.
       */
      restrict_to_account_members?: boolean;
    }
  }

  export interface AccessPasskeys {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessPasskeys.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessPasskeys {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * When enabled, the Access login page automatically prompts the user to
       * authenticate with a passkey.
       */
      login_page_auto_prompt?: boolean;
    }
  }
}

export type IdentityProviderUpdateParams =
  | IdentityProviderUpdateParams.AzureAD
  | IdentityProviderUpdateParams.AccessCentrify
  | IdentityProviderUpdateParams.AccessFacebook
  | IdentityProviderUpdateParams.AccessGitHub
  | IdentityProviderUpdateParams.AccessGoogle
  | IdentityProviderUpdateParams.AccessGoogleApps
  | IdentityProviderUpdateParams.AccessLinkedin
  | IdentityProviderUpdateParams.AccessOIDC
  | IdentityProviderUpdateParams.AccessDuo
  | IdentityProviderUpdateParams.AccessOkta
  | IdentityProviderUpdateParams.AccessOnelogin
  | IdentityProviderUpdateParams.AccessPingone
  | IdentityProviderUpdateParams.AccessSAML
  | IdentityProviderUpdateParams.AccessYandex
  | IdentityProviderUpdateParams.AccessOnetimepin
  | IdentityProviderUpdateParams.AccessCloudflare
  | IdentityProviderUpdateParams.AccessPasskeys;

export declare namespace IdentityProviderUpdateParams {
  export interface AzureAD {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AzureAD.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AzureAD {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * Should Cloudflare try to load authentication contexts from your account
       */
      conditional_access_enabled?: boolean;

      /**
       * Your Azure directory uuid
       */
      directory_id?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Indicates the type of user interaction that is required. prompt=login forces the
       * user to enter their credentials on that request, negating single-sign on.
       * prompt=none is the opposite. It ensures that the user isn't presented with any
       * interactive prompt. If the request can't be completed silently by using
       * single-sign on, the Microsoft identity platform returns an interaction_required
       * error. prompt=select_account interrupts single sign-on providing account
       * selection experience listing all the accounts either in session or any
       * remembered account or an option to choose to use a different account altogether.
       */
      prompt?: 'login' | 'select_account' | 'none';

      /**
       * Should Cloudflare try to load groups from your account
       */
      support_groups?: boolean;
    }
  }

  export interface AccessCentrify {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessCentrify.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessCentrify {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your centrify account url
       */
      centrify_account?: string;

      /**
       * Your centrify app id
       */
      centrify_app_id?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;
    }
  }

  export interface AccessFacebook {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: GenericOAuthConfigParam;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export interface AccessGitHub {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: GenericOAuthConfigParam;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export interface AccessGoogle {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessGoogle.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessGoogle {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;
    }
  }

  export interface AccessGoogleApps {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessGoogleApps.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessGoogleApps {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your companies TLD
       */
      apps_domain?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Configures the prompt behavior for Google authentication.
       */
      prompt?: 'none' | 'consent' | 'select_account';

      /**
       * Whether to use a previously authenticated Access email as a Google login hint
       * when exactly one email matches the Workspace domain.
       */
      use_login_hint?: boolean;
    }
  }

  export interface AccessLinkedin {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: GenericOAuthConfigParam;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export interface AccessOIDC {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOIDC.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessOIDC {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * The authorization_endpoint URL of your IdP
       */
      auth_url?: string;

      /**
       * The jwks_uri endpoint of your IdP to allow the IdP keys to sign the tokens
       */
      certs_url?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Enable Proof Key for Code Exchange (PKCE)
       */
      pkce_enabled?: boolean;

      /**
       * OAuth scopes
       */
      scopes?: Array<string>;

      /**
       * The token_endpoint URL of your IdP. Updates that change its origin (scheme,
       * host, or port) require client_secret in the request. Path-only changes do not
       * require client_secret.
       */
      token_url?: string;
    }
  }

  export interface AccessDuo {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessDuo.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessDuo {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * The client ID from the Duo Generic OIDC Relying Party metadata.
       */
      client_id?: string;

      /**
       * The client secret from the Duo Generic OIDC Relying Party metadata.
       */
      client_secret?: string;

      /**
       * The issuer URL from the Duo Generic OIDC Relying Party metadata.
       */
      issuer_url?: string;
    }
  }

  export interface AccessOkta {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOkta.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessOkta {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Your okta authorization server id
       */
      authorization_server_id?: string;

      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your okta account url
       */
      okta_account?: string;
    }
  }

  export interface AccessOnelogin {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOnelogin.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessOnelogin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your OneLogin account url
       */
      onelogin_account?: string;
    }
  }

  export interface AccessPingone {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessPingone.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessPingone {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * Custom claims
       */
      claims?: Array<string>;

      /**
       * Your OAuth Client ID
       */
      client_id?: string;

      /**
       * Your OAuth Client Secret
       */
      client_secret?: string;

      /**
       * The claim name for email in the id_token response.
       */
      email_claim_name?: string;

      /**
       * Your PingOne environment identifier
       */
      ping_env_id?: string;
    }
  }

  export interface AccessSAML {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessSAML.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessSAML {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * A list of SAML attribute names that will be added to your signed JWT token and
       * can be used in SAML policy rules.
       */
      attributes?: Array<string>;

      /**
       * The attribute name for email in the SAML response.
       */
      email_attribute_name?: string;

      /**
       * Enable SAML assertion encryption. When enabled, the Identity Provider will
       * encrypt SAML assertions using the certificate from the assigned certificate set.
       *
       * To enable encryption:
       *
       * 1. Create a certificate set via POST to
       *    `/identity_providers/{id}/saml_certificate`
       * 2. Set this field to `true` and include `saml_certificate_set_id` in the PUT
       *    request
       * 3. Configure the public certificate in your external Identity Provider
       *
       * Note: Requires `saml_certificate_set_id` to be set when `true`.
       */
      enable_encryption?: boolean;

      /**
       * Asks the IdP to reauthenticate the user for each SAML authentication request.
       */
      force_authn?: boolean;

      /**
       * Add a list of attribute names that will be returned in the response header from
       * the Access callback.
       */
      header_attributes?: Array<Config.HeaderAttribute>;

      /**
       * X509 certificate to verify the signature in the SAML authentication response.
       * Mutually exclusive with `metadata_url`.
       */
      idp_public_certs?: Array<string>;

      /**
       * IdP Entity ID or Issuer URL
       */
      issuer_url?: string;

      /**
       * The maximum URL length the IdP accepts for the SSO redirect URL. When the
       * constructed SSO URL would exceed this length, the RelayState is stored
       * server-side and a short nonce is passed to the IdP instead. Set this if your IdP
       * enforces a URL length limit.
       */
      max_sso_url_length?: number;

      /**
       * HTTPS URL of the IdP's SAML metadata document from which Access reads the
       * signing certificates used to verify SAML authentication responses. Mutually
       * exclusive with `idp_public_certs`.
       */
      metadata_url?: string;

      /**
       * Sign the SAML authentication request with Access credentials. To verify the
       * signature, use the public key from the Access certs endpoints.
       */
      sign_request?: boolean;

      /**
       * URL to send the SAML authentication requests to
       */
      sso_target_url?: string;
    }

    export namespace Config {
      export interface HeaderAttribute {
        /**
         * attribute name from the IDP
         */
        attribute_name?: string;

        /**
         * header that will be added on the request to the origin
         */
        header_name?: string;
      }
    }
  }

  export interface AccessYandex {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: GenericOAuthConfigParam;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export interface AccessOnetimepin {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessOnetimepin.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessOnetimepin {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {}
  }

  export interface AccessCloudflare {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessCloudflare.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessCloudflare {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * When enabled, only users who are members of your Cloudflare account can
       * authenticate through this identity provider. When disabled, any user with a
       * Cloudflare account can authenticate, subject to your Access policies.
       */
      restrict_to_account_members?: boolean;
    }
  }

  export interface AccessPasskeys {
    /**
     * Body param: The configuration parameters for the identity provider. To view the
     * required parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    config: AccessPasskeys.Config;

    /**
     * Body param: The name of the identity provider, shown to users on the login page.
     */
    name: string;

    /**
     * Body param: The type of identity provider. To determine the value for a specific
     * provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    type: IdentityProviderTypeParam;

    /**
     * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
     * Zone ID.
     */
    account_id?: string;

    /**
     * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
     * Account ID.
     */
    zone_id?: string;

    /**
     * Body param: The UID of the SAML encryption certificate set assigned to this
     * Identity Provider. Only present for SAML identity providers with encryption
     * configured. Create a certificate set via POST to
     * `/identity_providers/{id}/saml_certificate`.
     */
    saml_certificate_set_id?: string;

    /**
     * Body param: The configuration settings for enabling a System for Cross-Domain
     * Identity Management (SCIM) with the identity provider.
     */
    scim_config?: IdentityProviderSCIMConfigParam;
  }

  export namespace AccessPasskeys {
    /**
     * The configuration parameters for the identity provider. To view the required
     * parameters for a specific provider, refer to our
     * [developer documentation](https://developers.cloudflare.com/cloudflare-one/identity/idp-integration/).
     */
    export interface Config {
      /**
       * When enabled, the Access login page automatically prompts the user to
       * authenticate with a passkey.
       */
      login_page_auto_prompt?: boolean;
    }
  }
}

export interface IdentityProviderListParams extends V4PagePaginationArrayParams {
  /**
   * Path param: The Account ID to use for this endpoint. Mutually exclusive with the
   * Zone ID.
   */
  account_id?: string;

  /**
   * Path param: The Zone ID to use for this endpoint. Mutually exclusive with the
   * Account ID.
   */
  zone_id?: string;

  /**
   * Query param: Indicates to Access to only retrieve identity providers that have
   * the System for Cross-Domain Identity Management (SCIM) enabled.
   */
  scim_enabled?: string;
}

export interface IdentityProviderDeleteParams {
  /**
   * The Account ID to use for this endpoint. Mutually exclusive with the Zone ID.
   */
  account_id?: string;

  /**
   * The Zone ID to use for this endpoint. Mutually exclusive with the Account ID.
   */
  zone_id?: string;
}

export interface IdentityProviderGetParams {
  /**
   * The Account ID to use for this endpoint. Mutually exclusive with the Zone ID.
   */
  account_id?: string;

  /**
   * The Zone ID to use for this endpoint. Mutually exclusive with the Account ID.
   */
  zone_id?: string;
}

IdentityProviders.SCIM = SCIM;
IdentityProviders.BaseSCIM = BaseSCIM;
IdentityProviders.SAMLCertificate = SAMLCertificate;
IdentityProviders.BaseSAMLCertificate = BaseSAMLCertificate;

export declare namespace IdentityProviders {
  export {
    type AzureAD as AzureAD,
    type GenericOAuthConfig as GenericOAuthConfig,
    type IdentityProvider as IdentityProvider,
    type IdentityProviderSCIMConfig as IdentityProviderSCIMConfig,
    type IdentityProviderType as IdentityProviderType,
    type IdentityProviderListResponse as IdentityProviderListResponse,
    type IdentityProviderDeleteResponse as IdentityProviderDeleteResponse,
    type IdentityProviderListResponsesV4PagePaginationArray as IdentityProviderListResponsesV4PagePaginationArray,
    type IdentityProviderCreateParams as IdentityProviderCreateParams,
    type IdentityProviderUpdateParams as IdentityProviderUpdateParams,
    type IdentityProviderListParams as IdentityProviderListParams,
    type IdentityProviderDeleteParams as IdentityProviderDeleteParams,
    type IdentityProviderGetParams as IdentityProviderGetParams,
  };

  export { SCIM as SCIM, BaseSCIM as BaseSCIM };

  export {
    SAMLCertificate as SAMLCertificate,
    BaseSAMLCertificate as BaseSAMLCertificate,
    type SAMLCertificateCreateResponse as SAMLCertificateCreateResponse,
    type SAMLCertificateCreateParams as SAMLCertificateCreateParams,
  };
}
