// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseBotManagement extends APIResource {
  static override readonly _key: readonly ['botManagement'] = Object.freeze(['botManagement'] as const);

  /**
   * Updates the Bot Management configuration for a zone.
   *
   * This API is used to update:
   *
   * - **Bot Fight Mode**
   * - **Super Bot Fight Mode**
   * - **Bot Management for Enterprise**
   *
   * See [Bot Plans](https://developers.cloudflare.com/bots/plans/) for more
   * information on the different plans \
   * If you recently upgraded or downgraded your plan, refer to the following examples
   * to clean up old configurations. Copy and paste the example body to remove old zone
   * configurations based on your current plan.
   *
   * #### Clean up configuration for Bot Fight Mode plan
   *
   * ```json
   * {
   *   "sbfm_likely_automated": "allow",
   *   "sbfm_definitely_automated": "allow",
   *   "sbfm_verified_bots": "allow",
   *   "sbfm_static_resource_protection": false,
   *   "optimize_wordpress": false,
   *   "suppress_session_score": false
   * }
   * ```
   *
   * #### Clean up configuration for SBFM Pro plan
   *
   * ```json
   * {
   *   "sbfm_likely_automated": "allow",
   *   "fight_mode": false
   * }
   * ```
   *
   * #### Clean up configuration for SBFM Biz plan
   *
   * ```json
   * {
   *   "fight_mode": false
   * }
   * ```
   *
   * #### Clean up configuration for BM Enterprise Subscription plan
   *
   * It is strongly recommended that you ensure you have
   * [custom rules](https://developers.cloudflare.com/waf/custom-rules/) in place to
   * protect your zone before disabling the SBFM rules. Without these protections,
   * your zone is vulnerable to attacks.
   *
   * ```json
   * {
   *   "sbfm_likely_automated": "allow",
   *   "sbfm_definitely_automated": "allow",
   *   "sbfm_verified_bots": "allow",
   *   "sbfm_static_resource_protection": false,
   *   "optimize_wordpress": false,
   *   "fight_mode": false
   * }
   * ```
   *
   * @example
   * ```ts
   * const botManagement = await client.botManagement.update({
   *   zone_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  update(
    params: BotManagementUpdateParams,
    options?: RequestOptions,
  ): APIPromise<BotManagementUpdateResponse> {
    const { zone_id, ...body } = params;
    return (
      this._client.put(path`/zones/${zone_id}/bot_management`, { body, ...options }) as APIPromise<{
        result: BotManagementUpdateResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Retrieve a zone's Bot Management Config
   *
   * @example
   * ```ts
   * const botManagement = await client.botManagement.get({
   *   zone_id: '023e105f4ecef8ad9ca31a8372d0c353',
   * });
   * ```
   */
  get(params: BotManagementGetParams, options?: RequestOptions): APIPromise<BotManagementGetResponse> {
    const { zone_id } = params;
    return (
      this._client.get(path`/zones/${zone_id}/bot_management`, options) as APIPromise<{
        result: BotManagementGetResponse;
      }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class BotManagement extends BaseBotManagement {}

export interface BotFightModeConfiguration {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  ai_agents?: BotFightModeConfiguration.AIAgents;

  /**
   * Temporary migration flag tracking zones opted out of AI bots managed-rule
   * updates.
   */
  ai_bots_migration_opt_out?: boolean;

  /**
   * Enable rule to block AI Scrapers and Crawlers.
   */
  ai_bots_protection?: 'block' | 'disabled' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI search bots.
   */
  ai_search?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI model training bots.
   */
  ai_training?: 'disabled' | 'disallow' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI assistant and agent bots.
   */
  ai_user?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Enable Bot Preference Sync for this zone. When enabled, Cloudflare can serve
   * robots.txt content derived from the zone's AI Search, AI User, and AI Training
   * preferences.
   */
  bot_preference_sync_enabled?: boolean;

  /**
   * Specifies the Robots Access Control License variant to use.
   */
  cf_robots_variant?: 'off' | 'policy_only';

  /**
   * Enable rule to block content bots. When enabled, blocks automated traffic with
   * low bot scores, excluding safe verified bot categories. Exceptions should be
   * managed via skip rules.
   */
  content_bots_protection?: 'block' | 'disabled';

  /**
   * Enable rule to punish AI Scrapers and Crawlers via a link maze.
   */
  crawler_protection?: 'enabled' | 'disabled';

  /**
   * Use lightweight, invisible JavaScript detections to improve Bot Management.
   * [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).
   */
  enable_js?: boolean;

  /**
   * Whether to enable Bot Fight Mode.
   */
  fight_mode?: boolean;

  /**
   * Enable cloudflare managed robots.txt. If an existing robots.txt is detected,
   * then managed robots.txt will be prepended to the existing robots.txt.
   */
  is_robots_txt_managed?: boolean;

  /**
   * Whether to use JavaScript Detection results submitted through the API for this
   * zone.
   */
  jsd_api_results_enabled?: boolean;

  /**
   * Whether Cloudflare can collect and share site and page insights for this zone to
   * help search and AI services discover your pages and keep up as they change.
   * Omitted when no explicit choice is stored.
   */
  site_insights_sharing_enabled?: boolean;

  /**
   * A read-only field that shows which unauthorized settings are currently active on
   * the zone. These settings typically result from upgrades or downgrades.
   */
  stale_zone_configuration?: BotFightModeConfiguration.StaleZoneConfiguration;

  /**
   * A read-only field that indicates whether the zone currently is running the
   * latest ML model.
   */
  using_latest_model?: boolean;
}

export namespace BotFightModeConfiguration {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  export interface AIAgents {
    /**
     * Action to apply to one supported personal AI agent.
     */
    anthropic_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    google_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    instinct?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    muse?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    openai_agent?: 'disabled' | 'block' | 'only_on_ad_pages';
  }

  /**
   * A read-only field that shows which unauthorized settings are currently active on
   * the zone. These settings typically result from upgrades or downgrades.
   */
  export interface StaleZoneConfiguration {
    /**
     * Indicates that the zone's wordpress optimization for SBFM is turned on.
     */
    optimize_wordpress?: boolean;

    /**
     * Indicates that the zone's definitely automated requests are being blocked or
     * challenged.
     */
    sbfm_definitely_automated?: string;

    /**
     * Indicates that the zone's likely automated requests are being blocked or
     * challenged.
     */
    sbfm_likely_automated?: string;

    /**
     * Indicates that the zone's static resource protection is turned on.
     */
    sbfm_static_resource_protection?: string;

    /**
     * Indicates that the zone's verified bot requests are being blocked.
     */
    sbfm_verified_bots?: string;

    /**
     * Indicates that the zone's session score tracking is disabled.
     */
    suppress_session_score?: boolean;
  }
}

export interface BotFightModeConfigurationParam {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  ai_agents?: BotFightModeConfigurationParam.AIAgents;

  /**
   * Temporary migration flag tracking zones opted out of AI bots managed-rule
   * updates.
   */
  ai_bots_migration_opt_out?: boolean;

  /**
   * Enable rule to block AI Scrapers and Crawlers.
   */
  ai_bots_protection?: 'block' | 'disabled' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI search bots.
   */
  ai_search?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI model training bots.
   */
  ai_training?: 'disabled' | 'disallow' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI assistant and agent bots.
   */
  ai_user?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Enable Bot Preference Sync for this zone. When enabled, Cloudflare can serve
   * robots.txt content derived from the zone's AI Search, AI User, and AI Training
   * preferences.
   */
  bot_preference_sync_enabled?: boolean;

  /**
   * Specifies the Robots Access Control License variant to use.
   */
  cf_robots_variant?: 'off' | 'policy_only';

  /**
   * Enable rule to block content bots. When enabled, blocks automated traffic with
   * low bot scores, excluding safe verified bot categories. Exceptions should be
   * managed via skip rules.
   */
  content_bots_protection?: 'block' | 'disabled';

  /**
   * Enable rule to punish AI Scrapers and Crawlers via a link maze.
   */
  crawler_protection?: 'enabled' | 'disabled';

  /**
   * Use lightweight, invisible JavaScript detections to improve Bot Management.
   * [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).
   */
  enable_js?: boolean;

  /**
   * Whether to enable Bot Fight Mode.
   */
  fight_mode?: boolean;

  /**
   * Enable cloudflare managed robots.txt. If an existing robots.txt is detected,
   * then managed robots.txt will be prepended to the existing robots.txt.
   */
  is_robots_txt_managed?: boolean;

  /**
   * Whether to use JavaScript Detection results submitted through the API for this
   * zone.
   */
  jsd_api_results_enabled?: boolean;

  /**
   * Whether Cloudflare can collect and share site and page insights for this zone to
   * help search and AI services discover your pages and keep up as they change.
   * Omitted when no explicit choice is stored.
   */
  site_insights_sharing_enabled?: boolean;
}

export namespace BotFightModeConfigurationParam {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  export interface AIAgents {
    /**
     * Action to apply to one supported personal AI agent.
     */
    anthropic_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    google_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    instinct?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    muse?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    openai_agent?: 'disabled' | 'block' | 'only_on_ad_pages';
  }
}

export interface SubscriptionConfiguration {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  ai_agents?: SubscriptionConfiguration.AIAgents;

  /**
   * Temporary migration flag tracking zones opted out of AI bots managed-rule
   * updates.
   */
  ai_bots_migration_opt_out?: boolean;

  /**
   * Enable rule to block AI Scrapers and Crawlers.
   */
  ai_bots_protection?: 'block' | 'disabled' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI search bots.
   */
  ai_search?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI model training bots.
   */
  ai_training?: 'disabled' | 'disallow' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI assistant and agent bots.
   */
  ai_user?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Automatically update to the newest bot detection models created by Cloudflare as
   * they are released.
   * [Learn more.](https://developers.cloudflare.com/bots/reference/machine-learning-models#model-versions-and-release-notes)
   */
  auto_update_model?: boolean;

  /**
   * Indicates that the bot management cookie can be placed on end user devices
   * accessing the site. Defaults to true
   */
  bm_cookie_enabled?: boolean;

  /**
   * Enable Bot Preference Sync for this zone. When enabled, Cloudflare can serve
   * robots.txt content derived from the zone's AI Search, AI User, and AI Training
   * preferences.
   */
  bot_preference_sync_enabled?: boolean;

  /**
   * Specifies the Robots Access Control License variant to use.
   */
  cf_robots_variant?: 'off' | 'policy_only';

  /**
   * Enable rule to block content bots. When enabled, blocks automated traffic with
   * low bot scores, excluding safe verified bot categories. Exceptions should be
   * managed via skip rules.
   */
  content_bots_protection?: 'block' | 'disabled';

  /**
   * Enable rule to punish AI Scrapers and Crawlers via a link maze.
   */
  crawler_protection?: 'enabled' | 'disabled';

  /**
   * Use lightweight, invisible JavaScript detections to improve Bot Management.
   * [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).
   */
  enable_js?: boolean;

  /**
   * Enable cloudflare managed robots.txt. If an existing robots.txt is detected,
   * then managed robots.txt will be prepended to the existing robots.txt.
   */
  is_robots_txt_managed?: boolean;

  /**
   * Whether to use JavaScript Detection results submitted through the API for this
   * zone.
   */
  jsd_api_results_enabled?: boolean;

  /**
   * Whether Cloudflare can collect and share site and page insights for this zone to
   * help search and AI services discover your pages and keep up as they change.
   * Omitted when no explicit choice is stored.
   */
  site_insights_sharing_enabled?: boolean;

  /**
   * A read-only field that shows which unauthorized settings are currently active on
   * the zone. These settings typically result from upgrades or downgrades.
   */
  stale_zone_configuration?: SubscriptionConfiguration.StaleZoneConfiguration;

  /**
   * Whether to disable tracking the highest bot score for a session in the Bot
   * Management cookie.
   */
  suppress_session_score?: boolean;

  /**
   * A read-only field that indicates whether the zone currently is running the
   * latest ML model.
   */
  using_latest_model?: boolean;
}

export namespace SubscriptionConfiguration {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  export interface AIAgents {
    /**
     * Action to apply to one supported personal AI agent.
     */
    anthropic_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    google_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    instinct?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    muse?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    openai_agent?: 'disabled' | 'block' | 'only_on_ad_pages';
  }

  /**
   * A read-only field that shows which unauthorized settings are currently active on
   * the zone. These settings typically result from upgrades or downgrades.
   */
  export interface StaleZoneConfiguration {
    /**
     * Indicates that the zone's Bot Fight Mode is turned on.
     */
    fight_mode?: boolean;

    /**
     * Indicates that the zone's wordpress optimization for SBFM is turned on.
     */
    optimize_wordpress?: boolean;

    /**
     * Indicates that the zone's definitely automated requests are being blocked or
     * challenged.
     */
    sbfm_definitely_automated?: string;

    /**
     * Indicates that the zone's likely automated requests are being blocked or
     * challenged.
     */
    sbfm_likely_automated?: string;

    /**
     * Indicates that the zone's static resource protection is turned on.
     */
    sbfm_static_resource_protection?: string;

    /**
     * Indicates that the zone's verified bot requests are being blocked.
     */
    sbfm_verified_bots?: string;
  }
}

export interface SubscriptionConfigurationParam {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  ai_agents?: SubscriptionConfigurationParam.AIAgents;

  /**
   * Temporary migration flag tracking zones opted out of AI bots managed-rule
   * updates.
   */
  ai_bots_migration_opt_out?: boolean;

  /**
   * Enable rule to block AI Scrapers and Crawlers.
   */
  ai_bots_protection?: 'block' | 'disabled' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI search bots.
   */
  ai_search?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI model training bots.
   */
  ai_training?: 'disabled' | 'disallow' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI assistant and agent bots.
   */
  ai_user?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Automatically update to the newest bot detection models created by Cloudflare as
   * they are released.
   * [Learn more.](https://developers.cloudflare.com/bots/reference/machine-learning-models#model-versions-and-release-notes)
   */
  auto_update_model?: boolean;

  /**
   * Indicates that the bot management cookie can be placed on end user devices
   * accessing the site. Defaults to true
   */
  bm_cookie_enabled?: boolean;

  /**
   * Enable Bot Preference Sync for this zone. When enabled, Cloudflare can serve
   * robots.txt content derived from the zone's AI Search, AI User, and AI Training
   * preferences.
   */
  bot_preference_sync_enabled?: boolean;

  /**
   * Specifies the Robots Access Control License variant to use.
   */
  cf_robots_variant?: 'off' | 'policy_only';

  /**
   * Enable rule to block content bots. When enabled, blocks automated traffic with
   * low bot scores, excluding safe verified bot categories. Exceptions should be
   * managed via skip rules.
   */
  content_bots_protection?: 'block' | 'disabled';

  /**
   * Enable rule to punish AI Scrapers and Crawlers via a link maze.
   */
  crawler_protection?: 'enabled' | 'disabled';

  /**
   * Use lightweight, invisible JavaScript detections to improve Bot Management.
   * [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).
   */
  enable_js?: boolean;

  /**
   * Enable cloudflare managed robots.txt. If an existing robots.txt is detected,
   * then managed robots.txt will be prepended to the existing robots.txt.
   */
  is_robots_txt_managed?: boolean;

  /**
   * Whether to use JavaScript Detection results submitted through the API for this
   * zone.
   */
  jsd_api_results_enabled?: boolean;

  /**
   * Whether Cloudflare can collect and share site and page insights for this zone to
   * help search and AI services discover your pages and keep up as they change.
   * Omitted when no explicit choice is stored.
   */
  site_insights_sharing_enabled?: boolean;

  /**
   * Whether to disable tracking the highest bot score for a session in the Bot
   * Management cookie.
   */
  suppress_session_score?: boolean;
}

export namespace SubscriptionConfigurationParam {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  export interface AIAgents {
    /**
     * Action to apply to one supported personal AI agent.
     */
    anthropic_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    google_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    instinct?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    muse?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    openai_agent?: 'disabled' | 'block' | 'only_on_ad_pages';
  }
}

export interface SuperBotFightModeDefinitelyConfiguration {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  ai_agents?: SuperBotFightModeDefinitelyConfiguration.AIAgents;

  /**
   * Temporary migration flag tracking zones opted out of AI bots managed-rule
   * updates.
   */
  ai_bots_migration_opt_out?: boolean;

  /**
   * Enable rule to block AI Scrapers and Crawlers.
   */
  ai_bots_protection?: 'block' | 'disabled' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI search bots.
   */
  ai_search?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI model training bots.
   */
  ai_training?: 'disabled' | 'disallow' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI assistant and agent bots.
   */
  ai_user?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Enable Bot Preference Sync for this zone. When enabled, Cloudflare can serve
   * robots.txt content derived from the zone's AI Search, AI User, and AI Training
   * preferences.
   */
  bot_preference_sync_enabled?: boolean;

  /**
   * Specifies the Robots Access Control License variant to use.
   */
  cf_robots_variant?: 'off' | 'policy_only';

  /**
   * Enable rule to block content bots. When enabled, blocks automated traffic with
   * low bot scores, excluding safe verified bot categories. Exceptions should be
   * managed via skip rules.
   */
  content_bots_protection?: 'block' | 'disabled';

  /**
   * Enable rule to punish AI Scrapers and Crawlers via a link maze.
   */
  crawler_protection?: 'enabled' | 'disabled';

  /**
   * Use lightweight, invisible JavaScript detections to improve Bot Management.
   * [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).
   */
  enable_js?: boolean;

  /**
   * Enable cloudflare managed robots.txt. If an existing robots.txt is detected,
   * then managed robots.txt will be prepended to the existing robots.txt.
   */
  is_robots_txt_managed?: boolean;

  /**
   * Whether to use JavaScript Detection results submitted through the API for this
   * zone.
   */
  jsd_api_results_enabled?: boolean;

  /**
   * Whether to optimize Super Bot Fight Mode protections for Wordpress.
   */
  optimize_wordpress?: boolean;

  /**
   * Super Bot Fight Mode (SBFM) action to take on definitely automated requests.
   */
  sbfm_definitely_automated?: 'allow' | 'block' | 'managed_challenge';

  /**
   * Super Bot Fight Mode (SBFM) to enable static resource protection. Enable if
   * static resources on your application need bot protection. Note: Static resource
   * protection can also result in legitimate traffic being blocked.
   */
  sbfm_static_resource_protection?: boolean;

  /**
   * Super Bot Fight Mode (SBFM) action to take on verified bots requests.
   */
  sbfm_verified_bots?: 'allow' | 'block';

  /**
   * Whether Cloudflare can collect and share site and page insights for this zone to
   * help search and AI services discover your pages and keep up as they change.
   * Omitted when no explicit choice is stored.
   */
  site_insights_sharing_enabled?: boolean;

  /**
   * A read-only field that shows which unauthorized settings are currently active on
   * the zone. These settings typically result from upgrades or downgrades.
   */
  stale_zone_configuration?: SuperBotFightModeDefinitelyConfiguration.StaleZoneConfiguration;

  /**
   * A read-only field that indicates whether the zone currently is running the
   * latest ML model.
   */
  using_latest_model?: boolean;
}

export namespace SuperBotFightModeDefinitelyConfiguration {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  export interface AIAgents {
    /**
     * Action to apply to one supported personal AI agent.
     */
    anthropic_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    google_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    instinct?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    muse?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    openai_agent?: 'disabled' | 'block' | 'only_on_ad_pages';
  }

  /**
   * A read-only field that shows which unauthorized settings are currently active on
   * the zone. These settings typically result from upgrades or downgrades.
   */
  export interface StaleZoneConfiguration {
    /**
     * Indicates that the zone's Bot Fight Mode is turned on.
     */
    fight_mode?: boolean;

    /**
     * Indicates that the zone's likely automated requests are being blocked or
     * challenged.
     */
    sbfm_likely_automated?: string;
  }
}

export interface SuperBotFightModeDefinitelyConfigurationParam {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  ai_agents?: SuperBotFightModeDefinitelyConfigurationParam.AIAgents;

  /**
   * Temporary migration flag tracking zones opted out of AI bots managed-rule
   * updates.
   */
  ai_bots_migration_opt_out?: boolean;

  /**
   * Enable rule to block AI Scrapers and Crawlers.
   */
  ai_bots_protection?: 'block' | 'disabled' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI search bots.
   */
  ai_search?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI model training bots.
   */
  ai_training?: 'disabled' | 'disallow' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI assistant and agent bots.
   */
  ai_user?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Enable Bot Preference Sync for this zone. When enabled, Cloudflare can serve
   * robots.txt content derived from the zone's AI Search, AI User, and AI Training
   * preferences.
   */
  bot_preference_sync_enabled?: boolean;

  /**
   * Specifies the Robots Access Control License variant to use.
   */
  cf_robots_variant?: 'off' | 'policy_only';

  /**
   * Enable rule to block content bots. When enabled, blocks automated traffic with
   * low bot scores, excluding safe verified bot categories. Exceptions should be
   * managed via skip rules.
   */
  content_bots_protection?: 'block' | 'disabled';

  /**
   * Enable rule to punish AI Scrapers and Crawlers via a link maze.
   */
  crawler_protection?: 'enabled' | 'disabled';

  /**
   * Use lightweight, invisible JavaScript detections to improve Bot Management.
   * [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).
   */
  enable_js?: boolean;

  /**
   * Enable cloudflare managed robots.txt. If an existing robots.txt is detected,
   * then managed robots.txt will be prepended to the existing robots.txt.
   */
  is_robots_txt_managed?: boolean;

  /**
   * Whether to use JavaScript Detection results submitted through the API for this
   * zone.
   */
  jsd_api_results_enabled?: boolean;

  /**
   * Whether to optimize Super Bot Fight Mode protections for Wordpress.
   */
  optimize_wordpress?: boolean;

  /**
   * Super Bot Fight Mode (SBFM) action to take on definitely automated requests.
   */
  sbfm_definitely_automated?: 'allow' | 'block' | 'managed_challenge';

  /**
   * Super Bot Fight Mode (SBFM) to enable static resource protection. Enable if
   * static resources on your application need bot protection. Note: Static resource
   * protection can also result in legitimate traffic being blocked.
   */
  sbfm_static_resource_protection?: boolean;

  /**
   * Super Bot Fight Mode (SBFM) action to take on verified bots requests.
   */
  sbfm_verified_bots?: 'allow' | 'block';

  /**
   * Whether Cloudflare can collect and share site and page insights for this zone to
   * help search and AI services discover your pages and keep up as they change.
   * Omitted when no explicit choice is stored.
   */
  site_insights_sharing_enabled?: boolean;
}

export namespace SuperBotFightModeDefinitelyConfigurationParam {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  export interface AIAgents {
    /**
     * Action to apply to one supported personal AI agent.
     */
    anthropic_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    google_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    instinct?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    muse?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    openai_agent?: 'disabled' | 'block' | 'only_on_ad_pages';
  }
}

export interface SuperBotFightModeLikelyConfiguration {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  ai_agents?: SuperBotFightModeLikelyConfiguration.AIAgents;

  /**
   * Temporary migration flag tracking zones opted out of AI bots managed-rule
   * updates.
   */
  ai_bots_migration_opt_out?: boolean;

  /**
   * Enable rule to block AI Scrapers and Crawlers.
   */
  ai_bots_protection?: 'block' | 'disabled' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI search bots.
   */
  ai_search?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI model training bots.
   */
  ai_training?: 'disabled' | 'disallow' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI assistant and agent bots.
   */
  ai_user?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Enable Bot Preference Sync for this zone. When enabled, Cloudflare can serve
   * robots.txt content derived from the zone's AI Search, AI User, and AI Training
   * preferences.
   */
  bot_preference_sync_enabled?: boolean;

  /**
   * Specifies the Robots Access Control License variant to use.
   */
  cf_robots_variant?: 'off' | 'policy_only';

  /**
   * Enable rule to block content bots. When enabled, blocks automated traffic with
   * low bot scores, excluding safe verified bot categories. Exceptions should be
   * managed via skip rules.
   */
  content_bots_protection?: 'block' | 'disabled';

  /**
   * Enable rule to punish AI Scrapers and Crawlers via a link maze.
   */
  crawler_protection?: 'enabled' | 'disabled';

  /**
   * Use lightweight, invisible JavaScript detections to improve Bot Management.
   * [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).
   */
  enable_js?: boolean;

  /**
   * Enable cloudflare managed robots.txt. If an existing robots.txt is detected,
   * then managed robots.txt will be prepended to the existing robots.txt.
   */
  is_robots_txt_managed?: boolean;

  /**
   * Whether to use JavaScript Detection results submitted through the API for this
   * zone.
   */
  jsd_api_results_enabled?: boolean;

  /**
   * Whether to optimize Super Bot Fight Mode protections for Wordpress.
   */
  optimize_wordpress?: boolean;

  /**
   * Super Bot Fight Mode (SBFM) action to take on definitely automated requests.
   */
  sbfm_definitely_automated?: 'allow' | 'block' | 'managed_challenge';

  /**
   * Super Bot Fight Mode (SBFM) action to take on likely automated requests.
   */
  sbfm_likely_automated?: 'allow' | 'block' | 'managed_challenge';

  /**
   * Super Bot Fight Mode (SBFM) to enable static resource protection. Enable if
   * static resources on your application need bot protection. Note: Static resource
   * protection can also result in legitimate traffic being blocked.
   */
  sbfm_static_resource_protection?: boolean;

  /**
   * Super Bot Fight Mode (SBFM) action to take on verified bots requests.
   */
  sbfm_verified_bots?: 'allow' | 'block';

  /**
   * Whether Cloudflare can collect and share site and page insights for this zone to
   * help search and AI services discover your pages and keep up as they change.
   * Omitted when no explicit choice is stored.
   */
  site_insights_sharing_enabled?: boolean;

  /**
   * A read-only field that shows which unauthorized settings are currently active on
   * the zone. These settings typically result from upgrades or downgrades.
   */
  stale_zone_configuration?: SuperBotFightModeLikelyConfiguration.StaleZoneConfiguration;

  /**
   * A read-only field that indicates whether the zone currently is running the
   * latest ML model.
   */
  using_latest_model?: boolean;
}

export namespace SuperBotFightModeLikelyConfiguration {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  export interface AIAgents {
    /**
     * Action to apply to one supported personal AI agent.
     */
    anthropic_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    google_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    instinct?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    muse?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    openai_agent?: 'disabled' | 'block' | 'only_on_ad_pages';
  }

  /**
   * A read-only field that shows which unauthorized settings are currently active on
   * the zone. These settings typically result from upgrades or downgrades.
   */
  export interface StaleZoneConfiguration {
    /**
     * Indicates that the zone's Bot Fight Mode is turned on.
     */
    fight_mode?: boolean;
  }
}

export interface SuperBotFightModeLikelyConfigurationParam {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  ai_agents?: SuperBotFightModeLikelyConfigurationParam.AIAgents;

  /**
   * Temporary migration flag tracking zones opted out of AI bots managed-rule
   * updates.
   */
  ai_bots_migration_opt_out?: boolean;

  /**
   * Enable rule to block AI Scrapers and Crawlers.
   */
  ai_bots_protection?: 'block' | 'disabled' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI search bots.
   */
  ai_search?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI model training bots.
   */
  ai_training?: 'disabled' | 'disallow' | 'block' | 'only_on_ad_pages';

  /**
   * Configure robots.txt policy for AI assistant and agent bots.
   */
  ai_user?: 'disabled' | 'block' | 'only_on_ad_pages';

  /**
   * Enable Bot Preference Sync for this zone. When enabled, Cloudflare can serve
   * robots.txt content derived from the zone's AI Search, AI User, and AI Training
   * preferences.
   */
  bot_preference_sync_enabled?: boolean;

  /**
   * Specifies the Robots Access Control License variant to use.
   */
  cf_robots_variant?: 'off' | 'policy_only';

  /**
   * Enable rule to block content bots. When enabled, blocks automated traffic with
   * low bot scores, excluding safe verified bot categories. Exceptions should be
   * managed via skip rules.
   */
  content_bots_protection?: 'block' | 'disabled';

  /**
   * Enable rule to punish AI Scrapers and Crawlers via a link maze.
   */
  crawler_protection?: 'enabled' | 'disabled';

  /**
   * Use lightweight, invisible JavaScript detections to improve Bot Management.
   * [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).
   */
  enable_js?: boolean;

  /**
   * Enable cloudflare managed robots.txt. If an existing robots.txt is detected,
   * then managed robots.txt will be prepended to the existing robots.txt.
   */
  is_robots_txt_managed?: boolean;

  /**
   * Whether to use JavaScript Detection results submitted through the API for this
   * zone.
   */
  jsd_api_results_enabled?: boolean;

  /**
   * Whether to optimize Super Bot Fight Mode protections for Wordpress.
   */
  optimize_wordpress?: boolean;

  /**
   * Super Bot Fight Mode (SBFM) action to take on definitely automated requests.
   */
  sbfm_definitely_automated?: 'allow' | 'block' | 'managed_challenge';

  /**
   * Super Bot Fight Mode (SBFM) action to take on likely automated requests.
   */
  sbfm_likely_automated?: 'allow' | 'block' | 'managed_challenge';

  /**
   * Super Bot Fight Mode (SBFM) to enable static resource protection. Enable if
   * static resources on your application need bot protection. Note: Static resource
   * protection can also result in legitimate traffic being blocked.
   */
  sbfm_static_resource_protection?: boolean;

  /**
   * Super Bot Fight Mode (SBFM) action to take on verified bots requests.
   */
  sbfm_verified_bots?: 'allow' | 'block';

  /**
   * Whether Cloudflare can collect and share site and page insights for this zone to
   * help search and AI services discover your pages and keep up as they change.
   * Omitted when no explicit choice is stored.
   */
  site_insights_sharing_enabled?: boolean;
}

export namespace SuperBotFightModeLikelyConfigurationParam {
  /**
   * Configure blocking behavior for supported personal AI agents.
   */
  export interface AIAgents {
    /**
     * Action to apply to one supported personal AI agent.
     */
    anthropic_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    google_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    instinct?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    muse?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Action to apply to one supported personal AI agent.
     */
    openai_agent?: 'disabled' | 'block' | 'only_on_ad_pages';
  }
}

export type BotManagementUpdateResponse =
  | BotFightModeConfiguration
  | SuperBotFightModeDefinitelyConfiguration
  | SuperBotFightModeLikelyConfiguration
  | SubscriptionConfiguration;

export type BotManagementGetResponse =
  | BotFightModeConfiguration
  | SuperBotFightModeDefinitelyConfiguration
  | SuperBotFightModeLikelyConfiguration
  | SubscriptionConfiguration;

export type BotManagementUpdateParams =
  | BotManagementUpdateParams.BotFightModeConfiguration
  | BotManagementUpdateParams.SuperBotFightModeDefinitelyConfiguration
  | BotManagementUpdateParams.SuperBotFightModeLikelyConfiguration
  | BotManagementUpdateParams.SubscriptionConfiguration;

export declare namespace BotManagementUpdateParams {
  export interface BotFightModeConfiguration {
    /**
     * Path param: Identifier.
     */
    zone_id: string;

    /**
     * Body param: Configure blocking behavior for supported personal AI agents.
     */
    ai_agents?: BotFightModeConfiguration.AIAgents;

    /**
     * Body param: Temporary migration flag tracking zones opted out of AI bots
     * managed-rule updates.
     */
    ai_bots_migration_opt_out?: boolean;

    /**
     * Body param: Enable rule to block AI Scrapers and Crawlers.
     */
    ai_bots_protection?: 'block' | 'disabled' | 'only_on_ad_pages';

    /**
     * Body param: Configure robots.txt policy for AI search bots.
     */
    ai_search?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Body param: Configure robots.txt policy for AI model training bots.
     */
    ai_training?: 'disabled' | 'disallow' | 'block' | 'only_on_ad_pages';

    /**
     * Body param: Configure robots.txt policy for AI assistant and agent bots.
     */
    ai_user?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Body param: Enable Bot Preference Sync for this zone. When enabled, Cloudflare
     * can serve robots.txt content derived from the zone's AI Search, AI User, and AI
     * Training preferences.
     */
    bot_preference_sync_enabled?: boolean;

    /**
     * Body param: Specifies the Robots Access Control License variant to use.
     */
    cf_robots_variant?: 'off' | 'policy_only';

    /**
     * Body param: Enable rule to block content bots. When enabled, blocks automated
     * traffic with low bot scores, excluding safe verified bot categories. Exceptions
     * should be managed via skip rules.
     */
    content_bots_protection?: 'block' | 'disabled';

    /**
     * Body param: Enable rule to punish AI Scrapers and Crawlers via a link maze.
     */
    crawler_protection?: 'enabled' | 'disabled';

    /**
     * Body param: Use lightweight, invisible JavaScript detections to improve Bot
     * Management.
     * [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).
     */
    enable_js?: boolean;

    /**
     * Body param: Whether to enable Bot Fight Mode.
     */
    fight_mode?: boolean;

    /**
     * Body param: Enable cloudflare managed robots.txt. If an existing robots.txt is
     * detected, then managed robots.txt will be prepended to the existing robots.txt.
     */
    is_robots_txt_managed?: boolean;

    /**
     * Body param: Whether to use JavaScript Detection results submitted through the
     * API for this zone.
     */
    jsd_api_results_enabled?: boolean;

    /**
     * Body param: Whether Cloudflare can collect and share site and page insights for
     * this zone to help search and AI services discover your pages and keep up as they
     * change. Omitted when no explicit choice is stored.
     */
    site_insights_sharing_enabled?: boolean;
  }

  export namespace BotFightModeConfiguration {
    /**
     * Configure blocking behavior for supported personal AI agents.
     */
    export interface AIAgents {
      /**
       * Action to apply to one supported personal AI agent.
       */
      anthropic_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      google_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      instinct?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      muse?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      openai_agent?: 'disabled' | 'block' | 'only_on_ad_pages';
    }
  }

  export interface SuperBotFightModeDefinitelyConfiguration {
    /**
     * Path param: Identifier.
     */
    zone_id: string;

    /**
     * Body param: Configure blocking behavior for supported personal AI agents.
     */
    ai_agents?: SuperBotFightModeDefinitelyConfiguration.AIAgents;

    /**
     * Body param: Temporary migration flag tracking zones opted out of AI bots
     * managed-rule updates.
     */
    ai_bots_migration_opt_out?: boolean;

    /**
     * Body param: Enable rule to block AI Scrapers and Crawlers.
     */
    ai_bots_protection?: 'block' | 'disabled' | 'only_on_ad_pages';

    /**
     * Body param: Configure robots.txt policy for AI search bots.
     */
    ai_search?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Body param: Configure robots.txt policy for AI model training bots.
     */
    ai_training?: 'disabled' | 'disallow' | 'block' | 'only_on_ad_pages';

    /**
     * Body param: Configure robots.txt policy for AI assistant and agent bots.
     */
    ai_user?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Body param: Enable Bot Preference Sync for this zone. When enabled, Cloudflare
     * can serve robots.txt content derived from the zone's AI Search, AI User, and AI
     * Training preferences.
     */
    bot_preference_sync_enabled?: boolean;

    /**
     * Body param: Specifies the Robots Access Control License variant to use.
     */
    cf_robots_variant?: 'off' | 'policy_only';

    /**
     * Body param: Enable rule to block content bots. When enabled, blocks automated
     * traffic with low bot scores, excluding safe verified bot categories. Exceptions
     * should be managed via skip rules.
     */
    content_bots_protection?: 'block' | 'disabled';

    /**
     * Body param: Enable rule to punish AI Scrapers and Crawlers via a link maze.
     */
    crawler_protection?: 'enabled' | 'disabled';

    /**
     * Body param: Use lightweight, invisible JavaScript detections to improve Bot
     * Management.
     * [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).
     */
    enable_js?: boolean;

    /**
     * Body param: Enable cloudflare managed robots.txt. If an existing robots.txt is
     * detected, then managed robots.txt will be prepended to the existing robots.txt.
     */
    is_robots_txt_managed?: boolean;

    /**
     * Body param: Whether to use JavaScript Detection results submitted through the
     * API for this zone.
     */
    jsd_api_results_enabled?: boolean;

    /**
     * Body param: Whether to optimize Super Bot Fight Mode protections for Wordpress.
     */
    optimize_wordpress?: boolean;

    /**
     * Body param: Super Bot Fight Mode (SBFM) action to take on definitely automated
     * requests.
     */
    sbfm_definitely_automated?: 'allow' | 'block' | 'managed_challenge';

    /**
     * Body param: Super Bot Fight Mode (SBFM) to enable static resource protection.
     * Enable if static resources on your application need bot protection. Note: Static
     * resource protection can also result in legitimate traffic being blocked.
     */
    sbfm_static_resource_protection?: boolean;

    /**
     * Body param: Super Bot Fight Mode (SBFM) action to take on verified bots
     * requests.
     */
    sbfm_verified_bots?: 'allow' | 'block';

    /**
     * Body param: Whether Cloudflare can collect and share site and page insights for
     * this zone to help search and AI services discover your pages and keep up as they
     * change. Omitted when no explicit choice is stored.
     */
    site_insights_sharing_enabled?: boolean;
  }

  export namespace SuperBotFightModeDefinitelyConfiguration {
    /**
     * Configure blocking behavior for supported personal AI agents.
     */
    export interface AIAgents {
      /**
       * Action to apply to one supported personal AI agent.
       */
      anthropic_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      google_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      instinct?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      muse?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      openai_agent?: 'disabled' | 'block' | 'only_on_ad_pages';
    }
  }

  export interface SuperBotFightModeLikelyConfiguration {
    /**
     * Path param: Identifier.
     */
    zone_id: string;

    /**
     * Body param: Configure blocking behavior for supported personal AI agents.
     */
    ai_agents?: SuperBotFightModeLikelyConfiguration.AIAgents;

    /**
     * Body param: Temporary migration flag tracking zones opted out of AI bots
     * managed-rule updates.
     */
    ai_bots_migration_opt_out?: boolean;

    /**
     * Body param: Enable rule to block AI Scrapers and Crawlers.
     */
    ai_bots_protection?: 'block' | 'disabled' | 'only_on_ad_pages';

    /**
     * Body param: Configure robots.txt policy for AI search bots.
     */
    ai_search?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Body param: Configure robots.txt policy for AI model training bots.
     */
    ai_training?: 'disabled' | 'disallow' | 'block' | 'only_on_ad_pages';

    /**
     * Body param: Configure robots.txt policy for AI assistant and agent bots.
     */
    ai_user?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Body param: Enable Bot Preference Sync for this zone. When enabled, Cloudflare
     * can serve robots.txt content derived from the zone's AI Search, AI User, and AI
     * Training preferences.
     */
    bot_preference_sync_enabled?: boolean;

    /**
     * Body param: Specifies the Robots Access Control License variant to use.
     */
    cf_robots_variant?: 'off' | 'policy_only';

    /**
     * Body param: Enable rule to block content bots. When enabled, blocks automated
     * traffic with low bot scores, excluding safe verified bot categories. Exceptions
     * should be managed via skip rules.
     */
    content_bots_protection?: 'block' | 'disabled';

    /**
     * Body param: Enable rule to punish AI Scrapers and Crawlers via a link maze.
     */
    crawler_protection?: 'enabled' | 'disabled';

    /**
     * Body param: Use lightweight, invisible JavaScript detections to improve Bot
     * Management.
     * [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).
     */
    enable_js?: boolean;

    /**
     * Body param: Enable cloudflare managed robots.txt. If an existing robots.txt is
     * detected, then managed robots.txt will be prepended to the existing robots.txt.
     */
    is_robots_txt_managed?: boolean;

    /**
     * Body param: Whether to use JavaScript Detection results submitted through the
     * API for this zone.
     */
    jsd_api_results_enabled?: boolean;

    /**
     * Body param: Whether to optimize Super Bot Fight Mode protections for Wordpress.
     */
    optimize_wordpress?: boolean;

    /**
     * Body param: Super Bot Fight Mode (SBFM) action to take on definitely automated
     * requests.
     */
    sbfm_definitely_automated?: 'allow' | 'block' | 'managed_challenge';

    /**
     * Body param: Super Bot Fight Mode (SBFM) action to take on likely automated
     * requests.
     */
    sbfm_likely_automated?: 'allow' | 'block' | 'managed_challenge';

    /**
     * Body param: Super Bot Fight Mode (SBFM) to enable static resource protection.
     * Enable if static resources on your application need bot protection. Note: Static
     * resource protection can also result in legitimate traffic being blocked.
     */
    sbfm_static_resource_protection?: boolean;

    /**
     * Body param: Super Bot Fight Mode (SBFM) action to take on verified bots
     * requests.
     */
    sbfm_verified_bots?: 'allow' | 'block';

    /**
     * Body param: Whether Cloudflare can collect and share site and page insights for
     * this zone to help search and AI services discover your pages and keep up as they
     * change. Omitted when no explicit choice is stored.
     */
    site_insights_sharing_enabled?: boolean;
  }

  export namespace SuperBotFightModeLikelyConfiguration {
    /**
     * Configure blocking behavior for supported personal AI agents.
     */
    export interface AIAgents {
      /**
       * Action to apply to one supported personal AI agent.
       */
      anthropic_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      google_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      instinct?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      muse?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      openai_agent?: 'disabled' | 'block' | 'only_on_ad_pages';
    }
  }

  export interface SubscriptionConfiguration {
    /**
     * Path param: Identifier.
     */
    zone_id: string;

    /**
     * Body param: Configure blocking behavior for supported personal AI agents.
     */
    ai_agents?: SubscriptionConfiguration.AIAgents;

    /**
     * Body param: Temporary migration flag tracking zones opted out of AI bots
     * managed-rule updates.
     */
    ai_bots_migration_opt_out?: boolean;

    /**
     * Body param: Enable rule to block AI Scrapers and Crawlers.
     */
    ai_bots_protection?: 'block' | 'disabled' | 'only_on_ad_pages';

    /**
     * Body param: Configure robots.txt policy for AI search bots.
     */
    ai_search?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Body param: Configure robots.txt policy for AI model training bots.
     */
    ai_training?: 'disabled' | 'disallow' | 'block' | 'only_on_ad_pages';

    /**
     * Body param: Configure robots.txt policy for AI assistant and agent bots.
     */
    ai_user?: 'disabled' | 'block' | 'only_on_ad_pages';

    /**
     * Body param: Automatically update to the newest bot detection models created by
     * Cloudflare as they are released.
     * [Learn more.](https://developers.cloudflare.com/bots/reference/machine-learning-models#model-versions-and-release-notes)
     */
    auto_update_model?: boolean;

    /**
     * Body param: Indicates that the bot management cookie can be placed on end user
     * devices accessing the site. Defaults to true
     */
    bm_cookie_enabled?: boolean;

    /**
     * Body param: Enable Bot Preference Sync for this zone. When enabled, Cloudflare
     * can serve robots.txt content derived from the zone's AI Search, AI User, and AI
     * Training preferences.
     */
    bot_preference_sync_enabled?: boolean;

    /**
     * Body param: Specifies the Robots Access Control License variant to use.
     */
    cf_robots_variant?: 'off' | 'policy_only';

    /**
     * Body param: Enable rule to block content bots. When enabled, blocks automated
     * traffic with low bot scores, excluding safe verified bot categories. Exceptions
     * should be managed via skip rules.
     */
    content_bots_protection?: 'block' | 'disabled';

    /**
     * Body param: Enable rule to punish AI Scrapers and Crawlers via a link maze.
     */
    crawler_protection?: 'enabled' | 'disabled';

    /**
     * Body param: Use lightweight, invisible JavaScript detections to improve Bot
     * Management.
     * [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).
     */
    enable_js?: boolean;

    /**
     * Body param: Enable cloudflare managed robots.txt. If an existing robots.txt is
     * detected, then managed robots.txt will be prepended to the existing robots.txt.
     */
    is_robots_txt_managed?: boolean;

    /**
     * Body param: Whether to use JavaScript Detection results submitted through the
     * API for this zone.
     */
    jsd_api_results_enabled?: boolean;

    /**
     * Body param: Whether Cloudflare can collect and share site and page insights for
     * this zone to help search and AI services discover your pages and keep up as they
     * change. Omitted when no explicit choice is stored.
     */
    site_insights_sharing_enabled?: boolean;

    /**
     * Body param: Whether to disable tracking the highest bot score for a session in
     * the Bot Management cookie.
     */
    suppress_session_score?: boolean;
  }

  export namespace SubscriptionConfiguration {
    /**
     * Configure blocking behavior for supported personal AI agents.
     */
    export interface AIAgents {
      /**
       * Action to apply to one supported personal AI agent.
       */
      anthropic_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      google_agent?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      instinct?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      muse?: 'disabled' | 'block' | 'only_on_ad_pages';

      /**
       * Action to apply to one supported personal AI agent.
       */
      openai_agent?: 'disabled' | 'block' | 'only_on_ad_pages';
    }
  }
}

export interface BotManagementGetParams {
  /**
   * Identifier.
   */
  zone_id: string;
}

export declare namespace BotManagement {
  export {
    type BotFightModeConfiguration as BotFightModeConfiguration,
    type SubscriptionConfiguration as SubscriptionConfiguration,
    type SuperBotFightModeDefinitelyConfiguration as SuperBotFightModeDefinitelyConfiguration,
    type SuperBotFightModeLikelyConfiguration as SuperBotFightModeLikelyConfiguration,
    type BotManagementUpdateResponse as BotManagementUpdateResponse,
    type BotManagementGetResponse as BotManagementGetResponse,
    type BotManagementUpdateParams as BotManagementUpdateParams,
    type BotManagementGetParams as BotManagementGetParams,
  };
}
