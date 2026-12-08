import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

const toDate = (value) => (value instanceof Date ? value : new Date(value));

export async function GET(context) {
  const posts = (await getCollection('blog', ({ data }) => data.draft !== true && data.date))
    .filter((post) => !isNaN(toDate(post.data.date).getTime()))
    .sort((a, b) => toDate(b.data.date).valueOf() - toDate(a.data.date).valueOf());

  return rss({
    title: "Cleamy's Notes · 便签集",
    description: 'Cleamy 的技术便签本，记录代码学习、阅读思考与生活点滴。',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: toDate(post.data.date),
      description: post.data.description || '',
      categories: post.data.categories || [],
      link: `/posts/${post.slug.replace(/\//g, '-')}/`,
    })),
    customData: '<language>zh-CN</language>',
  });
}
