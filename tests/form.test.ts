import Cloudflare from 'cloudflare';
import { multipartFormRequestOptions, createForm } from 'cloudflare/internal/uploads';
import { toFile } from 'cloudflare/core/uploads';

describe('form data validation', () => {
  test('valid values do not error', async () => {
    await multipartFormRequestOptions(
      {
        body: {
          foo: 'foo',
          string: 1,
          bool: true,
          file: await toFile(Buffer.from('some-content')),
          blob: new Blob(['Some content'], { type: 'text/plain' }),
        },
      },
      fetch,
    );
  });

  test('null', async () => {
    await expect(() =>
      multipartFormRequestOptions(
        {
          body: {
            null: null,
          },
        },
        fetch,
      ),
    ).rejects.toThrow(TypeError);
  });

  test('undefined is stripped', async () => {
    const form = await createForm(
      {
        foo: undefined,
        bar: 'baz',
      },
      fetch,
    );
    expect(form.has('foo')).toBe(false);
    expect(form.get('bar')).toBe('baz');
  });

  test('nested undefined property is stripped', async () => {
    const form = await createForm(
      {
        bar: {
          baz: undefined,
        },
      },
      fetch,
    );
    expect(Array.from(form.entries())).toEqual([]);

    const form2 = await createForm(
      {
        bar: {
          foo: 'string',
          baz: undefined,
        },
      },
      fetch,
    );
    expect(Array.from(form2.entries())).toEqual([['bar[foo]', 'string']]);
  });

  test('nested undefined array item is stripped', async () => {
    const form = await createForm(
      {
        bar: [undefined, undefined],
      },
      fetch,
    );
    expect(Array.from(form.entries())).toEqual([]);

    const form2 = await createForm(
      {
        bar: [undefined, 'foo'],
      },
      fetch,
    );
    expect(Array.from(form2.entries())).toEqual([['bar[]', 'foo']]);
  });
});

describe('JSON multipart endpoints', () => {
  let sent: Request;
  const client = new Cloudflare({
    apiToken: 'token',
    baseURL: 'http://localhost/',
    fetch: async (url, init) => {
      sent = new Request(url, init);
      return new Response(JSON.stringify({ result: {} }), {
        headers: { 'content-type': 'application/json' },
      });
    },
  });
  const account_id = 'account';
  const metadata = { main_module: 'worker.js', bindings: [] };
  const source = 'export default {}';
  const file = () => toFile(Buffer.from(source), 'worker.js', { type: 'application/javascript+module' });
  const dispatch = client.workersForPlatforms.dispatch.namespaces.scripts;

  async function sentParts() {
    expect(sent.headers.get('content-type')).toMatch(/^multipart\/form-data; boundary=/);
    const parts: [string, string, string][] = [];
    for (const [key, value] of (await sent.formData()).entries()) {
      parts.push(typeof value === 'string' ? [key, '', value] : [key, value.type, await value.text()]);
    }
    return parts.sort(([a], [b]) => a.localeCompare(b));
  }

  const json = (key: string, value: unknown): [string, string, string] => [
    key,
    'application/json',
    JSON.stringify(value),
  ];
  const module_ = (key: string): [string, string, string] => [key, 'application/javascript+module', source];

  test.each<[string, (files: File[]) => PromiseLike<unknown>]>([
    [
      'workers.scripts.update',
      (files) => client.workers.scripts.update('s', { account_id, metadata, files }),
    ],
    [
      'workers.scripts.content.update',
      (files) => client.workers.scripts.content.update('s', { account_id, metadata, files }),
    ],
    [
      'workers.scripts.versions.create',
      (files) => client.workers.scripts.versions.create('s', { account_id, metadata, files }),
    ],
    ['snippets.update', (files) => client.snippets.update('s', { zone_id: 'zone', metadata, files })],
    [
      'dispatch scripts.update',
      (files) => dispatch.update('s', { account_id, dispatch_namespace: 'n', metadata, files }),
    ],
    [
      'dispatch scripts.content.update',
      (files) => dispatch.content.update('s', { account_id, dispatch_namespace: 'n', metadata, files }),
    ],
  ])('%s sends metadata as JSON and files under the bare key', async (_, call) => {
    await call([await file(), await file()]);
    expect(await sentParts()).toEqual([module_('files'), module_('files'), json('metadata', metadata)]);
  });

  test.each<[string, () => PromiseLike<unknown>]>([
    [
      'workers.scripts.scriptAndVersionSettings.edit',
      () =>
        client.workers.scripts.scriptAndVersionSettings.edit('s', {
          account_id,
          settings: { logpush: true },
        }),
    ],
    [
      'dispatch scripts.settings.edit',
      () => dispatch.settings.edit('s', { account_id, dispatch_namespace: 'n', settings: { logpush: true } }),
    ],
  ])('%s sends settings as JSON', async (_, call) => {
    await call();
    expect(await sentParts()).toEqual([json('settings', { logpush: true })]);
  });

  test('module names keep their directories', async () => {
    const files = [await toFile(Buffer.from(source), 'src/worker.js')];
    await client.workers.scripts.update('s', {
      account_id,
      metadata: { main_module: 'src/worker.js' },
      files,
    });
    expect(((await sent.formData()).get('files') as File).name).toBe('src/worker.js');
  });

  test('kv.namespaces.values.update sends metadata as JSON', async () => {
    await client.kv.namespaces.values.update('key', {
      account_id,
      namespace_id: 'namespace',
      value: 'v',
      metadata: { a: 1 },
    });
    expect(await sentParts()).toEqual([json('metadata', { a: 1 }), ['value', '', 'v']]);
  });
});
