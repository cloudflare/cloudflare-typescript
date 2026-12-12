// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseSnapshot extends APIResource {
  static override readonly _key: readonly ['browserRendering', 'snapshot'] = Object.freeze([
    'browserRendering',
    'snapshot',
  ] as const);

  /**
   * Capture at least two formats from one prepared page: HTML, screenshot, Markdown,
   * accessibility tree, PDF, links, scrape, or JSON. Defaults to HTML and
   * screenshot. Format-specific options use the same fields as standalone actions.
   * Scrape requires elements. An origin 304 returns HTTP 200 with an empty result
   * and meta.status 304, without captures or AI work, and is not cached. JSON
   * snapshots share one actionTimeout budget across navigation, captures, retries,
   * and AI (default 60 seconds, maximum 120 seconds). Other snapshots retain
   * existing timeout behavior. Formats use a fixed capture order, not array order; a
   * live page may change between captures. Any format failure fails the request.
   *
   * @example
   * ```ts
   * const snapshot =
   *   await client.browserRendering.snapshot.create({
   *     account_id: 'account_id',
   *     url: 'https://www.example.com/',
   *     formats: ['content', 'screenshot'],
   *   });
   * ```
   */
  create(params: SnapshotCreateParams, options?: RequestOptions): APIPromise<SnapshotCreateResponse> {
    const { account_id, browser, cacheTTL, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/browser-rendering/snapshot`, {
        query: { browser, cacheTTL },
        body,
        ...options,
      }) as APIPromise<{ result: SnapshotCreateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Snapshot extends BaseSnapshot {}

export interface SnapshotCreateResponse {
  /**
   * Accessibility tree node
   */
  accessibilityTree?: SnapshotCreateResponse.AccessibilityTree;

  /**
   * HTML content.
   */
  content?: string;

  /**
   * Data extracted from the page HTML by the requested prompt.
   */
  json?: { [key: string]: unknown } | null | Array<unknown> | null;

  /**
   * Links found on the page.
   */
  links?: Array<string>;

  /**
   * Markdown content. Prefixed with YAML frontmatter (e.g. `title`) when the page
   * provides that metadata.
   */
  markdown?: string;

  /**
   * Base64 encoded PDF.
   */
  pdf?: string;

  /**
   * Elements matched by the requested selectors.
   */
  scrape?: Array<SnapshotCreateResponse.Scrape>;

  /**
   * Base64 encoded image.
   */
  screenshot?: string;
}

export namespace SnapshotCreateResponse {
  /**
   * Accessibility tree node
   */
  export interface AccessibilityTree {
    role: string;

    autocomplete?: string;

    checked?: boolean | 'mixed';

    children?: Array<unknown>;

    description?: string;

    disabled?: boolean;

    expanded?: boolean;

    focused?: boolean;

    haspopup?: string;

    invalid?: string;

    keyshortcuts?: string;

    level?: number;

    modal?: boolean;

    multiline?: boolean;

    multiselectable?: boolean;

    name?: string;

    orientation?: string;

    pressed?: boolean | 'mixed';

    readonly?: boolean;

    required?: boolean;

    roledescription?: string;

    selected?: boolean;

    value?: string | number;

    valuemax?: number;

    valuemin?: number;

    valuetext?: string;
  }

  export interface Scrape {
    results: Array<Scrape.Result>;

    selector: string;
  }

  export namespace Scrape {
    export interface Result {
      attributes: Array<Result.Attribute>;

      html: string;

      left: number;

      top: number;

      height?: number;

      text?: string;

      width?: number;
    }

    export namespace Result {
      export interface Attribute {
        name: string;

        value: string;
      }
    }
  }
}

export type SnapshotCreateParams = SnapshotCreateParams.Variant0 | SnapshotCreateParams.Variant1;

export declare namespace SnapshotCreateParams {
  export interface Variant0 {
    /**
     * Path param: Account ID.
     */
    account_id: string;

    /**
     * Body param
     */
    url: string;

    /**
     * Query param: Rendering backend. Set to `kitesurf` to use Kitesurf (beta).
     */
    browser?: 'kitesurf';

    /**
     * Query param: Cache TTL default is 5s. Set to 0 to disable.
     */
    cacheTTL?: number;

    /**
     * Body param: The maximum duration allowed for the browser action to complete
     * after the page has loaded (such as taking screenshots, extracting content, or
     * generating PDFs). If this time limit is exceeded, the action stops and returns a
     * timeout error.
     */
    actionTimeout?: number;

    /**
     * Body param: Adds a script element into the page with the desired URL or content.
     */
    addScriptTag?: Array<Variant0.AddScriptTag>;

    /**
     * Body param: Adds a `<link rel="stylesheet">` tag into the page with the desired
     * URL or a `<style type="text/css">` tag with the content.
     */
    addStyleTag?: Array<Variant0.AddStyleTag>;

    /**
     * Body param: Only allow requests that match the provided regex patterns, eg.
     * '/^.\*\.(css)'. Reject rules are applied first.
     */
    allowRequestPattern?: Array<string>;

    /**
     * Body param: Only allow requests that match the provided resource types, eg.
     * 'image' or 'script'. Reject rules are applied first.
     */
    allowResourceTypes?: Array<
      | 'document'
      | 'stylesheet'
      | 'image'
      | 'media'
      | 'font'
      | 'script'
      | 'texttrack'
      | 'xhr'
      | 'fetch'
      | 'prefetch'
      | 'eventsource'
      | 'websocket'
      | 'manifest'
      | 'signedexchange'
      | 'ping'
      | 'cspviolationreport'
      | 'preflight'
      | 'other'
    >;

    /**
     * Body param: Provide credentials for HTTP authentication.
     */
    authenticate?: Variant0.Authenticate;

    /**
     * Body param: Attempt to proceed when 'awaited' events fail or timeout.
     */
    bestAttempt?: boolean;

    /**
     * Body param: Check [options](https://pptr.dev/api/puppeteer.page.setcookie).
     */
    cookies?: Array<Variant0.Cookie>;

    /**
     * Body param: Optional list of custom AI models to use for the request. The models
     * will be tried in the order provided, and in case a model returns an error, the
     * next one will be used as fallback.
     */
    custom_ai?: Array<Variant0.CustomAI>;

    /**
     * Body param
     */
    elements?: Array<Variant0.Element>;

    /**
     * Body param
     */
    emulateMediaType?: string;

    /**
     * Body param
     */
    excludeExternalLinks?: boolean;

    /**
     * Body param
     */
    formats?: Array<
      'content' | 'screenshot' | 'markdown' | 'accessibilityTree' | 'pdf' | 'links' | 'scrape' | 'json'
    >;

    /**
     * Body param: Check [options](https://pptr.dev/api/puppeteer.gotooptions).
     */
    gotoOptions?: Variant0.GotoOptions;

    /**
     * Body param
     */
    html?: string;

    /**
     * Body param
     */
    interestingOnly?: boolean;

    /**
     * Body param: Check [options](https://pptr.dev/api/puppeteer.pdfoptions).
     */
    pdfOptions?: Variant0.PDFOptions;

    /**
     * Body param
     */
    prompt?: string;

    /**
     * Body param: Block undesired requests that match the provided regex patterns, eg.
     * '/^.\*\.(css)'.
     */
    rejectRequestPattern?: Array<string>;

    /**
     * Body param: Block undesired requests that match the provided resource types, eg.
     * 'image' or 'script'.
     */
    rejectResourceTypes?: Array<
      | 'document'
      | 'stylesheet'
      | 'image'
      | 'media'
      | 'font'
      | 'script'
      | 'texttrack'
      | 'xhr'
      | 'fetch'
      | 'prefetch'
      | 'eventsource'
      | 'websocket'
      | 'manifest'
      | 'signedexchange'
      | 'ping'
      | 'cspviolationreport'
      | 'preflight'
      | 'other'
    >;

    /**
     * Body param
     */
    response_format?: Variant0.ResponseFormat;

    /**
     * Body param
     */
    root?: string;

    /**
     * Body param
     */
    screenshotOptions?: Variant0.ScreenshotOptions;

    /**
     * Body param
     */
    scrollPage?: boolean;

    /**
     * Body param
     */
    selector?: string;

    /**
     * Body param
     */
    setExtraHTTPHeaders?: { [key: string]: string };

    /**
     * Body param
     */
    setJavaScriptEnabled?: boolean;

    /**
     * Body param
     */
    userAgent?: string;

    /**
     * Body param: Check [options](https://pptr.dev/api/puppeteer.page.setviewport).
     */
    viewport?: Variant0.Viewport;

    /**
     * Body param
     */
    visibleLinksOnly?: boolean;

    /**
     * Body param: Wait for the selector to appear in page. Check
     * [options](https://pptr.dev/api/puppeteer.page.waitforselector).
     */
    waitForSelector?: Variant0.WaitForSelector;

    /**
     * Body param: Waits for a specified timeout before continuing.
     */
    waitForTimeout?: number;
  }

  export namespace Variant0 {
    export interface AddScriptTag {
      id?: string;

      content?: string;

      type?: string;

      url?: string;
    }

    export interface AddStyleTag {
      content?: string;

      url?: string;
    }

    /**
     * Provide credentials for HTTP authentication.
     */
    export interface Authenticate {
      password: string;

      username: string;
    }

    export interface Cookie {
      /**
       * Cookie name.
       */
      name: string;

      value: string;

      domain?: string;

      expires?: number;

      httpOnly?: boolean;

      partitionKey?: string;

      path?: string;

      priority?: 'Low' | 'Medium' | 'High';

      sameParty?: boolean;

      sameSite?: 'Strict' | 'Lax' | 'None';

      secure?: boolean;

      sourcePort?: number;

      sourceScheme?: 'Unset' | 'NonSecure' | 'Secure';

      url?: string;
    }

    export interface CustomAI {
      /**
       * AI model to use for the request. Must be formed as `<provider>/<model_name>`,
       * e.g. `workers-ai/@cf/meta/llama-3.3-70b-instruct-fp8-fast`.
       */
      model: string;

      /**
       * Authorization token for the AI model: `Bearer <token>`. Not needed for
       * workers-ai models.
       */
      authorization?: string;
    }

    export interface Element {
      selector: string;
    }

    /**
     * Check [options](https://pptr.dev/api/puppeteer.gotooptions).
     */
    export interface GotoOptions {
      referer?: string;

      referrerPolicy?: string;

      timeout?: number;

      waitUntil?:
        | 'load'
        | 'domcontentloaded'
        | 'networkidle0'
        | 'networkidle2'
        | Array<'load' | 'domcontentloaded' | 'networkidle0' | 'networkidle2'>;
    }

    /**
     * Check [options](https://pptr.dev/api/puppeteer.pdfoptions).
     */
    export interface PDFOptions {
      /**
       * Whether to show the header and footer.
       */
      displayHeaderFooter?: boolean;

      /**
       * HTML template for the print footer.
       */
      footerTemplate?: string;

      /**
       * Paper format. Takes priority over width and height if set.
       */
      format?: 'letter' | 'legal' | 'tabloid' | 'ledger' | 'a0' | 'a1' | 'a2' | 'a3' | 'a4' | 'a5' | 'a6';

      /**
       * HTML template for the print header.
       */
      headerTemplate?: string;

      /**
       * Sets the height of paper. Can be a number or string with unit.
       */
      height?: string | number;

      /**
       * Whether to print in landscape orientation.
       */
      landscape?: boolean;

      /**
       * Set the PDF margins. Useful when setting header and footer.
       */
      margin?: PDFOptions.Margin;

      /**
       * Hides default white background and allows generating pdfs with transparency.
       */
      omitBackground?: boolean;

      /**
       * Generate document outline.
       */
      outline?: boolean;

      /**
       * Paper ranges to print, e.g. '1-5, 8, 11-13'.
       */
      pageRanges?: string;

      /**
       * Give CSS @page size priority over other size declarations.
       */
      preferCSSPageSize?: boolean;

      /**
       * Set to true to print background graphics.
       */
      printBackground?: boolean;

      /**
       * Scales the rendering of the web page. Amount must be between 0.1 and 2.
       */
      scale?: number;

      /**
       * Generate tagged (accessible) PDF.
       */
      tagged?: boolean;

      /**
       * Timeout in milliseconds.
       */
      timeout?: number;

      /**
       * Sets the width of paper. Can be a number or string with unit.
       */
      width?: string | number;
    }

    export namespace PDFOptions {
      /**
       * Set the PDF margins. Useful when setting header and footer.
       */
      export interface Margin {
        bottom?: string | number;

        left?: string | number;

        right?: string | number;

        top?: string | number;
      }
    }

    export interface ResponseFormat {
      type: string;

      /**
       * Schema for the response format. More information here:
       * https://developers.cloudflare.com/workers-ai/json-mode/
       */
      json_schema?: { [key: string]: unknown } | null;
    }

    export interface ScreenshotOptions {
      captureBeyondViewport?: boolean;

      clip?: ScreenshotOptions.Clip;

      fromSurface?: boolean;

      fullPage?: boolean;

      omitBackground?: boolean;

      optimizeForSpeed?: boolean;

      quality?: number;

      type?: 'png' | 'jpeg' | 'webp';
    }

    export namespace ScreenshotOptions {
      export interface Clip {
        height: number;

        width: number;

        x: number;

        y: number;

        scale?: number;
      }
    }

    /**
     * Check [options](https://pptr.dev/api/puppeteer.page.setviewport).
     */
    export interface Viewport {
      height: number;

      width: number;

      deviceScaleFactor?: number;

      hasTouch?: boolean;

      isLandscape?: boolean;

      isMobile?: boolean;
    }

    /**
     * Wait for the selector to appear in page. Check
     * [options](https://pptr.dev/api/puppeteer.page.waitforselector).
     */
    export interface WaitForSelector {
      selector: string;

      hidden?: true;

      timeout?: number;

      visible?: true;
    }
  }

  export interface Variant1 {
    /**
     * Path param: Account ID.
     */
    account_id: string;

    /**
     * Body param
     */
    html: string;

    /**
     * Query param: Rendering backend. Set to `kitesurf` to use Kitesurf (beta).
     */
    browser?: 'kitesurf';

    /**
     * Query param: Cache TTL default is 5s. Set to 0 to disable.
     */
    cacheTTL?: number;

    /**
     * Body param: The maximum duration allowed for the browser action to complete
     * after the page has loaded (such as taking screenshots, extracting content, or
     * generating PDFs). If this time limit is exceeded, the action stops and returns a
     * timeout error.
     */
    actionTimeout?: number;

    /**
     * Body param: Adds a script element into the page with the desired URL or content.
     */
    addScriptTag?: Array<Variant1.AddScriptTag>;

    /**
     * Body param: Adds a `<link rel="stylesheet">` tag into the page with the desired
     * URL or a `<style type="text/css">` tag with the content.
     */
    addStyleTag?: Array<Variant1.AddStyleTag>;

    /**
     * Body param: Only allow requests that match the provided regex patterns, eg.
     * '/^.\*\.(css)'. Reject rules are applied first.
     */
    allowRequestPattern?: Array<string>;

    /**
     * Body param: Only allow requests that match the provided resource types, eg.
     * 'image' or 'script'. Reject rules are applied first.
     */
    allowResourceTypes?: Array<
      | 'document'
      | 'stylesheet'
      | 'image'
      | 'media'
      | 'font'
      | 'script'
      | 'texttrack'
      | 'xhr'
      | 'fetch'
      | 'prefetch'
      | 'eventsource'
      | 'websocket'
      | 'manifest'
      | 'signedexchange'
      | 'ping'
      | 'cspviolationreport'
      | 'preflight'
      | 'other'
    >;

    /**
     * Body param: Provide credentials for HTTP authentication.
     */
    authenticate?: Variant1.Authenticate;

    /**
     * Body param: Attempt to proceed when 'awaited' events fail or timeout.
     */
    bestAttempt?: boolean;

    /**
     * Body param: Check [options](https://pptr.dev/api/puppeteer.page.setcookie).
     */
    cookies?: Array<Variant1.Cookie>;

    /**
     * Body param: Optional list of custom AI models to use for the request. The models
     * will be tried in the order provided, and in case a model returns an error, the
     * next one will be used as fallback.
     */
    custom_ai?: Array<Variant1.CustomAI>;

    /**
     * Body param
     */
    elements?: Array<Variant1.Element>;

    /**
     * Body param
     */
    emulateMediaType?: string;

    /**
     * Body param
     */
    excludeExternalLinks?: boolean;

    /**
     * Body param
     */
    formats?: Array<
      'content' | 'screenshot' | 'markdown' | 'accessibilityTree' | 'pdf' | 'links' | 'scrape' | 'json'
    >;

    /**
     * Body param: Check [options](https://pptr.dev/api/puppeteer.gotooptions).
     */
    gotoOptions?: Variant1.GotoOptions;

    /**
     * Body param
     */
    interestingOnly?: boolean;

    /**
     * Body param: Check [options](https://pptr.dev/api/puppeteer.pdfoptions).
     */
    pdfOptions?: Variant1.PDFOptions;

    /**
     * Body param
     */
    prompt?: string;

    /**
     * Body param: Block undesired requests that match the provided regex patterns, eg.
     * '/^.\*\.(css)'.
     */
    rejectRequestPattern?: Array<string>;

    /**
     * Body param: Block undesired requests that match the provided resource types, eg.
     * 'image' or 'script'.
     */
    rejectResourceTypes?: Array<
      | 'document'
      | 'stylesheet'
      | 'image'
      | 'media'
      | 'font'
      | 'script'
      | 'texttrack'
      | 'xhr'
      | 'fetch'
      | 'prefetch'
      | 'eventsource'
      | 'websocket'
      | 'manifest'
      | 'signedexchange'
      | 'ping'
      | 'cspviolationreport'
      | 'preflight'
      | 'other'
    >;

    /**
     * Body param
     */
    response_format?: Variant1.ResponseFormat;

    /**
     * Body param
     */
    root?: string;

    /**
     * Body param
     */
    screenshotOptions?: Variant1.ScreenshotOptions;

    /**
     * Body param
     */
    scrollPage?: boolean;

    /**
     * Body param
     */
    selector?: string;

    /**
     * Body param
     */
    setExtraHTTPHeaders?: { [key: string]: string };

    /**
     * Body param
     */
    setJavaScriptEnabled?: boolean;

    /**
     * Body param
     */
    url?: string;

    /**
     * Body param
     */
    userAgent?: string;

    /**
     * Body param: Check [options](https://pptr.dev/api/puppeteer.page.setviewport).
     */
    viewport?: Variant1.Viewport;

    /**
     * Body param
     */
    visibleLinksOnly?: boolean;

    /**
     * Body param: Wait for the selector to appear in page. Check
     * [options](https://pptr.dev/api/puppeteer.page.waitforselector).
     */
    waitForSelector?: Variant1.WaitForSelector;

    /**
     * Body param: Waits for a specified timeout before continuing.
     */
    waitForTimeout?: number;
  }

  export namespace Variant1 {
    export interface AddScriptTag {
      id?: string;

      content?: string;

      type?: string;

      url?: string;
    }

    export interface AddStyleTag {
      content?: string;

      url?: string;
    }

    /**
     * Provide credentials for HTTP authentication.
     */
    export interface Authenticate {
      password: string;

      username: string;
    }

    export interface Cookie {
      /**
       * Cookie name.
       */
      name: string;

      value: string;

      domain?: string;

      expires?: number;

      httpOnly?: boolean;

      partitionKey?: string;

      path?: string;

      priority?: 'Low' | 'Medium' | 'High';

      sameParty?: boolean;

      sameSite?: 'Strict' | 'Lax' | 'None';

      secure?: boolean;

      sourcePort?: number;

      sourceScheme?: 'Unset' | 'NonSecure' | 'Secure';

      url?: string;
    }

    export interface CustomAI {
      /**
       * AI model to use for the request. Must be formed as `<provider>/<model_name>`,
       * e.g. `workers-ai/@cf/meta/llama-3.3-70b-instruct-fp8-fast`.
       */
      model: string;

      /**
       * Authorization token for the AI model: `Bearer <token>`. Not needed for
       * workers-ai models.
       */
      authorization?: string;
    }

    export interface Element {
      selector: string;
    }

    /**
     * Check [options](https://pptr.dev/api/puppeteer.gotooptions).
     */
    export interface GotoOptions {
      referer?: string;

      referrerPolicy?: string;

      timeout?: number;

      waitUntil?:
        | 'load'
        | 'domcontentloaded'
        | 'networkidle0'
        | 'networkidle2'
        | Array<'load' | 'domcontentloaded' | 'networkidle0' | 'networkidle2'>;
    }

    /**
     * Check [options](https://pptr.dev/api/puppeteer.pdfoptions).
     */
    export interface PDFOptions {
      /**
       * Whether to show the header and footer.
       */
      displayHeaderFooter?: boolean;

      /**
       * HTML template for the print footer.
       */
      footerTemplate?: string;

      /**
       * Paper format. Takes priority over width and height if set.
       */
      format?: 'letter' | 'legal' | 'tabloid' | 'ledger' | 'a0' | 'a1' | 'a2' | 'a3' | 'a4' | 'a5' | 'a6';

      /**
       * HTML template for the print header.
       */
      headerTemplate?: string;

      /**
       * Sets the height of paper. Can be a number or string with unit.
       */
      height?: string | number;

      /**
       * Whether to print in landscape orientation.
       */
      landscape?: boolean;

      /**
       * Set the PDF margins. Useful when setting header and footer.
       */
      margin?: PDFOptions.Margin;

      /**
       * Hides default white background and allows generating pdfs with transparency.
       */
      omitBackground?: boolean;

      /**
       * Generate document outline.
       */
      outline?: boolean;

      /**
       * Paper ranges to print, e.g. '1-5, 8, 11-13'.
       */
      pageRanges?: string;

      /**
       * Give CSS @page size priority over other size declarations.
       */
      preferCSSPageSize?: boolean;

      /**
       * Set to true to print background graphics.
       */
      printBackground?: boolean;

      /**
       * Scales the rendering of the web page. Amount must be between 0.1 and 2.
       */
      scale?: number;

      /**
       * Generate tagged (accessible) PDF.
       */
      tagged?: boolean;

      /**
       * Timeout in milliseconds.
       */
      timeout?: number;

      /**
       * Sets the width of paper. Can be a number or string with unit.
       */
      width?: string | number;
    }

    export namespace PDFOptions {
      /**
       * Set the PDF margins. Useful when setting header and footer.
       */
      export interface Margin {
        bottom?: string | number;

        left?: string | number;

        right?: string | number;

        top?: string | number;
      }
    }

    export interface ResponseFormat {
      type: string;

      /**
       * Schema for the response format. More information here:
       * https://developers.cloudflare.com/workers-ai/json-mode/
       */
      json_schema?: { [key: string]: unknown } | null;
    }

    export interface ScreenshotOptions {
      captureBeyondViewport?: boolean;

      clip?: ScreenshotOptions.Clip;

      fromSurface?: boolean;

      fullPage?: boolean;

      omitBackground?: boolean;

      optimizeForSpeed?: boolean;

      quality?: number;

      type?: 'png' | 'jpeg' | 'webp';
    }

    export namespace ScreenshotOptions {
      export interface Clip {
        height: number;

        width: number;

        x: number;

        y: number;

        scale?: number;
      }
    }

    /**
     * Check [options](https://pptr.dev/api/puppeteer.page.setviewport).
     */
    export interface Viewport {
      height: number;

      width: number;

      deviceScaleFactor?: number;

      hasTouch?: boolean;

      isLandscape?: boolean;

      isMobile?: boolean;
    }

    /**
     * Wait for the selector to appear in page. Check
     * [options](https://pptr.dev/api/puppeteer.page.waitforselector).
     */
    export interface WaitForSelector {
      selector: string;

      hidden?: true;

      timeout?: number;

      visible?: true;
    }
  }
}

export declare namespace Snapshot {
  export {
    type SnapshotCreateResponse as SnapshotCreateResponse,
    type SnapshotCreateParams as SnapshotCreateParams,
  };
}
