import { CursorPagination } from 'cloudflare/core/pagination';

describe('CursorPagination', () => {
  test('follows APIs that return next_cursor', () => {
    const page = new CursorPagination(
      undefined as any,
      new Response(),
      { result: [{ id: 'first' }], result_info: { next_cursor: 'second' } },
      { query: { per_page: 1 } } as any,
    );

    expect(page.getPaginatedItems()).toEqual([{ id: 'first' }]);
    expect(page.nextPageRequestOptions()?.query).toEqual({ per_page: 1, cursor: 'second' });
  });
});
