# Shared

Types:

- <code><a href="./src/resources/shared.ts">ASN</a></code>
- <code><a href="./src/resources/shared.ts">AuditLog</a></code>
- <code><a href="./src/resources/shared.ts">CertificateCA</a></code>
- <code><a href="./src/resources/shared.ts">CertificateRequestType</a></code>
- <code><a href="./src/resources/shared.ts">CloudflareTunnel</a></code>
- <code><a href="./src/resources/shared.ts">ErrorData</a></code>
- <code><a href="./src/resources/shared.ts">Identifier</a></code>
- <code><a href="./src/resources/shared.ts">Member</a></code>
- <code><a href="./src/resources/shared.ts">PaginationInfo</a></code>
- <code><a href="./src/resources/shared.ts">Permission</a></code>
- <code><a href="./src/resources/shared.ts">PermissionGrant</a></code>
- <code><a href="./src/resources/shared.ts">RatePlan</a></code>
- <code><a href="./src/resources/shared.ts">ResponseInfo</a></code>
- <code><a href="./src/resources/shared.ts">Result</a></code>
- <code><a href="./src/resources/shared.ts">Role</a></code>
- <code><a href="./src/resources/shared.ts">SortDirection</a></code>
- <code><a href="./src/resources/shared.ts">Subscription</a></code>
- <code><a href="./src/resources/shared.ts">SubscriptionComponent</a></code>
- <code><a href="./src/resources/shared.ts">SubscriptionZone</a></code>
- <code><a href="./src/resources/shared.ts">Token</a></code>
- <code><a href="./src/resources/shared.ts">TokenConditionCIDRList</a></code>
- <code><a href="./src/resources/shared.ts">TokenPolicy</a></code>
- <code><a href="./src/resources/shared.ts">TokenValue</a></code>

# [Accounts](src/resources/accounts/api.md)

# [Organizations](src/resources/organizations/api.md)

# [Tenants](src/resources/tenants/api.md)

# [OriginCACertificates](src/resources/origin-ca-certificates/api.md)

# [IPs](src/resources/ips/api.md)

# [Memberships](src/resources/memberships/api.md)

# [User](src/resources/user/api.md)

# [Zones](src/resources/zones/api.md)

# [LoadBalancers](src/resources/load-balancers/api.md)

# [Cache](src/resources/cache/api.md)

# [SSL](src/resources/ssl/api.md)

# [ACM](src/resources/acm/api.md)

# AnalyticsQuery

Types:

- <code><a href="./src/resources/analytics-query/analytics-query.ts">AnalyticsQuerySummaryResponse</a></code>
- <code><a href="./src/resources/analytics-query/analytics-query.ts">AnalyticsQueryTimeseriesResponse</a></code>
- <code><a href="./src/resources/analytics-query/analytics-query.ts">AnalyticsQueryTopNResponse</a></code>

Methods:

- <code title="post /accounts/{account_id}/analytics/query/{dataset}/summary">client.analyticsQuery.<a href="./src/resources/analytics-query/analytics-query.ts">summary</a>(dataset, { ...params }) -> AnalyticsQuerySummaryResponse</code>
- <code title="post /accounts/{account_id}/analytics/query/{dataset}/timeseries">client.analyticsQuery.<a href="./src/resources/analytics-query/analytics-query.ts">timeseries</a>(dataset, { ...params }) -> AnalyticsQueryTimeseriesResponse</code>
- <code title="post /accounts/{account_id}/analytics/query/{dataset}/top-n">client.analyticsQuery.<a href="./src/resources/analytics-query/analytics-query.ts">topN</a>(dataset, { ...params }) -> AnalyticsQueryTopNResponsesSinglePage</code>

## DataSecurity

### ContentFindings

Types:

- <code><a href="./src/resources/analytics-query/data-security/content-findings.ts">ContentFindingTopNResponse</a></code>

Methods:

- <code title="post /accounts/{account_id}/analytics/query/data-security/content-findings/top-n">client.analyticsQuery.dataSecurity.contentFindings.<a href="./src/resources/analytics-query/data-security/content-findings.ts">topN</a>({ ...params }) -> ContentFindingTopNResponsesSinglePage</code>

### Findings

Types:

- <code><a href="./src/resources/analytics-query/data-security/findings.ts">FindingSummaryResponse</a></code>
- <code><a href="./src/resources/analytics-query/data-security/findings.ts">FindingTimeseriesResponse</a></code>

Methods:

- <code title="post /accounts/{account_id}/analytics/query/data-security/findings/summary">client.analyticsQuery.dataSecurity.findings.<a href="./src/resources/analytics-query/data-security/findings.ts">summary</a>({ ...params }) -> FindingSummaryResponse</code>
- <code title="post /accounts/{account_id}/analytics/query/data-security/findings/timeseries">client.analyticsQuery.dataSecurity.findings.<a href="./src/resources/analytics-query/data-security/findings.ts">timeseries</a>({ ...params }) -> FindingTimeseriesResponse</code>

# AnalyticsEngine

## Sql

Types:

- <code><a href="./src/resources/analytics-engine/sql.ts">SqlQueryResponse</a></code>

Methods:

- <code title="post /accounts/{account_id}/analytics_engine/sql">client.analyticsEngine.sql.<a href="./src/resources/analytics-engine/sql.ts">query</a>({ ...params }) -> SqlQueryResponse</code>

# [Argo](src/resources/argo/api.md)

# [CertificateAuthorities](src/resources/certificate-authorities/api.md)

# [ClientCertificates](src/resources/client-certificates/api.md)

# [CustomCertificates](src/resources/custom-certificates/api.md)

# [CustomCsrs](src/resources/custom-csrs/api.md)

# [CustomHostnames](src/resources/custom-hostnames/api.md)

# [CustomNameservers](src/resources/custom-nameservers/api.md)

# [TenantCustomNameservers](src/resources/tenant-custom-nameservers/api.md)

# [DNSFirewall](src/resources/dns-firewall/api.md)

# [DNS](src/resources/dns/api.md)

# [EmailSecurity](src/resources/email-security/api.md)

# [EmailAuth](src/resources/email-auth/api.md)

# [EmailRouting](src/resources/email-routing/api.md)

# [EmailSending](src/resources/email-sending/api.md)

# [Filters](src/resources/filters/api.md)

# [Firewall](src/resources/firewall/api.md)

# [Healthchecks](src/resources/healthchecks/api.md)

# [KeylessCertificates](src/resources/keyless-certificates/api.md)

# [Logpush](src/resources/logpush/api.md)

# [Logs](src/resources/logs/api.md)

# [OriginTLSClientAuth](src/resources/origin-tls-client-auth/api.md)

# [PageRules](src/resources/page-rules/api.md)

# [RateLimits](src/resources/rate-limits/api.md)

# [WaitingRooms](src/resources/waiting-rooms/api.md)

# [Web3](src/resources/web3/api.md)

# [Workers](src/resources/workers/api.md)

# [KV](src/resources/kv/api.md)

# [DurableObjects](src/resources/durable-objects/api.md)

# [Containers](src/resources/containers/api.md)

# [Queues](src/resources/queues/api.md)

# [APIGateway](src/resources/api-gateway/api.md)

# [ManagedTransforms](src/resources/managed-transforms/api.md)

# [PageShield](src/resources/page-shield/api.md)

# [Rulesets](src/resources/rulesets/api.md)

# [URLNormalization](src/resources/url-normalization/api.md)

# [Spectrum](src/resources/spectrum/api.md)

# [Addressing](src/resources/addressing/api.md)

# [DLS](src/resources/dls/api.md)

# [AuditLogs](src/resources/audit-logs/api.md)

# [Billing](src/resources/billing/api.md)

# [BrandProtection](src/resources/brand-protection/api.md)

# [Diagnostics](src/resources/diagnostics/api.md)

# [Images](src/resources/images/api.md)

# [Intel](src/resources/intel/api.md)

# [MagicTransit](src/resources/magic-transit/api.md)

# [DDoSProtection](src/resources/ddos-protection/api.md)

# [MagicNetworkMonitoring](src/resources/magic-network-monitoring/api.md)

# [Monetization](src/resources/monetization/api.md)

# [NetworkInterconnects](src/resources/network-interconnects/api.md)

# [MTLSCertificates](src/resources/mtls-certificates/api.md)

# [Pages](src/resources/pages/api.md)

# [Registrar](src/resources/registrar/api.md)

# [RegistrarSandbox](src/resources/registrar-sandbox/api.md)

# [RequestTracers](src/resources/request-tracers/api.md)

# [Rules](src/resources/rules/api.md)

# [Stream](src/resources/stream/api.md)

# [Alerting](src/resources/alerting/api.md)

# [D1](src/resources/d1/api.md)

# [R2](src/resources/r2/api.md)

# [R2DataCatalog](src/resources/r2-data-catalog/api.md)

# [BasinCatalog](src/resources/basin-catalog/api.md)

# [WorkersForPlatforms](src/resources/workers-for-platforms/api.md)

# [ZeroTrust](src/resources/zero-trust/api.md)

# [Turnstile](src/resources/turnstile/api.md)

# [Connectivity](src/resources/connectivity/api.md)

# [Hyperdrive](src/resources/hyperdrive/api.md)

# [RUM](src/resources/rum/api.md)

# [Vectorize](src/resources/vectorize/api.md)

# [URLScanner](src/resources/url-scanner/api.md)

# [VulnerabilityScanner](src/resources/vulnerability-scanner/api.md)

# [Radar](src/resources/radar/api.md)

# [BotManagement](src/resources/bot-management/api.md)

# [Fraud](src/resources/fraud/api.md)

# [Precursor](src/resources/precursor/api.md)

# [OriginPostQuantumEncryption](src/resources/origin-post-quantum-encryption/api.md)

# [OriginTLSComplianceModes](src/resources/origin-tls-compliance-modes/api.md)

# [GoogleTagGateway](src/resources/google-tag-gateway/api.md)

# [Zaraz](src/resources/zaraz/api.md)

# [Speed](src/resources/speed/api.md)

# [DCVDelegation](src/resources/dcv-delegation/api.md)

# [Hostnames](src/resources/hostnames/api.md)

# [Snippets](src/resources/snippets/api.md)

# [RealtimeKit](src/resources/realtime-kit/api.md)

# [Calls](src/resources/calls/api.md)

# [MoQ](src/resources/moq/api.md)

# [ManagedDefense](src/resources/managed-defense/api.md)

# [CloudforceOne](src/resources/cloudforce-one/api.md)

# [AIGateway](src/resources/ai-gateway/api.md)

# [Flagship](src/resources/flagship/api.md)

# [IAM](src/resources/iam/api.md)

# [CloudConnector](src/resources/cloud-connector/api.md)

# [BotnetFeed](src/resources/botnet-feed/api.md)

# [SecurityTXT](src/resources/security-txt/api.md)

# [Workflows](src/resources/workflows/api.md)

# [ResourceSharing](src/resources/resource-sharing/api.md)

# [ResourceTagging](src/resources/resource-tagging/api.md)

# [LeakedCredentialChecks](src/resources/leaked-credential-checks/api.md)

# [ContentScanning](src/resources/content-scanning/api.md)

# [AISecurity](src/resources/ai-security/api.md)

# [CsamScanner](src/resources/csam-scanner/api.md)

# [AbuseReports](src/resources/abuse-reports/api.md)

# [AI](src/resources/ai/api.md)

# [AIAudit](src/resources/ai-audit/api.md)

# [AISearch](src/resources/aisearch/api.md)

# [SecurityCenter](src/resources/security-center/api.md)

# [BrowserRendering](src/resources/browser-rendering/api.md)

# [CustomPages](src/resources/custom-pages/api.md)

# [SecretsStore](src/resources/secrets-store/api.md)

# [Pipelines](src/resources/pipelines/api.md)

# [K2](src/resources/k2/api.md)

# [SchemaValidation](src/resources/schema-validation/api.md)

# [TokenValidation](src/resources/token-validation/api.md)

# [FieldExtractors](src/resources/field-extractors/api.md)
