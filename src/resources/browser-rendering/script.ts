// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class BaseScript extends APIResource {
  static override readonly _key: readonly ['browserRendering', 'script'] = Object.freeze([
    'browserRendering',
    'script',
  ] as const);

  /**
   * Acquires a browser session and runs the provided code in it. The session stays
   * open for reuse; close it with `DELETE /devtools/browser/:sessionId` or
   * `browser.close()`, otherwise it ends at the idle timeout.
   *
   * @example
   * ```ts
   * const script = await client.browserRendering.script.create({
   *   account_id: 'account_id',
   *   code: 'code',
   * });
   * ```
   */
  create(params: ScriptCreateParams, options?: RequestOptions): APIPromise<ScriptCreateResponse> {
    const { account_id, browser, keep_alive, lab, recording, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/browser-rendering/script`, {
        query: { browser, keep_alive, lab, recording },
        body,
        ...options,
      }) as APIPromise<{ result: ScriptCreateResponse }>
    )._thenUnwrap((obj) => obj.result);
  }

  /**
   * Runs the provided code in an existing browser session. The session stays open;
   * close it with `DELETE /devtools/browser/:sessionId` or `browser.close()`,
   * otherwise it ends at the idle timeout.
   *
   * @example
   * ```ts
   * const response =
   *   await client.browserRendering.script.execute(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     { account_id: 'account_id', code: 'code' },
   *   );
   * ```
   */
  execute(
    sessionID: string,
    params: ScriptExecuteParams,
    options?: RequestOptions,
  ): APIPromise<ScriptExecuteResponse> {
    const { account_id, ...body } = params;
    return (
      this._client.post(path`/accounts/${account_id}/browser-rendering/script/${sessionID}`, {
        body,
        ...options,
      }) as APIPromise<{ result: ScriptExecuteResponse }>
    )._thenUnwrap((obj) => obj.result);
  }
}
export class Script extends BaseScript {}

/**
 * The script's return value, or null when it returned nothing. Arrays nested
 * inside arrays are also returned, but this schema does not describe them.
 */
export type ScriptCreateResponse =
  | string
  | null
  | number
  | null
  | boolean
  | null
  | { [key: string]: unknown }
  | null
  | Array<string | null | number | null | boolean | null | { [key: string]: unknown } | null>
  | null;

/**
 * The script's return value, or null when it returned nothing. Arrays nested
 * inside arrays are also returned, but this schema does not describe them.
 */
export type ScriptExecuteResponse =
  | string
  | null
  | number
  | null
  | boolean
  | null
  | { [key: string]: unknown }
  | null
  | Array<string | null | number | null | boolean | null | { [key: string]: unknown } | null>
  | null;

export interface ScriptCreateParams {
  /**
   * Path param: Account ID.
   */
  account_id: string;

  /**
   * Body param: Function body executed against the selected library's runner.
   */
  code: string;

  /**
   * Query param: Rendering backend for this script. Set to `kitesurf` to run it on
   * Kitesurf (beta), which supports CDP only and rejects `keep_alive`, `lab` and
   * `recording`.
   */
  browser?: 'kitesurf';

  /**
   * Query param: Keep-alive time in milliseconds
   */
  keep_alive?: number;

  /**
   * Query param: Use experimental browser.
   */
  lab?: boolean;

  /**
   * Query param: Record the browser session. Retrieve it with
   * `GET /recording/:session_id`.
   */
  recording?: boolean;

  /**
   * Body param: Library the script runs with. Defaults to raw CDP when omitted.
   */
  library?: 'playwright' | 'puppeteer';

  /**
   * Body param: Maximum script run time in milliseconds.
   */
  timeout?: number;
}

export interface ScriptExecuteParams {
  /**
   * Path param: Account ID.
   */
  account_id: string;

  /**
   * Body param: Function body executed against the selected library's runner.
   */
  code: string;

  /**
   * Body param: Library the script runs with. Defaults to raw CDP when omitted.
   */
  library?: 'playwright' | 'puppeteer';

  /**
   * Body param: Page target the script attaches to. Defaults to the session's first
   * page.
   */
  targetId?: string;

  /**
   * Body param: Maximum script run time in milliseconds.
   */
  timeout?: number;
}

export declare namespace Script {
  export {
    type ScriptCreateResponse as ScriptCreateResponse,
    type ScriptExecuteResponse as ScriptExecuteResponse,
    type ScriptCreateParams as ScriptCreateParams,
    type ScriptExecuteParams as ScriptExecuteParams,
  };
}
