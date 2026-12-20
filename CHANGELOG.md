# Changelog

## 7.5.0 (2026-12-01)

Full Changelog: [v7.4.0...v7.5.0](https://github.com/cloudflare/cloudflare-typescript/compare/v7.4.0...v7.5.0)

This release adds the Analytics Engine SQL, Workers Observability issues and agent
traces, Zero Trust regions and trust settings, Firewall payload logging, and Zone OHTTP
gateway APIs, plus new methods across AI Gateway, Realtime Kit, Workers for Platforms,
and Zero Trust devices. It also changes pagination for several `list()` methods and
removes or renames a number of request and response fields. See the
[v7.5.0 Migration Guide](./docs/migration-guides/v7.5.0-migration-guide.md) before
upgrading. The `cloudflare migrate` tool has not been updated for these changes;
affected call sites must be updated by hand.

---

### Breaking Changes

#### Removed Methods

- `cloudforceOne.threatEvents.bulkCreateRelationships()` -- removed along with the
  `ThreatEventBulkCreateRelationshipsParams` and `ThreatEventBulkCreateRelationshipsResponse` types

#### Pagination and return type changes

The following `list()` methods changed pagination type. Auto-pagination
(`for await (const item of ...)`) continues to work, but code that reads
page-level fields or assigns the page to a typed variable must be updated:

| Method | Before | After |
|--------|--------|-------|
| `hostnames.settings.tls.list()` | `TLSListResponsesSinglePage` | `TLSListResponsesV4PagePaginationArray` |
| `keylessCertificates.list()` | `KeylessCertificatesSinglePage` | `KeylessCertificatesV4PagePaginationArray` |
| `mtlsCertificates.list()` | `MTLSCertificatesSinglePage` | `MTLSCertificatesV4PagePaginationArray` |
| `originTLSClientAuth.list()` | `OriginTLSClientAuthListResponsesSinglePage` | `OriginTLSClientAuthListResponsesV4PagePaginationArray` |
| `originTLSClientAuth.hostnameCertificates.list()` | `HostnameCertificateListResponsesSinglePage` | `HostnameCertificateListResponsesV4PagePaginationArray` |
| `originTLSClientAuth.zoneCertificates.list()` | `ZoneCertificateListResponsesSinglePage` | `ZoneCertificateListResponsesV4PagePaginationArray` |
| `pages.projects.domains.list()` | `DomainListResponsesSinglePage` | `DomainListResponsesV4PagePaginationArray` |
| `queues.list()` | `QueuesSinglePage` | `QueuesV4PagePaginationArray` |
| `zeroTrust.networks.virtualNetworks.list()` | `VirtualNetworksSinglePage` | `VirtualNetworksV4PagePaginationArray` |
| `tenants.accounts.list()` | `AccountListResponsesV4PagePaginationArray` | `AccountListResponsesSinglePage` |
| `zeroTrust.devices.deploymentGroups.list()` | `DeploymentGroupsV4PagePaginationArray` | `DeploymentGroupListResponse` (no longer paginated) |

The `...SinglePage` / `...V4PagePaginationArray` type aliases that were replaced
have been removed. `tenants.accounts.list()` and `zeroTrust.devices.deploymentGroups.list()`
no longer accept `page` and `per_page`. `DeploymentGroupListResponse` is
`Array<DeploymentGroup>`.

Other return type changes:

- `web3.hostnames.ipfsUniversalPaths.contentLists.entries.list()` now returns
  `EntryListResponse` (previously `EntryListResponse | null`).

#### Removed and renamed request params

- `accounts.update()` -- `type` removed.
- `alerting.destinations.webhooks.update()` -- `url` and `secret` removed.
- `dns.settings.zone.edit()` and `dns.settings.account.edit()` (`zone_defaults`) --
  `foundation_dns` removed (also removed from the `get()` and `edit()` responses).
- `originCACertificates.list()` -- `limit` and `offset` removed; use `page` and `per_page`.
- `stream.webhooks.update()` -- the duplicate `notification_url` body param was removed; use
  `notificationUrl`.
- `turnstile.widgets.create()` -- the unused `direction`, `filter`, `order`, `page`, and
  `per_page` params were removed.
- `turnstile.widgets.update()` -- `region` removed; a widget's region can only be set at creation.
- `zeroTrust.networks.subnets.warp.edit()` -- `network` removed.
- `realtimeKit.activeSession.kickParticipants()` -- `participant_ids` is now required and
  `custom_participant_ids` was removed.
- `securityTXT.update()` -- `contact` and `expires` are now required.
- `cloudforceOne.threatSignals.articles.list()` and `cloudforceOne.threatSignals.search.search()` --
  `feed_id` is now `Array<string>` instead of `string`.
- `pipelines.list()` -- `per_page` is now a `number` instead of a `string`.
- `zeroTrust.casb.applications.list()` -- `environment` is now `'fedramp' | 'standard'` instead
  of `string`.
- `urlScanner.scans.create()` -- `CD`, `CW`, `GD`, `GU`, `HT`, `LR`, `MA`, and `MM` are no longer
  accepted `country` values.

#### Removed and renamed response fields

- `calls.turn.create()` -- `TURNCreateResponse.key` renamed to `secret`.
- `realtimeKit.sessions.getSessionTranscripts()` -- `sessionId` renamed to `session_id`.
- `ssl.certificatePacks.create()` -- `CertificatePackCreateResponse` no longer includes
  `certificates`, `cloudflare_branding`, `dcv_delegation_records`, `primary_certificate`,
  `validation_errors`, or `validation_records`, and its nested `Certificate`,
  `DCVDelegationRecord`, `ValidationError`, and `ValidationRecord` types were removed. Use
  `ssl.certificatePacks.get()` for the full certificate pack.
- `customHostnames` -- `custom_certificate` and `custom_key` were removed from the `ssl` object
  in create, edit, get, and list responses (and in the `certificatePack.certificates.update()`
  response).
- `networkInterconnects.interconnects` -- `account` and `owner` were removed from the physical
  and GCP partner interconnect bodies in create, get, and list responses.
- `realtimeKit.activeSession.kickParticipants()` -- kicked participant entries no longer include
  `created_at`, `updated_at`, `email`, `name`, or `picture`.
- `securityTXT.get()` -- `contact` and `expires` are no longer optional.
- `zones.holds` -- `ZoneHold.include_subdomains` is now `boolean` instead of `string`.
- Fields that are now optional or nullable: `originCACertificates` `csr`, `hostnames`,
  `request_type`, and `requested_validity`; `acm.customTrustStore` `updated_at`;
  `googleTagGateway.config` `hideOriginalIp`; `radar.entities.asns` `confidenceLevel`;
  `r2.temporaryCredentials` `TemporaryCredential.permission`; the `end` field of workflow instance steps; `ended_at` in Realtime Kit sessions and
  active sessions; and `bgp` / `bgp_mode` in `networkInterconnects.cnis`.
- `zeroTrust.riskScoring.get()` -- `event_details` is now `{ [key: string]: unknown }`
  instead of `unknown`.

#### Union member renumbering

New variants were added in the middle of some unions, so the numbered
`...UnionMemberN` interfaces now refer to different shapes. Code that imports these
interfaces must be updated; code that passes object literals or narrows on a
discriminator field is unaffected.

- `cloudforceOne.threatEvents.list()` `search` filters (new `notIn` and `containsAny` operators).
- `workflows.versions` graph nodes (new step runner and dynamic step nodes).
- `realtimeKit.meetings` and `realtimeKit.recordings` storage configuration (new `cloudflare`
  storage type).

---

### Features

#### Analytics Engine

Added a new top-level `analyticsEngine` resource.

- `analyticsEngine.sql.query()`

#### Workers Observability

- `workers.observability.issues.update()`, `.list()`, `.add()`, `.get()`, `.group()`, `.notify()`,
  `.occurrences()`, `.remove()`, `.summary()`, `.ungroup()`
- `workers.observability.issues.automations.create()`, `.update()`, `.list()`, `.delete()`, `.get()`
- `workers.observability.agents.traces.list()`, `.events()`, `.get()`

#### Zero Trust

- `zeroTrust.regions.update()`, `.list()`, `.delete()`, `.get()`
- `zeroTrust.organizations.trustSettings.update()`, `.delete()`, `.get()`, `.replace()`
- `zeroTrust.devices.devices.update()`
- `zeroTrust.devices.overrideCodes.create()`
- `zeroTrust.tunnels.cloudflared.configurations.delete()`

#### Other new resources

- `firewall.payloadLogging.update()`, `.delete()`, `.get()`
- `zones.ohttpGateway.create()`, `.delete()`, `.get()`
- `securityCenter.state.update()`, `.get()`
- `browserRendering.script.create()`, `.execute()`
- `customPages.previewTokens.create()`
- `alerting.policies.email.details()`, `.unsubscribe()`

#### New methods on existing resources

- `addressing.addressMaps.zones.update()`, `.delete()`
- `aiGateway.billing.topup.eligibility()`, `.getEligibility()`, `.limits()`
- `alerting.policies.test()`
- `containers.usage()`
- `emailSecurity.submissions.create()`
- `networkInterconnects.interconnects.loaDefaultName()`
- `realtimeKit.activeSession.muteParticipants()`, `.muteAllParticipants()`
- `realtimeKit.apps.getAppByID()`, `.updateAppByID()`
- `realtimeKit.livestreams.getLivestreamSessionDetailsForMeeting()`, `.getLivestreamSessionsForSession()`
- `realtimeKit.meetings.replaceParticipant()`, `.revokeParticipantToken()`
- `realtimeKit.webhooks.getAllWebhooks()`
- `workersForPlatforms.dispatch.namespaces.update()`, `.edit()`

#### Other additions

- Workers: new `worker_loader` binding type.
- Zones: new `avif` zone setting.
- Resource tagging: new `app_library_application` tagged resource type.
- Bot management: new `site_insights_sharing_enabled` setting.
- Queues: `queues.create()` accepts `settings` (`delivery_delay`, `message_retention_period`).
- Realtime Kit: recordings support the `cloudflare` storage type.

---

### Bug Fixes

- **workers:** `workers.scripts.content.get()` and
  `workersForPlatforms.dispatch.namespaces.scripts.content.get()` now send `Accept: */*`
  instead of the invalid `Accept: string`. Both still return a raw `Response`.
- **workers:** `workers.beta.workers.versions.profile()` now sends
  `Accept: application/protobuf`.
- **publishing:** npm releases are published via OIDC trusted publishing.


## 7.4.0 (2026-11-05)

Full Changelog: [v7.3.0...v7.4.0](https://github.com/cloudflare/cloudflare-typescript/compare/v7.3.0...v7.4.0)

This release removes several resources and types, changes a number of return and
pagination types, and reworks the AI Search namespace endpoints. See the
[v7.4.0 Migration Guide](./docs/migration-guides/v7.4.0-migration-guide.md)
before upgrading. The `cloudflare migrate` tool has not been updated for these
changes; affected call sites must be updated by hand.

---

### Breaking Changes

#### Removed Resources

- `magicCloudNetworking` -- the entire top-level resource has been removed, along
  with all of its sub-resources: `catalogSyncs`, `catalogSyncs.prebuiltPolicies`,
  `onRamps`, `onRamps.addressSpaces`, `cloudIntegrations`, and `resources`.
- `registrar.domains` -- removed.

#### Removed Methods

- `accounts.payBadDebt.create()` -- removed along with the `PayBadDebtCreateResponse` type
- `tenants.get()` -- removed along with the `Tenant` type
- `tenants.accountTypes.list()` -- removed along with the `AccountTypeListResponse` type
- `tenants.entitlements.get()` -- removed along with the `TenantEntitlements` type
- `tenants.memberships.list()` -- removed along with the `TenantMembership` type
- `tenantCustomNameservers.create()`, `.delete()`, `.get()` -- removed along with
  the `TenantCustomNameserverCreateResponse`, `TenantCustomNameserverDeleteResponse`,
  and `TenantCustomNameserverGetResponse` types
- `browserRendering.devtools.browser.connect()`, `.launch()` -- removed
- `browserRendering.devtools.browser.page.get()` -- removed

#### Removed Types

- `Shared.LoadBalancerPreview`
- `brandProtection.Info`, `brandProtection.Submit`
- `intel.whois.Whois`
- `precursor.EnforcementRule` and `precursor.EnforcementRuleParam`
- `magicTransit.sites.wans.WANStaticAddressingParam` -- use `WANStaticAddressing` instead
- `organizations.organizationProfile.OrganizationProfileParam` -- use `OrganizationProfile` instead

#### Pagination and return type changes

The following `list()` methods changed pagination type. Auto-pagination
(`for await (const item of ...)`) continues to work, but code that reads
page-level fields or assigns the page to a typed variable must be updated:

| Method | Before | After |
|--------|--------|-------|
| `rulesets.list()` | `RulesetListResponsesCursorPagination` | `RulesetListResponse` (no longer paginated) |
| `rulesets.phases.versions.list()` | `VersionListResponsesSinglePage` | `VersionListResponse` (no longer paginated) |
| `rulesets.versions.list()` | `VersionListResponsesSinglePage` | `VersionListResponse` (no longer paginated) |
| `tenants.accounts.list()` | `TenantAccountsSinglePage` | `AccountListResponsesV4PagePaginationArray` |
| `user.tenants.list()` | `OrganizationsSinglePage` | `TenantListResponsesSinglePage` |
| `diagnostics.endpointHealthchecks.list()` | `EndpointHealthcheckListResponse` | `EndpointHealthcheckListResponsesSinglePage` (now paginated) |
| `zeroTrust.resourceLibrary.applications.list()` | `ApplicationListResponsesSinglePage` | `ApplicationListResponsesCursorPaginationAfter` |
| `zeroTrust.resourceLibrary.categories.list()` | `CategoryListResponsesSinglePage` | `CategoryListResponsesCursorPaginationAfter` |

`tenants.accounts.list()` now also accepts a params object and returns
`AccountListResponse` elements (the `TenantAccounts` element type was removed).

Other return type changes:

- `zeroTrust.access.users.lastSeenIdentity.get()` now returns
  `LastSeenIdentityGetResponse` instead of `Identity`.
- `accounts.subscriptions.bulk.create()` now returns `BulkCreateResponse`
  (previously `BulkCreateResponse | null`).
- `workersForPlatforms.dispatch.namespaces.scripts.tags.delete()` now returns
  `TagDeleteResponse` (previously `TagDeleteResponse | null`).
- `vectorize.indexes.getByIDs()` now returns `IndexGetByIDsResponsesSinglePage`
  (previously `IndexGetByIDsResponse | null`).

#### AI Search endpoint changes

The `name` path parameter on all `aiSearch.namespaces.instances` methods (and the
nested `instances.jobs` and `instances.items` resources) has been renamed to
`namespace`. The endpoints changed from
`/accounts/{account_id}/ai-search/namespaces/{name}/...` to
`/accounts/{account_id}/ai-search/namespaces/{namespace}/...`. The positional
argument is unchanged in position; only its name changed.

---

### Features

#### K2 Streams

Added a new top-level `k2` resource for managing K2 streams.

- `k2.streams.create()`, `.update()`, `.list()`, `.delete()`, `.get()`
- `k2.streams.subscriptions.list()`

Stream input toggles (HTTP and Workers bindings) are modeled as a simple
`{ enabled: boolean }` shape.

#### Monetization

Added a new top-level `monetization` resource.

- `monetization.rules.update()`, `.delete()`, `.deleteRule()`, `.editRule()`, `.get()`, `.getRule()`

#### Zero Trust CWS (`zeroTrust.cws`)

Added a new `zeroTrust.cws` resource group.

- `zeroTrust.cws.basicAuthCredentials.create()`, `.list()`, `.delete()`, `.get()`,
  and `basicAuthCredentials.secrets.create()`, `.list()`, `.delete()`, `.get()`
- `zeroTrust.cws.deployments`, `domainACLs`, `policies`, `policySets`,
  `regoMetadata`, `regoModules`, `workloads` -- each with `create()`, `update()`,
  `list()`, `delete()`, `get()`
- `zeroTrust.cws.tenantStructures.create()`, `.update()`, `.list()`, `.delete()`,
  `.get()`, and `tenantStructures.nodes.create()`, `.update()`, `.list()`,
  `.delete()`, `.batch()`, `.get()`

#### Other new resources

- `dns.settings.account.nameserverSets.create()`, `.list()`, `.delete()`, `.get()`
- `billing.spendPolicies.create()`, `.update()`, `.list()`, `.delete()`, `.get()`,
  `billing.spendPolicies.audit.list()`, `billing.spendPolicies.activity.list()`
- `r2.buckets.jobs.create()`, `.list()`, `.get()`
- `zeroTrust.access.userPopulations.create()`, `.update()`, `.list()`, `.delete()`,
  `.get()`, and `userPopulations.users.create()`, `.update()`, `.list()`,
  `.delete()`, `.get()`, `.replace()`
- `zeroTrust.access.logs.jitRequests.list()`, `.get()`
- `zeroTrust.access.users.mfaAuthenticators.delete()`, `zeroTrust.access.users.passkeys.delete()`
- `zeroTrust.access.mfa.authenticatorCatalog.list()`
- `zeroTrust.casb.posture.assetSchemas.list()`, `.get()`
- `zeroTrust.dlp.validators.list()`, `.get()`, and
  `validators.proximityWords.create()`, `.update()`, `.list()`, `.delete()`, `.get()`
- `zeroTrust.gateway.dnsDestinationIPs.list()`

#### New methods on existing resources

- `workers.beta.workers.versions.profile()`
- `apiGateway.discovery.operations.edit()`
- `d1.database.undelete()`
- `zeroTrust.identityProviders.scim.groups.delete()`, `.get()`
- `zeroTrust.identityProviders.scim.users.delete()`, `.get()`
- `zeroTrust.access.customPages.validate()`
- `zeroTrust.casb.posture.findingTypes.create()`, `.update()`, `.delete()`, `.validate()`
- `aiSearch.namespaces.instances.move()`

## 7.3.0 (2026-10-02)

Full Changelog: [v7.2.0...v7.3.0](https://github.com/cloudflare/cloudflare-typescript/compare/v7.2.0...v7.3.0)

---

### Breaking Changes

#### Removed Methods

- `addressing.addressMaps.zones.update()` -- removed along with the `ZoneUpdateResponse` type
- `addressing.addressMaps.zones.delete()` -- removed along with the `ZoneDeleteResponse` type

#### Pagination changes

- `emailSecurity.phishguard.reports.list()` now returns a `V4PagePaginationArray` instead of a `SinglePage`. Auto-pagination
  (`for await (const report of ...)`) is unchanged; code that reads page-level fields may need updating.

---

### Features

#### Containers

Added a new top-level `containers` resource for managing container applications, instances, rollouts, versions, images,
and registries.

- `containers.applications.create()`, `.list()`, `.get()`, `.edit()`, `.delete()`
- `containers.applications.instances.list()`, `.get()`, `.listV1()`
- `containers.applications.rollouts.create()`
- `containers.applications.versions.list()`
- `containers.images.prepare()`
- `containers.registries.create()`, `.list()`, `.delete()`, `.credentials.generate()`

#### R2 Data Catalog

Added a new top-level `basinCatalog` resource.

- `basinCatalog.list()`, `.get()`, `.enable()`, `.disable()`, `.delete()`
- `basinCatalog.credentials.create()`
- `basinCatalog.namespaces.list()`, `basinCatalog.namespaces.tables.list()`
- `basinCatalog.maintenanceConfigs.get()`, `.update()`
- `basinCatalog.namespaces.tables.maintenanceConfigs.get()`, `.update()`

#### Cloudforce One threat signals

Added a new `cloudforceOne.threatSignals` resource.

- `threatSignals.search.search()`
- `threatSignals.articles.list()`, `.get()`, `.edit()`, `.bulkEdit()`, `.content.get()`, `.skillOutputs.get()`,
  `.tags.create()`, `.tags.delete()`, `.tags.generate()`
- `threatSignals.categories.list()`
- `threatSignals.feeds.create()`, `.list()`, `.edit()`, `.delete()`, `.poll()`, `.raw.get()`, `.skills.get()`,
  `.skills.update()`
- `threatSignals.indicators.list()`
- `threatSignals.skills.create()`, `.list()`, `.get()`, `.edit()`, `.delete()`, `.tagCategories.get()`,
  `.tagCategories.update()`

#### Other new methods

- `cache.invalidate()` and `cache.invalidateEnvironment()`
- `registrar.transferCheck()`

---

## 7.2.0 (2026-09-25)

Full Changelog: [v7.1.0...v7.2.0](https://github.com/cloudflare/cloudflare-typescript/compare/v7.1.0...v7.2.0)

---

### Breaking Changes

#### Removed Methods

- `realtimeKit.livestreams.createIndependentLivestream()` -- removed along with `LivestreamCreateIndependentLivestreamResponse` type

#### End-of-life APIs

The legacy Rate Limiting and WAF overrides APIs have reached end of life and now respond with `410 Gone`. All methods
on these resources now return `void`, and their model types have been removed.

| Resource | Methods | Removed Types |
|----------|---------|---------------|
| `rateLimits` | `create()`, `list()`, `delete()`, `edit()`, `get()` | `RateLimit`, `RateLimitsV4PagePaginationArray`, `RateLimitDeleteResponse` |
| `firewall.waf.overrides` | `create()`, `update()`, `list()`, `delete()`, `get()` | `Override`, `OverridesV4PagePaginationArray`, `OverrideDeleteResponse` |

Migrate to the [Rulesets API](https://developers.cloudflare.com/ruleset-engine/) (`rulesets`) for rate limiting and
managed ruleset overrides.

#### R2 `jurisdiction` parameter renamed

The `jurisdiction` header parameter on all `r2.buckets` methods (including `cors`, `domains.custom`,
`domains.managed`, `eventNotifications`, `lifecycle`, `locks`, `objects`, and `sippy`) is now named
`'cf-r2-jurisdiction'`. The allowed values now also include `'us'` and `'fedramp-high'`.

```ts
// Before
await client.r2.buckets.get('my-bucket', { account_id, jurisdiction: 'eu' });

// After
await client.r2.buckets.get('my-bucket', { account_id, 'cf-r2-jurisdiction': 'eu' });
```

#### `addressing.addressMaps.accounts` path parameters

`update()` and `delete()` now take the member account ID as the positional argument, and `address_map_id` is a
required param. The unused `body` param on `update()` has been removed. The endpoint is now
`/accounts/{account_id}/addressing/address_maps/{address_map_id}/accounts/{member_account_id}`.

```ts
// Before
await client.addressing.addressMaps.accounts.update(addressMapID, { account_id, body: {} });
await client.addressing.addressMaps.accounts.delete(addressMapID, { account_id });

// After
await client.addressing.addressMaps.accounts.update(memberAccountID, { account_id, address_map_id: addressMapID });
await client.addressing.addressMaps.accounts.delete(memberAccountID, { account_id, address_map_id: addressMapID });
```

The `cloudflare migrate` tool has been updated to rewrite these call sites.

#### `firewall.rules` bulk methods

The legacy Firewall Rules API is deprecated and returns `410 Gone`; use the
[Rulesets API](https://developers.cloudflare.com/ruleset-engine/) (`rulesets`) instead. To match the published schema,
`bulkEdit()` and `bulkUpdate()` no longer accept a `body` param and now require an `id` param.

```ts
// Before
await client.firewall.rules.bulkEdit({ zone_id, body: [...] });

// After
await client.firewall.rules.bulkEdit({ zone_id, id: ruleID });
```

#### Empty `body` params removed

The following methods no longer accept a placeholder `body` param. Remove `body: {}` from call sites.

- `accounts.tokens.value.update()`
- `addressing.addressMaps.ips.update()`, `addressing.addressMaps.zones.update()`
- `cache.cacheReserve.clear()`
- `dns.records.scan()`
- `dns.zoneTransfers.forceAXFR.create()`
- `dns.zoneTransfers.outgoing.disable()`, `enable()`, `forceNotify()`
- `emailRouting.disable()`, `emailRouting.enable()`
- `magicTransit.ipsecTunnels.pskGenerate()`
- `stream.keys.create()`
- `workers.scripts.tail.create()`
- `zeroTrust.access.bookmarks.create()`, `update()`
- `zeroTrust.gateway.certificates.activate()`, `deactivate()`

```ts
// Before
await client.dns.records.scan({ zone_id, body: {} });

// After
await client.dns.records.scan({ zone_id });
```

#### Other parameter changes

- `browserRendering` -- params for `content`, `json`, `links`, `markdown`, `pdf`, `scrape`, `screenshot`,
  `snapshot`, and `accessibilityTree` are now a union of `Variant0` (requires `url`) and `Variant1` (requires
  `html`). Code that declares these param types explicitly must provide exactly one of `url` or `html`.
- `magicTransit.connectors` -- `primary` and `site_id` removed from `create()`, `update()`, and `edit()` params and
  from all responses
- `cloudforceOne.threatEvents.tags` -- `actorCategoryConfidence`, `analyticPriority`, `attributionConfidence`,
  `attributionConfidenceScore`, `motiveConfidence`, `originCountryConfidence`, and `originCountryTlp` removed from
  `create()` and `edit()` params; these fields and `originCountryISOAlpha3` removed from responses
- `pipelines.sinks`, `pipelines.streams` -- `schema.format` removed from `create()` params and responses; `force`
  removed from `delete()` params
- `workflows.instances.events.create()`, `workflows.instances.bulk()` -- `body` is now required

#### Return Type Changes

| Resource | Method | Old Return Type | New Return Type |
|----------|--------|----------------|-----------------|
| `pageShield` | `get()` | `Setting \| null` | `PageShieldGetResponse \| null` |
| `pageShield.connections` | `list()` | `ConnectionsSinglePage` | `ConnectionListResponsesSinglePage` |
| `pageShield.connections` | `get()` | `Connection \| null` | `ConnectionGetResponse \| null` |
| `pageShield.scripts` | `list()` | `ScriptsSinglePage` | `ScriptListResponsesSinglePage` |
| `schemaValidation.schemas` | `delete()` | `SchemaDeleteResponse` | `SchemaDeleteResponse \| null` |
| `cache.originCloudRegions` | `update()` | `OriginCloudRegion` | `OriginCloudRegionUpdateResponse` |
| `cache.originCloudRegions` | `list()` | `OriginCloudRegionsV4PagePaginationArray` | `OriginCloudRegionListResponsesV4PagePaginationArray` |
| `cache.originCloudRegions` | `get()` | `OriginCloudRegion` | `OriginCloudRegionGetResponse` |
| `hyperdrive.configs` | `create()` | `Hyperdrive` | `ConfigCreateResponse` |
| `hyperdrive.configs` | `update()` | `Hyperdrive` | `ConfigUpdateResponse` |
| `hyperdrive.configs` | `list()` | `HyperdrivesV4PagePaginationArray` | `ConfigListResponsesV4PagePaginationArray` |
| `hyperdrive.configs` | `edit()` | `Hyperdrive` | `ConfigEditResponse` |
| `hyperdrive.configs` | `get()` | `Hyperdrive` | `ConfigGetResponse` |
| `mtlsCertificates` | `list()` | `MTLSCertificateListResponsesSinglePage` | `MTLSCertificatesSinglePage` |
| `mtlsCertificates` | `delete()` | `MTLSCertificateDeleteResponse` | `MTLSCertificate` |
| `mtlsCertificates` | `get()` | `MTLSCertificateGetResponse` | `MTLSCertificate` |
| `snippets.rules` | `update()` | `RuleUpdateResponse` | `RuleUpdateResponsesSinglePage` |
| `snippets.rules` | `list()` | `RuleListResponse` | `RuleListResponsesSinglePage` |
| `snippets.rules` | `delete()` | `RuleDeleteResponse` | `RuleDeleteResponsesSinglePage` |
| `snippets.rules` | `get()` | `RuleGetResponse` | `RuleGetResponsesSinglePage` |
| `workers.scripts.deployments` | `list()` | `DeploymentListResponse` | `DeploymentListResponsesV4PagePagination` |
| `zeroTrust.devices.overrideCodes` | `list()` | `OverrideCodeListResponsesSinglePage` | `OverrideCodeListResponse \| null` |
| `zeroTrust.organizations` | `list()` | `Organization` | `OrganizationListResponse` |
| `zeroTrust.gateway.lists.items` | `list()` | `GatewayItemsSinglePage` | `GatewayItemsV4PagePaginationArray` |
| `zeroTrust.gateway.pacfiles` | `list()` | `PacfileListResponsesSinglePage` | `PacfileListResponsesV4PagePaginationArray` |
| `emailRouting.dns` | `delete()` | `DNSRecordsSinglePage` | `Settings` |
| `waitingRooms` | `create()`, `update()`, `edit()`, `get()` | `WaitingRoom` | `WaitingRoom \| null` |
| `waitingRooms` | `delete()` | `WaitingRoomDeleteResponse` | `WaitingRoomDeleteResponse \| null` |
| `waitingRooms.page` | `preview()` | `PagePreviewResponse` | `PagePreviewResponse \| null` |
| `waitingRooms.events` | `create()`, `update()`, `edit()`, `get()` | `Event` | `Event \| null` |
| `waitingRooms.events` | `delete()` | `EventDeleteResponse` | `EventDeleteResponse \| null` |
| `waitingRooms.events.details` | `get()` | `DetailGetResponse` | `DetailGetResponse \| null` |
| `waitingRooms.statuses` | `get()` | `StatusGetResponse` | `StatusGetResponse \| null` |
| `waitingRooms.settings` | `update()` | `SettingUpdateResponse` | `SettingUpdateResponse \| null` |
| `waitingRooms.settings` | `edit()` | `SettingEditResponse` | `SettingEditResponse \| null` |
| `waitingRooms.settings` | `get()` | `SettingGetResponse` | `SettingGetResponse \| null` |

Paginated `list()` methods that moved from `SinglePage` to `V4PagePagination*` now auto-paginate across pages when
iterated with `for await`. The `mtlsCertificates` change reverts the per-method response types introduced in 7.1.0.

#### Removed Types

- `Setting` (on `pageShield`) -- replaced by `PageShieldUpdateResponse` (for `edit()`) and `PageShieldGetResponse` (for `get()`)
- `Policy` (on `pageShield.policies`) -- replaced by per-method response types
- `Connection`, `ConnectionsSinglePage` (on `pageShield.connections`) -- replaced by `ConnectionListResponse`, `ConnectionListResponsesSinglePage`
- `Script`, `ScriptsSinglePage` (on `pageShield.scripts`) -- replaced by `ScriptListResponse`, `ScriptListResponsesSinglePage`
- `LivestreamCreateIndependentLivestreamResponse` (on `realtimeKit.livestreams`) -- removed with method
- `SchemaDeleteResponse` changed from `interface { id: string }` to `type = unknown` -- users accessing `.id` on the result will see a type error
- `HealthCheckParam` (on `magicTransit`) -- removed; `health_check` params now reference types scoped to each interconnect method (e.g. `CfInterconnectUpdateParams.HealthCheck`)
- 72 `WorkersBindingKind*` types removed from `workers.scripts.versions.VersionListResponse` -- the `bindings` field in `VersionListResponse.Resources` is now typed as an empty `Bindings` interface rather than an explicit union of binding variants
- `OriginCloudRegion`, `OriginCloudRegionsV4PagePaginationArray` (on `cache.originCloudRegions`) -- replaced by per-method response types
- `Configuration`, `HyperdrivesV4PagePaginationArray` (on `hyperdrive`) -- replaced by `ConfigCreateResponse`, `ConfigListResponse`, etc.
- `MTLSCertificateListResponse`, `MTLSCertificateDeleteResponse`, `MTLSCertificateGetResponse`, `MTLSCertificateListResponsesSinglePage` (on `mtlsCertificates`) -- replaced by `MTLSCertificate`
- `ClipResource`, `BaseClipResource` (on `stream`) -- renamed to `Clip`, `BaseClip`; the former `Clip` model interface has been removed (`stream.clip.create()` returns `Video`)
- `State` (on `cache.cacheReserve`)
- `CacheVariant` (on `cache.variants`)
- `Aegis` (on `zones.settings`)
- `Info`, `Submit` (on `brandProtection`)
- `Whois` (on `intel.whois`)
- `FallbackDomainPolicy` (on `zeroTrust.devices.policies`)
- `Connection` (on `zeroTrust.tunnels`)
- `OverrideCodeListResponsesSinglePage` (on `zeroTrust.devices.overrideCodes`)
- `GatewayItemsSinglePage` (on `zeroTrust.gateway.lists`) -- replaced by `GatewayItemsV4PagePaginationArray`
- `PacfileListResponsesSinglePage` (on `zeroTrust.gateway.pacfiles`) -- replaced by `PacfileListResponsesV4PagePaginationArray`

#### Removed Response Fields

- `apiGateway.operations`, `apiGateway.userSchemas.operations` -- `features.schema_info.learned_available` and
  `features.schema_info.active_schema.is_learned`
- `radar.annotations.list()`, `radar.annotations.outages.get()` -- `asnsDetails[].locations`
- `radar.trafficAnomalies.get()` -- `asnDetails.locations`
- `schemaValidation.settings.operations.bulkEdit()` -- `operation_id` on each item
- `stream.webhooks.update()`, `stream.webhooks.get()` -- `notification_url`
- `tokenValidation.configuration.credentials.update()` -- `errors`, `messages`, `success` envelope fields
- `urlScanner.scans.get()` -- `meta.processors.robotsTxt.data[].rules['*']`
- `user.billing.profile.get()` -- `device_data`, `payment_gateway`, `payment_nonce`, `use_legacy`
- `zones.plans` (`AvailableRatePlan`) -- `legacy_discount`

---

### Features

#### New Resources

- **`managedDefense.vulnerabilityDiscovery.repositories`** -- `create()`, `list()`, `get()`
- **`managedDefense.vulnerabilityDiscovery.scans`** -- `create()`, `list()`, `get()`, `getReport()`
- **`managedDefense.vulnerabilityDiscovery.reports`** -- `get()`
- **`fieldExtractors`** -- `update()`, `delete()`, `get()`
- **`accounts.subscriptions.cancelReason`** -- `create()`, `get()`
- **`accounts.subscriptions.actions`** -- `append()`
- **`accounts.subscriptions.bulk`** -- `create()`
- **`accounts.entitlements`** -- `list()`
- **`accounts.paymentMethods`** -- `create()`, `update()`, `list()`, `delete()`, `get()`, `setAsDefault()`
- **`accounts.payInvoice`** -- `create()`
- **`accounts.payBadDebt`** -- `create()`
- **`accounts.receipts`** -- `pdf()`
- **`accounts.invoices`** -- `edit()`
- **`accounts.clientSecret`** -- `create()`
- **`billing.profiles.paymentMethod`** -- `create()`
- **`billing.credits`** -- `get()`
- **`billing.history`** -- `list()`
- **`billing.badDebt`** -- `get()`
- **`billing.unpaidInvoice`** -- `get()`
- **`billing.ratePlans`** -- `get()`
- **`user.spectrumAnalytics.zones.reports`** -- `get()`
- **`zones.nel`** -- `edit()`, `get()`
- **`zones.entitlements`** -- `list()`
- **`zones.observability.tracing.settings`** -- `update()`, `delete()`, `get()`
- **`zones.observability.tracing.rules`** -- `update()`, `delete()`, `get()`
- **`emailSecurity.settings.contentPolicies`** -- `create()`, `list()`, `delete()`, `batch()`, `edit()`, `get()`
- **`emailSending.suppressions`** -- `create()`, `list()`, `delete()`, `edit()`, `get()`, `import()`
- **`logpush.transformers`** -- `create()`, `update()`, `list()`, `delete()`, `get()`, `preview()`
- **`logpush.transformers.content`** -- `get()`
- **`logpush.transformers.versions`** -- `list()`
- **`spectrum.protocols`** -- `list()`
- **`magicTransit.bgpFilterProfiles`** -- `create()`, `update()`, `list()`, `delete()`, `get()`
- **`registrar.transferIn`** -- `create()`
- **`registrar.transferInStatus`** -- `get()`
- **`zeroTrust.casb.posture.policies`** -- `create()`, `update()`, `list()`, `delete()`, `get()`
- **`abuseReports.submitted`** -- `list()`, `get()`
- **`abuseReports.submitted.emails`** -- `list()`
- **`browserRendering.devtools.browser.liveView`** -- `create()`

#### New Methods

- `accounts.subscriptions.cancelDowngrade()`, `getByIdentifier()`
- `billing.addressValidation()`
- `billing.profiles.create()`, `update()`, `delete()`, `updateBillingEmail()`
- `ssl.recommendations.get()`
- `emailSecurity.settings.allowPolicies.batch()`
- `emailSecurity.settings.blockSenders.batch()`
- `emailSecurity.settings.domains.create()`, `update()`, `batch()`
- `emailSecurity.settings.trustedDomains.batch()`
- `emailSending.subdomains.edit()`
- `addressing.prefixes.bgpPrefixes.delete()`
- `hyperdrive.configs.restart()`
- `r2DataCatalog.delete()`
- `zeroTrust.resourceLibrary.applications.create()`, `update()`, `delete()`
- `realtimeKit.presets.replacePresetByID()`
- `contentScanning.payloads.update()`
- `tokenValidation.configuration.credentials.edit()`

#### New Types

- `Host`, `Status`, `ValidationMethod` (on `ssl.certificatePacks`) and `CertificateAuthority` (on `acm.totalTLS`) -- restored
- `FieldType`, `ListField`, `SourceField`, `StructField` (on `pipelines`)
- `cloudforceOne.threatEvents.tags` -- annotated value types for tag attribution and confidence fields

---

### Chores

- Updated the `cloudflare migrate` tool configuration for `addressing.addressMaps.accounts` and new methods
- Updated the method lists in `MIGRATION.md`

---

## 7.1.0 (2026-08-17)

Full Changelog: [v7.0.0...v7.1.0](https://github.com/cloudflare/cloudflare-typescript/compare/v7.0.0...v7.1.0)

---

### Breaking Changes

#### Resource Restructuring

- `cloudforceOne.threatEvents.indicatorTypes` has been renamed to `cloudforceOne.threatEvents.indicators`

#### Removed Methods

- `intel.attackSurfaceReport.issues.dismiss()` -- removed along with `IssueDismissResponse` type
- `moq.relays.tokens.rotate()` -- removed along with `TokenRotateResponse` type

#### Return Type Changes

| Resource | Method | Old Return Type | New Return Type |
|----------|--------|----------------|-----------------|
| `zones.ct.alerting` | `edit()` | `AlertingEditResponse` | `CTAlertingSubscription` |
| `zones.ct.alerting` | `get()` | `AlertingGetResponse` | `CTAlertingSubscription` |
| `mtlsCertificates` | `list()` | `MTLSCertificatesSinglePage` | `MTLSCertificateListResponsesSinglePage` |
| `mtlsCertificates` | `delete()` | `MTLSCertificate` | `MTLSCertificateDeleteResponse` |
| `mtlsCertificates` | `get()` | `MTLSCertificate` | `MTLSCertificateGetResponse` |
| `hostnames.settings.tls` | `get()` | `TLSGetResponsesSinglePage` | `Setting` |
| `hyperdrive.configs` | `list()` | `HyperdrivesSinglePage` | `HyperdrivesV4PagePaginationArray` |

#### Removed Types

- `AlertingEditResponse`, `AlertingGetResponse` (on `zones.ct.alerting`) -- replaced by `CTAlertingSubscription`
- `MTLSCertificate`, `MTLSCertificatesSinglePage` (on `mtlsCertificates`) -- replaced by per-method response types
- `Host`, `Status`, `ValidationMethod` (on `ssl.certificatePacks`)
- `CertificateAuthority` (on `acm.totalTLS`)
- `HostnameAssociation` (on `certificateAuthorities.hostnameAssociations`)
- `Status` (on `customCertificates`)
- `TLSGetResponse`, `TLSGetResponsesSinglePage` (on `hostnames.settings.tls`)

#### Endpoint Changes

| Resource | Method | Old Endpoint | New Endpoint |
|----------|--------|-------------|--------------|
| `accounts.subscriptions` | `create()` | `POST /accounts/{account_id}/subscriptions` | `POST /{accounts_or_zones}/{account_or_zone_id}/subscriptions` |
| `accounts.subscriptions` | `get()` | `GET /accounts/{account_id}/subscriptions` | `GET /{accounts_or_zones}/{account_or_zone_id}/subscriptions` |
| `loadBalancers` | `create()`, `update()`, `list()`, `delete()`, `edit()`, `get()` | `/zones/{zone_id}/load_balancers/...` | `/{accounts_or_zones}/{account_or_zone_id}/load_balancers/...` |
| `billing.usage` | `paygo()` | `GET /accounts/{account_id}/paygo-usage` | `GET /accounts/{account_id}/billable-usage` |
| `hostnames.settings.tls` | `get()` | `GET /zones/{zone_id}/hostnames/settings/{setting_id}` | `GET /zones/{zone_id}/hostnames/settings/{setting_id}/{hostname}` |

---

### Features

#### New Resources

- **`analyticsQuery`** -- `summary()`, `timeseries()`, `topN()` for analytics queries
- **`analyticsQuery.dataSecurity.contentFindings`** -- `topN()`
- **`analyticsQuery.dataSecurity.findings`** -- `summary()`, `timeseries()`
- **`accounts.speedSettings.transformations`** -- `get()`
- **`zones.transformationsAllowedOrigins`** -- `edit()`, `get()`
- **`zones.transformationsC2pa`** -- `edit()`, `get()`
- **`customHostnames.quota`** -- `get()`
- **`dns.dnssec.zsk`** -- `list()`
- **`emailRouting.accountRules`** -- `list()`
- **`intel.urls`** -- `get()`
- **`intel.sinkholes.ingresses`** -- `create()`, `update()`, `delete()`, `get()`
- **`magicTransit.connectors.interrupts`** -- `create()`, `list()`
- **`pages.projects.deployments.tails`** -- `create()`, `delete()`
- **`pages.assets`** -- `checkMissing()`, `upload()`, `upsertHashes()`
- **`precursor`** -- `update()`, `get()`
- **`registrar.extensions`** -- `list()`, `get()`
- **`registrarSandbox`** -- `check()`, `search()` with sub-resources for `registrations`, `registrationStatus`, `updateStatus`, and `extensions`
- **`cloudforceOne.threatEvents.aggregate`** -- `list()`
- **`cloudforceOne.threatEvents.graphql`** -- `create()`
- **`cloudforceOne.threatEvents.graph`** -- `list()`
- **`cloudforceOne.threatEvents.queries`** -- `create()`, `list()`, `delete()`, `edit()`, `get()`
- **`cloudforceOne.threatEvents.relationships`** -- `list()`
- **`cloudforceOne.threatEvents.indicators`** -- with sub-resources for `aggregate`, `types`, `byDataset`, and `byDataset.tags`
- **`cloudforceOne.threatEvents.categories.catalog`** -- `list()`
- **`cloudforceOne.threatEvents.datasets.events`** -- `get()`
- **`cloudforceOne.threatEvents.tags`** -- with sub-resources for `categories`, `indicators`, and `indicators.byDataset`
- **`cloudforceOne.threatEvents.targetIndustries`** -- with sub-resources for `byDataset` and `catalog`
- **`radar.bgp.routes.upstreams`** -- `timeseries()`
- **`radar.bgp.routes.paths`** -- `list()`
- **`zeroTrust.casb.applications.authMethods`** -- `list()`
- **`zeroTrust.casb.posture`** -- with sub-resources for `findings`, `exports`, `findingTypes`, `findingTypes.remediationTypes`, `content`, `remediations.jobs`, `webhooks`, and `webhooks.jobs`
- **`zeroTrust.networks.subnets.initialResolvedIP`** -- `update()`, `get()`

#### New Methods on Existing Resources

- **`emailSecurity.settings.domains.bulkDelete()`** -- `DELETE /accounts/{account_id}/email-security/settings/domains`
- **`emailRouting.update()`** -- `PUT /zones/{zone_id}/email/routing`
- **`emailRouting.edit()`** -- `PATCH /zones/{zone_id}/email/routing`
- **`emailRouting.rules.list()`** -- `GET /{accounts_or_zones}/{account_or_zone_id}/email/routing/rules`
- **`logs.logExplorer.datasets.delete()`** -- `DELETE /{accounts_or_zones}/{account_or_zone_id}/logs/explorer/datasets/{dataset_id}`
- **`queues.messages.peek()`** -- `POST /accounts/{account_id}/queues/{queue_id}/messages/peek`
- **`queues.messages.purge()`** -- `POST /accounts/{account_id}/queues/{queue_id}/messages/purge`
- **`addressing.prefixes.validate()`** -- `POST /accounts/{account_id}/addressing/prefixes/{prefix_id}/validate`
- **`billing.usage.getAccountUsageInfoV1()`** -- `GET /accounts/{account_id}/billable-usage/info`
- **`billing.usage.getAccountUsageV1()`** -- `GET /accounts/{account_id}/billable-usage`
- **`billing.usage.getAccountUsageV2()`** -- `GET /accounts/{account_id}/billable/usage`
- **`billing.usage.paygoInfo()`** -- `GET /accounts/{account_id}/billable-usage/info`
- **`intel.sinkholes.create()`**, **`update()`**, **`delete()`**, **`get()`** -- CRUD for sinkholes
- **`pages.projects.getUploadToken()`** -- `GET /accounts/{account_id}/pages/projects/{project_name}/upload-token`
- **`zeroTrust.casb.applications.list()`**, **`get()`** -- list and get CASB applications
- **`zeroTrust.casb.integrations`** -- `create()`, `update()`, `list()`, `delete()`, `get()`, `pause()`, `resume()`
- **`hostnames.settings.tls.list()`** -- `GET /zones/{zone_id}/hostnames/settings/{setting_id}`
- **`moq.relays.tokens.create()`**, **`list()`**, **`delete()`** -- token management
- **`cloudforceOne.threatEvents.bulkCreateRelationships()`** -- bulk create relationships
- **`cloudforceOne.threatEvents.datasets.delete()`** -- delete datasets
- **`cloudforceOne.threatEvents.tags.list()`**, **`delete()`**, **`edit()`** -- tag management
- **`resourceTagging.summary.get()`** -- `GET /accounts/{account_id}/tags/summary`
- **`aiAudit.robots.bulkGet()`**, **`get()`** -- AI audit robot data

---

### Chores

- Updated `@arethetypeswrong/cli` from ^0.17.0 to ^0.18.0
- Fixed `repository` field in `package.json`

---

## 7.0.0 (2026-07-09)

Full Changelog: [v6.5.0...v7.0.0](https://github.com/cloudflare/cloudflare-typescript/compare/v6.5.0...v7.0.0)

This is a major release with significant breaking changes to the SDK internals and API surface.
The SDK now uses the builtin Web fetch API, has zero runtime dependencies, and adopts a new
parameter convention for methods with multiple path parameters. A migration CLI is included to
help automate code updates.

Please read through the breaking changes below and the [Migration Guide](./MIGRATION.md) before
upgrading. You can also run the automated migration tool:

```sh
npx cloudflare migrate ./your/src/folders
```

#### Known limitations of the migration tool

- **Not idempotent** -- running it a second time on already-migrated code will produce
  incorrect output. Run it once only.
- **Partial migrations** -- if you have manually updated some call sites to v7 style
  before running the tool, those call sites may be incorrectly transformed. Review
  the output diff carefully before committing.

---

### General Changes

#### Zero dependencies

The SDK no longer depends on `node-fetch`, `agentkeepalive`, `form-data-encoder`, `formdata-node`,
or `abort-controller`. It uses the builtin Web fetch API on all platforms. The `dependencies` field
in `package.json` is now empty.

#### New client options

- **`fetchOptions`** -- pass additional `RequestInit` options to every `fetch` call (e.g. custom
  `signal`, `keepalive`, `cache`). Per-request `fetchOptions` override the client-level default.
- **`logLevel`** / **`logger`** -- configure SDK logging. Defaults to `process.env['CLOUDFLARE_LOG']`
  or `'warn'`. Set `logLevel: 'debug'` for request/response tracing.

#### Removed client options

- **`httpAgent`** -- removed. Use `fetchOptions` to pass agent-like configuration instead.

#### Type changes

- `defaultHeaders` type changed from `Core.Headers` to `HeadersLike`
- `fetch` type changed from `Core.Fetch` to `Fetch`

#### Internal restructuring

The SDK internals have been reorganized:
- `src/core.ts` -> split into `src/core/` modules (`api-promise.ts`, `error.ts`, `pagination.ts`,
  `resource.ts`, `uploads.ts`)
- `src/_shims/` -> replaced by `src/internal/` (`builtin-types.ts`, `detect-platform.ts`,
  `errors.ts`, `headers.ts`, `parse.ts`, `shims.ts`, etc.)
- `src/index.ts` now re-exports from `src/client.ts`

Import paths for internal modules have changed. If you were importing from `cloudflare/core` or
`cloudflare/_shims`, update your imports accordingly.

---

### Breaking Changes

#### Named path parameters

Methods that take multiple path parameters now use named instead of positional arguments for all
but the _last_ path parameter. This prevents a common footgun where arguments could be accidentally
passed in the wrong order.

```ts
// Before (v6.x)
client.accounts.members.get(memberId, { account_id: '...' });

// After (v7.0.0)
client.accounts.members.get(memberID, { account_id: '...' });
```

For methods with 3+ path parameters, intermediate parameters move into the options object:

```ts
// Before (v6.x)
client.customHostnames.certificatePack.certificates.update(
  customHostnameId, certificatePackId, certificateId, { ...params }
);

// After (v7.0.0)
client.customHostnames.certificatePack.certificates.update(
  certificateID, { custom_hostname_id: '...', certificate_pack_id: '...', ...params }
);
```

This affects 232 methods across the SDK. See the [Migration Guide](./MIGRATION.md) for the
complete list.

#### Parameter name casing (`camelCase` -> `UPPER_ID`)

Path parameter argument names have been standardized from `camelCase` to `UPPER_ID` format
across 792 methods:

```ts
// Before (v6.x)
client.alerting.policies.get(policyId, { ...params });

// After (v7.0.0)
client.alerting.policies.get(policyID, { ...params });
```

While this is not a runtime breaking change (positional arguments work regardless of name),
it is a TypeScript compilation change if you were using named/destructured parameters.

#### Web types for `withResponse`, `asResponse`, and `APIError.headers`

The SDK now uses the builtin Web fetch API on all platforms. If you accessed `node-fetch`-specific
properties on response objects, you need to switch to standardized alternatives:

```ts
// Before (v6.x)
const res = await client.example.retrieve('id').asResponse();
res.body.pipe(process.stdout);

// After (v7.0.0)
import { Readable } from 'node:stream';
const res = await client.example.retrieve('id').asResponse();
Readable.fromWeb(res.body).pipe(process.stdout);
```

The `headers` property on `APIError` objects is now an instance of the Web `Headers` class
(previously `Record<string, string | null | undefined>`).

#### Return type changes

| Resource | Method | Old Return Type | New Return Type |
|----------|--------|----------------|-----------------|
| `zeroTrust.devices.dexTests` | `create()` | `DEXTestCreateResponse` | `SchemaHTTP` |
| `zeroTrust.devices.dexTests` | `update()` | `DEXTestUpdateResponse` | `SchemaHTTP` |
| `zeroTrust.devices.dexTests` | `list()` | `DEXTestListResponsesV4PagePaginationArray` | `SchemaHTTPSV4PagePaginationArray` |
| `zeroTrust.devices.dexTests` | `get()` | `DEXTestGetResponse` | `SchemaHTTP` |

#### Removed types

- `DEXTestCreateResponse` (use `SchemaHTTP`)
- `DEXTestUpdateResponse` (use `SchemaHTTP`)
- `DEXTestListResponse` (use `SchemaHTTPS`)
- `DEXTestGetResponse` (use `SchemaHTTP`)

#### Method renames (`Id` -> `ID`)

Several methods were renamed to use consistent `ID` casing:

| Resource | Old Method | New Method |
|----------|-----------|------------|
| `vectorize.indexes` | `deleteByIds()` | `deleteByIDs()` |
| `vectorize.indexes` | `getByIds()` | `getByIDs()` |
| `realtimeKit.meetings` | `getMeetingById()` | `getMeetingByID()` |
| `realtimeKit.meetings` | `replaceMeetingById()` | `replaceMeetingByID()` |
| `realtimeKit.meetings` | `updateMeetingById()` | `updateMeetingByID()` |
| `realtimeKit.presets` | `getPresetById()` | `getPresetByID()` |
| `realtimeKit.sessions` | `getParticipantDataFromPeerId()` | `getParticipantDataFromPeerID()` |
| `realtimeKit.webhooks` | `getWebhookById()` | `getWebhookByID()` |
| `realtimeKit.livestreams` | `getActiveLivestreamsForLivestreamId()` | `getActiveLivestreamsForLivestreamID()` |
| `realtimeKit.livestreams` | `getLivestreamSessionDetailsForSessionId()` | `getLivestreamSessionDetailsForSessionID()` |
| `realtimeKit.livestreams` | `getLivestreamSessionForLivestreamId()` | `getLivestreamSessionForLivestreamID()` |

#### Removed `fileFromPath` helper

The `Cloudflare.fileFromPath` static method and the named `fileFromPath` export have been removed.
Use native Node.js streams or the `toFile()` helper instead:

```ts
// Before (v6.x)
import Cloudflare, { fileFromPath } from 'cloudflare';
const file = await fileFromPath('path/to/file');

// After (v7.0.0)
import fs from 'node:fs';
const file = fs.createReadStream('path/to/file');
```

#### `APIClient` replaced by `BaseCloudflare`

The `APIClient` base class has been replaced:

```ts
// Before (v6.x)
import { APIClient } from 'cloudflare/core';

// After (v7.0.0)
import { BaseCloudflare } from 'cloudflare/client';
```

#### Page classes converted to type aliases

Per-method pagination classes (e.g. `AccountsV4PagePaginationArray`) are now type aliases instead
of classes. Runtime `instanceof` checks against them will break. Import the base pagination class
instead, or use them only at the type level.

#### `cloudflare/src` directory removed

The `cloudflare/src/*` import paths are no longer available. If your IDE auto-completed imports
from `cloudflare/src/...`, replace them with `cloudflare/...`.

---

### Features

#### New Resources

- **`registrar.registrations`** -- `create()`, `list()`, `edit()`, `get()` for domain registrations

#### New Methods

- **`accounts.logs.audit.history()`** -- `GET /accounts/{account_id}/logs/audit/{id}/history`
- **`accounts.logs.audit.productCategories()`** -- `GET /accounts/{account_id}/logs/audit/product_categories`
- **`organizations.logs.audit.history()`** -- `GET /organizations/{organization_id}/logs/audit/{id}/history`
- **`emailRouting.unlock()`** -- `POST /zones/{zone_id}/email/routing/unlock`
- **`emailRouting.addresses.edit()`** -- `PATCH /accounts/{account_id}/email/routing/addresses/{destination_address_identifier}`
- **`browserRendering.accessibilityTree.create()`** -- `POST /accounts/{account_id}/browser-rendering/accessibilityTree`

#### New Types

- `AuditHistoryResponse` (on `accounts.logs.audit` and `organizations.logs.audit`)
- `AuditProductCategoriesResponse` (on `accounts.logs.audit`)

#### Tree-shaking support

New `createClient` function and `PartialCloudflare` type exported from `cloudflare/tree-shakable`.
Every resource class now exports a `Base*` variant (e.g. `BaseAccounts`, `BaseZones`) for selective
imports, allowing bundlers to tree-shake unused resources and reduce bundle size.

```ts
import { createClient } from 'cloudflare/tree-shakable';
import { Zones } from 'cloudflare/resources/zones/zones';

const client = createClient({ resources: [Zones] });
```

#### Migration CLI

Automated codemod for v6 -> v7 migration. Handles path parameter reordering, casing changes,
and import path updates:

```sh
npx cloudflare migrate ./your/src/folders
```

---

### Bug Fixes

- **workflows:** move Workflow payload types into `Payload` namespace to avoid TS2717 duplicate
  identifier errors

---

### Chores

- Zero runtime dependencies (removed `node-fetch`, `agentkeepalive`, `form-data-encoder`,
  `formdata-node`, `abort-controller`)
- TypeScript upgraded to 5.8.3 (from ^4.8.2)
- ESLint upgraded to ^9.39.1 (from ^8.49.0)
- Node.js minimum version: 20 LTS
- Internal module restructuring (`src/core.ts` -> `src/core/`, `src/_shims/` -> `src/internal/`)

## 6.5.0 (2026-06-23)

Full Changelog: [v6.3.0...v6.5.0](https://github.com/cloudflare/cloudflare-typescript/compare/v6.3.0...v6.5.0)

### Features

* **ai-gateway:** add CustomProviders, 1 sub-resource ([456be6f](https://github.com/cloudflare/cloudflare-typescript/commit/456be6ff8e4a85de321f6ac2dd466e0d572f9e85))
* **email-auth:** add EmailAuth resource ([f424bee](https://github.com/cloudflare/cloudflare-typescript/commit/f424bee5791d76683534ba0721a1e79cba1c1954))
* **email-security:** add bulk investigation ([827bf4c](https://github.com/cloudflare/cloudflare-typescript/commit/827bf4c8a36b90217765eaed56b47206914d3ea5))
* **logs:** add log-explorer sub-resource ([5125978](https://github.com/cloudflare/cloudflare-typescript/commit/512597855200c2dd8015ae482061b6f0f9fbb2da))
* **magic-transit:** add cf1-sites sub-resource ([148612a](https://github.com/cloudflare/cloudflare-typescript/commit/148612a4e52573e0a2500fb06b38e352515206fc))
* **moq:** add MoQ resource ([2712713](https://github.com/cloudflare/cloudflare-typescript/commit/2712713470b5867c3cc8c6dc3371adf8e3656a1c))
* **tenants:** add Tenants resource ([035563c](https://github.com/cloudflare/cloudflare-typescript/commit/035563c1d81f5a1eb952179d4faf449191fe4732))
* **user:** add user tenants sub-resource ([803425f](https://github.com/cloudflare/cloudflare-typescript/commit/803425ff57f5195069325a02c967beefd56c5058))
* **zones:** add CT alerting sub-resource ([9a3dead](https://github.com/cloudflare/cloudflare-typescript/commit/9a3dead21a27e49473e8dccd21c066e5697ceef0))


### Chores

* **accounts:** update codegen output ([9f670fd](https://github.com/cloudflare/cloudflare-typescript/commit/9f670fd360d4a6248fc265c45040df86fccf4f0f))
* **aisearch:** update codegen output ([4d687e0](https://github.com/cloudflare/cloudflare-typescript/commit/4d687e0c8d179352c0473ec24fb451930c1b9614))
* **billing:** update codegen output ([db0b645](https://github.com/cloudflare/cloudflare-typescript/commit/db0b6457c57776ffcf65124e60483e219235a211))
* **browser-rendering:** update codegen output ([548a32f](https://github.com/cloudflare/cloudflare-typescript/commit/548a32f1add9bac6e3fa99cfe8af2c89173345f9))
* **cloudforce-one:** update codegen output ([e2aa54a](https://github.com/cloudflare/cloudflare-typescript/commit/e2aa54a9b7fc433221cbc57445a76590b25f81fd))
* **custom-hostnames:** update codegen output ([cc890d6](https://github.com/cloudflare/cloudflare-typescript/commit/cc890d67e1fd26348d6c40afb5f5e42f1423b880))
* **email-routing:** update codegen output ([90eea55](https://github.com/cloudflare/cloudflare-typescript/commit/90eea555f6e84cbc4002704af4b8e1645b842acb))
* **iam:** update codegen output ([ed876e6](https://github.com/cloudflare/cloudflare-typescript/commit/ed876e69b255c654646547704bb68d46793cae18))
* **intel:** update codegen output ([271795f](https://github.com/cloudflare/cloudflare-typescript/commit/271795fd9666ca952d8c48763682f8d509d544a4))
* **origin-tls-compliance-modes:** update codegen output ([704cd50](https://github.com/cloudflare/cloudflare-typescript/commit/704cd50a4a504842fcf4d04ee8959b53b8b135e3))
* **radar:** update codegen output ([8c02e68](https://github.com/cloudflare/cloudflare-typescript/commit/8c02e6818903b5afe4d0dd84d622a7473adcb331))
* **rulesets:** update codegen output ([edf0d01](https://github.com/cloudflare/cloudflare-typescript/commit/edf0d01dd93e2e64cd73f13732e89be1403f51ca))
* **ssl:** update codegen output ([667b5b3](https://github.com/cloudflare/cloudflare-typescript/commit/667b5b3cda91552db9614fe9d4af2e9442028d25))
* sync shared codegen files from staging-next ([6098a42](https://github.com/cloudflare/cloudflare-typescript/commit/6098a42d775eed6d5c446fa7537a2d5bd640e5d2))
* **workers-for-platforms:** update codegen output ([ef238e6](https://github.com/cloudflare/cloudflare-typescript/commit/ef238e61422201a42dbbf4094037bcaed85a80a9))
* **workers:** update codegen output ([51222e9](https://github.com/cloudflare/cloudflare-typescript/commit/51222e95d26965e02df3cb14352849210087cc59))
* **zero-trust:** update codegen output ([aa2cbc3](https://github.com/cloudflare/cloudflare-typescript/commit/aa2cbc34e9348680e304820d8dbfb84d1028de64))

## 6.3.0 (2026-05-21)

Full Changelog: [v6.2.0...v6.3.0](https://github.com/cloudflare/cloudflare-typescript/compare/v6.2.0...v6.3.0)

### Features

#### New Resources

* **dls:** add DLS (Data Localization Suite) resource with regions (list/get) and regionalServices.prefixBindings (create/list/delete/edit/get) sub-resources ([4dcf0db](https://github.com/cloudflare/cloudflare-typescript/commit/4dcf0db7e))

#### New Sub-Resources

* **organizations:** add billing.usage sub-resource — FOCUS v1.3 cost-and-usage dataset (get) at `/organizations/{organization_id}/billable/usage` ([2c93faf](https://github.com/cloudflare/cloudflare-typescript/commit/2c93faf75))
* **r2:** add buckets.objects sub-resource — list, delete, get, upload (PUT) for direct R2 object operations ([94a26fc](https://github.com/cloudflare/cloudflare-typescript/commit/94a26fcd9))
* **workers:** add observability.queries sub-resource — create and list saved telemetry queries ([d1f8d27](https://github.com/cloudflare/cloudflare-typescript/commit/d1f8d27e7))
* **zero-trust:** add access.samlCertificates sub-resource — list, get, getPem, rotate SAML signing certificate sets at the account level ([4d75785](https://github.com/cloudflare/cloudflare-typescript/commit/4d7578567))
* **zero-trust:** add identityProviders.samlCertificate sub-resource — create a SAML encryption certificate set bound to an Identity Provider ([4d75785](https://github.com/cloudflare/cloudflare-typescript/commit/4d7578567))

#### New Methods

* **billing:** add `usage.get` method — FOCUS v1.3 cost-and-usage dataset at `/accounts/{account_id}/billable/usage` (returns `UsageGetResponse` with `BillingAccountId`, `ChargeCategory`, `ConsumedQuantity`, `BilledCost`, `EffectiveCost`, etc.) ([665f6ea](https://github.com/cloudflare/cloudflare-typescript/commit/665f6ea2a))
* **secrets-store:** add `stores.get` method — fetch a single store by ID (`GET /accounts/{account_id}/secrets_store/stores/{store_id}`) returning `StoreGetResponse` ([542f312](https://github.com/cloudflare/cloudflare-typescript/commit/542f312097))
* **workers:** add `scripts.secrets.bulkUpdate` method — `PATCH /accounts/{account_id}/workers/scripts/{script_name}/secrets-bulk` for bulk secret updates ([840cea9](https://github.com/cloudflare/cloudflare-typescript/commit/840cea9310))
* **workers-for-platforms:** add `dispatch.namespaces.scripts.secrets.bulkUpdate` method — same bulk-update endpoint for dispatch-namespace scripts ([840cea9](https://github.com/cloudflare/cloudflare-typescript/commit/840cea9310))

#### New Fields and Parameters

* **ai:** add `format?: 'openrouter'` query param to `models.list` for returning models in the OpenRouter marketplace format ([a3ba7fc](https://github.com/cloudflare/cloudflare-typescript/commit/a3ba7fc0b))
* **aisearch:** add `degraded?: boolean` response field to `InstanceStatsResponse` and `namespaces.instances.InstanceStatsResponse` — set when status counts are unavailable (e.g. legacy stats query exceeded D1 statement-size limit) ([49c2987](https://github.com/cloudflare/cloudflare-typescript/commit/49c298724))
* **cloudforce-one:** add `alpha2: string` field to `threatEvents.countries.list` response items (`CountryListResponseItem.Result`) alongside the existing `alpha3`/`name` fields ([0aa9ae0](https://github.com/cloudflare/cloudflare-typescript/commit/0aa9ae06a))
* **custom-certificates:** `private_key` on `CustomCertificateCreateParams` is now optional when `custom_csr_id` is provided (previously always required) ([6e90245](https://github.com/cloudflare/cloudflare-typescript/commit/6e9024567))
* **logpush:** add `mnm_flow_logs` to the dataset enum on `datasets.fields.get`, `datasets.jobs.get`, `LogpushJob.dataset`, and `JobCreateParams.dataset` ([5bc2413](https://github.com/cloudflare/cloudflare-typescript/commit/5bc241366))
* **organizations:** Organizations API moved from Closed Beta to Public Beta — affects `organizations.create`, `update`, `list`, `delete`, `get`, and `organizationProfile.update`/`get` docstrings ([54b7f07](https://github.com/cloudflare/cloudflare-typescript/commit/54b7f0744))
* **radar:** add `CONTENT_TYPE` dimension and `contentType?: Array<'HTML' | 'IMAGES' | 'JSON' | 'JAVASCRIPT' | 'CSS' | 'PLAIN_TEXT' | 'FONTS' | 'XML' | 'YAML' | 'VIDEO' | 'AUDIO' | 'MARKDOWN' | 'DOCUMENTS' | 'BINARY' | 'SERIALIZATION' | 'OTHER'>` filter param to `radar.http.summaryV2`, `timeseriesGroups`, and related HTTP analytics methods ([d5bc24a](https://github.com/cloudflare/cloudflare-typescript/commit/d5bc24acb))
* **spectrum:** add `virtual_network_id?: string` field to `OriginDNS` config on `AppCreateResponse`, `AppUpdateResponse`, `AppListResponse`, `AppGetResponse`, `AppCreateParams`, and `AppUpdateParams` — routes origin traffic through tunnel virtual networks ([1afad1f](https://github.com/cloudflare/cloudflare-typescript/commit/1afad1fca))
* **workers:** add `'opentelemetry-metrics'` enum value to `logpushDataset` field on `observability.destinations` (`DestinationCreateResponse.Configuration`, `DestinationUpdateResponse.Configuration`, `DestinationListResponse.Configuration`) ([d1f8d27](https://github.com/cloudflare/cloudflare-typescript/commit/d1f8d27e7))
* **workers:** add `observability.traces.propagation_policy?: 'authenticated' | 'accept'` field on `Worker`, `WorkerCreateParams`, `WorkerUpdateParams`, `ScriptSetting`, `SettingEditParams`, and `script-and-version-settings` — controls how inbound `traceparent`/`tracestate` headers are honored ([d1f8d27](https://github.com/cloudflare/cloudflare-typescript/commit/d1f8d27e7))
* **workers:** add `ends_with` filter operation and `ENDS_WITH` comparison enum value to `observability.telemetry.query` filters ([d1f8d27](https://github.com/cloudflare/cloudflare-typescript/commit/d1f8d27e7))
* **workers:** add `preview?: { id?: string; name?: string; slug?: string }` field to `TelemetryQueryResponse.UnionMember0` and `UnionMember1` event items — surfaces preview deployment metadata on telemetry results ([d1f8d27](https://github.com/cloudflare/cloudflare-typescript/commit/d1f8d27e7))
* **workers:** narrow `observability.telemetry` `source` field type from `string | unknown` to `string | { [key: string]: unknown }` — non-breaking type refinement that gives consumers better inference ([d1f8d27](https://github.com/cloudflare/cloudflare-typescript/commit/d1f8d27e7))
* **zero-trust:** add Cloudflare-as-Identity-Provider — new `'cloudflare'` value in `IdentityProviderType` and `IdentityProviderTypeParam` unions, plus a new `AccessCloudflare` interface variant added to `IdentityProvider`, `IdentityProviderParam`, `IdentityProviderListResponse`, `IdentityProviderCreateParams`, and `IdentityProviderUpdateParams` unions ([4d75785](https://github.com/cloudflare/cloudflare-typescript/commit/4d7578567))
* **zero-trust:** add `AccessCloudflareAccountMemberRule` policy rule type to `AccessRule` union (and `AccessRuleParam`) — matches users who are members of a specific Cloudflare account; pairs with the new Cloudflare IdP type ([4d75785](https://github.com/cloudflare/cloudflare-typescript/commit/4d7578567))
* **zero-trust:** add `saml_certificate_set?` and `saml_certificate_set_id?` fields across all 16 Identity Provider variants (AzureAD, AccessCentrify, AccessCloudflare, AccessFacebook, AccessGitHub, AccessGoogle, AccessGoogleApps, AccessLinkedin, AccessOIDC, AccessOkta, AccessOnelogin, AccessOnetimepin, AccessPingone, AccessSAML, AccessYandex, and the new AccessCloudflare) — references the bound SAML encryption certificate set ([4d75785](https://github.com/cloudflare/cloudflare-typescript/commit/4d7578567))
* **zero-trust:** add `error_details?` (with `cause`, `is_upstream`, `mcp_code`, `retryable`, `status_code` fields) and `is_shared_oauth_callback_enabled?: boolean` to `access.aiControls.mcp.portals` and `mcp.servers` response types — surfaces MCP gateway error details and shared-OAuth-callback rollout state ([dc1c78c](https://github.com/cloudflare/cloudflare-typescript/commit/dc1c78cc3))
* **zero-trust:** add `portal_description?` and `server_description?` fields to `access.aiControls.mcp.portals` `Server.UpdatedPrompt` (Create/Update/List/Get response variants); the older `description?` field is now `@deprecated` in favor of these — portal-level wins when present, otherwise falls back to server-level ([dc1c78c](https://github.com/cloudflare/cloudflare-typescript/commit/dc1c78cc3))
* **zero-trust:** refine `access.aiControls.mcp.servers.ServerSyncResponse` from `unknown` to `{ error?: string; error_details?: ServerSyncResponse.ErrorDetails; status?: string }` — gives consumers a typed shape with MCP error details ([dc1c78c](https://github.com/cloudflare/cloudflare-typescript/commit/dc1c78cc3))
* **zero-trust:** add `auth_state?: Array<'Good' | 'Notified' | 'Will Block' | 'Blocked'>` field to `KolideInput` and `KolideInputParam` device-posture types — restricts the posture check to specific Kolide auth states ([dc1c78c](https://github.com/cloudflare/cloudflare-typescript/commit/dc1c78cc3))

#### Deprecations

* **zero-trust:** `access.aiControls.mcp.portals` `Server.UpdatedPrompt.description?` is now `@deprecated`. Use the new `portal_description?` or `server_description?` fields instead. The deprecated field is still populated for backward compatibility (portal-level wins when present, otherwise falls back to server-level) and will be removed after a deprecation window. ([dc1c78c](https://github.com/cloudflare/cloudflare-typescript/commit/dc1c78cc3))

### Breaking Changes

* **billing:** the underlying API endpoint for `client.billing.usage.paygo()` changed from `GET /accounts/{account_id}/billing/usage/paygo` to `GET /accounts/{account_id}/paygo-usage`. **The SDK call site, method signature, params, and return type are unchanged** — existing code does not need to be modified. This is recorded as a breaking change because the underlying API contract moved; users on older SDK versions may see 404s if the old URL is retired by the Cloudflare API server. ([665f6ea](https://github.com/cloudflare/cloudflare-typescript/commit/665f6ea2a))

### Chores

* **ai:** documentation tightening across model list responses ([a3ba7fc](https://github.com/cloudflare/cloudflare-typescript/commit/a3ba7fc0b))
* **cloudforce-one:** documentation refresh on threat-events country fields ([0aa9ae0](https://github.com/cloudflare/cloudflare-typescript/commit/0aa9ae06a))
* **email-sending:** internal client-name string update ([1199217](https://github.com/cloudflare/cloudflare-typescript/commit/1199217be))
* **intel:** rephrase sinkhole field descriptions for clarity ([b471160](https://github.com/cloudflare/cloudflare-typescript/commit/b471160c5))
* **radar:** trailing chore from previous sync round ([6446c29](https://github.com/cloudflare/cloudflare-typescript/commit/6446c29f7))
* **workers-for-platforms:** documentation updates on existing dispatch endpoints alongside the `bulkUpdate` addition ([074b214](https://github.com/cloudflare/cloudflare-typescript/commit/074b214b8))
* **zero-trust:** generated-output churn alongside the SAML certificate work ([dc1c78c](https://github.com/cloudflare/cloudflare-typescript/commit/dc1c78cc3)), ([40ea4d5](https://github.com/cloudflare/cloudflare-typescript/commit/40ea4d5d0))
* sync codegen shared files (`api.md`, `.stats.yml`, `scripts/detect-breaking-changes`, `src/index.ts`, `src/resources/index.ts`) across multiple sync rounds ([4d7dd4d](https://github.com/cloudflare/cloudflare-typescript/commit/4d7dd4dd6)), ([fdef412](https://github.com/cloudflare/cloudflare-typescript/commit/fdef4124a)), ([22e2a09](https://github.com/cloudflare/cloudflare-typescript/commit/22e2a094d)), ([7e4b075](https://github.com/cloudflare/cloudflare-typescript/commit/7e4b0750d))

## Migration Guide

This guide covers the breaking change in v6.3.0 and how to update your code.

---

### 1. Billing: `usage.paygo` endpoint URL changed

**What changed:**
The HTTP endpoint that backs `client.billing.usage.paygo()` was renamed from
`/accounts/{account_id}/billing/usage/paygo` to `/accounts/{account_id}/paygo-usage`.

**Impact:**
None at the SDK level. The method name, parameter shape (`UsagePaygoParams`),
and return type (`UsagePaygoResponse`) are all unchanged. Existing code
calling `client.billing.usage.paygo({ account_id, from, to })` continues to
work without modification.

The "breaking change" label is conservative: it acknowledges that the
underlying API path moved, so users who pin to an older SDK version may
eventually see `404` responses if the Cloudflare API team retires the old
path. If the API team keeps both paths alive during the transition (the usual
behaviour), there is no user-visible breakage.

**Affected Method:**
- `client.billing.usage.paygo`

**Before (v6.2.0):**
```typescript
const usage = await client.billing.usage.paygo({
  account_id: '023e105f4ecef8ad9ca31a8372d0c353',
  from: '2025-05-01',
  to: '2025-05-31',
});
// SDK calls: GET /accounts/023e105f4ecef8ad9ca31a8372d0c353/billing/usage/paygo
```

**After (v6.3.0):**
```typescript
const usage = await client.billing.usage.paygo({
  account_id: '023e105f4ecef8ad9ca31a8372d0c353',
  from: '2025-05-01',
  to: '2025-05-31',
});
// SDK calls: GET /accounts/023e105f4ecef8ad9ca31a8372d0c353/paygo-usage
```

**Actions Needed:**
1. No code changes required for normal SDK consumers.
2. If you maintain a proxy or URL allow-list that filters Cloudflare API
   requests by path, add `/accounts/*/paygo-usage` to the allow-list.
3. Consider also adopting the new `client.billing.usage.get()` method, which
   returns the FinOps FOCUS v1.3 cost-and-usage dataset for more detailed
   cost reporting.

---

### Summary

| # | Resource | Change | Action |
|---|----------|--------|--------|
| 1 | Billing | `usage.paygo` endpoint URL moved from `/billing/usage/paygo` to `/paygo-usage` | None at SDK level; update proxy/URL allow-lists if applicable |


## 6.2.0 (2026-05-14)

Full Changelog: [v6.1.0...v6.2.0](https://github.com/cloudflare/cloudflare-typescript/compare/v6.1.0...v6.2.0)

### Features

#### New Resources

* **api:** add DDoS Protection resource with Advanced TCP Protection endpoints -- allowlist (CRUD + bulk delete), prefixes (CRUD + bulk create/delete), syn-protection filters/rules (CRUD + bulk delete), tcp-flow-protection filters/rules (CRUD + bulk delete), status (edit/get) ([0cd6242](https://github.com/cloudflare/cloudflare-typescript/commit/0cd62421c))
* **api:** add AI Security resource with settings (update/get) and custom topics (update/get) endpoints ([4959946](https://github.com/cloudflare/cloudflare-typescript/commit/495994677))

#### New Sub-Resources

* **ai-gateway:** add billing sub-resource -- credit balance, invoice history, invoice preview, usage history, spending limit (create/delete/get), topup config (create/delete/get), topup (create/status) ([6f4c052](https://github.com/cloudflare/cloudflare-typescript/commit/6f4c0529c))
* **ai-gateway:** add `guardrails` configuration to all AI Gateway response and param types with prompt/response safety classification (P1, S1-S13 categories, FLAG/BLOCK actions) ([6f4c052](https://github.com/cloudflare/cloudflare-typescript/commit/6f4c0529c))
* **ai-gateway:** add `is_valid` field to dynamic routing response types ([6f4c052](https://github.com/cloudflare/cloudflare-typescript/commit/6f4c0529c))
* **load-balancers:** add monitor group references sub-resource (get) ([00f63c7](https://github.com/cloudflare/cloudflare-typescript/commit/00f63c7e2))
* **radar:** add BGP IPs top ASes sub-resource ([9af4cde](https://github.com/cloudflare/cloudflare-typescript/commit/9af4cdefb))
* **radar:** add BGP RPKI ROAs timeseries sub-resource ([9af4cde](https://github.com/cloudflare/cloudflare-typescript/commit/9af4cdefb))
* **zero-trust:** add resource library sub-resource -- applications (create/update/list/delete/get) and categories (list) ([5e7609f](https://github.com/cloudflare/cloudflare-typescript/commit/5e7609f9c))

#### New Fields and Parameters

* **cloudforce-one:** add `taxii` format option for threat event exports ([1ff832a](https://github.com/cloudflare/cloudflare-typescript/commit/1ff832aa1))
* **d1:** add `read_replication` configuration param to `DatabaseCreateParams` with `mode: 'auto' | 'disabled'` ([450e0f0](https://github.com/cloudflare/cloudflare-typescript/commit/450e0f0c2))
* **email-security:** add `smtp_helo_server_ip`, `smtp_previous_hop_ip`, `x_originating_ip` response fields; add `delivery_status` filter param ([083fe7f](https://github.com/cloudflare/cloudflare-typescript/commit/083fe7f08))
* **intel:** add `latest_upload_error` field to indicator feed responses ([a612880](https://github.com/cloudflare/cloudflare-typescript/commit/a6128802c))
* **radar:** add `apiTraffic` filter param (`API` | `NON_API`) to HTTP summary, timeseries groups, and top endpoints ([c3a2fb0](https://github.com/cloudflare/cloudflare-typescript/commit/c3a2fb08c))
* **resource-sharing:** add `idp-federation-grant` sharing type; add `tag` query param for filtering shares by key/value pairs ([fd7d870](https://github.com/cloudflare/cloudflare-typescript/commit/fd7d870e0))
* **secrets-store:** add `force` query param to store delete for cascade-deleting secrets ([e046da9](https://github.com/cloudflare/cloudflare-typescript/commit/e046da98b))
* **url-scanner:** add `mpp` (Malicious Payment Page) detection to commerce scan results with evidence, findings, request/response details ([19ab611](https://github.com/cloudflare/cloudflare-typescript/commit/19ab6118f))
* **workflows:** add `sensitive: 'output'` option to step configuration for redacting step output from logs ([069930b](https://github.com/cloudflare/cloudflare-typescript/commit/069930bc3))
* **zero-trust:** add `custom_prompt_topic` DLP entry type with `upload_status`, `profiles` fields across DLP entry and profile types ([5e7609f](https://github.com/cloudflare/cloudflare-typescript/commit/5e7609f9c))
* **zero-trust:** add deprecated `deviceRegistration` field to fleet status responses (use `registrationId` instead) ([5e7609f](https://github.com/cloudflare/cloudflare-typescript/commit/5e7609f9c))
* **zones:** add `total_pages` field to zone listing pagination metadata ([1c444a3](https://github.com/cloudflare/cloudflare-typescript/commit/1c444a35b))

### Chores

* **acm:** update custom origin trust store documentation (root CA only, no intermediate/leaf) ([cf1329e](https://github.com/cloudflare/cloudflare-typescript/commit/cf1329e68))
* **ai-gateway:** add `page` and `per_page` params to dynamic routing list ([6f4c052](https://github.com/cloudflare/cloudflare-typescript/commit/6f4c0529c))
* **ci:** restore breaking change detection and semgrep timeout ([02f41cb](https://github.com/cloudflare/cloudflare-typescript/commit/02f41cbaf))
* **d1:** update read replication mode documentation ([450e0f0](https://github.com/cloudflare/cloudflare-typescript/commit/450e0f0c2))
* **intel:** add documentation for rejected category IDs (169, 177) in indicator feed update params ([a612880](https://github.com/cloudflare/cloudflare-typescript/commit/a6128802c))
* **aisearch:** improve content selection and custom headers documentation for crawl instance config ([f282d9b](https://github.com/cloudflare/cloudflare-typescript/commit/f282d9b3d))
* **radar:** update post-quantum TLS support response documentation ([c3a2fb0](https://github.com/cloudflare/cloudflare-typescript/commit/c3a2fb08c))

### Breaking Changes

* **load-balancers:** `id` field removed from `MonitorGroupCreateParams`, `MonitorGroupUpdateParams`, and `MonitorGroupEditParams`. Code passing `id` in these params will fail type-check.
* **radar:** `IQITimeseriesGroupsResponse.Serie0` replaced named fields `p25`, `p50`, `p75` with an index signature `[k: string]: Array<string> | undefined`. Code accessing `result.serie_0.p25` will now receive `string[] | undefined` instead of `string[]`, and field names are no longer auto-completed by TypeScript.
* **radar:** `TLSSupportResponse` added new required field `bugs: TLSSupportResponse.Bugs` with `hrrFailure`, `splitClientHello`, and `unknownKeyshare` booleans. Code constructing this response type without `bugs` will fail type-check.
* **user:** `UserEditResponse.id` and `UserGetResponse.id` changed from optional to required (`id?: string` -> `id: string`). New required field `email: string` added to both types. Code constructing these types without `id` or `email` will fail type-check.
* **zero-trust:** DLP entry union types renumbered -- a new `custom_prompt_topic` variant was inserted into all DLP entry response unions (`EntryListResponse`, `EntryGetResponse`, `CustomListResponse`, `CustomGetResponse`, `IntegrationListResponse`, `IntegrationGetResponse`, `PredefinedListResponse`, `PredefinedGetResponse`). Previous `UnionMember1` through `UnionMember5` are now `UnionMember2` through `UnionMember6`. Code referencing specific union member types by number (e.g., `EntryListResponse.UnionMember1`) will get a different type than before.

## Migration Guide

This guide covers the breaking changes in v6.2.0 and how to update your code.

---

### 1. Load Balancers: `id` removed from monitor group params

**What changed:**
The `id` field was removed from `MonitorGroupCreateParams`, `MonitorGroupUpdateParams`,
and `MonitorGroupEditParams`. The monitor group ID is now only accepted as a path
parameter (positional argument), not in the request body.

**Impact:**
Code passing `id` in the params object will fail type-check.

**Affected Types:**
- `MonitorGroupCreateParams`
- `MonitorGroupUpdateParams`
- `MonitorGroupEditParams`

**Before (v6.1.0):**
```typescript
await client.loadBalancers.monitorGroups.create({
  account_id: 'account-id',
  id: 'monitor-group-id',
  description: 'My monitor group',
  members: [{ enabled: true, monitor_id: 'mon-id', monitoring_only: false, must_be_healthy: true }],
});
```

**After (v6.2.0):**
```typescript
await client.loadBalancers.monitorGroups.create({
  account_id: 'account-id',
  description: 'My monitor group',
  members: [{ enabled: true, monitor_id: 'mon-id', monitoring_only: false, must_be_healthy: true }],
});
```

**Actions Needed:**
1. Remove the `id` field from any `monitorGroups.create()`, `.update()`, or `.edit()` calls.

---

### 2. Radar: `IQITimeseriesGroupsResponse.Serie0` fields replaced with index signature

**What changed:**
The named fields `p25`, `p50`, and `p75` on `IQITimeseriesGroupsResponse.Serie0` were
replaced with an index signature `[k: string]: Array<string> | undefined`. The data is
still present at runtime, but TypeScript no longer provides static typing for these
specific field names.

**Impact:**
Code that accesses `serie_0.p25`, `serie_0.p50`, or `serie_0.p75` directly will now
receive `Array<string> | undefined` instead of `Array<string>`. Field names are no longer
auto-completed by TypeScript.

**Affected Types:**
- `IQITimeseriesGroupsResponse.Serie0`

**Before (v6.1.0):**
```typescript
const result = await client.radar.quality.iqi.timeseriesGroups({ metric: 'BANDWIDTH' });
const p50: Array<string> = result.serie_0.p50; // typed as Array<string>
```

**After (v6.2.0):**
```typescript
const result = await client.radar.quality.iqi.timeseriesGroups({ metric: 'BANDWIDTH' });
const p50 = result.serie_0['p50']; // typed as Array<string> | undefined
// or with assertion if you know the field exists:
const p50 = result.serie_0['p50']!;
```

**Actions Needed:**
1. Access percentile fields via index notation or add non-null assertions.
2. Update any code that destructures `{ p25, p50, p75 }` from `serie_0`.

---

### 3. Radar: `TLSSupportResponse` new required `bugs` field

**What changed:**
A new required field `bugs: TLSSupportResponse.Bugs` was added to `TLSSupportResponse`.
The `Bugs` type has three boolean fields: `hrrFailure`, `splitClientHello`, and
`unknownKeyshare`.

**Impact:**
Code that constructs a `TLSSupportResponse` manually (e.g., in tests or mocks) without
the `bugs` field will fail type-check. Normal API consumers reading responses from the
SDK are unaffected -- the field is always present in API responses.

**Affected Types:**
- `TLSSupportResponse`

**Before (v6.1.0):**
```typescript
const mock: TLSSupportResponse = {
  key_exchange: 'X25519',
  pq: true,
};
```

**After (v6.2.0):**
```typescript
const mock: TLSSupportResponse = {
  key_exchange: 'X25519MLKEM768',
  pq: true,
  bugs: {
    hrrFailure: false,
    splitClientHello: false,
    unknownKeyshare: false,
  },
};
```

**Actions Needed:**
1. Add `bugs` field to any manually-constructed `TLSSupportResponse` objects.

---

### 4. User: `id` now required, `email` added as required

**What changed:**
`UserEditResponse.id` and `UserGetResponse.id` changed from optional (`id?: string`) to
required (`id: string`). A new required field `email: string` was added to both types.

**Impact:**
Code that constructs these types manually without `id` or `email` will fail type-check.
Normal API consumers are unaffected -- both fields were always present in API responses;
the types now reflect that accurately.

**Affected Types:**
- `UserEditResponse`
- `UserGetResponse`

**Before (v6.1.0):**
```typescript
const mock: UserGetResponse = {
  // id was optional, email didn't exist
};
```

**After (v6.2.0):**
```typescript
const mock: UserGetResponse = {
  id: 'user-id',
  email: 'user@example.com',
};
```

**Actions Needed:**
1. Add `id` and `email` to any manually-constructed `UserEditResponse` or `UserGetResponse` objects.

---

### 5. Zero Trust DLP: union member indices shifted

**What changed:**
A new `custom_prompt_topic` entry type was inserted into all DLP entry response unions.
This shifted the indices of all subsequent union members. What was `UnionMember1` is now
`UnionMember2`, `UnionMember2` is now `UnionMember3`, and so on through `UnionMember6`.

**Impact:**
Code that references specific union member types by their numbered name will get a
different type than before. For example, `EntryListResponse.UnionMember1` was previously
a `PredefinedEntry` type but is now the new `custom_prompt_topic` type.

**Affected Types:**
- `EntryListResponse.UnionMember1` through `UnionMember5` (now `UnionMember2` through `UnionMember6`)
- `EntryGetResponse.UnionMember1` through `UnionMember5` (now `UnionMember2` through `UnionMember6`)
- `CustomListResponse.UnionMember1` through `UnionMember5`
- `CustomGetResponse.UnionMember1` through `UnionMember5`
- `IntegrationListResponse.UnionMember1` through `UnionMember5`
- `IntegrationGetResponse.UnionMember1` through `UnionMember5`
- `PredefinedListResponse.UnionMember1` through `UnionMember5`
- `PredefinedGetResponse.UnionMember1` through `UnionMember5`

**Before (v6.1.0):**
```typescript
import type { EntryListResponse } from 'cloudflare/resources/zero-trust/dlp/entries/entries';

// UnionMember1 was PredefinedEntry
function handlePredefined(entry: EntryListResponse.UnionMember1) {
  console.log(entry.confidence);
}
```

**After (v6.2.0):**
```typescript
import type { EntryListResponse } from 'cloudflare/resources/zero-trust/dlp/entries/entries';

// UnionMember1 is now custom_prompt_topic; PredefinedEntry moved to UnionMember2
function handlePredefined(entry: EntryListResponse.UnionMember2) {
  console.log(entry.confidence);
}
```

**Actions Needed:**
1. Increment all `UnionMemberN` references by 1 (e.g., `UnionMember1` -> `UnionMember2`).
2. Prefer discriminating on the `type` field instead of relying on union member indices:
   ```typescript
   if (entry.type === 'predefined') { /* ... */ }
   ```

---

### Summary

| # | Resource | Change | Action |
|---|----------|--------|--------|
| 1 | Load Balancers | `id` removed from monitor group params | Remove `id` from create/update/edit calls |
| 2 | Radar Quality | `Serie0` named fields -> index signature | Use index access for p25/p50/p75 |
| 3 | Radar PQ TLS | New required `bugs` field | Add `bugs` to mock/test objects |
| 4 | User | `id` required, `email` added | Add both to mock/test objects |
| 5 | Zero Trust DLP | Union member indices shifted | Increment UnionMemberN by 1, or use `type` discriminator |



## 6.1.0 (2026-05-04)

Full Changelog: [v6.0.0...v6.1.0](https://github.com/cloudflare/cloudflare-typescript/compare/v6.0.0...v6.1.0)

### Features

* chore: skip failing deployment_groups tests ([f4ce98e](https://github.com/cloudflare/cloudflare-typescript/commit/f4ce98e62e99932ee19e99f2f00ac2b21571767e))
* feat(api): add zero_trust_device_deployment_groups resource ([c05f6d6](https://github.com/cloudflare/cloudflare-typescript/commit/c05f6d6e131080fc5760ff203535c9228409abe6))
* feat(SCTR): add audit log, classification, and context endpoints to Security Center API ([3791b84](https://github.com/cloudflare/cloudflare-typescript/commit/3791b84b95e0c3c75f711afba089797b7ac1ac23))


### Chores

* **api:** update composite API spec ([64244be](https://github.com/cloudflare/cloudflare-typescript/commit/64244be9776cb641b210eb098ba2cd80d68d63ac))
* **api:** update composite API spec ([7cb65d5](https://github.com/cloudflare/cloudflare-typescript/commit/7cb65d5a12b2ab6aa0682d7daed585fcb2d1826f))
* **api:** update composite API spec ([8533ac8](https://github.com/cloudflare/cloudflare-typescript/commit/8533ac86bf04e5fac809fe4a678119ba9e09c7a2))
* **api:** update composite API spec ([04ebcc4](https://github.com/cloudflare/cloudflare-typescript/commit/04ebcc4a76ca2b3921482a757e195840da10b03e))
* **api:** update composite API spec ([fb5ef8f](https://github.com/cloudflare/cloudflare-typescript/commit/fb5ef8fd097043fe3b538435cdeba7827cd0df38))

## 6.0.0 (2026-04-30)

This is a major version release of the Cloudflare TypeScript SDK. It includes 11 entirely new top-level API resources, new sub-resources and methods across 50+ existing resources, SDK infrastructure improvements, and breaking changes to the generated API surface from the v5.x line. The total API surface grew from ~96 resource sections to 106, with 885 source files changed.

Full Changelog: [v6.0.0-beta.2...v6.0.0](https://github.com/cloudflare/cloudflare-typescript/compare/v6.0.0-beta.2...v6.0.0)

### Breaking Changes

#### SDK Infrastructure

* **Retry-After handling changed**: The SDK now respects any server-specified `Retry-After` value for rate-limited requests. Previously, values over 60 seconds were ignored and a default backoff was used instead.
* **Empty response handling**: Responses with `content-length: 0` now return `undefined` instead of attempting to parse the body. This may affect code that expected an empty object or null.
* **Environment variable reading**: Empty string env vars (e.g., `CLOUDFLARE_API_TOKEN=""`) are now treated as unset. Previously, an empty string was considered a valid value.
* **Path query parameter merging**: URL search params embedded in endpoint paths are now extracted and merged into the query object. This fixes edge cases but may change behavior if you were manually constructing URLs with query strings.

#### Removed Endpoints (17)

The following HTTP endpoints were removed from the SDK:

* `DELETE /accounts/{account_id}/cloudforce-one/events/{event_id}`
* `DELETE /accounts/{account_id}/email-security/settings/domains`
* `DELETE /accounts/{account_id}/email-security/settings/impersonation_registry/{display_name_id}`
* `GET /accounts/{account_id}/dlp/profiles/predefined/{profile_id}`
* `GET /accounts/{account_id}/email-security/investigate/{postfix_id}` (and `/detections`, `/preview`, `/raw`, `/trace`)
* `GET /accounts/{account_id}/email-security/settings/impersonation_registry/{display_name_id}`
* `GET /accounts/{account_id}/intel/ip-list`
* `PATCH /accounts/{account_id}/email-security/settings/impersonation_registry/{display_name_id}`
* `POST /accounts/{account_id}/abuse-reports/{report_type}`
* `POST /accounts/{account_id}/dlp/profiles/predefined`
* `POST /accounts/{account_id}/email-security/investigate/{postfix_id}/move`
* `POST /accounts/{account_id}/email-security/investigate/{postfix_id}/reclassify`
* `PUT /accounts/{account_id}/dlp/profiles/predefined/{profile_id}`

#### Method Signature Changes (4)

The following methods changed their positional argument signatures:

* `client.ai.toMarkdown.transform(file, { ...params })` -> `client.ai.toMarkdown.transform({ ...params })` -- `file` moved from positional arg into params body
* `client.radar.ai.toMarkdown.create(body, { ...params })` -> `client.radar.ai.toMarkdown.create({ ...params })` -- `body` moved from positional arg into params
* `client.abuseReports.create(reportType, { ...params })` -> `client.abuseReports.create(reportParam, { ...params })` -- positional arg renamed
* `client.iam.userGroups.members.create(userGroupId, [ ...body ])` -> `client.iam.userGroups.members.create(userGroupId, [ ...members ])` -- body array param renamed (same for `.update`)

#### Removed Client Paths (1)

* `client.intel.ipLists` -- removed entirely (endpoint `GET /accounts/{account_id}/intel/ip-list` removed)

#### Renamed Client Paths (2)

* `client.originTLSClientAuth.hostnames.certificates` -> `client.originTLSClientAuth.zoneCertificates`
* `client.radar.netflows` -> `client.radar.netFlows` (casing change)

#### Return Type Changes (179)

179 methods changed their return type. The three categories:

* **133 methods now return `null`** instead of a typed response object. This affects delete operations, some create/update operations, and several get operations across `accounts`, `cache`, `d1`, `filters`, `firewall`, `hyperdrive`, `iam`, `kv`, `logpush`, `logs`, `r2`, `stream`, `workers`, `zero-trust`, `zones`, and others. Example:
  ```typescript
  // Before (v5)
  const result: AccountDeleteResponse = await client.accounts.delete({ ... });
  // After (v6)
  const result: null = await client.accounts.delete({ ... });
  ```
* **17 methods changed pagination type**. Example:
  ```typescript
  // Before (v5): KeysCursorPaginationAfter
  // After (v6):  KeysCursorLimitPagination
  const keys = await client.kv.namespaces.keys.list(namespaceId, { ... });
  ```
* **29 methods changed to a different named type**. Examples:
    - `client.zeroTrust.tunnels.cloudflared.create()`: `CloudflaredCreateResponse` -> `CloudflareTunnel`
    - `client.zeroTrust.dlp.profiles.predefined.get()`: `Profile` -> `PredefinedProfile`
    - `client.apiGateway.userSchemas.edit()`: `PublicSchema` -> `OldPublicSchema`
    - `client.zeroTrust.gateway.proxyEndpoints.get()`: `ProxyEndpointsSinglePage` -> `ProxyEndpoint` (pagination -> single)
    - `client.zeroTrust.gateway.proxyEndpoints.list()`: `ProxyEndpoint` -> `ProxyEndpointsSinglePage` (single -> pagination)

#### Removed Types (43)

The following exported types were removed. Some were renamed, some consolidated into other types, some removed with their endpoints:

* **Shared types removed from root**: `ASN`, `AuditLog`, `CertificateCA`, `CertificateRequestType`, `CloudflareTunnel`, `ErrorData`, `Identifier`, `LoadBalancerPreview`, `Member`, `PaginationInfo`, `Permission`, `PermissionGrant`, `RatePlan`, `ResponseInfo`, `Result`, `Role`, `SortDirection`, `Subscription`, `SubscriptionComponent`, `SubscriptionZone`, `Token`, `TokenConditionCIDRList`, `TokenPolicy`, `TokenValue`
* **Response types consolidated**: `CloudflaredCreateResponse`, `CloudflaredDeleteResponse`, `CloudflaredEditResponse`, `CloudflaredGetResponse`, `CloudflaredListResponse` (all consolidated into `CloudflareTunnel`), `SchemaUpload` (-> `UserSchemaCreateResponse`), `TotalTLSCreateResponse`, `ThreatEventDeleteResponse`, `DomainBulkDeleteResponse`
* **Renamed**: `NetflowSummaryResponse`/`NetflowTimeseriesResponse` (-> `NetFlows*`), `CtSummaryResponse`/`CtTimeseriesResponse`/`CtTimeseriesGroupsResponse` (casing fix), `SubnetListResponse` (-> `Subnet`), `CloudflareSourceUpdateResponse` (-> `Subnet`), `SchemaCreateResponse`/`SchemaEditResponse` (-> restructured), `TldGetResponse`

#### API Surface Structure

* **api.md restructured**: The monolithic `api.md` (8,897 lines) has been split into 106 per-resource `api.md` files under `src/resources/<name>/api.md`. The root `api.md` now contains only shared types.
* **19 resources restructured from leaf to directory**: The following resources were previously single `.ts` files and are now directories with sub-modules. Import paths from `cloudflare/resources/<name>` are unchanged, but deep imports into internal files may break:
    - `abuse-reports`, `audit-logs`, `bot-management`, `client-certificates`, `custom-nameservers`, `custom-pages`, `dcv-delegation`, `filters`, `ips`, `keyless-certificates`, `managed-transforms`, `memberships`, `origin-ca-certificates`, `origin-post-quantum-encryption`, `page-rules`, `pipelines`, `rate-limits`, `security-txt`, `url-normalization`
* **`origin-tls-client-auth` restructured**: The `hostnames` sub-resource was removed and replaced with `zone-certificates` and flattened peer resources.

#### Deprecations

The following resources now include `@deprecated` annotations on some methods. The methods still work but will be removed in a future version:

* `accounts`, `addressing`, `ai-gateway`, `aisearch`, `api-gateway`, `billing`, `cloudforce-one`, `custom-nameservers`, `dns`, `email-routing`, `email-security`, `filters`, `firewall`, `images`, `intel`, `keyless-certificates`, `kv`, `logpush`, `origin-tls-client-auth`, `page-shield`, `pages`, `pipelines`, `radar`, `rate-limits`, `registrar`, `rulesets`, `ssl`, `user`, `workers`, `workers-for-platforms`, `zero-trust`, `zones`

---

### New Top-Level Resources

11 entirely new resources added to the client:

| Resource | Client Path | Methods | Description |
|----------|-------------|---------|-------------|
| AI Search | `client.aiSearch` | 46 | Instances, namespaces, tokens, and items |
| Connectivity | `client.connectivity` | 5 | Directory service APIs |
| Email Sending | `client.emailSending` | 7 | Send and send_raw endpoints |
| Fraud | `client.fraud` | 2 | Fraud detection API |
| Google Tag Gateway | `client.googleTagGateway` | 2 | Google Tag Gateway management |
| Organizations | `client.organizations` | 8 | Organization profiles and audit logs |
| R2 Data Catalog | `client.r2DataCatalog` | 11 | R2 Data Catalog routes |
| Realtime Kit | `client.realtimeKit` | 54 | Realtime Kit APIs |
| Resource Tagging | `client.resourceTagging` | 9 | Resource tagging routes |
| Token Validation | `client.tokenValidation` | 13 | Token validation rules |
| Vulnerability Scanner | `client.vulnerabilityScanner` | 21 | Vulnerability scanning |

---

### New Sub-Resources on Existing Resources

| Resource | New Sub-Resources | Description |
|----------|-------------------|-------------|
| `browser-rendering` | `crawl`, `devtools` | Crawl endpoints and DevTools methods (BRAPI-952, BRAPI-1051) |
| `cache` | `origin-cloud-regions` | Origin cloud regions resource |
| `dns` | `usage` | DNS records usage endpoints (DNS-12466) |
| `d1` | `database` (with `time-travel`) | Time travel get_bookmark and restore |
| `email-security` | `phishguard` | Phishguard reports endpoint |
| `pipelines` | `sinks`, `streams` | Pipelines, Streams, Sinks restructure |
| `radar` | `agent-readiness`, `geolocations`, `post-quantum` | AI agent readiness, geolocations, PQ endpoints |
| `workers` | `observability` | Observability destinations (WO-989) |
| `zones` | `environments` | Zone environments endpoints |
| `api-gateway` | `labels` | Labels endpoints (WAM-1196) |
| `brand-protection` | `v2` | V2 endpoints |
| `alerting` | `silences` | Alert silencing API |
| `billing` | `usage` | Billable usage PayGo endpoint |
| `iam` | `sso` | SSO Connectors resource |
| `queues` | new `getMetrics` method | Queues metrics endpoint |
| `registrar` | `registration-status`, `update-status` | Registrar API convergence |
| `zero-trust` | `access`, `devices`, `dex`, `dlp`, `gateway`, `networks`, `tunnels` | DLP settings, DEX rules, Access Users, WARP Connector, WARP Subnets, gateway PAC files, gateway tenants |

---

### Features

* feat(queues): add queues metrics endpoint ([747654e](https://github.com/cloudflare/cloudflare-typescript/commit/747654ed0))
* feat: add organization audit logs endpoint ([8e501c2](https://github.com/cloudflare/cloudflare-typescript/commit/8e501c282))
* feat(iam): add user_groups and user_group_members terraform resources ([5f69d66](https://github.com/cloudflare/cloudflare-typescript/commit/5f69d661d))
* feat(cache): add origin cloud regions resource ([9a2cd1d](https://github.com/cloudflare/cloudflare-typescript/commit/9a2cd1db9))
* feat(ai_search): add namespace endpoints and remove non-namespaced items ([6471a39](https://github.com/cloudflare/cloudflare-typescript/commit/6471a3972))
* feat(radar): add agent-readiness, ai/markdown-for-agents ([284c8b8](https://github.com/cloudflare/cloudflare-typescript/commit/284c8b8e7))
* feat(zero-trust): add dlp/settings ([8c7c2f6](https://github.com/cloudflare/cloudflare-typescript/commit/8c7c2f67d))
* feat(registrar): converge new registrar API into existing registrar resource ([b11848a](https://github.com/cloudflare/cloudflare-typescript/commit/b11848a49))
* feat(vulnerability_scanner): add Vulnerability Scanner API ([05f77a2](https://github.com/cloudflare/cloudflare-typescript/commit/05f77a20f))
* feat: add browser rendering devtools methods (BRAPI-1051) ([bc258cb](https://github.com/cloudflare/cloudflare-typescript/commit/bc258cb64))
* feat: add browser_rendering crawl endpoints (BRAPI-952) ([929766e](https://github.com/cloudflare/cloudflare-typescript/commit/929766e9c))
* feat(zones): onboard zone environments endpoints ([0d57ad8](https://github.com/cloudflare/cloudflare-typescript/commit/0d57ad8b1))
* feat: add dns_records/usage endpoints (DNS-12466) ([7ce070a](https://github.com/cloudflare/cloudflare-typescript/commit/7ce070a20))
* feat(api_gateway): add labels endpoints (WAM-1196) ([78d05a3](https://github.com/cloudflare/cloudflare-typescript/commit/78d05a3e6))
* feat(email_sending): add send/send_raw endpoints (EMAIL-1451) ([aec9c6b](https://github.com/cloudflare/cloudflare-typescript/commit/aec9c6b91))
* feat: add WARP Connector connections and failover endpoints ([efeb4b5](https://github.com/cloudflare/cloudflare-typescript/commit/efeb4b5b1))
* feat(brand_protection): add v2 endpoints ([6e41414](https://github.com/cloudflare/cloudflare-typescript/commit/6e4141413))
* feat: add google_tag_gateway resource (DISCO-101) ([d901d75](https://github.com/cloudflare/cloudflare-typescript/commit/d901d75b7))
* feat: add billable usage PayGo endpoint to billing resource ([6cb49e7](https://github.com/cloudflare/cloudflare-typescript/commit/6cb49e7ab))
* feat(tags): add resource_tagging routes (GRM-385) ([196cb6c](https://github.com/cloudflare/cloudflare-typescript/commit/196cb6c27))
* feat(workers): add Observability Destinations resources (WO-989) ([0d74c56](https://github.com/cloudflare/cloudflare-typescript/commit/0d74c5622))
* feat(custom_origin_trust_store): enable custom_origin_trust_store ([ed975cd](https://github.com/cloudflare/cloudflare-typescript/commit/ed975cdd4))
* feat(email_security): add phishguard reports endpoint ([a104a53](https://github.com/cloudflare/cloudflare-typescript/commit/a104a53ef))
* feat: Complete Access Users endpoint (AUTH-7071) ([4451dee](https://github.com/cloudflare/cloudflare-typescript/commit/4451deef9))
* feat(radar): add Botnet and PQ Endpoints ([b9b327a](https://github.com/cloudflare/cloudflare-typescript/commit/b9b327a4e))
* feat: add gateway PAC files (GIN-1439) ([6e92fda](https://github.com/cloudflare/cloudflare-typescript/commit/6e92fda23))
* feat(dex): add DEX rules ([e8d580b](https://github.com/cloudflare/cloudflare-typescript/commit/e8d580b1a))
* feat: add WARP Subnet endpoints (TUN-10249) ([7e208d6](https://github.com/cloudflare/cloudflare-typescript/commit/7e208d6d8))
* feat(ip_profile): onboard zero_trust_device_ip_profile ([c636b71](https://github.com/cloudflare/cloudflare-typescript/commit/c636b7111))
* feat(zero_trust_device_subnet): onboard zero_trust_device_subnet ([de898e8](https://github.com/cloudflare/cloudflare-typescript/commit/de898e8b9))
* feat(terraform): add custom_page_asset resource ([e09c9c6](https://github.com/cloudflare/cloudflare-typescript/commit/e09c9c6b3))
* feat(d1): add time travel get_bookmark and restore endpoints ([fdb0bb6](https://github.com/cloudflare/cloudflare-typescript/commit/fdb0bb645))
* feat(ai): add AI Search endpoints (RAG-395) ([de5e7d8](https://github.com/cloudflare/cloudflare-typescript/commit/de5e7d897))
* feat(ai): add AI Gateway Dynamic Routing endpoints ([94b9d1b](https://github.com/cloudflare/cloudflare-typescript/commit/94b9d1b7c))
* feat(ai_search): enable terraform for AI Search instances and tokens (RAG-586) ([34b9e93](https://github.com/cloudflare/cloudflare-typescript/commit/34b9e9380))
* feat(radar): add BGP RPKI ASPA endpoints ([8ebdc8c](https://github.com/cloudflare/cloudflare-typescript/commit/8ebdc8c88))
* feat(leaked_credentials_check): add GET endpoint for detections ([f3c162e](https://github.com/cloudflare/cloudflare-typescript/commit/f3c162e17))
* feat(r2_data_catalog): configure SDKs/Terraform for R2 Data Catalog ([da8a861](https://github.com/cloudflare/cloudflare-typescript/commit/da8a86122))
* feat(silences): add alert silencing API ([60a4ce6](https://github.com/cloudflare/cloudflare-typescript/commit/60a4ce691))
* feat(pipelines): configure SDKs/Terraform for Pipelines, Streams, Sinks ([da48453](https://github.com/cloudflare/cloudflare-typescript/commit/da4845352))
* feat(abuse_reports): add abuse mitigations in Client API ([2af848f](https://github.com/cloudflare/cloudflare-typescript/commit/2af848fca))
* feat(tomarkdown): add new markdown supported endpoint ([69c0700](https://github.com/cloudflare/cloudflare-typescript/commit/69c0700d9))
* feat(abuse_reports): expose new abuse report endpoints ([9c2df6c](https://github.com/cloudflare/cloudflare-typescript/commit/9c2df6c5a))
* feat: add token validation ([b8fe183](https://github.com/cloudflare/cloudflare-typescript/commit/b8fe1835d))
* feat(iam): add SSO Connectors resource ([3d3e064](https://github.com/cloudflare/cloudflare-typescript/commit/3d3e064ee))
* feat(mcp_portals): enable SDKs generation ([5e65ba4](https://github.com/cloudflare/cloudflare-typescript/commit/5e65ba4af))
* feat: add connectivity directory service APIs ([b6a8bcc](https://github.com/cloudflare/cloudflare-typescript/commit/b6a8bcc33))
* feat(radar): add new group by dimension endpoints; deprecate to_markdown ([51e1bed](https://github.com/cloudflare/cloudflare-typescript/commit/51e1bed59))
* feat: add MCP portals endpoints ([65d94fe](https://github.com/cloudflare/cloudflare-typescript/commit/65d94fed3))
* feat: add Organizations and OrganizationsProfile SDKs ([1525ebb](https://github.com/cloudflare/cloudflare-typescript/commit/1525ebb75))
* feat(fraud): public docs for fraud API ([e0ae79f](https://github.com/cloudflare/cloudflare-typescript/commit/e0ae79f9e))
* feat(dlp): switch DLP Predefined Profile endpoints (DLP-3878) ([1455208](https://github.com/cloudflare/cloudflare-typescript/commit/1455208cc))
* feat(zero_trust_gateway_policy): add /rules/tenants endpoint ([6c245b1](https://github.com/cloudflare/cloudflare-typescript/commit/6c245b1cc))
* feat(origin_tls_client_auth): restructure to peer subresources ([16b8e20](https://github.com/cloudflare/cloudflare-typescript/commit/16b8e2092))
* feat: deprecate API Shield Schema Validation resources ([8a4b20f](https://github.com/cloudflare/cloudflare-typescript/commit/8a4b20f7a))
* feat(workers): expose subdomain delete (WC-4152) ([4f7cc1f](https://github.com/cloudflare/cloudflare-typescript/commit/4f7cc1f2b))

### Bug Fixes

* fix: resolve type errors from codegen overwriting manual fixes ([1c07db8](https://github.com/cloudflare/cloudflare-typescript/commit/1c07db89e))
* fix: use post() for to-markdown endpoints to resolve async type error ([cf0ad26](https://github.com/cloudflare/cloudflare-typescript/commit/cf0ad2683))
* fix: add least-privilege permissions to all workflow jobs ([32a8b40](https://github.com/cloudflare/cloudflare-typescript/commit/32a8b40d3))
* fix(rulesets): revert erroneous removal of rulesets resource methods and types ([a929479](https://github.com/cloudflare/cloudflare-typescript/commit/a92947938))
* fix: resolve prettier formatting errors in codegen output ([2faa1f3](https://github.com/cloudflare/cloudflare-typescript/commit/2faa1f386))
* fix(organization_profile): bad reference ([d84ea77](https://github.com/cloudflare/cloudflare-typescript/commit/d84ea7709))
* fix(kv): use cursor_limit_pagination for KV list keys endpoint ([68433665](https://github.com/cloudflare/cloudflare-typescript/commit/68433665a))
* fix(total_tls): use upsert pattern for singleton zone setting ([a742f87](https://github.com/cloudflare/cloudflare-typescript/commit/a742f871d))
* fix(content_scanning): content scanning terraform resource ([9d74be8](https://github.com/cloudflare/cloudflare-typescript/commit/9d74be896))
* fix(schema_validation): correctly reflect schema validation model mapping ([bb81516](https://github.com/cloudflare/cloudflare-typescript/commit/bb8615167))
* fix(ai_controls): incorrect use of standalone_api ([f61e213](https://github.com/cloudflare/cloudflare-typescript/commit/f61e213d5))
* fix: add 'rdp' as an initialism ([88f145a](https://github.com/cloudflare/cloudflare-typescript/commit/88f145a1b))
* fix: broken reference for the queues 'consumer' model ([1b7c103](https://github.com/cloudflare/cloudflare-typescript/commit/1b7c103be))
* fix(mcp): correct code tool API endpoint ([599703c](https://github.com/cloudflare/cloudflare-typescript/commit/599703c45))
* fix(mcp): return correct lines on typescript errors ([5d6f999](https://github.com/cloudflare/cloudflare-typescript/commit/5d6f9998e))

### Chores

* 554 resource files modified with updated generated types and methods
* 328 new resource files added (sub-resources, api.md files, barrel exports)
* 2 resource files removed (`origin-tls-client-auth/hostnames`)

---

### Migration Guide

This is a major version bump from v5 to v6. Key changes to be aware of:

#### 1. Delete and many other methods now return `null`

133 methods changed their return type to `null`. This primarily affects delete operations but also some create, update, and get methods. If your code assigns the result to a typed variable, you will get a type error.

```typescript
// Before (v5)
const result: AccountDeleteResponse = await client.accounts.delete({ account_id: '...' });
console.log(result.id);

// After (v6)
const result = await client.accounts.delete({ account_id: '...' });
// result is null -- do not access properties on it
```

Affected resources include: `accounts`, `cache`, `d1`, `filters`, `firewall`, `hyperdrive`, `iam`, `intel`, `kv`, `logpush`, `logs`, `r2`, `stream`, `workers`, `zero-trust`, `zones`, and others. See the "Return Type Changes" section above for the full list.

#### 2. Response type renames and consolidation

29 methods changed to a different named return type. Common patterns:

```typescript
// Before (v5): per-operation response types
const tunnel: CloudflaredCreateResponse = await client.zeroTrust.tunnels.cloudflared.create({ ... });

// After (v6): consolidated into a single resource type
const tunnel: CloudflareTunnel = await client.zeroTrust.tunnels.cloudflared.create({ ... });
```

Other examples:
- `Profile` -> `PredefinedProfile` (DLP)
- `PublicSchema` -> `OldPublicSchema` (API Gateway)
- `Subscription` -> `SubscriptionCreateResponse` / `SubscriptionGetResponse` (Zones)

#### 3. Pagination type changes

17 methods changed their pagination type, which affects how you iterate results:

```typescript
// Before (v5)
const keys: KeysCursorPaginationAfter = await client.kv.namespaces.keys.list(nsId, { ... });

// After (v6)
const keys: KeysCursorLimitPagination = await client.kv.namespaces.keys.list(nsId, { ... });
```

Also: `client.zeroTrust.gateway.proxyEndpoints.list()` changed from returning a single `ProxyEndpoint` to `ProxyEndpointsSinglePage` (now paginated), and `.get()` changed in the opposite direction.

#### 4. Removed types (43)

24 shared types were removed from the root namespace (`ASN`, `AuditLog`, `Member`, `Permission`, `Role`, `Subscription`, `Token`, etc.). These are now defined within their respective resource modules. Update imports:

```typescript
// Before (v5)
import { type Member, type Role } from 'cloudflare';

// After (v6) -- import from the resource namespace
import { type Cloudflare } from 'cloudflare';
// Use Cloudflare.Accounts.Member, etc.
```

19 response types were consolidated or renamed. See "Removed Types" section above.

#### 5. Method signature changes

Some methods changed their positional arguments:

```typescript
// Before (v5) -- file as positional arg
await client.ai.toMarkdown.transform(file, { account_id: '...' });

// After (v6) -- file in params body
await client.ai.toMarkdown.transform({ account_id: '...', file: ... });
```

Similarly, `client.radar.ai.toMarkdown.create` no longer takes a positional `body` arg.

#### 6. Renamed client paths

Three client paths changed:

```typescript
// Before (v5)
client.intel.ipLists.get(...)
client.originTLSClientAuth.hostnames.certificates.list(...)
client.radar.netflows.summary(...)

// After (v6)
client.intel.ipList.get(...)
client.originTLSClientAuth.zoneCertificates.list(...)
client.radar.netFlows.summary(...)
```

#### 7. Removed endpoints (17)

17 HTTP endpoints were removed entirely. See "Removed Endpoints" section above. Affected areas: `abuse-reports`, `cloudforce-one`, `dlp/profiles/predefined`, `email-security/investigate`, `email-security/settings`, `intel/ip-list`.

#### 8. Empty response handling

Responses with `content-length: 0` now return `undefined` instead of attempting to parse the body.

#### 9. Retry-After behavior

The SDK now respects any `Retry-After` header value from the server, even values over 60 seconds. Previously, values >= 60s were ignored.

#### 10. Environment variable handling

Empty string environment variables (`CLOUDFLARE_API_TOKEN=""`) are now treated as unset.

#### 11. Resource restructuring

19 resources were restructured from single files to directories. Public API client paths are unchanged, but deep imports like `cloudflare/resources/pipelines` may need updating to `cloudflare/resources/pipelines/pipelines`.

#### 12. Per-resource API documentation

The monolithic `api.md` has been replaced with 106 per-resource files at `src/resources/<name>/api.md`.

## 6.0.0-beta.2 (2026-04-15)

Full Changelog: [v6.0.0-beta.1...v6.0.0-beta.2](https://github.com/cloudflare/cloudflare-typescript/compare/v6.0.0-beta.1...v6.0.0-beta.2)

### Features

* chore: skip ai.tomarkdown prism tests ([a95b262](https://github.com/cloudflare/cloudflare-typescript/commit/a95b262bfa372cb03a976875f3aae4f656043019))
* chore: skip failing tests from TypeScript CI run 24427365644 ([0b3f224](https://github.com/cloudflare/cloudflare-typescript/commit/0b3f224433449225782c5e7929cff26c836ec420))
* chore: skip prism PUT test for workers domain ([06abf1d](https://github.com/cloudflare/cloudflare-typescript/commit/06abf1d170ed1194b0eead0a76e2151e1d8f7c29))
* chore(zero_trust_device_ip_profile): skip go prism tests ([47a1193](https://github.com/cloudflare/cloudflare-typescript/commit/47a1193b0f090dcebabc77552683be6c0a9ac0c1))
* feat: add billable usage PayGo endpoint to billing resource ([6cb49e7](https://github.com/cloudflare/cloudflare-typescript/commit/6cb49e7ab6a72a1736f19b56636adaede27242e2))
* feat: add dns_records/usage endpoints (DNS-12466) ([7ce070a](https://github.com/cloudflare/cloudflare-typescript/commit/7ce070a200fb91d65d138c3c0c0e12395dd2d328))
* feat: BRAPI-1051 add browser rendering devtools methods ([bc258cb](https://github.com/cloudflare/cloudflare-typescript/commit/bc258cb64e0bed23b8d44c2ace8f1cb7e01d5c73))
* feat: BRAPI-952 add browser_rendering crawl endpoints ([929766e](https://github.com/cloudflare/cloudflare-typescript/commit/929766e9cef3bd69094474977db8c0394f3401b0))
* feat: DISCO-101 add google_tag_gateway resource ([d901d75](https://github.com/cloudflare/cloudflare-typescript/commit/d901d75b7dd1df2eb1ea5894bd9778dbbad38631))
* feat: GIN-1439: Add gateway PAC files ([6e92fda](https://github.com/cloudflare/cloudflare-typescript/commit/6e92fda2383035915d50cc05c03dc3bd798301dd))
* feat(api_gateway): WAM-1196: add stainless SDK bindings for labels endpoints ([78d05a3](https://github.com/cloudflare/cloudflare-typescript/commit/78d05a3e6b00cef737c4171c8f034f489639b9b5))
* feat(brand_protection): add v2 endpoints ([6e41414](https://github.com/cloudflare/cloudflare-typescript/commit/6e41414138503ca426b60a0cc78b5d71b33464f8))
* feat(custom_origin_trust_store): enable custom_origin_trust_store ([ed975cd](https://github.com/cloudflare/cloudflare-typescript/commit/ed975cdd4df28857bf7b450f7d9c4c7fb4159b64))
* feat(dex): add DEX rules ([e8d580b](https://github.com/cloudflare/cloudflare-typescript/commit/e8d580b1a104ac9120f0d7d43443a37c9cb673d7))
* feat(email_security): Add phishguard reports endpoint ([a104a53](https://github.com/cloudflare/cloudflare-typescript/commit/a104a53ef88a06c2dc3ed3b41509ecae11bf536a))
* feat(email_sending): EMAIL-1451: add send/send_raw endpoints and move email resources to Workers & Pages nav ([aec9c6b](https://github.com/cloudflare/cloudflare-typescript/commit/aec9c6b913112a9811bf43b3a3b4f53a1e5648c4))
* feat(ip_profile): onboard new terraform resource cloudflare_zero_trust_device_ip_profile ([c636b71](https://github.com/cloudflare/cloudflare-typescript/commit/c636b7111cf924090c98242768e7f04c300c4eec))
* feat(radar): Add Botnet and PQ Endpoints to developer docs ([b9b327a](https://github.com/cloudflare/cloudflare-typescript/commit/b9b327a4e60a23aab6dd9095347fb4236543d218))
* feat(registrar): converge new registrar API into existing registrar resource ([b11848a](https://github.com/cloudflare/cloudflare-typescript/commit/b11848a49fcf63079b9ec5ff9575b55d47524512))
* feat(stainless): add WARP Connector connections and failover endpoints ([efeb4b5](https://github.com/cloudflare/cloudflare-typescript/commit/efeb4b5b16f8c393e5986dfc363acc37214df058))
* feat(stainless): AUTH-7071 Complete Access Users endpoint ([4451dee](https://github.com/cloudflare/cloudflare-typescript/commit/4451deef9870fb19b5233d8b0d79ee8c5f638bf7))
* feat(stainless): TUN-10249 Add WARP Subnet endpoints ([7e208d6](https://github.com/cloudflare/cloudflare-typescript/commit/7e208d6d8468c762fe5672f20fe66a2666bb796a))
* feat(tags): GRM-385 add resource_tagging routes ([196cb6c](https://github.com/cloudflare/cloudflare-typescript/commit/196cb6c2797ae7643fef29dff662b6cf7166b6bb))
* feat(terraform): add custom_page_asset resource for custom assets ([e09c9c6](https://github.com/cloudflare/cloudflare-typescript/commit/e09c9c6b3d6fb172c12b96f9bb0de3d93773fb0e))
* feat(vulnerability_scanner): add Stainless config for Vulnerability Scanner API ([05f77a2](https://github.com/cloudflare/cloudflare-typescript/commit/05f77a20f70698865e91b6c931f14e18293b2fc8))
* feat(workers): WO-989 Adds Workers&gt;Observability>Destinations resources ([0d74c56](https://github.com/cloudflare/cloudflare-typescript/commit/0d74c5622293d48e6691ee5afe942188d939dbf7))
* feat(zero_trust_device_subnet): onboard new terraform resource cloudflare_zero_trust_device_subnet ([de898e8](https://github.com/cloudflare/cloudflare-typescript/commit/de898e8b9ef3f8de0840d5b0765f188719748200))
* feat(zones): onboard zone environments endpoints for SDK generation ([0d57ad8](https://github.com/cloudflare/cloudflare-typescript/commit/0d57ad8b16e50d10d1db97b21f6f7e6e846deaa0))
* fix: add 'rdp' as an initialism ([88f145a](https://github.com/cloudflare/cloudflare-typescript/commit/88f145a1baaa51e5812d90f68581db15c49ac99c))
* fix: broken reference for the queues 'consumer' model ([1b7c103](https://github.com/cloudflare/cloudflare-typescript/commit/1b7c103be978161ed79be17a9808e527d108d45c))
* **radar:** add agent-readiness, ai/markdown-for-agents ([284c8b8](https://github.com/cloudflare/cloudflare-typescript/commit/284c8b8e76586dbe0d916645c5df1a4bfbdaa298))
* **radar:** Add Botnet Threat Feed endpoint ([b9b327a](https://github.com/cloudflare/cloudflare-typescript/commit/b9b327a4e60a23aab6dd9095347fb4236543d218))
* test: skip prism tests for endpoints with non-JSON content types ([ac6ad21](https://github.com/cloudflare/cloudflare-typescript/commit/ac6ad21e1b68f49fe988b4b6093a0ef8c6a3731a))
* **zero-trust:** add dlp/settings ([8c7c2f6](https://github.com/cloudflare/cloudflare-typescript/commit/8c7c2f67d465ab7333ede1c7a8987e59e30cc364))


### Bug Fixes

* add least-privilege permissions to all workflow jobs ([32a8b40](https://github.com/cloudflare/cloudflare-typescript/commit/32a8b40d3699d2cd499422a6ad381806e21955ae))
* resolve prettier formatting errors in codegen output ([2faa1f3](https://github.com/cloudflare/cloudflare-typescript/commit/2faa1f38629a013e20c22811f58f8599b11dc371))
* **rulesets:** revert erroneous removal of rulesets resource methods and types ([a929479](https://github.com/cloudflare/cloudflare-typescript/commit/a9294793806ae831f44667f7002ba2f56c2c5219))
* use post() for to-markdown endpoints to resolve async type error ([cf0ad26](https://github.com/cloudflare/cloudflare-typescript/commit/cf0ad2683a33b2b0fbf1ef4783e0efe2e189ddd3))


### Chores

* **abuse-reports:** update generated types and methods ([b222572](https://github.com/cloudflare/cloudflare-typescript/commit/b22257243580052ede0206d0e530140154285382))
* **accounts:** update generated types and methods ([5d1684a](https://github.com/cloudflare/cloudflare-typescript/commit/5d1684a6db609064b8134436850482f90d7fb3fa))
* **acm:** update generated types and methods ([559a87b](https://github.com/cloudflare/cloudflare-typescript/commit/559a87ba969a00759601198a7681048df996f82b))
* **addressing:** update generated types and methods ([886c597](https://github.com/cloudflare/cloudflare-typescript/commit/886c597a51ee7c4853e103c2b79078e9cd98b8c7))
* **ai-gateway:** update generated types and methods ([b9f1f10](https://github.com/cloudflare/cloudflare-typescript/commit/b9f1f101406a3edaa2165c13289466fa0c42607a))
* **aisearch:** update generated types and methods ([17b971a](https://github.com/cloudflare/cloudflare-typescript/commit/17b971a37ac9eab57ac35535a5812c247a90a699))
* **ai:** update generated types and methods ([dc916ad](https://github.com/cloudflare/cloudflare-typescript/commit/dc916ada325720fe38ff70c8f7789fd9ea4f82d2))
* **alerting:** update generated types and methods ([394a25c](https://github.com/cloudflare/cloudflare-typescript/commit/394a25cf7f287ad8c7b73e01371a5f94bd4ffecd))
* **api-gateway:** update generated types and methods ([af5d5ad](https://github.com/cloudflare/cloudflare-typescript/commit/af5d5ad1be2ac9853d760c120f0b6db50aeececf))
* **api:** update composite API spec ([bef893c](https://github.com/cloudflare/cloudflare-typescript/commit/bef893c946bf8f87cdc18e690e1227f864b3c04d))
* **api:** update composite API spec ([a6a4a07](https://github.com/cloudflare/cloudflare-typescript/commit/a6a4a070dc61f9c4361092a2107e1690044d67a1))
* **api:** update composite API spec ([f7559cf](https://github.com/cloudflare/cloudflare-typescript/commit/f7559cf6e620ff9d7ff485c0114a24f8a9bc02b5))
* **api:** update composite API spec ([1067c8d](https://github.com/cloudflare/cloudflare-typescript/commit/1067c8df388c486b90dd9656ea0fddfc61f1441b))
* **api:** update composite API spec ([6ac7464](https://github.com/cloudflare/cloudflare-typescript/commit/6ac74649ecb2c1606a594733362054f013dce03d))
* **api:** update composite API spec ([28261b4](https://github.com/cloudflare/cloudflare-typescript/commit/28261b473049962646a0aaf0793a19900001d521))
* **api:** update composite API spec ([a04a25d](https://github.com/cloudflare/cloudflare-typescript/commit/a04a25d8653a893ea2d26131ff5f7c686cf9f2b1))
* **api:** update composite API spec ([cd78573](https://github.com/cloudflare/cloudflare-typescript/commit/cd785738329005bff63a90c8301d14e7fc1c81d9))
* **api:** update composite API spec ([e8de9ac](https://github.com/cloudflare/cloudflare-typescript/commit/e8de9accc1285253fb632c78b5c256dc1914602b))
* **api:** update composite API spec ([86f1537](https://github.com/cloudflare/cloudflare-typescript/commit/86f15374b48119639f5eed13b3abeabe9c56bf4b))
* **api:** update composite API spec ([b04ec90](https://github.com/cloudflare/cloudflare-typescript/commit/b04ec90d1c48b75a85cb80a0abbc2d4229d61783))
* **api:** update composite API spec ([548d8bc](https://github.com/cloudflare/cloudflare-typescript/commit/548d8bcf62b753723e61a1987c80cadade58dc75))
* **api:** update composite API spec ([a2e4a31](https://github.com/cloudflare/cloudflare-typescript/commit/a2e4a31e97ac8aa1acf58792cdf473717e0575f2))
* **api:** update composite API spec ([59af065](https://github.com/cloudflare/cloudflare-typescript/commit/59af065f951b585a658f6248c4fccfc5051c414b))
* **api:** update composite API spec ([94f8343](https://github.com/cloudflare/cloudflare-typescript/commit/94f834309f8ecf7cafbc29ab362272b190ea9396))
* **api:** update composite API spec ([253d2af](https://github.com/cloudflare/cloudflare-typescript/commit/253d2af6965e70d5102517f035776a22ebd0db65))
* **api:** update composite API spec ([9337b98](https://github.com/cloudflare/cloudflare-typescript/commit/9337b9859a3ae9dc81abc9f45cefd9fd02ca0293))
* **api:** update composite API spec ([132e9ce](https://github.com/cloudflare/cloudflare-typescript/commit/132e9ce66501e557f5d87a7d4e649b9fe5a56932))
* **api:** update composite API spec ([56e4a70](https://github.com/cloudflare/cloudflare-typescript/commit/56e4a70454f7c71ad78cd25c7a371cc66d8b1622))
* **api:** update composite API spec ([bc46abd](https://github.com/cloudflare/cloudflare-typescript/commit/bc46abd8f27c84e3a9e7be4e8445c7b625a99954))
* **api:** update composite API spec ([2658b6c](https://github.com/cloudflare/cloudflare-typescript/commit/2658b6cb34ee30d71277b928f087ee60ae75ec25))
* **api:** update composite API spec ([ce57eab](https://github.com/cloudflare/cloudflare-typescript/commit/ce57eabe8095b977d1fd49af3e727a00799acd07))
* **api:** update composite API spec ([20fd354](https://github.com/cloudflare/cloudflare-typescript/commit/20fd35440b8f89a623e482efc71acce0e8a2b871))
* **api:** update composite API spec ([bd3ff55](https://github.com/cloudflare/cloudflare-typescript/commit/bd3ff55f25db054047a7f0ba3b7c1e2320dff71a))
* **api:** update composite API spec ([8065d98](https://github.com/cloudflare/cloudflare-typescript/commit/8065d9825cd6c981a411dd6478742bc0f4fed8fb))
* **api:** update composite API spec ([0f00a4f](https://github.com/cloudflare/cloudflare-typescript/commit/0f00a4f0e1dab6433d8634816af4840117d2470c))
* **api:** update composite API spec ([59f55bc](https://github.com/cloudflare/cloudflare-typescript/commit/59f55bcdf7755039cef7ee32bd82eaaa43ca7913))
* **api:** update composite API spec ([8ded6af](https://github.com/cloudflare/cloudflare-typescript/commit/8ded6afae6c76b26b3fd792150f9bd539903c97d))
* **api:** update composite API spec ([b04ed48](https://github.com/cloudflare/cloudflare-typescript/commit/b04ed4852be21d1d008e15b580f9063084136b7e))
* **api:** update composite API spec ([302c7ed](https://github.com/cloudflare/cloudflare-typescript/commit/302c7edc9cc7fd4db4e2b74afb7803c611c108d5))
* **api:** update composite API spec ([b9fa057](https://github.com/cloudflare/cloudflare-typescript/commit/b9fa057940f7b3d01936b6a05a84215b3bfd43d4))
* **api:** update composite API spec ([bdded63](https://github.com/cloudflare/cloudflare-typescript/commit/bdded632c929240e3af9f6e3cf8750d65756e458))
* **api:** update composite API spec ([0adcf1b](https://github.com/cloudflare/cloudflare-typescript/commit/0adcf1bbf8573313435e135b19c458fa9bd6ee32))
* **api:** update composite API spec ([39d8861](https://github.com/cloudflare/cloudflare-typescript/commit/39d88617a440a0e2b10971385375282c866cee36))
* **api:** update composite API spec ([e681547](https://github.com/cloudflare/cloudflare-typescript/commit/e681547e097d39e3eb362dbb79062b47a79b866e))
* **api:** update composite API spec ([b656423](https://github.com/cloudflare/cloudflare-typescript/commit/b6564234eb6b277a2037565aa78ea088a5e9892a))
* **api:** update composite API spec ([e0fb75c](https://github.com/cloudflare/cloudflare-typescript/commit/e0fb75cb6ab412b7b0260e55f0b16a9cce24cb74))
* **api:** update composite API spec ([65b0f60](https://github.com/cloudflare/cloudflare-typescript/commit/65b0f60e8dd38f1b77d04c48a88cd27e3225b0a1))
* **api:** update composite API spec ([6b9c26c](https://github.com/cloudflare/cloudflare-typescript/commit/6b9c26cb33afdba2fd0ba6c72fed180fe767efae))
* **api:** update composite API spec ([1c5f947](https://github.com/cloudflare/cloudflare-typescript/commit/1c5f94745b91da8eb501e4684390295415dc00a8))
* **api:** update composite API spec ([f408a84](https://github.com/cloudflare/cloudflare-typescript/commit/f408a849c2183a19d6d62624fed3837d5a15f62b))
* **api:** update composite API spec ([183aee3](https://github.com/cloudflare/cloudflare-typescript/commit/183aee3b93d83aa98cd1a113b27bbf3f783d86c4))
* **api:** update composite API spec ([3d8e425](https://github.com/cloudflare/cloudflare-typescript/commit/3d8e4250453daadb9042d543d31b46f52cdb1bfe))
* **api:** update composite API spec ([879db3e](https://github.com/cloudflare/cloudflare-typescript/commit/879db3e81548ddad8f5f42add27193541a04b663))
* **api:** update composite API spec ([954af38](https://github.com/cloudflare/cloudflare-typescript/commit/954af387a8944bfc788667491c4dc1679e976e9e))
* **api:** update composite API spec ([a7a9894](https://github.com/cloudflare/cloudflare-typescript/commit/a7a9894ac30dae8df868172e991cb2035c406d35))
* **api:** update composite API spec ([fb05933](https://github.com/cloudflare/cloudflare-typescript/commit/fb05933c81e5259983e9230db7fd2b5030471d75))
* **api:** update composite API spec ([104c5ac](https://github.com/cloudflare/cloudflare-typescript/commit/104c5ace6278f9472eb67616ea9044559fcbbce9))
* **api:** update composite API spec ([0d52a32](https://github.com/cloudflare/cloudflare-typescript/commit/0d52a32f3e043c3e63be678d1071faa0919f1995))
* **api:** update composite API spec ([d76fd4f](https://github.com/cloudflare/cloudflare-typescript/commit/d76fd4f6dd604c50dd449581e50ff01097282daa))
* **api:** update composite API spec ([cb90a74](https://github.com/cloudflare/cloudflare-typescript/commit/cb90a74d0865ab0a5b8ebb518b204729c062e62d))
* **api:** update composite API spec ([6b9b8dc](https://github.com/cloudflare/cloudflare-typescript/commit/6b9b8dcfa48dbd56dc445f7e9444dffdc812fb71))
* **api:** update composite API spec ([8416c2d](https://github.com/cloudflare/cloudflare-typescript/commit/8416c2d6cf3f14f3604333bb8ca0a0b13faccfbe))
* **api:** update composite API spec ([b900fdc](https://github.com/cloudflare/cloudflare-typescript/commit/b900fdc939dea369cdb794e543a1bd8ec9116330))
* **api:** update composite API spec ([9ee53b5](https://github.com/cloudflare/cloudflare-typescript/commit/9ee53b5310bbc01b64257416f7561a42415ad75c))
* **api:** update composite API spec ([7b66de1](https://github.com/cloudflare/cloudflare-typescript/commit/7b66de1be0ff7cf89b27e26d867204edece29282))
* **api:** update composite API spec ([367cf1d](https://github.com/cloudflare/cloudflare-typescript/commit/367cf1db949c147da48bdd3c1bc932e3e64ccb76))
* **api:** update composite API spec ([771c483](https://github.com/cloudflare/cloudflare-typescript/commit/771c48380a232504e58f631fcdb3605671db0477))
* **api:** update composite API spec ([34a5729](https://github.com/cloudflare/cloudflare-typescript/commit/34a5729b19de2abc2ff5d4f8ffcd54f4a4c386b9))
* **api:** update composite API spec ([ad08d79](https://github.com/cloudflare/cloudflare-typescript/commit/ad08d796e34e44ca78614f6c848d8cc00cd8c4d9))
* **api:** update composite API spec ([b189280](https://github.com/cloudflare/cloudflare-typescript/commit/b1892804048b4452f6b857608889630b6666bd38))
* **api:** update composite API spec ([92e85f5](https://github.com/cloudflare/cloudflare-typescript/commit/92e85f5950ee6a6b96900a8f94abbce9852a075e))
* **api:** update composite API spec ([97b78a7](https://github.com/cloudflare/cloudflare-typescript/commit/97b78a77c75ce94295e8c5f6ca87abca61e11aee))
* **api:** update composite API spec ([36e2037](https://github.com/cloudflare/cloudflare-typescript/commit/36e2037d7a4058fa70cd4e6ee6251860a81169ab))
* **api:** update composite API spec ([fa84012](https://github.com/cloudflare/cloudflare-typescript/commit/fa84012a330542dbe739f447f637ad3e246363c4))
* **api:** update composite API spec ([b614cf5](https://github.com/cloudflare/cloudflare-typescript/commit/b614cf5599a33085c0ceb719d624afadec5e1646))
* **api:** update composite API spec ([50727f4](https://github.com/cloudflare/cloudflare-typescript/commit/50727f4449a702d322023ff229614af53b6c84ed))
* **api:** update composite API spec ([3313101](https://github.com/cloudflare/cloudflare-typescript/commit/33131013feced00405f2b7e5b29d7336886cd519))
* **api:** update composite API spec ([a4c0362](https://github.com/cloudflare/cloudflare-typescript/commit/a4c03628c7437e808dfd0f57deab79eaf36aab2f))
* **api:** update composite API spec ([ee7376b](https://github.com/cloudflare/cloudflare-typescript/commit/ee7376bf52ae0964509c5bef6155b66e01962ba7))
* **api:** update composite API spec ([225d8ad](https://github.com/cloudflare/cloudflare-typescript/commit/225d8adc172f53cfcede90a23cdbd2e99b1cd692))
* **api:** update composite API spec ([168b31b](https://github.com/cloudflare/cloudflare-typescript/commit/168b31b34aca9a5e7f8af7f02051f497c148a74c))
* **api:** update composite API spec ([97b1917](https://github.com/cloudflare/cloudflare-typescript/commit/97b19179cdfbf86be21e909d80ec07ec3b0a6596))
* **api:** update composite API spec ([0e6b7ab](https://github.com/cloudflare/cloudflare-typescript/commit/0e6b7ab2649c8b61c1c9b14711da852e16d8be1d))
* **api:** update composite API spec ([803f311](https://github.com/cloudflare/cloudflare-typescript/commit/803f311b4c969577a6bd99dccbdc92973b3a3975))
* **api:** update composite API spec ([b2eeccd](https://github.com/cloudflare/cloudflare-typescript/commit/b2eeccde212123d5ccbac2984eab4bae08155480))
* **api:** update composite API spec ([b21f59f](https://github.com/cloudflare/cloudflare-typescript/commit/b21f59fbbfd7271a29d10bac009fe567fb2c405a))
* **api:** update composite API spec ([cc11463](https://github.com/cloudflare/cloudflare-typescript/commit/cc114637b4f66ea50ff728c9b3770cc46472650b))
* **api:** update composite API spec ([6b0041a](https://github.com/cloudflare/cloudflare-typescript/commit/6b0041a117bedb8a51a3fecba2d6af46d9208af6))
* **api:** update composite API spec ([9b95ab7](https://github.com/cloudflare/cloudflare-typescript/commit/9b95ab77196e872c6341e7103290f622d33a0d15))
* **api:** update composite API spec ([1f141db](https://github.com/cloudflare/cloudflare-typescript/commit/1f141db1a9a8499fdb12cc6acbe2ba2d46194755))
* **api:** update composite API spec ([2f9f13c](https://github.com/cloudflare/cloudflare-typescript/commit/2f9f13cee881796b4940992e5dc302cdb5979125))
* **api:** update composite API spec ([a605e0c](https://github.com/cloudflare/cloudflare-typescript/commit/a605e0cd07894bcc10b64218799c56f6713376b7))
* **api:** update composite API spec ([1e40f41](https://github.com/cloudflare/cloudflare-typescript/commit/1e40f412b2efc7546e6f634d9fda485806b182d9))
* **api:** update composite API spec ([db20c7b](https://github.com/cloudflare/cloudflare-typescript/commit/db20c7b16fd079bc9ab7d308d05ba747185cc5ef))
* **api:** update composite API spec ([34c95d0](https://github.com/cloudflare/cloudflare-typescript/commit/34c95d0eef3f173439a1484aad0351d54c30ad80))
* **api:** update composite API spec ([eff6322](https://github.com/cloudflare/cloudflare-typescript/commit/eff6322505190837f965b437e3ebee20a5c6d626))
* **api:** update composite API spec ([96c7b5f](https://github.com/cloudflare/cloudflare-typescript/commit/96c7b5fb1c5217d910f68e85110a0447abf4547e))
* **api:** update composite API spec ([49c761a](https://github.com/cloudflare/cloudflare-typescript/commit/49c761a346bfb85c293f253f07292e2d124b6d62))
* **api:** update composite API spec ([7b6dcce](https://github.com/cloudflare/cloudflare-typescript/commit/7b6dccec0afad6f8604430534075180fe1c623f8))
* **api:** update composite API spec ([40ba6af](https://github.com/cloudflare/cloudflare-typescript/commit/40ba6af1af081a8b155ec49a5ce3fa7226291e44))
* **api:** update composite API spec ([6a9921d](https://github.com/cloudflare/cloudflare-typescript/commit/6a9921d578a55a9740132f8768ccabc69da52f90))
* **api:** update composite API spec ([dd8f03c](https://github.com/cloudflare/cloudflare-typescript/commit/dd8f03c786c77db9e4784618183dd3dc8a1f36a2))
* **api:** update composite API spec ([0a392ea](https://github.com/cloudflare/cloudflare-typescript/commit/0a392ea718b56b0faa7b71e255b09f8b84c64405))
* **api:** update composite API spec ([8de97e9](https://github.com/cloudflare/cloudflare-typescript/commit/8de97e9e2038002a83d67543b842ad4f41bee77d))
* **api:** update composite API spec ([dc23d9d](https://github.com/cloudflare/cloudflare-typescript/commit/dc23d9d5346fe0e0a9229a765d60dc5b90e50b76))
* **api:** update composite API spec ([02c8bf5](https://github.com/cloudflare/cloudflare-typescript/commit/02c8bf5c90b25ca2481f2d6b6105c4342be70bda))
* **api:** update composite API spec ([b4bc057](https://github.com/cloudflare/cloudflare-typescript/commit/b4bc057631af244998f256d9ef9c0f7340d7704c))
* **api:** update composite API spec ([5062247](https://github.com/cloudflare/cloudflare-typescript/commit/5062247613164934fbb89b68d449d64da96ca4a3))
* **api:** update composite API spec ([26f3084](https://github.com/cloudflare/cloudflare-typescript/commit/26f308406f07b823cf65d4049923db67c14bed6a))
* **api:** update composite API spec ([631063d](https://github.com/cloudflare/cloudflare-typescript/commit/631063df117d4d558c75679076925fab7971faf5))
* **argo:** update generated types and methods ([b7c676c](https://github.com/cloudflare/cloudflare-typescript/commit/b7c676c57de6be9281ec2db6f149c70d34518eb3))
* **audit-logs:** update generated types and methods ([2409b07](https://github.com/cloudflare/cloudflare-typescript/commit/2409b076f16df4bdd72a3e6bcf5e1ce616dada7d))
* **billing:** update generated types and methods ([6f0ef03](https://github.com/cloudflare/cloudflare-typescript/commit/6f0ef03b0abb6d8d126ef46aaae6ddd9b4790e45))
* **bot-management:** update generated types and methods ([9bab6b2](https://github.com/cloudflare/cloudflare-typescript/commit/9bab6b2d6fac6dbfe0ae25785b289a72b4542320))
* **botnet-feed:** update generated types and methods ([8f854bc](https://github.com/cloudflare/cloudflare-typescript/commit/8f854bc8813a9731d5adc7166c323446bf9f2fe6))
* **brand-protection:** update generated types and methods ([7fc6bfa](https://github.com/cloudflare/cloudflare-typescript/commit/7fc6bfa35a949e338d15c6def066cf57199d30a8))
* **browser-rendering:** update generated types and methods ([5465b6e](https://github.com/cloudflare/cloudflare-typescript/commit/5465b6e87c078bbbaf30bdaec9ad8c83bc726b39))
* **cache:** update generated types and methods ([6a14016](https://github.com/cloudflare/cloudflare-typescript/commit/6a14016ff6054d3cb899a63cb5062620b4cc2301))
* **calls:** update generated types and methods ([e37d958](https://github.com/cloudflare/cloudflare-typescript/commit/e37d958f4ff758ddb4266f48805b21aa3e778a0d))
* **certificate-authorities:** update generated types and methods ([6dd9166](https://github.com/cloudflare/cloudflare-typescript/commit/6dd9166d9b5185dffa3e5d44cc83935390e39594))
* **ci:** disable breaking-change-detection for major version bump ([0b3f0e1](https://github.com/cloudflare/cloudflare-typescript/commit/0b3f0e119384514642b9a48a625113905ab981e4))
* **ci:** restore breaking-change-detection skip for major version bump ([a41ce84](https://github.com/cloudflare/cloudflare-typescript/commit/a41ce84c6c7851f382d50e09b0eed5b016682e3c))
* **client-certificates:** update generated types and methods ([4855be8](https://github.com/cloudflare/cloudflare-typescript/commit/4855be864ce721027d884693a7c2690fa4ab20f2))
* **cloud-connector:** update generated types and methods ([98cfa67](https://github.com/cloudflare/cloudflare-typescript/commit/98cfa679be1c04198b4213dc10b419b11cd18730))
* **cloudforce-one:** update generated types and methods ([2d27eb9](https://github.com/cloudflare/cloudflare-typescript/commit/2d27eb962aab6bd1a3df4d70e0d39b6ae924c656))
* **connectivity:** update generated types and methods ([3164814](https://github.com/cloudflare/cloudflare-typescript/commit/3164814ca919ca75259df3623686682e7ab4ac24))
* **content-scanning:** update generated types and methods ([7065297](https://github.com/cloudflare/cloudflare-typescript/commit/706529770e5609e6c05d63a6db83610797fff762))
* **custom-certificates:** update generated types and methods ([e2f166e](https://github.com/cloudflare/cloudflare-typescript/commit/e2f166ee32f0d332a395343a6aa529a3467d6a83))
* **custom-hostnames:** update generated types and methods ([c469f72](https://github.com/cloudflare/cloudflare-typescript/commit/c469f72c3e9ba7634013b446e0e0848cd042b228))
* **custom-nameservers:** update generated types and methods ([c9665dd](https://github.com/cloudflare/cloudflare-typescript/commit/c9665dd9d0b01f8780cf2ba19e7ae3ed27b067e6))
* **custom-pages:** update generated types and methods ([3bab8b0](https://github.com/cloudflare/cloudflare-typescript/commit/3bab8b07fbfd7bcef150513b30cc4faec4b7d844))
* **d1:** update generated types and methods ([bf10efb](https://github.com/cloudflare/cloudflare-typescript/commit/bf10efb82ec41e4d83292b0df4c42990973645d5))
* **dcv-delegation:** update generated types and methods ([4d7e85d](https://github.com/cloudflare/cloudflare-typescript/commit/4d7e85dab396772b0795d4b8c1e0e7f63a8e648d))
* **diagnostics:** update generated types and methods ([b605387](https://github.com/cloudflare/cloudflare-typescript/commit/b605387faa88b1718f6e7a1b255c0f3665c4c92e))
* **dns-firewall:** update generated types and methods ([9e4dc98](https://github.com/cloudflare/cloudflare-typescript/commit/9e4dc98ebdd1b7ba6d33f833181da39adf0d1084))
* **dns:** update generated types and methods ([0c11cb8](https://github.com/cloudflare/cloudflare-typescript/commit/0c11cb83d91fa2e6025473c138855bc04df407b6))
* **durable-objects:** update generated types and methods ([ccf8b5e](https://github.com/cloudflare/cloudflare-typescript/commit/ccf8b5e2beba9e879ea012bbf46375906fa3e72f))
* **email-routing:** update generated types and methods ([7c9938b](https://github.com/cloudflare/cloudflare-typescript/commit/7c9938be93b4d0b038e84c6ae641b8adff09037f))
* **email-security:** update generated types and methods ([97ed3f4](https://github.com/cloudflare/cloudflare-typescript/commit/97ed3f4aba0e08605df519cc91cd9037bdd47acd))
* **email-sending:** update generated types and methods ([567d08a](https://github.com/cloudflare/cloudflare-typescript/commit/567d08abc5537616380087d146aebc7442196b69))
* **filters:** update generated types and methods ([98f0b44](https://github.com/cloudflare/cloudflare-typescript/commit/98f0b44efcdb775fbb40aa41ebb79b496a1b595b))
* **firewall:** update generated types and methods ([5f795df](https://github.com/cloudflare/cloudflare-typescript/commit/5f795dfbe24ac731b8316f0e0a9963df7dba5e10))
* **fraud:** update generated types and methods ([2567a93](https://github.com/cloudflare/cloudflare-typescript/commit/2567a93944b9ef4994a3839f4eecbb52c7b41db7))
* **google-tag-gateway:** update generated types and methods ([3f90bca](https://github.com/cloudflare/cloudflare-typescript/commit/3f90bcaaa294ade4fa3e3b190b4898b40c71cfd9))
* **healthchecks:** update generated types and methods ([2a32342](https://github.com/cloudflare/cloudflare-typescript/commit/2a3234247a125fcf45313d3c71e9c5e8aac4b6f9))
* **hostnames:** update generated types and methods ([2a65f1e](https://github.com/cloudflare/cloudflare-typescript/commit/2a65f1e2853430e014c6887aca409d95c57c49ae))
* **hyperdrive:** update generated types and methods ([de69e6b](https://github.com/cloudflare/cloudflare-typescript/commit/de69e6bc3c3e178473384d8d5bee630a33aa2da2))
* **iam:** update generated types and methods ([b0dd058](https://github.com/cloudflare/cloudflare-typescript/commit/b0dd058a30905a2cd75de014fa30e831533f96a7))
* **images:** update generated types and methods ([05409e1](https://github.com/cloudflare/cloudflare-typescript/commit/05409e1bc2453de67dcff86dc276e29fb4fb2a56))
* **intel:** update generated types and methods ([96ca145](https://github.com/cloudflare/cloudflare-typescript/commit/96ca145b12a37a7cdeb3bfef0c8c2c1a25ba8556))
* **keyless-certificates:** update generated types and methods ([01c5325](https://github.com/cloudflare/cloudflare-typescript/commit/01c5325f1e386e51169f41cf3e7f108b5f4c4b2a))
* **kv:** update generated types and methods ([2a58570](https://github.com/cloudflare/cloudflare-typescript/commit/2a58570fe24d1364d666a6e2b135ea98ef13363b))
* **leaked-credential-checks:** update generated types and methods ([81bd938](https://github.com/cloudflare/cloudflare-typescript/commit/81bd938b7bbffe05f17796358a10734b7537264e))
* **load-balancers:** update generated types and methods ([31090d2](https://github.com/cloudflare/cloudflare-typescript/commit/31090d27802a0215e6f5c446adf5759cf926a1f9))
* **logpush:** update generated types and methods ([e9bda84](https://github.com/cloudflare/cloudflare-typescript/commit/e9bda845af5ccb42498888564fb1c74c09a55319))
* **logs:** update generated types and methods ([93c81be](https://github.com/cloudflare/cloudflare-typescript/commit/93c81bedd13b5ae2253b30361afaf4816815f6ac))
* **magic-cloud-networking:** update generated types and methods ([0755e59](https://github.com/cloudflare/cloudflare-typescript/commit/0755e59c1eb3a645cf05fa12fb1523e307a02c6b))
* **magic-network-monitoring:** update generated types and methods ([a351723](https://github.com/cloudflare/cloudflare-typescript/commit/a3517234f26c18f755182f31151d9b6da8dc3519))
* **magic-transit:** update generated types and methods ([892e25a](https://github.com/cloudflare/cloudflare-typescript/commit/892e25ace4b6868de63f45d6ab93588c1011f1d5))
* **managed-transforms:** update generated types and methods ([3209112](https://github.com/cloudflare/cloudflare-typescript/commit/3209112fecd6aa5d81afbe578024d6e937a24cf1))
* **mtls-certificates:** update generated types and methods ([2c36e8c](https://github.com/cloudflare/cloudflare-typescript/commit/2c36e8c2aa5310c8b77c66d52b2be7674679299d))
* **network-interconnects:** update generated types and methods ([d9018d3](https://github.com/cloudflare/cloudflare-typescript/commit/d9018d3f320065d250cf671e99502f9504f05eb0))
* **origin-post-quantum-encryption:** update generated types and methods ([4f5ad10](https://github.com/cloudflare/cloudflare-typescript/commit/4f5ad10569b8a0557bc5bd5b79b4db9591b2bf31))
* **origin-tls-client-auth:** update generated types and methods ([e050306](https://github.com/cloudflare/cloudflare-typescript/commit/e0503064aeb1babbd83140c3f8b57e9853f21c6e))
* **page-rules:** update generated types and methods ([66ec4cb](https://github.com/cloudflare/cloudflare-typescript/commit/66ec4cb418c4f681be4c134213dee86d6d538c2c))
* **page-shield:** update generated types and methods ([990b8fe](https://github.com/cloudflare/cloudflare-typescript/commit/990b8fe153d48fe61798cf68424a95e77ca518b1))
* **pages:** update generated types and methods ([4586cf3](https://github.com/cloudflare/cloudflare-typescript/commit/4586cf3712935cd23c035a5d30f9eba8f6f81321))
* **pipelines:** update generated types and methods ([4bbdb07](https://github.com/cloudflare/cloudflare-typescript/commit/4bbdb072f33c1f082d9bf3aecae363358b4dd845))
* **queues:** update generated types and methods ([3f0d2ee](https://github.com/cloudflare/cloudflare-typescript/commit/3f0d2ee192aae008437ddeaa7fef3a6c0dd10615))
* **r2-data-catalog:** update generated types and methods ([45af06f](https://github.com/cloudflare/cloudflare-typescript/commit/45af06f1a09532a18def6c74b70acf9bd07d1276))
* **r2:** update generated types and methods ([35316ea](https://github.com/cloudflare/cloudflare-typescript/commit/35316eadebae2e046f02306154d08ea548197ca3))
* **rate-limits:** update generated types and methods ([92a94fe](https://github.com/cloudflare/cloudflare-typescript/commit/92a94fe41f88530e09e9395c8315caeebf6bf48b))
* **realtime-kit:** update generated types and methods ([f0d4ba5](https://github.com/cloudflare/cloudflare-typescript/commit/f0d4ba5a8096863f060359e35e4b485de6cafa1a))
* **registrar:** update generated types and methods ([aae28b8](https://github.com/cloudflare/cloudflare-typescript/commit/aae28b87471c261fc849f0621b3e7ce5153daa7b))
* **request-tracers:** update generated types and methods ([9621ce8](https://github.com/cloudflare/cloudflare-typescript/commit/9621ce8202b30beca7881da7968a994b2a037e63))
* **resource-sharing:** update generated types and methods ([51c8969](https://github.com/cloudflare/cloudflare-typescript/commit/51c89690de19a65df7c0bc54c2fd59b3acc0f23e))
* **resource-tagging:** update generated types and methods ([fd55760](https://github.com/cloudflare/cloudflare-typescript/commit/fd55760104e9ab56650b3f4bf087458213411b01))
* **rules:** update generated types and methods ([676735b](https://github.com/cloudflare/cloudflare-typescript/commit/676735b6c2c13f0a3db42cda849bc6e8ba71b9dc))
* **rum:** update generated types and methods ([5f971e8](https://github.com/cloudflare/cloudflare-typescript/commit/5f971e8e13dd8a6fd2c1847952ecafb5dffadb99))
* **schema-validation:** update generated types and methods ([cce15fd](https://github.com/cloudflare/cloudflare-typescript/commit/cce15fd1e945cfd171a5696da50875424d12bb44))
* **secrets-store:** update generated types and methods ([17eeecb](https://github.com/cloudflare/cloudflare-typescript/commit/17eeecb794e3869febce851d7e1e0e3a1c089ec0))
* **security-txt:** update generated types and methods ([2fb592d](https://github.com/cloudflare/cloudflare-typescript/commit/2fb592dcf60aac128ee955e9d8e88001ea0a3f6d))
* **snippets:** update generated types and methods ([47c710d](https://github.com/cloudflare/cloudflare-typescript/commit/47c710d9cda9a21cbd3d8216b7e18a7c56b46550))
* **spectrum:** update generated types and methods ([9f290ed](https://github.com/cloudflare/cloudflare-typescript/commit/9f290ed2f8cc59ff0b19ea285a187c3ef8979b4d))
* **speed:** update generated types and methods ([0f68ab4](https://github.com/cloudflare/cloudflare-typescript/commit/0f68ab437d9c8634187cc81ff96535e2e51593e0))
* **ssl:** update generated types and methods ([eb61224](https://github.com/cloudflare/cloudflare-typescript/commit/eb612240537aa536a09900f2c6457f11f63cca86))
* **stream:** update generated types and methods ([d4c538d](https://github.com/cloudflare/cloudflare-typescript/commit/d4c538d2164a1e40f08aa4405cf82085112796a4))
* sync shared codegen files from staging-next ([48df609](https://github.com/cloudflare/cloudflare-typescript/commit/48df60910baa62ee21b27f65eee8944e26332789))
* sync shared codegen files from staging-next ([3ca8cf9](https://github.com/cloudflare/cloudflare-typescript/commit/3ca8cf9f0c8d5bd8367b93b700961c5bbb8145ee))
* **token-validation:** update generated types and methods ([8b631e3](https://github.com/cloudflare/cloudflare-typescript/commit/8b631e3581cdaa2fd055bf2e025dabe648a9d107))
* **turnstile:** update generated types and methods ([cd70128](https://github.com/cloudflare/cloudflare-typescript/commit/cd701282151ebc3505e905bdf799517554e45fb2))
* **url-normalization:** update generated types and methods ([73e5806](https://github.com/cloudflare/cloudflare-typescript/commit/73e58062488b014e544171c92b0a1cc051cf2b0c))
* **url-scanner:** update generated types and methods ([5bea09a](https://github.com/cloudflare/cloudflare-typescript/commit/5bea09a4326d9b1f82c7527492225ac767c8d8d7))
* **vectorize:** update generated types and methods ([664547e](https://github.com/cloudflare/cloudflare-typescript/commit/664547e964ef07f7194d04f034128b892443d999))
* **vulnerability-scanner:** update generated types and methods ([c1466ce](https://github.com/cloudflare/cloudflare-typescript/commit/c1466cebe81ea5f4d5f89efbc9f2e5eea8b14565))
* **waiting-rooms:** update generated types and methods ([daefbf1](https://github.com/cloudflare/cloudflare-typescript/commit/daefbf1b4f668d1104dc85309d56c2f2b3deb6dd))
* **web3:** update generated types and methods ([31b879d](https://github.com/cloudflare/cloudflare-typescript/commit/31b879db9981d5c616dbc912c55f2358c532732c))
* **workers-for-platforms:** update generated types and methods ([54e125d](https://github.com/cloudflare/cloudflare-typescript/commit/54e125dff3d733a60f34f80f93a2a3fa98ec93f4))
* **workers:** update generated types and methods ([e5a25c4](https://github.com/cloudflare/cloudflare-typescript/commit/e5a25c47de9ad8e0119f2bd97cbc1bf35644ce30))
* **workflows:** update generated types and methods ([1c389aa](https://github.com/cloudflare/cloudflare-typescript/commit/1c389aa7326a495730d08aabe5167e29482510df))
* **zaraz:** update generated types and methods ([1a81526](https://github.com/cloudflare/cloudflare-typescript/commit/1a8152691b3530f05c08b8789af349538f8160e4))
* **zones:** update generated types and methods ([5930da5](https://github.com/cloudflare/cloudflare-typescript/commit/5930da5eccecce7efefa42c9eeafb0e6b5508bde))

## 6.0.0-beta.1 (2026-01-20)
> **Disclaimer:** Please note that v6.0.0-beta.1 is in Beta and we are still testing it for stability.

Full Changelog: [v5.2.0...v6.0.0-beta.1](https://github.com/cloudflare/cloudflare-typescript/compare/v5.2.0...v6.0.0-beta.1)

In this release, you'll see a large number of breaking changes. This is primarily due to a change in OpenAPI definitions,
which our libraries are based off of, and codegen updates that we rely on to read those OpenAPI definitions and produce
our SDK libraries. As the codegen is always evolving and improving, so are our code bases.

Some breaking changes were introduced due to bug fixes, also listed below.

Please ensure you read through the list of changes below before moving to this version - this will help you understand
any down or upstream issues it may cause to your environments.
---

### Breaking Changes

#### Addressing - Parameter Requirements Changed
- `BGPPrefixCreateParams.cidr`: optional → **required**
- `PrefixCreateParams.asn`: `number | null` → `number`
- `PrefixCreateParams.loa_document_id`: required → **optional**
- `ServiceBindingCreateParams.cidr`: optional → **required**
- `ServiceBindingCreateParams.service_id`: optional → **required**

#### API Gateway
- `ConfigurationUpdateResponse` removed
- `PublicSchema` → `OldPublicSchema`
- `SchemaUpload` → `UserSchemaCreateResponse`
- `ConfigurationUpdateParams.properties` removed; use `normalize`

#### CloudforceOne - Response Type Changes
- `ThreatEventBulkCreateResponse`: `number` → complex object with counts and errors

#### D1 Database - Query Parameters
- `DatabaseQueryParams`: simple interface → union type (`D1SingleQuery | MultipleQueries`)
- `DatabaseRawParams`: same change
- Supports batch queries via `batch` array

#### DNS Records - Type Renames (21 types)
All record type interfaces renamed from `*Record` to short names:
- `RecordResponse.ARecord` → `RecordResponse.A`
- `RecordResponse.AAAARecord` → `RecordResponse.AAAA`
- `RecordResponse.CNAMERecord` → `RecordResponse.CNAME`
- `RecordResponse.MXRecord` → `RecordResponse.MX`
- `RecordResponse.NSRecord` → `RecordResponse.NS`
- `RecordResponse.PTRRecord` → `RecordResponse.PTR`
- `RecordResponse.TXTRecord` → `RecordResponse.TXT`
- `RecordResponse.CAARecord` → `RecordResponse.CAA`
- `RecordResponse.CERTRecord` → `RecordResponse.CERT`
- `RecordResponse.DNSKEYRecord` → `RecordResponse.DNSKEY`
- `RecordResponse.DSRecord` → `RecordResponse.DS`
- `RecordResponse.HTTPSRecord` → `RecordResponse.HTTPS`
- `RecordResponse.LOCRecord` → `RecordResponse.LOC`
- `RecordResponse.NAPTRRecord` → `RecordResponse.NAPTR`
- `RecordResponse.SMIMEARecord` → `RecordResponse.SMIMEA`
- `RecordResponse.SRVRecord` → `RecordResponse.SRV`
- `RecordResponse.SSHFPRecord` → `RecordResponse.SSHFP`
- `RecordResponse.SVCBRecord` → `RecordResponse.SVCB`
- `RecordResponse.TLSARecord` → `RecordResponse.TLSA`
- `RecordResponse.URIRecord` → `RecordResponse.URI`
- `RecordResponse.OpenpgpkeyRecord` → `RecordResponse.Openpgpkey`

#### IAM Resource Groups
- `ResourceGroupCreateResponse.scope`: optional single → **required array**
- `ResourceGroupCreateResponse.id`: optional → **required**

#### Origin CA Certificates - Parameter Requirements Changed
- `OriginCACertificateCreateParams.csr`: optional → **required**
- `OriginCACertificateCreateParams.hostnames`: optional → **required**
- `OriginCACertificateCreateParams.request_type`: optional → **required**

#### Pages
- Renamed: `DeploymentsSinglePage` → `DeploymentListResponsesV4PagePaginationArray`
- Domain response fields: many optional → **required**

#### Pipelines - v0 to v1 Migration
- Entire v0 API deprecated; use v1 methods (`createV1`, `listV1`, etc.)
- New sub-resources: `Sinks`, `Streams`

#### R2
- `EventNotificationUpdateParams.rules`: optional → **required**
- Super Slurper: `bucket`, `secret` now required in source params

#### Radar
- `dataSource`: `string` → typed enum (23 values)
- `eventType`: `string` → typed enum (6 values)
- V2 methods require `dimension` parameter (breaking signature change)

#### Resource Sharing
- Removed: `status_message` field from all recipient response types

#### Schema Validation
- Consolidated `SchemaCreateResponse`, `SchemaListResponse`, `SchemaEditResponse`, `SchemaGetResponse` → `PublicSchema`
- Renamed: `SchemaListResponsesV4PagePaginationArray` → `PublicSchemasV4PagePaginationArray`

#### Spectrum
- Renamed union members: `AppListResponse.UnionMember0` → `SpectrumConfigAppConfig`
- Renamed union members: `AppListResponse.UnionMember1` → `SpectrumConfigPaygoAppConfig`

#### Workers
- Removed: `WorkersBindingKindTailConsumer` type (all occurrences)
- Renamed: `ScriptsSinglePage` → `ScriptListResponsesSinglePage`
- Removed: `DeploymentsSinglePage`

#### Zero-Trust DLP
- `datasets.create()`, `update()`, `get()` return types changed
- `PredefinedGetResponse` union members renamed to `UnionMember0-5`

#### Zero-Trust Tunnels
- Removed: `CloudflaredCreateResponse`, `CloudflaredListResponse`, `CloudflaredDeleteResponse`, `CloudflaredEditResponse`, `CloudflaredGetResponse`
- Removed: `CloudflaredListResponsesV4PagePaginationArray`

---

### Features

#### Abuse Reports (`client.abuseReports`)
- **Reports**: `create`, `list`, `get`
- **Mitigations**: sub-resource for abuse mitigations

#### AI Search (`client.aisearch`)
- **Instances**: `create`, `update`, `list`, `delete`, `read`, `stats`
- **Items**: `list`, `get`
- **Jobs**: `create`, `list`, `get`, `logs`
- **Tokens**: `create`, `update`, `list`, `delete`, `read`

#### Connectivity (`client.connectivity`)
- **Directory Services**: `create`, `update`, `list`, `delete`, `get`
- Supports IPv4, IPv6, dual-stack, and hostname configurations

#### Organizations (`client.organizations`)
- **Organizations**: `create`, `update`, `list`, `delete`, `get`
- **OrganizationProfile**: `update`, `get`
- Hierarchical organization support with parent/child relationships

#### R2 Data Catalog (`client.r2DataCatalog`)
- **Catalog**: `list`, `enable`, `disable`, `get`
- **Credentials**: `create`
- **MaintenanceConfigs**: `update`, `get`
- **Namespaces**: `list`
- **Tables**: `list`, maintenance config management
- Apache Iceberg integration

#### Realtime Kit (`client.realtimeKit`)
- **Apps**: `get`, `post`
- **Meetings**: `create`, `get`, participant management
- **Livestreams**: 10+ methods for streaming
- **Recordings**: start, pause, stop, get
- **Sessions**: transcripts, summaries, chat
- **Webhooks**: full CRUD
- **ActiveSession**: polls, kick participants
- **Analytics**: organization analytics

#### Token Validation (`client.tokenValidation`)
- **Configuration**: `create`, `list`, `delete`, `edit`, `get`
- **Credentials**: `update`
- **Rules**: `create`, `list`, `delete`, `bulkCreate`, `bulkEdit`, `edit`, `get`
- JWT validation with RS256/384/512, PS256/384/512, ES256, ES384

#### Alerting Silences (`client.alerting.silences`)
- `create`, `update`, `list`, `delete`, `get`

#### IAM SSO (`client.iam.sso`)
- `create`, `update`, `list`, `delete`, `get`, `beginVerification`

#### Pipelines v1 (`client.pipelines`)
- **Sinks**: `create`, `list`, `delete`, `get`
- **Streams**: `create`, `update`, `list`, `delete`, `get`

#### Zero-Trust AI Controls / MCP (`client.zeroTrust.access.aiControls.mcp`)
- **Portals**: `create`, `update`, `list`, `delete`, `read`
- **Servers**: `create`, `update`, `list`, `delete`, `read`, `sync`

#### Accounts
- `managed_by` field with `parent_org_id`, `parent_org_name`

#### Addressing LOA Documents
- `auto_generated` field on `LOADocumentCreateResponse`

#### Addressing Prefixes
- `delegate_loa_creation`, `irr_validation_state`, `ownership_validation_state`, `ownership_validation_token`, `rpki_validation_state`

#### AI
- Added `toMarkdown.supported()` method to get all supported conversion formats

#### AI Gateway
- `zdr` field added to all responses and params

#### Alerting
- New alert type: `abuse_report_alert`
- `type` field added to PolicyFilter

#### Browser Rendering
- `ContentCreateParams`: refined to discriminated union (`Variant0 | Variant1`)
- Split into URL-based and HTML-based parameter variants for better type safety

#### Client Certificates
- `reactivate` parameter in edit

#### CloudforceOne
- `ThreatEventCreateParams.indicatorType`: required → optional
- `hasChildren` field added to all threat event response types
- `datasetIds` query parameter on `AttackerListParams`, `CategoryListParams`, `TargetIndustryListParams`
- `categoryUuid` field on `TagCreateResponse`
- `indicators` array for multi-indicator support per event
- `uuid` and `preserveUuid` fields for UUID preservation in bulk create
- `format` query parameter (`'json' | 'stix2'`) on `ThreatEventListParams`
- `createdAt`, `datasetId` fields on `ThreatEventEditParams`

#### Content Scanning
- Added `create()`, `update()`, `get()` methods

#### Custom Pages
- New page types: `basic_challenge`, `under_attack`, `waf_challenge`

#### D1
- `served_by_colo` - colo that handled query
- `jurisdiction` - `'eu' | 'fedramp'`
- **Time Travel** (`client.d1.database.timeTravel`): `getBookmark()`, `restore()` - point-in-time recovery

#### Email Security
- New fields on `InvestigateListResponse`/`InvestigateGetResponse`: `envelope_from`, `envelope_to`, `postfix_id_outbound`, `replyto`
- New detection classification: `'outbound_ndr'`
- Enhanced `Finding` interface with `attachment`, `detection`, `field`, `portion`, `reason`, `score`
- Added `cursor` query parameter to `InvestigateListParams`

#### Gateway Lists
- New list types: `CATEGORY`, `LOCATION`, `DEVICE`

#### Intel
- New issue type: `'configuration_suggestion'`
- `payload` field: `unknown` → typed `Payload` interface with `detection_method`, `zone_tag`

#### Leaked Credential Checks
- Added `detections.get()` method

#### Logpush
- New datasets: `dex_application_tests`, `dex_device_state_events`, `ipsec_logs`, `warp_config_changes`, `warp_toggle_changes`

#### Load Balancers
- `Monitor.port`: `number` → `number | null`
- `Pool.load_shedding`: `LoadShedding` → `LoadShedding | null`
- `Pool.origin_steering`: `OriginSteering` → `OriginSteering | null`

#### Magic Transit
- `license_key` field on connectors
- `provision_license` parameter for auto-provisioning
- IPSec: `custom_remote_identities` with FQDN support
- Snapshots: Bond interface, `probed_mtu` field

#### Pages
- New response types: `ProjectCreateResponse`, `ProjectListResponse`, `ProjectEditResponse`, `ProjectGetResponse`
- Deployment methods return specific response types instead of generic `Deployment`

#### Queues
- Added `subscriptions.get()` method
- Enhanced `SubscriptionGetResponse` with typed event source interfaces
- New event source types: Images, KV, R2, Vectorize, Workers AI, Workers Builds, Workflows

#### R2
- Sippy: new provider `s3` (S3-compatible endpoints)
- Sippy: `bucketUrl` field for S3-compatible sources
- Super Slurper: `keys` field on source response schemas (specify specific keys to migrate)
- Super Slurper: `pathPrefix` field on source schemas
- Super Slurper: `region` field on S3 source params

#### Radar
- Added `geolocations.list()`, `geolocations.get()` methods
- Added V2 dimension-based methods (`summaryV2`, `timeseriesGroupsV2`) to radar sub-resources

#### Resource Sharing
- Added `terminal` boolean field to Resource Error interfaces

#### Rules
- Added `id` field to `ItemDeleteParams.Item`

#### Rulesets
- New buffering fields on `SetConfigRule`: `request_body_buffering`, `response_body_buffering`

#### Secrets Store
- New scopes: `'dex'`, `'access'` (in addition to `'workers'`, `'ai_gateway'`)

#### SSL Certificate Packs
- Response types now proper interfaces (was `unknown`)
- Fields now required: `id`, `certificates`, `hosts`, `status`, `type`

#### Security Center
- `payload` field: `unknown` → typed `Payload` interface with `detection_method`, `zone_tag`

#### Shared Types
- Added: `CloudflareTunnelsV4PagePaginationArray` pagination class

#### Workers
- Added `subdomains.delete()` method
- `Worker.references` - track external dependencies (domains, Durable Objects, queues)
- `Worker.startup_time_ms` - startup timing
- `Script.observability` - observability settings with logging
- `Script.tag`, `Script.tags` - immutable ID and tags
- Placement: support for region, hostname, host-based placement
- `tags`, `tail_consumers` now accept `| null`
- Telemetry: `traces` field, `$containers` event info, `durableObjectId`, `transactionName`, `abr_level` fields

#### Workers for Platforms
- `ScriptUpdateResponse`: new fields `entry_point`, `observability`, `tag`, `tags`
- `placement` field now union of 4 variants (smart mode, region, hostname, host)
- `tags`, `tail_consumers` now nullable
- `TagUpdateParams.body` now accepts `null`

#### Workflows
- `instance_retention`: `unknown` → typed `InstanceRetention` interface with `error_retention`, `success_retention`
- New status option: `'restart'` added to `StatusEditParams.status`

#### Zero-Trust Devices
- External emergency disconnect settings (4 new fields)
- `antivirus` device posture check type
- `os_version_extra` documentation improvements

#### Zones
- New response types: `SubscriptionCreateResponse`, `SubscriptionUpdateResponse`, `SubscriptionGetResponse`

#### Zero-Trust Access Applications
- New `ApplicationType` values: `'mcp'`, `'mcp_portal'`, `'proxy_endpoint'`
- New destination type: `ViaMcpServerPortalDestination` for MCP server access

#### Zero-Trust Gateway
- Added `rules.listTenant()` method

#### Zero-Trust Gateway - Proxy Endpoints
- `ProxyEndpoint`: interface → discriminated union (`ZeroTrustGatewayProxyEndpointIP | ZeroTrustGatewayProxyEndpointIdentity`)
- `ProxyEndpointCreateParams`: interface → union type
- Added `kind` field: `'ip' | 'identity'`

#### Zero-Trust Tunnels
- `WARPConnector*Response`: union type → interface

---

### Deprecations

- **API Gateway**: `UserSchemas`, `Settings`, `SchemaValidation` resources
- **Audit Logs**: `auditLogId.not` (use `id.not`)
- **CloudforceOne**: `ThreatEvents.get()`, `IndicatorTypes.list()`
- **Devices**: `public_ip` field (use DEX API)
- **Email Security**: `item_count` field in Move responses
- **Pipelines**: v0 methods (use v1)
- **Radar**: old `summary()` and `timeseriesGroups()` methods (use V2)
- **Rulesets**: `disable_apps`, `mirage` fields
- **WARP Connector**: `connections` field
- **Workers**: `environment` parameter in Domains
- **Zones**: `ResponseBuffering` page rule

---

### Bug Fixes

- **mcp:** correct code tool API endpoint ([599703c](https://github.com/cloudflare/cloudflare-typescript/commit/599703c45672dc899455d74b124018efd4b75095))
- **mcp:** return correct lines on typescript errors ([5d6f999](https://github.com/cloudflare/cloudflare-typescript/commit/5d6f9998ed9999aaa95e1bda8cf50929f3555cf1))
- **organization_profile:** fix bad reference ([d84ea77](https://github.com/cloudflare/cloudflare-typescript/commit/d84ea77094400055c06554812b84c2f0c8d00cc4))
- **schema_validation:** correctly reflect model to openapi mapping ([bb86151](https://github.com/cloudflare/cloudflare-typescript/commit/bb861516774b159d80e0f46a5f3abc5a4c9f9d49))
- **workers:** fix tests ([2ee37f7](https://github.com/cloudflare/cloudflare-typescript/commit/2ee37f7adf5a4637d65f61fc225e135eec2579fc))

---

### Documentation

- Added deprecation notices with migration paths
- **api_gateway:** deprecate API Shield Schema Validation resources ([8a4b20f](https://github.com/cloudflare/cloudflare-typescript/commit/8a4b20f7a572422f74179fbdb4f1c4fb555e3e40))
- Improved JSDoc examples across all resources
- **workers:** expose subdomain delete documentation ([4f7cc1f](https://github.com/cloudflare/cloudflare-typescript/commit/4f7cc1f2b8861a5b8abc193d287f78264a425062))

## 5.2.0 (2025-09-30)

Full Changelog: [v5.1.0...v5.2.0](https://github.com/cloudflare/cloudflare-typescript/compare/v5.1.0...v5.2.0)

### Features

* Add load balancer monitor groups endpoints ([5764b60](https://github.com/cloudflare/cloudflare-typescript/commit/5764b602234b4245009022a2fed3f3e3fd0ea75d))
* Add Radar AS-SET lookup endpoint ([e8480e8](https://github.com/cloudflare/cloudflare-typescript/commit/e8480e8d5f510114fc64459ad6dc40a3a4f32aeb))
* Add to_markdown subresource to AI resource ([770500f](https://github.com/cloudflare/cloudflare-typescript/commit/770500fa751cec08bbd4bca0632c3a54e724aefd))
* Rename duplicate parameter in the to_markdown subresource ([98ccef7](https://github.com/cloudflare/cloudflare-typescript/commit/98ccef7983622f556d6c1356849f84ca1441ebdd))
* Deprecate Radar AI inference and leaked credential endpoints ([932e696](https://github.com/cloudflare/cloudflare-typescript/commit/932e69652a97b73ea3073749187a78ee6ddb5cc0))
* Remove created_at and updated_at fields from Zero Trust organization ([4656a4e](https://github.com/cloudflare/cloudflare-typescript/commit/4656a4eb8cc5ed853ce5f248056c48413ebc9a0f))


### Performance Improvements

* faster formatting ([17f6c4f](https://github.com/cloudflare/cloudflare-typescript/commit/17f6c4f43a503ad2f0b8f7d72dcb0718c62b184e))


### Chores

* do not install brew dependencies in ./scripts/bootstrap by default ([257ac1d](https://github.com/cloudflare/cloudflare-typescript/commit/257ac1dce3d1bdfb915e203f393cde3deb24f8c8))
* improve example values ([20f0585](https://github.com/cloudflare/cloudflare-typescript/commit/20f05856df1bad6a284198aaae8aee27ee0c31af))
* **internal:** codegen related update ([0448452](https://github.com/cloudflare/cloudflare-typescript/commit/04484522a5aa79dfdf5334550183fe0a5525ca90))
* **internal:** fix incremental formatting in some cases ([9abf5ab](https://github.com/cloudflare/cloudflare-typescript/commit/9abf5ab20e49740b74f2537ea854b18023d1b170))
* **internal:** ignore .eslintcache ([a80827e](https://github.com/cloudflare/cloudflare-typescript/commit/a80827e844ae136ac437ce1b67fd160824f21930))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([ea38064](https://github.com/cloudflare/cloudflare-typescript/commit/ea3806498caf32cf70d51131f098211f6f17a09d))
* **api:** update composite API spec ([ab0bebd](https://github.com/cloudflare/cloudflare-typescript/commit/ab0bebd30006a7ec15c63b4115ab44c545f0ad27), [04d593f](https://github.com/cloudflare/cloudflare-typescript/commit/04d593f11dd0d7246717d36a8da8d1b7eb232377), [3cd521d](https://github.com/cloudflare/cloudflare-typescript/commit/3cd521d14666a86ac2c5710ff46142233145dfef), [15ff36b](https://github.com/cloudflare/cloudflare-typescript/commit/15ff36bd678935131a2f65eb009b19e8cd408695), [38722d4](https://github.com/cloudflare/cloudflare-typescript/commit/38722d4d86dd2cc859d7e2227ba177df7b661af1), [f5dbf2f](https://github.com/cloudflare/cloudflare-typescript/commit/f5dbf2f6fdeb58df2f6b7e0fbe4a67cce1a41768), [944d006](https://github.com/cloudflare/cloudflare-typescript/commit/944d0067f1027f0516a67dbe76d19a94c90d7ab0), [65fb516](https://github.com/cloudflare/cloudflare-typescript/commit/65fb516ba359790a81015844202b142910fc64bd), [0227a05](https://github.com/cloudflare/cloudflare-typescript/commit/0227a052c6365411126863f27f6044753562c2b1), [2a87192](https://github.com/cloudflare/cloudflare-typescript/commit/2a871929714e7038037bd1b9eddfb7611ac3a27f), [9b6e363](https://github.com/cloudflare/cloudflare-typescript/commit/9b6e36343baed1d2b20f048ee03e6b025f1af3f2), [3a8a22d](https://github.com/cloudflare/cloudflare-typescript/commit/3a8a22dce7d8d90273e72add4ca427771aa862b8), [ceb49a5](https://github.com/cloudflare/cloudflare-typescript/commit/ceb49a54c198672834ef599d92957a41c73450f0), [f85cb6b](https://github.com/cloudflare/cloudflare-typescript/commit/f85cb6be0c283dfa6e1e52d0f255541e71485b55), [3204575](https://github.com/cloudflare/cloudflare-typescript/commit/32045759e5391d905caafac85506f12aff209be3), [852e202](https://github.com/cloudflare/cloudflare-typescript/commit/852e202f145def55c4fbefccd561ed91d140b89e), [02745e6](https://github.com/cloudflare/cloudflare-typescript/commit/02745e6039710252caaebecab1c58460b8a3eb55), [47d98b6](https://github.com/cloudflare/cloudflare-typescript/commit/47d98b61ca1dd66d2ea622613dbabcbebfa6935e), [0c1056e](https://github.com/cloudflare/cloudflare-typescript/commit/0c1056ea63598991152c2e1384822448f80b5614), [79e8b83](https://github.com/cloudflare/cloudflare-typescript/commit/79e8b839fb40c574a5d41647d86aba9d62c06c95), [d35bbfb](https://github.com/cloudflare/cloudflare-typescript/commit/d35bbfb00b9d1b74a724e9fd5ba764d8e30e4622), [87fc40c](https://github.com/cloudflare/cloudflare-typescript/commit/87fc40c356c53ba7a73db3f80050bc2980efcd19), [2a6e7ed](https://github.com/cloudflare/cloudflare-typescript/commit/2a6e7ed99641acb0c4708ebf0c201072347a11fe), [30a4ab2](https://github.com/cloudflare/cloudflare-typescript/commit/30a4ab26545c98738abff666fcbdc54f945ae7c4), [0cab872](https://github.com/cloudflare/cloudflare-typescript/commit/0cab872cbe1428f16df2caddd7f71e3eacf3720e), [36c1def](https://github.com/cloudflare/cloudflare-typescript/commit/36c1def65037635cb80a18f37a03d48e090ac317), [fabf439](https://github.com/cloudflare/cloudflare-typescript/commit/fabf439a0d8ce775a1ea0814a224d38623f47811), [eca4953](https://github.com/cloudflare/cloudflare-typescript/commit/eca49531f0d208f1c12b9df3fac0bfdcc1717d61), [de00074](https://github.com/cloudflare/cloudflare-typescript/commit/de0007405ea4cefe380582f48c10ba971c390d25), [5fef81c](https://github.com/cloudflare/cloudflare-typescript/commit/5fef81c748ed5e1f36fa3d3c612cd8e4575e2af0), [a0bf932](https://github.com/cloudflare/cloudflare-typescript/commit/a0bf932043180bbe447b84187dc049bd7b13ceec), [8292aee](https://github.com/cloudflare/cloudflare-typescript/commit/8292aeeda89bebfeb958078b0b8795d746bc7aae), [d5b6a6a](https://github.com/cloudflare/cloudflare-typescript/commit/d5b6a6a74d23366c9f2a40a24c462b59843100af), [65fff47](https://github.com/cloudflare/cloudflare-typescript/commit/65fff47d4f140920ad7abb22270b5d7a792ab475), [c5cc86a](https://github.com/cloudflare/cloudflare-typescript/commit/c5cc86a98b35542e7394ea29123a20bcbfe86bd3), [bb6586e](https://github.com/cloudflare/cloudflare-typescript/commit/bb6586eaaccfec366402a2f17aa60e8e3c7ac4be), [29623b8](https://github.com/cloudflare/cloudflare-typescript/commit/29623b80f2d5137a211c8400ecec09912269b99b), [1fa622c](https://github.com/cloudflare/cloudflare-typescript/commit/1fa622cc4313376ad2c49275db3b4850a12e4038), [80d3e7a](https://github.com/cloudflare/cloudflare-typescript/commit/80d3e7ac8e95d4c62665b1892a3eb0d7c5e62b69))


## 5.1.0 (2025-09-12)

Full Changelog: [v5.0.0...v5.1.0](https://github.com/cloudflare/cloudflare-typescript/compare/v5.0.0...v5.1.0)

### Features

* Merge branch 'vaishak/skip-worker-test' into 'main' ([a556698](https://github.com/cloudflare/cloudflare-typescript/commit/a5566983ae47453ffc4d5d9a266d7480ed620d51))


### Bug Fixes

* coerce nullable values to undefined ([7847e84](https://github.com/cloudflare/cloudflare-typescript/commit/7847e845eb146f099a63f32931e5991840799c9c))
* correctly handle sending multipart/form-data requests with JSON ([e9deab6](https://github.com/cloudflare/cloudflare-typescript/commit/e9deab61fad243c4339df7362529fd9b92693f8a))


### Chores

* ci build action ([23d3577](https://github.com/cloudflare/cloudflare-typescript/commit/23d3577a92a835ffc1aeffb3004801b75efeb136))
* fix lint on the examples ([dd14379](https://github.com/cloudflare/cloudflare-typescript/commit/dd143796d0494f2c9a57493a330f229ce5d2533a))
* fix lint on the examples ([dd14379](https://github.com/cloudflare/cloudflare-typescript/commit/dd143796d0494f2c9a57493a330f229ce5d2533a))
* fix lint on the examples ([5b2f145](https://github.com/cloudflare/cloudflare-typescript/commit/5b2f145f72d68b9f9bfde59c55323b4abb89ca71))
* **internal:** codegen related update ([2860479](https://github.com/cloudflare/cloudflare-typescript/commit/2860479dc7310af6a02647597900aba2c76c554c))

## 5.0.0 (2025-09-02)

Full Changelog: [v4.5.0...v5.0.0](https://github.com/cloudflare/cloudflare-typescript/compare/v4.5.0...v5.0.0)

This is a retroactive changelog for our v5.0.0 release. Cloudflare recognizes that the changelog originally published did not provide the detail needed for users to feel confident in this release and failed to outline the meaningful amount of breaking changes it included.

The large amount of breaking changes in this release are primarily due to a change in OpenAPI definitions, which our libraries are based off of, bug fixes and codegen updates that we rely on to read those OpenAPI definitions and produce our SDK libraries. As the codegen is always evolving and improving, so are our code bases.

### Breaking Changes

#### Abuse Reports

- `create`
  - `reportType` parameter changed from restricted literal union to generic `string` type
    - `'abuse_dmca' | 'abuse_trademark' | 'abuse_general' | 'abuse_phishing' | 'abuse_children' | 'abuse_threat' | 'abuse_registrar_whois' | 'abuse_ncsei'` -> `string`
- `AbuseReportsChildrenAbuseReport` → `AbuseReportsCsamReport`

- **All Report Types**
  - URL separator changed from space/newline to newline only in `urls` field
  - IP address separator changed from space/newline to newline only in `source_ips` and `destination_ips` fields
  - Each report type now requires a specific `act` value instead of a union of all types:
    - `AbuseReportsDmcaReport.act`: must be `'abuse_dmca'`
    - `AbuseReportsTrademarkReport.act`: must be `'abuse_trademark'`
    - `AbuseReportsGeneralReport.act`: must be `'abuse_general'`
    - `AbuseReportsPhishingReport.act`: must be `'abuse_phishing'`
    - `AbuseReportsCsamReport.act`: must be `'abuse_children'`
    - `AbuseReportsThreatReport.act`: must be `'abuse_threat'`
    - `AbuseReportsRegistrarWhoisReport.act`: must be `'abuse_registrar_whois'`
    - `AbuseReportsNcseiReport.act`: must be `'abuse_ncsei'`

- **AbuseReportsDmcaReport**
  - `agree`: changed from `0 | 1` to `1` 
  - `host_notification`: changed from `'send' | 'send-anon' | 'none'` to `'send'`
  - `owner_notification`: changed from `'send' | 'send-anon' | 'none'` to `'send'`
  - Optional → Required: `address1`, `agent_name`, `agree`, `city`, `country`, `original_work`, `signature`, `state`, `host_notification`, `owner_notification`
  - Removed fields: `destination_ips`, `justification`, `ncmec_notification`, `ncsei_subject_representation`, `ports_protocols`, `source_ips`, `trademark_number`, `trademark_office`, `trademark_symbol`

- **AbuseReportsTrademarkReport**
  - `host_notification`: changed from `'send' | 'send-anon' | 'none'` to `'send'` only
  - `owner_notification`: changed from `'send' | 'send-anon' | 'none'` to `'send'` only
  - Optional → Required: `host_notification`, `justification`, `owner_notification`, `trademark_number`, `trademark_office`, `trademark_symbol`
  - Removed fields: `address1`, `agent_name`, `agree`, `city`, `country`, `destination_ips`, `ncmec_notification`, `ncsei_subject_representation`, `original_work`, `ports_protocols`, `signature`, `source_ips`, `state`

- **AbuseReportsGeneralReport**
  - `host_notification`: changed from `'send' | 'send-anon' | 'none'` to `'send' | 'send-anon'` (removed 'none')
  - Optional → Required: `host_notification`, `justification`, `owner_notification`
  - Removed fields: `address1`, `agent_name`, `agree`, `city`, `country`, `ncmec_notification`, `ncsei_subject_representation`, `original_work`, `signature`, `state`, `trademark_number`, `trademark_office`, `trademark_symbol`

- **AbuseReportsPhishingReport**
  - `host_notification`: changed from `'send' | 'send-anon' | 'none'` to `'send' | 'send-anon'` (removed 'none')
  - `owner_notification`: changed from `'send' | 'send-anon' | 'none'` to `'send' | 'send-anon'` (removed 'none')
  - Optional → Required: `host_notification`, `justification`, `owner_notification`
  - Removed fields: `address1`, `agent_name`, `agree`, `city`, `country`, `destination_ips`, `ncmec_notification`, `ncsei_subject_representation`, `ports_protocols`, `signature`, `source_ips`, `state`, `trademark_number`, `trademark_office`, `trademark_symbol`

- **AbuseReportsCsamReport**
  - `host_notification`: changed from `'send' | 'send-anon' | 'none'` to `'send' | 'send-anon'` (removed 'none')
  - `ncmec_notification`: changed from `'send' | 'send-anon' | 'none'` to `'send' | 'send-anon'` (removed 'none')
  - Optional → Required: `host_notification`, `justification`, `ncmec_notification`, `owner_notification`
  - Removed fields: `address1`, `agent_name`, `agree`, `city`, `destination_ips`, `ncsei_subject_representation`, `original_work`, `ports_protocols`, `signature`, `source_ips`, `state`, `trademark_number`, `trademark_office`, `trademark_symbol`

- **AbuseReportsThreatReport**
  - `host_notification`: changed from `'send' | 'send-anon' | 'none'` to `'send' | 'send-anon'` (removed 'none')
  - `owner_notification`: changed from `'send' | 'send-anon' | 'none'` to `'send' | 'send-anon'` (removed 'none')
  - Optional → Required: `host_notification`, `justification`, `owner_notification`
  - Removed fields: `address1`, `agent_name`, `agree`, `city`, `country`, `destination_ips`, `ncmec_notification`, `ncsei_subject_representation`, `original_work`, `ports_protocols`, `signature`, `source_ips`, `state`, `trademark_number`, `trademark_office`, `trademark_symbol`

- **AbuseReportsRegistrarWhoisReport**
  - Optional → Required: `owner_notification`
  - Removed fields: `address1`, `agent_name`, `agree`, `city`, `country`, `destination_ips`, `host_notification`, `justification`, `ncmec_notification`, `ncsei_subject_representation`, `original_work`, `ports_protocols`, `signature`, `source_ips`, `state`, `trademark_number`, `trademark_office`, `trademark_symbol`

- **AbuseReportsNcseiReport**
  - `host_notification`: changed from `'send' | 'send-anon' | 'none'` to `'send' | 'send-anon'` (removed 'none')
  - `ncsei_subject_representation`: changed from optional to required `boolean`
  - Optional → Required: `host_notification`, `ncsei_subject_representation`, `owner_notification`
  - Removed fields: `address1`, `agent_name`, `agree`, `city`, `destination_ips`, `justification`, `ncmec_notification`, `original_work`, `ports_protocols`, `signature`, `source_ips`, `state`, `trademark_number`, `trademark_office`, `trademark_symbol`

#### Accounts

- `Account`
  - Added required field `type: 'standard' | 'enterprise'`
- `AccountUpdateParams.type` 
  - Added required field `type: 'standard' | 'enterprise'` 
- `AuditListResponsesCursorLimitPagination` → `AuditListResponsesCursorPaginationAfter` 
  - `AuditListParams`: now extends `CursorPaginationAfterParams` instead of `CursorLimitPaginationParams`

#### Addressing

- `BGPPrefix.withdraw_if_no_route` → `BGPPrefix.auto_advertise_withdraw`
- `BGPPrefixEditParams.withdraw_if_no_route` → `BGPPrefixEditParams.auto_advertise_withdraw`

  *Note: This is functionally a rename - the new `auto_advertise_withdraw` field provides the same functionality as the removed `withdraw_if_no_route` field.*

#### AI

- `AssetCreateResponse`: simplified from object to boolean success flag
  - `{ success: boolean }` -> `{ id: string, bucket_name: string, created_at: string, file_name: string, finetune_id: string, modified_at: string }`

#### Argo

- `SmartRoutingEditResponse`: changed from `unknown | string | null` to structured interface
  - `id: string` 
  - `editable: boolean` 
  - `value: 'on' | 'off'` 
  - `modified_on?: string` 
- `SmartRoutingGetResponse`: changed from `unknown | string | null` to structured interface
  - `id: string` 
  - `editable: boolean` 
  - `value: 'on' | 'off'` 
  - `modified_on?: string` 

#### Brand Protection

- `submit`: 
  - `BrandProtectionSubmitParams`: removed `url` parameter 
  - Return type: `Submit` → `BrandProtectionSubmitResponse`
    - `BrandProtectionSubmitResponse` structure: `{ skipped_urls?: Array<{ [key: string]: unknown }>, submitted_urls?: Array<{ [key: string]: unknown }> }`
- `urlInfo`: 
  - `BrandProtectionURLInfoParams`: removed `url` and `url_id` parameters
  - Return type changed from `Core.APIPromise<Info>` to `Core.PagePromise<BrandProtectionURLInfoResponsesSinglePage, BrandProtectionURLInfoResponse>`
    - Method now returns paginated results using `SinglePage` instead of a single object                                                                                                   
    - `BrandProtectionURLInfoResponse` type: `{ [key: string]: unknown }`
  - `RuleMatch` → `Info.RuleMatch`
  - `ScanStatus` → `Info.ScanStatus`
  - `URLInfoModelResults` → `Info.ModelResult` 

#### Cache

  - `VariantEditResponse.value`: changed from `string` to `VariantEditResponse.Value`
  - `VariantGetResponse.value`: changed from `string` to `VariantGetResponse.Value`
  - `VariantGetResponse.Value`:
    - `avif?: Array<string>`
    - `bmp?: Array<string>`
    - `gif?: Array<string>`
    - `jp2?: Array<string>`
    - `jpeg?: Array<string>`
    - `jpg?: Array<string>`
    - `jpg2?: Array<string>`
    - `png?: Array<string>`
    - `tif?: Array<string>`
    - `tiff?: Array<string>`
    - `webp?: Array<string>` 

#### Cloudforce One

- `Insights` class
  - Removed `create` method
  - Removed `delete` method
  - Removed `edit` method
  - Removed `get` method
  - Removed all associated response and parameter types

- `ThreatEventCreateResponse`
  - removed fields `id`, `accountId`, `indicator`, `indicatorTypeId`, `rawId`, `releasabilityId`
- `ThreatEventListResponse.ThreatEvent`
  - removed fields `id`, `accountId`, `indicator`, `indicatorTypeId`, `rawId`, `releasabilityId`
- `ThreatEventEditResponse`
  - removed fields `id`, `accountId`, `indicator`, `indicatorTypeId`, `rawId`, `releasabilityId`
- `ThreatEventGetResponse`
  - removed fields `id`, `accountId`, `indicator`, `indicatorTypeId`, `rawId`, `releasabilityId`

- `HealthGetResponse`: completely restructured
  - `items` → `properties`
  - `Properties` structure (deeply nested with 21 total interfaces):
    - Top-level fields: `durationMs`, `ok`, `shards`, `totalShards`, `totalSizeBytes`, `totalSizeMB`
    - `shards` contains nested structure with `items.properties` containing 11 sub-properties including `datasetId`, `date`, `healthCheckMs`, `pageCount`, `pageSize`, `sizeBytes`, `sizeMB`, `startupMs`, `tableStats`, `timedOut`, `totalMs`

#### Custom Pages

- `get`
  - `irentifier` parameter goes from `string` to to specific literal values:
    - `string` -> `'waf_block' | 'ip_block' | 'country_challenge' | '500_errors' | '1000_errors' | 'managed_challenge' | 'ratelimit_block'`
  - return type changes: `CustomPageUpdateResponse | null` → `CustomPageUpdateResponse`
- `update`
  - `identifier` parameter goes from `string` to to specific literal values:
    - `string` -> `'waf_block' | 'ip_block' | 'country_challenge' | '500_errors' | '1000_errors' | 'managed_challenge' | 'ratelimit_block'`
  - return type changes: `CustomPageUpdateResponse | null` → `CustomPageUpdateResponse`
- `CustomPageUpdateResponse`: changed from `unknown | string` to structured interface
  - Fields: `id`, `created_on`, `description`, `modified_on`, `preview_target`, `required_tokens`, `state ('default' | 'customized')`, `url`
- `CustomPageListResponse`: changed from `unknown` to structured interface
  - Fields: `id`, `created_on`, `description`, `modified_on`, `preview_target`, `required_tokens`, `state ('default' | 'customized')`, `url`
- `CustomPageGetResponse`: changed from `unknown | string` to structured interface
  - Fields: `id`, `created_on`, `description`, `modified_on`, `preview_target`, `required_tokens`, `state ('default' | 'customized')`, `url`

#### DNS

- `ByTime.query`: type changed from `DNSAPI.DNSAnalyticsQuery` to `ByTime.Query`
  - moved from top-level `DNS` namespace to nested `ByTime.Query` namespace
- `ByTime.Data.metrics`: type changed from `Array<DNSAPI.DNSAnalyticsNominalMetric>` to `Array<Array<number>>`
- `DNSAPI.DNSAnalyticsNominalMetric` type alias removed                                                                                       
- `DNSAPI.DNSAnalyticsQuery` interface removed

#### Durable Objects

- `NamespacesSinglePage` → `NamespacesV4PagePaginationArray`
- `DurableObjectsCursorLimitPagination` → `DurableObjectsCursorPaginationAfter`
- `ObjectListParams`: removed `limit` parameter
  - Previously extended `CursorLimitPaginationParams` (which included `limit?: number`)
  - Now extends `CursorPaginationAfterParams` (which does not include `limit`)

#### Email Security

- `Properties
  - `allowlisted_pattern_type` type changed from `string` -> `'quarantine_release' | 'acceptable_sender' | 'allowed_sender' | 'allowed_recipient' | 'domain_similarity' | 'domain_recency' | 'managed_acceptable_sender'`
  - `whitelisted_pattern_type` type changed from `string` -> `'quarantine_release' | 'acceptable_sender' | 'allowed_sender' | 'allowed_recipient' | 'domain_similarity' | 'domain_recency' | 'managed_acceptable_sender'`
- `ReclassifyCreateParams
  - `eml_content` type changed from `string | null` to `string`
- `DomainListResponse`, `DomainEditResponse`, and `DomainGetResponse` all added a required field:                                                                                               
  - `regions`: `Array<'GLOBAL' | 'AU' | 'DE' | 'IN' | 'US'>`

#### Filters

- `create`
  - `FilterCreateParams` structure changed
    - **Before**: `expression: string`
    - **After**: `body: Array<FirewallFilterParam>`
- `update`
  - `FilterUpdateParams` structure changed
    - **Before**: `body: unknown`
    - **After**: optional fields: `description?`, `expression?`, `paused?`, `ref?`
- `delete`
  - return type changed: `Core.APIPromise<FirewallFilter>` -> `Core.APIPromise<FilterDeleteResponse>`
- `bulkDelete`
  - `FilterBulkDeleteParams`
    - added required parameter `id: Array<string>`
  - return type changed: `PagePromise<FirewallFiltersSinglePage, FirewallFilter>` → `APIPromise<FilterBulkDeleteResponse | null>`
- `bulkUpdate`
  - `FilterBulkUpdateParams`
    - added required `body: Array<FilterBulkUpdateParams.Body>` 

#### IAM

- `ResourceGroupListResponsesV4PagePaginationArray` → `ResourceGroupListResponsesSinglePage`
- `ResourceGroupListParams`: removes pagination parameters `page` and `per_page`

#### KV

- `KeysCursorLimitPagination` → `KeysCursorPaginationAfter`
- `Namespace` interface: removed field `beta?: boolean`

#### Logpush

- `LogpushJob.max_upload_bytes`: `0 | unknown | null` → `0 | number | null`
- `LogpushJob.max_upload_interval_seconds`: `0 | unknown | null` → `0 | number | null`
- `LogpushJob.max_upload_records`: `0 | unknown | null` → `0 | number | null`
- `JobCreateParams.max_upload_bytes`: `0 | unknown | null` → `0 | number | null`
- `JobCreateParams.max_upload_interval_seconds`: `0 | unknown | null` → `0 | number | null`
- `JobCreateParams.max_upload_records`: `0 | unknown | null` → `0 | number | null`
- `JobUpdateParams.max_upload_bytes`: `0 | unknown | null` → `0 | number | null`
- `JobUpdateParams.max_upload_interval_seconds`: `0 | unknown | null` → `0 | number | null`
- `JobUpdateParams.max_upload_records`: `0 | unknown | null` → `0 | number | null`

#### Queues

- `queues.consumers`
  - `get`
    - now returns a signle consumer by id rather than listing all consumers.
    - added parameter: `consumerId: string`
    - return type changed:`Core.PagePromise<ConsumersSinglePage, Consumer>` -> `Core.APIPromise<Consumer>`
  - `list`
    - new method to list consumers instead of `get` 

#### Radar

- `Meta.confidenceInfo`: type changed from nullable to required across all response interfaces. Affects response metadata across all Radar endpoints.
  - `confidenceInfo: Meta.ConfidenceInfo | null` -> `confidenceInfo: Meta.ConfidenceInfo`
- `ai.bots.summary.userAgent()` deprecated
  - Use new `ai.timeseriesGroups` methods instead
- `ai.timeseriesGroups.userAgent()` deprecated
  - Use new `summary()`, `timeseries()`, or `timeseriesGroups()` methods instead
- `radar.attacks.layer7.top.TopAttacksParams.magnitude`: removed parameter
- `radar.ai.toMarkdown.create()` method signature change
  - **Before**: `create(params: ToMarkdownCreateParams)` where `params.body` was optional
  - **After**: `create(body: string | ArrayBufferView | ArrayBuffer | BlobLike, params: ToMarkdownCreateParams)` where `body` is the first required positional parameter
  - Existing code calling `client.radar.ai.toMarkdown.create({ account_id, body })` needs to change to `client.radar.ai.toMarkdown.create(body, { account_id })` 

#### Rules

- `ItemListResponsesCursorPagination` → `ItemListResponsesCursorPaginationAfter`
- `BulkOperationGetResponse`: changed from single interface to discriminated union type
  - **Before**: Single interface with optional `completed` and `error` fields, generic status
  - **After**: Union of three status-specific interfaces:
    - `ListsBulkOperationPendingOrRunning`: for status `'pending' | 'running'` 
    - `ListsBulkOperationCompleted`: for status `'completed'` 
    - `ListsBulkOperationFailed`: for status `'failed'` 
- `ItemListResponse` and `ItemGetResponse`: changed from single interface to discriminated union
  - **Before**: Single interface with all optional fields 
  - **After**: Union of four item-type-specific interfaces:
    - `ListsListItemIPFull`: requires `id`, `created_on`, `ip`, `modified_on`
    - `ListsListItemHostnameFull`: requires `id`, `created_on`, `hostname`, `modified_on`
    - `ListsListItemRedirectFull`: requires `id`, `created_on`, `redirect`, `modified_on`
    - `ListsListItemASNFull`: requires `id`, `created_on`, `asn`, `modified_on`
- `ItemCreateParams.body`: changed to type-specific discriminated unions
  - **Before**: `Array<Body>` where Body had all fields optional (ip, hostname, redirect, asn)
  - **After**: Union of four item-type-specific interfaces:
    - `ListsListItemIPComment`: requires `ip: string`
    - `ListsListItemRedirectComment`: requires `redirect: RedirectParam`
    - `ListsListItemHostnameComment`: requires `hostname: HostnameParam`
    - `ListsListItemASNComment`: requires `asn: number`
- `ItemUpdateParams.body`: changed to type-specific discriminated unions
  - **Before**: `Array<Body>` where Body had all fields optional (ip, hostname, redirect, asn)
  - **After**: Union of four item-type-specific interfaces:
    - `ListsListItemIPComment`: requires `ip: string`
    - `ListsListItemRedirectComment`: requires `redirect: RedirectParam`
    - `ListsListItemHostnameComment`: requires `hostname: HostnameParam`
    - `ListsListItemASNComment`: requires `asn: number`
- `ListItem`
  - `operation_id`: optional → required
- `ItemCreateResponse`
  - `operation_id`: optional → required
- `ItemUpdateResponse`
  - `operation_id`: optional → required
- `ItemDeleteResponse`
  - `operation_id`: optional → required
- `ListsList`
  - `id`: optional → required
  - `created_on`: optional → required
  - `kind`: optional → required
  - `modified_on`: optional → required
  - `name`: optional → required
  - `num_items`: optional → required
  - `num_referencing_filters`: optional → required
- `ListCreateResponse`
  - `id`: optional → required
  - `created_on`: optional → required
  - `kind`: optional → required
  - `modified_on`: optional → required
  - `name`: optional → required
  - `num_items`: optional → required
  - `num_referencing_filters`: optional → required
- `ListUpdateResponse`
  - `id`: optional → required
  - `created_on`: optional → required
  - `kind`: optional → required
  - `modified_on`: optional → required
  - `name`: optional → required
  - `num_items`: optional → required
  - `num_referencing_filters`: optional → required
- `ListGetResponse`
  - `id`: optional → required
  - `created_on`: optional → required
  - `kind`: optional → required
  - `modified_on`: optional → required
  - `name`: optional → required
  - `num_items`: optional → required
  - `num_referencing_filters`: optional → required
- `ListDeleteResponse`
  - `id`: optional → required

#### Rulesets

- `RewriteRule.ActionParameters.uri`: changed from single interface to discriminated union
  - **Before**: `uri?: ActionParameters.URI` with optional `path` and `query` fields
  - **After**: `uri?: ActionParameters.URIPath | ActionParameters.URIQuery`
  - **Note**: Choose either `URIPath` or `URIQuery` variant instead of combining both in single `URI` object
- `RewriteRuleParam.ActionParameters.uri`: changed from single interface to discriminated union
  - **Before**: `uri?: ActionParameters.URI` with optional `path` and `query` fields
  - **After**: `uri?: ActionParameters.URIPath | ActionParameters.URIQuery`
  - **Note**: Choose either `URIPath` or `URIQuery` variant instead of combining both in single `URI` object
- `RewriteRule.ActionParameters.URIPath`: `path` field is required (not optional)
- `RewriteRuleParam.ActionParameters.URIQuery`: `query` field is required
- **Type Removals**:
  - `RewriteURIPart` type removed from exports
  - `RewriteURIPartParam` type removed from exports
- `RedirectRule.ActionParameters.FromList` (applies to both RedirectRule and RedirectRuleParam):
  - `key`: optional → required
  - `name`: optional → required
- `RedirectRule.ActionParameters.FromValue` (applies to both RedirectRule and RedirectRuleParam):
  - `target_url`: optional → required
  - **Interface restructuring**: `StaticURLRedirect` and `DynamicURLRedirect` interfaces removed, replaced with unified `TargetURL` interface
- `CompressResponseRule.ActionParameters` (applies to both CompressResponseRule and CompressResponseRuleParam):
  - `algorithms`: optional → required
- `SetCacheSettingsRule.ActionParameters.CacheKey.CustomKey`:
  - `query_string` type restructured from union `IncludedQueryStringParameters | ExcludedQueryStringParameters` to unified `QueryString` interface
- `SetCacheSettingsRule.ActionParameters.EdgeTTL.StatusCodeTTL`:
  - `status_code_value` field removed
- `RuleCreateParams`
  - `CompressionRule` → `ResponseCompressionRule`
  - `JavascriptChallengeRule` → `JavaScriptChallengeRule`
  - `OriginRule` → `RouteRule`
  - `SetConfigRule` → `SetConfigurationRule`
- `RuleEditParams`
  - `CompressionRule` → `ResponseCompressionRule`
  - `JavascriptChallengeRule` → `JavaScriptChallengeRule`
  - `OriginRule` → `RouteRule`
  - `SetConfigRule` → `SetConfigurationRule`

#### Secrets Store

- `SecretEditParams`
  - Removed: `name: string` 
  - Removed: `value?: string` 
- `SecretDuplicateParams.scopes` added as required parameter

#### Shared

- `TokenPolicy.resources`: type structure changed from mixed to union
  - **Before**: `{ [key: string]: string | { [key: string]: string } }` - single object with mixed value types
  - **After**: `{ [key: string]: string } | { [key: string]: { [key: string]: string } }` - union of flat or nested object types
- `TokenPolicyParam.resources`: type structure changed from mixed to union
  - **Before**: `{ [key: string]: string | { [key: string]: string } }` - single object with mixed value types
  - **After**: `{ [key: string]: string } | { [key: string]: { [key: string]: string } }` - union of flat or nested object types
- `CloudflareTunnel.remote_config`: deprecated 
  - Use `config_src` field instead to determine tunnel configuration source

#### Snippets

- `SnippetsSinglePage` → `SnippetListResponsesV4PagePaginationArray`
- `update`
  - return type changed: `Core.APIPromise<Snippet>` -> `Core.APIPromise<SnippetUpdateResponse>`
- `list`
  - return type changed: `Core.PagePromise<SnippetsSinglePage, Snippet>` -> `Core.PagePromise<SnippetListResponsesV4PagePaginationArray, SnippetListResponse>`
- `get`
  - return type changed: `Core.APIPromise<Snippet>` -> `Core.APIPromise<SnippetGetResponse>`
- `delete`
  - return type changed: `Core.APIPromise<SnippetDeleteResponse>` -> `Core.APIPromise<SnippetDeleteResponse | null>`
- `Snippet` interface replaced with specialized response types:
  - `SnippetUpdateResponse`
  - `SnippetListResponse`
  - `SnippetGetResponse`
- `SnippetDeleteResponse`: type changed
  - **Before**: `{ errors, messages, success }`
  - **After**: `string | null`
- `SnippetUpdateParams.files`: optional → required, `string?` ->  `Array<Core.Uploadable>`
- `SnippetUpdateParams`
  - `metadata`: optional → required
  - `metadata.main_module`: optional → required

#### Snippets Rules

- `rules`
  - `delete()` return type changed: `Core.APIPromise<RuleDeleteResponse>` -> `Core.PagePromise<RuleDeleteResponsesSinglePage, RuleDeleteResponse>`
- `RuleUpdateResponse`
  - `id`, `expression`, `last_updated`, `snippet_name` changed from optional → required
- `RuleListResponse`
  - `id`, `expression`, `last_updated`, `snippet_name` changed from optional → required
- `RuleDeleteResponse`: structure changed from success object to rule object
  - **Before**: `{ errors: Array<Shared.ResponseInfo>, messages: Array<Shared.ResponseInfo>, success: true }`
  - **After**: `{ id: string, expression: string, last_updated: string, snippet_name: string, description?: string, enabled?: boolean }`
- `RuleUpdateParams`
  - `rules`: optional → required
  - `Rule.expression`: optional → required
  - `Rule.snippet_name`: optional → required

#### SSL

- `ssl.recommendations.get()`: marked as deprecated                                                                                                    
    - SSL/TLS Recommender has been decommissioned in favor of Automatic SSL/TLS 
- `RecommendationGetResponse`: field requirement changes
  - Optional → required: `id`, `modified_on`, `value`
  - `value`: type changed: `'flexible' | 'full' | 'strict'` -> `'auto' | 'custom'`
  - added required fields: `editable`

#### Vectorize

- `IndexInsertParams`
  - `body` type changed from `string` to `Core.Uploadable`
- `IndexUpsertParams`
  - `body` type changed from `string` to `Core.Uploadable`

#### Workers

- `MigrationStep` interface: now empty interface
  - Removed fields: `deleted_classes`, `new_classes`, `new_sqlite_classes`, `renamed_classes`, `transferred_classes`
- `SingleStepMigration` interface: now empty interface
  - Removed fields: `deleted_classes`, `new_classes`, `new_sqlite_classes`, `new_tag`, `old_tag`, `renamed_classes`, `transferred_classes`

- `workers.scripts.deployments`
  - `get()` method signature and behavior changed
    - signature changed: `get(scriptName, params)` → `get(scriptName, deploymentId, params)`
    - return type changed: `DeploymentGetResponse` → `Deployment`
    - behavior changed: previously returned list of all deployments, now returns single deployment by ID
  - `list()`: new method for getting list of deployments
    - returns `DeploymentListResponse`
  - `create()` return type changed: `DeploymentCreateResponse` → `Deployment`
  - `Deployment` interface field changes:
    - Fields changed from optional → required: `id`, `created_on`, `source`
    - Structure for nested types: `annotations` changed from flat interface to `Deployment.Annotations` namespace
    - Added field: `annotations['workers/triggered_by']` - operation that triggered deployment creation
  - `DeploymentParam` interface removed
    - Replaced by `DeploymentCreateParams.Annotations` for create operations

- `client.workers.scripts.versions`
  - `VersionCreateResponse.Resources.bindings`: structure flattened
    - **Before**: `bindings?: Resources.Bindings` where `Bindings.result` contained array
    - **After**: `bindings?: Array<WorkersBindingKind...>`: direct array, no `result` wrapper
    - All binding type interfaces moved from `Resources.Bindings.*` namespace to `Resources.*` namespace

#### Workers for Platforms

- `ScriptUpdateParams.files` type changed from object to array
  - **Before**: `files?: { [key: string]: Core.Uploadable }` 
  - **After**: `files?: Array<Core.Uploadable>` 
- `SettingEditResponse.migrations` field removed
- `SettingGetResponse.migrations` field removed
- `SettingEditResponse.WorkersMultipleStepMigrations` interface removed
- `SettingGetResponse.WorkersMultipleStepMigrations` interface removed
- `ContentUpdateParams` index signature removed
  - **Before**: `[k: string]: Array<Core.Uploadable> | string | WorkersAPI.WorkerMetadataParam | undefined;`
  - **After**: Only explicitly defined properties allowed 

#### Zero Trust

- `CustomPageWithoutHTMLsSinglePage` → `CustomPageWithoutHTMLsV4PagePaginationArray`
- `GroupListResponsesSinglePage` → `GroupListResponsesV4PagePaginationArray`
- `PolicyListResponsesSinglePage` → `PolicyListResponsesV4PagePaginationArray`
- `ServiceTokensSinglePage` → `ServiceTokensV4PagePaginationArray`
- `TagsSinglePage` → `TagsV4PagePaginationArray`
- `ApplicationListResponsesSinglePage` → `ApplicationListResponsesV4PagePaginationArray`
- `CertificatesSinglePage` → `CertificatesV4PagePaginationArray`
- `UserListResponsesSinglePage` → `UserListResponsesV4PagePaginationArray`
- `CAsSinglePage` → `CAsV4PagePaginationArray`
- `ZeroTrustGroupsSinglePage` → `ZeroTrustGroupsV4PagePaginationArray`
- `UpdateListResponsesSinglePage` → `UpdateListResponsesV4PagePaginationArray`
- `AccessUsersSinglePage` → `AccessUsersV4PagePaginationArray`
- `IdentityProviderListResponsesSinglePage` → `IdentityProviderListResponsesV4PagePaginationArray`

- `DeviceEnrollmentPermissionsApplication`
  - removed `footer_links`
  - removed `landing_page_design`
  - removed `scim_config`
  - removed `skip_app_launcher_login_page`
  - Affects: `ApplicationCreateResponse`, `ApplicationUpdateResponse`, `ApplicationListResponse`, `ApplicationGetResponse`
- `BrowserIsolationPermissionsApplication`
  - removed `footer_links`
  - removed `landing_page_design`
  - removed `scim_config`
  - removed `skip_app_launcher_login_page`
  - Affects: `ApplicationCreateResponse`, `ApplicationUpdateResponse`, `ApplicationListResponse`, `ApplicationGetResponse`
- `BookmarkApplication`
  - removed `scim_config`
  - Affects: `ApplicationCreateResponse`, `ApplicationUpdateResponse`, `ApplicationListResponse`, `ApplicationGetResponse`
- `InfrastructureApplication`
  - removed `scim_config`
  - Affects: `ApplicationCreateResponse`, `ApplicationUpdateResponse`, `ApplicationListResponse`, `ApplicationGetResponse`
- `AppLauncherApplication`
  - removed `scim_config`
  - Affects: `ApplicationCreateResponse`, `ApplicationUpdateResponse`, `ApplicationListResponse`, `ApplicationGetResponse`
- `BrowserRdpApplication`
  - removed `scim_config`
  - Affects: `ApplicationCreateResponse`, `ApplicationUpdateResponse`, `ApplicationListResponse`, `ApplicationGetResponse`

- `DeviceEnrollmentPermissionsApplication.FooterLink` interface removed
- `DeviceEnrollmentPermissionsApplication.LandingPageDesign` interface removed
- `DeviceEnrollmentPermissionsApplication.SCIMConfig` interface removed
- `BookmarkApplication.SCIMConfig` interface removed
- `BrowserIsolationPermissionsApplication.FooterLink` interface removed
- `BrowserIsolationPermissionsApplication.LandingPageDesign` interface removed
- `BrowserIsolationPermissionsApplication.SCIMConfig` interface removed

- `ApplicationCreateParams.BookmarkApplication` → `ApplicationCreateParams.AccessBookmarkProps`
- `ApplicationUpdateParams.BookmarkApplication` → `ApplicationUpdateParams.AccessBookmarkProps`

- `BrowserRdpApplication`
  - `protocol` field changed: `SSH` → `RDP`
  - Applies to: `ApplicationCreateResponse`, `ApplicationUpdateResponse`, `ApplicationListResponse`, `ApplicationGetResponse`

#### Zones

- `CustomNameserverGetResponse`
  - `errors` type changed from `Array<Shared.ResponseInfo>` to `Array<CustomNameserverGetResponse.Error>`
  - `messages` type changed from `Array<Shared.ResponseInfo>` to `Array<CustomNameserverGetResponse.Message>`

  ---

### Features

- **abuse-reports**: restructure report types with specific interfaces per category
- **accounts**: support optional type field in create params, add pagination support with limit parameter for audit logs
- **addressing**: add auto_advertise_withdraw field for BGP prefixes, remove withdraw_if_no_route field
- **ai**: add support for multimodal embeddings, add creator field to finetune assets
- **ai-gateway**: add DLP support with action, enabled, and profiles fields, add store_id field, support new filter parameters for logs (authentication, wholesale, compatibilityMode)
- **alerting**: expand webhook support for Datadog, Discord, Feishu, Google Chat, Opsgenie, Slack, and Splunk
- **argo**: replace unknown types with structured responses for smart routing, update tiered caching documentation
- **bot-management**: add is_robots_txt_managed and bm_cookie_enabled fields
- **brand-protection**: add new query, match, logo, and logo-match resources with create, delete, bulk, download, and get methods
- **browser-rendering**: add custom_ai parameter for custom AI model support
- **cache**: update documentation for cache settings, add proper typing for variants field
- **cloudforce-one**: add BinaryStorage resource with create and get methods, remove Insights resource methods (create, delete, edit, get), restructure dataset health response
- **custom-nameservers**: update documentation
- **custom-pages**: change identifier parameter to specific enum values, replace unknown types with structured responses
- **diagnostics**: add EndpointHealthchecks resource with full CRUD operations
- **dns**: change analytics query metrics from nominal arrays to number arrays, update DNS record documentation
- **durable-objects**: add pagination support with limit parameter for namespaces and objects
- **email-security**: add findings and htmltext_structure_hash fields to investigate responses, support new filter parameters (subject, status, pattern), add escalated_submission_id to reclassify params, add regions field to domains
- **filters**: support bulk operations with array-based create params, add bulk delete with id query parameter, restructure bulk update params
- **iam**: change resource groups pagination to SinglePage
- **images**: add creator field for filtering and setting image creator
- **kv**: add limit parameter support, add metadata field documentation, remove beta field from namespace
- **load-balancers**: update documentation formatting
- **logpush**: add audit_logs_v2 dataset option, change max_upload field types to support number values
- **magic-transit**: add IPv6 support with interface_address6 field, add BGP configuration fields (customer_asn, extra_prefixes, md5_key), add event kind filter parameter
- **network-interconnects**: add speed field with bandwidth options from 50M to 50G
- **origin-post-quantum-encryption**: update documentation
- **queues**: add Subscriptions resource with create, update, list, and delete methods for event subscriptions from multiple sources (images, KV, R2, Super Slurper, Vectorize, Workers AI, Workers Builds, Workflows), add consumers.list method for paginated consumer listing, change consumers.get to fetch single consumer by ID
- **r2**: add ciphers field for custom domain TLS configuration
- **radar**: add Certificate Transparency monitoring with Authorities, CT, and Logs resources, support new methods for certificate transparency data
- **rules**: restructure bulk operation responses with specific types for pending/running/completed/failed states, make operation_id required, add exclude_exact_hostname field to hostname type
- **rulesets**: add new rule types (ResponseCompressionRule, JavaScriptChallengeRule, RouteRule, SetConfigurationRule), restructure ActionParameters with discriminated unions
- **secrets-store**: add ai_gateway scope option, add scopes and comment fields to various operations, change edit method to only accept comment and scopes fields
- **shared**: add config_src field to CloudflareTunnel, add email field to Member type, deprecate remote_config field
- **snippets**: change list pagination to V4PagePaginationArray, make rules and files parameters required in update operations, add id and last_updated fields
- **spectrum**: make ip_firewall, proxy_protocol, and tls fields optional
- **ssl**: add validation_errors and validation_records fields to certificate packs, expand certificate type enum, deprecate recommendations.get method
- **stream**: add live-inprogress status option, add video_name parameter for exact string match filtering
- **url-normalization**: add none option to scope field
- **vectorize**: add listVectors method for paginated vector ID listing, change insert and upsert body parameter to support file uploads
- **workers**: add Beta resource for Workers beta features, add Versions resource for version management, add new Workers resource with enhanced functionality
- **workers-for-platforms**: add trusted_workers field to dispatch namespaces, add compatibility fields (compatibility_date, compatibility_flags), add cpu_ms limits field
- **workflows**: add cursor parameter to instance list params
- **zero-trust**: change multiple list operations to V4PagePaginationArray pagination, add new DLP entry types (custom, predefined, integration, exact data, document fingerprint, word list), add inspection field to gateway settings, add linked app token rule support
- **zones**: expand browser_cache_ttl documentation with plan-specific minimums, deprecate Mirage feature, add structured error and message types to custom nameservers

## 4.5.0 (2025-07-16)

Full Changelog: [v4.4.1...v4.5.0](https://github.com/cloudflare/cloudflare-typescript/compare/v4.4.1...v4.5.0)

### Features

* **api:** Add DELETE and POST routes for Magic Connector ([9963d9d](https://github.com/cloudflare/cloudflare-typescript/commit/9963d9d8653e1efde8a65571bdf6fa0fd8d6c4ac))
* **api:** Add Radar Bots and Web Crawlers ([9e82821](https://github.com/cloudflare/cloudflare-typescript/commit/9e8282183e75e16c176e1fe958a7639f111405d0))
* **api:** api update ([764caca](https://github.com/cloudflare/cloudflare-typescript/commit/764caca0f4209334ac08b0273c181db400c26715))
* **api:** api update ([c23f828](https://github.com/cloudflare/cloudflare-typescript/commit/c23f82826060ba67a8527cb8f24acaf6aac14c4e))
* **api:** api update ([89b424d](https://github.com/cloudflare/cloudflare-typescript/commit/89b424d147c4ef3eca13907dc203b3602413cc90))
* **api:** api update ([8b08c10](https://github.com/cloudflare/cloudflare-typescript/commit/8b08c101c3dfdadcdd41d7245ab6f2654e63a929))
* **api:** api update ([cae4884](https://github.com/cloudflare/cloudflare-typescript/commit/cae4884a1912316a23ebfa821c4ab63adda44a80))
* **api:** api update ([0589b23](https://github.com/cloudflare/cloudflare-typescript/commit/0589b23194553c5d09c1356cd644b68aba9a7462))
* **api:** api update ([06999f3](https://github.com/cloudflare/cloudflare-typescript/commit/06999f36200d1711e625c48ef92514bda4a50782))
* **api:** api update ([72e72e2](https://github.com/cloudflare/cloudflare-typescript/commit/72e72e25b94efbeaa81500c5d050a2d6d7324a81))
* **api:** api update ([511790b](https://github.com/cloudflare/cloudflare-typescript/commit/511790b0dc6a4ef688d0c5985a9a3dc7b50a1dbe))
* **api:** api update ([822a6ca](https://github.com/cloudflare/cloudflare-typescript/commit/822a6ca38c69db6fa78a551fe3368a47d578cfd0))
* **api:** api update ([99e2090](https://github.com/cloudflare/cloudflare-typescript/commit/99e209062ab9f894022cbf352243380cd071a834))
* **api:** api update ([01e5785](https://github.com/cloudflare/cloudflare-typescript/commit/01e5785827528323d01f1c956e82b1eac6886c4d))
* **api:** api update ([47a21fc](https://github.com/cloudflare/cloudflare-typescript/commit/47a21fc0f3e78ce30d73add0c8eb07d0548b3cbf))
* **api:** api update ([150ee87](https://github.com/cloudflare/cloudflare-typescript/commit/150ee8722272b75525dd1d6cea2fab03ff6f5e5f))
* **api:** api update ([9f9cb78](https://github.com/cloudflare/cloudflare-typescript/commit/9f9cb78799ebe4b7dea3fe4665716c4893c0904e))
* **api:** api update ([25c67eb](https://github.com/cloudflare/cloudflare-typescript/commit/25c67ebe32c547e692ffdbde107267098b52e7ca))
* **api:** api update ([3640b39](https://github.com/cloudflare/cloudflare-typescript/commit/3640b3922c6f7e30075bdfe3aa224cd60f58347d))
* **api:** api update ([a3556ec](https://github.com/cloudflare/cloudflare-typescript/commit/a3556ec061ef64e96467f50b35333ee5430d5701))
* **api:** api update ([3fae8c0](https://github.com/cloudflare/cloudflare-typescript/commit/3fae8c09b137827a5d0c721b274c40e022a325b2))
* **api:** api update ([eb17884](https://github.com/cloudflare/cloudflare-typescript/commit/eb178842dd729e53d832f58e86ce41bd64e70600))
* **api:** api update ([58ea846](https://github.com/cloudflare/cloudflare-typescript/commit/58ea846c9cc9622a959c354b81d13e108a83a869))
* **api:** api update ([7c37a85](https://github.com/cloudflare/cloudflare-typescript/commit/7c37a85e50989df912f100a67e383624b2b70fbd))
* **api:** api update ([99fa93e](https://github.com/cloudflare/cloudflare-typescript/commit/99fa93e063b91d33234384c739d0d492f8c4691b))
* **api:** api update ([59a17cf](https://github.com/cloudflare/cloudflare-typescript/commit/59a17cf3bd914f6447c46bb27be346ac95717af8))
* **api:** api update ([cbdd3e8](https://github.com/cloudflare/cloudflare-typescript/commit/cbdd3e82869bac6065a6b888457c10b7e8541f84))
* **brand_protection:** Add new routes ([0017abd](https://github.com/cloudflare/cloudflare-typescript/commit/0017abded280a493b42e644dabd0f9035577530d))
* clean up environment call outs ([6bcaa57](https://github.com/cloudflare/cloudflare-typescript/commit/6bcaa575645864a60e614ff567709352f3934771))
* **client:** add breaking change detection to CI ([bd975b1](https://github.com/cloudflare/cloudflare-typescript/commit/bd975b1c55eeebcce4bbfd9d616a3294edf18864))
* **zero_trust_dlp:** Added individual resources and new routes ([132b56e](https://github.com/cloudflare/cloudflare-typescript/commit/132b56e00e7c59168161772a5a9fe4049c49e88c))


### Bug Fixes

* always use multipart/form-data for some endpoints ([d4ce21e](https://github.com/cloudflare/cloudflare-typescript/commit/d4ce21e135415971b6b4578151304289f5b7c4ef))
* **api:** add missing `items` param ([d9937a1](https://github.com/cloudflare/cloudflare-typescript/commit/d9937a1670133b1a5b0741ffea5e826801299885))
* **ci:** correct conditional ([5257b08](https://github.com/cloudflare/cloudflare-typescript/commit/5257b08cf295cc66714bd879bbe7907cbf9275ec))
* **ci:** release-doctor — report correct token name ([c4f2ddf](https://github.com/cloudflare/cloudflare-typescript/commit/c4f2ddfe3a5c3bf5cefaefe347b5a0707c538447))
* **client:** don't send `Content-Type` for bodyless methods ([cdfc263](https://github.com/cloudflare/cloudflare-typescript/commit/cdfc263036de41c293506f907ab4fe72b7d43135))


### Chores

* **api:** Skip broken prism test for updating custom DLP entries ([3c50a16](https://github.com/cloudflare/cloudflare-typescript/commit/3c50a163ae99b1a9218945718ca3d6e0054181fa))
* **api:** skip broken prism tests ([0f0ba6e](https://github.com/cloudflare/cloudflare-typescript/commit/0f0ba6eb27f8efbe13df9b7b2ed9374d1c74dece))
* **api:** TTL is required on DNS records ([a492965](https://github.com/cloudflare/cloudflare-typescript/commit/a4929653c8c982a5c8fe81d21f315ea4c4d11086))
* **ci:** enable for pull requests ([6898174](https://github.com/cloudflare/cloudflare-typescript/commit/6898174da5c2bf8e78b503dffeacba7c0bf7a539))
* **ci:** only run for pushes and fork pull requests ([ed461eb](https://github.com/cloudflare/cloudflare-typescript/commit/ed461eb0f3aa0fd81f48628830735cc70204eaed))
* **internal:** codegen related update ([6a94ed9](https://github.com/cloudflare/cloudflare-typescript/commit/6a94ed94bfe950bf8193da2762ccf26a3a93065e))
* make some internal functions async ([4e89649](https://github.com/cloudflare/cloudflare-typescript/commit/4e89649a987ba572081aa7706a2643901c4c494c))
* mention unit type in timeout docs ([a5ad7f3](https://github.com/cloudflare/cloudflare-typescript/commit/a5ad7f384297aff6bcd491e6cdb22715432aa683))

## 4.4.1 (2025-06-16)

Full Changelog: [v4.4.0...v4.4.1](https://github.com/cloudflare/cloudflare-typescript/compare/v4.4.0...v4.4.1)

### Features

* **client:** add support for endpoint-specific base URLs ([f399656](https://github.com/cloudflare/cloudflare-typescript/commit/f3996568d1d92a7f92956aa52c1e7d167e7afa59))


### Bug Fixes

* **api:** Update zone subscription paths ([f0ff0b7](https://github.com/cloudflare/cloudflare-typescript/commit/f0ff0b7456757c5c176a4c51b792e44ddb823285))

## 4.4.0 (2025-06-16)

Full Changelog: [v4.3.0...v4.4.0](https://github.com/cloudflare/cloudflare-typescript/compare/v4.3.0...v4.4.0)

### Features

* **api:** Add IAM User Groups and AutoRAG ([ddaa2cf](https://github.com/cloudflare/cloudflare-typescript/commit/ddaa2cfc78cc02d7afdba6c3d6f3a88281a2d14f))
* **api:** Add new bulk deletion endpoint for ZT infra targets ([9f1c3d4](https://github.com/cloudflare/cloudflare-typescript/commit/9f1c3d4b59370f75d441fe4166f67a54479d517f))
* **api:** api update ([efc48f6](https://github.com/cloudflare/cloudflare-typescript/commit/efc48f6fdd4fe72171a26ce0b784cac780f2034d))
* **api:** api update ([b1b9980](https://github.com/cloudflare/cloudflare-typescript/commit/b1b9980d87153b5fdac03f48b635f78a4b83979b))
* **api:** api update ([206e4c0](https://github.com/cloudflare/cloudflare-typescript/commit/206e4c0158c2d9238febbd2e0b9159f7d9be2e3e))
* **api:** api update ([b77b145](https://github.com/cloudflare/cloudflare-typescript/commit/b77b145dd606d943ed12444920fb0f344dcd602c))
* **api:** api update ([4e21d4c](https://github.com/cloudflare/cloudflare-typescript/commit/4e21d4c5da8feff6316c9fc7a9484eda858e68f9))
* **api:** api update ([7d60f61](https://github.com/cloudflare/cloudflare-typescript/commit/7d60f6140925e6adea5b0d2fc7a05da09f97fe76))
* **api:** api update ([27a3eea](https://github.com/cloudflare/cloudflare-typescript/commit/27a3eeabb4535e6980efd8bd4f5ab083959abdfb))
* **api:** api update ([ed6dbd8](https://github.com/cloudflare/cloudflare-typescript/commit/ed6dbd8843321f442092afc3e536a0ed32291473))
* **api:** api update ([bddd0eb](https://github.com/cloudflare/cloudflare-typescript/commit/bddd0eb6bacaf3403d3386fc073e5b3004bbe07a))
* **api:** api update ([62cde77](https://github.com/cloudflare/cloudflare-typescript/commit/62cde779962b9692ffa04a486b69cfacd4a9d84f))
* **api:** api update ([2d6d5cc](https://github.com/cloudflare/cloudflare-typescript/commit/2d6d5cc98daeb7a9c298cbb93987ae36fe5ed96f))
* **api:** api update ([b88ab0f](https://github.com/cloudflare/cloudflare-typescript/commit/b88ab0f8baf3a3f84a51e24735358e39612d8f81))
* **api:** api update ([5e19ba4](https://github.com/cloudflare/cloudflare-typescript/commit/5e19ba487c86a07d7b09092ad3bc191f86dd299e))
* **api:** api update ([7066108](https://github.com/cloudflare/cloudflare-typescript/commit/7066108f8ef1dcef666e568095f0ee3ad3bfbf7b))
* **api:** api update ([e51ec4c](https://github.com/cloudflare/cloudflare-typescript/commit/e51ec4c7be26a3e2ea3f4e5ca842ea8f6db09aeb))
* **api:** api update ([5e215f7](https://github.com/cloudflare/cloudflare-typescript/commit/5e215f79760b00b05d68284571a23632505e61bb))
* **api:** api update ([3fccd42](https://github.com/cloudflare/cloudflare-typescript/commit/3fccd425904549f4b290d661ee5cf474c894a59e))
* **api:** api update ([6e67cdf](https://github.com/cloudflare/cloudflare-typescript/commit/6e67cdf4b0edf9523197d8d1cad4db30b0a8e3cb))
* **api:** api update ([1b47452](https://github.com/cloudflare/cloudflare-typescript/commit/1b474529e2697b665de6f6c8188071708e17a1d5))
* **api:** api update ([354969e](https://github.com/cloudflare/cloudflare-typescript/commit/354969e0a67d500c488aecd7354090c6192ecab4))
* **api:** api update ([d6ffe16](https://github.com/cloudflare/cloudflare-typescript/commit/d6ffe16c1af6156a20d82d458c453402d8c8dc57))
* **api:** api update ([1e91d99](https://github.com/cloudflare/cloudflare-typescript/commit/1e91d99150f987c95915c2f523faec1797a4c90c))
* **api:** api update ([3306019](https://github.com/cloudflare/cloudflare-typescript/commit/33060199368d7a1063738e8dea35ae58c3268f1e))
* **api:** api update ([fdff247](https://github.com/cloudflare/cloudflare-typescript/commit/fdff2476b64d0b7007bc0f940e78f2b6f341ad12))
* **api:** api update ([31bc9f7](https://github.com/cloudflare/cloudflare-typescript/commit/31bc9f701eab7093794171e283c388ea9d7306b2))
* **api:** api update ([f39cf09](https://github.com/cloudflare/cloudflare-typescript/commit/f39cf0988a0e3025f1b6263efa4859fc8cda2030))
* **api:** api update ([f51f6f7](https://github.com/cloudflare/cloudflare-typescript/commit/f51f6f7ae6e0607a869568ec5a30be9140660dbd))
* **api:** api update ([feaacff](https://github.com/cloudflare/cloudflare-typescript/commit/feaacff96f3a15b1423f36404dde70c3bfd5f640))
* **api:** api update ([8e8267d](https://github.com/cloudflare/cloudflare-typescript/commit/8e8267d4abe86e776308dd4326f164fcf19517b4))
* **api:** api update ([eb3c9e2](https://github.com/cloudflare/cloudflare-typescript/commit/eb3c9e26f677992aecd01a2cd91592cb1d011bb3))
* **api:** api update ([3cfe5e2](https://github.com/cloudflare/cloudflare-typescript/commit/3cfe5e2f4eff4075e5f9326def78bde1835b19fd))
* **api:** api update ([251f100](https://github.com/cloudflare/cloudflare-typescript/commit/251f100038aecf8cfab3c3f1cad4ee5560f77751))
* **api:** fix account ID types ([e18e7f0](https://github.com/cloudflare/cloudflare-typescript/commit/e18e7f0bf62b971683564989cf071c8cf1a98c12))
* **infrastructure_targets:** swap DELETE handler to new endpoint ([cccb606](https://github.com/cloudflare/cloudflare-typescript/commit/cccb606007e5fb4d982c92a1c6d6c89a5e73398b))


### Bug Fixes

* add back kv.namespaces bulk methods ([d9218c8](https://github.com/cloudflare/cloudflare-typescript/commit/d9218c88c04916fadf473d618a272b6e39042e3d))
* add missing properties ([289d3da](https://github.com/cloudflare/cloudflare-typescript/commit/289d3daabe1c5888872ffb17bd8b5cb64ed35f77))
* **AI:** Add explicit variant names for union types ([9a0b96d](https://github.com/cloudflare/cloudflare-typescript/commit/9a0b96d03e8a5bacfa0af276c4d4bf6498b373ad))
* **api:** 'name' and 'type' are required on dns_record ([113bfec](https://github.com/cloudflare/cloudflare-typescript/commit/113bfecc28ff9a3a7575565f4d1d9f66977de3f7))
* **config:** Diagnostic errors ([383f29e](https://github.com/cloudflare/cloudflare-typescript/commit/383f29e10a2baeb84fc849a93d1275bb377d04dc))
* **DLP:** Add explicit variant names ([557a827](https://github.com/cloudflare/cloudflare-typescript/commit/557a827cadd9d9b85ed8181bea5f9271cc0eeaec))
* publish script — handle NPM errors correctly ([0c1aa10](https://github.com/cloudflare/cloudflare-typescript/commit/0c1aa1042ca5ed0c94bff151936c3239a9efa715))
* **types:** generate missing types ([7e6a67f](https://github.com/cloudflare/cloudflare-typescript/commit/7e6a67ffc4bc5826673e5b8a42f666f87beb0de5))
* **workers:** send multipart as json ([27be8af](https://github.com/cloudflare/cloudflare-typescript/commit/27be8af7f8811283a75d0438e7f94b2dcbae355e))


### Chores

* **api:** Fix config indentation ([40aefb4](https://github.com/cloudflare/cloudflare-typescript/commit/40aefb4d17b7b4aa41bd600d4b1a04888830c7aa))
* **api:** Fix edge IPs variant names ([73bf59d](https://github.com/cloudflare/cloudflare-typescript/commit/73bf59df4494fddacee5992d0b7f6d12fd4a56bd))
* **api:** mark some methods as deprecated ([d9a9e71](https://github.com/cloudflare/cloudflare-typescript/commit/d9a9e718cf519c944d0242b54c2aa0502538bec1))
* **docs:** use top-level-await in example snippets ([faf2d8e](https://github.com/cloudflare/cloudflare-typescript/commit/faf2d8e953f148fd7f9ea749b1b869cd88f8b0cc))
* improve publish-npm script --latest tag logic ([438a2ee](https://github.com/cloudflare/cloudflare-typescript/commit/438a2ee6cf7563a53d7ef998f2c6df5a34039ae8))
* **internal:** make base APIResource abstract ([cec7bde](https://github.com/cloudflare/cloudflare-typescript/commit/cec7bdec5304a4edcc7c1c62f85a7b1eedcfc38a))

## 4.3.0 (2025-05-21)

Full Changelog: [v4.2.0...v4.3.0](https://github.com/cloudflare/cloudflare-typescript/compare/v4.2.0...v4.3.0)

### Features

* **access_settings:** add CRUD support ([f10edca](https://github.com/cloudflare/cloudflare-typescript/commit/f10edca8807f638ad09603e07424486f97bfff76))
* **api:** api update ([4b92c4f](https://github.com/cloudflare/cloudflare-typescript/commit/4b92c4f1f5b9a565111d86b49d9f727edba414c9))
* **api:** api update ([8f538f0](https://github.com/cloudflare/cloudflare-typescript/commit/8f538f07d0c7a77d6ea9e6449dda85aa4ef417ff))
* **api:** api update ([3383cee](https://github.com/cloudflare/cloudflare-typescript/commit/3383cee6f073858b4128febc395ec211f6c7ab60))
* **api:** api update ([63c569a](https://github.com/cloudflare/cloudflare-typescript/commit/63c569a77682b9f95a93e363b3bdde90ab469593))
* **api:** api update ([267933d](https://github.com/cloudflare/cloudflare-typescript/commit/267933df6ec0f23df0763d93dd22aca8be61ce21))
* **api:** api update ([f2248f5](https://github.com/cloudflare/cloudflare-typescript/commit/f2248f5a5a91b8b2a6f36f2ce9cf7eb438ed5e67))
* **api:** api update ([38c6642](https://github.com/cloudflare/cloudflare-typescript/commit/38c664259586e53c298fa369db87cc5180c890b7))
* **api:** api update ([b6ed1cc](https://github.com/cloudflare/cloudflare-typescript/commit/b6ed1ccbcf1f5d3f1ec2cc57a1d505694a7c2661))
* **api:** api update ([2cd116d](https://github.com/cloudflare/cloudflare-typescript/commit/2cd116d7fa8da3f5ddf8720b7f0eeb07a13e2354))
* **api:** api update ([04b28c9](https://github.com/cloudflare/cloudflare-typescript/commit/04b28c976cd076e8521cf7c609ee9e79a7348954))
* **api:** api update ([32246fe](https://github.com/cloudflare/cloudflare-typescript/commit/32246febe32abc6c345994c435a67e193bf46df6))
* **api:** api update ([610ee95](https://github.com/cloudflare/cloudflare-typescript/commit/610ee95773913b2f36b8fa341b44c1b8581c81c9))
* **api:** api update ([b98e9dd](https://github.com/cloudflare/cloudflare-typescript/commit/b98e9dd351d99bdd87a00649ec2a4075533b7c8d))
* **api:** api update ([d8a282f](https://github.com/cloudflare/cloudflare-typescript/commit/d8a282f13b77ebecb1eef31db5b6f1b7ff3c9a6c))
* **api:** api update ([a63f486](https://github.com/cloudflare/cloudflare-typescript/commit/a63f4866496c733242cf5b874b42d1955c916bf8))
* **api:** api update ([8833eee](https://github.com/cloudflare/cloudflare-typescript/commit/8833eee3e4d7db8d1d76842286aa11b98679237c))
* **api:** api update ([d0c063d](https://github.com/cloudflare/cloudflare-typescript/commit/d0c063d253c91d63b2fc3708887bd616afd09ccc))
* **api:** api update ([04b1f4b](https://github.com/cloudflare/cloudflare-typescript/commit/04b1f4b5c0a834c56c9daa6d6d4a52bb5a5de9a3))
* **api:** api update ([fc0816e](https://github.com/cloudflare/cloudflare-typescript/commit/fc0816e20b20abb83880daaaf233f0abb1268c68))
* **api:** api update ([1645e91](https://github.com/cloudflare/cloudflare-typescript/commit/1645e914b614fd95cacf57889531821ad03056a6))
* **api:** api update ([ee6d90f](https://github.com/cloudflare/cloudflare-typescript/commit/ee6d90f733416f602caf2754ff994123645ee02f))
* **api:** api update ([3d6233f](https://github.com/cloudflare/cloudflare-typescript/commit/3d6233fe117ff9490327811bcc47900f7ad4db57))
* **api:** api update ([2a65e03](https://github.com/cloudflare/cloudflare-typescript/commit/2a65e0337bd157441ffb9027ba4bbbd4a0a9ac21))
* **api:** api update ([a06323d](https://github.com/cloudflare/cloudflare-typescript/commit/a06323d0ed3841116e4a87a45655934a7bba6285))
* **api:** api update ([dd94764](https://github.com/cloudflare/cloudflare-typescript/commit/dd94764796cbe5fc3edf7e007db4fd245a027e51))
* **api:** api update ([aa75d23](https://github.com/cloudflare/cloudflare-typescript/commit/aa75d23186267e697c5193d7896810923fc1966f))
* **api:** api update ([fb8f01b](https://github.com/cloudflare/cloudflare-typescript/commit/fb8f01b605818ffd311edda7651e2b99dba47b9e))
* **api:** api update ([515205e](https://github.com/cloudflare/cloudflare-typescript/commit/515205e76913d2654266dd417d7f25f57db59cc3))
* **api:** api update ([d30643b](https://github.com/cloudflare/cloudflare-typescript/commit/d30643b50971a4484029cd9ecd5504690c35b627))
* **api:** api update ([392ac4d](https://github.com/cloudflare/cloudflare-typescript/commit/392ac4d59e9eb37cb9632e267f7a1983143335e0))
* **api:** api update ([ccf8894](https://github.com/cloudflare/cloudflare-typescript/commit/ccf88946dd933479c915a728554951f14ee4c55c))
* **api:** api update ([cceaf7f](https://github.com/cloudflare/cloudflare-typescript/commit/cceaf7f47576b44378c03409c7201b7d1d7ec7b5))
* **api:** api update ([d9ca485](https://github.com/cloudflare/cloudflare-typescript/commit/d9ca48553dc51acb72648722c20443cc73b4e16d))
* **api:** api update ([f136fa7](https://github.com/cloudflare/cloudflare-typescript/commit/f136fa7656c3cfcaa28a8bc79ac425b7f8b0d8a3))
* **api:** api update ([06205bd](https://github.com/cloudflare/cloudflare-typescript/commit/06205bd17f0068fef6a53eaa194df2ac84a050c9))
* **api:** api update ([57e6a56](https://github.com/cloudflare/cloudflare-typescript/commit/57e6a565e539efdf9dd5697fe7a42a501b6dff84))
* **api:** api update ([7627ea8](https://github.com/cloudflare/cloudflare-typescript/commit/7627ea80fc287c01ba0c26805c6b0c678968b1c3))
* **api:** api update ([e273904](https://github.com/cloudflare/cloudflare-typescript/commit/e27390436ad4edbe691fc1603f6780cdc71824de))
* **api:** manual updates ([9dba1b4](https://github.com/cloudflare/cloudflare-typescript/commit/9dba1b4aa5ab00324d49f1d1965f99c642680e50))
* **api:** manual updates ([3f56e74](https://github.com/cloudflare/cloudflare-typescript/commit/3f56e749f659854ec909787349538a8950b7ba66))
* **api:** manual updates ([7f5a183](https://github.com/cloudflare/cloudflare-typescript/commit/7f5a183efa1f0366074e46636283afbecedc6c78))
* **api:** manual updates ([2d164bc](https://github.com/cloudflare/cloudflare-typescript/commit/2d164bc3ea7df10fc01977832b43edf8240da385))
* **api:** update path placeholders ([8419794](https://github.com/cloudflare/cloudflare-typescript/commit/84197940ce3f8ae368acaf4f07ce6f0b9b9a8278))
* **device_settings:** swap list to get endpoint ([9f4a764](https://github.com/cloudflare/cloudflare-typescript/commit/9f4a764456ef13a099c938ed024d28fe3230f065))
* **schema_validation:** add mapped endpoints ([e95421c](https://github.com/cloudflare/cloudflare-typescript/commit/e95421c87b8ec9a0282158b7f19005b26b3854f8))
* **threat_events:** add list support ([6de3b53](https://github.com/cloudflare/cloudflare-typescript/commit/6de3b5314a47920e96ab6c36cc3f92806a597cbe))


### Bug Fixes

* **api:** fix path placeholders ([61b35dd](https://github.com/cloudflare/cloudflare-typescript/commit/61b35dd431e4f1a1041e5d0beb7948892ae2852b))
* **client:** fix bug where subresource has the same name as its parent resource ([1d17818](https://github.com/cloudflare/cloudflare-typescript/commit/1d17818124a1fa5910f54958b97f7f7471fd7f77))
* **client:** reexported types for subresource with the same name as its parent ([a91a792](https://github.com/cloudflare/cloudflare-typescript/commit/a91a792f08173f663ddef68e478f52d3a98d7086))
* **urlscanner:** don't unwwrap scan response ([643bd93](https://github.com/cloudflare/cloudflare-typescript/commit/643bd937612852151024ccab140dadd0fbf8a6ab))


### Chores

* **ci:** bump node version for release workflows ([57c53b4](https://github.com/cloudflare/cloudflare-typescript/commit/57c53b4259d505bb465193ce4d85cb327c73f612))
* **docs:** add missing deprecation warnings ([6ddef2c](https://github.com/cloudflare/cloudflare-typescript/commit/6ddef2c508844711f8a24aad34fa7c12d3fc0b18))


### Documentation

* add examples to tsdocs ([1b7dfd5](https://github.com/cloudflare/cloudflare-typescript/commit/1b7dfd570155ee237ca2f19592805c53a8d7edc8))
* **readme:** fix typo ([550552e](https://github.com/cloudflare/cloudflare-typescript/commit/550552e7789259debc81b42c834f0a50877c5a66))

## 4.2.0 (2025-03-18)

Full Changelog: [v4.1.0...v4.2.0](https://github.com/cloudflare/cloudflare-typescript/compare/v4.1.0...v4.2.0)

### Features

* add SKIP_BREW env var to ./scripts/bootstrap ([#2480](https://github.com/cloudflare/cloudflare-typescript/issues/2480)) ([9cf8f0a](https://github.com/cloudflare/cloudflare-typescript/commit/9cf8f0ab7504e873ad337bcd866760114e8b499c))
* **ai_gateway:** add urls support ([#2517](https://github.com/cloudflare/cloudflare-typescript/issues/2517)) ([a2624e6](https://github.com/cloudflare/cloudflare-typescript/commit/a2624e6159639863c9da66ee6243bddbcb529243))
* **api:** api update ([#2436](https://github.com/cloudflare/cloudflare-typescript/issues/2436)) ([e6f6e17](https://github.com/cloudflare/cloudflare-typescript/commit/e6f6e179b0feeeaf76dc57967cca4cb6755450ef))
* **api:** api update ([#2439](https://github.com/cloudflare/cloudflare-typescript/issues/2439)) ([c03fa42](https://github.com/cloudflare/cloudflare-typescript/commit/c03fa42f1cb74d3634981452d5d642db4ebafade))
* **api:** api update ([#2441](https://github.com/cloudflare/cloudflare-typescript/issues/2441)) ([9c819a8](https://github.com/cloudflare/cloudflare-typescript/commit/9c819a8bc4c680a6ae32e075a64638c13e769e5d))
* **api:** api update ([#2444](https://github.com/cloudflare/cloudflare-typescript/issues/2444)) ([cd03eaa](https://github.com/cloudflare/cloudflare-typescript/commit/cd03eaa3cd3f12e3c948d6a740ec4ea0f07ebb70))
* **api:** api update ([#2445](https://github.com/cloudflare/cloudflare-typescript/issues/2445)) ([eb4e5b2](https://github.com/cloudflare/cloudflare-typescript/commit/eb4e5b2907df1d38761e6a9bd9859fd5c691cd84))
* **api:** api update ([#2453](https://github.com/cloudflare/cloudflare-typescript/issues/2453)) ([4c8540b](https://github.com/cloudflare/cloudflare-typescript/commit/4c8540b873dc28750cf32d4877e83112b40b829c))
* **api:** api update ([#2457](https://github.com/cloudflare/cloudflare-typescript/issues/2457)) ([7f00303](https://github.com/cloudflare/cloudflare-typescript/commit/7f00303615633fd3b56666f22bc90cfd2a4fbf18))
* **api:** api update ([#2458](https://github.com/cloudflare/cloudflare-typescript/issues/2458)) ([5eafe54](https://github.com/cloudflare/cloudflare-typescript/commit/5eafe54447365ff0fd57b6cb5a0e85f856d3291b))
* **api:** api update ([#2459](https://github.com/cloudflare/cloudflare-typescript/issues/2459)) ([27e4048](https://github.com/cloudflare/cloudflare-typescript/commit/27e404887a844a366b79c1c5d594c1d60082b7a5))
* **api:** api update ([#2460](https://github.com/cloudflare/cloudflare-typescript/issues/2460)) ([cc704ac](https://github.com/cloudflare/cloudflare-typescript/commit/cc704ac315f4488091331590e00e6989e10aa832))
* **api:** api update ([#2463](https://github.com/cloudflare/cloudflare-typescript/issues/2463)) ([3fb110d](https://github.com/cloudflare/cloudflare-typescript/commit/3fb110d400eece17cc8396165869b735d825fd81))
* **api:** api update ([#2465](https://github.com/cloudflare/cloudflare-typescript/issues/2465)) ([c09dcf8](https://github.com/cloudflare/cloudflare-typescript/commit/c09dcf866c2d99078df0c2b980d07a44f60f74c1))
* **api:** api update ([#2468](https://github.com/cloudflare/cloudflare-typescript/issues/2468)) ([eb196c4](https://github.com/cloudflare/cloudflare-typescript/commit/eb196c4fc24a25a779f667aba540e148971bd6da))
* **api:** api update ([#2469](https://github.com/cloudflare/cloudflare-typescript/issues/2469)) ([50486e4](https://github.com/cloudflare/cloudflare-typescript/commit/50486e47cefef228ade31172409b1d485565935d))
* **api:** api update ([#2471](https://github.com/cloudflare/cloudflare-typescript/issues/2471)) ([33322e9](https://github.com/cloudflare/cloudflare-typescript/commit/33322e909a584ac62e5f0f6902e23caaf7c14c66))
* **api:** api update ([#2473](https://github.com/cloudflare/cloudflare-typescript/issues/2473)) ([8e3df71](https://github.com/cloudflare/cloudflare-typescript/commit/8e3df714c501ba08d2c2af94486371c8f5de1b23))
* **api:** api update ([#2474](https://github.com/cloudflare/cloudflare-typescript/issues/2474)) ([87c659a](https://github.com/cloudflare/cloudflare-typescript/commit/87c659ae7ce5d4bcda157fbc3443082d38ad7ff4))
* **api:** api update ([#2475](https://github.com/cloudflare/cloudflare-typescript/issues/2475)) ([6e65552](https://github.com/cloudflare/cloudflare-typescript/commit/6e65552a866127bf642de3c9f8a1f09ae4e0a20c))
* **api:** api update ([#2476](https://github.com/cloudflare/cloudflare-typescript/issues/2476)) ([49a48d8](https://github.com/cloudflare/cloudflare-typescript/commit/49a48d840cdacdab8bf7387717c442e8d40690f4))
* **api:** api update ([#2478](https://github.com/cloudflare/cloudflare-typescript/issues/2478)) ([9402eb1](https://github.com/cloudflare/cloudflare-typescript/commit/9402eb1ad45133726350c321f67aadd7579ff542))
* **api:** api update ([#2479](https://github.com/cloudflare/cloudflare-typescript/issues/2479)) ([e78893a](https://github.com/cloudflare/cloudflare-typescript/commit/e78893a6dc24cdd25a88a4c724098bf42ab230bc))
* **api:** api update ([#2491](https://github.com/cloudflare/cloudflare-typescript/issues/2491)) ([95331f0](https://github.com/cloudflare/cloudflare-typescript/commit/95331f08397882bb0901e2a4a5a719d595c3c94f))
* **api:** api update ([#2492](https://github.com/cloudflare/cloudflare-typescript/issues/2492)) ([9c3ef42](https://github.com/cloudflare/cloudflare-typescript/commit/9c3ef42cba2e269e3130fa866fe29bec3459993d))
* **api:** api update ([#2493](https://github.com/cloudflare/cloudflare-typescript/issues/2493)) ([0b006c6](https://github.com/cloudflare/cloudflare-typescript/commit/0b006c69ad812ead1e5de5ffe7aaa71a8d07bc58))
* **api:** api update ([#2494](https://github.com/cloudflare/cloudflare-typescript/issues/2494)) ([91e7a25](https://github.com/cloudflare/cloudflare-typescript/commit/91e7a25722f862073f0ceb49b4f4bf1fafcf77c5))
* **api:** api update ([#2495](https://github.com/cloudflare/cloudflare-typescript/issues/2495)) ([57c7f54](https://github.com/cloudflare/cloudflare-typescript/commit/57c7f54abe12cb9d4bd45a6de0048bf8ecf851cb))
* **api:** api update ([#2497](https://github.com/cloudflare/cloudflare-typescript/issues/2497)) ([aefc773](https://github.com/cloudflare/cloudflare-typescript/commit/aefc773875f32aedc0aa53b8efd90aabb4bd905c))
* **api:** api update ([#2498](https://github.com/cloudflare/cloudflare-typescript/issues/2498)) ([253dc00](https://github.com/cloudflare/cloudflare-typescript/commit/253dc00bcd0ab6053b0f75d9afdd7dccbc83a6f3))
* **api:** api update ([#2503](https://github.com/cloudflare/cloudflare-typescript/issues/2503)) ([e74872e](https://github.com/cloudflare/cloudflare-typescript/commit/e74872e4494756be241bdc2f489f3f160336a139))
* **api:** api update ([#2504](https://github.com/cloudflare/cloudflare-typescript/issues/2504)) ([179b4dd](https://github.com/cloudflare/cloudflare-typescript/commit/179b4dda539edf9500592d0b5c90761395773f68))
* **api:** api update ([#2505](https://github.com/cloudflare/cloudflare-typescript/issues/2505)) ([723a06b](https://github.com/cloudflare/cloudflare-typescript/commit/723a06b66327dcece0708c1f999918d0324753b2))
* **api:** api update ([#2507](https://github.com/cloudflare/cloudflare-typescript/issues/2507)) ([35e4991](https://github.com/cloudflare/cloudflare-typescript/commit/35e49911548aed2515862e3e846ae7baaa3abe24))
* **api:** api update ([#2509](https://github.com/cloudflare/cloudflare-typescript/issues/2509)) ([1eda18e](https://github.com/cloudflare/cloudflare-typescript/commit/1eda18e2fc710fa51bda1d26dbab990b4edd2a8b))
* **api:** api update ([#2510](https://github.com/cloudflare/cloudflare-typescript/issues/2510)) ([699f14f](https://github.com/cloudflare/cloudflare-typescript/commit/699f14f83ddd43765b4da35ec5bf5c0a7b3eeebb))
* **api:** api update ([#2511](https://github.com/cloudflare/cloudflare-typescript/issues/2511)) ([ebe6695](https://github.com/cloudflare/cloudflare-typescript/commit/ebe669581430fa6b135c884e75957f0608378217))
* **api:** api update ([#2513](https://github.com/cloudflare/cloudflare-typescript/issues/2513)) ([a5b6b5f](https://github.com/cloudflare/cloudflare-typescript/commit/a5b6b5f59dfc582caca2daa17afe8c4a7c3f6b32))
* **api:** api update ([#2514](https://github.com/cloudflare/cloudflare-typescript/issues/2514)) ([240e90c](https://github.com/cloudflare/cloudflare-typescript/commit/240e90c47cfd1cfd08e997d6e5677fc75da880f8))
* **api:** api update ([#2515](https://github.com/cloudflare/cloudflare-typescript/issues/2515)) ([9196753](https://github.com/cloudflare/cloudflare-typescript/commit/9196753afbf77d0ff954e5459a3a952171ce3e2b))
* **api:** api update ([#2521](https://github.com/cloudflare/cloudflare-typescript/issues/2521)) ([b8f3091](https://github.com/cloudflare/cloudflare-typescript/commit/b8f3091987476ac90d50e3929825df26b5ecceaa))
* **api:** api update ([#2522](https://github.com/cloudflare/cloudflare-typescript/issues/2522)) ([cb257d1](https://github.com/cloudflare/cloudflare-typescript/commit/cb257d16a0bfb59dff7d0f427cf116b2b9ad1b67))
* **api:** api update ([#2524](https://github.com/cloudflare/cloudflare-typescript/issues/2524)) ([50f80fb](https://github.com/cloudflare/cloudflare-typescript/commit/50f80fb51c708e54df2e87a8da09337925f56d75))
* **api:** cloudforce one port scan APIs ([#2464](https://github.com/cloudflare/cloudflare-typescript/issues/2464)) ([f346c6c](https://github.com/cloudflare/cloudflare-typescript/commit/f346c6c966b9f379e2b8db41c0da3ff45b393557))
* **api:** manual updates ([#2456](https://github.com/cloudflare/cloudflare-typescript/issues/2456)) ([b2d54a0](https://github.com/cloudflare/cloudflare-typescript/commit/b2d54a062e328113b0568b373da1f6fe54ffcb00))
* **api:** manual updates ([#2487](https://github.com/cloudflare/cloudflare-typescript/issues/2487)) ([e31950a](https://github.com/cloudflare/cloudflare-typescript/commit/e31950a672e7ffabdb41e33b4c760cc05a27252a))
* **api:** manual updates ([#2501](https://github.com/cloudflare/cloudflare-typescript/issues/2501)) ([e372a1d](https://github.com/cloudflare/cloudflare-typescript/commit/e372a1d0329661963ff69e595875c1a210c2649c))
* **api:** manual updates ([#2502](https://github.com/cloudflare/cloudflare-typescript/issues/2502)) ([ba01d4d](https://github.com/cloudflare/cloudflare-typescript/commit/ba01d4d3f59f2c710706129cd20d14ae4430a660))
* **api:** rename browsing_rendering to browser_rendering ([#2452](https://github.com/cloudflare/cloudflare-typescript/issues/2452)) ([3aca731](https://github.com/cloudflare/cloudflare-typescript/commit/3aca731fd0b13f7a0e32ba81be4dea85666b1039))
* **api:** Update scans and scan results routes ([#2512](https://github.com/cloudflare/cloudflare-typescript/issues/2512)) ([190dd24](https://github.com/cloudflare/cloudflare-typescript/commit/190dd24e45c6933f1d1b58fdbded044962b0f346))
* **browser_rendering:** move methods to top level ([#2455](https://github.com/cloudflare/cloudflare-typescript/issues/2455)) ([84c530e](https://github.com/cloudflare/cloudflare-typescript/commit/84c530e9b3fef1f99e907302995abd2ebc847961))
* **browsing_rendering:** add support for subresources ([#2448](https://github.com/cloudflare/cloudflare-typescript/issues/2448)) ([f2c0ffc](https://github.com/cloudflare/cloudflare-typescript/commit/f2c0ffcfc3b35b09cd135cfaa22625777bf40c19))
* **client:** accept RFC6838 JSON content types ([#2490](https://github.com/cloudflare/cloudflare-typescript/issues/2490)) ([7dd7294](https://github.com/cloudflare/cloudflare-typescript/commit/7dd7294987e3e968eecc711185363711f3ec9a84))
* **cloudforce_one:** add support for `config` and `scans` ([#2472](https://github.com/cloudflare/cloudflare-typescript/issues/2472)) ([0bb375e](https://github.com/cloudflare/cloudflare-typescript/commit/0bb375ea6746f8f0e64652d7d6f99019655f4214))
* **cloudforce_one:** fix scans model ([#2481](https://github.com/cloudflare/cloudflare-typescript/issues/2481)) ([34b088c](https://github.com/cloudflare/cloudflare-typescript/commit/34b088caeb1006bcde87aa795479a5331de15caa))
* **dns_settings:** fix hierarchy ([#2488](https://github.com/cloudflare/cloudflare-typescript/issues/2488)) ([e0a3e08](https://github.com/cloudflare/cloudflare-typescript/commit/e0a3e089df9f35beb8951fbed3d73ce491bb54f6))
* **dns:** split account and zone DNS settings ([#2483](https://github.com/cloudflare/cloudflare-typescript/issues/2483)) ([f28ac46](https://github.com/cloudflare/cloudflare-typescript/commit/f28ac463a899793cb9212e251cd54f86c9385863))
* **internal:** group browser rendering ([#2484](https://github.com/cloudflare/cloudflare-typescript/issues/2484)) ([7161eee](https://github.com/cloudflare/cloudflare-typescript/commit/7161eeeb72f5e911988c4cf44b46d1eec29df859))
* **internal:** support `documentation_url` and `source.pointer` in error responses ([#2466](https://github.com/cloudflare/cloudflare-typescript/issues/2466)) ([98646d8](https://github.com/cloudflare/cloudflare-typescript/commit/98646d85c114226076d286edec2e623d27c9b711))
* **magic_cloud_networking:** add endpoint mappings ([#2525](https://github.com/cloudflare/cloudflare-typescript/issues/2525)) ([1dc6add](https://github.com/cloudflare/cloudflare-typescript/commit/1dc6add4244c7913c8541a4c0df6f305a6990fae))
* **radar:** add compromised credential endpoints ([#2527](https://github.com/cloudflare/cloudflare-typescript/issues/2527)) ([231c959](https://github.com/cloudflare/cloudflare-typescript/commit/231c959a2720033d02f907eb619c473ed2bce3b6))
* **radar:** add DNS endpoint ([#2451](https://github.com/cloudflare/cloudflare-typescript/issues/2451)) ([e3be640](https://github.com/cloudflare/cloudflare-typescript/commit/e3be6407634d707f287ed50d0ec4d64690a15dff))
* **threat_events:** fix create endpoint ([#2506](https://github.com/cloudflare/cloudflare-typescript/issues/2506)) ([4ca4c2c](https://github.com/cloudflare/cloudflare-typescript/commit/4ca4c2c946f3aa40763a204d695e8b93678c0444))
* **threat_events:** shuffle endpoints from POST =&gt; PATCH ([#2500](https://github.com/cloudflare/cloudflare-typescript/issues/2500)) ([967ae2d](https://github.com/cloudflare/cloudflare-typescript/commit/967ae2dde0bb1429096bc54ec3e7858ecb557c04))
* **vpc_flows:** add token support ([#2449](https://github.com/cloudflare/cloudflare-typescript/issues/2449)) ([7b27715](https://github.com/cloudflare/cloudflare-typescript/commit/7b277153296df46a4eeaf351207464b6056b706a))
* **waiting_rooms:** add account level list API ([#2499](https://github.com/cloudflare/cloudflare-typescript/issues/2499)) ([efc07f1](https://github.com/cloudflare/cloudflare-typescript/commit/efc07f1db0b197021ace2aadd9ebf9be807dbedc))
* **workers:** add in secrets endpoints ([#2518](https://github.com/cloudflare/cloudflare-typescript/issues/2518)) ([467558f](https://github.com/cloudflare/cloudflare-typescript/commit/467558f733c8da99d74c025e0e8eca6018fddb3b))
* **workflows:** add `bulk` support ([#2526](https://github.com/cloudflare/cloudflare-typescript/issues/2526)) ([07e8813](https://github.com/cloudflare/cloudflare-typescript/commit/07e8813596908e63de8862a913ac8b955e6cd080))


### Bug Fixes

* **api:** missing union discriminator naming ([#2523](https://github.com/cloudflare/cloudflare-typescript/issues/2523)) ([74cb5e8](https://github.com/cloudflare/cloudflare-typescript/commit/74cb5e8a3cb96bc62bb47a28eeae37523aae2fa7))
* **exports:** ensure resource imports don't require /index ([#2508](https://github.com/cloudflare/cloudflare-typescript/issues/2508)) ([096c3c7](https://github.com/cloudflare/cloudflare-typescript/commit/096c3c765423241480b91df4d4b568bd283afc0b))
* **internal:** remove port scans pending path fixes ([#2467](https://github.com/cloudflare/cloudflare-typescript/issues/2467)) ([0567d83](https://github.com/cloudflare/cloudflare-typescript/commit/0567d83635e03cff24d6c1d73d50deec24140f92))
* **r2_custom_domain:** update path placeholders to de-duplicate internal values ([#2482](https://github.com/cloudflare/cloudflare-typescript/issues/2482)) ([18312d8](https://github.com/cloudflare/cloudflare-typescript/commit/18312d8168a3867f5b4438d7bfa6462d8ccb171f))
* **workers_for_platforms:** remove cyclic import due to model ([#2519](https://github.com/cloudflare/cloudflare-typescript/issues/2519)) ([9f79e97](https://github.com/cloudflare/cloudflare-typescript/commit/9f79e972bb6858ac87e0eadc246dc76e0ef9e61e))


### Chores

* **api:** deprecate resources ([#2462](https://github.com/cloudflare/cloudflare-typescript/issues/2462)) ([df6a965](https://github.com/cloudflare/cloudflare-typescript/commit/df6a965a4aece6cb792feef6a60572899482ba8a))
* **internal:** codegen related update ([#2440](https://github.com/cloudflare/cloudflare-typescript/issues/2440)) ([a76c8c2](https://github.com/cloudflare/cloudflare-typescript/commit/a76c8c29d7363fdd571389e4259dd6a38bf1c5f0))
* **internal:** codegen related update ([#2470](https://github.com/cloudflare/cloudflare-typescript/issues/2470)) ([b74f3d1](https://github.com/cloudflare/cloudflare-typescript/commit/b74f3d17fc0a75e7f310670e42543e61dc0dbbd7))
* **internal:** codegen related update ([#2477](https://github.com/cloudflare/cloudflare-typescript/issues/2477)) ([7c4cae5](https://github.com/cloudflare/cloudflare-typescript/commit/7c4cae5f7e0826e4ed214c72dead50f95799bc81))
* **internal:** codegen related update ([#2485](https://github.com/cloudflare/cloudflare-typescript/issues/2485)) ([267750e](https://github.com/cloudflare/cloudflare-typescript/commit/267750e280495428e92dc65023cc5ce985a8b3ca))
* **internal:** codegen related update ([#2486](https://github.com/cloudflare/cloudflare-typescript/issues/2486)) ([c398a7d](https://github.com/cloudflare/cloudflare-typescript/commit/c398a7d81f0310e8459efeb62e00fc425f718fb9))
* **internal:** mark VPC and PDF as initialisms ([#2450](https://github.com/cloudflare/cloudflare-typescript/issues/2450)) ([4ad8f8c](https://github.com/cloudflare/cloudflare-typescript/commit/4ad8f8c8bd07b4318c86ffe680b64ca5d58e21b0))


### Documentation

* update URLs from stainlessapi.com to stainless.com ([#2446](https://github.com/cloudflare/cloudflare-typescript/issues/2446)) ([fe99c42](https://github.com/cloudflare/cloudflare-typescript/commit/fe99c42e49264d5e1e1fdbdcc5004bae83ad23b7))

## 4.1.0 (2025-02-11)

Full Changelog: [v4.0.0...v4.1.0](https://github.com/cloudflare/cloudflare-typescript/compare/v4.0.0...v4.1.0)

### Features

* **access:** make `access_requests` singular for model ([#2395](https://github.com/cloudflare/cloudflare-typescript/issues/2395)) ([4ee3552](https://github.com/cloudflare/cloudflare-typescript/commit/4ee3552865ba340187e46965e48ae0347f1c1a20))
* **access:** move policy rules into policy namespace ([#2368](https://github.com/cloudflare/cloudflare-typescript/issues/2368)) ([f44409c](https://github.com/cloudflare/cloudflare-typescript/commit/f44409c3ecdc3395dba2ca5b48c7f87f01f1d895))
* **account_roles:** explicitly configure `page_pagination` for listing ([#2375](https://github.com/cloudflare/cloudflare-typescript/issues/2375)) ([599e114](https://github.com/cloudflare/cloudflare-typescript/commit/599e11475a712c2384c95f9ded3b77624604fcb7))
* **api_token_permission_groups:** define `get` operation for datasources  ([#2387](https://github.com/cloudflare/cloudflare-typescript/issues/2387)) ([b2fa16f](https://github.com/cloudflare/cloudflare-typescript/commit/b2fa16f2086b6fa830f7d677d55e498b57386277))
* **api:** add endpoint mappings ([#2367](https://github.com/cloudflare/cloudflare-typescript/issues/2367)) ([fb28a4a](https://github.com/cloudflare/cloudflare-typescript/commit/fb28a4a0b0228a50b5fd8419e90f7ac838c28b29))
* **api:** api update ([#2329](https://github.com/cloudflare/cloudflare-typescript/issues/2329)) ([ce888a3](https://github.com/cloudflare/cloudflare-typescript/commit/ce888a378d0e54c1c4d753e513001963d3f394db))
* **api:** api update ([#2333](https://github.com/cloudflare/cloudflare-typescript/issues/2333)) ([92f76f1](https://github.com/cloudflare/cloudflare-typescript/commit/92f76f11dd8a5668e0c69b42903d1c2e37693983))
* **api:** api update ([#2334](https://github.com/cloudflare/cloudflare-typescript/issues/2334)) ([2898f78](https://github.com/cloudflare/cloudflare-typescript/commit/2898f787f6cd2cba2b6cd656d6b2a34f7b13c981))
* **api:** api update ([#2335](https://github.com/cloudflare/cloudflare-typescript/issues/2335)) ([00393b8](https://github.com/cloudflare/cloudflare-typescript/commit/00393b819ae80c51056b7a8e90821f4b68e47b21))
* **api:** api update ([#2337](https://github.com/cloudflare/cloudflare-typescript/issues/2337)) ([4c68949](https://github.com/cloudflare/cloudflare-typescript/commit/4c689493550f9975d0f6dc2aaaa6651738e52979))
* **api:** api update ([#2346](https://github.com/cloudflare/cloudflare-typescript/issues/2346)) ([d0d1f43](https://github.com/cloudflare/cloudflare-typescript/commit/d0d1f4370ebe43f9e154b2c07579f9c447308110))
* **api:** api update ([#2348](https://github.com/cloudflare/cloudflare-typescript/issues/2348)) ([72d2e68](https://github.com/cloudflare/cloudflare-typescript/commit/72d2e6808635ace0972aea1100520ac888156c26))
* **api:** api update ([#2349](https://github.com/cloudflare/cloudflare-typescript/issues/2349)) ([d69623e](https://github.com/cloudflare/cloudflare-typescript/commit/d69623efd38dfaf3a4b4a5011124c80fdc148e27))
* **api:** api update ([#2352](https://github.com/cloudflare/cloudflare-typescript/issues/2352)) ([3f74352](https://github.com/cloudflare/cloudflare-typescript/commit/3f7435211ee24a0ce1d917805b655bf8dd893311))
* **api:** api update ([#2353](https://github.com/cloudflare/cloudflare-typescript/issues/2353)) ([1ea74eb](https://github.com/cloudflare/cloudflare-typescript/commit/1ea74ebaf1420b01d1087448b67c4558e843067d))
* **api:** api update ([#2354](https://github.com/cloudflare/cloudflare-typescript/issues/2354)) ([4ecac84](https://github.com/cloudflare/cloudflare-typescript/commit/4ecac8482d59b9a13cf66d52dedddb4613803ba9))
* **api:** api update ([#2355](https://github.com/cloudflare/cloudflare-typescript/issues/2355)) ([e3664cd](https://github.com/cloudflare/cloudflare-typescript/commit/e3664cd1ea19ce4192d2f1f3d464df22d7b782e2))
* **api:** api update ([#2356](https://github.com/cloudflare/cloudflare-typescript/issues/2356)) ([b339146](https://github.com/cloudflare/cloudflare-typescript/commit/b339146c483d6b7da0cbc0db2296ac5e7a8d1d1f))
* **api:** api update ([#2357](https://github.com/cloudflare/cloudflare-typescript/issues/2357)) ([bf1f8d6](https://github.com/cloudflare/cloudflare-typescript/commit/bf1f8d6bf2187fce2c801b0deef26530d21faf4e))
* **api:** api update ([#2358](https://github.com/cloudflare/cloudflare-typescript/issues/2358)) ([d1233a8](https://github.com/cloudflare/cloudflare-typescript/commit/d1233a8e17235ed570a1fd0123a97c98fc90675d))
* **api:** api update ([#2359](https://github.com/cloudflare/cloudflare-typescript/issues/2359)) ([2b2dea7](https://github.com/cloudflare/cloudflare-typescript/commit/2b2dea75b515c0047663c9a726caa300c09b660d))
* **api:** api update ([#2360](https://github.com/cloudflare/cloudflare-typescript/issues/2360)) ([96a121d](https://github.com/cloudflare/cloudflare-typescript/commit/96a121dad9ff3fb5bd36ec84edddf5b30b344a20))
* **api:** api update ([#2361](https://github.com/cloudflare/cloudflare-typescript/issues/2361)) ([c915617](https://github.com/cloudflare/cloudflare-typescript/commit/c915617edad6de8f4652dd8e02f4d343460724f3))
* **api:** api update ([#2365](https://github.com/cloudflare/cloudflare-typescript/issues/2365)) ([4875e6f](https://github.com/cloudflare/cloudflare-typescript/commit/4875e6f214b3990ec06383c0000e7d0caf8f7194))
* **api:** api update ([#2366](https://github.com/cloudflare/cloudflare-typescript/issues/2366)) ([478b5d7](https://github.com/cloudflare/cloudflare-typescript/commit/478b5d741f7ce3271f8e57114f082049897a4ade))
* **api:** api update ([#2371](https://github.com/cloudflare/cloudflare-typescript/issues/2371)) ([63216c7](https://github.com/cloudflare/cloudflare-typescript/commit/63216c7427db2474ad214159be84197312b3ba56))
* **api:** api update ([#2374](https://github.com/cloudflare/cloudflare-typescript/issues/2374)) ([f44f933](https://github.com/cloudflare/cloudflare-typescript/commit/f44f933af8270ed5262ff4428ec1985cf8b0acf5))
* **api:** api update ([#2378](https://github.com/cloudflare/cloudflare-typescript/issues/2378)) ([41666da](https://github.com/cloudflare/cloudflare-typescript/commit/41666da25377e600ac447343a8b3b6dfddd9cb5f))
* **api:** api update ([#2379](https://github.com/cloudflare/cloudflare-typescript/issues/2379)) ([91d9eb6](https://github.com/cloudflare/cloudflare-typescript/commit/91d9eb6768e72dc6aa3766e13a9b43a031d4bd0c))
* **api:** api update ([#2382](https://github.com/cloudflare/cloudflare-typescript/issues/2382)) ([3f5a8f8](https://github.com/cloudflare/cloudflare-typescript/commit/3f5a8f8c7035e8caf9ce6646989ef448f1fa0495))
* **api:** api update ([#2385](https://github.com/cloudflare/cloudflare-typescript/issues/2385)) ([a0c6283](https://github.com/cloudflare/cloudflare-typescript/commit/a0c628331559024db9491cced217673aebb2cf39))
* **api:** api update ([#2386](https://github.com/cloudflare/cloudflare-typescript/issues/2386)) ([3dddd9d](https://github.com/cloudflare/cloudflare-typescript/commit/3dddd9d9413a491fdb9f07577328a68766c42549))
* **api:** api update ([#2389](https://github.com/cloudflare/cloudflare-typescript/issues/2389)) ([cbbfd71](https://github.com/cloudflare/cloudflare-typescript/commit/cbbfd7132d6a29cdb5b470101778eedb9e56ff22))
* **api:** api update ([#2393](https://github.com/cloudflare/cloudflare-typescript/issues/2393)) ([e99b603](https://github.com/cloudflare/cloudflare-typescript/commit/e99b603a9e797bf9cdcd9ad3e6da9a046fdccb4a))
* **api:** api update ([#2397](https://github.com/cloudflare/cloudflare-typescript/issues/2397)) ([0acede3](https://github.com/cloudflare/cloudflare-typescript/commit/0acede3d40bb427d25bccbcf8b1df95e50b55d89))
* **api:** automatic updates ([#2388](https://github.com/cloudflare/cloudflare-typescript/issues/2388)) ([0e954e2](https://github.com/cloudflare/cloudflare-typescript/commit/0e954e21ae05d910e90849d098f1cdbabadb07a1))
* **api:** manual updates ([#2342](https://github.com/cloudflare/cloudflare-typescript/issues/2342)) ([2596a68](https://github.com/cloudflare/cloudflare-typescript/commit/2596a683e67eb95607fd2a0f519725185b692bd1))
* **api:** manual updates ([#2377](https://github.com/cloudflare/cloudflare-typescript/issues/2377)) ([98b7b1f](https://github.com/cloudflare/cloudflare-typescript/commit/98b7b1f413be13d939f69bdfb2878e2af542dac7))
* **api:** update internal path ([#2396](https://github.com/cloudflare/cloudflare-typescript/issues/2396)) ([6948a0b](https://github.com/cloudflare/cloudflare-typescript/commit/6948a0b25f647fbd1a8f42b9d382d8b64217cb86))
* **client:** send `X-Stainless-Timeout` header ([#2381](https://github.com/cloudflare/cloudflare-typescript/issues/2381)) ([d139336](https://github.com/cloudflare/cloudflare-typescript/commit/d1393367fe03ac37570768e8a52f01947a1e27e1))
* **custom_ns:** mark endpoints as deprecated ([#2343](https://github.com/cloudflare/cloudflare-typescript/issues/2343)) ([0990a01](https://github.com/cloudflare/cloudflare-typescript/commit/0990a01180fe4dd9df3277ac669cb95dadfe3749))
* **network_interconnects:** add support for endpoints ([#2351](https://github.com/cloudflare/cloudflare-typescript/issues/2351)) ([2603868](https://github.com/cloudflare/cloudflare-typescript/commit/2603868919b784b08de730123a8bc5af3988ccb1))
* **r2_bucket_event_notification:** add resource and flatten method hierarchy ([#2394](https://github.com/cloudflare/cloudflare-typescript/issues/2394)) ([506ee63](https://github.com/cloudflare/cloudflare-typescript/commit/506ee63491976482c6414607e6121db2865446e3))
* **roles:** enable correct pagination parameters ([#2398](https://github.com/cloudflare/cloudflare-typescript/issues/2398)) ([378b12f](https://github.com/cloudflare/cloudflare-typescript/commit/378b12ff0bd30afec453e943e2f9edd5a3c06375))
* **subscription:** apply enums for rate_plan.id ([#2376](https://github.com/cloudflare/cloudflare-typescript/issues/2376)) ([18fb3a6](https://github.com/cloudflare/cloudflare-typescript/commit/18fb3a61d092de8ed45c2018ee04d5b03b9fa929))
* **terraform:** add datasource for `zero_trust_tunnel_cloudflared_token` ([#2383](https://github.com/cloudflare/cloudflare-typescript/issues/2383)) ([610afdc](https://github.com/cloudflare/cloudflare-typescript/commit/610afdc2f86b05f6ac493c370b2a5576ede7b1be))


### Bug Fixes

* **client:** parameter vs object property mismatch ([#2345](https://github.com/cloudflare/cloudflare-typescript/issues/2345)) ([c13c123](https://github.com/cloudflare/cloudflare-typescript/commit/c13c123c9b8b84b54e746ea5a7e85691b73a2713))
* improve names for conflicting params ([#2380](https://github.com/cloudflare/cloudflare-typescript/issues/2380)) ([1c4d8bb](https://github.com/cloudflare/cloudflare-typescript/commit/1c4d8bb36793883b781065fe476c10e3d47ef14d))
* **internal:** add back custom header naming support ([#2390](https://github.com/cloudflare/cloudflare-typescript/issues/2390)) ([4d82c8a](https://github.com/cloudflare/cloudflare-typescript/commit/4d82c8aa33f216134f038bea82a003d1a2f793f9))
* reuse model in pagination items type ([#2344](https://github.com/cloudflare/cloudflare-typescript/issues/2344)) ([76a740d](https://github.com/cloudflare/cloudflare-typescript/commit/76a740d7340a2634ba2cd559aff078cb72ad204b))


### Chores

* **api:** remove empty policies.subresources ([#2331](https://github.com/cloudflare/cloudflare-typescript/issues/2331)) ([deef67c](https://github.com/cloudflare/cloudflare-typescript/commit/deef67c198da8cbd872c735b4b32c17358d7d215))
* fix references to nested types ([#2372](https://github.com/cloudflare/cloudflare-typescript/issues/2372)) ([a345772](https://github.com/cloudflare/cloudflare-typescript/commit/a34577232ea2937c22debb97b54631c24819c432))
* **internal:** add test ([#2341](https://github.com/cloudflare/cloudflare-typescript/issues/2341)) ([4b421bb](https://github.com/cloudflare/cloudflare-typescript/commit/4b421bb97b9eba9c6ed4ada5439b59798afc21a5))
* **internal:** codegen related update ([#2336](https://github.com/cloudflare/cloudflare-typescript/issues/2336)) ([7afa944](https://github.com/cloudflare/cloudflare-typescript/commit/7afa9442570249ed444d2fae296bdd0455a4c19d))
* **internal:** codegen related update ([#2339](https://github.com/cloudflare/cloudflare-typescript/issues/2339)) ([4c8e2d9](https://github.com/cloudflare/cloudflare-typescript/commit/4c8e2d962acc2d8ba208267a1313744fad6dfba2))
* **internal:** codegen related update ([#2340](https://github.com/cloudflare/cloudflare-typescript/issues/2340)) ([a938c36](https://github.com/cloudflare/cloudflare-typescript/commit/a938c36665596b296ae6e981e15f5bf62653ef07))
* **internal:** codegen related update ([#2350](https://github.com/cloudflare/cloudflare-typescript/issues/2350)) ([c19dab7](https://github.com/cloudflare/cloudflare-typescript/commit/c19dab703e1f203ee374192983152743a489d88b))
* **internal:** codegen related update ([#2362](https://github.com/cloudflare/cloudflare-typescript/issues/2362)) ([802735e](https://github.com/cloudflare/cloudflare-typescript/commit/802735ed17ea2c6cd24b0a6b99c4b4b8538b4a01))
* **internal:** codegen related update ([#2370](https://github.com/cloudflare/cloudflare-typescript/issues/2370)) ([1fceb23](https://github.com/cloudflare/cloudflare-typescript/commit/1fceb23952219f3395aea1dd637db5e9f8928a28))
* **internal:** codegen related update ([#2391](https://github.com/cloudflare/cloudflare-typescript/issues/2391)) ([ccdb629](https://github.com/cloudflare/cloudflare-typescript/commit/ccdb629da218d603ce12203bac47344c59d51783))
* minor change to tests ([#2392](https://github.com/cloudflare/cloudflare-typescript/issues/2392)) ([4983b00](https://github.com/cloudflare/cloudflare-typescript/commit/4983b00851001687221eede4eb86ed4f3497b0dd))
* trigger rebuild ([#2332](https://github.com/cloudflare/cloudflare-typescript/issues/2332)) ([da076d0](https://github.com/cloudflare/cloudflare-typescript/commit/da076d0270b1c6bcce5d2c548b32a152c053440d))


### Documentation

* update deprecation messages ([#2347](https://github.com/cloudflare/cloudflare-typescript/issues/2347)) ([59df151](https://github.com/cloudflare/cloudflare-typescript/commit/59df15189874a8910a001eef2323f6a543949671))

## 4.0.0 (2025-01-14)

Full Changelog: [v3.5.0...v4.0.0](https://github.com/cloudflare/cloudflare-typescript/compare/v3.5.0...v4.0.0)

### ⚠ BREAKING CHANGES

* **addressing:** reshuffle relationship in the namespace to align with the product ([#2290](https://github.com/cloudflare/cloudflare-typescript/issues/2290))
* **r2:** rename `cf-r2-jurisdiction` to more usable `jurisdiction` parameter ([#2279](https://github.com/cloudflare/cloudflare-typescript/issues/2279))
* **r2:** rename `cf-r2-jurisdiction` to more usable `jurisdiction` parameter ([#2278](https://github.com/cloudflare/cloudflare-typescript/issues/2278))
* **r2:** rename `cf-r2-jurisdiction` to more usable `jurisdiction` parameter ([#2277](https://github.com/cloudflare/cloudflare-typescript/issues/2277))
* **loa_documents:** move download subresource into parent as `get` ([#2274](https://github.com/cloudflare/cloudflare-typescript/issues/2274))
* **addressing:** move service bindings to dedicated namespace  ([#2273](https://github.com/cloudflare/cloudflare-typescript/issues/2273))
* **ai:** move to dedicated namespace ([#2241](https://github.com/cloudflare/cloudflare-typescript/issues/2241))
* **kv:** move analytics under existing namespace ([#2212](https://github.com/cloudflare/cloudflare-typescript/issues/2212))
* **zone_transfers:** move under DNS namespace ([#2208](https://github.com/cloudflare/cloudflare-typescript/issues/2208))
* **dnssec:** move under DNS namespace ([#2207](https://github.com/cloudflare/cloudflare-typescript/issues/2207))
* **url_scanner:** swap all methods to be v2 only ([#2206](https://github.com/cloudflare/cloudflare-typescript/issues/2206))
* **warp_connector:** move under zero trust namespace ([#2195](https://github.com/cloudflare/cloudflare-typescript/issues/2195))
* **calls:** split turn and sfu apps ([#2099](https://github.com/cloudflare/cloudflare-typescript/issues/2099))

### Features

* **addressing:** move service bindings to dedicated namespace  ([#2273](https://github.com/cloudflare/cloudflare-typescript/issues/2273)) ([66e2a04](https://github.com/cloudflare/cloudflare-typescript/commit/66e2a040bff49a0397715999b1b6f9260f1da582))
* **addressing:** reshuffle relationship in the namespace to align with the product ([#2290](https://github.com/cloudflare/cloudflare-typescript/issues/2290)) ([af68b5d](https://github.com/cloudflare/cloudflare-typescript/commit/af68b5d6c53c7505a70eaf09fef8fb5ef741b50f))
* **ai:** add support for search endpoints and finetunes ([#2275](https://github.com/cloudflare/cloudflare-typescript/issues/2275)) ([7cbefee](https://github.com/cloudflare/cloudflare-typescript/commit/7cbefee616dedd3e84f419a3fe6c6353e5a470c9))
* **ai:** move AI back to dedicated namespace ([#2246](https://github.com/cloudflare/cloudflare-typescript/issues/2246)) ([ef18a36](https://github.com/cloudflare/cloudflare-typescript/commit/ef18a366b445ee32e54c03be3587564632c10ac7))
* **ai:** move to dedicated namespace ([#2241](https://github.com/cloudflare/cloudflare-typescript/issues/2241)) ([0e5231b](https://github.com/cloudflare/cloudflare-typescript/commit/0e5231b6d1c4b80970f4fc6079f3351eea4e7c67))
* **api:** add more path mappings ([#2153](https://github.com/cloudflare/cloudflare-typescript/issues/2153)) ([f95f175](https://github.com/cloudflare/cloudflare-typescript/commit/f95f175ffcb2497b19a8492b19793eabba6a1c99))
* **api:** Add new Aegis zone setting ([#2287](https://github.com/cloudflare/cloudflare-typescript/issues/2287)) ([fc1c802](https://github.com/cloudflare/cloudflare-typescript/commit/fc1c802de1ec0a3ff7400165b87823b2e0ce25a2))
* **api:** Add PATCH zone hold update method ([#2240](https://github.com/cloudflare/cloudflare-typescript/issues/2240)) ([bf162ce](https://github.com/cloudflare/cloudflare-typescript/commit/bf162cec406c7d185f74af7d6ce8cface973180c))
* **api:** api shield operations updates; rename discovery resource ([#2263](https://github.com/cloudflare/cloudflare-typescript/issues/2263)) ([6053b14](https://github.com/cloudflare/cloudflare-typescript/commit/6053b148fb85adebc899b5ad5554df20d145f271))
* **api:** api update ([#2095](https://github.com/cloudflare/cloudflare-typescript/issues/2095)) ([8bc3925](https://github.com/cloudflare/cloudflare-typescript/commit/8bc392544ec12a3964aabb911291bf9bb0a5f33e))
* **api:** api update ([#2096](https://github.com/cloudflare/cloudflare-typescript/issues/2096)) ([2ad4904](https://github.com/cloudflare/cloudflare-typescript/commit/2ad49043944539bcb751db428795dc0e1e5c33ab))
* **api:** api update ([#2097](https://github.com/cloudflare/cloudflare-typescript/issues/2097)) ([7b27dc1](https://github.com/cloudflare/cloudflare-typescript/commit/7b27dc1a2928cf011b699156087f6104a89de20e))
* **api:** api update ([#2098](https://github.com/cloudflare/cloudflare-typescript/issues/2098)) ([6c37a3e](https://github.com/cloudflare/cloudflare-typescript/commit/6c37a3e9b1f171a3fbad896235f5a2811923c72a))
* **api:** api update ([#2102](https://github.com/cloudflare/cloudflare-typescript/issues/2102)) ([0317db2](https://github.com/cloudflare/cloudflare-typescript/commit/0317db201085ceee4e68f17b3551cd3a86367b25))
* **api:** api update ([#2103](https://github.com/cloudflare/cloudflare-typescript/issues/2103)) ([a76563d](https://github.com/cloudflare/cloudflare-typescript/commit/a76563de2ae6f91306fae6e5fe22ae92c31c47ad))
* **api:** api update ([#2104](https://github.com/cloudflare/cloudflare-typescript/issues/2104)) ([93ce20e](https://github.com/cloudflare/cloudflare-typescript/commit/93ce20e267c372ee3fd769abd892065015e21044))
* **api:** api update ([#2105](https://github.com/cloudflare/cloudflare-typescript/issues/2105)) ([ad74309](https://github.com/cloudflare/cloudflare-typescript/commit/ad7430908b4bb1d61d28abeef8fdbe5b7988f523))
* **api:** api update ([#2106](https://github.com/cloudflare/cloudflare-typescript/issues/2106)) ([2330530](https://github.com/cloudflare/cloudflare-typescript/commit/2330530af838d1e1a501676c937f78faf6265061))
* **api:** api update ([#2108](https://github.com/cloudflare/cloudflare-typescript/issues/2108)) ([5bef56e](https://github.com/cloudflare/cloudflare-typescript/commit/5bef56e6c6d3d7c017f4c60092316446f755b478))
* **api:** api update ([#2109](https://github.com/cloudflare/cloudflare-typescript/issues/2109)) ([04903fe](https://github.com/cloudflare/cloudflare-typescript/commit/04903fe5bc76122f3e0651c15759df9a65581f79))
* **api:** api update ([#2111](https://github.com/cloudflare/cloudflare-typescript/issues/2111)) ([ead76b8](https://github.com/cloudflare/cloudflare-typescript/commit/ead76b842b4023a21dbae99182a581cd45063a73))
* **api:** api update ([#2112](https://github.com/cloudflare/cloudflare-typescript/issues/2112)) ([67cd748](https://github.com/cloudflare/cloudflare-typescript/commit/67cd7482e7bb4af84417c6d619a444da434056b5))
* **api:** api update ([#2113](https://github.com/cloudflare/cloudflare-typescript/issues/2113)) ([b1749ec](https://github.com/cloudflare/cloudflare-typescript/commit/b1749ec548855fa6714756b244062b45a0755c60))
* **api:** api update ([#2114](https://github.com/cloudflare/cloudflare-typescript/issues/2114)) ([1fe3d47](https://github.com/cloudflare/cloudflare-typescript/commit/1fe3d47a07d878fc75805b6f99454303c0f38163))
* **api:** api update ([#2115](https://github.com/cloudflare/cloudflare-typescript/issues/2115)) ([a0555ed](https://github.com/cloudflare/cloudflare-typescript/commit/a0555edfa67022c8a3e45d6003c2b4495cbc7dad))
* **api:** api update ([#2119](https://github.com/cloudflare/cloudflare-typescript/issues/2119)) ([a31ec78](https://github.com/cloudflare/cloudflare-typescript/commit/a31ec788e5a2f2b253204b10da3789310dbec0eb))
* **api:** api update ([#2120](https://github.com/cloudflare/cloudflare-typescript/issues/2120)) ([55849b2](https://github.com/cloudflare/cloudflare-typescript/commit/55849b2667173ad22825cba28fa9bb3f74a261d0))
* **api:** api update ([#2121](https://github.com/cloudflare/cloudflare-typescript/issues/2121)) ([c34e30a](https://github.com/cloudflare/cloudflare-typescript/commit/c34e30a31c4414ae5bfb9e9eee49b4326f439477))
* **api:** api update ([#2123](https://github.com/cloudflare/cloudflare-typescript/issues/2123)) ([9911931](https://github.com/cloudflare/cloudflare-typescript/commit/9911931cf80c8a5c75ff84f83c12188e7f41e70d))
* **api:** api update ([#2124](https://github.com/cloudflare/cloudflare-typescript/issues/2124)) ([025572d](https://github.com/cloudflare/cloudflare-typescript/commit/025572dae0a7206b2032c01f9bcd259d925ad961))
* **api:** api update ([#2125](https://github.com/cloudflare/cloudflare-typescript/issues/2125)) ([b126dd9](https://github.com/cloudflare/cloudflare-typescript/commit/b126dd9c3cdbbe94066f7591370aefa3b2d67e44))
* **api:** api update ([#2126](https://github.com/cloudflare/cloudflare-typescript/issues/2126)) ([93b93d8](https://github.com/cloudflare/cloudflare-typescript/commit/93b93d87d5a11301a9ce16a06cded6b6c42d0d80))
* **api:** api update ([#2127](https://github.com/cloudflare/cloudflare-typescript/issues/2127)) ([c5ec717](https://github.com/cloudflare/cloudflare-typescript/commit/c5ec71794dcd90fb56470e355da2f7b20ab252cd))
* **api:** api update ([#2128](https://github.com/cloudflare/cloudflare-typescript/issues/2128)) ([62b07b5](https://github.com/cloudflare/cloudflare-typescript/commit/62b07b5289c1a9d14174297435c6fcb1c8a375c7))
* **api:** api update ([#2129](https://github.com/cloudflare/cloudflare-typescript/issues/2129)) ([7f1d762](https://github.com/cloudflare/cloudflare-typescript/commit/7f1d76242102bdceb4e3f7036d9b9439a79a27ee))
* **api:** api update ([#2137](https://github.com/cloudflare/cloudflare-typescript/issues/2137)) ([a24a64d](https://github.com/cloudflare/cloudflare-typescript/commit/a24a64d25ec71027b6534d50d64ec611b7212f30))
* **api:** api update ([#2138](https://github.com/cloudflare/cloudflare-typescript/issues/2138)) ([caa573c](https://github.com/cloudflare/cloudflare-typescript/commit/caa573cd76416f43307ab0755badc0bac1f00344))
* **api:** api update ([#2139](https://github.com/cloudflare/cloudflare-typescript/issues/2139)) ([07e6bab](https://github.com/cloudflare/cloudflare-typescript/commit/07e6bab18d2df7de22ca8f3de79ef28c56e9b91b))
* **api:** api update ([#2140](https://github.com/cloudflare/cloudflare-typescript/issues/2140)) ([1db4f06](https://github.com/cloudflare/cloudflare-typescript/commit/1db4f06d6ad838b8a915293c97f3a24971dc1c32))
* **api:** api update ([#2141](https://github.com/cloudflare/cloudflare-typescript/issues/2141)) ([1ecdef9](https://github.com/cloudflare/cloudflare-typescript/commit/1ecdef9eda66fa5070513a8e30442879752b94fc))
* **api:** api update ([#2144](https://github.com/cloudflare/cloudflare-typescript/issues/2144)) ([a7d7b34](https://github.com/cloudflare/cloudflare-typescript/commit/a7d7b343874d9e3f7c122c2866a746f5fc1baee7))
* **api:** api update ([#2145](https://github.com/cloudflare/cloudflare-typescript/issues/2145)) ([d1f8295](https://github.com/cloudflare/cloudflare-typescript/commit/d1f8295950ff5ba92e54d727d3cc5f691f0ebec0))
* **api:** api update ([#2146](https://github.com/cloudflare/cloudflare-typescript/issues/2146)) ([d5ed817](https://github.com/cloudflare/cloudflare-typescript/commit/d5ed817382a6cc0a6378af3c96fdac3deefc0df1))
* **api:** api update ([#2147](https://github.com/cloudflare/cloudflare-typescript/issues/2147)) ([f100cae](https://github.com/cloudflare/cloudflare-typescript/commit/f100cae808c594f9b8d8dcf7b519bbed7c346d64))
* **api:** api update ([#2148](https://github.com/cloudflare/cloudflare-typescript/issues/2148)) ([9fe68a6](https://github.com/cloudflare/cloudflare-typescript/commit/9fe68a6d9052a5813bc4a7691d41d7bf4a4dddc3))
* **api:** api update ([#2149](https://github.com/cloudflare/cloudflare-typescript/issues/2149)) ([5e25c9c](https://github.com/cloudflare/cloudflare-typescript/commit/5e25c9c0287d54c3e10cbd5c5b2390bf59adfced))
* **api:** api update ([#2150](https://github.com/cloudflare/cloudflare-typescript/issues/2150)) ([21e5e4e](https://github.com/cloudflare/cloudflare-typescript/commit/21e5e4e67390ac197d707d9a3efa1d4598babf10))
* **api:** api update ([#2151](https://github.com/cloudflare/cloudflare-typescript/issues/2151)) ([9d4ff30](https://github.com/cloudflare/cloudflare-typescript/commit/9d4ff30b0e92a80e81a6b6c6fa84a6567614878b))
* **api:** api update ([#2152](https://github.com/cloudflare/cloudflare-typescript/issues/2152)) ([0075dd0](https://github.com/cloudflare/cloudflare-typescript/commit/0075dd01853dcc8bc278de4057ba3ffdd2d4d5f5))
* **api:** api update ([#2157](https://github.com/cloudflare/cloudflare-typescript/issues/2157)) ([3489fce](https://github.com/cloudflare/cloudflare-typescript/commit/3489fce6c48a09a711bc08b3312d6aaa2a422c68))
* **api:** api update ([#2158](https://github.com/cloudflare/cloudflare-typescript/issues/2158)) ([47c824c](https://github.com/cloudflare/cloudflare-typescript/commit/47c824cc196036b5c63e0bf4baef2b4076c7714e))
* **api:** api update ([#2160](https://github.com/cloudflare/cloudflare-typescript/issues/2160)) ([1eff626](https://github.com/cloudflare/cloudflare-typescript/commit/1eff626c981e9a70ebeb94590bb8033ec1dbc566))
* **api:** api update ([#2163](https://github.com/cloudflare/cloudflare-typescript/issues/2163)) ([bae2265](https://github.com/cloudflare/cloudflare-typescript/commit/bae226583ac0dce0422e6d1484b1080b646c3032))
* **api:** api update ([#2179](https://github.com/cloudflare/cloudflare-typescript/issues/2179)) ([964ff22](https://github.com/cloudflare/cloudflare-typescript/commit/964ff223fd10fe6ea8c2be608de997bb27a7e903))
* **api:** api update ([#2180](https://github.com/cloudflare/cloudflare-typescript/issues/2180)) ([6c95adf](https://github.com/cloudflare/cloudflare-typescript/commit/6c95adfbbc2ad0d3563294bebb5fa43816e71c49))
* **api:** api update ([#2181](https://github.com/cloudflare/cloudflare-typescript/issues/2181)) ([56305fb](https://github.com/cloudflare/cloudflare-typescript/commit/56305fb2175d8bc4cf7c6304cf73acd1a26f57c3))
* **api:** api update ([#2182](https://github.com/cloudflare/cloudflare-typescript/issues/2182)) ([15378ee](https://github.com/cloudflare/cloudflare-typescript/commit/15378ee10b70ad01db5e38dd420a6cde3febda04))
* **api:** api update ([#2183](https://github.com/cloudflare/cloudflare-typescript/issues/2183)) ([0e498f7](https://github.com/cloudflare/cloudflare-typescript/commit/0e498f7163d4869553e4450e06a2de3896ed5abf))
* **api:** api update ([#2184](https://github.com/cloudflare/cloudflare-typescript/issues/2184)) ([d01a09e](https://github.com/cloudflare/cloudflare-typescript/commit/d01a09e71a91df3ea12a27ce78ca7da266b2990c))
* **api:** api update ([#2185](https://github.com/cloudflare/cloudflare-typescript/issues/2185)) ([5c1b4a0](https://github.com/cloudflare/cloudflare-typescript/commit/5c1b4a0b3e476620aa24d09a1bc5ce2732014554))
* **api:** api update ([#2187](https://github.com/cloudflare/cloudflare-typescript/issues/2187)) ([3bbb4be](https://github.com/cloudflare/cloudflare-typescript/commit/3bbb4bebdd8e7ceae9f7cc785de442e4c7556328))
* **api:** api update ([#2188](https://github.com/cloudflare/cloudflare-typescript/issues/2188)) ([ce27401](https://github.com/cloudflare/cloudflare-typescript/commit/ce27401acf3ade16bf02582c5cb289e06606b838))
* **api:** api update ([#2191](https://github.com/cloudflare/cloudflare-typescript/issues/2191)) ([7530379](https://github.com/cloudflare/cloudflare-typescript/commit/7530379d6e97dc309971ac859e129b1867b61922))
* **api:** api update ([#2192](https://github.com/cloudflare/cloudflare-typescript/issues/2192)) ([92cf869](https://github.com/cloudflare/cloudflare-typescript/commit/92cf869b2df4cd13a86db7a471b9760352053839))
* **api:** api update ([#2193](https://github.com/cloudflare/cloudflare-typescript/issues/2193)) ([c5e0d4d](https://github.com/cloudflare/cloudflare-typescript/commit/c5e0d4d1b62e53dc3ab07c979a7bd70968a2e34d))
* **api:** api update ([#2194](https://github.com/cloudflare/cloudflare-typescript/issues/2194)) ([84d580a](https://github.com/cloudflare/cloudflare-typescript/commit/84d580ae686bf18f30691462452831f042557d74))
* **api:** api update ([#2197](https://github.com/cloudflare/cloudflare-typescript/issues/2197)) ([139259d](https://github.com/cloudflare/cloudflare-typescript/commit/139259d0a16fe4a2220b0729b2e21d409b47bbd3))
* **api:** api update ([#2198](https://github.com/cloudflare/cloudflare-typescript/issues/2198)) ([8c26eb4](https://github.com/cloudflare/cloudflare-typescript/commit/8c26eb46e73c0cc2d8e5961883a4e426ac1df78b))
* **api:** api update ([#2203](https://github.com/cloudflare/cloudflare-typescript/issues/2203)) ([03b1587](https://github.com/cloudflare/cloudflare-typescript/commit/03b158733008ae76996b55e99f7f2ab8bf410e56))
* **api:** api update ([#2210](https://github.com/cloudflare/cloudflare-typescript/issues/2210)) ([cb517eb](https://github.com/cloudflare/cloudflare-typescript/commit/cb517eb320764fa65f71abe38c4d3fb045bf9cad))
* **api:** api update ([#2211](https://github.com/cloudflare/cloudflare-typescript/issues/2211)) ([0e7c5d2](https://github.com/cloudflare/cloudflare-typescript/commit/0e7c5d2c4f18179ce18b9ef73e98ac36d173ab71))
* **api:** api update ([#2214](https://github.com/cloudflare/cloudflare-typescript/issues/2214)) ([6cd6861](https://github.com/cloudflare/cloudflare-typescript/commit/6cd6861c8313bfd9d9ce8a54b8255c3f08ad414a))
* **api:** api update ([#2215](https://github.com/cloudflare/cloudflare-typescript/issues/2215)) ([e5b8bff](https://github.com/cloudflare/cloudflare-typescript/commit/e5b8bffcc4a641555ba2731aeb6be43caca0f22e))
* **api:** api update ([#2216](https://github.com/cloudflare/cloudflare-typescript/issues/2216)) ([72247d2](https://github.com/cloudflare/cloudflare-typescript/commit/72247d2032c9213ae1baa4df0c2d51c45a40d4d1))
* **api:** api update ([#2217](https://github.com/cloudflare/cloudflare-typescript/issues/2217)) ([d0a4299](https://github.com/cloudflare/cloudflare-typescript/commit/d0a4299ff2576c993804224aa2db982fc71f24ae))
* **api:** api update ([#2219](https://github.com/cloudflare/cloudflare-typescript/issues/2219)) ([c75fe51](https://github.com/cloudflare/cloudflare-typescript/commit/c75fe5193072817c1b992ffff846999042ef28d9))
* **api:** api update ([#2238](https://github.com/cloudflare/cloudflare-typescript/issues/2238)) ([a12b08c](https://github.com/cloudflare/cloudflare-typescript/commit/a12b08c44e7316bb9f424d5736979b571788662b))
* **api:** api update ([#2243](https://github.com/cloudflare/cloudflare-typescript/issues/2243)) ([1ec784d](https://github.com/cloudflare/cloudflare-typescript/commit/1ec784d0293eca30081031dc1008f170d56b8b5a))
* **api:** api update ([#2245](https://github.com/cloudflare/cloudflare-typescript/issues/2245)) ([ff355fa](https://github.com/cloudflare/cloudflare-typescript/commit/ff355fac8924e3927f3632516441c9cda1e544f8))
* **api:** api update ([#2252](https://github.com/cloudflare/cloudflare-typescript/issues/2252)) ([2305a6e](https://github.com/cloudflare/cloudflare-typescript/commit/2305a6e24ccca1650ca7433c2642527c9a2f54a0))
* **api:** api update ([#2253](https://github.com/cloudflare/cloudflare-typescript/issues/2253)) ([b470fa2](https://github.com/cloudflare/cloudflare-typescript/commit/b470fa29e4e102d6e57028171ca6b707d846922e))
* **api:** api update ([#2254](https://github.com/cloudflare/cloudflare-typescript/issues/2254)) ([3048fd7](https://github.com/cloudflare/cloudflare-typescript/commit/3048fd7ac1a9219e5b62862ea4b36f0558af06d9))
* **api:** api update ([#2255](https://github.com/cloudflare/cloudflare-typescript/issues/2255)) ([4813cce](https://github.com/cloudflare/cloudflare-typescript/commit/4813cce96c07068691badb5d2a5f15a8cf651332))
* **api:** api update ([#2257](https://github.com/cloudflare/cloudflare-typescript/issues/2257)) ([90aa09d](https://github.com/cloudflare/cloudflare-typescript/commit/90aa09d8703eebb78f2eb65d9304d4dd177d335e))
* **api:** api update ([#2258](https://github.com/cloudflare/cloudflare-typescript/issues/2258)) ([e7769f2](https://github.com/cloudflare/cloudflare-typescript/commit/e7769f2781c43005295a6293145e93bd4ef5cac2))
* **api:** api update ([#2259](https://github.com/cloudflare/cloudflare-typescript/issues/2259)) ([bfbfdcf](https://github.com/cloudflare/cloudflare-typescript/commit/bfbfdcf70374fe0a233374b4b29ce58daf5b14e3))
* **api:** api update ([#2260](https://github.com/cloudflare/cloudflare-typescript/issues/2260)) ([c0259cd](https://github.com/cloudflare/cloudflare-typescript/commit/c0259cd2854820058c9d202a90aa08cc763e9a48))
* **api:** api update ([#2261](https://github.com/cloudflare/cloudflare-typescript/issues/2261)) ([d7bf349](https://github.com/cloudflare/cloudflare-typescript/commit/d7bf3490e1180ea242cb36899fdee19192de6e39))
* **api:** api update ([#2264](https://github.com/cloudflare/cloudflare-typescript/issues/2264)) ([c30593b](https://github.com/cloudflare/cloudflare-typescript/commit/c30593b469751e4d7cf27c019ee1ebeedbac7059))
* **api:** api update ([#2266](https://github.com/cloudflare/cloudflare-typescript/issues/2266)) ([1ca4274](https://github.com/cloudflare/cloudflare-typescript/commit/1ca42744548d6ce861f66152b06178ba2cbfc3f3))
* **api:** api update ([#2269](https://github.com/cloudflare/cloudflare-typescript/issues/2269)) ([332891a](https://github.com/cloudflare/cloudflare-typescript/commit/332891a45ebc62091984ab4cd2c79ded6b27e85a))
* **api:** api update ([#2282](https://github.com/cloudflare/cloudflare-typescript/issues/2282)) ([6c77547](https://github.com/cloudflare/cloudflare-typescript/commit/6c77547806cefd6469b59c5149ddbb810ffd3aed))
* **api:** api update ([#2284](https://github.com/cloudflare/cloudflare-typescript/issues/2284)) ([f0140e7](https://github.com/cloudflare/cloudflare-typescript/commit/f0140e736ceb0c63fe5ff2c37d34138f87666891))
* **api:** api update ([#2285](https://github.com/cloudflare/cloudflare-typescript/issues/2285)) ([2b0e272](https://github.com/cloudflare/cloudflare-typescript/commit/2b0e272686388172733ff21c88aabed55a72d731))
* **api:** api update ([#2286](https://github.com/cloudflare/cloudflare-typescript/issues/2286)) ([a7c30c4](https://github.com/cloudflare/cloudflare-typescript/commit/a7c30c478eeb8d26242fe930c47f1c6e95da72a1))
* **api:** api update ([#2288](https://github.com/cloudflare/cloudflare-typescript/issues/2288)) ([cc2ec85](https://github.com/cloudflare/cloudflare-typescript/commit/cc2ec8535ead18c8c3204aa8bcbdfafa21ad0c06))
* **api:** api update ([#2305](https://github.com/cloudflare/cloudflare-typescript/issues/2305)) ([b3cf0be](https://github.com/cloudflare/cloudflare-typescript/commit/b3cf0be70d65dca419c7eac91cb21b610833b3a1))
* **api:** api update ([#2306](https://github.com/cloudflare/cloudflare-typescript/issues/2306)) ([5d3f037](https://github.com/cloudflare/cloudflare-typescript/commit/5d3f0374ca025eb4a11f97402651e446473d3bca))
* **api:** api update ([#2308](https://github.com/cloudflare/cloudflare-typescript/issues/2308)) ([a796481](https://github.com/cloudflare/cloudflare-typescript/commit/a79648149403d0b4f3527cc2e2b58f3873de49ae))
* **api:** api update ([#2309](https://github.com/cloudflare/cloudflare-typescript/issues/2309)) ([87ce3eb](https://github.com/cloudflare/cloudflare-typescript/commit/87ce3eb166f902ae2b32663394c4bef0ffe9f0a5))
* **api:** api update ([#2311](https://github.com/cloudflare/cloudflare-typescript/issues/2311)) ([3e6e73e](https://github.com/cloudflare/cloudflare-typescript/commit/3e6e73e4dbc9181153bb3acaea713fa5d39d6c5e))
* **api:** api update ([#2320](https://github.com/cloudflare/cloudflare-typescript/issues/2320)) ([d23ab1a](https://github.com/cloudflare/cloudflare-typescript/commit/d23ab1a63d4010fb68f332206e5a368daf576026))
* **api:** api update ([#2321](https://github.com/cloudflare/cloudflare-typescript/issues/2321)) ([59ce70c](https://github.com/cloudflare/cloudflare-typescript/commit/59ce70c8decd17a0cca5a0d6081a87249fd03e59))
* **api:** api update ([#2322](https://github.com/cloudflare/cloudflare-typescript/issues/2322)) ([a77ee98](https://github.com/cloudflare/cloudflare-typescript/commit/a77ee98ddff97de44cfc703737b01c286d634461))
* **api:** api update ([#2323](https://github.com/cloudflare/cloudflare-typescript/issues/2323)) ([a783c38](https://github.com/cloudflare/cloudflare-typescript/commit/a783c3828b925e070882690dcaf4673b3eaf359c))
* **api:** api update ([#2324](https://github.com/cloudflare/cloudflare-typescript/issues/2324)) ([8857c9f](https://github.com/cloudflare/cloudflare-typescript/commit/8857c9fd12feca3607dc3960245103a63ae6640f))
* **api:** api update ([#2326](https://github.com/cloudflare/cloudflare-typescript/issues/2326)) ([a5bb664](https://github.com/cloudflare/cloudflare-typescript/commit/a5bb6643cc2b382d7b175478517b6337f0cb1b48))
* **api:** clean up indirect models ([#2134](https://github.com/cloudflare/cloudflare-typescript/issues/2134)) ([8ddd7ce](https://github.com/cloudflare/cloudflare-typescript/commit/8ddd7ce75e5d6252fda2e2c86b0614927d706fb8))
* **api:** clean up missing model references ([#2117](https://github.com/cloudflare/cloudflare-typescript/issues/2117)) ([4db7324](https://github.com/cloudflare/cloudflare-typescript/commit/4db73243e1f783b4abc54a103e916de8d9a7b390))
* **api:** clean up missing models ([#2155](https://github.com/cloudflare/cloudflare-typescript/issues/2155)) ([0cc346f](https://github.com/cloudflare/cloudflare-typescript/commit/0cc346f90903b1613fa09a586e4c7125105cf841))
* **api:** fix internal URL mappings ([#2239](https://github.com/cloudflare/cloudflare-typescript/issues/2239)) ([35935d1](https://github.com/cloudflare/cloudflare-typescript/commit/35935d11e59f9c9b83e99d2af976c19ac7f1ee83))
* **api:** initialism for SFU ([#2100](https://github.com/cloudflare/cloudflare-typescript/issues/2100)) ([7546361](https://github.com/cloudflare/cloudflare-typescript/commit/7546361a1c119f18045bf9e93fa660e7f04b0047))
* **api:** introduce bulk operation methods ([#2154](https://github.com/cloudflare/cloudflare-typescript/issues/2154)) ([880277c](https://github.com/cloudflare/cloudflare-typescript/commit/880277cd4920ea3fa186878cb81ae3ca4861f6d7))
* **api:** manual updates ([#2130](https://github.com/cloudflare/cloudflare-typescript/issues/2130)) ([b868967](https://github.com/cloudflare/cloudflare-typescript/commit/b868967f3304ce1bf23dcae9cbde4b916de005a0))
* **api:** manual updates ([#2142](https://github.com/cloudflare/cloudflare-typescript/issues/2142)) ([04083fd](https://github.com/cloudflare/cloudflare-typescript/commit/04083fd5fc56a899f048f15ba53fc21980d1e648))
* **api:** manual updates ([#2177](https://github.com/cloudflare/cloudflare-typescript/issues/2177)) ([cddc5fd](https://github.com/cloudflare/cloudflare-typescript/commit/cddc5fd8e12a7ead25665f415d3e250bf2ea36f9))
* **api:** manual updates ([#2190](https://github.com/cloudflare/cloudflare-typescript/issues/2190)) ([491ae64](https://github.com/cloudflare/cloudflare-typescript/commit/491ae64bd5a67301926605b8383f7f19607c765a))
* **api:** manual updates ([#2202](https://github.com/cloudflare/cloudflare-typescript/issues/2202)) ([07c7c62](https://github.com/cloudflare/cloudflare-typescript/commit/07c7c62d576cb592fb4d5a072310642c03feb31d))
* **api:** manual updates ([#2226](https://github.com/cloudflare/cloudflare-typescript/issues/2226)) ([2fed205](https://github.com/cloudflare/cloudflare-typescript/commit/2fed205d3ddd5392195bc7d9030af58d55d58abf))
* **api:** manual updates ([#2262](https://github.com/cloudflare/cloudflare-typescript/issues/2262)) ([3718325](https://github.com/cloudflare/cloudflare-typescript/commit/3718325dc6926a3944fa5644c005b850f49848db))
* **api:** manual updates ([#2271](https://github.com/cloudflare/cloudflare-typescript/issues/2271)) ([072f2da](https://github.com/cloudflare/cloudflare-typescript/commit/072f2da9c91a51658253f71f1ad87a8b1f3d23f8))
* **api:** manual updates ([#2272](https://github.com/cloudflare/cloudflare-typescript/issues/2272)) ([a984ead](https://github.com/cloudflare/cloudflare-typescript/commit/a984eada87599d74766c8830dd3b085e5923a017))
* **api:** manual updates ([#2281](https://github.com/cloudflare/cloudflare-typescript/issues/2281)) ([05e1ed4](https://github.com/cloudflare/cloudflare-typescript/commit/05e1ed470ecab9a2c169c47b7a926a8ab34e0d87))
* **api:** manual updates ([#2293](https://github.com/cloudflare/cloudflare-typescript/issues/2293)) ([d44d2bc](https://github.com/cloudflare/cloudflare-typescript/commit/d44d2bc59f9ad952c687cc150dbe7379df99f3d3))
* **api:** manual updates ([#2294](https://github.com/cloudflare/cloudflare-typescript/issues/2294)) ([3768767](https://github.com/cloudflare/cloudflare-typescript/commit/3768767bd0fb6273893ef1252ee3bb384accabe2))
* **api:** manual updates ([#2295](https://github.com/cloudflare/cloudflare-typescript/issues/2295)) ([5517452](https://github.com/cloudflare/cloudflare-typescript/commit/55174522e643415b8fe9ed0a2ce6bacf1579ce3f))
* **api:** manual updates ([#2313](https://github.com/cloudflare/cloudflare-typescript/issues/2313)) ([ac6814a](https://github.com/cloudflare/cloudflare-typescript/commit/ac6814a8a50960857bad491c423497fe432eaa61))
* **api:** manual updates ([#2316](https://github.com/cloudflare/cloudflare-typescript/issues/2316)) ([5e653ff](https://github.com/cloudflare/cloudflare-typescript/commit/5e653ffe3c311c3e9a417f4f1f20f619bb422a9e))
* **api:** map in new endpoints for account owned tokens, dns setting views and worker assets ([#2122](https://github.com/cloudflare/cloudflare-typescript/issues/2122)) ([601da6b](https://github.com/cloudflare/cloudflare-typescript/commit/601da6bbc9a16bccab441cdf5bf21460bbb26725))
* **api:** map more endpoints ([#2256](https://github.com/cloudflare/cloudflare-typescript/issues/2256)) ([fde51c5](https://github.com/cloudflare/cloudflare-typescript/commit/fde51c5dab6563eeaf5bb2f988310c7ea2e5856e))
* **api:** mark JSON as initialism ([#2292](https://github.com/cloudflare/cloudflare-typescript/issues/2292)) ([047e98f](https://github.com/cloudflare/cloudflare-typescript/commit/047e98f294f852d3d7a8e2133933b781c4e8633f))
* **api:** remap models for magic visibility ([#2107](https://github.com/cloudflare/cloudflare-typescript/issues/2107)) ([7bf017e](https://github.com/cloudflare/cloudflare-typescript/commit/7bf017eeff6651c6be0445e42dfdd2c9a6cf7cd8))
* **api:** remove unneeded DNS transforms ([#2304](https://github.com/cloudflare/cloudflare-typescript/issues/2304)) ([63a6fc3](https://github.com/cloudflare/cloudflare-typescript/commit/63a6fc38de3cde0dbd0aaea255b0e1f972aed1aa))
* **api:** skip authorization failures in prism ([#2291](https://github.com/cloudflare/cloudflare-typescript/issues/2291)) ([0ba9745](https://github.com/cloudflare/cloudflare-typescript/commit/0ba97458dfe3b25b34627cab3f3f7aa3cde9fedd))
* **api:** update api shield operation endpoint ([#2312](https://github.com/cloudflare/cloudflare-typescript/issues/2312)) ([f0c04b8](https://github.com/cloudflare/cloudflare-typescript/commit/f0c04b8c57c875a7a900bf2d5737c0f71b2e7bc6))
* **api:** Update verb on PATCH zone hold method ([#2244](https://github.com/cloudflare/cloudflare-typescript/issues/2244)) ([11b2590](https://github.com/cloudflare/cloudflare-typescript/commit/11b25905a2bbfdfe7069f9db2295860ad335a095))
* **api:** update via SDK Studio ([#2161](https://github.com/cloudflare/cloudflare-typescript/issues/2161)) ([194d70d](https://github.com/cloudflare/cloudflare-typescript/commit/194d70d939d4504ec28865c5b61139abdac965a9))
* **api:** update via SDK Studio ([#2162](https://github.com/cloudflare/cloudflare-typescript/issues/2162)) ([ea7acdc](https://github.com/cloudflare/cloudflare-typescript/commit/ea7acdcdb72dbe4169cb3aae3c9447b4042ac9fd))
* **api:** update via SDK Studio ([#2164](https://github.com/cloudflare/cloudflare-typescript/issues/2164)) ([87066cf](https://github.com/cloudflare/cloudflare-typescript/commit/87066cf7033708d40f407505ae03235f2ee33b66))
* **api:** update via SDK Studio ([#2166](https://github.com/cloudflare/cloudflare-typescript/issues/2166)) ([060eef8](https://github.com/cloudflare/cloudflare-typescript/commit/060eef8e533bf6ca7a944dab688d4bfbcf80af59))
* **api:** update via SDK Studio ([#2167](https://github.com/cloudflare/cloudflare-typescript/issues/2167)) ([1d10dd4](https://github.com/cloudflare/cloudflare-typescript/commit/1d10dd477808aeca6b16ca32c812b5e3b85ff091))
* **api:** update via SDK Studio ([#2170](https://github.com/cloudflare/cloudflare-typescript/issues/2170)) ([587eda7](https://github.com/cloudflare/cloudflare-typescript/commit/587eda705ee1190b14f0fb45882b1c4c6ecb2bac))
* **api:** update via SDK Studio ([#2171](https://github.com/cloudflare/cloudflare-typescript/issues/2171)) ([32f9736](https://github.com/cloudflare/cloudflare-typescript/commit/32f9736924ee257bcc49bd6cc6c263392df405fe))
* **api:** update via SDK Studio ([#2172](https://github.com/cloudflare/cloudflare-typescript/issues/2172)) ([fdccf87](https://github.com/cloudflare/cloudflare-typescript/commit/fdccf87a2dbb165c13727eb5a3e3166f7b18b704))
* **api:** update via SDK Studio ([#2173](https://github.com/cloudflare/cloudflare-typescript/issues/2173)) ([899c979](https://github.com/cloudflare/cloudflare-typescript/commit/899c9797bf4ba1abddeaee1ad8f531cce7396ff9))
* **api:** update via SDK Studio ([#2174](https://github.com/cloudflare/cloudflare-typescript/issues/2174)) ([c706071](https://github.com/cloudflare/cloudflare-typescript/commit/c706071aacec8840f7d026c2587cdceeeec5ab4d))
* **api:** update via SDK Studio ([#2175](https://github.com/cloudflare/cloudflare-typescript/issues/2175)) ([7abc050](https://github.com/cloudflare/cloudflare-typescript/commit/7abc050701d3ec3241fa3775d860eabda87a7382))
* **api:** update via SDK Studio ([#2176](https://github.com/cloudflare/cloudflare-typescript/issues/2176)) ([02e148a](https://github.com/cloudflare/cloudflare-typescript/commit/02e148af83bd709a0a5dfc41fa5feaa2aad1b732))
* **calls:** split turn and sfu apps ([#2099](https://github.com/cloudflare/cloudflare-typescript/issues/2099)) ([ea46545](https://github.com/cloudflare/cloudflare-typescript/commit/ea46545b00fa7597c899087bbca6b8afeff61a7c))
* **cloud_connector:** define body param name ([#2283](https://github.com/cloudflare/cloudflare-typescript/issues/2283)) ([e9b85b4](https://github.com/cloudflare/cloudflare-typescript/commit/e9b85b406e2a32af0f62db5be7f0996d6effb036))
* **content_scanning:** introduce support ([#2225](https://github.com/cloudflare/cloudflare-typescript/issues/2225)) ([80dcb52](https://github.com/cloudflare/cloudflare-typescript/commit/80dcb52d023047023ec0b7810453353965e6dbc4))
* **dex:** add commands support ([#2220](https://github.com/cloudflare/cloudflare-typescript/issues/2220)) ([e1ca1f5](https://github.com/cloudflare/cloudflare-typescript/commit/e1ca1f506d79a7d4860f3b97125fd00aea412746))
* **dlp:** disable problematic test ([#2232](https://github.com/cloudflare/cloudflare-typescript/issues/2232)) ([f37ca9c](https://github.com/cloudflare/cloudflare-typescript/commit/f37ca9c23f6ad10dbb2c5891680bfc4c8f53a6b7))
* **dlp:** skip tests for `entries` update due to HTTP 422 in prism ([#2297](https://github.com/cloudflare/cloudflare-typescript/issues/2297)) ([31e81a3](https://github.com/cloudflare/cloudflare-typescript/commit/31e81a34fc5c75094699fde533fefec58555e31c))
* **dns_firewall:** break out into standalone package ([#2209](https://github.com/cloudflare/cloudflare-typescript/issues/2209)) ([d543759](https://github.com/cloudflare/cloudflare-typescript/commit/d543759ffe695498465c595b27beeb04e3698d66))
* **dns:** add models for batch operations and response ([#2303](https://github.com/cloudflare/cloudflare-typescript/issues/2303)) ([b583557](https://github.com/cloudflare/cloudflare-typescript/commit/b583557434bd1a500be249e2d4d893d893818e7f))
* **dns:** fix model oneOf ([#2247](https://github.com/cloudflare/cloudflare-typescript/issues/2247)) ([2fb0edc](https://github.com/cloudflare/cloudflare-typescript/commit/2fb0edcba17d380229b0ab2a13a5be8ddea91ed5))
* **dns:** remove `delta` model ([#2213](https://github.com/cloudflare/cloudflare-typescript/issues/2213)) ([3459c10](https://github.com/cloudflare/cloudflare-typescript/commit/3459c10a594f7fae966f5513bcc1f0adb80285ba))
* **dnssec:** move under DNS namespace ([#2207](https://github.com/cloudflare/cloudflare-typescript/issues/2207)) ([465de38](https://github.com/cloudflare/cloudflare-typescript/commit/465de38877cfc843ee5922a87cb2e430486544d1))
* **fleet_status:** update path placeholders to match conventions ([#2132](https://github.com/cloudflare/cloudflare-typescript/issues/2132)) ([d91a8cf](https://github.com/cloudflare/cloudflare-typescript/commit/d91a8cf6c4f4381aacb6ef96f716596aad836fb1))
* generate more types that are used as request bodies ([#2236](https://github.com/cloudflare/cloudflare-typescript/issues/2236)) ([2ec75e4](https://github.com/cloudflare/cloudflare-typescript/commit/2ec75e441791064d5afcb11d122fdbebcf02ab60))
* **iam:** fix model mappings ([#2133](https://github.com/cloudflare/cloudflare-typescript/issues/2133)) ([6f6e51b](https://github.com/cloudflare/cloudflare-typescript/commit/6f6e51b9ccec4ffebadcf684d595de9676e20363))
* **infrastructure_targets:** add bulk endpoints ([#2218](https://github.com/cloudflare/cloudflare-typescript/issues/2218)) ([df4531d](https://github.com/cloudflare/cloudflare-typescript/commit/df4531d7c0570b37970a595fe70464af7bd8f2e7))
* **internal:** make git install file structure match npm ([#2199](https://github.com/cloudflare/cloudflare-typescript/issues/2199)) ([0436f37](https://github.com/cloudflare/cloudflare-typescript/commit/0436f37c1a26d3270f685def62222bf9ddb6c6c0))
* **internal:** update path placeholders ([#2200](https://github.com/cloudflare/cloudflare-typescript/issues/2200)) ([9b8c031](https://github.com/cloudflare/cloudflare-typescript/commit/9b8c031d063c476b7270a834942809d89267d821))
* **kv:** move analytics under existing namespace ([#2212](https://github.com/cloudflare/cloudflare-typescript/issues/2212)) ([f25f70f](https://github.com/cloudflare/cloudflare-typescript/commit/f25f70f5055b8f2e5cd5f74ebe7e253ec518f5fc))
* **leaked_credential_check:** add terraform resource ([#2204](https://github.com/cloudflare/cloudflare-typescript/issues/2204)) ([938073f](https://github.com/cloudflare/cloudflare-typescript/commit/938073f61554a9660138aff74b3dda7d26b20f06))
* **list_item:** remove duplicated `anyOf` properties from component ([#2307](https://github.com/cloudflare/cloudflare-typescript/issues/2307)) ([0d902e0](https://github.com/cloudflare/cloudflare-typescript/commit/0d902e04f00672f709f40a1c63e7be957edb4623))
* **loa_documents:** move download subresource into parent as `get` ([#2274](https://github.com/cloudflare/cloudflare-typescript/issues/2274)) ([8e808ee](https://github.com/cloudflare/cloudflare-typescript/commit/8e808eeba654bb0c3322a9361d49f2d5bc29b51e))
* **origin_post_quantum_encryption:** swap PUT for PATCH operation ([#2289](https://github.com/cloudflare/cloudflare-typescript/issues/2289)) ([f870d7b](https://github.com/cloudflare/cloudflare-typescript/commit/f870d7b058ac3c5ce114bfb246a61ced4fd422de))
* **pagerules:** rename namespace to page_rules ([#2237](https://github.com/cloudflare/cloudflare-typescript/issues/2237)) ([7d758f7](https://github.com/cloudflare/cloudflare-typescript/commit/7d758f72c9bee1bd020bc098c4f85c0335cf904d))
* **r2_bucket:** add `cors` support ([#2178](https://github.com/cloudflare/cloudflare-typescript/issues/2178)) ([803fd0e](https://github.com/cloudflare/cloudflare-typescript/commit/803fd0e3db891b19e5afc3d6cb132c34d16d62e0))
* **r2:** rename `cf-r2-jurisdiction` to more usable `jurisdiction` parameter ([#2277](https://github.com/cloudflare/cloudflare-typescript/issues/2277)) ([0d6423b](https://github.com/cloudflare/cloudflare-typescript/commit/0d6423b4f8e7ac1306ef3895e579acf70d1b8126))
* **r2:** rename `cf-r2-jurisdiction` to more usable `jurisdiction` parameter ([#2278](https://github.com/cloudflare/cloudflare-typescript/issues/2278)) ([ba52017](https://github.com/cloudflare/cloudflare-typescript/commit/ba52017ae3c3af940092adea1f0bb145b8f8f7cd))
* **r2:** rename `cf-r2-jurisdiction` to more usable `jurisdiction` parameter ([#2279](https://github.com/cloudflare/cloudflare-typescript/issues/2279)) ([5aae807](https://github.com/cloudflare/cloudflare-typescript/commit/5aae8071a1e82d1b1dd27e34b58d47044f518f5e))
* **tokens:** move condition and policy to shared models ([#2136](https://github.com/cloudflare/cloudflare-typescript/issues/2136)) ([db8c1ce](https://github.com/cloudflare/cloudflare-typescript/commit/db8c1cebd6d61253f32ffca62915f8f3c7fac6bc))
* **tokens:** move token value model to shared ([#2135](https://github.com/cloudflare/cloudflare-typescript/issues/2135)) ([e5755e4](https://github.com/cloudflare/cloudflare-typescript/commit/e5755e4ecc5faf4bce9116a1c75ee499234a4526))
* **url_scanner:** swap all methods to be v2 only ([#2206](https://github.com/cloudflare/cloudflare-typescript/issues/2206)) ([cfd4df6](https://github.com/cloudflare/cloudflare-typescript/commit/cfd4df6188914f7a32415d050412af9602642fc4))
* **urlscanner:** swap to v2 create ([#2201](https://github.com/cloudflare/cloudflare-typescript/issues/2201)) ([311951a](https://github.com/cloudflare/cloudflare-typescript/commit/311951abc60b978de69c78c9b746574ae35b1d30))
* **warp_connector:** move under zero trust namespace ([#2195](https://github.com/cloudflare/cloudflare-typescript/issues/2195)) ([6df8c3b](https://github.com/cloudflare/cloudflare-typescript/commit/6df8c3ba7c2dc562cf73dcca5203164212760b5c))
* **workers:** add routes support ([#2248](https://github.com/cloudflare/cloudflare-typescript/issues/2248)) ([0ed4e90](https://github.com/cloudflare/cloudflare-typescript/commit/0ed4e9061479e0980f46d123b6f3dd5f7757b6ac))
* **zero_trust_device_certificates:** update path placeholders ([#2186](https://github.com/cloudflare/cloudflare-typescript/issues/2186)) ([da2f852](https://github.com/cloudflare/cloudflare-typescript/commit/da2f85275f933bf4fce5b0282cd22db4e66fcef2))
* **zero_trust_device_default_profile_certificates:** define as `upsert` operation ([#2131](https://github.com/cloudflare/cloudflare-typescript/issues/2131)) ([be41552](https://github.com/cloudflare/cloudflare-typescript/commit/be415526caa043d8edf932412c5e18e27851c603))
* **zero_trust_device:** reshuffle structure to allow use of custom and default ([#2116](https://github.com/cloudflare/cloudflare-typescript/issues/2116)) ([715ae0b](https://github.com/cloudflare/cloudflare-typescript/commit/715ae0b1f8351f345814c49b719be2ce85393d89))
* **zero_trust_local_domain_fallback:** define body param for updates ([#2101](https://github.com/cloudflare/cloudflare-typescript/issues/2101)) ([1e1f783](https://github.com/cloudflare/cloudflare-typescript/commit/1e1f78349b3e399640f80bb61337566c4134292d))
* **zero_trust_organization:** swap to upsert for creation ([#2165](https://github.com/cloudflare/cloudflare-typescript/issues/2165)) ([faffcaf](https://github.com/cloudflare/cloudflare-typescript/commit/faffcaf4913df11b22ab1d23e1298648a98c4dad))
* **zone_settings:** update `origin_max_http_version` model ([#2280](https://github.com/cloudflare/cloudflare-typescript/issues/2280)) ([f781ef8](https://github.com/cloudflare/cloudflare-typescript/commit/f781ef88ec430519ea22258f7f965647c081c5fd))
* **zone_setting:** update origin_max_http_version model definition ([#2276](https://github.com/cloudflare/cloudflare-typescript/issues/2276)) ([e8ececd](https://github.com/cloudflare/cloudflare-typescript/commit/e8ececd645906808a1a718b77094e004060b1cfd))
* **zone_transfers:** move under DNS namespace ([#2208](https://github.com/cloudflare/cloudflare-typescript/issues/2208)) ([4a11c28](https://github.com/cloudflare/cloudflare-typescript/commit/4a11c28d1619d5a650f6f0b1790df3efec88bf80))


### Bug Fixes

* **api:** better support union schemas with common properties ([#2314](https://github.com/cloudflare/cloudflare-typescript/issues/2314)) ([2208ea4](https://github.com/cloudflare/cloudflare-typescript/commit/2208ea4983dd01dc8a0948e6a4b1faf335d20061))
* **client:** normalize method ([#2265](https://github.com/cloudflare/cloudflare-typescript/issues/2265)) ([9cc7114](https://github.com/cloudflare/cloudflare-typescript/commit/9cc7114698755948ba6b6a3379497e68a0684ef7))
* **client:** reexport resource as value ([#2318](https://github.com/cloudflare/cloudflare-typescript/issues/2318)) ([97cdae4](https://github.com/cloudflare/cloudflare-typescript/commit/97cdae45814da933279f45ca93197b5061ca09e6))
* **internal:** add cleaner handling of DNS unions ([#2242](https://github.com/cloudflare/cloudflare-typescript/issues/2242)) ([2053a15](https://github.com/cloudflare/cloudflare-typescript/commit/2053a1546ccf0c5f32e7c6dea0057d4a6facfe0e))
* send correct Accept header for certain endpoints ([#2317](https://github.com/cloudflare/cloudflare-typescript/issues/2317)) ([d64c9bc](https://github.com/cloudflare/cloudflare-typescript/commit/d64c9bc41434343b62338fea539d2dfefeceeac1))
* **urlscanner:** fix invalid schema definition for plain text ([#2227](https://github.com/cloudflare/cloudflare-typescript/issues/2227)) ([1adb0c4](https://github.com/cloudflare/cloudflare-typescript/commit/1adb0c45137264a7d9d41311ed164a9fc503fc1f))
* **waiting_room_rules:** define `body_param_name` for bulk rules endpoint  ([#2118](https://github.com/cloudflare/cloudflare-typescript/issues/2118)) ([01dc8b3](https://github.com/cloudflare/cloudflare-typescript/commit/01dc8b31cb9ce1c3625d57248e619b5860afaaa6))


### Chores

* add missing files back ([6426588](https://github.com/cloudflare/cloudflare-typescript/commit/64265880b79c7b6f2f90de0ba53f23dd5af0443f))
* **internal:** bump cross-spawn to v7.0.6 ([#2233](https://github.com/cloudflare/cloudflare-typescript/issues/2233)) ([4387d91](https://github.com/cloudflare/cloudflare-typescript/commit/4387d9186de629f34950782693abae1071567cd4))
* **internal:** codegen related update ([#2168](https://github.com/cloudflare/cloudflare-typescript/issues/2168)) ([6cb6868](https://github.com/cloudflare/cloudflare-typescript/commit/6cb6868e307e80fa0ce699b79b034dcbf2696e86))
* **internal:** codegen related update ([#2169](https://github.com/cloudflare/cloudflare-typescript/issues/2169)) ([062b84d](https://github.com/cloudflare/cloudflare-typescript/commit/062b84d5720cf2ffe17d4b093b986d9cd31e74a3))
* **internal:** codegen related update ([#2205](https://github.com/cloudflare/cloudflare-typescript/issues/2205)) ([0e85698](https://github.com/cloudflare/cloudflare-typescript/commit/0e856980f8d0bc245243d581d224c836e7b143b5))
* **internal:** codegen related update ([#2224](https://github.com/cloudflare/cloudflare-typescript/issues/2224)) ([1532bb6](https://github.com/cloudflare/cloudflare-typescript/commit/1532bb64c5d6b95053344f628b5ca08f93ad21bc))
* **internal:** codegen related update ([#2250](https://github.com/cloudflare/cloudflare-typescript/issues/2250)) ([5493317](https://github.com/cloudflare/cloudflare-typescript/commit/549331726b303188361ed82105dd5df08cc0949d))
* **internal:** codegen related update ([#2270](https://github.com/cloudflare/cloudflare-typescript/issues/2270)) ([e528947](https://github.com/cloudflare/cloudflare-typescript/commit/e5289472e15f4b0d4ba84fdc40755cb48009b19c))
* **internal:** codegen related update ([#2301](https://github.com/cloudflare/cloudflare-typescript/issues/2301)) ([aa69ad7](https://github.com/cloudflare/cloudflare-typescript/commit/aa69ad74831fd279a79b4f796da85821ab350368))
* **internal:** codegen related update ([#2315](https://github.com/cloudflare/cloudflare-typescript/issues/2315)) ([4389861](https://github.com/cloudflare/cloudflare-typescript/commit/438986147fd9574b68af581f638340e6d8f1f746))
* **internal:** codegen related update ([#2325](https://github.com/cloudflare/cloudflare-typescript/issues/2325)) ([086577c](https://github.com/cloudflare/cloudflare-typescript/commit/086577c84b20ae60a53c9ac2814894de0ab57803))
* **internal:** fix some typos ([#2251](https://github.com/cloudflare/cloudflare-typescript/issues/2251)) ([6ad407c](https://github.com/cloudflare/cloudflare-typescript/commit/6ad407ccc6b8f8041ee98621673e4d9b59283ca4))
* **internal:** remove unnecessary getRequestClient function ([#2223](https://github.com/cloudflare/cloudflare-typescript/issues/2223)) ([1242e4c](https://github.com/cloudflare/cloudflare-typescript/commit/1242e4cb37449e30d06b54123a63244e424cf3bf))
* **internal:** skip broken tests ([#2310](https://github.com/cloudflare/cloudflare-typescript/issues/2310)) ([2ed931e](https://github.com/cloudflare/cloudflare-typescript/commit/2ed931ed51f82c8227338a23cb85cd5d725e7d91))
* **internal:** skip some tests ([#2327](https://github.com/cloudflare/cloudflare-typescript/issues/2327)) ([03ef5f0](https://github.com/cloudflare/cloudflare-typescript/commit/03ef5f0b13041760da3c7ff7044acb75b74ae31b))
* **internal:** update isAbsoluteURL ([#2235](https://github.com/cloudflare/cloudflare-typescript/issues/2235)) ([bc092f6](https://github.com/cloudflare/cloudflare-typescript/commit/bc092f6dc091906eccefbeb2b4af4d278cbf876e))
* rebuild project due to codegen change ([#2143](https://github.com/cloudflare/cloudflare-typescript/issues/2143)) ([12bd9ea](https://github.com/cloudflare/cloudflare-typescript/commit/12bd9ea9886d2235847c485de7581c7ee5854440))
* remove redundant word in comment ([#2159](https://github.com/cloudflare/cloudflare-typescript/issues/2159)) ([eaf523c](https://github.com/cloudflare/cloudflare-typescript/commit/eaf523cdabbec65ed63575c1ac3e085ceb1aae8a))
* **types:** nicer error class types + jsdocs ([#2234](https://github.com/cloudflare/cloudflare-typescript/issues/2234)) ([8b68374](https://github.com/cloudflare/cloudflare-typescript/commit/8b68374ef2c5186764f466a3aaeffebdecd696bd))
* **types:** use `declare namespace` ([#2296](https://github.com/cloudflare/cloudflare-typescript/issues/2296)) ([6930665](https://github.com/cloudflare/cloudflare-typescript/commit/69306654bdadb7395268724e59ce88633d89cd6a))
* updates ([#2231](https://github.com/cloudflare/cloudflare-typescript/issues/2231)) ([4b363c1](https://github.com/cloudflare/cloudflare-typescript/commit/4b363c17715836ed4dda3c5904cd1eae64754943))
* updates ([#2319](https://github.com/cloudflare/cloudflare-typescript/issues/2319)) ([bbc7f09](https://github.com/cloudflare/cloudflare-typescript/commit/bbc7f098e6a9535c019b77ec0618eb10f780a4b8))


### Documentation

* minor formatting changes ([#2268](https://github.com/cloudflare/cloudflare-typescript/issues/2268)) ([f9819f3](https://github.com/cloudflare/cloudflare-typescript/commit/f9819f35de3841a7e9c34e87537eefc4c09acaad))
* remove suggestion to use `npm` call out ([#2156](https://github.com/cloudflare/cloudflare-typescript/issues/2156)) ([a0db5f3](https://github.com/cloudflare/cloudflare-typescript/commit/a0db5f371e26995b66a3cabe82117bcdd2dbaf0f))

## 3.5.0 (2024-07-16)

Full Changelog: [v3.4.0...v3.5.0](https://github.com/cloudflare/cloudflare-typescript/compare/v3.4.0...v3.5.0)

### Features

* **api:** OpenAPI spec update via Stainless API ([b67cbd4](https://github.com/cloudflare/cloudflare-typescript/commit/b67cbd48d58a17e09b12f93a48ad8436e6c2c7bc))
* **api:** OpenAPI spec update via Stainless API ([0573c9a](https://github.com/cloudflare/cloudflare-typescript/commit/0573c9a7882b6ef155fedb53cfed61cd7b4bf23a))
* **api:** OpenAPI spec update via Stainless API ([c0a336b](https://github.com/cloudflare/cloudflare-typescript/commit/c0a336ba9b10651e279a2b983f8fd830ee65dc27))
* **api:** OpenAPI spec update via Stainless API ([66bb2da](https://github.com/cloudflare/cloudflare-typescript/commit/66bb2da476ffab0e9e54eb3be7de73d9de08075c))
* **api:** OpenAPI spec update via Stainless API ([ce4dc99](https://github.com/cloudflare/cloudflare-typescript/commit/ce4dc99a66e03450fb41a286225b8558a2ad161c))
* **api:** OpenAPI spec update via Stainless API ([5dd6ed3](https://github.com/cloudflare/cloudflare-typescript/commit/5dd6ed3626c8435f63926ec678804e246e492265))
* **api:** OpenAPI spec update via Stainless API ([c484d6d](https://github.com/cloudflare/cloudflare-typescript/commit/c484d6d7ebdbb96dc242c5dc30585266d0df4b4c))
* **api:** OpenAPI spec update via Stainless API ([530ae23](https://github.com/cloudflare/cloudflare-typescript/commit/530ae23b7249fb55974c72d4964e4a77cee9fdef))
* **api:** OpenAPI spec update via Stainless API ([d90fb99](https://github.com/cloudflare/cloudflare-typescript/commit/d90fb99f468d74f92e078b8f0d011a592bcae321))
* **api:** OpenAPI spec update via Stainless API ([a015022](https://github.com/cloudflare/cloudflare-typescript/commit/a015022bd62727a2cbaa7c56a5f8f267d1e5ec89))
* **api:** OpenAPI spec update via Stainless API ([cae94d5](https://github.com/cloudflare/cloudflare-typescript/commit/cae94d53fd587ef67db20d038453188a0d2a3b85))
* **api:** OpenAPI spec update via Stainless API ([57b19a2](https://github.com/cloudflare/cloudflare-typescript/commit/57b19a26a9872d5dcdcdd6a013a4da14ddabdb43))
* **api:** OpenAPI spec update via Stainless API ([1024eed](https://github.com/cloudflare/cloudflare-typescript/commit/1024eed35fb21d90cce480d88bdc3fcda33cc6e3))
* **api:** OpenAPI spec update via Stainless API ([ad35a00](https://github.com/cloudflare/cloudflare-typescript/commit/ad35a00b7a703f965459efe27752bc81461a714a))
* **api:** OpenAPI spec update via Stainless API ([d6bc55c](https://github.com/cloudflare/cloudflare-typescript/commit/d6bc55cedd37dec447b261a4dca6b709b3f86092))
* **api:** OpenAPI spec update via Stainless API ([846ba4c](https://github.com/cloudflare/cloudflare-typescript/commit/846ba4cefeecba5bce2d22d56b4ad7d21c50f44a))
* **api:** OpenAPI spec update via Stainless API ([3589da0](https://github.com/cloudflare/cloudflare-typescript/commit/3589da03c28768e51262298e9225327041279b98))
* **api:** OpenAPI spec update via Stainless API ([7c82074](https://github.com/cloudflare/cloudflare-typescript/commit/7c820749a3fe70bb43b0a5e22d672b47022fbf10))
* **api:** OpenAPI spec update via Stainless API ([9a7bac3](https://github.com/cloudflare/cloudflare-typescript/commit/9a7bac3b8cd51e9265d760529521c1282136e3dd))
* **api:** OpenAPI spec update via Stainless API ([4a53973](https://github.com/cloudflare/cloudflare-typescript/commit/4a539730083678a33bd7ae6d8389ec2b98e8ada8))
* **api:** OpenAPI spec update via Stainless API ([d3d3125](https://github.com/cloudflare/cloudflare-typescript/commit/d3d31256d8ffb906aa9651bf043bb434a303efd4))
* **api:** OpenAPI spec update via Stainless API ([e9898ce](https://github.com/cloudflare/cloudflare-typescript/commit/e9898ce422f1edb579abdbbee10b501262b2abab))
* **api:** OpenAPI spec update via Stainless API ([d4540be](https://github.com/cloudflare/cloudflare-typescript/commit/d4540be4aa164889046b9b645234df03daf69a0b))
* **api:** OpenAPI spec update via Stainless API ([35596a7](https://github.com/cloudflare/cloudflare-typescript/commit/35596a757a4cdb3533c8ede700829fd96259a4eb))
* **api:** OpenAPI spec update via Stainless API ([9951ec9](https://github.com/cloudflare/cloudflare-typescript/commit/9951ec9f5173fad65ea4c40325afaec8a9662e59))
* **api:** OpenAPI spec update via Stainless API ([5b2b222](https://github.com/cloudflare/cloudflare-typescript/commit/5b2b222d68174bd8270f03807a0f9cdcf6b1c11b))
* **api:** OpenAPI spec update via Stainless API ([6080523](https://github.com/cloudflare/cloudflare-typescript/commit/6080523c28c4f1ad71f8e197d70764c712a0d99a))
* **api:** OpenAPI spec update via Stainless API ([145d3eb](https://github.com/cloudflare/cloudflare-typescript/commit/145d3eb681b7951337b1c454d4e78f4f6abc2e37))
* **api:** OpenAPI spec update via Stainless API ([b23a5e1](https://github.com/cloudflare/cloudflare-typescript/commit/b23a5e13fb85f23a24ac02a644f890957786341d))
* **api:** OpenAPI spec update via Stainless API ([5e17f09](https://github.com/cloudflare/cloudflare-typescript/commit/5e17f09ef42d11f44f80479556431a2965ee6068))
* **api:** OpenAPI spec update via Stainless API ([3d2c2b2](https://github.com/cloudflare/cloudflare-typescript/commit/3d2c2b22b98142f66b60ca49636a5d7378fa1e18))
* **api:** OpenAPI spec update via Stainless API ([7559904](https://github.com/cloudflare/cloudflare-typescript/commit/75599042040fd067b6669c8bc9827f9b87a9401d))
* **api:** OpenAPI spec update via Stainless API ([bbe6b56](https://github.com/cloudflare/cloudflare-typescript/commit/bbe6b56957b06b62fe629b61421e87fc1ce74474))
* **api:** OpenAPI spec update via Stainless API ([2104c24](https://github.com/cloudflare/cloudflare-typescript/commit/2104c24da4d2a5f220b2e03e3e9e3afbb14d0cd5))
* **api:** OpenAPI spec update via Stainless API ([fbcfc52](https://github.com/cloudflare/cloudflare-typescript/commit/fbcfc52517b2e1d80ff509b93ce76a23c589da8a))
* **api:** OpenAPI spec update via Stainless API ([60dafc2](https://github.com/cloudflare/cloudflare-typescript/commit/60dafc2e5be1f43cf2ef01082d1eed4dd2a2a6c2))
* **api:** OpenAPI spec update via Stainless API ([05675d4](https://github.com/cloudflare/cloudflare-typescript/commit/05675d4de6703bd7864b21339fed8968f4420ab1))
* **api:** OpenAPI spec update via Stainless API ([e0ac3b1](https://github.com/cloudflare/cloudflare-typescript/commit/e0ac3b180d2ee54fcab92794079befc9d7ce09d0))
* **api:** OpenAPI spec update via Stainless API ([368febc](https://github.com/cloudflare/cloudflare-typescript/commit/368febcb56a0b610ff525012f2698f84e92c113f))
* **api:** OpenAPI spec update via Stainless API ([fcc6b93](https://github.com/cloudflare/cloudflare-typescript/commit/fcc6b93741496ab9cc0bb038a9ba879184ee6e31))
* **api:** OpenAPI spec update via Stainless API ([0ab426d](https://github.com/cloudflare/cloudflare-typescript/commit/0ab426d89dc709e98584143cc850c3ca003180c5))
* **api:** OpenAPI spec update via Stainless API ([6523582](https://github.com/cloudflare/cloudflare-typescript/commit/65235821344ba1d84471cb734e82cb23586537fa))
* **api:** OpenAPI spec update via Stainless API ([a30adfb](https://github.com/cloudflare/cloudflare-typescript/commit/a30adfb24ecf8e42a164153eb1c9e1d9b4df9d46))
* **api:** OpenAPI spec update via Stainless API ([de5a8db](https://github.com/cloudflare/cloudflare-typescript/commit/de5a8db0442dfecf1bf96856c043626639133c80))
* **api:** OpenAPI spec update via Stainless API ([876d149](https://github.com/cloudflare/cloudflare-typescript/commit/876d1497552d95372c5b5f15fbdb1a1fd8df1d86))
* **api:** OpenAPI spec update via Stainless API ([eb1dbc3](https://github.com/cloudflare/cloudflare-typescript/commit/eb1dbc337fcf362a8262d7adad1b6b17fd663fd9))
* **api:** OpenAPI spec update via Stainless API ([0334d44](https://github.com/cloudflare/cloudflare-typescript/commit/0334d4413261a0b2f7c87b5d2df8891876ed501b))
* **api:** OpenAPI spec update via Stainless API ([e093869](https://github.com/cloudflare/cloudflare-typescript/commit/e0938699ea883c031360226e91d6f61c832bc629))
* **api:** OpenAPI spec update via Stainless API ([ad2584c](https://github.com/cloudflare/cloudflare-typescript/commit/ad2584c32c69d1f15033092c089a19d1d717fd8a))
* **api:** OpenAPI spec update via Stainless API ([1dc01be](https://github.com/cloudflare/cloudflare-typescript/commit/1dc01bef2581d70f778a4be3830a5a8cfa5e8ab7))
* **api:** OpenAPI spec update via Stainless API ([c32f63f](https://github.com/cloudflare/cloudflare-typescript/commit/c32f63feaf7e06ec45c6b1dcd384c067b32a74ff))
* **api:** OpenAPI spec update via Stainless API ([52dac9a](https://github.com/cloudflare/cloudflare-typescript/commit/52dac9a20f00f0effe5a60b5679a8b2fa6179e90))
* **api:** OpenAPI spec update via Stainless API ([bf9ea87](https://github.com/cloudflare/cloudflare-typescript/commit/bf9ea87a485a32224ccf18275ebc13a7ad84023b))
* **api:** OpenAPI spec update via Stainless API ([979f007](https://github.com/cloudflare/cloudflare-typescript/commit/979f007ce2ed01bd3fd34ab02b9ebd8bd19d4557))
* **api:** OpenAPI spec update via Stainless API ([daaa821](https://github.com/cloudflare/cloudflare-typescript/commit/daaa821e61fdb3ab691660c37ce53bf62bb75287))
* **api:** OpenAPI spec update via Stainless API ([8df2fc5](https://github.com/cloudflare/cloudflare-typescript/commit/8df2fc5702857698ad131ed2d8b44f9f217e3699))
* **api:** OpenAPI spec update via Stainless API ([bdd578b](https://github.com/cloudflare/cloudflare-typescript/commit/bdd578b5788d370f678109deb88954340ae9b495))
* **api:** OpenAPI spec update via Stainless API ([9c4f4a9](https://github.com/cloudflare/cloudflare-typescript/commit/9c4f4a97dbd9260f0a16e27c6c5c3758de43b61b))
* **api:** OpenAPI spec update via Stainless API ([1a47ff2](https://github.com/cloudflare/cloudflare-typescript/commit/1a47ff2ec6bfc6bbc726e8e34fd3873d7f0c0247))
* **api:** OpenAPI spec update via Stainless API ([1cc7d56](https://github.com/cloudflare/cloudflare-typescript/commit/1cc7d5619bd25117f3edbc0f556f8d8799fc5776))
* **api:** OpenAPI spec update via Stainless API ([58ac3b0](https://github.com/cloudflare/cloudflare-typescript/commit/58ac3b01dcb6f9e0135f4f68ff50b7b4cdbcc351))
* **api:** OpenAPI spec update via Stainless API ([a5dda72](https://github.com/cloudflare/cloudflare-typescript/commit/a5dda72ebba19f4426ffccaa9a4c31831f8de31b))
* **api:** OpenAPI spec update via Stainless API ([56b060f](https://github.com/cloudflare/cloudflare-typescript/commit/56b060fb9dea50b1f9065ad7b107e20615e6da41))
* **api:** OpenAPI spec update via Stainless API ([1a40534](https://github.com/cloudflare/cloudflare-typescript/commit/1a40534d27205e78de2cd7de6e353c6ce4e76fd2))
* **api:** OpenAPI spec update via Stainless API ([f95a6a0](https://github.com/cloudflare/cloudflare-typescript/commit/f95a6a052871f73527b03b5439b7c3081135f687))
* **api:** OpenAPI spec update via Stainless API ([d3af30d](https://github.com/cloudflare/cloudflare-typescript/commit/d3af30d9d0a25f58d813ba6df6b683bf4f714ac8))
* **api:** OpenAPI spec update via Stainless API ([c1d3a3e](https://github.com/cloudflare/cloudflare-typescript/commit/c1d3a3e0ca5caee938430d3c8a2762c83482b748))
* **api:** OpenAPI spec update via Stainless API ([f5bec42](https://github.com/cloudflare/cloudflare-typescript/commit/f5bec42264171cd0284ce824fb941226efbf5ec7))
* **api:** OpenAPI spec update via Stainless API ([b6d04a7](https://github.com/cloudflare/cloudflare-typescript/commit/b6d04a7d857b865c70d1caaeb61ceb98f12cc116))
* **api:** OpenAPI spec update via Stainless API ([66869ad](https://github.com/cloudflare/cloudflare-typescript/commit/66869ada99a8aaf82571c8b467e242e34eb21984))
* **api:** OpenAPI spec update via Stainless API ([654637c](https://github.com/cloudflare/cloudflare-typescript/commit/654637c9371e0a6dcc0f031a70e427c8389fec3f))
* **api:** OpenAPI spec update via Stainless API ([58ed0bc](https://github.com/cloudflare/cloudflare-typescript/commit/58ed0bc38b115e4f9319fee0f83475e8ba155026))
* **api:** OpenAPI spec update via Stainless API ([ce4cd45](https://github.com/cloudflare/cloudflare-typescript/commit/ce4cd45ea0d83293e2d7bd22620ed171cdcbe5c4))
* **api:** OpenAPI spec update via Stainless API ([a8a8c0d](https://github.com/cloudflare/cloudflare-typescript/commit/a8a8c0dec4297a7faf3f762e40579ea0780c1c27))
* **api:** OpenAPI spec update via Stainless API ([df0505b](https://github.com/cloudflare/cloudflare-typescript/commit/df0505b252ce40b7c12012e208f8f047c9109a7a))
* **api:** OpenAPI spec update via Stainless API ([a672656](https://github.com/cloudflare/cloudflare-typescript/commit/a672656c521f61d527c7c1f413af30898634889c))
* **api:** OpenAPI spec update via Stainless API ([f96dc5e](https://github.com/cloudflare/cloudflare-typescript/commit/f96dc5ebe271d82b4c63e8642680f9c3da1349ff))
* **api:** OpenAPI spec update via Stainless API ([946574c](https://github.com/cloudflare/cloudflare-typescript/commit/946574cb8d151410574efc7963838fa556857981))
* **api:** OpenAPI spec update via Stainless API ([8a01517](https://github.com/cloudflare/cloudflare-typescript/commit/8a015177d4e63df876455bd479712f390fd19b29))
* **api:** OpenAPI spec update via Stainless API ([b8f6222](https://github.com/cloudflare/cloudflare-typescript/commit/b8f622290163d11a60945c9f4905eceee7f4e46f))
* **api:** OpenAPI spec update via Stainless API ([11798f8](https://github.com/cloudflare/cloudflare-typescript/commit/11798f8e9282b67ad5250e31220a5042b2ba84aa))
* **api:** OpenAPI spec update via Stainless API ([eaa0b39](https://github.com/cloudflare/cloudflare-typescript/commit/eaa0b39f67fe562644b069e4996fce160df92cad))
* **api:** OpenAPI spec update via Stainless API ([800b9ef](https://github.com/cloudflare/cloudflare-typescript/commit/800b9ef1e23d0f15e594f0dc63d50891b2ce4516))
* **api:** OpenAPI spec update via Stainless API ([fc20a17](https://github.com/cloudflare/cloudflare-typescript/commit/fc20a173788f6e0f7a097cd720834c5bd2cc6a62))
* **api:** OpenAPI spec update via Stainless API ([e82b336](https://github.com/cloudflare/cloudflare-typescript/commit/e82b336cd15370a3baab05c3f2cbb76e93191db6))
* **api:** OpenAPI spec update via Stainless API ([e7914c0](https://github.com/cloudflare/cloudflare-typescript/commit/e7914c0f5cef9127c5045d9e7ce208fbde5877bd))
* **api:** OpenAPI spec update via Stainless API ([79ce174](https://github.com/cloudflare/cloudflare-typescript/commit/79ce174eccd044831eec69782229755fc1098fba))
* **api:** OpenAPI spec update via Stainless API ([f55f579](https://github.com/cloudflare/cloudflare-typescript/commit/f55f5796e6c97166bf1303a770809216a9b28cd2))
* **api:** OpenAPI spec update via Stainless API ([300f7f7](https://github.com/cloudflare/cloudflare-typescript/commit/300f7f7fd6df560e0836b62134f1e225bff2d79d))
* **api:** OpenAPI spec update via Stainless API ([d93f042](https://github.com/cloudflare/cloudflare-typescript/commit/d93f042b06372765ab4cd4df7f72280006b13691))
* **api:** OpenAPI spec update via Stainless API ([abe6afc](https://github.com/cloudflare/cloudflare-typescript/commit/abe6afc79101792e229fc89c238c54e2d8e4653d))
* **api:** OpenAPI spec update via Stainless API ([1d29d48](https://github.com/cloudflare/cloudflare-typescript/commit/1d29d4800d7d6019c1edaaa74a0483607087def9))
* **api:** OpenAPI spec update via Stainless API ([ea43ea4](https://github.com/cloudflare/cloudflare-typescript/commit/ea43ea4e2404220edcfb431427f04d4e30623fc0))
* **api:** OpenAPI spec update via Stainless API ([fa8763e](https://github.com/cloudflare/cloudflare-typescript/commit/fa8763eea600ea5d09e0a50d66cd48fa9f14d298))
* **api:** OpenAPI spec update via Stainless API ([5b1ad49](https://github.com/cloudflare/cloudflare-typescript/commit/5b1ad4938d48dcc819dda34c323fdcf339074ecb))
* **api:** OpenAPI spec update via Stainless API ([45760e1](https://github.com/cloudflare/cloudflare-typescript/commit/45760e1a85f3dc9d3da88c6e35c5cd45b7af3629))
* **api:** OpenAPI spec update via Stainless API ([6799af1](https://github.com/cloudflare/cloudflare-typescript/commit/6799af1723afbd89b074672f00d08377dcf8cba6))
* **api:** OpenAPI spec update via Stainless API ([a36d7cb](https://github.com/cloudflare/cloudflare-typescript/commit/a36d7cb3fba43f59695d7b77b703f4d60be07023))
* **api:** OpenAPI spec update via Stainless API ([ca894c5](https://github.com/cloudflare/cloudflare-typescript/commit/ca894c574597e96057dfa7655d133f3737898bfd))
* **api:** OpenAPI spec update via Stainless API ([6a64ce8](https://github.com/cloudflare/cloudflare-typescript/commit/6a64ce8f9cb24c01a77a317bcef76d04f94f125b))
* **api:** OpenAPI spec update via Stainless API ([133007e](https://github.com/cloudflare/cloudflare-typescript/commit/133007e5f6ab1d81d847a457228725a5751568ad))
* **api:** OpenAPI spec update via Stainless API ([3f4e24d](https://github.com/cloudflare/cloudflare-typescript/commit/3f4e24d68cc34fbef7a2463da18814932d91ac62))
* **api:** OpenAPI spec update via Stainless API ([747e377](https://github.com/cloudflare/cloudflare-typescript/commit/747e37768ad46a740df4b40c99299e83c84e5b06))
* **api:** OpenAPI spec update via Stainless API ([d993c8c](https://github.com/cloudflare/cloudflare-typescript/commit/d993c8c3517779804fbd921a24953143529bcbe7))
* **api:** OpenAPI spec update via Stainless API ([9188a9d](https://github.com/cloudflare/cloudflare-typescript/commit/9188a9d11e7d828c5d9068ca6f29d7de0147e727))
* **api:** OpenAPI spec update via Stainless API ([1499cdf](https://github.com/cloudflare/cloudflare-typescript/commit/1499cdfee62b2e40543daf3af5fcf23fbfaf114c))
* **api:** OpenAPI spec update via Stainless API ([e09812c](https://github.com/cloudflare/cloudflare-typescript/commit/e09812cfb571d0a11f1cc96221789027702be07a))
* **api:** OpenAPI spec update via Stainless API ([6beea05](https://github.com/cloudflare/cloudflare-typescript/commit/6beea053c87e9cdabf9460565dc40e15fc0bccf9))
* **api:** OpenAPI spec update via Stainless API ([4ff069b](https://github.com/cloudflare/cloudflare-typescript/commit/4ff069b91e8abe413c0c9fe1d176c89c82735939))
* **api:** OpenAPI spec update via Stainless API ([97b7c97](https://github.com/cloudflare/cloudflare-typescript/commit/97b7c9716a56ab54f0a6a7f3642a6ec3c248ce37))
* **api:** OpenAPI spec update via Stainless API ([faf3a04](https://github.com/cloudflare/cloudflare-typescript/commit/faf3a0431bd005845cd6381359ccd31a3211258f))
* **api:** OpenAPI spec update via Stainless API ([6565d68](https://github.com/cloudflare/cloudflare-typescript/commit/6565d6875d632be599c53e5dc7b21fd9c5f33f58))
* **api:** OpenAPI spec update via Stainless API ([9c71894](https://github.com/cloudflare/cloudflare-typescript/commit/9c71894508019f98a2113d03aadd0f1ef1a77547))
* **api:** OpenAPI spec update via Stainless API ([0c52f55](https://github.com/cloudflare/cloudflare-typescript/commit/0c52f5573295bf3b4d3c98b7608b813fdb7855e9))
* **api:** OpenAPI spec update via Stainless API ([3055ad6](https://github.com/cloudflare/cloudflare-typescript/commit/3055ad6c773f9f749ee5a53de2e62fb029ae9b43))
* **api:** OpenAPI spec update via Stainless API ([2b03623](https://github.com/cloudflare/cloudflare-typescript/commit/2b03623a42ac26912b7e9cf17d3ba66f6f187d26))
* **api:** OpenAPI spec update via Stainless API ([57cfb8e](https://github.com/cloudflare/cloudflare-typescript/commit/57cfb8ee3ab0b0cd5a864f0a92b27b2e541b6a63))
* **api:** OpenAPI spec update via Stainless API ([2c27e22](https://github.com/cloudflare/cloudflare-typescript/commit/2c27e223c21c972d104ed12fba31216d51ffc096))
* **api:** OpenAPI spec update via Stainless API ([44ea1a6](https://github.com/cloudflare/cloudflare-typescript/commit/44ea1a6f22e6a691b671853b8f6f65c5683fafef))
* **api:** OpenAPI spec update via Stainless API ([970a748](https://github.com/cloudflare/cloudflare-typescript/commit/970a748b2beaf07b308bb7b6f4fd7adfd2685b64))
* **api:** OpenAPI spec update via Stainless API ([8fb1348](https://github.com/cloudflare/cloudflare-typescript/commit/8fb134844eb8c7145f6fff2a40002a3d71f4c0f5))
* **api:** OpenAPI spec update via Stainless API ([261b05c](https://github.com/cloudflare/cloudflare-typescript/commit/261b05cfab8cbd3327cc93d6189fe772df29f7d2))
* **api:** OpenAPI spec update via Stainless API ([30543cc](https://github.com/cloudflare/cloudflare-typescript/commit/30543cc0ac942383c08dc822b6d5ef958b177858))
* **api:** OpenAPI spec update via Stainless API ([d4b9acf](https://github.com/cloudflare/cloudflare-typescript/commit/d4b9acf51a9e4b7f5551fe41b29703dd09945a1d))
* **api:** OpenAPI spec update via Stainless API ([955e26d](https://github.com/cloudflare/cloudflare-typescript/commit/955e26d044e3004ae66a1e0e0f3d3b434885fb25))
* **api:** OpenAPI spec update via Stainless API ([9c63e1e](https://github.com/cloudflare/cloudflare-typescript/commit/9c63e1eeda5e541c3cf6aec2fa0a088a4e3d80d5))
* **api:** OpenAPI spec update via Stainless API ([a26c383](https://github.com/cloudflare/cloudflare-typescript/commit/a26c383cebe456b6daad62c814fcc7e718140c8a))
* **api:** OpenAPI spec update via Stainless API ([b4beaaa](https://github.com/cloudflare/cloudflare-typescript/commit/b4beaaa56aaaa35afae988e2e498f02cb0101cc7))
* **api:** OpenAPI spec update via Stainless API ([525d712](https://github.com/cloudflare/cloudflare-typescript/commit/525d712841dd7018895a5986672229c7a795ade7))
* **api:** OpenAPI spec update via Stainless API ([9e65e9d](https://github.com/cloudflare/cloudflare-typescript/commit/9e65e9d2100224ee65a5d959afe2a71b62f82910))
* **api:** OpenAPI spec update via Stainless API ([711401b](https://github.com/cloudflare/cloudflare-typescript/commit/711401bcc5cd50160908c4d8b547be59a931e60d))
* **api:** OpenAPI spec update via Stainless API ([c118189](https://github.com/cloudflare/cloudflare-typescript/commit/c1181894799d61af95529f766b9a61e72a5167f6))
* **api:** OpenAPI spec update via Stainless API ([353f942](https://github.com/cloudflare/cloudflare-typescript/commit/353f94278e955e8ae65ad81e298e9717b2c79ef9))
* **api:** OpenAPI spec update via Stainless API ([0d37b12](https://github.com/cloudflare/cloudflare-typescript/commit/0d37b1266f3ec3d623bba05c411187cae993ba53))
* **api:** OpenAPI spec update via Stainless API ([2e7dcf6](https://github.com/cloudflare/cloudflare-typescript/commit/2e7dcf6d8be9918cafb986fe0b6fbe6a57b15b39))
* **api:** OpenAPI spec update via Stainless API ([1d3ebf3](https://github.com/cloudflare/cloudflare-typescript/commit/1d3ebf3be8474ea5efe17c4b651c93500ed8174c))
* **api:** OpenAPI spec update via Stainless API ([4c0a565](https://github.com/cloudflare/cloudflare-typescript/commit/4c0a565fa9a31d249a07ca8f8e2612b361d1c274))
* **api:** OpenAPI spec update via Stainless API ([63c6486](https://github.com/cloudflare/cloudflare-typescript/commit/63c64863ffae971e7844b13c35ef9a7d0858adee))
* **api:** OpenAPI spec update via Stainless API ([ab1b318](https://github.com/cloudflare/cloudflare-typescript/commit/ab1b318c37d145277e2c658403f7cf843b73d684))
* **api:** OpenAPI spec update via Stainless API ([bf05316](https://github.com/cloudflare/cloudflare-typescript/commit/bf053165aefe9f3269597ea969dc01499e03f3bc))
* **api:** OpenAPI spec update via Stainless API ([a9f9ea5](https://github.com/cloudflare/cloudflare-typescript/commit/a9f9ea5cf2055fbca42fda71582026aeb593475c))
* **api:** OpenAPI spec update via Stainless API ([2488933](https://github.com/cloudflare/cloudflare-typescript/commit/2488933799f2e6729647a1339155faf19a468442))
* **api:** OpenAPI spec update via Stainless API ([58561cd](https://github.com/cloudflare/cloudflare-typescript/commit/58561cdac78b79610bad8324117e5cc2165e68c2))
* **api:** OpenAPI spec update via Stainless API ([00e1876](https://github.com/cloudflare/cloudflare-typescript/commit/00e187604ada7549aa02cf75478a4bde644b0b62))
* **api:** OpenAPI spec update via Stainless API ([3a87b32](https://github.com/cloudflare/cloudflare-typescript/commit/3a87b325a0e3e689bec1f57ae865b147c3d15c86))
* **api:** OpenAPI spec update via Stainless API ([dcbe765](https://github.com/cloudflare/cloudflare-typescript/commit/dcbe765237be787a8e5e08cc1a7f311e18e35d2c))
* **api:** OpenAPI spec update via Stainless API ([dc05cf9](https://github.com/cloudflare/cloudflare-typescript/commit/dc05cf987ce149f545e6e8b096551543abc776e1))
* **api:** OpenAPI spec update via Stainless API ([b3e2268](https://github.com/cloudflare/cloudflare-typescript/commit/b3e2268d961036a84d1330bf93e0ee9132fd5f25))
* **api:** OpenAPI spec update via Stainless API ([7e8b685](https://github.com/cloudflare/cloudflare-typescript/commit/7e8b6855bd58642ab7b9b8e5408f98b97b6a93be))
* **api:** OpenAPI spec update via Stainless API ([244b910](https://github.com/cloudflare/cloudflare-typescript/commit/244b9102311fcd10ef6ead55dbda94d5ffd4da57))
* **api:** OpenAPI spec update via Stainless API ([4c5cbf2](https://github.com/cloudflare/cloudflare-typescript/commit/4c5cbf2ac224fec6bdd6e72c7e2636dfd006f8ec))
* **api:** OpenAPI spec update via Stainless API ([9be00d7](https://github.com/cloudflare/cloudflare-typescript/commit/9be00d7b390b1516962975bdedeae4fb044b0375))
* **api:** OpenAPI spec update via Stainless API ([5a05065](https://github.com/cloudflare/cloudflare-typescript/commit/5a0506551d679df15e9616329ccb0131b460c706))
* **api:** OpenAPI spec update via Stainless API ([2944225](https://github.com/cloudflare/cloudflare-typescript/commit/294422534347f4680f8a2d899e5a579a44ff69b5))
* **api:** OpenAPI spec update via Stainless API ([640a59c](https://github.com/cloudflare/cloudflare-typescript/commit/640a59c07eb17e920745c2602d77388715a021a0))
* **api:** OpenAPI spec update via Stainless API ([cfc53cc](https://github.com/cloudflare/cloudflare-typescript/commit/cfc53cc6f9e5edf1003838584b864f91aaf46812))
* **api:** OpenAPI spec update via Stainless API ([c421609](https://github.com/cloudflare/cloudflare-typescript/commit/c4216097f6fa70d3e71a02910756b0e14e6d3089))
* **api:** OpenAPI spec update via Stainless API ([290b9d9](https://github.com/cloudflare/cloudflare-typescript/commit/290b9d9218b7ec31d9ee1ad1f35c1fe0eea183e8))
* **api:** OpenAPI spec update via Stainless API ([6a0e8a7](https://github.com/cloudflare/cloudflare-typescript/commit/6a0e8a78d86301ea8a3a8b836e1d826f8d88171a))
* **api:** OpenAPI spec update via Stainless API ([cfefb64](https://github.com/cloudflare/cloudflare-typescript/commit/cfefb64362af471a36c95dea68bd39a88e30b0e2))
* **api:** OpenAPI spec update via Stainless API ([ded23c0](https://github.com/cloudflare/cloudflare-typescript/commit/ded23c0c308e85da28cd234febaeff922ec842ab))
* **api:** OpenAPI spec update via Stainless API ([fe2bcd8](https://github.com/cloudflare/cloudflare-typescript/commit/fe2bcd8700fb963b54ff255c360bfb8e5f954f5e))
* **api:** OpenAPI spec update via Stainless API ([fbc49c7](https://github.com/cloudflare/cloudflare-typescript/commit/fbc49c7f25e27c3bfbc022db041ca98ad3442f1d))
* **api:** OpenAPI spec update via Stainless API ([32ed66e](https://github.com/cloudflare/cloudflare-typescript/commit/32ed66ec704cbbededb72470d1ffb1b18d63932d))
* **api:** OpenAPI spec update via Stainless API ([15e0c78](https://github.com/cloudflare/cloudflare-typescript/commit/15e0c7862298aad79ccb17eb86688cb0545746eb))
* **api:** OpenAPI spec update via Stainless API ([4daca11](https://github.com/cloudflare/cloudflare-typescript/commit/4daca113593d1ade1752c8c7f46c5ccf1c83947e))
* **api:** OpenAPI spec update via Stainless API ([49684be](https://github.com/cloudflare/cloudflare-typescript/commit/49684be458eef5d37e4a7c73c3822c4217692e2b))
* **api:** OpenAPI spec update via Stainless API ([54e290f](https://github.com/cloudflare/cloudflare-typescript/commit/54e290f4d614adf3d6140c0a4f7f18d04806c598))
* **api:** OpenAPI spec update via Stainless API ([2ac3ee3](https://github.com/cloudflare/cloudflare-typescript/commit/2ac3ee313c50bd89fabf09c5b7b4c6e2e3600f25))
* **api:** OpenAPI spec update via Stainless API ([3b7d98d](https://github.com/cloudflare/cloudflare-typescript/commit/3b7d98d06cfd6c30db240812d84d5c4532dbecd6))
* **api:** OpenAPI spec update via Stainless API ([2993841](https://github.com/cloudflare/cloudflare-typescript/commit/29938410feb3eaf254fec7e546448245c51bed53))
* **api:** OpenAPI spec update via Stainless API ([82a65ee](https://github.com/cloudflare/cloudflare-typescript/commit/82a65ee9507fb70394dde2bb470ac87287fef77c))
* **api:** OpenAPI spec update via Stainless API ([3d4ce96](https://github.com/cloudflare/cloudflare-typescript/commit/3d4ce964315200b93c87972650d34f1868d0cfd0))
* **api:** OpenAPI spec update via Stainless API ([f1998e8](https://github.com/cloudflare/cloudflare-typescript/commit/f1998e81d1a3c912c1be18c47e9ed2939ba85bbc))
* **api:** OpenAPI spec update via Stainless API ([30976da](https://github.com/cloudflare/cloudflare-typescript/commit/30976dafae6164ddd04520227356daf19ced915a))
* **api:** OpenAPI spec update via Stainless API ([7f785dd](https://github.com/cloudflare/cloudflare-typescript/commit/7f785dd4bafbb867ac9ab476efff8f3e9a248544))
* **api:** OpenAPI spec update via Stainless API ([97c38e9](https://github.com/cloudflare/cloudflare-typescript/commit/97c38e932bd34a69441b970c45fc2185c0faebe8))
* **api:** OpenAPI spec update via Stainless API ([110d063](https://github.com/cloudflare/cloudflare-typescript/commit/110d063456fc654caa63ff7dc3b631abd30f3211))
* **api:** OpenAPI spec update via Stainless API ([057dd94](https://github.com/cloudflare/cloudflare-typescript/commit/057dd94dd7c92d6bcd1c8c874a762960984355a9))
* **api:** OpenAPI spec update via Stainless API ([262ac9c](https://github.com/cloudflare/cloudflare-typescript/commit/262ac9c2d896cacf37f819be53b920c45c15701d))
* **api:** OpenAPI spec update via Stainless API ([2fab531](https://github.com/cloudflare/cloudflare-typescript/commit/2fab5310fd6448de7932d7905078b1f75080e8d7))
* **api:** OpenAPI spec update via Stainless API ([b58dec8](https://github.com/cloudflare/cloudflare-typescript/commit/b58dec801d6fcd773dca0bfac9ccf4f9f1d2cc43))
* **api:** OpenAPI spec update via Stainless API ([79bda79](https://github.com/cloudflare/cloudflare-typescript/commit/79bda798d85ce52e92c60a450dec22d0783b427e))
* **api:** OpenAPI spec update via Stainless API ([eef6b58](https://github.com/cloudflare/cloudflare-typescript/commit/eef6b58140df54397ff986add325bd754fe93add))
* **api:** OpenAPI spec update via Stainless API ([e419ee2](https://github.com/cloudflare/cloudflare-typescript/commit/e419ee20c6df11c257b2d79fd37a7749a74c9719))
* **api:** OpenAPI spec update via Stainless API ([e1bcaa7](https://github.com/cloudflare/cloudflare-typescript/commit/e1bcaa77d3b6326e391e74215c30a2aae01a1155))
* **api:** OpenAPI spec update via Stainless API ([24cc279](https://github.com/cloudflare/cloudflare-typescript/commit/24cc2790e646f22fe20873aa3c5c4f2757f35d49))
* **api:** OpenAPI spec update via Stainless API ([c25304a](https://github.com/cloudflare/cloudflare-typescript/commit/c25304a65edf9cf1a82c8ee1a2376100d53c1d64))
* **api:** OpenAPI spec update via Stainless API ([3dbc28d](https://github.com/cloudflare/cloudflare-typescript/commit/3dbc28dabae19754f3d30109275881762c6ae052))
* **api:** OpenAPI spec update via Stainless API ([74b94ea](https://github.com/cloudflare/cloudflare-typescript/commit/74b94eac806e0b9ccb2a6c43b507caad6e1d6612))
* **api:** OpenAPI spec update via Stainless API ([a0b1948](https://github.com/cloudflare/cloudflare-typescript/commit/a0b19489af8b6fde68169c1212a0214e71dd79ad))
* **api:** OpenAPI spec update via Stainless API ([fdfca12](https://github.com/cloudflare/cloudflare-typescript/commit/fdfca126387104ced67338020a2206cae6740bef))
* **api:** OpenAPI spec update via Stainless API ([45a6bf6](https://github.com/cloudflare/cloudflare-typescript/commit/45a6bf66ae7ccd98f2b452fddb66383e334e11f6))
* **api:** OpenAPI spec update via Stainless API ([1917167](https://github.com/cloudflare/cloudflare-typescript/commit/1917167c4459a7e97c5e742e86c359cfb9511026))
* **api:** OpenAPI spec update via Stainless API ([29a48c1](https://github.com/cloudflare/cloudflare-typescript/commit/29a48c132ce0892f88bd1213452a2e2291d9913d))
* **api:** OpenAPI spec update via Stainless API ([e0523c6](https://github.com/cloudflare/cloudflare-typescript/commit/e0523c608681b3e97b577874561123a3de317af3))
* **api:** OpenAPI spec update via Stainless API ([7f497de](https://github.com/cloudflare/cloudflare-typescript/commit/7f497defc1c4a9d8f8b26ccba639704024a8d0cd))
* **api:** OpenAPI spec update via Stainless API ([6f8d7d9](https://github.com/cloudflare/cloudflare-typescript/commit/6f8d7d9689abeb6a4a12c4425b4637a2f106cf75))
* **api:** OpenAPI spec update via Stainless API ([6e14c33](https://github.com/cloudflare/cloudflare-typescript/commit/6e14c331b4a9609e253476e190275c4fc3cbb3f5))
* **api:** OpenAPI spec update via Stainless API ([07184d6](https://github.com/cloudflare/cloudflare-typescript/commit/07184d688bd785c35bc0f880ea0bb9760b6f9eab))
* **api:** OpenAPI spec update via Stainless API ([5de8a67](https://github.com/cloudflare/cloudflare-typescript/commit/5de8a678e06ac025aed6d9b2f9b0d1d1376c85f8))
* **api:** OpenAPI spec update via Stainless API ([f8e9597](https://github.com/cloudflare/cloudflare-typescript/commit/f8e959764b14aa4dbf48a1c39a5eb8315966dc90))
* **api:** OpenAPI spec update via Stainless API ([7351200](https://github.com/cloudflare/cloudflare-typescript/commit/73512001cab3dc597caeff3245f81aa5d96d4586))
* **api:** OpenAPI spec update via Stainless API ([a9cf612](https://github.com/cloudflare/cloudflare-typescript/commit/a9cf612aefa4043e43d77ca8605959ec0a037375))
* **api:** OpenAPI spec update via Stainless API ([43d2e4f](https://github.com/cloudflare/cloudflare-typescript/commit/43d2e4fb594e6fff53270863c4dcb839f8d25b01))
* **api:** OpenAPI spec update via Stainless API ([bbad6ce](https://github.com/cloudflare/cloudflare-typescript/commit/bbad6cecec1a4eab79f4c3cc58025f7b0e0fe91b))
* **api:** OpenAPI spec update via Stainless API ([63cf6d9](https://github.com/cloudflare/cloudflare-typescript/commit/63cf6d9af048ac97951c3e1280fad2e06ddc196a))
* **api:** OpenAPI spec update via Stainless API ([6e30499](https://github.com/cloudflare/cloudflare-typescript/commit/6e30499323636feb21738b963b0f8648929909e4))
* **api:** OpenAPI spec update via Stainless API ([c0c6e36](https://github.com/cloudflare/cloudflare-typescript/commit/c0c6e3622519f2989e88369d7c11d0e0e467bf5c))
* **api:** OpenAPI spec update via Stainless API ([70979ba](https://github.com/cloudflare/cloudflare-typescript/commit/70979baa1f7f09d5c74cc3e5daeb055a0599830f))
* **api:** OpenAPI spec update via Stainless API ([6b38e89](https://github.com/cloudflare/cloudflare-typescript/commit/6b38e8951ab64c7926a4b689e8b967ba08a91418))
* **api:** OpenAPI spec update via Stainless API ([2a21249](https://github.com/cloudflare/cloudflare-typescript/commit/2a212495203994b53ee9794e58c6dd8da4df14b7))
* **api:** OpenAPI spec update via Stainless API ([b8b4550](https://github.com/cloudflare/cloudflare-typescript/commit/b8b45503063c4c0b4ea084956b1a912d6dbd8859))
* **api:** OpenAPI spec update via Stainless API ([c1cfb65](https://github.com/cloudflare/cloudflare-typescript/commit/c1cfb65420fbf1862983ee1c7bb9286178701344))
* **api:** OpenAPI spec update via Stainless API ([80f71c9](https://github.com/cloudflare/cloudflare-typescript/commit/80f71c987b6f08a3ef14288e1b3817b5b232cfc5))
* **api:** OpenAPI spec update via Stainless API ([a0249bb](https://github.com/cloudflare/cloudflare-typescript/commit/a0249bbcd8c056b2dd54fb03c1e5473379c7c49c))
* **api:** OpenAPI spec update via Stainless API ([9efe8d2](https://github.com/cloudflare/cloudflare-typescript/commit/9efe8d20c8a612c43ff1a3c3450a2af57aed73f1))
* **api:** OpenAPI spec update via Stainless API ([519406c](https://github.com/cloudflare/cloudflare-typescript/commit/519406c75a1ee5589595c667409776f9e0f02e31))
* **api:** OpenAPI spec update via Stainless API ([f43e66f](https://github.com/cloudflare/cloudflare-typescript/commit/f43e66f8b46be3b7064b10a956a85c78b72d13cd))
* **api:** OpenAPI spec update via Stainless API ([9cedbaf](https://github.com/cloudflare/cloudflare-typescript/commit/9cedbaf7465dfd31e0417b5f9094b876ea089b15))
* **api:** OpenAPI spec update via Stainless API ([d2981a5](https://github.com/cloudflare/cloudflare-typescript/commit/d2981a5893fcd4da6d67b5d6aa945d2525043224))
* **api:** OpenAPI spec update via Stainless API ([8e2fa81](https://github.com/cloudflare/cloudflare-typescript/commit/8e2fa81479645417966c2ff8fb4c6ba69a4dcb23))
* **api:** OpenAPI spec update via Stainless API ([6bfa8f8](https://github.com/cloudflare/cloudflare-typescript/commit/6bfa8f8ded51489e98ca3d3faaf9d6fe9520da94))
* **api:** OpenAPI spec update via Stainless API ([7f690b8](https://github.com/cloudflare/cloudflare-typescript/commit/7f690b8e6bdaf296d97a958d86ccce5a04b534c5))
* **api:** OpenAPI spec update via Stainless API ([d214e9c](https://github.com/cloudflare/cloudflare-typescript/commit/d214e9c1bb045677a28f95c01fce40daf52325a7))
* **api:** OpenAPI spec update via Stainless API ([218ef6f](https://github.com/cloudflare/cloudflare-typescript/commit/218ef6f14c8048c67e43d728ae1f852d6e2b500f))
* **api:** OpenAPI spec update via Stainless API ([c81f4e6](https://github.com/cloudflare/cloudflare-typescript/commit/c81f4e61a4ce606b91339ee5891f69f303fbd248))
* **api:** OpenAPI spec update via Stainless API ([e6062c8](https://github.com/cloudflare/cloudflare-typescript/commit/e6062c8d7b7ed03a6f3ac9762487fd7b0d90232d))
* **api:** OpenAPI spec update via Stainless API ([4830570](https://github.com/cloudflare/cloudflare-typescript/commit/483057022d587a3df2c8cda376f2f336b4e904d5))
* **api:** OpenAPI spec update via Stainless API ([3178e78](https://github.com/cloudflare/cloudflare-typescript/commit/3178e78927a2a05bf8a742921fde9c8089efc84f))
* **api:** OpenAPI spec update via Stainless API ([08dc3ea](https://github.com/cloudflare/cloudflare-typescript/commit/08dc3eac082864fe0bcb732a596eb3e5d62efa82))
* **api:** OpenAPI spec update via Stainless API ([bc5fdf9](https://github.com/cloudflare/cloudflare-typescript/commit/bc5fdf98929b8ae59d5ed4c802bf4b0c8ff2c721))
* **api:** OpenAPI spec update via Stainless API ([d44c32f](https://github.com/cloudflare/cloudflare-typescript/commit/d44c32f7b270723db98a2e9ce3b63e16e0ae7e6f))
* **api:** OpenAPI spec update via Stainless API ([15ad856](https://github.com/cloudflare/cloudflare-typescript/commit/15ad85698125bcf6f7a28b6488d310255804a361))
* **api:** OpenAPI spec update via Stainless API ([8f3bd8f](https://github.com/cloudflare/cloudflare-typescript/commit/8f3bd8f43fe2be3b3ef57ce4171a908ae1c2077d))
* **api:** OpenAPI spec update via Stainless API ([44c25f8](https://github.com/cloudflare/cloudflare-typescript/commit/44c25f8cd73bc50ddc8543c9b68109a1715d6da1))
* **api:** OpenAPI spec update via Stainless API ([e09366a](https://github.com/cloudflare/cloudflare-typescript/commit/e09366ae83b0055d9c458b92e9a78867748132d5))
* **api:** OpenAPI spec update via Stainless API ([3473cfb](https://github.com/cloudflare/cloudflare-typescript/commit/3473cfb48c05b77566ffe0e0dbe4b1e4969a4cf4))
* **api:** OpenAPI spec update via Stainless API ([7a02146](https://github.com/cloudflare/cloudflare-typescript/commit/7a02146e9a19da833f0bfe957f01af251d02ce8c))
* **api:** OpenAPI spec update via Stainless API ([1fb0af5](https://github.com/cloudflare/cloudflare-typescript/commit/1fb0af51c490053a1ebafbe6f868581448768715))
* **api:** OpenAPI spec update via Stainless API ([d03a1b9](https://github.com/cloudflare/cloudflare-typescript/commit/d03a1b9d9298deee2581683c5c1abd37b325c659))
* **api:** OpenAPI spec update via Stainless API ([0363a58](https://github.com/cloudflare/cloudflare-typescript/commit/0363a58181d40ea1b490420dcbaffd95055c4923))
* **api:** OpenAPI spec update via Stainless API ([31e6cdf](https://github.com/cloudflare/cloudflare-typescript/commit/31e6cdffbfa6d66a7e5ba189adc17c3417a2de1c))
* **api:** OpenAPI spec update via Stainless API ([cca1066](https://github.com/cloudflare/cloudflare-typescript/commit/cca10667443c1182ab50651251ed6e1d5ab048c2))
* **api:** OpenAPI spec update via Stainless API ([df7d05d](https://github.com/cloudflare/cloudflare-typescript/commit/df7d05d6894b6536968d0faa413159d766230c23))
* **api:** OpenAPI spec update via Stainless API ([c79ac01](https://github.com/cloudflare/cloudflare-typescript/commit/c79ac01b191acd05c6811304fbb839cd44ca2759))
* **api:** OpenAPI spec update via Stainless API ([0c4d540](https://github.com/cloudflare/cloudflare-typescript/commit/0c4d5409804ac89c1c2e346a6cd6765fd3a499df))
* **api:** OpenAPI spec update via Stainless API ([b3e252c](https://github.com/cloudflare/cloudflare-typescript/commit/b3e252ca485efecd07dd6007a1f4c260fd6e64c7))
* **api:** OpenAPI spec update via Stainless API ([b2b23ba](https://github.com/cloudflare/cloudflare-typescript/commit/b2b23ba54a1d2590b31ff81ac80c9e0f502968d5))
* **api:** OpenAPI spec update via Stainless API ([f07cf85](https://github.com/cloudflare/cloudflare-typescript/commit/f07cf85f52e563de22129d331d6a98e3a3a026a9))
* **api:** OpenAPI spec update via Stainless API ([f607e3a](https://github.com/cloudflare/cloudflare-typescript/commit/f607e3aedc7d553fd374288aba359c6a3b6539d6))
* **api:** OpenAPI spec update via Stainless API ([b15afc2](https://github.com/cloudflare/cloudflare-typescript/commit/b15afc23068d1330339f1669fb75254b3ecf1349))
* **api:** OpenAPI spec update via Stainless API ([40c38ce](https://github.com/cloudflare/cloudflare-typescript/commit/40c38ce8f196a0356ab08d1f46485658d195c761))
* **api:** OpenAPI spec update via Stainless API ([560e059](https://github.com/cloudflare/cloudflare-typescript/commit/560e0591659e434a103b8ed4b1ac415610858d36))
* **api:** OpenAPI spec update via Stainless API ([6b18a98](https://github.com/cloudflare/cloudflare-typescript/commit/6b18a984bae1fae3a105ca2768ac37e6a6cb530d))
* **api:** OpenAPI spec update via Stainless API ([b485b46](https://github.com/cloudflare/cloudflare-typescript/commit/b485b46a6332aa77128f2c23cfeb3d6f47522c60))
* **api:** OpenAPI spec update via Stainless API ([239eef1](https://github.com/cloudflare/cloudflare-typescript/commit/239eef11a7779f4e542644f4a1457b58f2a2680d))
* **api:** OpenAPI spec update via Stainless API ([d2bd838](https://github.com/cloudflare/cloudflare-typescript/commit/d2bd838fe2f21ee406794b6e425297be14dd882b))
* **api:** OpenAPI spec update via Stainless API ([72d8e80](https://github.com/cloudflare/cloudflare-typescript/commit/72d8e8058266a244b730f30b84d3c037e608cc8d))
* **api:** OpenAPI spec update via Stainless API ([#1104](https://github.com/cloudflare/cloudflare-typescript/issues/1104)) ([1fbf180](https://github.com/cloudflare/cloudflare-typescript/commit/1fbf180b629a6f77231f3a6e3221e090763fedcf))
* **api:** OpenAPI spec update via Stainless API ([#1106](https://github.com/cloudflare/cloudflare-typescript/issues/1106)) ([245e176](https://github.com/cloudflare/cloudflare-typescript/commit/245e17611981c3ece99f797ca0820daa3882a8b0))
* **api:** OpenAPI spec update via Stainless API ([#1107](https://github.com/cloudflare/cloudflare-typescript/issues/1107)) ([6844aa9](https://github.com/cloudflare/cloudflare-typescript/commit/6844aa994a662df335bb045b488f95a9ddd3e5f7))
* **api:** OpenAPI spec update via Stainless API ([#1108](https://github.com/cloudflare/cloudflare-typescript/issues/1108)) ([12aa81a](https://github.com/cloudflare/cloudflare-typescript/commit/12aa81a8f086e4279f9466a3fbd1c3f768b921aa))
* **api:** OpenAPI spec update via Stainless API ([#1109](https://github.com/cloudflare/cloudflare-typescript/issues/1109)) ([47ed8a4](https://github.com/cloudflare/cloudflare-typescript/commit/47ed8a42e0cdd63c4c41fe9028dbd6e539bb688e))
* **api:** OpenAPI spec update via Stainless API ([#1111](https://github.com/cloudflare/cloudflare-typescript/issues/1111)) ([305276c](https://github.com/cloudflare/cloudflare-typescript/commit/305276ccf881383e2863582adc4ffc7999f6625e))
* **api:** OpenAPI spec update via Stainless API ([#1112](https://github.com/cloudflare/cloudflare-typescript/issues/1112)) ([6ac1038](https://github.com/cloudflare/cloudflare-typescript/commit/6ac1038fc5411656a7a55af7bb098fbc838eadc1))
* **api:** OpenAPI spec update via Stainless API ([#1113](https://github.com/cloudflare/cloudflare-typescript/issues/1113)) ([dd86e35](https://github.com/cloudflare/cloudflare-typescript/commit/dd86e3549091705464ee8c8a8f4035ad33847156))
* **api:** OpenAPI spec update via Stainless API ([#1115](https://github.com/cloudflare/cloudflare-typescript/issues/1115)) ([0e0f1ce](https://github.com/cloudflare/cloudflare-typescript/commit/0e0f1ce25a80212ef42f3955b178416638169850))
* **api:** OpenAPI spec update via Stainless API ([#1116](https://github.com/cloudflare/cloudflare-typescript/issues/1116)) ([bc291ee](https://github.com/cloudflare/cloudflare-typescript/commit/bc291eecf0599b64c8f732155ffe09fbac803292))
* **api:** OpenAPI spec update via Stainless API ([#1117](https://github.com/cloudflare/cloudflare-typescript/issues/1117)) ([508eb0a](https://github.com/cloudflare/cloudflare-typescript/commit/508eb0a5c569418b4c466f7b5e4e1fbc5c3eb23f))
* **api:** OpenAPI spec update via Stainless API ([#1118](https://github.com/cloudflare/cloudflare-typescript/issues/1118)) ([52b1f90](https://github.com/cloudflare/cloudflare-typescript/commit/52b1f90117c8b04709b4e290325ec97d83d927bd))
* **api:** OpenAPI spec update via Stainless API ([#1119](https://github.com/cloudflare/cloudflare-typescript/issues/1119)) ([f966feb](https://github.com/cloudflare/cloudflare-typescript/commit/f966febe66df66267ee83d96bfbb88cd7cbc31a9))
* **api:** OpenAPI spec update via Stainless API ([#1120](https://github.com/cloudflare/cloudflare-typescript/issues/1120)) ([7510e16](https://github.com/cloudflare/cloudflare-typescript/commit/7510e16c2fad826951e2b4b7f62d4989c9a7af92))
* **api:** OpenAPI spec update via Stainless API ([#1121](https://github.com/cloudflare/cloudflare-typescript/issues/1121)) ([94c7811](https://github.com/cloudflare/cloudflare-typescript/commit/94c781112187a40ecf2bc32324e01bd36fbd5452))
* **api:** OpenAPI spec update via Stainless API ([#1124](https://github.com/cloudflare/cloudflare-typescript/issues/1124)) ([27361f9](https://github.com/cloudflare/cloudflare-typescript/commit/27361f9284c8a9abfe56d1dd68dc9ba5571c0e96))
* **api:** OpenAPI spec update via Stainless API ([#1125](https://github.com/cloudflare/cloudflare-typescript/issues/1125)) ([d9b86bb](https://github.com/cloudflare/cloudflare-typescript/commit/d9b86bb76cd5e5896dbe31a7e5c935d1c4d3745a))
* **api:** OpenAPI spec update via Stainless API ([#1126](https://github.com/cloudflare/cloudflare-typescript/issues/1126)) ([cb67a50](https://github.com/cloudflare/cloudflare-typescript/commit/cb67a5093e1148955f69f87519a9881fdcae0ff3))
* **api:** OpenAPI spec update via Stainless API ([#1127](https://github.com/cloudflare/cloudflare-typescript/issues/1127)) ([fae4646](https://github.com/cloudflare/cloudflare-typescript/commit/fae4646b71b1ff3acfe527ea0830b0e5c741a920))
* **api:** OpenAPI spec update via Stainless API ([#1128](https://github.com/cloudflare/cloudflare-typescript/issues/1128)) ([f5ba973](https://github.com/cloudflare/cloudflare-typescript/commit/f5ba973cf7a0f5ae66376fd0dbe17f5fcdc96af3))
* **api:** OpenAPI spec update via Stainless API ([#1129](https://github.com/cloudflare/cloudflare-typescript/issues/1129)) ([e70cf6c](https://github.com/cloudflare/cloudflare-typescript/commit/e70cf6c866ab5ce5c0e048a68d57727cd85ce5c4))
* **api:** OpenAPI spec update via Stainless API ([#1134](https://github.com/cloudflare/cloudflare-typescript/issues/1134)) ([1a7e407](https://github.com/cloudflare/cloudflare-typescript/commit/1a7e407d33e51d0c534d78c9e40182e8ed49038a))
* **api:** OpenAPI spec update via Stainless API ([#1135](https://github.com/cloudflare/cloudflare-typescript/issues/1135)) ([c3fca86](https://github.com/cloudflare/cloudflare-typescript/commit/c3fca868bebc8c69ba4be011e6cd15ef61c3c971))
* **api:** OpenAPI spec update via Stainless API ([#1136](https://github.com/cloudflare/cloudflare-typescript/issues/1136)) ([b3df3a1](https://github.com/cloudflare/cloudflare-typescript/commit/b3df3a1789e5f7db10b788c473ea2549b16b83a8))
* **api:** OpenAPI spec update via Stainless API ([#1137](https://github.com/cloudflare/cloudflare-typescript/issues/1137)) ([e981bff](https://github.com/cloudflare/cloudflare-typescript/commit/e981bffdc57b212ff96850ae0100df8e9888067d))
* **api:** OpenAPI spec update via Stainless API ([#1138](https://github.com/cloudflare/cloudflare-typescript/issues/1138)) ([4ca6777](https://github.com/cloudflare/cloudflare-typescript/commit/4ca6777a24cba09b13af3dc20cedbe3a69dfeea1))
* **api:** OpenAPI spec update via Stainless API ([#1140](https://github.com/cloudflare/cloudflare-typescript/issues/1140)) ([efc06ae](https://github.com/cloudflare/cloudflare-typescript/commit/efc06aeefc7178aee06f977876b608eebe246452))
* **api:** OpenAPI spec update via Stainless API ([#1141](https://github.com/cloudflare/cloudflare-typescript/issues/1141)) ([72020d7](https://github.com/cloudflare/cloudflare-typescript/commit/72020d71553f30988fb546f5baf6699bb9f28809))
* **api:** OpenAPI spec update via Stainless API ([#1142](https://github.com/cloudflare/cloudflare-typescript/issues/1142)) ([ba78b58](https://github.com/cloudflare/cloudflare-typescript/commit/ba78b58e52019c791c17ac5862bbfb7bbc4d9bfd))
* **api:** OpenAPI spec update via Stainless API ([#1143](https://github.com/cloudflare/cloudflare-typescript/issues/1143)) ([6af459d](https://github.com/cloudflare/cloudflare-typescript/commit/6af459d7efcfb437d3b6d3e50048edb9be02089c))
* **api:** update via SDK Studio ([5e51ad5](https://github.com/cloudflare/cloudflare-typescript/commit/5e51ad5b6b93e9020896312568c85bacc27b6f30))
* **api:** update via SDK Studio ([e40c273](https://github.com/cloudflare/cloudflare-typescript/commit/e40c273feff2c88e45b8443dc0990d0e3cff35e6))
* **api:** update via SDK Studio ([2bed68c](https://github.com/cloudflare/cloudflare-typescript/commit/2bed68ced21b76f9d6900da259261893fcdc662d))
* **api:** update via SDK Studio ([#1103](https://github.com/cloudflare/cloudflare-typescript/issues/1103)) ([d187a0f](https://github.com/cloudflare/cloudflare-typescript/commit/d187a0f433606911e0166ebdff9d8a6258fc315d))
* **api:** update via SDK Studio ([#1110](https://github.com/cloudflare/cloudflare-typescript/issues/1110)) ([a47fdf3](https://github.com/cloudflare/cloudflare-typescript/commit/a47fdf352bef178a25f80b39cc883cd2fef1c35a))
* **api:** update via SDK Studio ([#1114](https://github.com/cloudflare/cloudflare-typescript/issues/1114)) ([d82bec5](https://github.com/cloudflare/cloudflare-typescript/commit/d82bec535e1047c282d90095408314fdf2cd355c))
* **api:** update via SDK Studio ([#1130](https://github.com/cloudflare/cloudflare-typescript/issues/1130)) ([04a0998](https://github.com/cloudflare/cloudflare-typescript/commit/04a0998db89b32d064603fd079d0aa6ac7c79c7e))
* **api:** update via SDK Studio ([#1131](https://github.com/cloudflare/cloudflare-typescript/issues/1131)) ([ca651fc](https://github.com/cloudflare/cloudflare-typescript/commit/ca651fccbb75558512cce645105ae4c0c830fbb6))
* **api:** update via SDK Studio ([#1132](https://github.com/cloudflare/cloudflare-typescript/issues/1132)) ([d2ca1c0](https://github.com/cloudflare/cloudflare-typescript/commit/d2ca1c0a123bdbb4b284442cb272a894156689a3))
* **api:** update via SDK Studio ([#1133](https://github.com/cloudflare/cloudflare-typescript/issues/1133)) ([c375f60](https://github.com/cloudflare/cloudflare-typescript/commit/c375f60f99e667aec8e6f3543b791fa4a42e1390))
* **api:** update via SDK Studio ([#1139](https://github.com/cloudflare/cloudflare-typescript/issues/1139)) ([8d4a97f](https://github.com/cloudflare/cloudflare-typescript/commit/8d4a97fd5312523b833063b6f8d797116a08b6d1))

## 3.4.0 (2024-06-19)

Full Changelog: [v3.3.0...v3.4.0](https://github.com/cloudflare/cloudflare-typescript/compare/v3.3.0...v3.4.0)

### Features

* **api:** OpenAPI spec update via Stainless API ([#1000](https://github.com/cloudflare/cloudflare-typescript/issues/1000)) ([893b2b7](https://github.com/cloudflare/cloudflare-typescript/commit/893b2b78fc5c3a60dd9be30ec8bea86bfa75f9cf))
* **api:** OpenAPI spec update via Stainless API ([#1001](https://github.com/cloudflare/cloudflare-typescript/issues/1001)) ([5eba581](https://github.com/cloudflare/cloudflare-typescript/commit/5eba581f8230c03a72f76eef9ebff71380497568))
* **api:** OpenAPI spec update via Stainless API ([#1002](https://github.com/cloudflare/cloudflare-typescript/issues/1002)) ([3ef9c67](https://github.com/cloudflare/cloudflare-typescript/commit/3ef9c676471c62fcca8190a9d64ccebb177acaee))
* **api:** OpenAPI spec update via Stainless API ([#1003](https://github.com/cloudflare/cloudflare-typescript/issues/1003)) ([1ac908a](https://github.com/cloudflare/cloudflare-typescript/commit/1ac908a59fe35cdf707f687f197e9111d1afdf7c))
* **api:** OpenAPI spec update via Stainless API ([#1004](https://github.com/cloudflare/cloudflare-typescript/issues/1004)) ([ff7a416](https://github.com/cloudflare/cloudflare-typescript/commit/ff7a4167ff88d0788ba7752774d660ab3778f5d2))
* **api:** OpenAPI spec update via Stainless API ([#1005](https://github.com/cloudflare/cloudflare-typescript/issues/1005)) ([b82d6ae](https://github.com/cloudflare/cloudflare-typescript/commit/b82d6ae24402b6e016d12079bf082e961c323791))
* **api:** OpenAPI spec update via Stainless API ([#1006](https://github.com/cloudflare/cloudflare-typescript/issues/1006)) ([6f2f303](https://github.com/cloudflare/cloudflare-typescript/commit/6f2f303bccb433c2cafdcb4ec70b58390a43097c))
* **api:** OpenAPI spec update via Stainless API ([#1007](https://github.com/cloudflare/cloudflare-typescript/issues/1007)) ([a775136](https://github.com/cloudflare/cloudflare-typescript/commit/a77513608e436350e2ba0ee6fa6196ed541fa2a0))
* **api:** OpenAPI spec update via Stainless API ([#1008](https://github.com/cloudflare/cloudflare-typescript/issues/1008)) ([78c1f6d](https://github.com/cloudflare/cloudflare-typescript/commit/78c1f6d4702a11a197a131c0f09e59ba9b985632))
* **api:** OpenAPI spec update via Stainless API ([#1009](https://github.com/cloudflare/cloudflare-typescript/issues/1009)) ([1aa8f65](https://github.com/cloudflare/cloudflare-typescript/commit/1aa8f65064134ee0a67488b945af33789b9320e4))
* **api:** OpenAPI spec update via Stainless API ([#1010](https://github.com/cloudflare/cloudflare-typescript/issues/1010)) ([287efbf](https://github.com/cloudflare/cloudflare-typescript/commit/287efbfde87de2a12019b8e22e42e6a14ab46a68))
* **api:** OpenAPI spec update via Stainless API ([#1011](https://github.com/cloudflare/cloudflare-typescript/issues/1011)) ([bd68536](https://github.com/cloudflare/cloudflare-typescript/commit/bd685366786f815bb9da4d26286ae8be81f9391c))
* **api:** OpenAPI spec update via Stainless API ([#1012](https://github.com/cloudflare/cloudflare-typescript/issues/1012)) ([80301ca](https://github.com/cloudflare/cloudflare-typescript/commit/80301ca8a9aac1be08b7ba8e4439ad64a730dccf))
* **api:** OpenAPI spec update via Stainless API ([#1013](https://github.com/cloudflare/cloudflare-typescript/issues/1013)) ([a2b6200](https://github.com/cloudflare/cloudflare-typescript/commit/a2b6200f4ea84c23913282875514379e1c5f8b8b))
* **api:** OpenAPI spec update via Stainless API ([#1014](https://github.com/cloudflare/cloudflare-typescript/issues/1014)) ([34d5a40](https://github.com/cloudflare/cloudflare-typescript/commit/34d5a40f8245a6dcdf828299ae06629a69e5dcf8))
* **api:** OpenAPI spec update via Stainless API ([#1015](https://github.com/cloudflare/cloudflare-typescript/issues/1015)) ([ee32177](https://github.com/cloudflare/cloudflare-typescript/commit/ee32177af8937651d0b3a0dfb867113503bc0e08))
* **api:** OpenAPI spec update via Stainless API ([#1016](https://github.com/cloudflare/cloudflare-typescript/issues/1016)) ([e0cc0ec](https://github.com/cloudflare/cloudflare-typescript/commit/e0cc0ec0c523268fc5f3b092ffc1f2cd6d56c045))
* **api:** OpenAPI spec update via Stainless API ([#973](https://github.com/cloudflare/cloudflare-typescript/issues/973)) ([798a342](https://github.com/cloudflare/cloudflare-typescript/commit/798a3421c614733b6378c9ed5c0aff40cc134579))
* **api:** OpenAPI spec update via Stainless API ([#975](https://github.com/cloudflare/cloudflare-typescript/issues/975)) ([b6da688](https://github.com/cloudflare/cloudflare-typescript/commit/b6da688099f86e9e254456be9e0ba7e99f18d1f7))
* **api:** OpenAPI spec update via Stainless API ([#976](https://github.com/cloudflare/cloudflare-typescript/issues/976)) ([ea4cfc2](https://github.com/cloudflare/cloudflare-typescript/commit/ea4cfc259055e0b2cf00fadc9bed00df38c41542))
* **api:** OpenAPI spec update via Stainless API ([#977](https://github.com/cloudflare/cloudflare-typescript/issues/977)) ([9a723ce](https://github.com/cloudflare/cloudflare-typescript/commit/9a723ce1ed9f94146df96f82541c61ca458f8736))
* **api:** OpenAPI spec update via Stainless API ([#978](https://github.com/cloudflare/cloudflare-typescript/issues/978)) ([a5d1c32](https://github.com/cloudflare/cloudflare-typescript/commit/a5d1c324a2243f3dc4353d8fcea0eeeea1dff91a))
* **api:** OpenAPI spec update via Stainless API ([#979](https://github.com/cloudflare/cloudflare-typescript/issues/979)) ([d52fc46](https://github.com/cloudflare/cloudflare-typescript/commit/d52fc46e568135a9e98075e9bdd96ac8ea09bf44))
* **api:** OpenAPI spec update via Stainless API ([#980](https://github.com/cloudflare/cloudflare-typescript/issues/980)) ([f60c725](https://github.com/cloudflare/cloudflare-typescript/commit/f60c725b016d792559edb57f9c105d9a11de2ee5))
* **api:** OpenAPI spec update via Stainless API ([#981](https://github.com/cloudflare/cloudflare-typescript/issues/981)) ([72a11c5](https://github.com/cloudflare/cloudflare-typescript/commit/72a11c5cd6baba1727c6ae51ef9c7197983ce5aa))
* **api:** OpenAPI spec update via Stainless API ([#982](https://github.com/cloudflare/cloudflare-typescript/issues/982)) ([bfc9b67](https://github.com/cloudflare/cloudflare-typescript/commit/bfc9b67a93f2c186f1c26066ca9de347f5e24644))
* **api:** OpenAPI spec update via Stainless API ([#983](https://github.com/cloudflare/cloudflare-typescript/issues/983)) ([f192768](https://github.com/cloudflare/cloudflare-typescript/commit/f1927684a0c49bd02b678b914d6dc0a2851c536a))
* **api:** OpenAPI spec update via Stainless API ([#984](https://github.com/cloudflare/cloudflare-typescript/issues/984)) ([9dadb45](https://github.com/cloudflare/cloudflare-typescript/commit/9dadb45a7109e926770d45c9df18052864988b84))
* **api:** OpenAPI spec update via Stainless API ([#985](https://github.com/cloudflare/cloudflare-typescript/issues/985)) ([8615203](https://github.com/cloudflare/cloudflare-typescript/commit/8615203bea1924224bcdfee3cd44f4857b005d17))
* **api:** OpenAPI spec update via Stainless API ([#986](https://github.com/cloudflare/cloudflare-typescript/issues/986)) ([ac9c2b0](https://github.com/cloudflare/cloudflare-typescript/commit/ac9c2b056ea9dc79d47d7f8a86d80c8530f8003e))
* **api:** OpenAPI spec update via Stainless API ([#987](https://github.com/cloudflare/cloudflare-typescript/issues/987)) ([a1c7011](https://github.com/cloudflare/cloudflare-typescript/commit/a1c7011daf924dea782692624f4b9e49c0ae5472))
* **api:** OpenAPI spec update via Stainless API ([#988](https://github.com/cloudflare/cloudflare-typescript/issues/988)) ([1249608](https://github.com/cloudflare/cloudflare-typescript/commit/1249608f9b044048a9c0c75a7b2786b50d30cf94))
* **api:** OpenAPI spec update via Stainless API ([#989](https://github.com/cloudflare/cloudflare-typescript/issues/989)) ([15d17f4](https://github.com/cloudflare/cloudflare-typescript/commit/15d17f494c6662513e07d4bec41c4370f1bc75a5))
* **api:** OpenAPI spec update via Stainless API ([#990](https://github.com/cloudflare/cloudflare-typescript/issues/990)) ([9320192](https://github.com/cloudflare/cloudflare-typescript/commit/9320192668997945ffd09a6211cddca799bc8721))
* **api:** OpenAPI spec update via Stainless API ([#991](https://github.com/cloudflare/cloudflare-typescript/issues/991)) ([79cb0c6](https://github.com/cloudflare/cloudflare-typescript/commit/79cb0c632be262a6f4e1214f733860a37b7de23c))
* **api:** OpenAPI spec update via Stainless API ([#992](https://github.com/cloudflare/cloudflare-typescript/issues/992)) ([b2956c0](https://github.com/cloudflare/cloudflare-typescript/commit/b2956c03a30505980a9f1403253a5c6add10967f))
* **api:** OpenAPI spec update via Stainless API ([#993](https://github.com/cloudflare/cloudflare-typescript/issues/993)) ([3ae06e8](https://github.com/cloudflare/cloudflare-typescript/commit/3ae06e8afebad40fcb479db9de9e15cf85c78500))
* **api:** OpenAPI spec update via Stainless API ([#994](https://github.com/cloudflare/cloudflare-typescript/issues/994)) ([fe1fa69](https://github.com/cloudflare/cloudflare-typescript/commit/fe1fa69eb374d138139f1813986e1e5b5632aa5f))
* **api:** OpenAPI spec update via Stainless API ([#995](https://github.com/cloudflare/cloudflare-typescript/issues/995)) ([dcfe2fb](https://github.com/cloudflare/cloudflare-typescript/commit/dcfe2fbae026d9413fa04b5ac6ae6772c65ad53c))
* **api:** OpenAPI spec update via Stainless API ([#996](https://github.com/cloudflare/cloudflare-typescript/issues/996)) ([52fa755](https://github.com/cloudflare/cloudflare-typescript/commit/52fa755c2d13baa70ad7ac96c928e6c1ce52d1b0))
* **api:** OpenAPI spec update via Stainless API ([#997](https://github.com/cloudflare/cloudflare-typescript/issues/997)) ([0c96bbd](https://github.com/cloudflare/cloudflare-typescript/commit/0c96bbdab0bb581aec0148d1634a163ee32a3ea7))
* **api:** OpenAPI spec update via Stainless API ([#998](https://github.com/cloudflare/cloudflare-typescript/issues/998)) ([336c4ec](https://github.com/cloudflare/cloudflare-typescript/commit/336c4ec2e028bbf588fd9e3410d157785cf35794))
* **api:** OpenAPI spec update via Stainless API ([#999](https://github.com/cloudflare/cloudflare-typescript/issues/999)) ([7062a47](https://github.com/cloudflare/cloudflare-typescript/commit/7062a47be14c5bda51a28fce8417f5c682f50469))
* **api:** update via SDK Studio ([#1017](https://github.com/cloudflare/cloudflare-typescript/issues/1017)) ([6f020bd](https://github.com/cloudflare/cloudflare-typescript/commit/6f020bdc9db53a54b43cd48585cd831eaff6b9db))

## 3.3.0 (2024-06-18)

Full Changelog: [v3.2.0...v3.3.0](https://github.com/cloudflare/cloudflare-typescript/compare/v3.2.0...v3.3.0)

### Features

* **api:** OpenAPI spec update via Stainless API ([#672](https://github.com/cloudflare/cloudflare-typescript/issues/672)) ([858154b](https://github.com/cloudflare/cloudflare-typescript/commit/858154b8ca1c0c5a1b50f88c133b3c0baacbdce9))
* **api:** OpenAPI spec update via Stainless API ([#673](https://github.com/cloudflare/cloudflare-typescript/issues/673)) ([dc44f09](https://github.com/cloudflare/cloudflare-typescript/commit/dc44f09d580c6e0dfaf484b0ac44f8512900e6a5))
* **api:** OpenAPI spec update via Stainless API ([#674](https://github.com/cloudflare/cloudflare-typescript/issues/674)) ([575807c](https://github.com/cloudflare/cloudflare-typescript/commit/575807cdb6e3b1623e5550f5845d3ed7fa91403c))
* **api:** OpenAPI spec update via Stainless API ([#677](https://github.com/cloudflare/cloudflare-typescript/issues/677)) ([04e284c](https://github.com/cloudflare/cloudflare-typescript/commit/04e284ce2a217eb22ae7f2e6da7c502822021335))
* **api:** OpenAPI spec update via Stainless API ([#678](https://github.com/cloudflare/cloudflare-typescript/issues/678)) ([2aa6402](https://github.com/cloudflare/cloudflare-typescript/commit/2aa640256f123e08f57c6e5ce245524e55ebfac4))
* **api:** OpenAPI spec update via Stainless API ([#679](https://github.com/cloudflare/cloudflare-typescript/issues/679)) ([63a34c7](https://github.com/cloudflare/cloudflare-typescript/commit/63a34c742a8329b4454f234d6e37f3353e4439dd))
* **api:** OpenAPI spec update via Stainless API ([#680](https://github.com/cloudflare/cloudflare-typescript/issues/680)) ([ba4f0ae](https://github.com/cloudflare/cloudflare-typescript/commit/ba4f0aef9c6303b0d1fe0b2d3e404cfbf2538588))
* **api:** OpenAPI spec update via Stainless API ([#681](https://github.com/cloudflare/cloudflare-typescript/issues/681)) ([6ad36b3](https://github.com/cloudflare/cloudflare-typescript/commit/6ad36b31101f9e12f44c41443845583388844578))
* **api:** OpenAPI spec update via Stainless API ([#682](https://github.com/cloudflare/cloudflare-typescript/issues/682)) ([150631d](https://github.com/cloudflare/cloudflare-typescript/commit/150631d581a10272732326b9c5a8ad435a5c696b))
* **api:** OpenAPI spec update via Stainless API ([#683](https://github.com/cloudflare/cloudflare-typescript/issues/683)) ([49ec0a7](https://github.com/cloudflare/cloudflare-typescript/commit/49ec0a7e984a5ebd69eb9b205ab2ad5f01384356))
* **api:** OpenAPI spec update via Stainless API ([#684](https://github.com/cloudflare/cloudflare-typescript/issues/684)) ([ff8b6ad](https://github.com/cloudflare/cloudflare-typescript/commit/ff8b6ad90a844671d04ee25a9ab5200ca9702321))
* **api:** OpenAPI spec update via Stainless API ([#685](https://github.com/cloudflare/cloudflare-typescript/issues/685)) ([46b7bd8](https://github.com/cloudflare/cloudflare-typescript/commit/46b7bd87c7653566e3e553d6d66505a4b8aba1b1))
* **api:** OpenAPI spec update via Stainless API ([#686](https://github.com/cloudflare/cloudflare-typescript/issues/686)) ([90d16b8](https://github.com/cloudflare/cloudflare-typescript/commit/90d16b85ff017c5e3658ca98de563379866df869))
* **api:** OpenAPI spec update via Stainless API ([#687](https://github.com/cloudflare/cloudflare-typescript/issues/687)) ([3c7a7e6](https://github.com/cloudflare/cloudflare-typescript/commit/3c7a7e6882d391759e0f9c62897ec76c5557cef1))
* **api:** OpenAPI spec update via Stainless API ([#688](https://github.com/cloudflare/cloudflare-typescript/issues/688)) ([9730364](https://github.com/cloudflare/cloudflare-typescript/commit/97303642008b7a6b95f4c764c7b7e61b3526c954))
* **api:** OpenAPI spec update via Stainless API ([#689](https://github.com/cloudflare/cloudflare-typescript/issues/689)) ([d1d8646](https://github.com/cloudflare/cloudflare-typescript/commit/d1d864634c37b4ff5ecb7a5761fbfdbfc0d7e11a))
* **api:** OpenAPI spec update via Stainless API ([#690](https://github.com/cloudflare/cloudflare-typescript/issues/690)) ([493ce1a](https://github.com/cloudflare/cloudflare-typescript/commit/493ce1a87a32a2e75c189e22eccd86e0f542b26b))
* **api:** OpenAPI spec update via Stainless API ([#691](https://github.com/cloudflare/cloudflare-typescript/issues/691)) ([0086d7b](https://github.com/cloudflare/cloudflare-typescript/commit/0086d7b314caebe2f98041891413d4b081b3d8b3))
* **api:** OpenAPI spec update via Stainless API ([#692](https://github.com/cloudflare/cloudflare-typescript/issues/692)) ([df1b912](https://github.com/cloudflare/cloudflare-typescript/commit/df1b9128606c5ac0b4f1f460d114ae68f93dd2d5))
* **api:** OpenAPI spec update via Stainless API ([#693](https://github.com/cloudflare/cloudflare-typescript/issues/693)) ([b67ed67](https://github.com/cloudflare/cloudflare-typescript/commit/b67ed67f6279b7751c171d2c112c5486da1f6ff1))
* **api:** OpenAPI spec update via Stainless API ([#694](https://github.com/cloudflare/cloudflare-typescript/issues/694)) ([04895d5](https://github.com/cloudflare/cloudflare-typescript/commit/04895d549bbd0adac97a3dfe41eda352c2e9813b))
* **api:** OpenAPI spec update via Stainless API ([#695](https://github.com/cloudflare/cloudflare-typescript/issues/695)) ([4284502](https://github.com/cloudflare/cloudflare-typescript/commit/4284502e5afe423a979846a27c5bfd4b0382a53c))
* **api:** OpenAPI spec update via Stainless API ([#696](https://github.com/cloudflare/cloudflare-typescript/issues/696)) ([bfd1416](https://github.com/cloudflare/cloudflare-typescript/commit/bfd14168e9303529adf7189a00bacc89aae77fa2))
* **api:** OpenAPI spec update via Stainless API ([#697](https://github.com/cloudflare/cloudflare-typescript/issues/697)) ([868a9d5](https://github.com/cloudflare/cloudflare-typescript/commit/868a9d53bc418ba2088088565161ddcc96224f2e))
* **api:** OpenAPI spec update via Stainless API ([#698](https://github.com/cloudflare/cloudflare-typescript/issues/698)) ([710b484](https://github.com/cloudflare/cloudflare-typescript/commit/710b48437c4c802a59625d130436e9588aac0858))
* **api:** OpenAPI spec update via Stainless API ([#699](https://github.com/cloudflare/cloudflare-typescript/issues/699)) ([8bd527c](https://github.com/cloudflare/cloudflare-typescript/commit/8bd527c4c09fd2b23a384d460d5a76f9f2b56324))
* **api:** OpenAPI spec update via Stainless API ([#700](https://github.com/cloudflare/cloudflare-typescript/issues/700)) ([a1a291b](https://github.com/cloudflare/cloudflare-typescript/commit/a1a291b42bb027115d5520172d884f21ba680002))
* **api:** OpenAPI spec update via Stainless API ([#701](https://github.com/cloudflare/cloudflare-typescript/issues/701)) ([adb0338](https://github.com/cloudflare/cloudflare-typescript/commit/adb0338e420356d38e945f7e539c68901006d6ec))
* **api:** OpenAPI spec update via Stainless API ([#702](https://github.com/cloudflare/cloudflare-typescript/issues/702)) ([4091c65](https://github.com/cloudflare/cloudflare-typescript/commit/4091c654594928c70dd2fb48dc773a33f2d0a0d5))
* **api:** OpenAPI spec update via Stainless API ([#703](https://github.com/cloudflare/cloudflare-typescript/issues/703)) ([2ff4dd3](https://github.com/cloudflare/cloudflare-typescript/commit/2ff4dd31dffbd4e13dfbe4294d2494ad4d8ecf6e))
* **api:** OpenAPI spec update via Stainless API ([#704](https://github.com/cloudflare/cloudflare-typescript/issues/704)) ([f4300ab](https://github.com/cloudflare/cloudflare-typescript/commit/f4300ab95a042741a67cb919eff12ab0ea7afc4d))
* **api:** OpenAPI spec update via Stainless API ([#705](https://github.com/cloudflare/cloudflare-typescript/issues/705)) ([1c3c2f4](https://github.com/cloudflare/cloudflare-typescript/commit/1c3c2f41debc183f349f97889d0947d5bbb3f509))
* **api:** OpenAPI spec update via Stainless API ([#706](https://github.com/cloudflare/cloudflare-typescript/issues/706)) ([939fb95](https://github.com/cloudflare/cloudflare-typescript/commit/939fb9521b0ad21b90c1c572cd680e2a113f545c))
* **api:** OpenAPI spec update via Stainless API ([#707](https://github.com/cloudflare/cloudflare-typescript/issues/707)) ([06fe826](https://github.com/cloudflare/cloudflare-typescript/commit/06fe826c903bfc8d21c9a0d75963d165e29938b0))
* **api:** OpenAPI spec update via Stainless API ([#708](https://github.com/cloudflare/cloudflare-typescript/issues/708)) ([27a3019](https://github.com/cloudflare/cloudflare-typescript/commit/27a30195c7f191db7de09fbe30e2837dda328aa5))
* **api:** OpenAPI spec update via Stainless API ([#709](https://github.com/cloudflare/cloudflare-typescript/issues/709)) ([54c13eb](https://github.com/cloudflare/cloudflare-typescript/commit/54c13eba20660e1deebdca31d11b37fd40239307))
* **api:** OpenAPI spec update via Stainless API ([#710](https://github.com/cloudflare/cloudflare-typescript/issues/710)) ([85b5843](https://github.com/cloudflare/cloudflare-typescript/commit/85b58431bc92560bfeae49733f46ecae1b28c878))
* **api:** OpenAPI spec update via Stainless API ([#711](https://github.com/cloudflare/cloudflare-typescript/issues/711)) ([4b92567](https://github.com/cloudflare/cloudflare-typescript/commit/4b92567a0c71006e5206b99daa855785153cf71c))
* **api:** OpenAPI spec update via Stainless API ([#712](https://github.com/cloudflare/cloudflare-typescript/issues/712)) ([9b0a424](https://github.com/cloudflare/cloudflare-typescript/commit/9b0a424db49050cfa7041f9c43ec9bb75f712e10))
* **api:** OpenAPI spec update via Stainless API ([#713](https://github.com/cloudflare/cloudflare-typescript/issues/713)) ([d6d55af](https://github.com/cloudflare/cloudflare-typescript/commit/d6d55af8bfd26a2868026e56fa4ab73d1e0eca85))
* **api:** OpenAPI spec update via Stainless API ([#714](https://github.com/cloudflare/cloudflare-typescript/issues/714)) ([4bbdc4a](https://github.com/cloudflare/cloudflare-typescript/commit/4bbdc4a5cc19aa8ea3cfca0a94020bfb6ac15e52))
* **api:** OpenAPI spec update via Stainless API ([#715](https://github.com/cloudflare/cloudflare-typescript/issues/715)) ([21c874e](https://github.com/cloudflare/cloudflare-typescript/commit/21c874e9af23943e1e4357368915b67f99c2ccbe))
* **api:** OpenAPI spec update via Stainless API ([#716](https://github.com/cloudflare/cloudflare-typescript/issues/716)) ([a02b4b8](https://github.com/cloudflare/cloudflare-typescript/commit/a02b4b8a810abfb8637ddbb026ecbf222268eb2e))
* **api:** OpenAPI spec update via Stainless API ([#717](https://github.com/cloudflare/cloudflare-typescript/issues/717)) ([5900af3](https://github.com/cloudflare/cloudflare-typescript/commit/5900af37f8f068726f547ae2b4e6018510a1c16b))
* **api:** OpenAPI spec update via Stainless API ([#718](https://github.com/cloudflare/cloudflare-typescript/issues/718)) ([6e4fdbe](https://github.com/cloudflare/cloudflare-typescript/commit/6e4fdbe5b8d5c90ff93bdf4ebe0b945c9fa21143))
* **api:** OpenAPI spec update via Stainless API ([#719](https://github.com/cloudflare/cloudflare-typescript/issues/719)) ([629604b](https://github.com/cloudflare/cloudflare-typescript/commit/629604bb4a616729cad288d43a72fa2c66b6153f))
* **api:** OpenAPI spec update via Stainless API ([#720](https://github.com/cloudflare/cloudflare-typescript/issues/720)) ([852d242](https://github.com/cloudflare/cloudflare-typescript/commit/852d2427e4ccd3fdebc52dd6319ac63019a2f183))
* **api:** OpenAPI spec update via Stainless API ([#721](https://github.com/cloudflare/cloudflare-typescript/issues/721)) ([7a6896c](https://github.com/cloudflare/cloudflare-typescript/commit/7a6896cdbb686cbc7afc82504c1011164afa1085))
* **api:** OpenAPI spec update via Stainless API ([#722](https://github.com/cloudflare/cloudflare-typescript/issues/722)) ([4ce4320](https://github.com/cloudflare/cloudflare-typescript/commit/4ce432058ff795144059a6e76a3352818b801a1d))
* **api:** OpenAPI spec update via Stainless API ([#723](https://github.com/cloudflare/cloudflare-typescript/issues/723)) ([8a7d1c0](https://github.com/cloudflare/cloudflare-typescript/commit/8a7d1c0b01603930fe60e5b20d3370bb574dd212))
* **api:** OpenAPI spec update via Stainless API ([#724](https://github.com/cloudflare/cloudflare-typescript/issues/724)) ([daab27f](https://github.com/cloudflare/cloudflare-typescript/commit/daab27fbbba18d06760b3071c817bd532836cc3c))
* **api:** OpenAPI spec update via Stainless API ([#725](https://github.com/cloudflare/cloudflare-typescript/issues/725)) ([b4736dc](https://github.com/cloudflare/cloudflare-typescript/commit/b4736dcea4cec8a1ab6c5872a0f34bfe45a8667c))
* **api:** OpenAPI spec update via Stainless API ([#726](https://github.com/cloudflare/cloudflare-typescript/issues/726)) ([893477c](https://github.com/cloudflare/cloudflare-typescript/commit/893477c4fc17f424db289aa28c4f04cd24e1b271))
* **api:** OpenAPI spec update via Stainless API ([#727](https://github.com/cloudflare/cloudflare-typescript/issues/727)) ([155c577](https://github.com/cloudflare/cloudflare-typescript/commit/155c5770c7ee22beb42ef67f048874574e8e8562))
* **api:** OpenAPI spec update via Stainless API ([#728](https://github.com/cloudflare/cloudflare-typescript/issues/728)) ([a554c29](https://github.com/cloudflare/cloudflare-typescript/commit/a554c294b01754df3c66e8605bc7c1ca96742dbc))
* **api:** OpenAPI spec update via Stainless API ([#730](https://github.com/cloudflare/cloudflare-typescript/issues/730)) ([707ac10](https://github.com/cloudflare/cloudflare-typescript/commit/707ac10b2153a05a7e0b70df5f4155b15f5101c6))
* **api:** OpenAPI spec update via Stainless API ([#731](https://github.com/cloudflare/cloudflare-typescript/issues/731)) ([d01e633](https://github.com/cloudflare/cloudflare-typescript/commit/d01e63370d89fd3b5db1811a5f5c8ecd14874076))
* **api:** OpenAPI spec update via Stainless API ([#733](https://github.com/cloudflare/cloudflare-typescript/issues/733)) ([d9a15e6](https://github.com/cloudflare/cloudflare-typescript/commit/d9a15e6c006752c628ef3eec3904833e1b1151ed))
* **api:** OpenAPI spec update via Stainless API ([#734](https://github.com/cloudflare/cloudflare-typescript/issues/734)) ([37a500a](https://github.com/cloudflare/cloudflare-typescript/commit/37a500ab7fe378d2c5c6b21c64f58b914ab8127c))
* **api:** OpenAPI spec update via Stainless API ([#735](https://github.com/cloudflare/cloudflare-typescript/issues/735)) ([3660d44](https://github.com/cloudflare/cloudflare-typescript/commit/3660d44f661c5540979986e8bcd5e046f33ae19b))
* **api:** OpenAPI spec update via Stainless API ([#739](https://github.com/cloudflare/cloudflare-typescript/issues/739)) ([c5f71c4](https://github.com/cloudflare/cloudflare-typescript/commit/c5f71c47797e5f71d5e05121751e17bcf3f54e40))
* **api:** OpenAPI spec update via Stainless API ([#740](https://github.com/cloudflare/cloudflare-typescript/issues/740)) ([2758d0a](https://github.com/cloudflare/cloudflare-typescript/commit/2758d0a3c54578e8b6140b0ccd0012757fce7555))
* **api:** OpenAPI spec update via Stainless API ([#741](https://github.com/cloudflare/cloudflare-typescript/issues/741)) ([461995b](https://github.com/cloudflare/cloudflare-typescript/commit/461995b081039ac109f9800de5abec89140504fb))
* **api:** OpenAPI spec update via Stainless API ([#742](https://github.com/cloudflare/cloudflare-typescript/issues/742)) ([787aa30](https://github.com/cloudflare/cloudflare-typescript/commit/787aa308c9805c8cc47fbf2c842ec6a3f7b53c12))
* **api:** OpenAPI spec update via Stainless API ([#743](https://github.com/cloudflare/cloudflare-typescript/issues/743)) ([0bfe15b](https://github.com/cloudflare/cloudflare-typescript/commit/0bfe15b6a16edc25df953b0b1cf0f9979eab877a))
* **api:** OpenAPI spec update via Stainless API ([#744](https://github.com/cloudflare/cloudflare-typescript/issues/744)) ([9814bce](https://github.com/cloudflare/cloudflare-typescript/commit/9814bce526c828fe71d681557112370f6c5eda52))
* **api:** OpenAPI spec update via Stainless API ([#745](https://github.com/cloudflare/cloudflare-typescript/issues/745)) ([728c5d6](https://github.com/cloudflare/cloudflare-typescript/commit/728c5d6a35a499f407fd723927de0a4cdd0c6782))
* **api:** OpenAPI spec update via Stainless API ([#746](https://github.com/cloudflare/cloudflare-typescript/issues/746)) ([55dd237](https://github.com/cloudflare/cloudflare-typescript/commit/55dd2374dd7adb01226cc3bf4c4f056fdaef591f))
* **api:** OpenAPI spec update via Stainless API ([#747](https://github.com/cloudflare/cloudflare-typescript/issues/747)) ([fadef81](https://github.com/cloudflare/cloudflare-typescript/commit/fadef81a90f887a5298e80c4ec03db149f22b801))
* **api:** OpenAPI spec update via Stainless API ([#748](https://github.com/cloudflare/cloudflare-typescript/issues/748)) ([86fa695](https://github.com/cloudflare/cloudflare-typescript/commit/86fa695596f7760a26d6e77579844cf3f848ca3e))
* **api:** OpenAPI spec update via Stainless API ([#749](https://github.com/cloudflare/cloudflare-typescript/issues/749)) ([e3ca8ab](https://github.com/cloudflare/cloudflare-typescript/commit/e3ca8ab38cc11170a3bbfef7f8ec626bc3d98146))
* **api:** OpenAPI spec update via Stainless API ([#750](https://github.com/cloudflare/cloudflare-typescript/issues/750)) ([f75453d](https://github.com/cloudflare/cloudflare-typescript/commit/f75453d0b2cb5d1789bcd4a3eb9a3569fb30cb15))
* **api:** OpenAPI spec update via Stainless API ([#751](https://github.com/cloudflare/cloudflare-typescript/issues/751)) ([8af14da](https://github.com/cloudflare/cloudflare-typescript/commit/8af14dab6a226687b0fbe01edbcbeb09d79b6c2b))
* **api:** OpenAPI spec update via Stainless API ([#752](https://github.com/cloudflare/cloudflare-typescript/issues/752)) ([0d7579e](https://github.com/cloudflare/cloudflare-typescript/commit/0d7579e542358f2d5fa43c55a5612e6198dbb2b3))
* **api:** OpenAPI spec update via Stainless API ([#753](https://github.com/cloudflare/cloudflare-typescript/issues/753)) ([cb86c54](https://github.com/cloudflare/cloudflare-typescript/commit/cb86c54470dddd232405152fb4b2a7e389accd17))
* **api:** OpenAPI spec update via Stainless API ([#754](https://github.com/cloudflare/cloudflare-typescript/issues/754)) ([430b7fd](https://github.com/cloudflare/cloudflare-typescript/commit/430b7fd5ab79f5afe7a5b08f181072a22bb3f852))
* **api:** OpenAPI spec update via Stainless API ([#755](https://github.com/cloudflare/cloudflare-typescript/issues/755)) ([2594393](https://github.com/cloudflare/cloudflare-typescript/commit/2594393b441950e8998ca9269589e527400afed1))
* **api:** OpenAPI spec update via Stainless API ([#756](https://github.com/cloudflare/cloudflare-typescript/issues/756)) ([2b2723e](https://github.com/cloudflare/cloudflare-typescript/commit/2b2723e11ac5da636cb59119736144f4a7d7621d))
* **api:** OpenAPI spec update via Stainless API ([#757](https://github.com/cloudflare/cloudflare-typescript/issues/757)) ([5247207](https://github.com/cloudflare/cloudflare-typescript/commit/52472076a570c58f8044894d4e1cfb1d0da22466))
* **api:** OpenAPI spec update via Stainless API ([#758](https://github.com/cloudflare/cloudflare-typescript/issues/758)) ([1a2f80e](https://github.com/cloudflare/cloudflare-typescript/commit/1a2f80ec29f6ae7aba26906c2ea93df7f5970353))
* **api:** OpenAPI spec update via Stainless API ([#759](https://github.com/cloudflare/cloudflare-typescript/issues/759)) ([10fea31](https://github.com/cloudflare/cloudflare-typescript/commit/10fea31501d5d8387b2e1b71462a2fe218418bc2))
* **api:** OpenAPI spec update via Stainless API ([#760](https://github.com/cloudflare/cloudflare-typescript/issues/760)) ([1390931](https://github.com/cloudflare/cloudflare-typescript/commit/13909311ba4ee1fff8180a740475462f909e98a6))
* **api:** OpenAPI spec update via Stainless API ([#761](https://github.com/cloudflare/cloudflare-typescript/issues/761)) ([9c62fea](https://github.com/cloudflare/cloudflare-typescript/commit/9c62fea6374fd473c5387ee2e9979fac9a95f2a8))
* **api:** OpenAPI spec update via Stainless API ([#762](https://github.com/cloudflare/cloudflare-typescript/issues/762)) ([76fa49f](https://github.com/cloudflare/cloudflare-typescript/commit/76fa49fc4d6cfef01ca7ffbd19f2e9ceec4a5bf6))
* **api:** OpenAPI spec update via Stainless API ([#763](https://github.com/cloudflare/cloudflare-typescript/issues/763)) ([2c2ccb0](https://github.com/cloudflare/cloudflare-typescript/commit/2c2ccb036a91e65831a4e9a662955b8f2e5b6a4f))
* **api:** OpenAPI spec update via Stainless API ([#765](https://github.com/cloudflare/cloudflare-typescript/issues/765)) ([ec9e993](https://github.com/cloudflare/cloudflare-typescript/commit/ec9e9939670aaf26536f2bd6dffdaf9833b2a167))
* **api:** OpenAPI spec update via Stainless API ([#766](https://github.com/cloudflare/cloudflare-typescript/issues/766)) ([69578b3](https://github.com/cloudflare/cloudflare-typescript/commit/69578b3cdbf4daf604ddcc13cf1178a88cb0b035))
* **api:** OpenAPI spec update via Stainless API ([#767](https://github.com/cloudflare/cloudflare-typescript/issues/767)) ([48223f5](https://github.com/cloudflare/cloudflare-typescript/commit/48223f5374a5b6b5a234bbfd090272461e369b86))
* **api:** OpenAPI spec update via Stainless API ([#768](https://github.com/cloudflare/cloudflare-typescript/issues/768)) ([d64b8ce](https://github.com/cloudflare/cloudflare-typescript/commit/d64b8ce97e046264030ad9c62a69a72dd55db5d1))
* **api:** OpenAPI spec update via Stainless API ([#769](https://github.com/cloudflare/cloudflare-typescript/issues/769)) ([382d3c4](https://github.com/cloudflare/cloudflare-typescript/commit/382d3c417615131bb20151df959814dd0bea1ab4))
* **api:** OpenAPI spec update via Stainless API ([#770](https://github.com/cloudflare/cloudflare-typescript/issues/770)) ([2e61e3a](https://github.com/cloudflare/cloudflare-typescript/commit/2e61e3adaeff5227f012ec69bf033e239e496d16))
* **api:** OpenAPI spec update via Stainless API ([#771](https://github.com/cloudflare/cloudflare-typescript/issues/771)) ([aad656a](https://github.com/cloudflare/cloudflare-typescript/commit/aad656adb808fbfafa624bf28c40e534cf6ea0a9))
* **api:** OpenAPI spec update via Stainless API ([#772](https://github.com/cloudflare/cloudflare-typescript/issues/772)) ([30b3777](https://github.com/cloudflare/cloudflare-typescript/commit/30b377751ce0098042617028b0e244c5d3f3d3fa))
* **api:** OpenAPI spec update via Stainless API ([#773](https://github.com/cloudflare/cloudflare-typescript/issues/773)) ([826e0b2](https://github.com/cloudflare/cloudflare-typescript/commit/826e0b23abc3b5698489c0151c8a45b964428401))
* **api:** OpenAPI spec update via Stainless API ([#774](https://github.com/cloudflare/cloudflare-typescript/issues/774)) ([e38e537](https://github.com/cloudflare/cloudflare-typescript/commit/e38e537d51fbb124b3e5f76da53813be65bede38))
* **api:** OpenAPI spec update via Stainless API ([#775](https://github.com/cloudflare/cloudflare-typescript/issues/775)) ([54398cb](https://github.com/cloudflare/cloudflare-typescript/commit/54398cb23e1fad4b1c0308014959f88ebc4985a7))
* **api:** OpenAPI spec update via Stainless API ([#776](https://github.com/cloudflare/cloudflare-typescript/issues/776)) ([782d740](https://github.com/cloudflare/cloudflare-typescript/commit/782d7400ce9b845dff770de9cbaf3ef95b47e9aa))
* **api:** OpenAPI spec update via Stainless API ([#777](https://github.com/cloudflare/cloudflare-typescript/issues/777)) ([5b54285](https://github.com/cloudflare/cloudflare-typescript/commit/5b54285ede91af7b66f170a7b1822167d9deb1ee))
* **api:** OpenAPI spec update via Stainless API ([#778](https://github.com/cloudflare/cloudflare-typescript/issues/778)) ([2e73190](https://github.com/cloudflare/cloudflare-typescript/commit/2e7319073446bf82223b8392984249708e6c39ba))
* **api:** OpenAPI spec update via Stainless API ([#779](https://github.com/cloudflare/cloudflare-typescript/issues/779)) ([c16ac1a](https://github.com/cloudflare/cloudflare-typescript/commit/c16ac1a71deb18059e4ab416c3f51134caa12c58))
* **api:** OpenAPI spec update via Stainless API ([#780](https://github.com/cloudflare/cloudflare-typescript/issues/780)) ([fe0b242](https://github.com/cloudflare/cloudflare-typescript/commit/fe0b242d5410ab1bfb169cbb659d6ee493d01b12))
* **api:** OpenAPI spec update via Stainless API ([#781](https://github.com/cloudflare/cloudflare-typescript/issues/781)) ([625cc24](https://github.com/cloudflare/cloudflare-typescript/commit/625cc2463b645d50544aba09100c3af9b4295074))
* **api:** OpenAPI spec update via Stainless API ([#782](https://github.com/cloudflare/cloudflare-typescript/issues/782)) ([1f12bd2](https://github.com/cloudflare/cloudflare-typescript/commit/1f12bd2de414c329b38370be33e4ef98bf32e920))
* **api:** OpenAPI spec update via Stainless API ([#783](https://github.com/cloudflare/cloudflare-typescript/issues/783)) ([9f3346e](https://github.com/cloudflare/cloudflare-typescript/commit/9f3346e5224e17cbbb5f14bcdb456ee0e8f177a9))
* **api:** OpenAPI spec update via Stainless API ([#784](https://github.com/cloudflare/cloudflare-typescript/issues/784)) ([70cdd7c](https://github.com/cloudflare/cloudflare-typescript/commit/70cdd7cc0e970f762ebd7954f3925d5353ec0399))
* **api:** OpenAPI spec update via Stainless API ([#785](https://github.com/cloudflare/cloudflare-typescript/issues/785)) ([57bf50a](https://github.com/cloudflare/cloudflare-typescript/commit/57bf50a9165e940187373cce4c0facd21de78bd6))
* **api:** OpenAPI spec update via Stainless API ([#786](https://github.com/cloudflare/cloudflare-typescript/issues/786)) ([2a90d4b](https://github.com/cloudflare/cloudflare-typescript/commit/2a90d4b5412a56ad192696537e5ef12f00e72e89))
* **api:** OpenAPI spec update via Stainless API ([#787](https://github.com/cloudflare/cloudflare-typescript/issues/787)) ([f1c8fbb](https://github.com/cloudflare/cloudflare-typescript/commit/f1c8fbb65e967c8933f6f9ee2c92f88083109d83))
* **api:** OpenAPI spec update via Stainless API ([#788](https://github.com/cloudflare/cloudflare-typescript/issues/788)) ([fff410f](https://github.com/cloudflare/cloudflare-typescript/commit/fff410ff7b7c41287153b82d03c4dc32c1a23922))
* **api:** OpenAPI spec update via Stainless API ([#789](https://github.com/cloudflare/cloudflare-typescript/issues/789)) ([b9a4fb6](https://github.com/cloudflare/cloudflare-typescript/commit/b9a4fb66117996fd4abea89f688502b9aac590d4))
* **api:** OpenAPI spec update via Stainless API ([#792](https://github.com/cloudflare/cloudflare-typescript/issues/792)) ([c850009](https://github.com/cloudflare/cloudflare-typescript/commit/c850009733c5773e09460d605f0f2c6a1f9e66e8))
* **api:** OpenAPI spec update via Stainless API ([#793](https://github.com/cloudflare/cloudflare-typescript/issues/793)) ([b355537](https://github.com/cloudflare/cloudflare-typescript/commit/b3555377249030bf9598c3686e8e9b4015a3a07e))
* **api:** OpenAPI spec update via Stainless API ([#794](https://github.com/cloudflare/cloudflare-typescript/issues/794)) ([0ca04d2](https://github.com/cloudflare/cloudflare-typescript/commit/0ca04d2233fbbb85b53a474669a260eb437a75c9))
* **api:** OpenAPI spec update via Stainless API ([#795](https://github.com/cloudflare/cloudflare-typescript/issues/795)) ([2f0a4f2](https://github.com/cloudflare/cloudflare-typescript/commit/2f0a4f2c9d14f66792db02cb2fb6afbc3b061498))
* **api:** OpenAPI spec update via Stainless API ([#796](https://github.com/cloudflare/cloudflare-typescript/issues/796)) ([8aea108](https://github.com/cloudflare/cloudflare-typescript/commit/8aea1086f7c648c53986497e2258e3eed806ea5b))
* **api:** OpenAPI spec update via Stainless API ([#797](https://github.com/cloudflare/cloudflare-typescript/issues/797)) ([330c67a](https://github.com/cloudflare/cloudflare-typescript/commit/330c67a9fb910fe5361012ccda9e0b1dc7a19c2d))
* **api:** OpenAPI spec update via Stainless API ([#798](https://github.com/cloudflare/cloudflare-typescript/issues/798)) ([283b59e](https://github.com/cloudflare/cloudflare-typescript/commit/283b59e9d71bb941e35b973e47e073d251184e53))
* **api:** OpenAPI spec update via Stainless API ([#799](https://github.com/cloudflare/cloudflare-typescript/issues/799)) ([ee28c7f](https://github.com/cloudflare/cloudflare-typescript/commit/ee28c7f0228b23e4ad6da89e90a37ce6cb02c6b0))
* **api:** OpenAPI spec update via Stainless API ([#800](https://github.com/cloudflare/cloudflare-typescript/issues/800)) ([feab364](https://github.com/cloudflare/cloudflare-typescript/commit/feab364827b3358d6c15d8ae052b6ca71e3340f6))
* **api:** OpenAPI spec update via Stainless API ([#801](https://github.com/cloudflare/cloudflare-typescript/issues/801)) ([dfeb4fe](https://github.com/cloudflare/cloudflare-typescript/commit/dfeb4fed67c19d500873098df6210b883d41596f))
* **api:** OpenAPI spec update via Stainless API ([#802](https://github.com/cloudflare/cloudflare-typescript/issues/802)) ([5c73426](https://github.com/cloudflare/cloudflare-typescript/commit/5c73426414b4982776f41eaef41546c5ff9ef9bc))
* **api:** OpenAPI spec update via Stainless API ([#803](https://github.com/cloudflare/cloudflare-typescript/issues/803)) ([0b8a56f](https://github.com/cloudflare/cloudflare-typescript/commit/0b8a56fa0cbf10ba6ea19fd27f434e2d3ffb37de))
* **api:** OpenAPI spec update via Stainless API ([#804](https://github.com/cloudflare/cloudflare-typescript/issues/804)) ([07e2342](https://github.com/cloudflare/cloudflare-typescript/commit/07e234211780b4c2121555aa56136dbcb08208aa))
* **api:** OpenAPI spec update via Stainless API ([#805](https://github.com/cloudflare/cloudflare-typescript/issues/805)) ([ee86ba8](https://github.com/cloudflare/cloudflare-typescript/commit/ee86ba8c6557d1a48e2640e801c8a3cc9f984abf))
* **api:** OpenAPI spec update via Stainless API ([#806](https://github.com/cloudflare/cloudflare-typescript/issues/806)) ([35e79c7](https://github.com/cloudflare/cloudflare-typescript/commit/35e79c76b76ca20270c469ec0e07668f3bfee204))
* **api:** OpenAPI spec update via Stainless API ([#807](https://github.com/cloudflare/cloudflare-typescript/issues/807)) ([3a9822f](https://github.com/cloudflare/cloudflare-typescript/commit/3a9822fe040055085898f8ec5c9264660053bb5a))
* **api:** OpenAPI spec update via Stainless API ([#808](https://github.com/cloudflare/cloudflare-typescript/issues/808)) ([088bcb5](https://github.com/cloudflare/cloudflare-typescript/commit/088bcb542a76bd389637c901435df4be94d7816b))
* **api:** OpenAPI spec update via Stainless API ([#809](https://github.com/cloudflare/cloudflare-typescript/issues/809)) ([f7a87a2](https://github.com/cloudflare/cloudflare-typescript/commit/f7a87a21fc16a9d0ce153f75145d258d3ad01751))
* **api:** OpenAPI spec update via Stainless API ([#810](https://github.com/cloudflare/cloudflare-typescript/issues/810)) ([a9da4a7](https://github.com/cloudflare/cloudflare-typescript/commit/a9da4a71dfc822fbbe57c9d120128b41e95347fd))
* **api:** OpenAPI spec update via Stainless API ([#811](https://github.com/cloudflare/cloudflare-typescript/issues/811)) ([7a88a24](https://github.com/cloudflare/cloudflare-typescript/commit/7a88a2468a7c308166649b556d53afb2a78b687c))
* **api:** OpenAPI spec update via Stainless API ([#812](https://github.com/cloudflare/cloudflare-typescript/issues/812)) ([2a46362](https://github.com/cloudflare/cloudflare-typescript/commit/2a4636216955bf8ebbb422f1e439c6905e47a6ea))
* **api:** OpenAPI spec update via Stainless API ([#813](https://github.com/cloudflare/cloudflare-typescript/issues/813)) ([89dc0aa](https://github.com/cloudflare/cloudflare-typescript/commit/89dc0aa5dcfcb9a93f8d867c8af45bd1986ca54a))
* **api:** OpenAPI spec update via Stainless API ([#814](https://github.com/cloudflare/cloudflare-typescript/issues/814)) ([d07e603](https://github.com/cloudflare/cloudflare-typescript/commit/d07e6037fd753ed105cadd82fc755edca267b4d8))
* **api:** OpenAPI spec update via Stainless API ([#815](https://github.com/cloudflare/cloudflare-typescript/issues/815)) ([270127b](https://github.com/cloudflare/cloudflare-typescript/commit/270127bb90da45c43f407590fe31ac84cc63c7f9))
* **api:** OpenAPI spec update via Stainless API ([#816](https://github.com/cloudflare/cloudflare-typescript/issues/816)) ([3a76a95](https://github.com/cloudflare/cloudflare-typescript/commit/3a76a957002e4ff90e310a56b1bd390b225f35eb))
* **api:** OpenAPI spec update via Stainless API ([#817](https://github.com/cloudflare/cloudflare-typescript/issues/817)) ([678c075](https://github.com/cloudflare/cloudflare-typescript/commit/678c0756ca5737211b1f5f3ca8cef46392ee0407))
* **api:** OpenAPI spec update via Stainless API ([#818](https://github.com/cloudflare/cloudflare-typescript/issues/818)) ([f15d3ae](https://github.com/cloudflare/cloudflare-typescript/commit/f15d3aec29f860cc8ba805948625a4a911ba3aaa))
* **api:** OpenAPI spec update via Stainless API ([#819](https://github.com/cloudflare/cloudflare-typescript/issues/819)) ([2d33492](https://github.com/cloudflare/cloudflare-typescript/commit/2d334920e512e3234265e738543f5b3d3bf213f1))
* **api:** OpenAPI spec update via Stainless API ([#820](https://github.com/cloudflare/cloudflare-typescript/issues/820)) ([42bd0a1](https://github.com/cloudflare/cloudflare-typescript/commit/42bd0a111f47d2483d05f87494178e473f641c70))
* **api:** OpenAPI spec update via Stainless API ([#821](https://github.com/cloudflare/cloudflare-typescript/issues/821)) ([bb3457c](https://github.com/cloudflare/cloudflare-typescript/commit/bb3457c2509eea96ce11ec44d4bab92e9bf1bc08))
* **api:** OpenAPI spec update via Stainless API ([#822](https://github.com/cloudflare/cloudflare-typescript/issues/822)) ([e0e343f](https://github.com/cloudflare/cloudflare-typescript/commit/e0e343f249f306de180f993df0961d64d33b64d2))
* **api:** OpenAPI spec update via Stainless API ([#825](https://github.com/cloudflare/cloudflare-typescript/issues/825)) ([8272298](https://github.com/cloudflare/cloudflare-typescript/commit/8272298ccc61970cfcc4a65583f4463f70569d7c))
* **api:** OpenAPI spec update via Stainless API ([#826](https://github.com/cloudflare/cloudflare-typescript/issues/826)) ([d04eb4d](https://github.com/cloudflare/cloudflare-typescript/commit/d04eb4d6d4a5a25b94e977191303f39577f3c19a))
* **api:** OpenAPI spec update via Stainless API ([#827](https://github.com/cloudflare/cloudflare-typescript/issues/827)) ([ebcf187](https://github.com/cloudflare/cloudflare-typescript/commit/ebcf187285d7a145cb1de521d52da3191dff9a0c))
* **api:** OpenAPI spec update via Stainless API ([#828](https://github.com/cloudflare/cloudflare-typescript/issues/828)) ([66078b9](https://github.com/cloudflare/cloudflare-typescript/commit/66078b9a8fa831a1998ef8c98fad7751da59cbbc))
* **api:** OpenAPI spec update via Stainless API ([#829](https://github.com/cloudflare/cloudflare-typescript/issues/829)) ([ff9cf0e](https://github.com/cloudflare/cloudflare-typescript/commit/ff9cf0eb1a717a813e1dd9eaf354b2dad2a7c7bb))
* **api:** OpenAPI spec update via Stainless API ([#830](https://github.com/cloudflare/cloudflare-typescript/issues/830)) ([91f5a78](https://github.com/cloudflare/cloudflare-typescript/commit/91f5a783e268c957cc249d8bbb91d6a465fa6fa6))
* **api:** OpenAPI spec update via Stainless API ([#831](https://github.com/cloudflare/cloudflare-typescript/issues/831)) ([0ee8af8](https://github.com/cloudflare/cloudflare-typescript/commit/0ee8af823fa81aaa6f183cdec1666a6a08759d84))
* **api:** OpenAPI spec update via Stainless API ([#832](https://github.com/cloudflare/cloudflare-typescript/issues/832)) ([445582f](https://github.com/cloudflare/cloudflare-typescript/commit/445582fed34b92ecdfa9ba7839e5a60f721df2dd))
* **api:** OpenAPI spec update via Stainless API ([#833](https://github.com/cloudflare/cloudflare-typescript/issues/833)) ([0ea8bde](https://github.com/cloudflare/cloudflare-typescript/commit/0ea8bde792a744952cbbd991a72884ed17fb2707))
* **api:** OpenAPI spec update via Stainless API ([#834](https://github.com/cloudflare/cloudflare-typescript/issues/834)) ([4d9332e](https://github.com/cloudflare/cloudflare-typescript/commit/4d9332ea83d636eb2c9ff3a2477d77024dffcb1a))
* **api:** OpenAPI spec update via Stainless API ([#835](https://github.com/cloudflare/cloudflare-typescript/issues/835)) ([ba2be12](https://github.com/cloudflare/cloudflare-typescript/commit/ba2be123b77f144877f5941f4ea6645cc78e768a))
* **api:** OpenAPI spec update via Stainless API ([#836](https://github.com/cloudflare/cloudflare-typescript/issues/836)) ([02ea124](https://github.com/cloudflare/cloudflare-typescript/commit/02ea124ba69335dc47171f11c8f181225adec270))
* **api:** OpenAPI spec update via Stainless API ([#837](https://github.com/cloudflare/cloudflare-typescript/issues/837)) ([ec4f985](https://github.com/cloudflare/cloudflare-typescript/commit/ec4f985b460fe3a2b329515bd40ef8b28892a73c))
* **api:** OpenAPI spec update via Stainless API ([#838](https://github.com/cloudflare/cloudflare-typescript/issues/838)) ([d4cfb55](https://github.com/cloudflare/cloudflare-typescript/commit/d4cfb552b630b61ab49b9e360957a413b54b487a))
* **api:** OpenAPI spec update via Stainless API ([#839](https://github.com/cloudflare/cloudflare-typescript/issues/839)) ([f807390](https://github.com/cloudflare/cloudflare-typescript/commit/f807390b2f44dbffc777b63f527e874928ef8ef6))
* **api:** OpenAPI spec update via Stainless API ([#840](https://github.com/cloudflare/cloudflare-typescript/issues/840)) ([59bd980](https://github.com/cloudflare/cloudflare-typescript/commit/59bd980e6c4329939006076fbe8488c3df54e6d9))
* **api:** OpenAPI spec update via Stainless API ([#841](https://github.com/cloudflare/cloudflare-typescript/issues/841)) ([01274e2](https://github.com/cloudflare/cloudflare-typescript/commit/01274e29a7883c691bfe8575a8c420ecae0adb3a))
* **api:** OpenAPI spec update via Stainless API ([#842](https://github.com/cloudflare/cloudflare-typescript/issues/842)) ([398ba7c](https://github.com/cloudflare/cloudflare-typescript/commit/398ba7c1c676fd79e2fbb6e1305a892312b4841c))
* **api:** OpenAPI spec update via Stainless API ([#843](https://github.com/cloudflare/cloudflare-typescript/issues/843)) ([10c2f7a](https://github.com/cloudflare/cloudflare-typescript/commit/10c2f7afa8ac221d6ef5ce591142de79d8ff702a))
* **api:** OpenAPI spec update via Stainless API ([#844](https://github.com/cloudflare/cloudflare-typescript/issues/844)) ([43ac40a](https://github.com/cloudflare/cloudflare-typescript/commit/43ac40ae7d2ef0f1d3b8c3b778669987ca2936cb))
* **api:** OpenAPI spec update via Stainless API ([#845](https://github.com/cloudflare/cloudflare-typescript/issues/845)) ([6fe0a41](https://github.com/cloudflare/cloudflare-typescript/commit/6fe0a415a6072b8a91c8060f9c0ce38706aaaba5))
* **api:** OpenAPI spec update via Stainless API ([#846](https://github.com/cloudflare/cloudflare-typescript/issues/846)) ([f7d1641](https://github.com/cloudflare/cloudflare-typescript/commit/f7d16410fb23691dce59fe3835317248ce33e02b))
* **api:** OpenAPI spec update via Stainless API ([#847](https://github.com/cloudflare/cloudflare-typescript/issues/847)) ([3192c4b](https://github.com/cloudflare/cloudflare-typescript/commit/3192c4b0c5610918a1ea489b696b49ad6b362839))
* **api:** OpenAPI spec update via Stainless API ([#848](https://github.com/cloudflare/cloudflare-typescript/issues/848)) ([18477f9](https://github.com/cloudflare/cloudflare-typescript/commit/18477f9f41adf5a37e39bf97a26db1f4f7a5e79b))
* **api:** OpenAPI spec update via Stainless API ([#849](https://github.com/cloudflare/cloudflare-typescript/issues/849)) ([5c5d2a6](https://github.com/cloudflare/cloudflare-typescript/commit/5c5d2a6867e81a00c68a20d92a8f6c605a94b78a))
* **api:** OpenAPI spec update via Stainless API ([#850](https://github.com/cloudflare/cloudflare-typescript/issues/850)) ([a0556c1](https://github.com/cloudflare/cloudflare-typescript/commit/a0556c106d4fe8e24ba66368b3e42880c91b5e5e))
* **api:** OpenAPI spec update via Stainless API ([#851](https://github.com/cloudflare/cloudflare-typescript/issues/851)) ([150c2a8](https://github.com/cloudflare/cloudflare-typescript/commit/150c2a822ef77dabfafccfd9f19a76e424a392aa))
* **api:** OpenAPI spec update via Stainless API ([#852](https://github.com/cloudflare/cloudflare-typescript/issues/852)) ([e0fb710](https://github.com/cloudflare/cloudflare-typescript/commit/e0fb710e1b7c62bedddb073d64eb5e1317a08521))
* **api:** OpenAPI spec update via Stainless API ([#853](https://github.com/cloudflare/cloudflare-typescript/issues/853)) ([a081a70](https://github.com/cloudflare/cloudflare-typescript/commit/a081a70980fa43f9bde422e4d05d4420c71d30bf))
* **api:** OpenAPI spec update via Stainless API ([#854](https://github.com/cloudflare/cloudflare-typescript/issues/854)) ([471a116](https://github.com/cloudflare/cloudflare-typescript/commit/471a116c89fa9db2a320a50fb07ff0f4c77519c7))
* **api:** OpenAPI spec update via Stainless API ([#855](https://github.com/cloudflare/cloudflare-typescript/issues/855)) ([9b68e0e](https://github.com/cloudflare/cloudflare-typescript/commit/9b68e0ede2c2bb1c1c9a34b880314874ea104a81))
* **api:** OpenAPI spec update via Stainless API ([#856](https://github.com/cloudflare/cloudflare-typescript/issues/856)) ([16eb1c2](https://github.com/cloudflare/cloudflare-typescript/commit/16eb1c2adf9d3b5f4b02639a771ed3dead270508))
* **api:** OpenAPI spec update via Stainless API ([#857](https://github.com/cloudflare/cloudflare-typescript/issues/857)) ([2050342](https://github.com/cloudflare/cloudflare-typescript/commit/205034229abf11cc266c8d9c22f2d4d946cac75e))
* **api:** OpenAPI spec update via Stainless API ([#858](https://github.com/cloudflare/cloudflare-typescript/issues/858)) ([aa82a6b](https://github.com/cloudflare/cloudflare-typescript/commit/aa82a6ba486dc9ae3b73e8e16e36f062ed63bdba))
* **api:** OpenAPI spec update via Stainless API ([#859](https://github.com/cloudflare/cloudflare-typescript/issues/859)) ([eb847d5](https://github.com/cloudflare/cloudflare-typescript/commit/eb847d5512fd8dea4e4abd2fd84f32c8b0451dae))
* **api:** OpenAPI spec update via Stainless API ([#860](https://github.com/cloudflare/cloudflare-typescript/issues/860)) ([5e53ad5](https://github.com/cloudflare/cloudflare-typescript/commit/5e53ad5568b67917f26514c5d617b5f7d1730093))
* **api:** OpenAPI spec update via Stainless API ([#861](https://github.com/cloudflare/cloudflare-typescript/issues/861)) ([ccf6cc8](https://github.com/cloudflare/cloudflare-typescript/commit/ccf6cc8407aa3879aef7f82f6c79bfcbd0e494ed))
* **api:** OpenAPI spec update via Stainless API ([#862](https://github.com/cloudflare/cloudflare-typescript/issues/862)) ([876b96d](https://github.com/cloudflare/cloudflare-typescript/commit/876b96d784e562856712d3bdf9242b889971752f))
* **api:** OpenAPI spec update via Stainless API ([#863](https://github.com/cloudflare/cloudflare-typescript/issues/863)) ([ce6e63a](https://github.com/cloudflare/cloudflare-typescript/commit/ce6e63a3ff01d3654e69658d184e548d88b30cd3))
* **api:** OpenAPI spec update via Stainless API ([#864](https://github.com/cloudflare/cloudflare-typescript/issues/864)) ([123808c](https://github.com/cloudflare/cloudflare-typescript/commit/123808c2c1bafd98370282ac65cddc4b72be7712))
* **api:** OpenAPI spec update via Stainless API ([#865](https://github.com/cloudflare/cloudflare-typescript/issues/865)) ([c63d0d2](https://github.com/cloudflare/cloudflare-typescript/commit/c63d0d27275693be87459b05843579a106fd0d59))
* **api:** OpenAPI spec update via Stainless API ([#866](https://github.com/cloudflare/cloudflare-typescript/issues/866)) ([1dccc2a](https://github.com/cloudflare/cloudflare-typescript/commit/1dccc2a9a8670a49a67763c1a0def3979ca3f64d))
* **api:** OpenAPI spec update via Stainless API ([#868](https://github.com/cloudflare/cloudflare-typescript/issues/868)) ([040a73f](https://github.com/cloudflare/cloudflare-typescript/commit/040a73fb675841dd7698c48d210d8d35ceaaa169))
* **api:** OpenAPI spec update via Stainless API ([#869](https://github.com/cloudflare/cloudflare-typescript/issues/869)) ([dc78af3](https://github.com/cloudflare/cloudflare-typescript/commit/dc78af3ed0e68a0401cdd7384856061016d4635e))
* **api:** OpenAPI spec update via Stainless API ([#870](https://github.com/cloudflare/cloudflare-typescript/issues/870)) ([d4a00b0](https://github.com/cloudflare/cloudflare-typescript/commit/d4a00b00110faf589aae2e07a61d81d3253a9a47))
* **api:** OpenAPI spec update via Stainless API ([#871](https://github.com/cloudflare/cloudflare-typescript/issues/871)) ([a3fd253](https://github.com/cloudflare/cloudflare-typescript/commit/a3fd253b9a8f2436bed8706916fd70fa356e47c5))
* **api:** OpenAPI spec update via Stainless API ([#872](https://github.com/cloudflare/cloudflare-typescript/issues/872)) ([f403fc2](https://github.com/cloudflare/cloudflare-typescript/commit/f403fc2799942af5ba8823d810ebb06695087aef))
* **api:** OpenAPI spec update via Stainless API ([#873](https://github.com/cloudflare/cloudflare-typescript/issues/873)) ([2c38c69](https://github.com/cloudflare/cloudflare-typescript/commit/2c38c6998f715723117fee04c6a876690765e106))
* **api:** OpenAPI spec update via Stainless API ([#874](https://github.com/cloudflare/cloudflare-typescript/issues/874)) ([724f816](https://github.com/cloudflare/cloudflare-typescript/commit/724f81680e43dcc27b08eae6a4409c72b70b58d8))
* **api:** OpenAPI spec update via Stainless API ([#875](https://github.com/cloudflare/cloudflare-typescript/issues/875)) ([b37624d](https://github.com/cloudflare/cloudflare-typescript/commit/b37624d1bd18647e2493b2c56234d7f32292dce8))
* **api:** OpenAPI spec update via Stainless API ([#876](https://github.com/cloudflare/cloudflare-typescript/issues/876)) ([55ee471](https://github.com/cloudflare/cloudflare-typescript/commit/55ee4715e41997472ea2bf09eb2d4ef0377c3e6f))
* **api:** OpenAPI spec update via Stainless API ([#877](https://github.com/cloudflare/cloudflare-typescript/issues/877)) ([2564da2](https://github.com/cloudflare/cloudflare-typescript/commit/2564da2d0ee5f7c7433d65329e6ffbf26900b05b))
* **api:** OpenAPI spec update via Stainless API ([#879](https://github.com/cloudflare/cloudflare-typescript/issues/879)) ([692e6fc](https://github.com/cloudflare/cloudflare-typescript/commit/692e6fc9508729925bd25953424fe7022055a782))
* **api:** OpenAPI spec update via Stainless API ([#880](https://github.com/cloudflare/cloudflare-typescript/issues/880)) ([260df4e](https://github.com/cloudflare/cloudflare-typescript/commit/260df4ef0f68325a78a6e46f100218ba7c03d6e8))
* **api:** OpenAPI spec update via Stainless API ([#881](https://github.com/cloudflare/cloudflare-typescript/issues/881)) ([40913d1](https://github.com/cloudflare/cloudflare-typescript/commit/40913d1f2c56a6861eb60e7ec9e66233fc2c970c))
* **api:** OpenAPI spec update via Stainless API ([#882](https://github.com/cloudflare/cloudflare-typescript/issues/882)) ([f09fb4a](https://github.com/cloudflare/cloudflare-typescript/commit/f09fb4adeef85bc65523e77311045a264c3056fb))
* **api:** OpenAPI spec update via Stainless API ([#883](https://github.com/cloudflare/cloudflare-typescript/issues/883)) ([f0a7452](https://github.com/cloudflare/cloudflare-typescript/commit/f0a7452b15e33a70e4ea7c3cf3968904731c5a8a))
* **api:** OpenAPI spec update via Stainless API ([#884](https://github.com/cloudflare/cloudflare-typescript/issues/884)) ([7f9f80b](https://github.com/cloudflare/cloudflare-typescript/commit/7f9f80be9c16769e37d3a8b84fa0399ecac3b884))
* **api:** OpenAPI spec update via Stainless API ([#885](https://github.com/cloudflare/cloudflare-typescript/issues/885)) ([7df9888](https://github.com/cloudflare/cloudflare-typescript/commit/7df9888ff7446be89d7d6fe0e6ce8770fe525190))
* **api:** OpenAPI spec update via Stainless API ([#886](https://github.com/cloudflare/cloudflare-typescript/issues/886)) ([5d27124](https://github.com/cloudflare/cloudflare-typescript/commit/5d2712406bfe8f288a1dccb038e41f0099b0e2a9))
* **api:** OpenAPI spec update via Stainless API ([#887](https://github.com/cloudflare/cloudflare-typescript/issues/887)) ([2e18495](https://github.com/cloudflare/cloudflare-typescript/commit/2e18495cfe502342d2be72ef56ebeaf625e060b8))
* **api:** OpenAPI spec update via Stainless API ([#888](https://github.com/cloudflare/cloudflare-typescript/issues/888)) ([d3c25cb](https://github.com/cloudflare/cloudflare-typescript/commit/d3c25cbdcac6bf59f3aaa9703eef4ca47bd1e932))
* **api:** OpenAPI spec update via Stainless API ([#889](https://github.com/cloudflare/cloudflare-typescript/issues/889)) ([cc1e283](https://github.com/cloudflare/cloudflare-typescript/commit/cc1e283a978b9d06d6493b928f0012f481e12bdd))
* **api:** OpenAPI spec update via Stainless API ([#890](https://github.com/cloudflare/cloudflare-typescript/issues/890)) ([5996129](https://github.com/cloudflare/cloudflare-typescript/commit/599612945d4b2f8bfe24e57cccf9dfbd28d38b97))
* **api:** OpenAPI spec update via Stainless API ([#891](https://github.com/cloudflare/cloudflare-typescript/issues/891)) ([cf9e4b9](https://github.com/cloudflare/cloudflare-typescript/commit/cf9e4b944ffe23fe0a48aea78d87f19bb4dc6a61))
* **api:** OpenAPI spec update via Stainless API ([#892](https://github.com/cloudflare/cloudflare-typescript/issues/892)) ([b0dbae6](https://github.com/cloudflare/cloudflare-typescript/commit/b0dbae6098a44e17498abcd4682ced371b908888))
* **api:** OpenAPI spec update via Stainless API ([#893](https://github.com/cloudflare/cloudflare-typescript/issues/893)) ([90e0520](https://github.com/cloudflare/cloudflare-typescript/commit/90e0520cbf848fe39c1db7ae066b48636d85b4d6))
* **api:** OpenAPI spec update via Stainless API ([#894](https://github.com/cloudflare/cloudflare-typescript/issues/894)) ([55535be](https://github.com/cloudflare/cloudflare-typescript/commit/55535be1261e48a9abffbf28b87a1b3dcca91a12))
* **api:** OpenAPI spec update via Stainless API ([#895](https://github.com/cloudflare/cloudflare-typescript/issues/895)) ([858190b](https://github.com/cloudflare/cloudflare-typescript/commit/858190b2c3a6bccbd028a886b67b0c6d818a46cb))
* **api:** OpenAPI spec update via Stainless API ([#896](https://github.com/cloudflare/cloudflare-typescript/issues/896)) ([7ceb4b7](https://github.com/cloudflare/cloudflare-typescript/commit/7ceb4b73fc7bad4a3921b77273be55716a276177))
* **api:** OpenAPI spec update via Stainless API ([#897](https://github.com/cloudflare/cloudflare-typescript/issues/897)) ([5830270](https://github.com/cloudflare/cloudflare-typescript/commit/58302708b1e1b7cc27afdb65fb66d89cf0d2fbaf))
* **api:** OpenAPI spec update via Stainless API ([#898](https://github.com/cloudflare/cloudflare-typescript/issues/898)) ([1be3891](https://github.com/cloudflare/cloudflare-typescript/commit/1be3891b3a0dbbe38730087a0efc8867c0809b92))
* **api:** OpenAPI spec update via Stainless API ([#899](https://github.com/cloudflare/cloudflare-typescript/issues/899)) ([68d3376](https://github.com/cloudflare/cloudflare-typescript/commit/68d337680f34e389cc2f9931cc14cc581f55715b))
* **api:** OpenAPI spec update via Stainless API ([#900](https://github.com/cloudflare/cloudflare-typescript/issues/900)) ([7835dbe](https://github.com/cloudflare/cloudflare-typescript/commit/7835dbe41b5fb4de3026df05185f50ef784b60af))
* **api:** OpenAPI spec update via Stainless API ([#901](https://github.com/cloudflare/cloudflare-typescript/issues/901)) ([575667c](https://github.com/cloudflare/cloudflare-typescript/commit/575667c759960dd504a397eb85d559f3a71b2695))
* **api:** OpenAPI spec update via Stainless API ([#902](https://github.com/cloudflare/cloudflare-typescript/issues/902)) ([7bb8af2](https://github.com/cloudflare/cloudflare-typescript/commit/7bb8af2ac8a07d72f060ef6d378e47d1dbdbb80d))
* **api:** OpenAPI spec update via Stainless API ([#903](https://github.com/cloudflare/cloudflare-typescript/issues/903)) ([056e033](https://github.com/cloudflare/cloudflare-typescript/commit/056e03372daf8a512e492310cbc0f16952277ad8))
* **api:** OpenAPI spec update via Stainless API ([#904](https://github.com/cloudflare/cloudflare-typescript/issues/904)) ([aefe0a5](https://github.com/cloudflare/cloudflare-typescript/commit/aefe0a549fadc944985e7b55c910203b62e4ea16))
* **api:** OpenAPI spec update via Stainless API ([#905](https://github.com/cloudflare/cloudflare-typescript/issues/905)) ([5ac6880](https://github.com/cloudflare/cloudflare-typescript/commit/5ac6880ce2bc1fdcaf7ffd283379b53e6e150ffe))
* **api:** OpenAPI spec update via Stainless API ([#906](https://github.com/cloudflare/cloudflare-typescript/issues/906)) ([337edc3](https://github.com/cloudflare/cloudflare-typescript/commit/337edc3fdd4b889c6cb31c5f49e06c831dee3c9a))
* **api:** OpenAPI spec update via Stainless API ([#907](https://github.com/cloudflare/cloudflare-typescript/issues/907)) ([f450531](https://github.com/cloudflare/cloudflare-typescript/commit/f4505315b3cbcf6cf877ecd0812b4f04858b3e06))
* **api:** OpenAPI spec update via Stainless API ([#908](https://github.com/cloudflare/cloudflare-typescript/issues/908)) ([d12763d](https://github.com/cloudflare/cloudflare-typescript/commit/d12763d49b47a9455146d8379c02435c8352d8bd))
* **api:** OpenAPI spec update via Stainless API ([#909](https://github.com/cloudflare/cloudflare-typescript/issues/909)) ([6826930](https://github.com/cloudflare/cloudflare-typescript/commit/68269307be1737dd973c371529a4f62b2c32441c))
* **api:** OpenAPI spec update via Stainless API ([#910](https://github.com/cloudflare/cloudflare-typescript/issues/910)) ([b015d51](https://github.com/cloudflare/cloudflare-typescript/commit/b015d510797060337081aabe2a51dae1a1960481))
* **api:** OpenAPI spec update via Stainless API ([#911](https://github.com/cloudflare/cloudflare-typescript/issues/911)) ([27211e2](https://github.com/cloudflare/cloudflare-typescript/commit/27211e2b17f77d41f65c3cac955de66e3896d2d8))
* **api:** OpenAPI spec update via Stainless API ([#912](https://github.com/cloudflare/cloudflare-typescript/issues/912)) ([845c57a](https://github.com/cloudflare/cloudflare-typescript/commit/845c57a68e0f9ec30bab763fff47ff7dfd509994))
* **api:** OpenAPI spec update via Stainless API ([#913](https://github.com/cloudflare/cloudflare-typescript/issues/913)) ([8030b69](https://github.com/cloudflare/cloudflare-typescript/commit/8030b6997abe4d910612737a260c17cc7ffae003))
* **api:** OpenAPI spec update via Stainless API ([#914](https://github.com/cloudflare/cloudflare-typescript/issues/914)) ([d962a85](https://github.com/cloudflare/cloudflare-typescript/commit/d962a85333af71e21efa956389ab8a720f5b9ed9))
* **api:** OpenAPI spec update via Stainless API ([#915](https://github.com/cloudflare/cloudflare-typescript/issues/915)) ([8978d75](https://github.com/cloudflare/cloudflare-typescript/commit/8978d7544cc72f3789419f28cc45ac5ff7b3fbb5))
* **api:** OpenAPI spec update via Stainless API ([#918](https://github.com/cloudflare/cloudflare-typescript/issues/918)) ([dab032b](https://github.com/cloudflare/cloudflare-typescript/commit/dab032b6ab6c064f281e4fa7b4a7afac48af55b7))
* **api:** OpenAPI spec update via Stainless API ([#919](https://github.com/cloudflare/cloudflare-typescript/issues/919)) ([a808842](https://github.com/cloudflare/cloudflare-typescript/commit/a808842a119b53815a11d1b9d9f347084b58dd74))
* **api:** OpenAPI spec update via Stainless API ([#920](https://github.com/cloudflare/cloudflare-typescript/issues/920)) ([8b28dd3](https://github.com/cloudflare/cloudflare-typescript/commit/8b28dd390cee6ce8220cb6420a63bcced067dcf6))
* **api:** OpenAPI spec update via Stainless API ([#921](https://github.com/cloudflare/cloudflare-typescript/issues/921)) ([c50a989](https://github.com/cloudflare/cloudflare-typescript/commit/c50a989f5e15fdea6408f99474b21679b26e1899))
* **api:** OpenAPI spec update via Stainless API ([#922](https://github.com/cloudflare/cloudflare-typescript/issues/922)) ([329a88e](https://github.com/cloudflare/cloudflare-typescript/commit/329a88e84f9871a83742dd9c68e7e7f9ac168c6b))
* **api:** OpenAPI spec update via Stainless API ([#923](https://github.com/cloudflare/cloudflare-typescript/issues/923)) ([c84f2ac](https://github.com/cloudflare/cloudflare-typescript/commit/c84f2ac04ef3b1b01d3ee04b92b6e2adcfe62fd3))
* **api:** OpenAPI spec update via Stainless API ([#924](https://github.com/cloudflare/cloudflare-typescript/issues/924)) ([daef7cb](https://github.com/cloudflare/cloudflare-typescript/commit/daef7cb50f595ec10f63ebb823378e862463d042))
* **api:** OpenAPI spec update via Stainless API ([#925](https://github.com/cloudflare/cloudflare-typescript/issues/925)) ([fca1f92](https://github.com/cloudflare/cloudflare-typescript/commit/fca1f920532a4e0a6099cd2b748f526277764dc5))
* **api:** OpenAPI spec update via Stainless API ([#926](https://github.com/cloudflare/cloudflare-typescript/issues/926)) ([8ea859b](https://github.com/cloudflare/cloudflare-typescript/commit/8ea859b4bfb0d2f71bd84d65dca2d570cab5d197))
* **api:** OpenAPI spec update via Stainless API ([#927](https://github.com/cloudflare/cloudflare-typescript/issues/927)) ([a9a394f](https://github.com/cloudflare/cloudflare-typescript/commit/a9a394f25369de3d5e17c165857ec5faff8a7208))
* **api:** OpenAPI spec update via Stainless API ([#928](https://github.com/cloudflare/cloudflare-typescript/issues/928)) ([eec8627](https://github.com/cloudflare/cloudflare-typescript/commit/eec86277b7751ac24fbe36d77c98bc82ce74728f))
* **api:** OpenAPI spec update via Stainless API ([#929](https://github.com/cloudflare/cloudflare-typescript/issues/929)) ([f0a4a53](https://github.com/cloudflare/cloudflare-typescript/commit/f0a4a53171e71252dccac9606fb165b28cf107df))
* **api:** OpenAPI spec update via Stainless API ([#930](https://github.com/cloudflare/cloudflare-typescript/issues/930)) ([7b04129](https://github.com/cloudflare/cloudflare-typescript/commit/7b0412935e844f2d00639a934bb5342ba07353a6))
* **api:** OpenAPI spec update via Stainless API ([#931](https://github.com/cloudflare/cloudflare-typescript/issues/931)) ([62e62a4](https://github.com/cloudflare/cloudflare-typescript/commit/62e62a47037f70c069d49ebf6bbff55e22ea6d84))
* **api:** OpenAPI spec update via Stainless API ([#932](https://github.com/cloudflare/cloudflare-typescript/issues/932)) ([d7d1b1d](https://github.com/cloudflare/cloudflare-typescript/commit/d7d1b1d73e19945b90978002f42134a84c2df301))
* **api:** OpenAPI spec update via Stainless API ([#933](https://github.com/cloudflare/cloudflare-typescript/issues/933)) ([abc89e9](https://github.com/cloudflare/cloudflare-typescript/commit/abc89e9f35bb9a55dbe3ca89bc34fc6d2d97a3ff))
* **api:** OpenAPI spec update via Stainless API ([#934](https://github.com/cloudflare/cloudflare-typescript/issues/934)) ([fcc954f](https://github.com/cloudflare/cloudflare-typescript/commit/fcc954f9e28d9e88d89452a4b184e6ca4ce36950))
* **api:** OpenAPI spec update via Stainless API ([#935](https://github.com/cloudflare/cloudflare-typescript/issues/935)) ([1718a27](https://github.com/cloudflare/cloudflare-typescript/commit/1718a2720f431ebce2c7f82537f1ebd296bdde06))
* **api:** OpenAPI spec update via Stainless API ([#936](https://github.com/cloudflare/cloudflare-typescript/issues/936)) ([3477321](https://github.com/cloudflare/cloudflare-typescript/commit/34773219459e20412bd9fd7d02647e1221b6b81e))
* **api:** OpenAPI spec update via Stainless API ([#937](https://github.com/cloudflare/cloudflare-typescript/issues/937)) ([0c006be](https://github.com/cloudflare/cloudflare-typescript/commit/0c006be0ee90e40cfaa7d21000080a72ebd18288))
* **api:** OpenAPI spec update via Stainless API ([#938](https://github.com/cloudflare/cloudflare-typescript/issues/938)) ([9ddfc9e](https://github.com/cloudflare/cloudflare-typescript/commit/9ddfc9e77f01462cde3e2863fddda56f80d341ab))
* **api:** OpenAPI spec update via Stainless API ([#939](https://github.com/cloudflare/cloudflare-typescript/issues/939)) ([a5999c7](https://github.com/cloudflare/cloudflare-typescript/commit/a5999c706ff9788d9f0da2d71b316c4b00ac10fd))
* **api:** OpenAPI spec update via Stainless API ([#940](https://github.com/cloudflare/cloudflare-typescript/issues/940)) ([3204d36](https://github.com/cloudflare/cloudflare-typescript/commit/3204d36098e220c32ba93018ae314845bc94ab5f))
* **api:** OpenAPI spec update via Stainless API ([#941](https://github.com/cloudflare/cloudflare-typescript/issues/941)) ([883b69b](https://github.com/cloudflare/cloudflare-typescript/commit/883b69bc60e6de4bcf68e6fc29f4e8674f30e693))
* **api:** OpenAPI spec update via Stainless API ([#942](https://github.com/cloudflare/cloudflare-typescript/issues/942)) ([36d26ab](https://github.com/cloudflare/cloudflare-typescript/commit/36d26ab56bd457ddcb805ef018e77454c5b22681))
* **api:** OpenAPI spec update via Stainless API ([#943](https://github.com/cloudflare/cloudflare-typescript/issues/943)) ([60a86d9](https://github.com/cloudflare/cloudflare-typescript/commit/60a86d94911f58959acfe70c6b0192aa50a656f5))
* **api:** OpenAPI spec update via Stainless API ([#944](https://github.com/cloudflare/cloudflare-typescript/issues/944)) ([03590a8](https://github.com/cloudflare/cloudflare-typescript/commit/03590a87325fbfeaba5292f6c07ab7880c0b5027))
* **api:** OpenAPI spec update via Stainless API ([#945](https://github.com/cloudflare/cloudflare-typescript/issues/945)) ([1710e79](https://github.com/cloudflare/cloudflare-typescript/commit/1710e799b64b402a929b849b274b15d0869cccaf))
* **api:** OpenAPI spec update via Stainless API ([#946](https://github.com/cloudflare/cloudflare-typescript/issues/946)) ([8b304eb](https://github.com/cloudflare/cloudflare-typescript/commit/8b304ebe80baa37c9a266b3f95f9b88f6503f2c9))
* **api:** OpenAPI spec update via Stainless API ([#947](https://github.com/cloudflare/cloudflare-typescript/issues/947)) ([8124989](https://github.com/cloudflare/cloudflare-typescript/commit/8124989ea79127c227a5086fb0b1ec63378e187e))
* **api:** OpenAPI spec update via Stainless API ([#948](https://github.com/cloudflare/cloudflare-typescript/issues/948)) ([e4b3743](https://github.com/cloudflare/cloudflare-typescript/commit/e4b3743bc90419ba9166fcd41114a56def799176))
* **api:** OpenAPI spec update via Stainless API ([#949](https://github.com/cloudflare/cloudflare-typescript/issues/949)) ([b78f2c3](https://github.com/cloudflare/cloudflare-typescript/commit/b78f2c3e2a1d0b2d3d3c95df30e8f5107d9c4811))
* **api:** OpenAPI spec update via Stainless API ([#950](https://github.com/cloudflare/cloudflare-typescript/issues/950)) ([e19209d](https://github.com/cloudflare/cloudflare-typescript/commit/e19209d01c19dd8d82f89140bd1abe4116386b1a))
* **api:** OpenAPI spec update via Stainless API ([#957](https://github.com/cloudflare/cloudflare-typescript/issues/957)) ([b0e29cd](https://github.com/cloudflare/cloudflare-typescript/commit/b0e29cda20219a6dc0f20ad6350713c0a60978df))
* **api:** OpenAPI spec update via Stainless API ([#958](https://github.com/cloudflare/cloudflare-typescript/issues/958)) ([00f21ed](https://github.com/cloudflare/cloudflare-typescript/commit/00f21ed2ad951b6b6d04206f6c8ee61fd9106a9e))
* **api:** OpenAPI spec update via Stainless API ([#959](https://github.com/cloudflare/cloudflare-typescript/issues/959)) ([3f1e096](https://github.com/cloudflare/cloudflare-typescript/commit/3f1e0966d1fea15207259af9c1d278853e14424c))
* **api:** OpenAPI spec update via Stainless API ([#960](https://github.com/cloudflare/cloudflare-typescript/issues/960)) ([1337f72](https://github.com/cloudflare/cloudflare-typescript/commit/1337f72bb08ef9dfef24f2c0d735bda1d018b2d2))
* **api:** OpenAPI spec update via Stainless API ([#961](https://github.com/cloudflare/cloudflare-typescript/issues/961)) ([fe180b2](https://github.com/cloudflare/cloudflare-typescript/commit/fe180b2af8eab4f4a78ebf6c1021af63facadcef))
* **api:** OpenAPI spec update via Stainless API ([#962](https://github.com/cloudflare/cloudflare-typescript/issues/962)) ([d7fdc60](https://github.com/cloudflare/cloudflare-typescript/commit/d7fdc607bdbf493e853a6132d9d874e334bd28ac))
* **api:** OpenAPI spec update via Stainless API ([#963](https://github.com/cloudflare/cloudflare-typescript/issues/963)) ([b205c69](https://github.com/cloudflare/cloudflare-typescript/commit/b205c6994d6d93870b6e5994b2141dd25f0ef61b))
* **api:** OpenAPI spec update via Stainless API ([#964](https://github.com/cloudflare/cloudflare-typescript/issues/964)) ([d61d6b2](https://github.com/cloudflare/cloudflare-typescript/commit/d61d6b2feb0912177fcab9b51473359afe003fd5))
* **api:** OpenAPI spec update via Stainless API ([#965](https://github.com/cloudflare/cloudflare-typescript/issues/965)) ([05d2a32](https://github.com/cloudflare/cloudflare-typescript/commit/05d2a32fe6c5f9a471a4ecf4b74c718229f4637b))
* **api:** OpenAPI spec update via Stainless API ([#966](https://github.com/cloudflare/cloudflare-typescript/issues/966)) ([ab5b744](https://github.com/cloudflare/cloudflare-typescript/commit/ab5b7442390cb9c44c9c6adc862736ed8653e89a))
* **api:** OpenAPI spec update via Stainless API ([#967](https://github.com/cloudflare/cloudflare-typescript/issues/967)) ([bc2a69b](https://github.com/cloudflare/cloudflare-typescript/commit/bc2a69b15dd1f243ca7cac1ffb89568e8305558c))
* **api:** OpenAPI spec update via Stainless API ([#968](https://github.com/cloudflare/cloudflare-typescript/issues/968)) ([c393f21](https://github.com/cloudflare/cloudflare-typescript/commit/c393f2138adc99c315af1e0fcf00a4fa620f8ca7))
* **api:** OpenAPI spec update via Stainless API ([#969](https://github.com/cloudflare/cloudflare-typescript/issues/969)) ([2b0c205](https://github.com/cloudflare/cloudflare-typescript/commit/2b0c2057f4db8bbf1d62add93d0f0864973dfb07))
* **api:** OpenAPI spec update via Stainless API ([#970](https://github.com/cloudflare/cloudflare-typescript/issues/970)) ([36b87d7](https://github.com/cloudflare/cloudflare-typescript/commit/36b87d723f0ebe833eb7383d4684bc4ad6cff5c3))
* **api:** update via SDK Studio ([#670](https://github.com/cloudflare/cloudflare-typescript/issues/670)) ([14f40c3](https://github.com/cloudflare/cloudflare-typescript/commit/14f40c3cddaec0aff0e66e2db74840b362c70e22))
* **api:** update via SDK Studio ([#671](https://github.com/cloudflare/cloudflare-typescript/issues/671)) ([9ea20eb](https://github.com/cloudflare/cloudflare-typescript/commit/9ea20ebfed3a21c10d2b1d6a7134d438f2957bad))
* **api:** update via SDK Studio ([#675](https://github.com/cloudflare/cloudflare-typescript/issues/675)) ([49be1e6](https://github.com/cloudflare/cloudflare-typescript/commit/49be1e68e70ad9dd104c9decf3553e33dbb934a4))
* **api:** update via SDK Studio ([#676](https://github.com/cloudflare/cloudflare-typescript/issues/676)) ([1fd5e47](https://github.com/cloudflare/cloudflare-typescript/commit/1fd5e47cf08fbdd84f031d9ecb018567d5df6d70))
* **api:** update via SDK Studio ([#729](https://github.com/cloudflare/cloudflare-typescript/issues/729)) ([fdbb4d5](https://github.com/cloudflare/cloudflare-typescript/commit/fdbb4d5df1d2b7c146df8e9da6c182a6b7c009bc))
* **api:** update via SDK Studio ([#732](https://github.com/cloudflare/cloudflare-typescript/issues/732)) ([b4a451d](https://github.com/cloudflare/cloudflare-typescript/commit/b4a451dff830a9efbc917756d7f1070d98374e20))
* **api:** update via SDK Studio ([#736](https://github.com/cloudflare/cloudflare-typescript/issues/736)) ([8529ec0](https://github.com/cloudflare/cloudflare-typescript/commit/8529ec04394abce63ab8d1d66cbd584db72870d2))
* **api:** update via SDK Studio ([#737](https://github.com/cloudflare/cloudflare-typescript/issues/737)) ([05bcd55](https://github.com/cloudflare/cloudflare-typescript/commit/05bcd55d40a1dc97f6b93d806a45f8b2c440d770))
* **api:** update via SDK Studio ([#738](https://github.com/cloudflare/cloudflare-typescript/issues/738)) ([1867957](https://github.com/cloudflare/cloudflare-typescript/commit/1867957e97a522f1162b096af9b126f99573018e))
* **api:** update via SDK Studio ([#764](https://github.com/cloudflare/cloudflare-typescript/issues/764)) ([d268a6c](https://github.com/cloudflare/cloudflare-typescript/commit/d268a6c299cb8c6ad0eed7b323c38fa03b285f7b))
* **api:** update via SDK Studio ([#790](https://github.com/cloudflare/cloudflare-typescript/issues/790)) ([6d79974](https://github.com/cloudflare/cloudflare-typescript/commit/6d799746e0024e1e7c5d5c6cf18dd6ccb1f436b0))
* **api:** update via SDK Studio ([#791](https://github.com/cloudflare/cloudflare-typescript/issues/791)) ([0113c95](https://github.com/cloudflare/cloudflare-typescript/commit/0113c9532ac94366a3a4d5cd39bf6390b5fda38b))
* **api:** update via SDK Studio ([#823](https://github.com/cloudflare/cloudflare-typescript/issues/823)) ([c04bccb](https://github.com/cloudflare/cloudflare-typescript/commit/c04bccb7d785447c1b680d555f3eb517374e90d6))
* **api:** update via SDK Studio ([#824](https://github.com/cloudflare/cloudflare-typescript/issues/824)) ([49007d9](https://github.com/cloudflare/cloudflare-typescript/commit/49007d917e325bf3c5f8af11af804fd2ec26d451))
* **api:** update via SDK Studio ([#867](https://github.com/cloudflare/cloudflare-typescript/issues/867)) ([868c6de](https://github.com/cloudflare/cloudflare-typescript/commit/868c6de4708094ddea9de1e88cc67ab487d11ee8))
* **api:** update via SDK Studio ([#878](https://github.com/cloudflare/cloudflare-typescript/issues/878)) ([0fbfd60](https://github.com/cloudflare/cloudflare-typescript/commit/0fbfd60a4efc04236ba729f2fe22d58332d940c6))
* **api:** update via SDK Studio ([#916](https://github.com/cloudflare/cloudflare-typescript/issues/916)) ([8c2f2e9](https://github.com/cloudflare/cloudflare-typescript/commit/8c2f2e9001312618109428f227deeeb46fdbdd9b))
* **api:** update via SDK Studio ([#917](https://github.com/cloudflare/cloudflare-typescript/issues/917)) ([b7f254e](https://github.com/cloudflare/cloudflare-typescript/commit/b7f254e405bba70818a13ab8aab24439dad1dbd4))
* **api:** update via SDK Studio ([#951](https://github.com/cloudflare/cloudflare-typescript/issues/951)) ([b79aa7e](https://github.com/cloudflare/cloudflare-typescript/commit/b79aa7ed6e3d5ee7570acdbdffeb020796c2add1))
* **api:** update via SDK Studio ([#952](https://github.com/cloudflare/cloudflare-typescript/issues/952)) ([bf75d50](https://github.com/cloudflare/cloudflare-typescript/commit/bf75d5001f238d5891184d8ba52fc6a4dc958b72))
* **api:** update via SDK Studio ([#954](https://github.com/cloudflare/cloudflare-typescript/issues/954)) ([658dd9b](https://github.com/cloudflare/cloudflare-typescript/commit/658dd9b1196b05edaba5b7ec10481b94f421e7c2))
* **api:** update via SDK Studio ([#955](https://github.com/cloudflare/cloudflare-typescript/issues/955)) ([91a0b33](https://github.com/cloudflare/cloudflare-typescript/commit/91a0b33663f406140d7497447d9be1472fed463b))
* **api:** update via SDK Studio ([#956](https://github.com/cloudflare/cloudflare-typescript/issues/956)) ([b96c064](https://github.com/cloudflare/cloudflare-typescript/commit/b96c064b436fe02e1c1110fc3d75a7531caaccb9))

## 3.2.0 (2024-05-08)

Full Changelog: [v3.1.0...v3.2.0](https://github.com/cloudflare/cloudflare-typescript/compare/v3.1.0...v3.2.0)

### Features

* **api:** OpenAPI spec update via Stainless API ([#371](https://github.com/cloudflare/cloudflare-typescript/issues/371)) ([c21073a](https://github.com/cloudflare/cloudflare-typescript/commit/c21073a7ec6fd23fc4c087508a0c23c70c069cde))
* **api:** OpenAPI spec update via Stainless API ([#373](https://github.com/cloudflare/cloudflare-typescript/issues/373)) ([647a603](https://github.com/cloudflare/cloudflare-typescript/commit/647a60397a4ec8249d8e53fbf199503e03ce2e42))
* **api:** OpenAPI spec update via Stainless API ([#375](https://github.com/cloudflare/cloudflare-typescript/issues/375)) ([2157ac0](https://github.com/cloudflare/cloudflare-typescript/commit/2157ac0defa017fe65df1d07e909c7d030f77594))
* **api:** OpenAPI spec update via Stainless API ([#376](https://github.com/cloudflare/cloudflare-typescript/issues/376)) ([1039d82](https://github.com/cloudflare/cloudflare-typescript/commit/1039d82d4ccad9592d1d90e6092933ce762a7287))
* **api:** OpenAPI spec update via Stainless API ([#377](https://github.com/cloudflare/cloudflare-typescript/issues/377)) ([2b86d84](https://github.com/cloudflare/cloudflare-typescript/commit/2b86d845f8ee3c0e0e2f22c627ec631a34cae260))
* **api:** OpenAPI spec update via Stainless API ([#378](https://github.com/cloudflare/cloudflare-typescript/issues/378)) ([978f0f2](https://github.com/cloudflare/cloudflare-typescript/commit/978f0f2262e6828cd0ea58ff4510358685159a7a))
* **api:** OpenAPI spec update via Stainless API ([#379](https://github.com/cloudflare/cloudflare-typescript/issues/379)) ([ccfef79](https://github.com/cloudflare/cloudflare-typescript/commit/ccfef791de4e8a56f6c5a65b525676ffdb274161))
* **api:** OpenAPI spec update via Stainless API ([#380](https://github.com/cloudflare/cloudflare-typescript/issues/380)) ([2747929](https://github.com/cloudflare/cloudflare-typescript/commit/2747929a4dbe28b4fad60934e368ba6224d817c6))
* **api:** OpenAPI spec update via Stainless API ([#382](https://github.com/cloudflare/cloudflare-typescript/issues/382)) ([3e8cfb1](https://github.com/cloudflare/cloudflare-typescript/commit/3e8cfb13da84ec9283a0af710fcc5d41c00bf006))
* **api:** OpenAPI spec update via Stainless API ([#383](https://github.com/cloudflare/cloudflare-typescript/issues/383)) ([07bb075](https://github.com/cloudflare/cloudflare-typescript/commit/07bb075e6841df5976701a5a3dbf8374ccc2055d))
* **api:** OpenAPI spec update via Stainless API ([#384](https://github.com/cloudflare/cloudflare-typescript/issues/384)) ([0d4a136](https://github.com/cloudflare/cloudflare-typescript/commit/0d4a136c34f26373eaec09a18982a1fc7b9473a2))
* **api:** OpenAPI spec update via Stainless API ([#385](https://github.com/cloudflare/cloudflare-typescript/issues/385)) ([7c50283](https://github.com/cloudflare/cloudflare-typescript/commit/7c50283c8644ca90b08541e03674c2963fa1a32c))
* **api:** OpenAPI spec update via Stainless API ([#386](https://github.com/cloudflare/cloudflare-typescript/issues/386)) ([8311d11](https://github.com/cloudflare/cloudflare-typescript/commit/8311d11bffb1289986eb67c64ac9595fcfda87ac))
* **api:** OpenAPI spec update via Stainless API ([#387](https://github.com/cloudflare/cloudflare-typescript/issues/387)) ([b9b9b02](https://github.com/cloudflare/cloudflare-typescript/commit/b9b9b024d46bff003703fadcb251bedbca66379b))
* **api:** OpenAPI spec update via Stainless API ([#388](https://github.com/cloudflare/cloudflare-typescript/issues/388)) ([2e6c806](https://github.com/cloudflare/cloudflare-typescript/commit/2e6c8061c754dea5fee931a572ba316a68cc37a3))
* **api:** OpenAPI spec update via Stainless API ([#389](https://github.com/cloudflare/cloudflare-typescript/issues/389)) ([3fc0ac5](https://github.com/cloudflare/cloudflare-typescript/commit/3fc0ac5e65a2bf7e1a3e2e48157236e9bd0e85e0))
* **api:** OpenAPI spec update via Stainless API ([#390](https://github.com/cloudflare/cloudflare-typescript/issues/390)) ([760e64f](https://github.com/cloudflare/cloudflare-typescript/commit/760e64faf0fb863788f126ec4dcb6444c6147f64))
* **api:** OpenAPI spec update via Stainless API ([#391](https://github.com/cloudflare/cloudflare-typescript/issues/391)) ([9073c8d](https://github.com/cloudflare/cloudflare-typescript/commit/9073c8d9eee78e6af6e42958e50f6125e287f6f8))
* **api:** OpenAPI spec update via Stainless API ([#392](https://github.com/cloudflare/cloudflare-typescript/issues/392)) ([225612e](https://github.com/cloudflare/cloudflare-typescript/commit/225612ecc9eaa4faa56a205e41f8c89b95f1cdc4))
* **api:** OpenAPI spec update via Stainless API ([#394](https://github.com/cloudflare/cloudflare-typescript/issues/394)) ([d65f036](https://github.com/cloudflare/cloudflare-typescript/commit/d65f036dee389b5cff362429d384358b7cbeeeea))
* **api:** OpenAPI spec update via Stainless API ([#395](https://github.com/cloudflare/cloudflare-typescript/issues/395)) ([510511c](https://github.com/cloudflare/cloudflare-typescript/commit/510511c4be8f6f1112e851dbb1fc0a7aafa3b3eb))
* **api:** OpenAPI spec update via Stainless API ([#396](https://github.com/cloudflare/cloudflare-typescript/issues/396)) ([cd783f4](https://github.com/cloudflare/cloudflare-typescript/commit/cd783f4f17b102e0d03715333dc4b6fc26e61e88))
* **api:** OpenAPI spec update via Stainless API ([#397](https://github.com/cloudflare/cloudflare-typescript/issues/397)) ([07cd648](https://github.com/cloudflare/cloudflare-typescript/commit/07cd648d74af0e982eb5cbea45f2bfd346ae2703))
* **api:** OpenAPI spec update via Stainless API ([#398](https://github.com/cloudflare/cloudflare-typescript/issues/398)) ([cc4e28a](https://github.com/cloudflare/cloudflare-typescript/commit/cc4e28a4b420a8ebc7b9448149483dcfe9539c42))
* **api:** OpenAPI spec update via Stainless API ([#399](https://github.com/cloudflare/cloudflare-typescript/issues/399)) ([47c297a](https://github.com/cloudflare/cloudflare-typescript/commit/47c297a4bd74ccd4f1f3e9fbcc2fd9c2f4e355c0))
* **api:** OpenAPI spec update via Stainless API ([#400](https://github.com/cloudflare/cloudflare-typescript/issues/400)) ([dbae367](https://github.com/cloudflare/cloudflare-typescript/commit/dbae367428379029c30c08cf31c56c31cbab305b))
* **api:** OpenAPI spec update via Stainless API ([#401](https://github.com/cloudflare/cloudflare-typescript/issues/401)) ([1f61499](https://github.com/cloudflare/cloudflare-typescript/commit/1f6149932346eebcce6fb780cfbbaf426f432593))
* **api:** OpenAPI spec update via Stainless API ([#402](https://github.com/cloudflare/cloudflare-typescript/issues/402)) ([489f647](https://github.com/cloudflare/cloudflare-typescript/commit/489f6476080444d393331dc41556f6ed034e421c))
* **api:** OpenAPI spec update via Stainless API ([#403](https://github.com/cloudflare/cloudflare-typescript/issues/403)) ([2c689ad](https://github.com/cloudflare/cloudflare-typescript/commit/2c689ad6fa6c9c43c2016a30a1a2948b94521094))
* **api:** OpenAPI spec update via Stainless API ([#404](https://github.com/cloudflare/cloudflare-typescript/issues/404)) ([9e7bbfe](https://github.com/cloudflare/cloudflare-typescript/commit/9e7bbfe0888241a726cc78418cb03f7106a4e327))
* **api:** OpenAPI spec update via Stainless API ([#405](https://github.com/cloudflare/cloudflare-typescript/issues/405)) ([c8d13ee](https://github.com/cloudflare/cloudflare-typescript/commit/c8d13ee547831f727db9828591c775830354e24b))
* **api:** OpenAPI spec update via Stainless API ([#406](https://github.com/cloudflare/cloudflare-typescript/issues/406)) ([f5861eb](https://github.com/cloudflare/cloudflare-typescript/commit/f5861ebc0692f8e6802952205d9ba192c59b58ac))
* **api:** OpenAPI spec update via Stainless API ([#407](https://github.com/cloudflare/cloudflare-typescript/issues/407)) ([c7f67d4](https://github.com/cloudflare/cloudflare-typescript/commit/c7f67d4c311552d0179cbfa3898920f453459471))
* **api:** OpenAPI spec update via Stainless API ([#408](https://github.com/cloudflare/cloudflare-typescript/issues/408)) ([02090a6](https://github.com/cloudflare/cloudflare-typescript/commit/02090a6ddc1d9a44b6cad905bd3ecbe0ee3a7c37))
* **api:** OpenAPI spec update via Stainless API ([#409](https://github.com/cloudflare/cloudflare-typescript/issues/409)) ([b03d041](https://github.com/cloudflare/cloudflare-typescript/commit/b03d04170d415a052963cb47a2f5b90ec09807f4))
* **api:** OpenAPI spec update via Stainless API ([#410](https://github.com/cloudflare/cloudflare-typescript/issues/410)) ([bc63dee](https://github.com/cloudflare/cloudflare-typescript/commit/bc63dee425c5e82220e4ce6b916b5395095bb41d))
* **api:** OpenAPI spec update via Stainless API ([#411](https://github.com/cloudflare/cloudflare-typescript/issues/411)) ([67a0730](https://github.com/cloudflare/cloudflare-typescript/commit/67a07305b14d9a79980b1e4fcce9598fa3f4dce6))
* **api:** OpenAPI spec update via Stainless API ([#414](https://github.com/cloudflare/cloudflare-typescript/issues/414)) ([ce41a47](https://github.com/cloudflare/cloudflare-typescript/commit/ce41a47984a99bc29536b5478dbec268475b7d53))
* **api:** OpenAPI spec update via Stainless API ([#416](https://github.com/cloudflare/cloudflare-typescript/issues/416)) ([cdf4ee4](https://github.com/cloudflare/cloudflare-typescript/commit/cdf4ee46c78fea04aa60ce6ff0b90b798734e913))
* **api:** OpenAPI spec update via Stainless API ([#417](https://github.com/cloudflare/cloudflare-typescript/issues/417)) ([bbacffe](https://github.com/cloudflare/cloudflare-typescript/commit/bbacffea7b942319e379fae4f2da285eb3e06d99))
* **api:** OpenAPI spec update via Stainless API ([#418](https://github.com/cloudflare/cloudflare-typescript/issues/418)) ([9256d06](https://github.com/cloudflare/cloudflare-typescript/commit/9256d0656e875cdbc45816d149b744b8489591ae))
* **api:** OpenAPI spec update via Stainless API ([#419](https://github.com/cloudflare/cloudflare-typescript/issues/419)) ([5628bc9](https://github.com/cloudflare/cloudflare-typescript/commit/5628bc99a11432f671b4789c38cdcc99efb48188))
* **api:** OpenAPI spec update via Stainless API ([#420](https://github.com/cloudflare/cloudflare-typescript/issues/420)) ([66f7bb6](https://github.com/cloudflare/cloudflare-typescript/commit/66f7bb64094f16b812f611848c68e413746771a1))
* **api:** OpenAPI spec update via Stainless API ([#422](https://github.com/cloudflare/cloudflare-typescript/issues/422)) ([e9c649d](https://github.com/cloudflare/cloudflare-typescript/commit/e9c649d2b4a4bce5bb01d8495e072f078128bc95))
* **api:** OpenAPI spec update via Stainless API ([#423](https://github.com/cloudflare/cloudflare-typescript/issues/423)) ([fb7e704](https://github.com/cloudflare/cloudflare-typescript/commit/fb7e7040b9d596237195a96f0a95f1d23252605d))
* **api:** OpenAPI spec update via Stainless API ([#424](https://github.com/cloudflare/cloudflare-typescript/issues/424)) ([85f4e21](https://github.com/cloudflare/cloudflare-typescript/commit/85f4e2114cf2c22bff1dd90bd4e51804bb5ec0f3))
* **api:** OpenAPI spec update via Stainless API ([#425](https://github.com/cloudflare/cloudflare-typescript/issues/425)) ([267a17d](https://github.com/cloudflare/cloudflare-typescript/commit/267a17ddefb476862d0e6eab7a35a80211b1baa6))
* **api:** OpenAPI spec update via Stainless API ([#426](https://github.com/cloudflare/cloudflare-typescript/issues/426)) ([071102f](https://github.com/cloudflare/cloudflare-typescript/commit/071102f9979b80fb833e6c682ed6d2ac5e252ef7))
* **api:** OpenAPI spec update via Stainless API ([#427](https://github.com/cloudflare/cloudflare-typescript/issues/427)) ([d7993dc](https://github.com/cloudflare/cloudflare-typescript/commit/d7993dc519ad990edfb8a6d9dbf60fba676d9efe))
* **api:** OpenAPI spec update via Stainless API ([#428](https://github.com/cloudflare/cloudflare-typescript/issues/428)) ([3e39431](https://github.com/cloudflare/cloudflare-typescript/commit/3e39431e9e4835f4dde600f04dc610ec57c3cf56))
* **api:** OpenAPI spec update via Stainless API ([#430](https://github.com/cloudflare/cloudflare-typescript/issues/430)) ([10f0c5c](https://github.com/cloudflare/cloudflare-typescript/commit/10f0c5cbf7b36bba5eacf85a4776081dfee2ae33))
* **api:** OpenAPI spec update via Stainless API ([#432](https://github.com/cloudflare/cloudflare-typescript/issues/432)) ([bbb1c62](https://github.com/cloudflare/cloudflare-typescript/commit/bbb1c623f88210e08f46a15ce2f81305a3233aeb))
* **api:** OpenAPI spec update via Stainless API ([#433](https://github.com/cloudflare/cloudflare-typescript/issues/433)) ([fbb0c43](https://github.com/cloudflare/cloudflare-typescript/commit/fbb0c432d5f7233ce4487a2a4fedacf1ff98837b))
* **api:** OpenAPI spec update via Stainless API ([#434](https://github.com/cloudflare/cloudflare-typescript/issues/434)) ([7255fec](https://github.com/cloudflare/cloudflare-typescript/commit/7255fece863684404d8934b73111f0d22ebfcf39))
* **api:** OpenAPI spec update via Stainless API ([#435](https://github.com/cloudflare/cloudflare-typescript/issues/435)) ([77d7da9](https://github.com/cloudflare/cloudflare-typescript/commit/77d7da982db1b293e29159ed313f40bcf126963e))
* **api:** OpenAPI spec update via Stainless API ([#436](https://github.com/cloudflare/cloudflare-typescript/issues/436)) ([04d5bd8](https://github.com/cloudflare/cloudflare-typescript/commit/04d5bd8496dcfa9a5b4fabf72d479e301e57744d))
* **api:** OpenAPI spec update via Stainless API ([#437](https://github.com/cloudflare/cloudflare-typescript/issues/437)) ([4333b34](https://github.com/cloudflare/cloudflare-typescript/commit/4333b347cb24714971e9be3c010b0ebe2bb40bbd))
* **api:** OpenAPI spec update via Stainless API ([#438](https://github.com/cloudflare/cloudflare-typescript/issues/438)) ([69a59ad](https://github.com/cloudflare/cloudflare-typescript/commit/69a59ad769697daebc4534ffe84d7b949149790c))
* **api:** OpenAPI spec update via Stainless API ([#439](https://github.com/cloudflare/cloudflare-typescript/issues/439)) ([1e391f9](https://github.com/cloudflare/cloudflare-typescript/commit/1e391f91c8a0a59b4ab0537e8ac1f0f64d9fb790))
* **api:** OpenAPI spec update via Stainless API ([#440](https://github.com/cloudflare/cloudflare-typescript/issues/440)) ([8b87eb0](https://github.com/cloudflare/cloudflare-typescript/commit/8b87eb00ae88bedc6e1fbf696eba0e59acb51c65))
* **api:** OpenAPI spec update via Stainless API ([#441](https://github.com/cloudflare/cloudflare-typescript/issues/441)) ([13f3d4f](https://github.com/cloudflare/cloudflare-typescript/commit/13f3d4f7e27a2f80522e2cc6ce9f5c6dc3b4ab37))
* **api:** OpenAPI spec update via Stainless API ([#442](https://github.com/cloudflare/cloudflare-typescript/issues/442)) ([257c3dd](https://github.com/cloudflare/cloudflare-typescript/commit/257c3dd3907fb9f3dc360a1e145ed77462315a10))
* **api:** OpenAPI spec update via Stainless API ([#443](https://github.com/cloudflare/cloudflare-typescript/issues/443)) ([bf1020a](https://github.com/cloudflare/cloudflare-typescript/commit/bf1020acb886f3334d9b234574a75bbdcb164f8e))
* **api:** OpenAPI spec update via Stainless API ([#444](https://github.com/cloudflare/cloudflare-typescript/issues/444)) ([82a0638](https://github.com/cloudflare/cloudflare-typescript/commit/82a06389163359fe61ba2567f785d4b43552eaa4))
* **api:** OpenAPI spec update via Stainless API ([#445](https://github.com/cloudflare/cloudflare-typescript/issues/445)) ([803eafe](https://github.com/cloudflare/cloudflare-typescript/commit/803eafef06037ae8755b5f28c592a9eab9e7a691))
* **api:** OpenAPI spec update via Stainless API ([#446](https://github.com/cloudflare/cloudflare-typescript/issues/446)) ([67aee8d](https://github.com/cloudflare/cloudflare-typescript/commit/67aee8d1639a405149d05363ab37c46c5651314e))
* **api:** OpenAPI spec update via Stainless API ([#447](https://github.com/cloudflare/cloudflare-typescript/issues/447)) ([7d8dfd2](https://github.com/cloudflare/cloudflare-typescript/commit/7d8dfd267e1df3b5d8bb10f20e918a008cf5ef6d))
* **api:** OpenAPI spec update via Stainless API ([#448](https://github.com/cloudflare/cloudflare-typescript/issues/448)) ([b3c75c1](https://github.com/cloudflare/cloudflare-typescript/commit/b3c75c11a232c707e536ac75cdbb7a4ca6bcc1ea))
* **api:** OpenAPI spec update via Stainless API ([#449](https://github.com/cloudflare/cloudflare-typescript/issues/449)) ([2d9a628](https://github.com/cloudflare/cloudflare-typescript/commit/2d9a628c87c72db45f9d5b135ccfa0ed8543a25e))
* **api:** OpenAPI spec update via Stainless API ([#450](https://github.com/cloudflare/cloudflare-typescript/issues/450)) ([fd20a92](https://github.com/cloudflare/cloudflare-typescript/commit/fd20a92856e734e85db5cbefccd68d748b6ce60b))
* **api:** OpenAPI spec update via Stainless API ([#451](https://github.com/cloudflare/cloudflare-typescript/issues/451)) ([aefafc0](https://github.com/cloudflare/cloudflare-typescript/commit/aefafc079d9994105967ac4229a0c6793513b2fe))
* **api:** OpenAPI spec update via Stainless API ([#452](https://github.com/cloudflare/cloudflare-typescript/issues/452)) ([c93b6cc](https://github.com/cloudflare/cloudflare-typescript/commit/c93b6ccb0ac0dcf19c0e4352698d05bc0ccd30ae))
* **api:** OpenAPI spec update via Stainless API ([#453](https://github.com/cloudflare/cloudflare-typescript/issues/453)) ([6a27c88](https://github.com/cloudflare/cloudflare-typescript/commit/6a27c8854b35d82730c36ec5f4a06175c0a354bb))
* **api:** OpenAPI spec update via Stainless API ([#454](https://github.com/cloudflare/cloudflare-typescript/issues/454)) ([3550554](https://github.com/cloudflare/cloudflare-typescript/commit/355055428e331b2c8423322027b62ea981b55ceb))
* **api:** OpenAPI spec update via Stainless API ([#455](https://github.com/cloudflare/cloudflare-typescript/issues/455)) ([12127fa](https://github.com/cloudflare/cloudflare-typescript/commit/12127fa978d146054194013fb4fb3304ae45f68b))
* **api:** OpenAPI spec update via Stainless API ([#456](https://github.com/cloudflare/cloudflare-typescript/issues/456)) ([ce279c8](https://github.com/cloudflare/cloudflare-typescript/commit/ce279c8664aeab1f64936543d06d294d3b65011f))
* **api:** OpenAPI spec update via Stainless API ([#457](https://github.com/cloudflare/cloudflare-typescript/issues/457)) ([30f343d](https://github.com/cloudflare/cloudflare-typescript/commit/30f343d79fa8330aa6fb249f7597e4c5a906c48b))
* **api:** OpenAPI spec update via Stainless API ([#458](https://github.com/cloudflare/cloudflare-typescript/issues/458)) ([d5cc4a3](https://github.com/cloudflare/cloudflare-typescript/commit/d5cc4a33d68fa852ff99d1034d9fa7a70f175762))
* **api:** OpenAPI spec update via Stainless API ([#459](https://github.com/cloudflare/cloudflare-typescript/issues/459)) ([6de950d](https://github.com/cloudflare/cloudflare-typescript/commit/6de950d5860f005bfcd348fdb3eab73f9888c29a))
* **api:** OpenAPI spec update via Stainless API ([#460](https://github.com/cloudflare/cloudflare-typescript/issues/460)) ([ed49803](https://github.com/cloudflare/cloudflare-typescript/commit/ed49803a2126108393bed527d308b9e25f84144e))
* **api:** OpenAPI spec update via Stainless API ([#461](https://github.com/cloudflare/cloudflare-typescript/issues/461)) ([e4ab4f1](https://github.com/cloudflare/cloudflare-typescript/commit/e4ab4f1153e34c8b16038f0f484b92d177a9a356))
* **api:** OpenAPI spec update via Stainless API ([#462](https://github.com/cloudflare/cloudflare-typescript/issues/462)) ([fe45910](https://github.com/cloudflare/cloudflare-typescript/commit/fe459106ec96a93919b8decf92ac9373075659c2))
* **api:** OpenAPI spec update via Stainless API ([#463](https://github.com/cloudflare/cloudflare-typescript/issues/463)) ([a479255](https://github.com/cloudflare/cloudflare-typescript/commit/a4792553c4103f692499ea20a4a90ce67a243844))
* **api:** OpenAPI spec update via Stainless API ([#464](https://github.com/cloudflare/cloudflare-typescript/issues/464)) ([68d5d52](https://github.com/cloudflare/cloudflare-typescript/commit/68d5d52996a2042239281621a82fea7f4e7bd8f0))
* **api:** OpenAPI spec update via Stainless API ([#465](https://github.com/cloudflare/cloudflare-typescript/issues/465)) ([09a52c2](https://github.com/cloudflare/cloudflare-typescript/commit/09a52c253917bad684a2186de2d0fa5f24fdb84b))
* **api:** OpenAPI spec update via Stainless API ([#466](https://github.com/cloudflare/cloudflare-typescript/issues/466)) ([c4e3a10](https://github.com/cloudflare/cloudflare-typescript/commit/c4e3a100f6cc746601bd6c95982554dadb977b2a))
* **api:** OpenAPI spec update via Stainless API ([#467](https://github.com/cloudflare/cloudflare-typescript/issues/467)) ([35375e6](https://github.com/cloudflare/cloudflare-typescript/commit/35375e6de6cea8067af81328be2c331ed0f5882b))
* **api:** OpenAPI spec update via Stainless API ([#470](https://github.com/cloudflare/cloudflare-typescript/issues/470)) ([08332a0](https://github.com/cloudflare/cloudflare-typescript/commit/08332a0dea1ec2e289f31e2dcbf865e9cef6d8d5))
* **api:** OpenAPI spec update via Stainless API ([#471](https://github.com/cloudflare/cloudflare-typescript/issues/471)) ([f28f0d7](https://github.com/cloudflare/cloudflare-typescript/commit/f28f0d78c3fba2e1a15599991b03af19f14391a3))
* **api:** OpenAPI spec update via Stainless API ([#473](https://github.com/cloudflare/cloudflare-typescript/issues/473)) ([e071e59](https://github.com/cloudflare/cloudflare-typescript/commit/e071e5944e3a4436a2b178e984d9e4899bfd81f4))
* **api:** OpenAPI spec update via Stainless API ([#474](https://github.com/cloudflare/cloudflare-typescript/issues/474)) ([b369a83](https://github.com/cloudflare/cloudflare-typescript/commit/b369a831e50b4db19fea13f9569c698c6df495d5))
* **api:** OpenAPI spec update via Stainless API ([#475](https://github.com/cloudflare/cloudflare-typescript/issues/475)) ([17ee89e](https://github.com/cloudflare/cloudflare-typescript/commit/17ee89e14fb9dffef7fec14a00e9f7f1a7e16a94))
* **api:** OpenAPI spec update via Stainless API ([#476](https://github.com/cloudflare/cloudflare-typescript/issues/476)) ([0803b5b](https://github.com/cloudflare/cloudflare-typescript/commit/0803b5b6f45cd4192bc446a1618a33485c5faf23))
* **api:** OpenAPI spec update via Stainless API ([#477](https://github.com/cloudflare/cloudflare-typescript/issues/477)) ([486a19d](https://github.com/cloudflare/cloudflare-typescript/commit/486a19d320432f0dffe52fd66840bc77d8dc2868))
* **api:** update via SDK Studio ([#374](https://github.com/cloudflare/cloudflare-typescript/issues/374)) ([fca6253](https://github.com/cloudflare/cloudflare-typescript/commit/fca6253313b655d3452ff447f0b4ecdbec3fec18))
* **api:** update via SDK Studio ([#381](https://github.com/cloudflare/cloudflare-typescript/issues/381)) ([090e4dd](https://github.com/cloudflare/cloudflare-typescript/commit/090e4dd7e62cae01016b4d05d7c9fc577f595aa0))
* **api:** update via SDK Studio ([#393](https://github.com/cloudflare/cloudflare-typescript/issues/393)) ([431d2a9](https://github.com/cloudflare/cloudflare-typescript/commit/431d2a97c4cdc028c8ad958e231c470a9fb6492e))
* **api:** update via SDK Studio ([#415](https://github.com/cloudflare/cloudflare-typescript/issues/415)) ([8ad7042](https://github.com/cloudflare/cloudflare-typescript/commit/8ad7042db3c3121c46ef714c66641b994ff31334))
* **api:** update via SDK Studio ([#421](https://github.com/cloudflare/cloudflare-typescript/issues/421)) ([d8bd619](https://github.com/cloudflare/cloudflare-typescript/commit/d8bd619c638e5577c8d8a76bbf53c6f9242552b7))
* **api:** update via SDK Studio ([#429](https://github.com/cloudflare/cloudflare-typescript/issues/429)) ([9c2b961](https://github.com/cloudflare/cloudflare-typescript/commit/9c2b961bb03dd3c788f6c30a0cef29ff946c3431))
* **api:** update via SDK Studio ([#431](https://github.com/cloudflare/cloudflare-typescript/issues/431)) ([73b2a0c](https://github.com/cloudflare/cloudflare-typescript/commit/73b2a0c349a54e491f588c77ec075205764109b8))
* **api:** update via SDK Studio ([#468](https://github.com/cloudflare/cloudflare-typescript/issues/468)) ([71b3707](https://github.com/cloudflare/cloudflare-typescript/commit/71b37073559c06b95f2aa242a02faad0695d5293))
* **api:** update via SDK Studio ([#469](https://github.com/cloudflare/cloudflare-typescript/issues/469)) ([fac8095](https://github.com/cloudflare/cloudflare-typescript/commit/fac8095643618d6e304c8c94e92dfb3087360141))
* **api:** update via SDK Studio ([#472](https://github.com/cloudflare/cloudflare-typescript/issues/472)) ([edf2a7e](https://github.com/cloudflare/cloudflare-typescript/commit/edf2a7e1b48cb2ebf79d97eff936094f230aa3cf))
* **api:** update via SDK Studio ([#479](https://github.com/cloudflare/cloudflare-typescript/issues/479)) ([546e3e0](https://github.com/cloudflare/cloudflare-typescript/commit/546e3e0baa838560c02582c4492e74e9bb9d4cb0))
* **api:** update via SDK Studio ([#480](https://github.com/cloudflare/cloudflare-typescript/issues/480)) ([d498b37](https://github.com/cloudflare/cloudflare-typescript/commit/d498b372188f6f9240e04a2f6b2cf3bd7a0e9b56))
* **api:** update via SDK Studio ([#481](https://github.com/cloudflare/cloudflare-typescript/issues/481)) ([7363259](https://github.com/cloudflare/cloudflare-typescript/commit/7363259ccfc5b7a0e1d3bf12b5d854d81b28e6e5))
* **api:** update via SDK Studio ([#482](https://github.com/cloudflare/cloudflare-typescript/issues/482)) ([5c55bee](https://github.com/cloudflare/cloudflare-typescript/commit/5c55beef2af16ccbb4aa2a0186f0316e8dce92c9))
* **api:** update via SDK Studio ([#483](https://github.com/cloudflare/cloudflare-typescript/issues/483)) ([b27aa06](https://github.com/cloudflare/cloudflare-typescript/commit/b27aa0681f3b72657479dc56763fb060ec55c702))
* **api:** update via SDK Studio ([#484](https://github.com/cloudflare/cloudflare-typescript/issues/484)) ([bc21852](https://github.com/cloudflare/cloudflare-typescript/commit/bc2185299ac3eb01c6b92365a34e897a95551a73))
* **api:** update via SDK Studio ([#485](https://github.com/cloudflare/cloudflare-typescript/issues/485)) ([72c9a7a](https://github.com/cloudflare/cloudflare-typescript/commit/72c9a7a4c10b4f38586456d289649c69e1c380cf))
* **api:** update via SDK Studio ([#486](https://github.com/cloudflare/cloudflare-typescript/issues/486)) ([a114625](https://github.com/cloudflare/cloudflare-typescript/commit/a114625363314a886bbc7fe88fd77e226f77699e))
* **api:** update via SDK Studio ([#487](https://github.com/cloudflare/cloudflare-typescript/issues/487)) ([67f7f49](https://github.com/cloudflare/cloudflare-typescript/commit/67f7f494f60acb89bf6573d2342d5e5302e4dcf3))
* **api:** update via SDK Studio ([#488](https://github.com/cloudflare/cloudflare-typescript/issues/488)) ([c2df805](https://github.com/cloudflare/cloudflare-typescript/commit/c2df805fca8af1939ad881c6e514c63f9beed297))
* **api:** update via SDK Studio ([#489](https://github.com/cloudflare/cloudflare-typescript/issues/489)) ([010ad14](https://github.com/cloudflare/cloudflare-typescript/commit/010ad148bac46f6a74f470b687dad115228b1aaf))
* **api:** update via SDK Studio ([#490](https://github.com/cloudflare/cloudflare-typescript/issues/490)) ([06d9aa2](https://github.com/cloudflare/cloudflare-typescript/commit/06d9aa2e18b5a6ae21ae414a5980800cb82af5e0))
* **api:** update via SDK Studio ([#491](https://github.com/cloudflare/cloudflare-typescript/issues/491)) ([4224579](https://github.com/cloudflare/cloudflare-typescript/commit/4224579809f16073e4d5f898af26e55413e269a2))
* **api:** update via SDK Studio ([#492](https://github.com/cloudflare/cloudflare-typescript/issues/492)) ([d7d3d3c](https://github.com/cloudflare/cloudflare-typescript/commit/d7d3d3c023db097feb7394c843ddf7bc4195428b))
* **api:** update via SDK Studio ([#494](https://github.com/cloudflare/cloudflare-typescript/issues/494)) ([807a650](https://github.com/cloudflare/cloudflare-typescript/commit/807a650a7d757050e6a74cbad719824246817372))
* **api:** update via SDK Studio ([#495](https://github.com/cloudflare/cloudflare-typescript/issues/495)) ([06e1c13](https://github.com/cloudflare/cloudflare-typescript/commit/06e1c13e885ac2dbe1f2d87f99615bac21c873c6))


### Chores

* rebuild project due to oas spec rename ([#412](https://github.com/cloudflare/cloudflare-typescript/issues/412)) ([d31d5d6](https://github.com/cloudflare/cloudflare-typescript/commit/d31d5d6fbcd46f3f2b3a626be3a146441754000e))

## 3.1.0 (2024-04-23)

Full Changelog: [v3.0.0...v3.1.0](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0...v3.1.0)

### Features

* **api:** OpenAPI spec update via Stainless API ([#221](https://github.com/cloudflare/cloudflare-typescript/issues/221)) ([c4d94ec](https://github.com/cloudflare/cloudflare-typescript/commit/c4d94eccfba7b8718ad2a7ba500ac1313ef4b55c))
* **api:** OpenAPI spec update via Stainless API ([#223](https://github.com/cloudflare/cloudflare-typescript/issues/223)) ([7cfe8f4](https://github.com/cloudflare/cloudflare-typescript/commit/7cfe8f4800a75639d96ac32839d979978b643110))
* **api:** OpenAPI spec update via Stainless API ([#224](https://github.com/cloudflare/cloudflare-typescript/issues/224)) ([72cb5b4](https://github.com/cloudflare/cloudflare-typescript/commit/72cb5b4d158bf8f35e2ae885abfd1c5a5226b4f0))
* **api:** OpenAPI spec update via Stainless API ([#225](https://github.com/cloudflare/cloudflare-typescript/issues/225)) ([8d71777](https://github.com/cloudflare/cloudflare-typescript/commit/8d717776225e89aaacdf3a91a62340a1ef5639ec))
* **api:** OpenAPI spec update via Stainless API ([#226](https://github.com/cloudflare/cloudflare-typescript/issues/226)) ([c6b2a75](https://github.com/cloudflare/cloudflare-typescript/commit/c6b2a75f1838708e40d495e89f7a73ea24b24409))
* **api:** OpenAPI spec update via Stainless API ([#227](https://github.com/cloudflare/cloudflare-typescript/issues/227)) ([006d524](https://github.com/cloudflare/cloudflare-typescript/commit/006d524d58a7a796e01a23763af2d5c35c10f8c3))
* **api:** OpenAPI spec update via Stainless API ([#228](https://github.com/cloudflare/cloudflare-typescript/issues/228)) ([613da61](https://github.com/cloudflare/cloudflare-typescript/commit/613da6137afdfb6431dd5b6816fb8d0493b9ed43))
* **api:** OpenAPI spec update via Stainless API ([#229](https://github.com/cloudflare/cloudflare-typescript/issues/229)) ([2f22b0b](https://github.com/cloudflare/cloudflare-typescript/commit/2f22b0bcdb49c64230abd679eb5127a2e5521913))
* **api:** OpenAPI spec update via Stainless API ([#237](https://github.com/cloudflare/cloudflare-typescript/issues/237)) ([9013310](https://github.com/cloudflare/cloudflare-typescript/commit/90133103eb5f409540c139f0e59c531f1c17d980))
* **api:** OpenAPI spec update via Stainless API ([#238](https://github.com/cloudflare/cloudflare-typescript/issues/238)) ([39f4b40](https://github.com/cloudflare/cloudflare-typescript/commit/39f4b409c9701bfaa793856d0c48d2e43434bb07))
* **api:** OpenAPI spec update via Stainless API ([#239](https://github.com/cloudflare/cloudflare-typescript/issues/239)) ([7c1e66f](https://github.com/cloudflare/cloudflare-typescript/commit/7c1e66f90b47448b8af816059b294cb6adb21bd5))
* **api:** OpenAPI spec update via Stainless API ([#244](https://github.com/cloudflare/cloudflare-typescript/issues/244)) ([9191ea0](https://github.com/cloudflare/cloudflare-typescript/commit/9191ea09d18321d83e4fe9065a00515498eb2399))
* **api:** OpenAPI spec update via Stainless API ([#285](https://github.com/cloudflare/cloudflare-typescript/issues/285)) ([e9b10b4](https://github.com/cloudflare/cloudflare-typescript/commit/e9b10b4dfff83da4655b68c86812d3d3647cbd91))
* **api:** OpenAPI spec update via Stainless API ([#290](https://github.com/cloudflare/cloudflare-typescript/issues/290)) ([9187feb](https://github.com/cloudflare/cloudflare-typescript/commit/9187feb8af2fba1da7bde0cbc593187010383d3e))
* **api:** OpenAPI spec update via Stainless API ([#291](https://github.com/cloudflare/cloudflare-typescript/issues/291)) ([bb16aeb](https://github.com/cloudflare/cloudflare-typescript/commit/bb16aebcd0767cc392d5fe4e1f31cabbfbf7a2dc))
* **api:** OpenAPI spec update via Stainless API ([#292](https://github.com/cloudflare/cloudflare-typescript/issues/292)) ([d7b5433](https://github.com/cloudflare/cloudflare-typescript/commit/d7b543371ab2ba7e90db70f528d136363fc92769))
* **api:** OpenAPI spec update via Stainless API ([#293](https://github.com/cloudflare/cloudflare-typescript/issues/293)) ([aab12f6](https://github.com/cloudflare/cloudflare-typescript/commit/aab12f664530b2c08d63eaffaba014a954ba1fc4))
* **api:** OpenAPI spec update via Stainless API ([#294](https://github.com/cloudflare/cloudflare-typescript/issues/294)) ([c5f75c6](https://github.com/cloudflare/cloudflare-typescript/commit/c5f75c648c48dff51bc517844911fd7b64c02adb))
* **api:** OpenAPI spec update via Stainless API ([#295](https://github.com/cloudflare/cloudflare-typescript/issues/295)) ([df66312](https://github.com/cloudflare/cloudflare-typescript/commit/df66312c7f4f12f4627d9eb7dbaa810b49586557))
* **api:** OpenAPI spec update via Stainless API ([#316](https://github.com/cloudflare/cloudflare-typescript/issues/316)) ([70f4748](https://github.com/cloudflare/cloudflare-typescript/commit/70f47485c6769c856d59d4d7a907193e4d68cfea))
* **api:** OpenAPI spec update via Stainless API ([#317](https://github.com/cloudflare/cloudflare-typescript/issues/317)) ([e6ac75b](https://github.com/cloudflare/cloudflare-typescript/commit/e6ac75b1d3a570a919e49e1879a3ea205af1a90d))
* **api:** OpenAPI spec update via Stainless API ([#318](https://github.com/cloudflare/cloudflare-typescript/issues/318)) ([ce63512](https://github.com/cloudflare/cloudflare-typescript/commit/ce635120e3d8fa74e7ca7a49ea473da643e44f7c))
* **api:** OpenAPI spec update via Stainless API ([#319](https://github.com/cloudflare/cloudflare-typescript/issues/319)) ([5e43d81](https://github.com/cloudflare/cloudflare-typescript/commit/5e43d81ee3b35a8ddb0806798352debafa3f3070))
* **api:** OpenAPI spec update via Stainless API ([#320](https://github.com/cloudflare/cloudflare-typescript/issues/320)) ([87135d2](https://github.com/cloudflare/cloudflare-typescript/commit/87135d290c4f049d4996b38130624be2448db0b7))
* **api:** OpenAPI spec update via Stainless API ([#321](https://github.com/cloudflare/cloudflare-typescript/issues/321)) ([554b69e](https://github.com/cloudflare/cloudflare-typescript/commit/554b69efbef1cd19ba58ffbd056c4807431dc776))
* **api:** OpenAPI spec update via Stainless API ([#332](https://github.com/cloudflare/cloudflare-typescript/issues/332)) ([c3f1288](https://github.com/cloudflare/cloudflare-typescript/commit/c3f1288dc53a2f07c306f702222ef4b2fcad9c58))
* **api:** OpenAPI spec update via Stainless API ([#334](https://github.com/cloudflare/cloudflare-typescript/issues/334)) ([c6d52a1](https://github.com/cloudflare/cloudflare-typescript/commit/c6d52a14488186947a9eece590931a75f086e3b5))
* **api:** OpenAPI spec update via Stainless API ([#335](https://github.com/cloudflare/cloudflare-typescript/issues/335)) ([4a7d801](https://github.com/cloudflare/cloudflare-typescript/commit/4a7d801005c1fdd70a2cb5bcee8dd5790ae1fcfc))
* **api:** OpenAPI spec update via Stainless API ([#336](https://github.com/cloudflare/cloudflare-typescript/issues/336)) ([24cf070](https://github.com/cloudflare/cloudflare-typescript/commit/24cf070de97960f74e6966248e9a3f065806ffe2))
* **api:** OpenAPI spec update via Stainless API ([#337](https://github.com/cloudflare/cloudflare-typescript/issues/337)) ([d54ce52](https://github.com/cloudflare/cloudflare-typescript/commit/d54ce52c655efa03e2ddea474a66e0e5a5ef01e4))
* **api:** OpenAPI spec update via Stainless API ([#338](https://github.com/cloudflare/cloudflare-typescript/issues/338)) ([14e5fed](https://github.com/cloudflare/cloudflare-typescript/commit/14e5fed94150a06729eab08055de5e4f6fac652d))
* **api:** OpenAPI spec update via Stainless API ([#340](https://github.com/cloudflare/cloudflare-typescript/issues/340)) ([6f29f9f](https://github.com/cloudflare/cloudflare-typescript/commit/6f29f9f13ff96322a7bc9037c4e61fe7d8b8c7f2))
* **api:** OpenAPI spec update via Stainless API ([#341](https://github.com/cloudflare/cloudflare-typescript/issues/341)) ([bd5fdbd](https://github.com/cloudflare/cloudflare-typescript/commit/bd5fdbdde465e1636d1b120b3039edd3726a102d))
* **api:** OpenAPI spec update via Stainless API ([#342](https://github.com/cloudflare/cloudflare-typescript/issues/342)) ([a001213](https://github.com/cloudflare/cloudflare-typescript/commit/a001213ba23f122e68372ee7c10c4a803fe855a2))
* **api:** OpenAPI spec update via Stainless API ([#343](https://github.com/cloudflare/cloudflare-typescript/issues/343)) ([3a16b16](https://github.com/cloudflare/cloudflare-typescript/commit/3a16b163560f8d34fcd9a9e542d97422e40222bb))
* **api:** OpenAPI spec update via Stainless API ([#344](https://github.com/cloudflare/cloudflare-typescript/issues/344)) ([034877e](https://github.com/cloudflare/cloudflare-typescript/commit/034877e52c8a2862dcb1ad212e0767b948c78dc0))
* **api:** OpenAPI spec update via Stainless API ([#345](https://github.com/cloudflare/cloudflare-typescript/issues/345)) ([c9247fa](https://github.com/cloudflare/cloudflare-typescript/commit/c9247faa293ffb4e4196cb7ee4c34fad6a645599))
* **api:** OpenAPI spec update via Stainless API ([#346](https://github.com/cloudflare/cloudflare-typescript/issues/346)) ([953b5b0](https://github.com/cloudflare/cloudflare-typescript/commit/953b5b02af184b4b458d1f16b995b18a0aedb5c0))
* **api:** OpenAPI spec update via Stainless API ([#347](https://github.com/cloudflare/cloudflare-typescript/issues/347)) ([97f6cf1](https://github.com/cloudflare/cloudflare-typescript/commit/97f6cf14d940e79fad1396a9372f36414a9a427e))
* **api:** OpenAPI spec update via Stainless API ([#348](https://github.com/cloudflare/cloudflare-typescript/issues/348)) ([225e487](https://github.com/cloudflare/cloudflare-typescript/commit/225e487ccf186f18088cfb3089cc73a46d5db7f4))
* **api:** OpenAPI spec update via Stainless API ([#349](https://github.com/cloudflare/cloudflare-typescript/issues/349)) ([865bfbe](https://github.com/cloudflare/cloudflare-typescript/commit/865bfbe07515b95c1649bcf3a0ce3c677222ea8e))
* **api:** OpenAPI spec update via Stainless API ([#350](https://github.com/cloudflare/cloudflare-typescript/issues/350)) ([63c0da2](https://github.com/cloudflare/cloudflare-typescript/commit/63c0da2f205171de87207f50157f0b50d2b946c8))
* **api:** OpenAPI spec update via Stainless API ([#355](https://github.com/cloudflare/cloudflare-typescript/issues/355)) ([5e7b68a](https://github.com/cloudflare/cloudflare-typescript/commit/5e7b68acdc1581f0c4ee4be2fef56ece92c8d6c7))
* **api:** OpenAPI spec update via Stainless API ([#362](https://github.com/cloudflare/cloudflare-typescript/issues/362)) ([2024ee4](https://github.com/cloudflare/cloudflare-typescript/commit/2024ee426686ecb8931803111c30bf94104e0235))
* **api:** OpenAPI spec update via Stainless API ([#363](https://github.com/cloudflare/cloudflare-typescript/issues/363)) ([72ce33c](https://github.com/cloudflare/cloudflare-typescript/commit/72ce33ce57ec3342e1e2c3878d884aaee1867bdd))
* **api:** OpenAPI spec update via Stainless API ([#364](https://github.com/cloudflare/cloudflare-typescript/issues/364)) ([78b0049](https://github.com/cloudflare/cloudflare-typescript/commit/78b00499e2c08bcde5563b195abc683af808abbf))
* **api:** OpenAPI spec update via Stainless API ([#370](https://github.com/cloudflare/cloudflare-typescript/issues/370)) ([9df7463](https://github.com/cloudflare/cloudflare-typescript/commit/9df746309d95cffc95c76187618ac40b5108851c))
* **api:** update via SDK Studio ([#230](https://github.com/cloudflare/cloudflare-typescript/issues/230)) ([bf7ce08](https://github.com/cloudflare/cloudflare-typescript/commit/bf7ce086d0a54ce8bacfd905786683517b4bb8fe))
* **api:** update via SDK Studio ([#232](https://github.com/cloudflare/cloudflare-typescript/issues/232)) ([278f0e3](https://github.com/cloudflare/cloudflare-typescript/commit/278f0e38d4d5038208aa0fdd306c266a143ea4c5))
* **api:** update via SDK Studio ([#233](https://github.com/cloudflare/cloudflare-typescript/issues/233)) ([faa2f33](https://github.com/cloudflare/cloudflare-typescript/commit/faa2f338eff9b10264975386e45285fbc9c65eb1))
* **api:** update via SDK Studio ([#234](https://github.com/cloudflare/cloudflare-typescript/issues/234)) ([c9a9a70](https://github.com/cloudflare/cloudflare-typescript/commit/c9a9a70d3d0a1d60f0ffd6dd77c9bbff7428dba4))
* **api:** update via SDK Studio ([#235](https://github.com/cloudflare/cloudflare-typescript/issues/235)) ([22fd73c](https://github.com/cloudflare/cloudflare-typescript/commit/22fd73c8547595bcc61e47a8eb444ea526f950e1))
* **api:** update via SDK Studio ([#236](https://github.com/cloudflare/cloudflare-typescript/issues/236)) ([bd1bff8](https://github.com/cloudflare/cloudflare-typescript/commit/bd1bff880660620c24e6306dd6644473d9ae5c31))
* **api:** update via SDK Studio ([#240](https://github.com/cloudflare/cloudflare-typescript/issues/240)) ([0019f33](https://github.com/cloudflare/cloudflare-typescript/commit/0019f333439504cda687dcb373d592fedc8aebe7))
* **api:** update via SDK Studio ([#241](https://github.com/cloudflare/cloudflare-typescript/issues/241)) ([2b1161a](https://github.com/cloudflare/cloudflare-typescript/commit/2b1161aa3285d4ee93e075fe10e8ecafa1696a43))
* **api:** update via SDK Studio ([#242](https://github.com/cloudflare/cloudflare-typescript/issues/242)) ([7792e24](https://github.com/cloudflare/cloudflare-typescript/commit/7792e24c349ed7dcb11e2b437c1e7e7e191554ac))
* **api:** update via SDK Studio ([#243](https://github.com/cloudflare/cloudflare-typescript/issues/243)) ([1da44f8](https://github.com/cloudflare/cloudflare-typescript/commit/1da44f8dc099bbab8f0816d70e2cb84f508b9855))
* **api:** update via SDK Studio ([#245](https://github.com/cloudflare/cloudflare-typescript/issues/245)) ([39de41d](https://github.com/cloudflare/cloudflare-typescript/commit/39de41d44c86c9f35672610b986f52abb6ed262a))
* **api:** update via SDK Studio ([#246](https://github.com/cloudflare/cloudflare-typescript/issues/246)) ([ca272e8](https://github.com/cloudflare/cloudflare-typescript/commit/ca272e8c6ff2678dcf584ecf3bf3b3f4ca5ed23e))
* **api:** update via SDK Studio ([#247](https://github.com/cloudflare/cloudflare-typescript/issues/247)) ([63a7163](https://github.com/cloudflare/cloudflare-typescript/commit/63a716382cbe6dbaecdcab364dc27fbab7a0bc7c))
* **api:** update via SDK Studio ([#248](https://github.com/cloudflare/cloudflare-typescript/issues/248)) ([9f4bba3](https://github.com/cloudflare/cloudflare-typescript/commit/9f4bba3ade9f627a4af2278d09126e981fc4fd7b))
* **api:** update via SDK Studio ([#249](https://github.com/cloudflare/cloudflare-typescript/issues/249)) ([b5096b8](https://github.com/cloudflare/cloudflare-typescript/commit/b5096b878ac6a138e2308d7c02918f2ca63b66d9))
* **api:** update via SDK Studio ([#250](https://github.com/cloudflare/cloudflare-typescript/issues/250)) ([4dab1eb](https://github.com/cloudflare/cloudflare-typescript/commit/4dab1eb0352ee188b89ac059bd5d6fde179c0e27))
* **api:** update via SDK Studio ([#251](https://github.com/cloudflare/cloudflare-typescript/issues/251)) ([18a49f5](https://github.com/cloudflare/cloudflare-typescript/commit/18a49f5fa35b6ff88e2c7e3010a5ea805de665a7))
* **api:** update via SDK Studio ([#252](https://github.com/cloudflare/cloudflare-typescript/issues/252)) ([0e1b49b](https://github.com/cloudflare/cloudflare-typescript/commit/0e1b49bb267624f21b5fe2ee4b7db69b1a3ebb9b))
* **api:** update via SDK Studio ([#253](https://github.com/cloudflare/cloudflare-typescript/issues/253)) ([b7c2205](https://github.com/cloudflare/cloudflare-typescript/commit/b7c2205807107a59d31a6e9bb4bea0b3bbe11327))
* **api:** update via SDK Studio ([#254](https://github.com/cloudflare/cloudflare-typescript/issues/254)) ([3464a12](https://github.com/cloudflare/cloudflare-typescript/commit/3464a1299066301658f903949bddc3d925e2ab38))
* **api:** update via SDK Studio ([#255](https://github.com/cloudflare/cloudflare-typescript/issues/255)) ([66e8c22](https://github.com/cloudflare/cloudflare-typescript/commit/66e8c228d852a720219d2c636caa2683f16d6d3a))
* **api:** update via SDK Studio ([#256](https://github.com/cloudflare/cloudflare-typescript/issues/256)) ([cbc4bc7](https://github.com/cloudflare/cloudflare-typescript/commit/cbc4bc75c2c81de5224bb9700ad3b9793d3d0da2))
* **api:** update via SDK Studio ([#257](https://github.com/cloudflare/cloudflare-typescript/issues/257)) ([818267a](https://github.com/cloudflare/cloudflare-typescript/commit/818267a920809b93d8732f72ed3f94f721356c6e))
* **api:** update via SDK Studio ([#258](https://github.com/cloudflare/cloudflare-typescript/issues/258)) ([1255730](https://github.com/cloudflare/cloudflare-typescript/commit/1255730306cffc038645c21c20f38af5e9bc7984))
* **api:** update via SDK Studio ([#259](https://github.com/cloudflare/cloudflare-typescript/issues/259)) ([5febcf8](https://github.com/cloudflare/cloudflare-typescript/commit/5febcf80eda448c897d3fc9bb6e3bbdbd8aaa01e))
* **api:** update via SDK Studio ([#260](https://github.com/cloudflare/cloudflare-typescript/issues/260)) ([95f3d30](https://github.com/cloudflare/cloudflare-typescript/commit/95f3d301e4fb231146452514f655f21255299ff6))
* **api:** update via SDK Studio ([#261](https://github.com/cloudflare/cloudflare-typescript/issues/261)) ([971a57b](https://github.com/cloudflare/cloudflare-typescript/commit/971a57b69e526cc598eeba6a802a24fcf2e10935))
* **api:** update via SDK Studio ([#262](https://github.com/cloudflare/cloudflare-typescript/issues/262)) ([5f221df](https://github.com/cloudflare/cloudflare-typescript/commit/5f221df8eecfaaf91158e0711afa06718e352e7f))
* **api:** update via SDK Studio ([#263](https://github.com/cloudflare/cloudflare-typescript/issues/263)) ([0790bad](https://github.com/cloudflare/cloudflare-typescript/commit/0790bad6e687552380d871fb89c8ccb892893f06))
* **api:** update via SDK Studio ([#264](https://github.com/cloudflare/cloudflare-typescript/issues/264)) ([c7eebd2](https://github.com/cloudflare/cloudflare-typescript/commit/c7eebd26cb3d139a59bee64cf239c1cd7a9b822e))
* **api:** update via SDK Studio ([#265](https://github.com/cloudflare/cloudflare-typescript/issues/265)) ([312dba0](https://github.com/cloudflare/cloudflare-typescript/commit/312dba0fb56d87bbedc087a901374bcab4ee1d42))
* **api:** update via SDK Studio ([#266](https://github.com/cloudflare/cloudflare-typescript/issues/266)) ([182aa26](https://github.com/cloudflare/cloudflare-typescript/commit/182aa268db4e64544601e398f26298251fa85c5c))
* **api:** update via SDK Studio ([#267](https://github.com/cloudflare/cloudflare-typescript/issues/267)) ([46f3d96](https://github.com/cloudflare/cloudflare-typescript/commit/46f3d967aeec5e65a0caf416212da703056c54a2))
* **api:** update via SDK Studio ([#268](https://github.com/cloudflare/cloudflare-typescript/issues/268)) ([63d3bfa](https://github.com/cloudflare/cloudflare-typescript/commit/63d3bfada21465717ae905b7c36e135b8f309eb2))
* **api:** update via SDK Studio ([#269](https://github.com/cloudflare/cloudflare-typescript/issues/269)) ([037097f](https://github.com/cloudflare/cloudflare-typescript/commit/037097faa627452b16a51bb253c6a9464fe8939c))
* **api:** update via SDK Studio ([#270](https://github.com/cloudflare/cloudflare-typescript/issues/270)) ([c088545](https://github.com/cloudflare/cloudflare-typescript/commit/c088545c5b84c472cb8f1751b21cc1e78f7b36be))
* **api:** update via SDK Studio ([#271](https://github.com/cloudflare/cloudflare-typescript/issues/271)) ([facc70f](https://github.com/cloudflare/cloudflare-typescript/commit/facc70ff12f73c24edb06f1a4fab02acf4ef1643))
* **api:** update via SDK Studio ([#272](https://github.com/cloudflare/cloudflare-typescript/issues/272)) ([e19e495](https://github.com/cloudflare/cloudflare-typescript/commit/e19e495727fe4394dc9879ec28d8ea0cf4cd3435))
* **api:** update via SDK Studio ([#273](https://github.com/cloudflare/cloudflare-typescript/issues/273)) ([4dbe423](https://github.com/cloudflare/cloudflare-typescript/commit/4dbe42349b3e95f9973f6d0af6c763a3702b9ff4))
* **api:** update via SDK Studio ([#274](https://github.com/cloudflare/cloudflare-typescript/issues/274)) ([8d0d47a](https://github.com/cloudflare/cloudflare-typescript/commit/8d0d47ad7c77ff9daf6480b7ec7ef50bda7b6f5e))
* **api:** update via SDK Studio ([#275](https://github.com/cloudflare/cloudflare-typescript/issues/275)) ([8653d7e](https://github.com/cloudflare/cloudflare-typescript/commit/8653d7e8792c49782404d4bdbdca7b9eb493b43b))
* **api:** update via SDK Studio ([#276](https://github.com/cloudflare/cloudflare-typescript/issues/276)) ([4de093d](https://github.com/cloudflare/cloudflare-typescript/commit/4de093d7104f9f6425fb71461a1c2efacfc4b242))
* **api:** update via SDK Studio ([#277](https://github.com/cloudflare/cloudflare-typescript/issues/277)) ([0a7bb85](https://github.com/cloudflare/cloudflare-typescript/commit/0a7bb85a7b8dc4ba784b1b27dfa7274e3452d06b))
* **api:** update via SDK Studio ([#278](https://github.com/cloudflare/cloudflare-typescript/issues/278)) ([28fd0fe](https://github.com/cloudflare/cloudflare-typescript/commit/28fd0fe56f826af81a58005fd6c89a8ab2275667))
* **api:** update via SDK Studio ([#279](https://github.com/cloudflare/cloudflare-typescript/issues/279)) ([41cf25d](https://github.com/cloudflare/cloudflare-typescript/commit/41cf25d527fab1a856240f5d97340b8210084b30))
* **api:** update via SDK Studio ([#280](https://github.com/cloudflare/cloudflare-typescript/issues/280)) ([3a85dd9](https://github.com/cloudflare/cloudflare-typescript/commit/3a85dd917afc4d7e23bb3cd71c18deeaf618e18e))
* **api:** update via SDK Studio ([#281](https://github.com/cloudflare/cloudflare-typescript/issues/281)) ([e94d015](https://github.com/cloudflare/cloudflare-typescript/commit/e94d0150676d00c3e0d5d1dfd7166b60eb5c99d7))
* **api:** update via SDK Studio ([#282](https://github.com/cloudflare/cloudflare-typescript/issues/282)) ([55b2e14](https://github.com/cloudflare/cloudflare-typescript/commit/55b2e143ef1d394e3c12d4a995e2936a0f3da35d))
* **api:** update via SDK Studio ([#283](https://github.com/cloudflare/cloudflare-typescript/issues/283)) ([553da66](https://github.com/cloudflare/cloudflare-typescript/commit/553da66845712771e1eb15a60b755eeb3a6015ef))
* **api:** update via SDK Studio ([#284](https://github.com/cloudflare/cloudflare-typescript/issues/284)) ([c108be3](https://github.com/cloudflare/cloudflare-typescript/commit/c108be318533135144b79cb5e0bfaa72e2da332a))
* **api:** update via SDK Studio ([#286](https://github.com/cloudflare/cloudflare-typescript/issues/286)) ([4c56e68](https://github.com/cloudflare/cloudflare-typescript/commit/4c56e68e221b954003141eadc8561f228b03ed88))
* **api:** update via SDK Studio ([#287](https://github.com/cloudflare/cloudflare-typescript/issues/287)) ([070b79b](https://github.com/cloudflare/cloudflare-typescript/commit/070b79b0b6946bc40544854be5ca1bf7450c375c))
* **api:** update via SDK Studio ([#288](https://github.com/cloudflare/cloudflare-typescript/issues/288)) ([96bcef4](https://github.com/cloudflare/cloudflare-typescript/commit/96bcef45fa8ca00fac4ecb36eaae75b3b3d61391))
* **api:** update via SDK Studio ([#289](https://github.com/cloudflare/cloudflare-typescript/issues/289)) ([33b9a3a](https://github.com/cloudflare/cloudflare-typescript/commit/33b9a3aea815f88323a4f97d24c858b72e3c5174))
* **api:** update via SDK Studio ([#296](https://github.com/cloudflare/cloudflare-typescript/issues/296)) ([ff7121d](https://github.com/cloudflare/cloudflare-typescript/commit/ff7121d594a79fa552664a16cf70b8c774f3fe30))
* **api:** update via SDK Studio ([#297](https://github.com/cloudflare/cloudflare-typescript/issues/297)) ([0097fc0](https://github.com/cloudflare/cloudflare-typescript/commit/0097fc09b2857b834a58d999551ac837568bce77))
* **api:** update via SDK Studio ([#298](https://github.com/cloudflare/cloudflare-typescript/issues/298)) ([a5638e0](https://github.com/cloudflare/cloudflare-typescript/commit/a5638e0c365809daae60df9696bb16580d2bc737))
* **api:** update via SDK Studio ([#299](https://github.com/cloudflare/cloudflare-typescript/issues/299)) ([b2b723d](https://github.com/cloudflare/cloudflare-typescript/commit/b2b723dfe14d0809f2c279f6b9eea5a0f6c2dfee))
* **api:** update via SDK Studio ([#300](https://github.com/cloudflare/cloudflare-typescript/issues/300)) ([5bf09b4](https://github.com/cloudflare/cloudflare-typescript/commit/5bf09b4269bd7bd563bdc64c756c4cf5b68b389c))
* **api:** update via SDK Studio ([#301](https://github.com/cloudflare/cloudflare-typescript/issues/301)) ([662c08a](https://github.com/cloudflare/cloudflare-typescript/commit/662c08aae2d78c72b760b650b6d0fb524e3ee3f8))
* **api:** update via SDK Studio ([#302](https://github.com/cloudflare/cloudflare-typescript/issues/302)) ([8fbe296](https://github.com/cloudflare/cloudflare-typescript/commit/8fbe296df204d788aba307900ccb14518b47f144))
* **api:** update via SDK Studio ([#303](https://github.com/cloudflare/cloudflare-typescript/issues/303)) ([37f440b](https://github.com/cloudflare/cloudflare-typescript/commit/37f440bd18ab99096e0de3be986dde3af4b0c431))
* **api:** update via SDK Studio ([#304](https://github.com/cloudflare/cloudflare-typescript/issues/304)) ([9f7b605](https://github.com/cloudflare/cloudflare-typescript/commit/9f7b605cba7bfc6b0e5e0f8c1307b97269f54845))
* **api:** update via SDK Studio ([#305](https://github.com/cloudflare/cloudflare-typescript/issues/305)) ([15e9219](https://github.com/cloudflare/cloudflare-typescript/commit/15e92190a49c00e0e003573986a2505931fdedb1))
* **api:** update via SDK Studio ([#306](https://github.com/cloudflare/cloudflare-typescript/issues/306)) ([528f81c](https://github.com/cloudflare/cloudflare-typescript/commit/528f81c175e97734674205f3314401c7edb35ae0))
* **api:** update via SDK Studio ([#307](https://github.com/cloudflare/cloudflare-typescript/issues/307)) ([9fce094](https://github.com/cloudflare/cloudflare-typescript/commit/9fce0946ce698a5e78df5ede6c06522b9257f49b))
* **api:** update via SDK Studio ([#308](https://github.com/cloudflare/cloudflare-typescript/issues/308)) ([ea263f3](https://github.com/cloudflare/cloudflare-typescript/commit/ea263f3a3ebb8c872d173a3d1a6828c9486c5abf))
* **api:** update via SDK Studio ([#309](https://github.com/cloudflare/cloudflare-typescript/issues/309)) ([99d8c1a](https://github.com/cloudflare/cloudflare-typescript/commit/99d8c1a785c534b45d6b4ae62c1311977d89e771))
* **api:** update via SDK Studio ([#310](https://github.com/cloudflare/cloudflare-typescript/issues/310)) ([1466127](https://github.com/cloudflare/cloudflare-typescript/commit/14661270f9ce4acd914ac6c16bac23e401d5c2be))
* **api:** update via SDK Studio ([#311](https://github.com/cloudflare/cloudflare-typescript/issues/311)) ([198e535](https://github.com/cloudflare/cloudflare-typescript/commit/198e535faa64a1117ebb3ebe2938ac8f8ba29b13))
* **api:** update via SDK Studio ([#312](https://github.com/cloudflare/cloudflare-typescript/issues/312)) ([6465d1d](https://github.com/cloudflare/cloudflare-typescript/commit/6465d1d44cb0382c67d7ed9ba814f85f3a862e84))
* **api:** update via SDK Studio ([#313](https://github.com/cloudflare/cloudflare-typescript/issues/313)) ([7e3717c](https://github.com/cloudflare/cloudflare-typescript/commit/7e3717c90ff79104bc12e5d29cf94a2a65958aab))
* **api:** update via SDK Studio ([#314](https://github.com/cloudflare/cloudflare-typescript/issues/314)) ([38040f3](https://github.com/cloudflare/cloudflare-typescript/commit/38040f3e7ce93c4f5a7c0dce5e8a2f7dfc6f6d5f))
* **api:** update via SDK Studio ([#315](https://github.com/cloudflare/cloudflare-typescript/issues/315)) ([c4f972a](https://github.com/cloudflare/cloudflare-typescript/commit/c4f972a399c099c54880b5a20d910d298e3b5f95))
* **api:** update via SDK Studio ([#322](https://github.com/cloudflare/cloudflare-typescript/issues/322)) ([6bdda5d](https://github.com/cloudflare/cloudflare-typescript/commit/6bdda5d46ffc8d380e1bbde57b9e6831f50ad189))
* **api:** update via SDK Studio ([#323](https://github.com/cloudflare/cloudflare-typescript/issues/323)) ([fddf5bf](https://github.com/cloudflare/cloudflare-typescript/commit/fddf5bfa22a8a3d96aa994d2c564b9f5f8c44243))
* **api:** update via SDK Studio ([#324](https://github.com/cloudflare/cloudflare-typescript/issues/324)) ([bdae7b3](https://github.com/cloudflare/cloudflare-typescript/commit/bdae7b32cccc241db628529f16ab68fa8b2920dd))
* **api:** update via SDK Studio ([#325](https://github.com/cloudflare/cloudflare-typescript/issues/325)) ([5089af9](https://github.com/cloudflare/cloudflare-typescript/commit/5089af905ec78e87d99a96bb8b0ca2a8b2671aff))
* **api:** update via SDK Studio ([#326](https://github.com/cloudflare/cloudflare-typescript/issues/326)) ([8b17f2a](https://github.com/cloudflare/cloudflare-typescript/commit/8b17f2ac65a4282e5cf239ec6292d9ed6102b279))
* **api:** update via SDK Studio ([#327](https://github.com/cloudflare/cloudflare-typescript/issues/327)) ([d579828](https://github.com/cloudflare/cloudflare-typescript/commit/d579828e3c4dd8961f1053cb295ed3f64979e139))
* **api:** update via SDK Studio ([#328](https://github.com/cloudflare/cloudflare-typescript/issues/328)) ([1267f28](https://github.com/cloudflare/cloudflare-typescript/commit/1267f28b637fe8289b699f827d3d3245961a07f0))
* **api:** update via SDK Studio ([#329](https://github.com/cloudflare/cloudflare-typescript/issues/329)) ([7992765](https://github.com/cloudflare/cloudflare-typescript/commit/7992765169bfc12b1a57a829204111fd321bb79d))
* **api:** update via SDK Studio ([#330](https://github.com/cloudflare/cloudflare-typescript/issues/330)) ([b275bc5](https://github.com/cloudflare/cloudflare-typescript/commit/b275bc5a44ce4144337ce51ae746c1cced15823d))
* **api:** update via SDK Studio ([#331](https://github.com/cloudflare/cloudflare-typescript/issues/331)) ([626a789](https://github.com/cloudflare/cloudflare-typescript/commit/626a78952f30baf9e6c111e2600ab37726481e91))
* **api:** update via SDK Studio ([#333](https://github.com/cloudflare/cloudflare-typescript/issues/333)) ([94c67b4](https://github.com/cloudflare/cloudflare-typescript/commit/94c67b48fc8dca318520a90cae3809577d27ec9f))
* **api:** update via SDK Studio ([#339](https://github.com/cloudflare/cloudflare-typescript/issues/339)) ([f6e8ed8](https://github.com/cloudflare/cloudflare-typescript/commit/f6e8ed85f3df8858da22e4f839af46ae7105baec))
* **api:** update via SDK Studio ([#351](https://github.com/cloudflare/cloudflare-typescript/issues/351)) ([a891c87](https://github.com/cloudflare/cloudflare-typescript/commit/a891c87b29c2d7db700e68c5dd3d4cc20be1ffe6))
* **api:** update via SDK Studio ([#352](https://github.com/cloudflare/cloudflare-typescript/issues/352)) ([13d89f5](https://github.com/cloudflare/cloudflare-typescript/commit/13d89f53c80d0c867ef0c1c257168e25208cc924))
* **api:** update via SDK Studio ([#353](https://github.com/cloudflare/cloudflare-typescript/issues/353)) ([a4ee592](https://github.com/cloudflare/cloudflare-typescript/commit/a4ee5927f2409b565bf56628a924bf9e5533674a))
* **api:** update via SDK Studio ([#354](https://github.com/cloudflare/cloudflare-typescript/issues/354)) ([b9ad105](https://github.com/cloudflare/cloudflare-typescript/commit/b9ad10558f79d19d570a41a3de628e9aac4c84c2))
* **api:** update via SDK Studio ([#356](https://github.com/cloudflare/cloudflare-typescript/issues/356)) ([0bdd105](https://github.com/cloudflare/cloudflare-typescript/commit/0bdd10519c6e2262b77e9d682902aa24749cd80a))
* **api:** update via SDK Studio ([#357](https://github.com/cloudflare/cloudflare-typescript/issues/357)) ([a63f145](https://github.com/cloudflare/cloudflare-typescript/commit/a63f145b2f6cca34ea8ff0e3dc7fded7da91a4a0))
* **api:** update via SDK Studio ([#358](https://github.com/cloudflare/cloudflare-typescript/issues/358)) ([8b75685](https://github.com/cloudflare/cloudflare-typescript/commit/8b7568502f877ef0a78603c996c150d41fddf15c))
* **api:** update via SDK Studio ([#359](https://github.com/cloudflare/cloudflare-typescript/issues/359)) ([3b40dd3](https://github.com/cloudflare/cloudflare-typescript/commit/3b40dd3d8c6180aecc3ac9c70267a6f1f0eb1036))
* **api:** update via SDK Studio ([#360](https://github.com/cloudflare/cloudflare-typescript/issues/360)) ([8f10216](https://github.com/cloudflare/cloudflare-typescript/commit/8f102163d06746939ac041518dc264d6323055ff))
* **api:** update via SDK Studio ([#361](https://github.com/cloudflare/cloudflare-typescript/issues/361)) ([625ce8f](https://github.com/cloudflare/cloudflare-typescript/commit/625ce8fb17f1a19b7ad8168326930c0c5eae7679))
* **api:** update via SDK Studio ([#365](https://github.com/cloudflare/cloudflare-typescript/issues/365)) ([cecc36b](https://github.com/cloudflare/cloudflare-typescript/commit/cecc36bb939fc692e0fba8fbd42197d1c7ddfbe1))
* **api:** update via SDK Studio ([#366](https://github.com/cloudflare/cloudflare-typescript/issues/366)) ([dc033fc](https://github.com/cloudflare/cloudflare-typescript/commit/dc033fc49f7571a3baeced14353bf52776b88134))
* **api:** update via SDK Studio ([#368](https://github.com/cloudflare/cloudflare-typescript/issues/368)) ([8c5c8cd](https://github.com/cloudflare/cloudflare-typescript/commit/8c5c8cd7e3cdf40f788529d225afea43f8ce8bd4))
* **api:** update via SDK Studio ([#369](https://github.com/cloudflare/cloudflare-typescript/issues/369)) ([4f8bf31](https://github.com/cloudflare/cloudflare-typescript/commit/4f8bf31b75ecae33cab5ccb46d98307ced1b6c9e))


### Bug Fixes

* **example:** update demo example ([#231](https://github.com/cloudflare/cloudflare-typescript/issues/231)) ([54faa1b](https://github.com/cloudflare/cloudflare-typescript/commit/54faa1bd35ae5f394e37e8ac7f75c36f738baff9))

## 3.0.0 (2024-04-02)

Full Changelog: [v3.0.0-beta.14...v3.0.0](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.14...v3.0.0)

### Features

* **api:** OpenAPI spec update via Stainless API ([#215](https://github.com/cloudflare/cloudflare-typescript/issues/215)) ([8eb9151](https://github.com/cloudflare/cloudflare-typescript/commit/8eb9151e5752d3099caa8fef95e3db7c7c3d9530))
* **api:** OpenAPI spec update via Stainless API ([#218](https://github.com/cloudflare/cloudflare-typescript/issues/218)) ([6d9d188](https://github.com/cloudflare/cloudflare-typescript/commit/6d9d1884a129927f3e31e1eabc7b0c5c421862fa))
* **api:** OpenAPI spec update via Stainless API ([#219](https://github.com/cloudflare/cloudflare-typescript/issues/219)) ([426f2d7](https://github.com/cloudflare/cloudflare-typescript/commit/426f2d7610394f7464db6381dbe497301f6cd769))
* **api:** OpenAPI spec update via Stainless API ([#220](https://github.com/cloudflare/cloudflare-typescript/issues/220)) ([ca7a1ae](https://github.com/cloudflare/cloudflare-typescript/commit/ca7a1ae11c1151d15a0b669c010581c9f2046290))
* **api:** update via SDK Studio ([#206](https://github.com/cloudflare/cloudflare-typescript/issues/206)) ([846a96c](https://github.com/cloudflare/cloudflare-typescript/commit/846a96c637d9bfe3d6cffc9e338215ce5f199370))
* **api:** update via SDK Studio ([#208](https://github.com/cloudflare/cloudflare-typescript/issues/208)) ([d0bb567](https://github.com/cloudflare/cloudflare-typescript/commit/d0bb56715848a3505eb75d4b4922aa64465e64ac))
* **api:** update via SDK Studio ([#209](https://github.com/cloudflare/cloudflare-typescript/issues/209)) ([2e4a3ce](https://github.com/cloudflare/cloudflare-typescript/commit/2e4a3cedd562226422f5380910655ff2af9020c0))
* **api:** update via SDK Studio ([#210](https://github.com/cloudflare/cloudflare-typescript/issues/210)) ([3bc98a0](https://github.com/cloudflare/cloudflare-typescript/commit/3bc98a0e5f4ae9051cea8568aa1746556d7beef0))
* **api:** update via SDK Studio ([#211](https://github.com/cloudflare/cloudflare-typescript/issues/211)) ([717b2a2](https://github.com/cloudflare/cloudflare-typescript/commit/717b2a2c43944d290dd9a7e56fdb5c89de60c605))
* **api:** update via SDK Studio ([#212](https://github.com/cloudflare/cloudflare-typescript/issues/212)) ([36c96a3](https://github.com/cloudflare/cloudflare-typescript/commit/36c96a355d4f4fa11f66f6154f593dec440dfd78))
* **api:** update via SDK Studio ([#213](https://github.com/cloudflare/cloudflare-typescript/issues/213)) ([f0c7c22](https://github.com/cloudflare/cloudflare-typescript/commit/f0c7c22697d35a5f9d087a8a65eaca9494e52cd5))
* **api:** update via SDK Studio ([#214](https://github.com/cloudflare/cloudflare-typescript/issues/214)) ([4445335](https://github.com/cloudflare/cloudflare-typescript/commit/44453359f8ea39dbb34f574429f36815e2a47af2))
* **api:** update via SDK Studio ([#216](https://github.com/cloudflare/cloudflare-typescript/issues/216)) ([91412d7](https://github.com/cloudflare/cloudflare-typescript/commit/91412d78d52e8633a466a26a84cde97a6f3f7cf0))

## 3.0.0-beta.14 (2024-03-27)

Full Changelog: [v3.0.0-beta.13...v3.0.0-beta.14](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.13...v3.0.0-beta.14)

### Features

* **api:** OpenAPI spec update via Stainless API ([#205](https://github.com/cloudflare/cloudflare-typescript/issues/205)) ([c69d536](https://github.com/cloudflare/cloudflare-typescript/commit/c69d536587f70ad837626397ad534b46daf4e572))
* **api:** update via SDK Studio ([#203](https://github.com/cloudflare/cloudflare-typescript/issues/203)) ([1389ada](https://github.com/cloudflare/cloudflare-typescript/commit/1389ada0376819a21d9ebadcb36a2594de298130))

## 3.0.0-beta.13 (2024-03-26)

Full Changelog: [v3.0.0-beta.12...v3.0.0-beta.13](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.12...v3.0.0-beta.13)

### Features

* **api:** update via SDK Studio ([#201](https://github.com/cloudflare/cloudflare-typescript/issues/201)) ([485d8d8](https://github.com/cloudflare/cloudflare-typescript/commit/485d8d846974180aa8ed57671de8a25463e98cf2))

## 3.0.0-beta.12 (2024-03-25)

Full Changelog: [v3.0.0-beta.11...v3.0.0-beta.12](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.11...v3.0.0-beta.12)

### Features

* **api:** OpenAPI spec update via Stainless API ([#198](https://github.com/cloudflare/cloudflare-typescript/issues/198)) ([43c36f0](https://github.com/cloudflare/cloudflare-typescript/commit/43c36f088f706993a245834c06e932f5088e4ad7))
* **api:** update via SDK Studio ([#200](https://github.com/cloudflare/cloudflare-typescript/issues/200)) ([5c14122](https://github.com/cloudflare/cloudflare-typescript/commit/5c14122cc5cd9d628c438de2b908cc423535f2d2))

## 3.0.0-beta.11 (2024-03-22)

Full Changelog: [v3.0.0-beta.10...v3.0.0-beta.11](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.10...v3.0.0-beta.11)

### Features

* **api:** OpenAPI spec update via Stainless API ([#197](https://github.com/cloudflare/cloudflare-typescript/issues/197)) ([bd1ae33](https://github.com/cloudflare/cloudflare-typescript/commit/bd1ae3353795fce5cfb0edbf399d75e55813bdbc))
* **api:** update via SDK Studio ([#195](https://github.com/cloudflare/cloudflare-typescript/issues/195)) ([72aee46](https://github.com/cloudflare/cloudflare-typescript/commit/72aee4688d9003a4e6394565714850f242cf36c2))

## 3.0.0-beta.10 (2024-03-22)

Full Changelog: [v3.0.0-beta.9...v3.0.0-beta.10](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.9...v3.0.0-beta.10)

### Features

* **api:** OpenAPI spec update via Stainless API ([#186](https://github.com/cloudflare/cloudflare-typescript/issues/186)) ([024ba76](https://github.com/cloudflare/cloudflare-typescript/commit/024ba7680bff3727e2a36bf69927986241d5d917))
* **api:** OpenAPI spec update via Stainless API ([#187](https://github.com/cloudflare/cloudflare-typescript/issues/187)) ([5b84f38](https://github.com/cloudflare/cloudflare-typescript/commit/5b84f380e47f8b651bbfc6c85fb61fe520ca3c1d))
* **api:** OpenAPI spec update via Stainless API ([#188](https://github.com/cloudflare/cloudflare-typescript/issues/188)) ([3b4fe72](https://github.com/cloudflare/cloudflare-typescript/commit/3b4fe72c2a4d292d99ff4f429267e92ee9f37527))
* **api:** OpenAPI spec update via Stainless API ([#189](https://github.com/cloudflare/cloudflare-typescript/issues/189)) ([354cf29](https://github.com/cloudflare/cloudflare-typescript/commit/354cf29b191629b5a8aea8421adbb84fc4b2e6e1))
* **api:** OpenAPI spec update via Stainless API ([#190](https://github.com/cloudflare/cloudflare-typescript/issues/190)) ([9bbb0b2](https://github.com/cloudflare/cloudflare-typescript/commit/9bbb0b225fd0491df79cdf79a3176741dc88ce78))
* **api:** OpenAPI spec update via Stainless API ([#191](https://github.com/cloudflare/cloudflare-typescript/issues/191)) ([588680a](https://github.com/cloudflare/cloudflare-typescript/commit/588680a0980dca8f5f3fcb9bfce85b13820aeddf))
* **api:** OpenAPI spec update via Stainless API ([#192](https://github.com/cloudflare/cloudflare-typescript/issues/192)) ([3506528](https://github.com/cloudflare/cloudflare-typescript/commit/3506528c28e585dc6c4b9304d245f78543b33299))
* **api:** OpenAPI spec update via Stainless API ([#193](https://github.com/cloudflare/cloudflare-typescript/issues/193)) ([282f368](https://github.com/cloudflare/cloudflare-typescript/commit/282f36847679192774a9e3b80610212b54f0e509))
* **api:** update via SDK Studio ([#182](https://github.com/cloudflare/cloudflare-typescript/issues/182)) ([2274ba0](https://github.com/cloudflare/cloudflare-typescript/commit/2274ba02940a382c2958504eaf31a7a1cd66efd7))
* **api:** update via SDK Studio ([#184](https://github.com/cloudflare/cloudflare-typescript/issues/184)) ([84eba2c](https://github.com/cloudflare/cloudflare-typescript/commit/84eba2cd4b8d375f0eed13319d79f7fcbda74005))
* **api:** update via SDK Studio ([#185](https://github.com/cloudflare/cloudflare-typescript/issues/185)) ([3ba723d](https://github.com/cloudflare/cloudflare-typescript/commit/3ba723d01f2bf9a90c90b640fa3e8c42ad6b8f39))
* **api:** update via SDK Studio ([#194](https://github.com/cloudflare/cloudflare-typescript/issues/194)) ([5fd3ecf](https://github.com/cloudflare/cloudflare-typescript/commit/5fd3ecfd964ab6623c37bf01a979b57b0623745a))

## 3.0.0-beta.9 (2024-03-20)

Full Changelog: [v3.0.0-beta.8...v3.0.0-beta.9](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.8...v3.0.0-beta.9)

### Features

* **api:** OpenAPI spec update via Stainless API ([#179](https://github.com/cloudflare/cloudflare-typescript/issues/179)) ([ae291fa](https://github.com/cloudflare/cloudflare-typescript/commit/ae291facb47b482c437e39316aa678d2e619df1f))
* **api:** OpenAPI spec update via Stainless API ([#181](https://github.com/cloudflare/cloudflare-typescript/issues/181)) ([4089fc6](https://github.com/cloudflare/cloudflare-typescript/commit/4089fc6ebc382e8bae0286fdeabff5b5c72a7d97))

## 3.0.0-beta.8 (2024-03-19)

Full Changelog: [v3.0.0-beta.7...v3.0.0-beta.8](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.7...v3.0.0-beta.8)

### Features

* **api:** OpenAPI spec update via Stainless API ([#177](https://github.com/cloudflare/cloudflare-typescript/issues/177)) ([a9ae59c](https://github.com/cloudflare/cloudflare-typescript/commit/a9ae59c9f02a63dedfee717164787d637cd4a103))

## 3.0.0-beta.7 (2024-03-19)

Full Changelog: [v3.0.0-beta.6...v3.0.0-beta.7](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.6...v3.0.0-beta.7)

### Features

* **api:** OpenAPI spec update via Stainless API ([#169](https://github.com/cloudflare/cloudflare-typescript/issues/169)) ([22b186c](https://github.com/cloudflare/cloudflare-typescript/commit/22b186c0401c150a72d67b2fa1b4cc9813d8e0ed))
* **api:** OpenAPI spec update via Stainless API ([#171](https://github.com/cloudflare/cloudflare-typescript/issues/171)) ([852660a](https://github.com/cloudflare/cloudflare-typescript/commit/852660a633f1eed15319ec330262a9dda7bc28c5))
* **api:** OpenAPI spec update via Stainless API ([#172](https://github.com/cloudflare/cloudflare-typescript/issues/172)) ([1b40c88](https://github.com/cloudflare/cloudflare-typescript/commit/1b40c883c8d8daf4a9e90125147752ac9b3d3043))
* **api:** OpenAPI spec update via Stainless API ([#173](https://github.com/cloudflare/cloudflare-typescript/issues/173)) ([fa19bfa](https://github.com/cloudflare/cloudflare-typescript/commit/fa19bfae7eea84715e317054e80ddf1c489e1a1a))
* **api:** OpenAPI spec update via Stainless API ([#174](https://github.com/cloudflare/cloudflare-typescript/issues/174)) ([d3b794a](https://github.com/cloudflare/cloudflare-typescript/commit/d3b794a3cd198ae8bf3ac012b50da4aec3656db4))
* **api:** update via SDK Studio ([#175](https://github.com/cloudflare/cloudflare-typescript/issues/175)) ([3adb31d](https://github.com/cloudflare/cloudflare-typescript/commit/3adb31d27369db61673af9f95a987925b1d2ab2c))
* **api:** update via SDK Studio ([#176](https://github.com/cloudflare/cloudflare-typescript/issues/176)) ([fefab1e](https://github.com/cloudflare/cloudflare-typescript/commit/fefab1e3a12c734f83c469697c0f83085feb1bc5))

## 3.0.0-beta.6 (2024-03-18)

Full Changelog: [v3.0.0-beta.5...v3.0.0-beta.6](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.5...v3.0.0-beta.6)

### Features

* **api:** update via SDK Studio ([#166](https://github.com/cloudflare/cloudflare-typescript/issues/166)) ([b805df7](https://github.com/cloudflare/cloudflare-typescript/commit/b805df71bd9356afad0bbc1266d0827fd9a7d527))
* **api:** update via SDK Studio ([#168](https://github.com/cloudflare/cloudflare-typescript/issues/168)) ([73c72e3](https://github.com/cloudflare/cloudflare-typescript/commit/73c72e367ab005516d28d0c5cb1e7e2f560e4d4d))

## 3.0.0-beta.5 (2024-03-18)

Full Changelog: [v3.0.0-beta.4...v3.0.0-beta.5](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.4...v3.0.0-beta.5)

### Features

* Add initial Stainless SDK ([2d51afd](https://github.com/cloudflare/cloudflare-typescript/commit/2d51afdcabc76566fefef0ec43ae4a87283ae44b))
* **api:** OpenAPI spec update via Stainless API ([#155](https://github.com/cloudflare/cloudflare-typescript/issues/155)) ([134f679](https://github.com/cloudflare/cloudflare-typescript/commit/134f679c8c2431050f5f872af9357ee97d471f98))
* **api:** OpenAPI spec update via Stainless API ([#157](https://github.com/cloudflare/cloudflare-typescript/issues/157)) ([2895c40](https://github.com/cloudflare/cloudflare-typescript/commit/2895c4014a8f9b04c1a3c139a854ee376ebe4eb8))
* **api:** OpenAPI spec update via Stainless API ([#162](https://github.com/cloudflare/cloudflare-typescript/issues/162)) ([cf494c6](https://github.com/cloudflare/cloudflare-typescript/commit/cf494c651f050a4e8c4e6169b65ffcb33fc66af5))
* **api:** OpenAPI spec update via Stainless API ([#163](https://github.com/cloudflare/cloudflare-typescript/issues/163)) ([5fe3889](https://github.com/cloudflare/cloudflare-typescript/commit/5fe38896fc8743c7b8db57406b41b92efd263e37))
* **api:** OpenAPI spec update via Stainless API ([#164](https://github.com/cloudflare/cloudflare-typescript/issues/164)) ([5017d23](https://github.com/cloudflare/cloudflare-typescript/commit/5017d23e0c22c60af43684a79411557eecaecf86))
* **api:** update via SDK Studio ([#154](https://github.com/cloudflare/cloudflare-typescript/issues/154)) ([2b08938](https://github.com/cloudflare/cloudflare-typescript/commit/2b089387c0f4f38df46c24f2c2b3d0da86d3d8d2))
* chore(github): create issue and pull-request templates ([52870b5](https://github.com/cloudflare/cloudflare-typescript/commit/52870b52fa821bc12d126d6f79fac8eddf579df8))
* create default branch ([b10b3f2](https://github.com/cloudflare/cloudflare-typescript/commit/b10b3f29c88ab735e83c3043cae34f29be357449))
* OpenAPI spec update via Stainless API ([#10](https://github.com/cloudflare/cloudflare-typescript/issues/10)) ([f831d46](https://github.com/cloudflare/cloudflare-typescript/commit/f831d46c81e91948caec1a15d1cb90d644b34f27))
* OpenAPI spec update via Stainless API ([#102](https://github.com/cloudflare/cloudflare-typescript/issues/102)) ([af5c5a1](https://github.com/cloudflare/cloudflare-typescript/commit/af5c5a17f42778d483f2a825e5bc3e3a6eb86a8e))
* OpenAPI spec update via Stainless API ([#104](https://github.com/cloudflare/cloudflare-typescript/issues/104)) ([5360ce4](https://github.com/cloudflare/cloudflare-typescript/commit/5360ce462033f75db076e5b3e2828052f7c7e382))
* OpenAPI spec update via Stainless API ([#107](https://github.com/cloudflare/cloudflare-typescript/issues/107)) ([71186a5](https://github.com/cloudflare/cloudflare-typescript/commit/71186a551ace4af700328175a98f01d4721b02a0))
* OpenAPI spec update via Stainless API ([#11](https://github.com/cloudflare/cloudflare-typescript/issues/11)) ([77dad4f](https://github.com/cloudflare/cloudflare-typescript/commit/77dad4ff449d75d79c5f7d38605adb170ec65e78))
* OpenAPI spec update via Stainless API ([#111](https://github.com/cloudflare/cloudflare-typescript/issues/111)) ([09fb773](https://github.com/cloudflare/cloudflare-typescript/commit/09fb7733cca2a9b5424c14822fd72c5ef48602a3))
* OpenAPI spec update via Stainless API ([#113](https://github.com/cloudflare/cloudflare-typescript/issues/113)) ([ecac1a0](https://github.com/cloudflare/cloudflare-typescript/commit/ecac1a009dea2cc87fd0c77b3e077cea88140e0f))
* OpenAPI spec update via Stainless API ([#117](https://github.com/cloudflare/cloudflare-typescript/issues/117)) ([130b14b](https://github.com/cloudflare/cloudflare-typescript/commit/130b14b8ead12a2ea650d06eae34ae21ba5c15c9))
* OpenAPI spec update via Stainless API ([#118](https://github.com/cloudflare/cloudflare-typescript/issues/118)) ([ce86f2a](https://github.com/cloudflare/cloudflare-typescript/commit/ce86f2a56d62b93f1b72d808ba1b5ec50bdf69ca))
* OpenAPI spec update via Stainless API ([#12](https://github.com/cloudflare/cloudflare-typescript/issues/12)) ([1a05881](https://github.com/cloudflare/cloudflare-typescript/commit/1a05881fb1b9da6a984d5eb2c0cc5065eb8b1e94))
* OpenAPI spec update via Stainless API ([#120](https://github.com/cloudflare/cloudflare-typescript/issues/120)) ([8378402](https://github.com/cloudflare/cloudflare-typescript/commit/83784024123b787c2dcab0f71306f9533f9720a6))
* OpenAPI spec update via Stainless API ([#122](https://github.com/cloudflare/cloudflare-typescript/issues/122)) ([3d6b566](https://github.com/cloudflare/cloudflare-typescript/commit/3d6b566531231bbaa5ecdde48bbe0fa66b37ae9f))
* OpenAPI spec update via Stainless API ([#123](https://github.com/cloudflare/cloudflare-typescript/issues/123)) ([2651a43](https://github.com/cloudflare/cloudflare-typescript/commit/2651a43deb5957842cc2deb3f83c2fbdd240bdeb))
* OpenAPI spec update via Stainless API ([#124](https://github.com/cloudflare/cloudflare-typescript/issues/124)) ([1133eb8](https://github.com/cloudflare/cloudflare-typescript/commit/1133eb8de98e4fa5f09088499573d034e4447fc2))
* OpenAPI spec update via Stainless API ([#127](https://github.com/cloudflare/cloudflare-typescript/issues/127)) ([2a959e0](https://github.com/cloudflare/cloudflare-typescript/commit/2a959e016930277e681b849b0ffb323455c5f760))
* OpenAPI spec update via Stainless API ([#13](https://github.com/cloudflare/cloudflare-typescript/issues/13)) ([1df362c](https://github.com/cloudflare/cloudflare-typescript/commit/1df362c4fc2bfab889e57407ef29ae8df3e65122))
* OpenAPI spec update via Stainless API ([#136](https://github.com/cloudflare/cloudflare-typescript/issues/136)) ([6cc3287](https://github.com/cloudflare/cloudflare-typescript/commit/6cc3287fea01ae51416ea2b67e90ed785c1187dd))
* OpenAPI spec update via Stainless API ([#14](https://github.com/cloudflare/cloudflare-typescript/issues/14)) ([41d2eaa](https://github.com/cloudflare/cloudflare-typescript/commit/41d2eaacb0d1648906f0b1fcd1d7356201f4122f))
* OpenAPI spec update via Stainless API ([#140](https://github.com/cloudflare/cloudflare-typescript/issues/140)) ([c6e5cf0](https://github.com/cloudflare/cloudflare-typescript/commit/c6e5cf0d1b9613cf38cc57a2c94a32b02953d3a9))
* OpenAPI spec update via Stainless API ([#141](https://github.com/cloudflare/cloudflare-typescript/issues/141)) ([04e0a53](https://github.com/cloudflare/cloudflare-typescript/commit/04e0a530b2f1bf50abf75aa2e6128301766304f2))
* OpenAPI spec update via Stainless API ([#142](https://github.com/cloudflare/cloudflare-typescript/issues/142)) ([12c441f](https://github.com/cloudflare/cloudflare-typescript/commit/12c441f350dfb408def257efe4c7dd23fe893206))
* OpenAPI spec update via Stainless API ([#147](https://github.com/cloudflare/cloudflare-typescript/issues/147)) ([453a9d4](https://github.com/cloudflare/cloudflare-typescript/commit/453a9d45f1701bdb64661002ec9c4b369be3416b))
* OpenAPI spec update via Stainless API ([#148](https://github.com/cloudflare/cloudflare-typescript/issues/148)) ([cdf413d](https://github.com/cloudflare/cloudflare-typescript/commit/cdf413dd284bb8c70ae26102dfde193cb1ee6d87))
* OpenAPI spec update via Stainless API ([#149](https://github.com/cloudflare/cloudflare-typescript/issues/149)) ([8cff852](https://github.com/cloudflare/cloudflare-typescript/commit/8cff85254893d914122bbbb174b2cf0dec6610a5))
* OpenAPI spec update via Stainless API ([#15](https://github.com/cloudflare/cloudflare-typescript/issues/15)) ([6abe961](https://github.com/cloudflare/cloudflare-typescript/commit/6abe96184de9d06003246c53684031a756d657d9))
* OpenAPI spec update via Stainless API ([#16](https://github.com/cloudflare/cloudflare-typescript/issues/16)) ([1565032](https://github.com/cloudflare/cloudflare-typescript/commit/1565032c5f333d98a38e1a4fb7d4abdd302eb0f5))
* OpenAPI spec update via Stainless API ([#17](https://github.com/cloudflare/cloudflare-typescript/issues/17)) ([72295af](https://github.com/cloudflare/cloudflare-typescript/commit/72295afca4d76257e71dbf3958686e02a7eeea3b))
* OpenAPI spec update via Stainless API ([#18](https://github.com/cloudflare/cloudflare-typescript/issues/18)) ([f759888](https://github.com/cloudflare/cloudflare-typescript/commit/f75988875826e0fe438c7938a70af39c485bd778))
* OpenAPI spec update via Stainless API ([#19](https://github.com/cloudflare/cloudflare-typescript/issues/19)) ([1463977](https://github.com/cloudflare/cloudflare-typescript/commit/14639770d15928bb659c3a56cb7183fde7022895))
* OpenAPI spec update via Stainless API ([#20](https://github.com/cloudflare/cloudflare-typescript/issues/20)) ([0cb93e9](https://github.com/cloudflare/cloudflare-typescript/commit/0cb93e9e4fcc8ac05cdd731b8e31fe2f68053ce6))
* OpenAPI spec update via Stainless API ([#21](https://github.com/cloudflare/cloudflare-typescript/issues/21)) ([15c34d7](https://github.com/cloudflare/cloudflare-typescript/commit/15c34d7ce84f9cb2ee15556cc0d3b12ef8191977))
* OpenAPI spec update via Stainless API ([#22](https://github.com/cloudflare/cloudflare-typescript/issues/22)) ([5b084c3](https://github.com/cloudflare/cloudflare-typescript/commit/5b084c3b3ac04f86710edf00a0f7815717dd8533))
* OpenAPI spec update via Stainless API ([#23](https://github.com/cloudflare/cloudflare-typescript/issues/23)) ([63656ab](https://github.com/cloudflare/cloudflare-typescript/commit/63656abb7988eee1cbcc8bd6c6530b970ac76811))
* OpenAPI spec update via Stainless API ([#24](https://github.com/cloudflare/cloudflare-typescript/issues/24)) ([36f3d4d](https://github.com/cloudflare/cloudflare-typescript/commit/36f3d4d21e4a874e02f21ae4d0e9eb04a8c10e2e))
* OpenAPI spec update via Stainless API ([#25](https://github.com/cloudflare/cloudflare-typescript/issues/25)) ([901915c](https://github.com/cloudflare/cloudflare-typescript/commit/901915c921bbddebfc9573ec2cc98e72f7fc7edd))
* OpenAPI spec update via Stainless API ([#26](https://github.com/cloudflare/cloudflare-typescript/issues/26)) ([85e706d](https://github.com/cloudflare/cloudflare-typescript/commit/85e706dde535a150b99c4c3988a8c0dfe4eec68b))
* OpenAPI spec update via Stainless API ([#28](https://github.com/cloudflare/cloudflare-typescript/issues/28)) ([b15f96a](https://github.com/cloudflare/cloudflare-typescript/commit/b15f96a2e03897f27690242e0068cf25a7e75208))
* OpenAPI spec update via Stainless API ([#29](https://github.com/cloudflare/cloudflare-typescript/issues/29)) ([0042fd2](https://github.com/cloudflare/cloudflare-typescript/commit/0042fd287917345d4ac6d10c6b8c1e54dbd80ee4))
* OpenAPI spec update via Stainless API ([#30](https://github.com/cloudflare/cloudflare-typescript/issues/30)) ([cbe880d](https://github.com/cloudflare/cloudflare-typescript/commit/cbe880df1cc551828eccba22bad853aa93a3be46))
* OpenAPI spec update via Stainless API ([#31](https://github.com/cloudflare/cloudflare-typescript/issues/31)) ([23420a7](https://github.com/cloudflare/cloudflare-typescript/commit/23420a771ea78b2bedb02def9c5f4ef0a675fcf0))
* OpenAPI spec update via Stainless API ([#32](https://github.com/cloudflare/cloudflare-typescript/issues/32)) ([a04cef2](https://github.com/cloudflare/cloudflare-typescript/commit/a04cef2ca549fe92d49a455aea12f16a916e59ca))
* OpenAPI spec update via Stainless API ([#33](https://github.com/cloudflare/cloudflare-typescript/issues/33)) ([89b3dfe](https://github.com/cloudflare/cloudflare-typescript/commit/89b3dfed8615a6c53f52c6fc9f71394c423667c6))
* OpenAPI spec update via Stainless API ([#34](https://github.com/cloudflare/cloudflare-typescript/issues/34)) ([ab458fe](https://github.com/cloudflare/cloudflare-typescript/commit/ab458fe032b873d01d3abb78d741c6eea1b60232))
* OpenAPI spec update via Stainless API ([#35](https://github.com/cloudflare/cloudflare-typescript/issues/35)) ([6b58d1d](https://github.com/cloudflare/cloudflare-typescript/commit/6b58d1d4ab2400383055ca66ae94a969123d29fd))
* OpenAPI spec update via Stainless API ([#36](https://github.com/cloudflare/cloudflare-typescript/issues/36)) ([a6ef7e3](https://github.com/cloudflare/cloudflare-typescript/commit/a6ef7e383fd71d45d19fb169f49a8bb1f910e7d6))
* OpenAPI spec update via Stainless API ([#37](https://github.com/cloudflare/cloudflare-typescript/issues/37)) ([36f496d](https://github.com/cloudflare/cloudflare-typescript/commit/36f496daecfd7e2ecf0a5dd3c801dbefcd33437e))
* OpenAPI spec update via Stainless API ([#38](https://github.com/cloudflare/cloudflare-typescript/issues/38)) ([48742f8](https://github.com/cloudflare/cloudflare-typescript/commit/48742f86821a5cf1bc07aa7784737061180d9b23))
* OpenAPI spec update via Stainless API ([#39](https://github.com/cloudflare/cloudflare-typescript/issues/39)) ([1f3b59b](https://github.com/cloudflare/cloudflare-typescript/commit/1f3b59b2c4f4f825b1393000d3134826c2a65c54))
* OpenAPI spec update via Stainless API ([#40](https://github.com/cloudflare/cloudflare-typescript/issues/40)) ([7609e84](https://github.com/cloudflare/cloudflare-typescript/commit/7609e84ab3db53e79aefce6a112e90cb2a2bbba0))
* OpenAPI spec update via Stainless API ([#41](https://github.com/cloudflare/cloudflare-typescript/issues/41)) ([892aa9e](https://github.com/cloudflare/cloudflare-typescript/commit/892aa9e81f1f64017b1410f4ef8bffc40a5aed4f))
* OpenAPI spec update via Stainless API ([#42](https://github.com/cloudflare/cloudflare-typescript/issues/42)) ([3b8f029](https://github.com/cloudflare/cloudflare-typescript/commit/3b8f0297f5f0b9a99748794407422a0dae9d52ec))
* OpenAPI spec update via Stainless API ([#43](https://github.com/cloudflare/cloudflare-typescript/issues/43)) ([03555fe](https://github.com/cloudflare/cloudflare-typescript/commit/03555feff240df91ef12c04aa7f41f10599daccf))
* OpenAPI spec update via Stainless API ([#44](https://github.com/cloudflare/cloudflare-typescript/issues/44)) ([6e10b38](https://github.com/cloudflare/cloudflare-typescript/commit/6e10b387182d42deaf2180ed6e2f79c504a49924))
* OpenAPI spec update via Stainless API ([#46](https://github.com/cloudflare/cloudflare-typescript/issues/46)) ([2b3ff27](https://github.com/cloudflare/cloudflare-typescript/commit/2b3ff272de9a0e8e63e2de67924c98c7f3352f27))
* OpenAPI spec update via Stainless API ([#47](https://github.com/cloudflare/cloudflare-typescript/issues/47)) ([b9fee15](https://github.com/cloudflare/cloudflare-typescript/commit/b9fee1511c947a396e3107e756031b87898195d4))
* OpenAPI spec update via Stainless API ([#48](https://github.com/cloudflare/cloudflare-typescript/issues/48)) ([4965d9d](https://github.com/cloudflare/cloudflare-typescript/commit/4965d9db2a9bf97efc2b0806d0daacc81bbcae34))
* OpenAPI spec update via Stainless API ([#49](https://github.com/cloudflare/cloudflare-typescript/issues/49)) ([6cd6458](https://github.com/cloudflare/cloudflare-typescript/commit/6cd645879ba28ec5e88cbb9be29b7bd86350e1ee))
* OpenAPI spec update via Stainless API ([#5](https://github.com/cloudflare/cloudflare-typescript/issues/5)) ([ac2684f](https://github.com/cloudflare/cloudflare-typescript/commit/ac2684f7ab848c61cad11a4d76bf538f1d9eb8fd))
* OpenAPI spec update via Stainless API ([#50](https://github.com/cloudflare/cloudflare-typescript/issues/50)) ([360091d](https://github.com/cloudflare/cloudflare-typescript/commit/360091d274ca1a2acc0b9cd917aa80fea5f04b7f))
* OpenAPI spec update via Stainless API ([#51](https://github.com/cloudflare/cloudflare-typescript/issues/51)) ([2ee3bda](https://github.com/cloudflare/cloudflare-typescript/commit/2ee3bda747ffb2f26785b3605fd24e64d7cf8b3c))
* OpenAPI spec update via Stainless API ([#52](https://github.com/cloudflare/cloudflare-typescript/issues/52)) ([ace87d0](https://github.com/cloudflare/cloudflare-typescript/commit/ace87d0eec995de37b6c128fc56c87cc67bbd2b1))
* OpenAPI spec update via Stainless API ([#53](https://github.com/cloudflare/cloudflare-typescript/issues/53)) ([7120686](https://github.com/cloudflare/cloudflare-typescript/commit/712068691c1a05f84bc5af310e1fd15357e0e523))
* OpenAPI spec update via Stainless API ([#54](https://github.com/cloudflare/cloudflare-typescript/issues/54)) ([1a9ffb0](https://github.com/cloudflare/cloudflare-typescript/commit/1a9ffb0cb01f229633c5648d39e3cfa0985d7b2d))
* OpenAPI spec update via Stainless API ([#55](https://github.com/cloudflare/cloudflare-typescript/issues/55)) ([0bfd19f](https://github.com/cloudflare/cloudflare-typescript/commit/0bfd19f36d593c4575df551d8b045c181e57225e))
* OpenAPI spec update via Stainless API ([#56](https://github.com/cloudflare/cloudflare-typescript/issues/56)) ([ed58d7c](https://github.com/cloudflare/cloudflare-typescript/commit/ed58d7ca9536aad8e6f3fa4add569acad2a64599))
* OpenAPI spec update via Stainless API ([#57](https://github.com/cloudflare/cloudflare-typescript/issues/57)) ([14b0739](https://github.com/cloudflare/cloudflare-typescript/commit/14b07390d3134c506e042e72ba1ccc1ee075f77b))
* OpenAPI spec update via Stainless API ([#58](https://github.com/cloudflare/cloudflare-typescript/issues/58)) ([67778ea](https://github.com/cloudflare/cloudflare-typescript/commit/67778ea8e48c070126664afd68a865b36dbf497e))
* OpenAPI spec update via Stainless API ([#59](https://github.com/cloudflare/cloudflare-typescript/issues/59)) ([f5faac2](https://github.com/cloudflare/cloudflare-typescript/commit/f5faac246f4937cc72b038827fb03cbfd32e5af3))
* OpenAPI spec update via Stainless API ([#6](https://github.com/cloudflare/cloudflare-typescript/issues/6)) ([a3c2995](https://github.com/cloudflare/cloudflare-typescript/commit/a3c2995a7f0ebe283a4a6e6ef3ad1ba17b681d7d))
* OpenAPI spec update via Stainless API ([#60](https://github.com/cloudflare/cloudflare-typescript/issues/60)) ([a8b3440](https://github.com/cloudflare/cloudflare-typescript/commit/a8b34402728950e6db782e4d30c478f2cbac9e64))
* OpenAPI spec update via Stainless API ([#63](https://github.com/cloudflare/cloudflare-typescript/issues/63)) ([352504f](https://github.com/cloudflare/cloudflare-typescript/commit/352504f6e339d37d519c2a10810722d746fd7dcd))
* OpenAPI spec update via Stainless API ([#68](https://github.com/cloudflare/cloudflare-typescript/issues/68)) ([eb47935](https://github.com/cloudflare/cloudflare-typescript/commit/eb47935aa5ee917aea7c7debe28b53b37051757e))
* OpenAPI spec update via Stainless API ([#7](https://github.com/cloudflare/cloudflare-typescript/issues/7)) ([1bb4a97](https://github.com/cloudflare/cloudflare-typescript/commit/1bb4a9718dbf4270ad06e51b43d8f7a83c931c1d))
* OpenAPI spec update via Stainless API ([#76](https://github.com/cloudflare/cloudflare-typescript/issues/76)) ([e6ff65b](https://github.com/cloudflare/cloudflare-typescript/commit/e6ff65bd759c500a4da2e8c7443b6fbdc0a415c4))
* OpenAPI spec update via Stainless API ([#79](https://github.com/cloudflare/cloudflare-typescript/issues/79)) ([d4f4059](https://github.com/cloudflare/cloudflare-typescript/commit/d4f40598ead58a84b98492d8cc94211a6908d4b0))
* OpenAPI spec update via Stainless API ([#8](https://github.com/cloudflare/cloudflare-typescript/issues/8)) ([3a18683](https://github.com/cloudflare/cloudflare-typescript/commit/3a18683da7a22fbfdad2095b8ba5798dcab63944))
* OpenAPI spec update via Stainless API ([#80](https://github.com/cloudflare/cloudflare-typescript/issues/80)) ([b4f4e73](https://github.com/cloudflare/cloudflare-typescript/commit/b4f4e73c54eb48ac4dbeb864fb1ca73441b00461))
* OpenAPI spec update via Stainless API ([#81](https://github.com/cloudflare/cloudflare-typescript/issues/81)) ([e013063](https://github.com/cloudflare/cloudflare-typescript/commit/e0130636981af0ee2f4f7fcfa3bef3056e2299c5))
* OpenAPI spec update via Stainless API ([#84](https://github.com/cloudflare/cloudflare-typescript/issues/84)) ([a406e45](https://github.com/cloudflare/cloudflare-typescript/commit/a406e4514f87b0e942ad9031a5b91b7aec2ff4d6))
* OpenAPI spec update via Stainless API ([#85](https://github.com/cloudflare/cloudflare-typescript/issues/85)) ([baacf2a](https://github.com/cloudflare/cloudflare-typescript/commit/baacf2aa2addcfee67781d9562c74955d50ab1a4))
* OpenAPI spec update via Stainless API ([#86](https://github.com/cloudflare/cloudflare-typescript/issues/86)) ([ba748e4](https://github.com/cloudflare/cloudflare-typescript/commit/ba748e4c325976f82d71e6fe196b4a1696f5d228))
* OpenAPI spec update via Stainless API ([#87](https://github.com/cloudflare/cloudflare-typescript/issues/87)) ([781e5bf](https://github.com/cloudflare/cloudflare-typescript/commit/781e5bf2f406515b1be8e3f92b0e05ef2f636ae4))
* OpenAPI spec update via Stainless API ([#88](https://github.com/cloudflare/cloudflare-typescript/issues/88)) ([b98ae85](https://github.com/cloudflare/cloudflare-typescript/commit/b98ae8507f8851653728a5bdd487db2d0b5e7760))
* OpenAPI spec update via Stainless API ([#89](https://github.com/cloudflare/cloudflare-typescript/issues/89)) ([44ac9a4](https://github.com/cloudflare/cloudflare-typescript/commit/44ac9a4f4e93de85e3c6498a8e14defa9a53fcf2))
* OpenAPI spec update via Stainless API ([#9](https://github.com/cloudflare/cloudflare-typescript/issues/9)) ([0172bab](https://github.com/cloudflare/cloudflare-typescript/commit/0172babcb808ba304841a5b9ed92c6da83aaa6f1))
* OpenAPI spec update via Stainless API ([#90](https://github.com/cloudflare/cloudflare-typescript/issues/90)) ([6c9c22b](https://github.com/cloudflare/cloudflare-typescript/commit/6c9c22b6a4125470200d0dcc89613481f46e8a89))
* OpenAPI spec update via Stainless API ([#91](https://github.com/cloudflare/cloudflare-typescript/issues/91)) ([7ee051f](https://github.com/cloudflare/cloudflare-typescript/commit/7ee051f86302dc011993fc24b4884816fdfa0a0d))
* OpenAPI spec update via Stainless API ([#93](https://github.com/cloudflare/cloudflare-typescript/issues/93)) ([b13af01](https://github.com/cloudflare/cloudflare-typescript/commit/b13af017472bdab29e5611b123084afb029abf2e))
* OpenAPI spec update via Stainless API ([#95](https://github.com/cloudflare/cloudflare-typescript/issues/95)) ([48dce4b](https://github.com/cloudflare/cloudflare-typescript/commit/48dce4bd044cd869945c68d07d054de8859e869d))
* OpenAPI spec update via Stainless API ([#96](https://github.com/cloudflare/cloudflare-typescript/issues/96)) ([82949dd](https://github.com/cloudflare/cloudflare-typescript/commit/82949dd3ccb0a5af82f417a48a24910405961f8c))
* OpenAPI spec update via Stainless API ([#97](https://github.com/cloudflare/cloudflare-typescript/issues/97)) ([2c052bf](https://github.com/cloudflare/cloudflare-typescript/commit/2c052bfcc122e6a655a94a5339e40735050b8506))
* OpenAPI spec update via Stainless API ([#98](https://github.com/cloudflare/cloudflare-typescript/issues/98)) ([93561e2](https://github.com/cloudflare/cloudflare-typescript/commit/93561e2fa2213270cdad86fd89184120f3699df0))
* OpenAPI spec update via Stainless API ([#99](https://github.com/cloudflare/cloudflare-typescript/issues/99)) ([d878d92](https://github.com/cloudflare/cloudflare-typescript/commit/d878d929bce95cfc96848f2cddf983f9fb6c2144))
* update via SDK Studio ([#1](https://github.com/cloudflare/cloudflare-typescript/issues/1)) ([24b7540](https://github.com/cloudflare/cloudflare-typescript/commit/24b75407eecb7edb8411d79abada04e0b91bbf60))
* update via SDK Studio ([#100](https://github.com/cloudflare/cloudflare-typescript/issues/100)) ([06559e3](https://github.com/cloudflare/cloudflare-typescript/commit/06559e345dee6f4ace074eaacd2b66089e08b9b4))
* update via SDK Studio ([#101](https://github.com/cloudflare/cloudflare-typescript/issues/101)) ([52d0dde](https://github.com/cloudflare/cloudflare-typescript/commit/52d0dde1b5384745b6077e2995c8e406ec275c87))
* update via SDK Studio ([#103](https://github.com/cloudflare/cloudflare-typescript/issues/103)) ([045f10c](https://github.com/cloudflare/cloudflare-typescript/commit/045f10cd3c9bf56be38441a1850c169903794655))
* update via SDK Studio ([#105](https://github.com/cloudflare/cloudflare-typescript/issues/105)) ([206ff24](https://github.com/cloudflare/cloudflare-typescript/commit/206ff24771512bc76a9c2163fddaa03d60b514c4))
* update via SDK Studio ([#106](https://github.com/cloudflare/cloudflare-typescript/issues/106)) ([a5d05d5](https://github.com/cloudflare/cloudflare-typescript/commit/a5d05d544fa4fec53e16304b26799e80b5c63b9a))
* update via SDK Studio ([#108](https://github.com/cloudflare/cloudflare-typescript/issues/108)) ([853170d](https://github.com/cloudflare/cloudflare-typescript/commit/853170d69b30166d8b33d1db03d362fcb92a9611))
* update via SDK Studio ([#109](https://github.com/cloudflare/cloudflare-typescript/issues/109)) ([34a335a](https://github.com/cloudflare/cloudflare-typescript/commit/34a335ae0c977865a02d423c48d0477a85ffa074))
* update via SDK Studio ([#110](https://github.com/cloudflare/cloudflare-typescript/issues/110)) ([98ada90](https://github.com/cloudflare/cloudflare-typescript/commit/98ada9076f757c260ffad3fb84e98450715b6063))
* update via SDK Studio ([#112](https://github.com/cloudflare/cloudflare-typescript/issues/112)) ([d59a7a8](https://github.com/cloudflare/cloudflare-typescript/commit/d59a7a8247da2c4d9d229549eaaf07342964b3ae))
* update via SDK Studio ([#114](https://github.com/cloudflare/cloudflare-typescript/issues/114)) ([0d2e6ca](https://github.com/cloudflare/cloudflare-typescript/commit/0d2e6cadc998e96e8915368188b5708d1e62cb3c))
* update via SDK Studio ([#115](https://github.com/cloudflare/cloudflare-typescript/issues/115)) ([d1f4f41](https://github.com/cloudflare/cloudflare-typescript/commit/d1f4f41ae697de149a8acca2930d3543fc456935))
* update via SDK Studio ([#116](https://github.com/cloudflare/cloudflare-typescript/issues/116)) ([946d3cf](https://github.com/cloudflare/cloudflare-typescript/commit/946d3cfac1845cbed64a78eb764db4380a183b12))
* update via SDK Studio ([#119](https://github.com/cloudflare/cloudflare-typescript/issues/119)) ([c21db26](https://github.com/cloudflare/cloudflare-typescript/commit/c21db263005f48d2b59b4dbb372c995bdf011f33))
* update via SDK Studio ([#121](https://github.com/cloudflare/cloudflare-typescript/issues/121)) ([67434b5](https://github.com/cloudflare/cloudflare-typescript/commit/67434b5ecc924e8d888da2ac538a5de6060ecef3))
* update via SDK Studio ([#125](https://github.com/cloudflare/cloudflare-typescript/issues/125)) ([fc0e3df](https://github.com/cloudflare/cloudflare-typescript/commit/fc0e3df7a7617630a04034afaebe2b244b14213c))
* update via SDK Studio ([#126](https://github.com/cloudflare/cloudflare-typescript/issues/126)) ([32d2349](https://github.com/cloudflare/cloudflare-typescript/commit/32d234928a1d19833155d5ecb382ab719fd642ff))
* update via SDK Studio ([#128](https://github.com/cloudflare/cloudflare-typescript/issues/128)) ([42f3746](https://github.com/cloudflare/cloudflare-typescript/commit/42f3746e64dfb9490a8d1e279a412f7a76433f46))
* update via SDK Studio ([#129](https://github.com/cloudflare/cloudflare-typescript/issues/129)) ([590482f](https://github.com/cloudflare/cloudflare-typescript/commit/590482f602c37cb5a57dca87032f9f5707258a08))
* update via SDK Studio ([#130](https://github.com/cloudflare/cloudflare-typescript/issues/130)) ([f06effd](https://github.com/cloudflare/cloudflare-typescript/commit/f06effdee1c7d17c7a0b26e215366c71bd5b0a99))
* update via SDK Studio ([#131](https://github.com/cloudflare/cloudflare-typescript/issues/131)) ([89bab0a](https://github.com/cloudflare/cloudflare-typescript/commit/89bab0af09e3b6fc57b92334a4e02b8ce13e27cf))
* update via SDK Studio ([#132](https://github.com/cloudflare/cloudflare-typescript/issues/132)) ([2b55216](https://github.com/cloudflare/cloudflare-typescript/commit/2b5521651aec875ad9ecd81cf99e7aa41b568f6c))
* update via SDK Studio ([#133](https://github.com/cloudflare/cloudflare-typescript/issues/133)) ([40efa01](https://github.com/cloudflare/cloudflare-typescript/commit/40efa01089d7828fc3b68b355d5dd28423f075e5))
* update via SDK Studio ([#134](https://github.com/cloudflare/cloudflare-typescript/issues/134)) ([30ae245](https://github.com/cloudflare/cloudflare-typescript/commit/30ae2450208eb04079076f7c3415141c42824aa7))
* update via SDK Studio ([#137](https://github.com/cloudflare/cloudflare-typescript/issues/137)) ([b6a0f00](https://github.com/cloudflare/cloudflare-typescript/commit/b6a0f00936b1184142df7b4e335141e71f06c71e))
* update via SDK Studio ([#138](https://github.com/cloudflare/cloudflare-typescript/issues/138)) ([91f8b66](https://github.com/cloudflare/cloudflare-typescript/commit/91f8b664a6ed60b0034276b74387a8ac780ac892))
* update via SDK Studio ([#139](https://github.com/cloudflare/cloudflare-typescript/issues/139)) ([7740992](https://github.com/cloudflare/cloudflare-typescript/commit/7740992cd652d257386bc8a51d3d2d826987a5fd))
* update via SDK Studio ([#145](https://github.com/cloudflare/cloudflare-typescript/issues/145)) ([4219181](https://github.com/cloudflare/cloudflare-typescript/commit/421918188523f72dcaad926664e0b1a9e01a4b93))
* update via SDK Studio ([#150](https://github.com/cloudflare/cloudflare-typescript/issues/150)) ([511dd5f](https://github.com/cloudflare/cloudflare-typescript/commit/511dd5f84ae05a77dba3c200c1b962686d67633a))
* update via SDK Studio ([#151](https://github.com/cloudflare/cloudflare-typescript/issues/151)) ([0345b7b](https://github.com/cloudflare/cloudflare-typescript/commit/0345b7b66214bf01e6e082c2ab577cc22cf028bd))
* update via SDK Studio ([#153](https://github.com/cloudflare/cloudflare-typescript/issues/153)) ([eed8184](https://github.com/cloudflare/cloudflare-typescript/commit/eed8184b996d3a2d06e571ba9d0ff84e2d89197f))
* update via SDK Studio ([#27](https://github.com/cloudflare/cloudflare-typescript/issues/27)) ([5c7031d](https://github.com/cloudflare/cloudflare-typescript/commit/5c7031d8a4dec296b01a224fb2d59282cccbedef))
* update via SDK Studio ([#3](https://github.com/cloudflare/cloudflare-typescript/issues/3)) ([63bfebd](https://github.com/cloudflare/cloudflare-typescript/commit/63bfebde178dcc6e1296f961a9e2ec1dfc98365a))
* update via SDK Studio ([#4](https://github.com/cloudflare/cloudflare-typescript/issues/4)) ([b37ee88](https://github.com/cloudflare/cloudflare-typescript/commit/b37ee88c4aa6d8b72a21b8e8b55fd5569ca88251))
* update via SDK Studio ([#45](https://github.com/cloudflare/cloudflare-typescript/issues/45)) ([d6c32f0](https://github.com/cloudflare/cloudflare-typescript/commit/d6c32f08277e0fef9c5f1f7826fac87b10091f0c))
* update via SDK Studio ([#61](https://github.com/cloudflare/cloudflare-typescript/issues/61)) ([fef83d3](https://github.com/cloudflare/cloudflare-typescript/commit/fef83d34a5f110f78c0003b2bcec9e5b4c7138ac))
* update via SDK Studio ([#62](https://github.com/cloudflare/cloudflare-typescript/issues/62)) ([f8a7e75](https://github.com/cloudflare/cloudflare-typescript/commit/f8a7e75d7b226a175b0f84f379e18343aa01517a))
* update via SDK Studio ([#64](https://github.com/cloudflare/cloudflare-typescript/issues/64)) ([d51c557](https://github.com/cloudflare/cloudflare-typescript/commit/d51c557fc997a51104d208a158e06b0fff7e6027))
* update via SDK Studio ([#65](https://github.com/cloudflare/cloudflare-typescript/issues/65)) ([7feb32e](https://github.com/cloudflare/cloudflare-typescript/commit/7feb32e87fe3598086c82034e0d5a6f847ed58dd))
* update via SDK Studio ([#66](https://github.com/cloudflare/cloudflare-typescript/issues/66)) ([6ad6ec3](https://github.com/cloudflare/cloudflare-typescript/commit/6ad6ec36db3b04ff87a3032402372bcc54241ed8))
* update via SDK Studio ([#67](https://github.com/cloudflare/cloudflare-typescript/issues/67)) ([dcafa07](https://github.com/cloudflare/cloudflare-typescript/commit/dcafa07b9fa7d1bec9b8b86e148fe1356bb4be27))
* update via SDK Studio ([#69](https://github.com/cloudflare/cloudflare-typescript/issues/69)) ([784efc4](https://github.com/cloudflare/cloudflare-typescript/commit/784efc4e1db152908b06d4ce953e65feb5d721db))
* update via SDK Studio ([#70](https://github.com/cloudflare/cloudflare-typescript/issues/70)) ([108aa42](https://github.com/cloudflare/cloudflare-typescript/commit/108aa42564b8636441ea57338a3879f119caf391))
* update via SDK Studio ([#71](https://github.com/cloudflare/cloudflare-typescript/issues/71)) ([3093455](https://github.com/cloudflare/cloudflare-typescript/commit/30934555a57e3dea06018dd537c773e3328e4ada))
* update via SDK Studio ([#72](https://github.com/cloudflare/cloudflare-typescript/issues/72)) ([654a938](https://github.com/cloudflare/cloudflare-typescript/commit/654a93819ca833aae472471e055bc1c43cddb67c))
* update via SDK Studio ([#73](https://github.com/cloudflare/cloudflare-typescript/issues/73)) ([87a7c4e](https://github.com/cloudflare/cloudflare-typescript/commit/87a7c4ed92176aba35bbcf4bc8f99c1211c179b9))
* update via SDK Studio ([#74](https://github.com/cloudflare/cloudflare-typescript/issues/74)) ([aba11ca](https://github.com/cloudflare/cloudflare-typescript/commit/aba11ca3e3084ae8de2e88c3778b7ea71215b0aa))
* update via SDK Studio ([#75](https://github.com/cloudflare/cloudflare-typescript/issues/75)) ([9c3da77](https://github.com/cloudflare/cloudflare-typescript/commit/9c3da77b27da90d59a44b4d8b8217dbb1f999463))
* update via SDK Studio ([#77](https://github.com/cloudflare/cloudflare-typescript/issues/77)) ([21f4afa](https://github.com/cloudflare/cloudflare-typescript/commit/21f4afab74e13e3e510abdb52a3fd70c565f35a1))
* update via SDK Studio ([#78](https://github.com/cloudflare/cloudflare-typescript/issues/78)) ([64afe6e](https://github.com/cloudflare/cloudflare-typescript/commit/64afe6e64d862f50b1e18f3f5d6f5641f7624f0b))
* update via SDK Studio ([#82](https://github.com/cloudflare/cloudflare-typescript/issues/82)) ([2c411b3](https://github.com/cloudflare/cloudflare-typescript/commit/2c411b3dffc95bc9fd73cb56d6b46519bd576420))
* update via SDK Studio ([#83](https://github.com/cloudflare/cloudflare-typescript/issues/83)) ([1ca166e](https://github.com/cloudflare/cloudflare-typescript/commit/1ca166e4d783a5e42697ca739b37a3ba08a86440))
* update via SDK Studio ([#92](https://github.com/cloudflare/cloudflare-typescript/issues/92)) ([7876fe9](https://github.com/cloudflare/cloudflare-typescript/commit/7876fe934cb8a4dc05cc1d994fed62d430752c84))
* update via SDK Studio ([#94](https://github.com/cloudflare/cloudflare-typescript/issues/94)) ([dd023bf](https://github.com/cloudflare/cloudflare-typescript/commit/dd023bf5878fb6faaf5474baddd0de2b1bb26f93))


### Chores

* **github:** create issue and pull-request templates ([85f4937](https://github.com/cloudflare/cloudflare-typescript/commit/85f4937069482d3f2ac19f8f18aa296e7829cdc6))

## 3.0.0-beta.4 (2024-03-18)

Full Changelog: [v3.0.0-beta.3...v3.0.0-beta.4](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.3...v3.0.0-beta.4)

### Features

* **api:** OpenAPI spec update via Stainless API ([#155](https://github.com/cloudflare/cloudflare-typescript/issues/155)) ([74bbd97](https://github.com/cloudflare/cloudflare-typescript/commit/74bbd97408d252b275c86d50c7158464e5fc0d5f))
* **api:** OpenAPI spec update via Stainless API ([#157](https://github.com/cloudflare/cloudflare-typescript/issues/157)) ([f40b1b3](https://github.com/cloudflare/cloudflare-typescript/commit/f40b1b3204eb394944837e647694d5a615306358))
* **api:** OpenAPI spec update via Stainless API ([#162](https://github.com/cloudflare/cloudflare-typescript/issues/162)) ([a2e5f42](https://github.com/cloudflare/cloudflare-typescript/commit/a2e5f4261f051ed67820ffdeeab5144ccfc4f4fd))
* **api:** OpenAPI spec update via Stainless API ([#163](https://github.com/cloudflare/cloudflare-typescript/issues/163)) ([b4bb336](https://github.com/cloudflare/cloudflare-typescript/commit/b4bb336b19e109d407ae7d9129558d60d69b1f12))
* **api:** OpenAPI spec update via Stainless API ([#164](https://github.com/cloudflare/cloudflare-typescript/issues/164)) ([c75c714](https://github.com/cloudflare/cloudflare-typescript/commit/c75c71405d4883abec41f4fa566f8436aadd477b))

## 3.0.0-beta.3 (2024-03-15)

Full Changelog: [v3.0.0-beta.2...v3.0.0-beta.3](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.2...v3.0.0-beta.3)

### Features

* **api:** update via SDK Studio ([#154](https://github.com/cloudflare/cloudflare-typescript/issues/154)) ([7da6798](https://github.com/cloudflare/cloudflare-typescript/commit/7da6798ec1aea235d24e4f7911e8676db296ed8f))
* update via SDK Studio ([#151](https://github.com/cloudflare/cloudflare-typescript/issues/151)) ([70fd3ba](https://github.com/cloudflare/cloudflare-typescript/commit/70fd3ba749b68b8b1dae45ca04dcd867d68c39b1))
* update via SDK Studio ([#153](https://github.com/cloudflare/cloudflare-typescript/issues/153)) ([fdbf303](https://github.com/cloudflare/cloudflare-typescript/commit/fdbf303cc41bf4fbfda6158a16a0c1c55ea2f588))

## 3.0.0-beta.2 (2024-03-14)

Full Changelog: [v3.0.0-beta.1...v3.0.0-beta.2](https://github.com/cloudflare/cloudflare-typescript/compare/v3.0.0-beta.1...v3.0.0-beta.2)

### Features

* OpenAPI spec update via Stainless API ([#147](https://github.com/cloudflare/cloudflare-typescript/issues/147)) ([453a9d4](https://github.com/cloudflare/cloudflare-typescript/commit/453a9d45f1701bdb64661002ec9c4b369be3416b))
* OpenAPI spec update via Stainless API ([#148](https://github.com/cloudflare/cloudflare-typescript/issues/148)) ([cdf413d](https://github.com/cloudflare/cloudflare-typescript/commit/cdf413dd284bb8c70ae26102dfde193cb1ee6d87))
* OpenAPI spec update via Stainless API ([#149](https://github.com/cloudflare/cloudflare-typescript/issues/149)) ([8cff852](https://github.com/cloudflare/cloudflare-typescript/commit/8cff85254893d914122bbbb174b2cf0dec6610a5))
* update via SDK Studio ([#145](https://github.com/cloudflare/cloudflare-typescript/issues/145)) ([4219181](https://github.com/cloudflare/cloudflare-typescript/commit/421918188523f72dcaad926664e0b1a9e01a4b93))
* update via SDK Studio ([#150](https://github.com/cloudflare/cloudflare-typescript/issues/150)) ([511dd5f](https://github.com/cloudflare/cloudflare-typescript/commit/511dd5f84ae05a77dba3c200c1b962686d67633a))

## 3.0.0-beta.1 (2024-03-12)

Full Changelog: [v0.0.1...v3.0.0-beta.1](https://github.com/cloudflare/cloudflare-typescript/compare/v0.0.1...v3.0.0-beta.1)

### Features

* Add initial Stainless SDK ([2d51afd](https://github.com/cloudflare/cloudflare-typescript/commit/2d51afdcabc76566fefef0ec43ae4a87283ae44b))
* chore(github): create issue and pull-request templates ([52870b5](https://github.com/cloudflare/cloudflare-typescript/commit/52870b52fa821bc12d126d6f79fac8eddf579df8))
* create default branch ([b10b3f2](https://github.com/cloudflare/cloudflare-typescript/commit/b10b3f29c88ab735e83c3043cae34f29be357449))
* OpenAPI spec update via Stainless API ([#10](https://github.com/cloudflare/cloudflare-typescript/issues/10)) ([f831d46](https://github.com/cloudflare/cloudflare-typescript/commit/f831d46c81e91948caec1a15d1cb90d644b34f27))
* OpenAPI spec update via Stainless API ([#102](https://github.com/cloudflare/cloudflare-typescript/issues/102)) ([af5c5a1](https://github.com/cloudflare/cloudflare-typescript/commit/af5c5a17f42778d483f2a825e5bc3e3a6eb86a8e))
* OpenAPI spec update via Stainless API ([#104](https://github.com/cloudflare/cloudflare-typescript/issues/104)) ([5360ce4](https://github.com/cloudflare/cloudflare-typescript/commit/5360ce462033f75db076e5b3e2828052f7c7e382))
* OpenAPI spec update via Stainless API ([#107](https://github.com/cloudflare/cloudflare-typescript/issues/107)) ([71186a5](https://github.com/cloudflare/cloudflare-typescript/commit/71186a551ace4af700328175a98f01d4721b02a0))
* OpenAPI spec update via Stainless API ([#11](https://github.com/cloudflare/cloudflare-typescript/issues/11)) ([77dad4f](https://github.com/cloudflare/cloudflare-typescript/commit/77dad4ff449d75d79c5f7d38605adb170ec65e78))
* OpenAPI spec update via Stainless API ([#111](https://github.com/cloudflare/cloudflare-typescript/issues/111)) ([09fb773](https://github.com/cloudflare/cloudflare-typescript/commit/09fb7733cca2a9b5424c14822fd72c5ef48602a3))
* OpenAPI spec update via Stainless API ([#113](https://github.com/cloudflare/cloudflare-typescript/issues/113)) ([ecac1a0](https://github.com/cloudflare/cloudflare-typescript/commit/ecac1a009dea2cc87fd0c77b3e077cea88140e0f))
* OpenAPI spec update via Stainless API ([#117](https://github.com/cloudflare/cloudflare-typescript/issues/117)) ([130b14b](https://github.com/cloudflare/cloudflare-typescript/commit/130b14b8ead12a2ea650d06eae34ae21ba5c15c9))
* OpenAPI spec update via Stainless API ([#118](https://github.com/cloudflare/cloudflare-typescript/issues/118)) ([ce86f2a](https://github.com/cloudflare/cloudflare-typescript/commit/ce86f2a56d62b93f1b72d808ba1b5ec50bdf69ca))
* OpenAPI spec update via Stainless API ([#12](https://github.com/cloudflare/cloudflare-typescript/issues/12)) ([1a05881](https://github.com/cloudflare/cloudflare-typescript/commit/1a05881fb1b9da6a984d5eb2c0cc5065eb8b1e94))
* OpenAPI spec update via Stainless API ([#120](https://github.com/cloudflare/cloudflare-typescript/issues/120)) ([8378402](https://github.com/cloudflare/cloudflare-typescript/commit/83784024123b787c2dcab0f71306f9533f9720a6))
* OpenAPI spec update via Stainless API ([#122](https://github.com/cloudflare/cloudflare-typescript/issues/122)) ([3d6b566](https://github.com/cloudflare/cloudflare-typescript/commit/3d6b566531231bbaa5ecdde48bbe0fa66b37ae9f))
* OpenAPI spec update via Stainless API ([#123](https://github.com/cloudflare/cloudflare-typescript/issues/123)) ([2651a43](https://github.com/cloudflare/cloudflare-typescript/commit/2651a43deb5957842cc2deb3f83c2fbdd240bdeb))
* OpenAPI spec update via Stainless API ([#124](https://github.com/cloudflare/cloudflare-typescript/issues/124)) ([1133eb8](https://github.com/cloudflare/cloudflare-typescript/commit/1133eb8de98e4fa5f09088499573d034e4447fc2))
* OpenAPI spec update via Stainless API ([#127](https://github.com/cloudflare/cloudflare-typescript/issues/127)) ([2a959e0](https://github.com/cloudflare/cloudflare-typescript/commit/2a959e016930277e681b849b0ffb323455c5f760))
* OpenAPI spec update via Stainless API ([#13](https://github.com/cloudflare/cloudflare-typescript/issues/13)) ([1df362c](https://github.com/cloudflare/cloudflare-typescript/commit/1df362c4fc2bfab889e57407ef29ae8df3e65122))
* OpenAPI spec update via Stainless API ([#136](https://github.com/cloudflare/cloudflare-typescript/issues/136)) ([6cc3287](https://github.com/cloudflare/cloudflare-typescript/commit/6cc3287fea01ae51416ea2b67e90ed785c1187dd))
* OpenAPI spec update via Stainless API ([#14](https://github.com/cloudflare/cloudflare-typescript/issues/14)) ([41d2eaa](https://github.com/cloudflare/cloudflare-typescript/commit/41d2eaacb0d1648906f0b1fcd1d7356201f4122f))
* OpenAPI spec update via Stainless API ([#140](https://github.com/cloudflare/cloudflare-typescript/issues/140)) ([c6e5cf0](https://github.com/cloudflare/cloudflare-typescript/commit/c6e5cf0d1b9613cf38cc57a2c94a32b02953d3a9))
* OpenAPI spec update via Stainless API ([#141](https://github.com/cloudflare/cloudflare-typescript/issues/141)) ([04e0a53](https://github.com/cloudflare/cloudflare-typescript/commit/04e0a530b2f1bf50abf75aa2e6128301766304f2))
* OpenAPI spec update via Stainless API ([#142](https://github.com/cloudflare/cloudflare-typescript/issues/142)) ([12c441f](https://github.com/cloudflare/cloudflare-typescript/commit/12c441f350dfb408def257efe4c7dd23fe893206))
* OpenAPI spec update via Stainless API ([#15](https://github.com/cloudflare/cloudflare-typescript/issues/15)) ([6abe961](https://github.com/cloudflare/cloudflare-typescript/commit/6abe96184de9d06003246c53684031a756d657d9))
* OpenAPI spec update via Stainless API ([#16](https://github.com/cloudflare/cloudflare-typescript/issues/16)) ([1565032](https://github.com/cloudflare/cloudflare-typescript/commit/1565032c5f333d98a38e1a4fb7d4abdd302eb0f5))
* OpenAPI spec update via Stainless API ([#17](https://github.com/cloudflare/cloudflare-typescript/issues/17)) ([72295af](https://github.com/cloudflare/cloudflare-typescript/commit/72295afca4d76257e71dbf3958686e02a7eeea3b))
* OpenAPI spec update via Stainless API ([#18](https://github.com/cloudflare/cloudflare-typescript/issues/18)) ([f759888](https://github.com/cloudflare/cloudflare-typescript/commit/f75988875826e0fe438c7938a70af39c485bd778))
* OpenAPI spec update via Stainless API ([#19](https://github.com/cloudflare/cloudflare-typescript/issues/19)) ([1463977](https://github.com/cloudflare/cloudflare-typescript/commit/14639770d15928bb659c3a56cb7183fde7022895))
* OpenAPI spec update via Stainless API ([#20](https://github.com/cloudflare/cloudflare-typescript/issues/20)) ([0cb93e9](https://github.com/cloudflare/cloudflare-typescript/commit/0cb93e9e4fcc8ac05cdd731b8e31fe2f68053ce6))
* OpenAPI spec update via Stainless API ([#21](https://github.com/cloudflare/cloudflare-typescript/issues/21)) ([15c34d7](https://github.com/cloudflare/cloudflare-typescript/commit/15c34d7ce84f9cb2ee15556cc0d3b12ef8191977))
* OpenAPI spec update via Stainless API ([#22](https://github.com/cloudflare/cloudflare-typescript/issues/22)) ([5b084c3](https://github.com/cloudflare/cloudflare-typescript/commit/5b084c3b3ac04f86710edf00a0f7815717dd8533))
* OpenAPI spec update via Stainless API ([#23](https://github.com/cloudflare/cloudflare-typescript/issues/23)) ([63656ab](https://github.com/cloudflare/cloudflare-typescript/commit/63656abb7988eee1cbcc8bd6c6530b970ac76811))
* OpenAPI spec update via Stainless API ([#24](https://github.com/cloudflare/cloudflare-typescript/issues/24)) ([36f3d4d](https://github.com/cloudflare/cloudflare-typescript/commit/36f3d4d21e4a874e02f21ae4d0e9eb04a8c10e2e))
* OpenAPI spec update via Stainless API ([#25](https://github.com/cloudflare/cloudflare-typescript/issues/25)) ([901915c](https://github.com/cloudflare/cloudflare-typescript/commit/901915c921bbddebfc9573ec2cc98e72f7fc7edd))
* OpenAPI spec update via Stainless API ([#26](https://github.com/cloudflare/cloudflare-typescript/issues/26)) ([85e706d](https://github.com/cloudflare/cloudflare-typescript/commit/85e706dde535a150b99c4c3988a8c0dfe4eec68b))
* OpenAPI spec update via Stainless API ([#28](https://github.com/cloudflare/cloudflare-typescript/issues/28)) ([b15f96a](https://github.com/cloudflare/cloudflare-typescript/commit/b15f96a2e03897f27690242e0068cf25a7e75208))
* OpenAPI spec update via Stainless API ([#29](https://github.com/cloudflare/cloudflare-typescript/issues/29)) ([0042fd2](https://github.com/cloudflare/cloudflare-typescript/commit/0042fd287917345d4ac6d10c6b8c1e54dbd80ee4))
* OpenAPI spec update via Stainless API ([#30](https://github.com/cloudflare/cloudflare-typescript/issues/30)) ([cbe880d](https://github.com/cloudflare/cloudflare-typescript/commit/cbe880df1cc551828eccba22bad853aa93a3be46))
* OpenAPI spec update via Stainless API ([#31](https://github.com/cloudflare/cloudflare-typescript/issues/31)) ([23420a7](https://github.com/cloudflare/cloudflare-typescript/commit/23420a771ea78b2bedb02def9c5f4ef0a675fcf0))
* OpenAPI spec update via Stainless API ([#32](https://github.com/cloudflare/cloudflare-typescript/issues/32)) ([a04cef2](https://github.com/cloudflare/cloudflare-typescript/commit/a04cef2ca549fe92d49a455aea12f16a916e59ca))
* OpenAPI spec update via Stainless API ([#33](https://github.com/cloudflare/cloudflare-typescript/issues/33)) ([89b3dfe](https://github.com/cloudflare/cloudflare-typescript/commit/89b3dfed8615a6c53f52c6fc9f71394c423667c6))
* OpenAPI spec update via Stainless API ([#34](https://github.com/cloudflare/cloudflare-typescript/issues/34)) ([ab458fe](https://github.com/cloudflare/cloudflare-typescript/commit/ab458fe032b873d01d3abb78d741c6eea1b60232))
* OpenAPI spec update via Stainless API ([#35](https://github.com/cloudflare/cloudflare-typescript/issues/35)) ([6b58d1d](https://github.com/cloudflare/cloudflare-typescript/commit/6b58d1d4ab2400383055ca66ae94a969123d29fd))
* OpenAPI spec update via Stainless API ([#36](https://github.com/cloudflare/cloudflare-typescript/issues/36)) ([a6ef7e3](https://github.com/cloudflare/cloudflare-typescript/commit/a6ef7e383fd71d45d19fb169f49a8bb1f910e7d6))
* OpenAPI spec update via Stainless API ([#37](https://github.com/cloudflare/cloudflare-typescript/issues/37)) ([36f496d](https://github.com/cloudflare/cloudflare-typescript/commit/36f496daecfd7e2ecf0a5dd3c801dbefcd33437e))
* OpenAPI spec update via Stainless API ([#38](https://github.com/cloudflare/cloudflare-typescript/issues/38)) ([48742f8](https://github.com/cloudflare/cloudflare-typescript/commit/48742f86821a5cf1bc07aa7784737061180d9b23))
* OpenAPI spec update via Stainless API ([#39](https://github.com/cloudflare/cloudflare-typescript/issues/39)) ([1f3b59b](https://github.com/cloudflare/cloudflare-typescript/commit/1f3b59b2c4f4f825b1393000d3134826c2a65c54))
* OpenAPI spec update via Stainless API ([#40](https://github.com/cloudflare/cloudflare-typescript/issues/40)) ([7609e84](https://github.com/cloudflare/cloudflare-typescript/commit/7609e84ab3db53e79aefce6a112e90cb2a2bbba0))
* OpenAPI spec update via Stainless API ([#41](https://github.com/cloudflare/cloudflare-typescript/issues/41)) ([892aa9e](https://github.com/cloudflare/cloudflare-typescript/commit/892aa9e81f1f64017b1410f4ef8bffc40a5aed4f))
* OpenAPI spec update via Stainless API ([#42](https://github.com/cloudflare/cloudflare-typescript/issues/42)) ([3b8f029](https://github.com/cloudflare/cloudflare-typescript/commit/3b8f0297f5f0b9a99748794407422a0dae9d52ec))
* OpenAPI spec update via Stainless API ([#43](https://github.com/cloudflare/cloudflare-typescript/issues/43)) ([03555fe](https://github.com/cloudflare/cloudflare-typescript/commit/03555feff240df91ef12c04aa7f41f10599daccf))
* OpenAPI spec update via Stainless API ([#44](https://github.com/cloudflare/cloudflare-typescript/issues/44)) ([6e10b38](https://github.com/cloudflare/cloudflare-typescript/commit/6e10b387182d42deaf2180ed6e2f79c504a49924))
* OpenAPI spec update via Stainless API ([#46](https://github.com/cloudflare/cloudflare-typescript/issues/46)) ([2b3ff27](https://github.com/cloudflare/cloudflare-typescript/commit/2b3ff272de9a0e8e63e2de67924c98c7f3352f27))
* OpenAPI spec update via Stainless API ([#47](https://github.com/cloudflare/cloudflare-typescript/issues/47)) ([b9fee15](https://github.com/cloudflare/cloudflare-typescript/commit/b9fee1511c947a396e3107e756031b87898195d4))
* OpenAPI spec update via Stainless API ([#48](https://github.com/cloudflare/cloudflare-typescript/issues/48)) ([4965d9d](https://github.com/cloudflare/cloudflare-typescript/commit/4965d9db2a9bf97efc2b0806d0daacc81bbcae34))
* OpenAPI spec update via Stainless API ([#49](https://github.com/cloudflare/cloudflare-typescript/issues/49)) ([6cd6458](https://github.com/cloudflare/cloudflare-typescript/commit/6cd645879ba28ec5e88cbb9be29b7bd86350e1ee))
* OpenAPI spec update via Stainless API ([#5](https://github.com/cloudflare/cloudflare-typescript/issues/5)) ([ac2684f](https://github.com/cloudflare/cloudflare-typescript/commit/ac2684f7ab848c61cad11a4d76bf538f1d9eb8fd))
* OpenAPI spec update via Stainless API ([#50](https://github.com/cloudflare/cloudflare-typescript/issues/50)) ([360091d](https://github.com/cloudflare/cloudflare-typescript/commit/360091d274ca1a2acc0b9cd917aa80fea5f04b7f))
* OpenAPI spec update via Stainless API ([#51](https://github.com/cloudflare/cloudflare-typescript/issues/51)) ([2ee3bda](https://github.com/cloudflare/cloudflare-typescript/commit/2ee3bda747ffb2f26785b3605fd24e64d7cf8b3c))
* OpenAPI spec update via Stainless API ([#52](https://github.com/cloudflare/cloudflare-typescript/issues/52)) ([ace87d0](https://github.com/cloudflare/cloudflare-typescript/commit/ace87d0eec995de37b6c128fc56c87cc67bbd2b1))
* OpenAPI spec update via Stainless API ([#53](https://github.com/cloudflare/cloudflare-typescript/issues/53)) ([7120686](https://github.com/cloudflare/cloudflare-typescript/commit/712068691c1a05f84bc5af310e1fd15357e0e523))
* OpenAPI spec update via Stainless API ([#54](https://github.com/cloudflare/cloudflare-typescript/issues/54)) ([1a9ffb0](https://github.com/cloudflare/cloudflare-typescript/commit/1a9ffb0cb01f229633c5648d39e3cfa0985d7b2d))
* OpenAPI spec update via Stainless API ([#55](https://github.com/cloudflare/cloudflare-typescript/issues/55)) ([0bfd19f](https://github.com/cloudflare/cloudflare-typescript/commit/0bfd19f36d593c4575df551d8b045c181e57225e))
* OpenAPI spec update via Stainless API ([#56](https://github.com/cloudflare/cloudflare-typescript/issues/56)) ([ed58d7c](https://github.com/cloudflare/cloudflare-typescript/commit/ed58d7ca9536aad8e6f3fa4add569acad2a64599))
* OpenAPI spec update via Stainless API ([#57](https://github.com/cloudflare/cloudflare-typescript/issues/57)) ([14b0739](https://github.com/cloudflare/cloudflare-typescript/commit/14b07390d3134c506e042e72ba1ccc1ee075f77b))
* OpenAPI spec update via Stainless API ([#58](https://github.com/cloudflare/cloudflare-typescript/issues/58)) ([67778ea](https://github.com/cloudflare/cloudflare-typescript/commit/67778ea8e48c070126664afd68a865b36dbf497e))
* OpenAPI spec update via Stainless API ([#59](https://github.com/cloudflare/cloudflare-typescript/issues/59)) ([f5faac2](https://github.com/cloudflare/cloudflare-typescript/commit/f5faac246f4937cc72b038827fb03cbfd32e5af3))
* OpenAPI spec update via Stainless API ([#6](https://github.com/cloudflare/cloudflare-typescript/issues/6)) ([a3c2995](https://github.com/cloudflare/cloudflare-typescript/commit/a3c2995a7f0ebe283a4a6e6ef3ad1ba17b681d7d))
* OpenAPI spec update via Stainless API ([#60](https://github.com/cloudflare/cloudflare-typescript/issues/60)) ([a8b3440](https://github.com/cloudflare/cloudflare-typescript/commit/a8b34402728950e6db782e4d30c478f2cbac9e64))
* OpenAPI spec update via Stainless API ([#63](https://github.com/cloudflare/cloudflare-typescript/issues/63)) ([352504f](https://github.com/cloudflare/cloudflare-typescript/commit/352504f6e339d37d519c2a10810722d746fd7dcd))
* OpenAPI spec update via Stainless API ([#68](https://github.com/cloudflare/cloudflare-typescript/issues/68)) ([eb47935](https://github.com/cloudflare/cloudflare-typescript/commit/eb47935aa5ee917aea7c7debe28b53b37051757e))
* OpenAPI spec update via Stainless API ([#7](https://github.com/cloudflare/cloudflare-typescript/issues/7)) ([1bb4a97](https://github.com/cloudflare/cloudflare-typescript/commit/1bb4a9718dbf4270ad06e51b43d8f7a83c931c1d))
* OpenAPI spec update via Stainless API ([#76](https://github.com/cloudflare/cloudflare-typescript/issues/76)) ([e6ff65b](https://github.com/cloudflare/cloudflare-typescript/commit/e6ff65bd759c500a4da2e8c7443b6fbdc0a415c4))
* OpenAPI spec update via Stainless API ([#79](https://github.com/cloudflare/cloudflare-typescript/issues/79)) ([d4f4059](https://github.com/cloudflare/cloudflare-typescript/commit/d4f40598ead58a84b98492d8cc94211a6908d4b0))
* OpenAPI spec update via Stainless API ([#8](https://github.com/cloudflare/cloudflare-typescript/issues/8)) ([3a18683](https://github.com/cloudflare/cloudflare-typescript/commit/3a18683da7a22fbfdad2095b8ba5798dcab63944))
* OpenAPI spec update via Stainless API ([#80](https://github.com/cloudflare/cloudflare-typescript/issues/80)) ([b4f4e73](https://github.com/cloudflare/cloudflare-typescript/commit/b4f4e73c54eb48ac4dbeb864fb1ca73441b00461))
* OpenAPI spec update via Stainless API ([#81](https://github.com/cloudflare/cloudflare-typescript/issues/81)) ([e013063](https://github.com/cloudflare/cloudflare-typescript/commit/e0130636981af0ee2f4f7fcfa3bef3056e2299c5))
* OpenAPI spec update via Stainless API ([#84](https://github.com/cloudflare/cloudflare-typescript/issues/84)) ([a406e45](https://github.com/cloudflare/cloudflare-typescript/commit/a406e4514f87b0e942ad9031a5b91b7aec2ff4d6))
* OpenAPI spec update via Stainless API ([#85](https://github.com/cloudflare/cloudflare-typescript/issues/85)) ([baacf2a](https://github.com/cloudflare/cloudflare-typescript/commit/baacf2aa2addcfee67781d9562c74955d50ab1a4))
* OpenAPI spec update via Stainless API ([#86](https://github.com/cloudflare/cloudflare-typescript/issues/86)) ([ba748e4](https://github.com/cloudflare/cloudflare-typescript/commit/ba748e4c325976f82d71e6fe196b4a1696f5d228))
* OpenAPI spec update via Stainless API ([#87](https://github.com/cloudflare/cloudflare-typescript/issues/87)) ([781e5bf](https://github.com/cloudflare/cloudflare-typescript/commit/781e5bf2f406515b1be8e3f92b0e05ef2f636ae4))
* OpenAPI spec update via Stainless API ([#88](https://github.com/cloudflare/cloudflare-typescript/issues/88)) ([b98ae85](https://github.com/cloudflare/cloudflare-typescript/commit/b98ae8507f8851653728a5bdd487db2d0b5e7760))
* OpenAPI spec update via Stainless API ([#89](https://github.com/cloudflare/cloudflare-typescript/issues/89)) ([44ac9a4](https://github.com/cloudflare/cloudflare-typescript/commit/44ac9a4f4e93de85e3c6498a8e14defa9a53fcf2))
* OpenAPI spec update via Stainless API ([#9](https://github.com/cloudflare/cloudflare-typescript/issues/9)) ([0172bab](https://github.com/cloudflare/cloudflare-typescript/commit/0172babcb808ba304841a5b9ed92c6da83aaa6f1))
* OpenAPI spec update via Stainless API ([#90](https://github.com/cloudflare/cloudflare-typescript/issues/90)) ([6c9c22b](https://github.com/cloudflare/cloudflare-typescript/commit/6c9c22b6a4125470200d0dcc89613481f46e8a89))
* OpenAPI spec update via Stainless API ([#91](https://github.com/cloudflare/cloudflare-typescript/issues/91)) ([7ee051f](https://github.com/cloudflare/cloudflare-typescript/commit/7ee051f86302dc011993fc24b4884816fdfa0a0d))
* OpenAPI spec update via Stainless API ([#93](https://github.com/cloudflare/cloudflare-typescript/issues/93)) ([b13af01](https://github.com/cloudflare/cloudflare-typescript/commit/b13af017472bdab29e5611b123084afb029abf2e))
* OpenAPI spec update via Stainless API ([#95](https://github.com/cloudflare/cloudflare-typescript/issues/95)) ([48dce4b](https://github.com/cloudflare/cloudflare-typescript/commit/48dce4bd044cd869945c68d07d054de8859e869d))
* OpenAPI spec update via Stainless API ([#96](https://github.com/cloudflare/cloudflare-typescript/issues/96)) ([82949dd](https://github.com/cloudflare/cloudflare-typescript/commit/82949dd3ccb0a5af82f417a48a24910405961f8c))
* OpenAPI spec update via Stainless API ([#97](https://github.com/cloudflare/cloudflare-typescript/issues/97)) ([2c052bf](https://github.com/cloudflare/cloudflare-typescript/commit/2c052bfcc122e6a655a94a5339e40735050b8506))
* OpenAPI spec update via Stainless API ([#98](https://github.com/cloudflare/cloudflare-typescript/issues/98)) ([93561e2](https://github.com/cloudflare/cloudflare-typescript/commit/93561e2fa2213270cdad86fd89184120f3699df0))
* OpenAPI spec update via Stainless API ([#99](https://github.com/cloudflare/cloudflare-typescript/issues/99)) ([d878d92](https://github.com/cloudflare/cloudflare-typescript/commit/d878d929bce95cfc96848f2cddf983f9fb6c2144))
* update via SDK Studio ([#1](https://github.com/cloudflare/cloudflare-typescript/issues/1)) ([24b7540](https://github.com/cloudflare/cloudflare-typescript/commit/24b75407eecb7edb8411d79abada04e0b91bbf60))
* update via SDK Studio ([#100](https://github.com/cloudflare/cloudflare-typescript/issues/100)) ([06559e3](https://github.com/cloudflare/cloudflare-typescript/commit/06559e345dee6f4ace074eaacd2b66089e08b9b4))
* update via SDK Studio ([#101](https://github.com/cloudflare/cloudflare-typescript/issues/101)) ([52d0dde](https://github.com/cloudflare/cloudflare-typescript/commit/52d0dde1b5384745b6077e2995c8e406ec275c87))
* update via SDK Studio ([#103](https://github.com/cloudflare/cloudflare-typescript/issues/103)) ([045f10c](https://github.com/cloudflare/cloudflare-typescript/commit/045f10cd3c9bf56be38441a1850c169903794655))
* update via SDK Studio ([#105](https://github.com/cloudflare/cloudflare-typescript/issues/105)) ([206ff24](https://github.com/cloudflare/cloudflare-typescript/commit/206ff24771512bc76a9c2163fddaa03d60b514c4))
* update via SDK Studio ([#106](https://github.com/cloudflare/cloudflare-typescript/issues/106)) ([a5d05d5](https://github.com/cloudflare/cloudflare-typescript/commit/a5d05d544fa4fec53e16304b26799e80b5c63b9a))
* update via SDK Studio ([#108](https://github.com/cloudflare/cloudflare-typescript/issues/108)) ([853170d](https://github.com/cloudflare/cloudflare-typescript/commit/853170d69b30166d8b33d1db03d362fcb92a9611))
* update via SDK Studio ([#109](https://github.com/cloudflare/cloudflare-typescript/issues/109)) ([34a335a](https://github.com/cloudflare/cloudflare-typescript/commit/34a335ae0c977865a02d423c48d0477a85ffa074))
* update via SDK Studio ([#110](https://github.com/cloudflare/cloudflare-typescript/issues/110)) ([98ada90](https://github.com/cloudflare/cloudflare-typescript/commit/98ada9076f757c260ffad3fb84e98450715b6063))
* update via SDK Studio ([#112](https://github.com/cloudflare/cloudflare-typescript/issues/112)) ([d59a7a8](https://github.com/cloudflare/cloudflare-typescript/commit/d59a7a8247da2c4d9d229549eaaf07342964b3ae))
* update via SDK Studio ([#114](https://github.com/cloudflare/cloudflare-typescript/issues/114)) ([0d2e6ca](https://github.com/cloudflare/cloudflare-typescript/commit/0d2e6cadc998e96e8915368188b5708d1e62cb3c))
* update via SDK Studio ([#115](https://github.com/cloudflare/cloudflare-typescript/issues/115)) ([d1f4f41](https://github.com/cloudflare/cloudflare-typescript/commit/d1f4f41ae697de149a8acca2930d3543fc456935))
* update via SDK Studio ([#116](https://github.com/cloudflare/cloudflare-typescript/issues/116)) ([946d3cf](https://github.com/cloudflare/cloudflare-typescript/commit/946d3cfac1845cbed64a78eb764db4380a183b12))
* update via SDK Studio ([#119](https://github.com/cloudflare/cloudflare-typescript/issues/119)) ([c21db26](https://github.com/cloudflare/cloudflare-typescript/commit/c21db263005f48d2b59b4dbb372c995bdf011f33))
* update via SDK Studio ([#121](https://github.com/cloudflare/cloudflare-typescript/issues/121)) ([67434b5](https://github.com/cloudflare/cloudflare-typescript/commit/67434b5ecc924e8d888da2ac538a5de6060ecef3))
* update via SDK Studio ([#125](https://github.com/cloudflare/cloudflare-typescript/issues/125)) ([fc0e3df](https://github.com/cloudflare/cloudflare-typescript/commit/fc0e3df7a7617630a04034afaebe2b244b14213c))
* update via SDK Studio ([#126](https://github.com/cloudflare/cloudflare-typescript/issues/126)) ([32d2349](https://github.com/cloudflare/cloudflare-typescript/commit/32d234928a1d19833155d5ecb382ab719fd642ff))
* update via SDK Studio ([#128](https://github.com/cloudflare/cloudflare-typescript/issues/128)) ([42f3746](https://github.com/cloudflare/cloudflare-typescript/commit/42f3746e64dfb9490a8d1e279a412f7a76433f46))
* update via SDK Studio ([#129](https://github.com/cloudflare/cloudflare-typescript/issues/129)) ([590482f](https://github.com/cloudflare/cloudflare-typescript/commit/590482f602c37cb5a57dca87032f9f5707258a08))
* update via SDK Studio ([#130](https://github.com/cloudflare/cloudflare-typescript/issues/130)) ([f06effd](https://github.com/cloudflare/cloudflare-typescript/commit/f06effdee1c7d17c7a0b26e215366c71bd5b0a99))
* update via SDK Studio ([#131](https://github.com/cloudflare/cloudflare-typescript/issues/131)) ([89bab0a](https://github.com/cloudflare/cloudflare-typescript/commit/89bab0af09e3b6fc57b92334a4e02b8ce13e27cf))
* update via SDK Studio ([#132](https://github.com/cloudflare/cloudflare-typescript/issues/132)) ([2b55216](https://github.com/cloudflare/cloudflare-typescript/commit/2b5521651aec875ad9ecd81cf99e7aa41b568f6c))
* update via SDK Studio ([#133](https://github.com/cloudflare/cloudflare-typescript/issues/133)) ([40efa01](https://github.com/cloudflare/cloudflare-typescript/commit/40efa01089d7828fc3b68b355d5dd28423f075e5))
* update via SDK Studio ([#134](https://github.com/cloudflare/cloudflare-typescript/issues/134)) ([30ae245](https://github.com/cloudflare/cloudflare-typescript/commit/30ae2450208eb04079076f7c3415141c42824aa7))
* update via SDK Studio ([#137](https://github.com/cloudflare/cloudflare-typescript/issues/137)) ([b6a0f00](https://github.com/cloudflare/cloudflare-typescript/commit/b6a0f00936b1184142df7b4e335141e71f06c71e))
* update via SDK Studio ([#138](https://github.com/cloudflare/cloudflare-typescript/issues/138)) ([91f8b66](https://github.com/cloudflare/cloudflare-typescript/commit/91f8b664a6ed60b0034276b74387a8ac780ac892))
* update via SDK Studio ([#139](https://github.com/cloudflare/cloudflare-typescript/issues/139)) ([7740992](https://github.com/cloudflare/cloudflare-typescript/commit/7740992cd652d257386bc8a51d3d2d826987a5fd))
* update via SDK Studio ([#27](https://github.com/cloudflare/cloudflare-typescript/issues/27)) ([5c7031d](https://github.com/cloudflare/cloudflare-typescript/commit/5c7031d8a4dec296b01a224fb2d59282cccbedef))
* update via SDK Studio ([#3](https://github.com/cloudflare/cloudflare-typescript/issues/3)) ([63bfebd](https://github.com/cloudflare/cloudflare-typescript/commit/63bfebde178dcc6e1296f961a9e2ec1dfc98365a))
* update via SDK Studio ([#4](https://github.com/cloudflare/cloudflare-typescript/issues/4)) ([b37ee88](https://github.com/cloudflare/cloudflare-typescript/commit/b37ee88c4aa6d8b72a21b8e8b55fd5569ca88251))
* update via SDK Studio ([#45](https://github.com/cloudflare/cloudflare-typescript/issues/45)) ([d6c32f0](https://github.com/cloudflare/cloudflare-typescript/commit/d6c32f08277e0fef9c5f1f7826fac87b10091f0c))
* update via SDK Studio ([#61](https://github.com/cloudflare/cloudflare-typescript/issues/61)) ([fef83d3](https://github.com/cloudflare/cloudflare-typescript/commit/fef83d34a5f110f78c0003b2bcec9e5b4c7138ac))
* update via SDK Studio ([#62](https://github.com/cloudflare/cloudflare-typescript/issues/62)) ([f8a7e75](https://github.com/cloudflare/cloudflare-typescript/commit/f8a7e75d7b226a175b0f84f379e18343aa01517a))
* update via SDK Studio ([#64](https://github.com/cloudflare/cloudflare-typescript/issues/64)) ([d51c557](https://github.com/cloudflare/cloudflare-typescript/commit/d51c557fc997a51104d208a158e06b0fff7e6027))
* update via SDK Studio ([#65](https://github.com/cloudflare/cloudflare-typescript/issues/65)) ([7feb32e](https://github.com/cloudflare/cloudflare-typescript/commit/7feb32e87fe3598086c82034e0d5a6f847ed58dd))
* update via SDK Studio ([#66](https://github.com/cloudflare/cloudflare-typescript/issues/66)) ([6ad6ec3](https://github.com/cloudflare/cloudflare-typescript/commit/6ad6ec36db3b04ff87a3032402372bcc54241ed8))
* update via SDK Studio ([#67](https://github.com/cloudflare/cloudflare-typescript/issues/67)) ([dcafa07](https://github.com/cloudflare/cloudflare-typescript/commit/dcafa07b9fa7d1bec9b8b86e148fe1356bb4be27))
* update via SDK Studio ([#69](https://github.com/cloudflare/cloudflare-typescript/issues/69)) ([784efc4](https://github.com/cloudflare/cloudflare-typescript/commit/784efc4e1db152908b06d4ce953e65feb5d721db))
* update via SDK Studio ([#70](https://github.com/cloudflare/cloudflare-typescript/issues/70)) ([108aa42](https://github.com/cloudflare/cloudflare-typescript/commit/108aa42564b8636441ea57338a3879f119caf391))
* update via SDK Studio ([#71](https://github.com/cloudflare/cloudflare-typescript/issues/71)) ([3093455](https://github.com/cloudflare/cloudflare-typescript/commit/30934555a57e3dea06018dd537c773e3328e4ada))
* update via SDK Studio ([#72](https://github.com/cloudflare/cloudflare-typescript/issues/72)) ([654a938](https://github.com/cloudflare/cloudflare-typescript/commit/654a93819ca833aae472471e055bc1c43cddb67c))
* update via SDK Studio ([#73](https://github.com/cloudflare/cloudflare-typescript/issues/73)) ([87a7c4e](https://github.com/cloudflare/cloudflare-typescript/commit/87a7c4ed92176aba35bbcf4bc8f99c1211c179b9))
* update via SDK Studio ([#74](https://github.com/cloudflare/cloudflare-typescript/issues/74)) ([aba11ca](https://github.com/cloudflare/cloudflare-typescript/commit/aba11ca3e3084ae8de2e88c3778b7ea71215b0aa))
* update via SDK Studio ([#75](https://github.com/cloudflare/cloudflare-typescript/issues/75)) ([9c3da77](https://github.com/cloudflare/cloudflare-typescript/commit/9c3da77b27da90d59a44b4d8b8217dbb1f999463))
* update via SDK Studio ([#77](https://github.com/cloudflare/cloudflare-typescript/issues/77)) ([21f4afa](https://github.com/cloudflare/cloudflare-typescript/commit/21f4afab74e13e3e510abdb52a3fd70c565f35a1))
* update via SDK Studio ([#78](https://github.com/cloudflare/cloudflare-typescript/issues/78)) ([64afe6e](https://github.com/cloudflare/cloudflare-typescript/commit/64afe6e64d862f50b1e18f3f5d6f5641f7624f0b))
* update via SDK Studio ([#82](https://github.com/cloudflare/cloudflare-typescript/issues/82)) ([2c411b3](https://github.com/cloudflare/cloudflare-typescript/commit/2c411b3dffc95bc9fd73cb56d6b46519bd576420))
* update via SDK Studio ([#83](https://github.com/cloudflare/cloudflare-typescript/issues/83)) ([1ca166e](https://github.com/cloudflare/cloudflare-typescript/commit/1ca166e4d783a5e42697ca739b37a3ba08a86440))
* update via SDK Studio ([#92](https://github.com/cloudflare/cloudflare-typescript/issues/92)) ([7876fe9](https://github.com/cloudflare/cloudflare-typescript/commit/7876fe934cb8a4dc05cc1d994fed62d430752c84))
* update via SDK Studio ([#94](https://github.com/cloudflare/cloudflare-typescript/issues/94)) ([dd023bf](https://github.com/cloudflare/cloudflare-typescript/commit/dd023bf5878fb6faaf5474baddd0de2b1bb26f93))
