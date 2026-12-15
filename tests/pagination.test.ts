import Cloudflare from 'cloudflare';

describe('cursor pagination', () => {
  test.each(['next_cursor', 'cursor'])('follows result_info.%s as the request cursor', async (field) => {
    const requests: URLSearchParams[] = [];
    const client = new Cloudflare({
      apiToken: 'test',
      maxRetries: 0,
      fetch: async (input) => {
        const url = new URL(input instanceof Request ? input.url : input);
        requests.push(url.searchParams);
        if (requests.length > 2) throw new Error('Unexpected page request');
        const first = requests.length === 1;
        return Response.json({
          result: [{ id: first ? 'a' : 'b' }],
          result_info: { cursor: url.searchParams.get('cursor'), [field]: first ? 'page2' : null },
        });
      },
    });

    const ids = [];
    for await (const item of client.emailSending.suppressions.list({ account_id: 'abc', per_page: 10 })) {
      ids.push(item.id);
    }

    expect(ids).toEqual(['a', 'b']);
    expect(requests.map((query) => query.get('cursor'))).toEqual([null, 'page2']);
    expect(requests[1]?.get('per_page')).toBe('10');
  });
});
