import { NotionAPI } from 'notion-client';
import { Block } from 'notion-types';

const notion = new NotionAPI({
  authToken: process.env.NOTION_AUTH_TOKEN, userTimeZone: 'Asia/Shanghai', ofetchOptions: { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' } },
});

async function getPageWithRetry(id: string) { let lastError: any; for (let attempt = 0; attempt < 5; attempt++) { try { const recordMap: any = await notion.getPage(id, { fetchMissingBlocks: true, fetchCollections: true, signFileUrls: false }); console.log('recordMap blocks', Object.keys(recordMap.block || {}).length, 'collections', Object.keys(recordMap.collection || {}).length); for (const section of ['block', 'collection', 'collection_view', 'notion_user']) { const entries = recordMap[section]; if (!entries) continue; for (const key of Object.keys(entries)) { const entry = entries[key]; if (entry?.value?.value) entry.value = entry.value.value; } } return recordMap; } catch (e) { lastError = e; await new Promise((r) => setTimeout(r, 3000 * (attempt + 1))); } } throw lastError; } export function getRecordMap(id: string) {
  return getPageWithRetry(id);
}

export function mapImageUrl(url: string, block: Block): string | null {
  if (!url) {
    return null;
  }

  if (url.startsWith('data:')) {
    return url;
  }

  // more recent versions of notion don't proxy unsplash images
  if (url.startsWith('https://images.unsplash.com')) {
    return url;
  }

  try {
    const u = new URL(url);

    if (
      u.pathname.startsWith('/secure.notion-static.com') &&
      u.hostname.endsWith('.amazonaws.com')
    ) {
      if (
        u.searchParams.has('X-Amz-Credential') &&
        u.searchParams.has('X-Amz-Signature') &&
        u.searchParams.has('X-Amz-Algorithm')
      ) {
        // if the URL is already signed, then use it as-is
        return url;
      }
    }
  } catch {
    // ignore invalid urls
  }

  if (url.startsWith('/images')) {
    url = `https://www.notion.so${url}`;
  }

  url = `https://www.notion.so${
    url.startsWith('/image') ? url : `/image/${encodeURIComponent(url)}`
  }`;

  const notionImageUrlV2 = new URL(url);
  let table = block.parent_table === 'space' ? 'block' : block.parent_table;
  if (table === 'collection' || table === 'team') {
    table = 'block';
  }
  notionImageUrlV2.searchParams.set('table', table);
  notionImageUrlV2.searchParams.set('id', block.id);
  notionImageUrlV2.searchParams.set('cache', 'v2');

  url = notionImageUrlV2.toString();

  return url;
}
