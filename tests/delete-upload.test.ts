import { expect, test } from 'bun:test';
import Reducto from 'reductoai';

test('deleteUpload percent-encodes the reducto:// file id in the path', async () => {
  const urls: string[] = [];
  const client = new Reducto({
    apiKey: 'My API Key',
    baseURL: 'http://localhost:5000/',
    fetch: async (url: any) => {
      urls.push(String(url));
      return new Response(JSON.stringify({ file_id: 'reducto://abc.pdf' }), {
        headers: { 'Content-Type': 'application/json' },
      }) as any;
    },
  });

  await client.deleteUpload('reducto://abc.pdf');
  expect(urls).toEqual(['http://localhost:5000/upload/reducto%3A%2F%2Fabc.pdf']);
});
