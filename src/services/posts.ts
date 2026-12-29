import { getRecordMap, mapImageUrl } from '@/libs/notion';
import { Post } from '@/types/post';
import { getBlurImage } from '@/utils/get-blur-image';

// notion-client 7.x may wrap recordMap entries as { value: { role, value } }
// instead of the older { value } shape. Unwrap both forms.
function getValue(entry: any): any {
  let value = entry?.value ?? entry;
  if (value && typeof value === 'object' && 'value' in value && 'role' in value) {
    value = value.value;
  }
  return value;
}

export async function getAllPostsFromNotion() {
  const allPosts: Post[] = [];
  const recordMap = await getRecordMap(process.env.NOTION_DATABASE_ID!);
  const { block, collection } = recordMap;
  const schema = getValue(Object.values(collection)[0]).schema;
  const propertyMap: Record<string, string> = {};

  Object.keys(schema).forEach((key) => {
    propertyMap[schema[key].name] = key;
  });

  Object.keys(block).forEach((pageId) => {
    const pageBlock = getValue(block[pageId]);
    if (
      pageBlock?.type === 'page' &&
      pageBlock.properties?.[propertyMap['Slug']]
    ) {
      const { properties, last_edited_time } = pageBlock;

      const contents = pageBlock.content || [];
      const dates = contents.map((content: string) => {
        return getValue(block[content])?.last_edited_time;
      });
      dates.push(last_edited_time);
      dates.sort((a: number, b: number) => b - a);
      const lastEditedAt = dates[0];

      const id = pageId;
      const slug = properties[propertyMap['Slug']][0][0];
      const title = properties[propertyMap['Page']][0][0];
      const categories = properties[propertyMap['Category']][0][0].split(',');
      const cover = properties[propertyMap['Cover']][0][1][0][1];
      const date = properties[propertyMap['Date']][0][1][0][1]['start_date'];
      const published = properties[propertyMap['Published']][0][0] === 'Yes';

      allPosts.push({
        id,
        title,
        slug,
        categories,
        // Fix 403 error for images.
        // https://github.com/NotionX/react-notion-x/issues/211
        cover: mapImageUrl(cover, pageBlock) || '',
        date,
        published,
        lastEditedAt,
      });
    }
  });

  const blurImagesPromises = allPosts.map((post) => getBlurImage(post.cover));
  const blurImages = await Promise.all(blurImagesPromises);
  allPosts.forEach((post, i) => (post.blurUrl = blurImages[i].base64));

  return allPosts;
}
