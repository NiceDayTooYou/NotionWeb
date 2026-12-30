import { NotionAPI } from 'notion-client';
import { Block } from 'notion-types';

const notion = new NotionAPI({
  authToken: process.env.NOTION_AUTH_TOKEN,
  userTimeZone: 'Asia/Shanghai',
  ofetchOptions: {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    },
  },
});

function normalizeRecordMap(recordMap: any) {
  for (const section of ['block', 'collection', 'collection_view', 'notion_user']) {
    const entries = recordMap[section];
    if (!entries) continue;
    for (const key of Object.keys(entries)) {
      const entry = entries[key];
      while (entry?.value && typeof entry.value === 'object' && 'value' in entry.value && entry.value.value && typeof entry.value.value === 'object') {
        entry.value = entry.value.value;
      }
    }
  }
  return recordMap;
}

async function getPageWithRetry(id: string) {
  let lastError: any;
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      const recordMap: any = await notion.getPage(id, { fetchMissingBlocks: true, fetchCollections: true, signFileUrls: false });
      if (!recordMap?.block || !Object.keys(recordMap.block).length) throw new Error('empty recordMap from Notion');
      return normalizeRecordMap(recordMap);
    } catch (e) {
      lastError = e;
      console.warn(`[notion] getPage ${id} attempt ${attempt + 1} failed`, e);
      await new Promise((r) => setTimeout(r, 5000 * (attempt + 1)));
    }
  }
  throw lastError;
}

const cache = new Map<string, Promise<any>>();
export function getRecordMap(id: string) {
  if (!cache.has(id)) cache.set(id, getPageWithRetry(id));
  return cache.get(id)!;
}

export function mapImageUrl(url: string | undefined, block: Block): string | null {
  if (!url) return null;
  if (url.startsWith('data:')) return url;
  if (url.startsWith('https://images.unsplash.com')) return url;
  try {
    const u = new URL(url);
    if (u.pathname.startsWith('/secure.notion-static.com') && u.hostname.endsWith('.amazonaws.com')) {
      if (u.searchParams.has('X-Amz-Credential') && u.searchParams.has('X-Amz-Signature') && u.searchParams.has('X-Amz-Algorithm')) return url;
    }
  } catch {}
  if (url.startsWith('/images')) url = `https://www.notion.so${url}`;
  url = `https://www.notion.so${url.startsWith('/image') ? url : `/image/${encodeURIComponent(url)}`}`;
  const notionImageUrlV2 = new URL(url);
  let table = !block || block.parent_table === 'space' ? 'block' : block.parent_table;
  if (table === 'collection' || table === 'team') table = 'block';
  notionImageUrlV2.searchParams.set('table', table || 'block');
  if (block?.id) notionImageUrlV2.searchParams.set('id', block.id);
  notionImageUrlV2.searchParams.set('cache', 'v2');
  return notionImageUrlV2.toString();
}
