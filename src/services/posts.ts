import { getRecordMap, mapImageUrl } from '@/libs/notion';
import { Post } from '@/types/post';
import { getBlurImage } from '@/utils/get-blur-image';

function getValue(entry: any): any {
  let value = entry?.value ?? entry;
  if (value && typeof value === 'object' && 'value' in value && 'role' in value) value = value.value;
  return value;
}
function getText(prop: any): string {
  if (!Array.isArray(prop)) return '';
  return prop.map((p: any) => (Array.isArray(p) ? p[0] : p)).join('');
}
function getFile(prop: any): string {
  try { return prop[0][1][0][1] || ''; } catch { return ''; }
}
function getDate(prop: any): string {
  try { return prop[0][1][0][1]['start_date'] || ''; } catch { return ''; }
}

export async function getAllPostsFromNotion() {
  const allPosts: Post[] = [];
  const recordMap: any = await getRecordMap('d89e0a453b474db2a835e6cc8972fecb').catch(()=>null);
  if (!recordMap) return [];
  const { block, collection } = recordMap;
  const schema = getValue(Object.values(collection)[0]).schema;
  const propertyMap: Record<string, string> = {};
  Object.keys(schema).forEach((key) => { propertyMap[String(schema[key].name).toLowerCase()] = key; });
  const prop = (properties: any, names: string[]) => {
    for (const name of names) { const key = propertyMap[name]; if (key && properties?.[key]) return properties[key]; }
    return undefined;
  };
  Object.keys(block).forEach((pageId) => {
    const pageBlock = getValue(block[pageId]);
    if (pageBlock?.type !== 'page' || !pageBlock.properties) return;
    const properties = pageBlock.properties;
    const slug = getText(prop(properties, ['slug']));
    if (!slug || slug.startsWith('http')) return;
    const type = getText(prop(properties, ['type']));
    if (type && type !== 'Post' && type !== 'Page') return;
    const status = getText(prop(properties, ['status', 'published']));
    const published = !status || status === 'Published' || status === 'Yes';
    const title = getText(prop(properties, ['title', 'page', 'name'])) || slug;
    const categoryText = getText(prop(properties, ['category', 'categories', 'tags']));
    const categories = categoryText ? categoryText.split(',').map((c: string) => c.trim()).filter(Boolean) : ['Blog'];
    const coverRaw = getFile(prop(properties, ['cover'])) || pageBlock.format?.page_cover || '';
    const date = getDate(prop(properties, ['date'])) || new Date(pageBlock.created_time || Date.now()).toISOString().slice(0, 10);
    const contents = pageBlock.content || [];
    const dates = contents.map((content: string) => getValue(block[content])?.last_edited_time).filter(Boolean);
    dates.push(pageBlock.last_edited_time);
    dates.sort((a: number, b: number) => b - a);
    allPosts.push({ id: pageId, title, slug: slug.replace(/^\//, ''), categories, cover: coverRaw ? mapImageUrl(coverRaw, pageBlock) || '' : '', date, published, lastEditedAt: dates[0] });
  });
  const posts = allPosts.filter((p) => p.published);
  posts.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  await Promise.all(posts.map(async (post) => {
    if (!post.cover) { post.blurUrl = ''; return; }
    try { post.blurUrl = (await getBlurImage(post.cover)).base64; } catch { post.blurUrl = ''; }
  }));
  return posts;
}
