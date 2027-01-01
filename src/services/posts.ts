import { getRecordMap, mapImageUrl } from '@/libs/notion';
import { Post } from '@/types/post';
import { getBlurImage } from '@/utils/get-blur-image';

/** Production Notion database for web.199681.xyz. */
export const PRODUCTION_NOTION_DATABASE_ID = '8e201df0a7a442b6ad0b00beb1a9d69f';
/** Stale Cloudflare build env value that points at a different Notion project. */
const LEGACY_WRONG_NOTION_DATABASE_ID = 'd89e0a453b474db2a835e6cc8972fecb';

function notionDatabaseId() {
  const fromEnv = process.env.NOTION_DATABASE_ID?.replace(/-/g, '');
  if (fromEnv && fromEnv !== LEGACY_WRONG_NOTION_DATABASE_ID) {
    return fromEnv;
  }
  return PRODUCTION_NOTION_DATABASE_ID;
}

function getValue(entry: any): any {
  let value = entry?.value ?? entry;
  while (
    value &&
    typeof value === 'object' &&
    'value' in value &&
    value.value &&
    typeof value.value === 'object'
  ) {
    value = value.value;
  }
  return value;
}

function getText(prop: any): string {
  if (!Array.isArray(prop)) return '';
  return prop
    .map((part: any) => (Array.isArray(part) ? part[0] : part))
    .join('')
    .trim();
}

function getFile(prop: any): string {
  if (!Array.isArray(prop)) return '';
  for (const part of prop) {
    const link = part?.[1]?.[0]?.[1];
    if (typeof link === 'string' && link) return link;
    if (typeof part?.[0] === 'string' && /^https?:\/\//.test(part[0])) {
      return part[0];
    }
  }
  return '';
}

function getDate(prop: any): string {
  if (!Array.isArray(prop)) return '';
  for (const part of prop) {
    const meta = part?.[1];
    if (!Array.isArray(meta)) continue;
    for (const item of meta) {
      const start = item?.[1]?.start_date;
      if (start) return start;
    }
  }
  return '';
}

function isPublished(status: string) {
  if (!status) return false;
  const normalized = status.trim().toLowerCase();
  return normalized === 'yes' || normalized === 'published' || normalized === 'true';
}

export async function getAllPostsFromNotion() {
  const allPosts: Post[] = [];
  const recordMap: any = await getRecordMap(notionDatabaseId());
  if (!recordMap?.block || !recordMap?.collection) {
    throw new Error('Notion database returned an empty record map');
  }

  const { block, collection } = recordMap;
  const schema = getValue(Object.values(collection)[0])?.schema;
  if (!schema) {
    throw new Error('Notion database schema is missing');
  }

  const propertyMap: Record<string, string> = {};
  Object.keys(schema).forEach((key) => {
    propertyMap[String(schema[key].name).toLowerCase()] = key;
  });

  const prop = (properties: any, names: string[]) => {
    for (const name of names) {
      const key = propertyMap[name];
      if (key && properties?.[key]) return properties[key];
    }
    return undefined;
  };

  Object.keys(block).forEach((pageId) => {
    const pageBlock = getValue(block[pageId]);
    if (pageBlock?.type !== 'page' || !pageBlock.properties) return;
    if (pageBlock.parent_table && pageBlock.parent_table !== 'collection') return;

    const properties = pageBlock.properties;
    const slug = getText(prop(properties, ['slug'])).replace(/^\//, '');
    if (!slug || slug.startsWith('http')) return;

    const published = isPublished(getText(prop(properties, ['published', 'status'])));
    const title = getText(prop(properties, ['page', 'title', 'name'])) || slug;
    const categoryText = getText(prop(properties, ['category', 'categories', 'tags']));
    const categories = categoryText
      ? categoryText
          .split(/[,，]/)
          .map((category: string) => category.trim())
          .filter(Boolean)
      : ['Blog'];
    const coverRaw =
      getFile(prop(properties, ['cover'])) || pageBlock.format?.page_cover || '';
    const date =
      getDate(prop(properties, ['date'])) ||
      new Date(pageBlock.created_time || Date.now()).toISOString().slice(0, 10);
    const contents = pageBlock.content || [];
    const dates = contents
      .map((content: string) => getValue(block[content])?.last_edited_time)
      .filter(Boolean);
    dates.push(pageBlock.last_edited_time);
    dates.sort((a: number, b: number) => b - a);

    allPosts.push({
      id: pageId,
      title,
      slug,
      categories,
      cover: coverRaw ? mapImageUrl(coverRaw, pageBlock) || '' : '',
      date,
      published,
      lastEditedAt: dates[0],
    });
  });

  const posts = allPosts.filter((post) => post.published);
  posts.sort((a, b) => String(b.date).localeCompare(String(a.date)));

  await Promise.all(
    posts.map(async (post) => {
      if (!post.cover) {
        post.blurUrl = '';
        return;
      }
      try {
        post.blurUrl = (await getBlurImage(post.cover)).base64;
      } catch {
        post.blurUrl = '';
      }
    })
  );

  return posts;
}
