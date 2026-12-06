// 友链数据：先放示例（占位），确认后可替换为真实友链。
export interface Friend {
  name: string;
  url: string;
  avatar?: string;
  desc: string;
  placeholder?: boolean;
}

export const friends: Friend[] = [
  {
    name: '示例博主 A',
    url: 'https://example.com/',
    desc: '示例条目 · 这是一条占位的友链示例，真实名单待补充。',
    placeholder: true,
  },
  {
    name: '示例博主 B',
    url: 'https://example.org/',
    desc: '示例条目 · 技术笔记类博客，垂直方向可参考。',
    placeholder: true,
  },
  {
    name: '示例博主 C',
    url: 'https://example.net/',
    desc: '示例条目 · 生活随笔类博客，写得很真诚。',
    placeholder: true,
  },
];
