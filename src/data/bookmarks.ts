// 书签数据：常用站点，按分类登记。
export interface Bookmark {
  name: string;
  url: string;
  desc: string;
  category: string;
  icon?: string;
}

export const bookmarks: Bookmark[] = [
  // —— 开发平台 ——
  { name: 'GitHub', url: 'https://github.com/', desc: '全球最大代码托管平台，我的仓库都在这里。', category: '开发平台', icon: '🐙' },
  { name: 'Vercel', url: 'https://vercel.com/', desc: '前端部署首选，静态站点一条命令上线。', category: '开发平台' },
  { name: 'Netlify', url: 'https://www.netlify.com/', desc: '另一家主流静态托管，支持表单和函数。', category: '开发平台' },
  { name: 'Cloudflare Pages', url: 'https://pages.cloudflare.com/', desc: '免费额度大，全球 CDN 加速。', category: '开发平台' },

  // —— 设计工具 ——
  { name: 'Figma', url: 'https://www.figma.com/', desc: '界面设计协作工具，团队和个人的设计稿都在这。', category: '设计工具', icon: '🎨' },
  { name: 'Iconfont', url: 'https://www.iconfont.cn/', desc: '阿里矢量图标库，中文项目最常用。', category: '设计工具' },
  { name: 'Unsplash', url: 'https://unsplash.com/', desc: '高质量免费图库，商用也可。', category: '设计工具' },

  // —— 文档手册 ——
  { name: 'MDN Web Docs', url: 'https://developer.mozilla.org/', desc: '前端最权威的中文手册，查询 API 首选。', category: '文档手册' },
  { name: 'TypeScript 手册', url: 'https://www.typescriptlang.org/docs/', desc: 'TS 官方文档，类型系统讲得最清楚。', category: '文档手册' },
  { name: 'Astro 文档', url: 'https://docs.astro.build/zh-cn/', desc: '本站的技术框架文档，中文版可用。', category: '文档手册' },
  { name: 'Tailwind CSS', url: 'https://tailwindcss.com/docs', desc: '原子化 CSS 文档，查阅工具类用。', category: '文档手册' },
  { name: 'React 文档', url: 'https://react.dev/', desc: 'React 官方文档，新版写得很好。', category: '文档手册' },

  // —— 学习资源 ——
  { name: 'LeetCode 力扣', url: 'https://leetcode.cn/', desc: '刷题平台，算法和 SQL 题都有。', category: '学习资源', icon: '💻' },
  { name: '菜鸟教程', url: 'https://www.runoob.com/', desc: '入门级教程，语法速查很方便。', category: '学习资源' },
  { name: 'Stack Overflow', url: 'https://stackoverflow.com/', desc: '问答社区，报错时先搜这里。', category: '学习资源' },
  { name: 'RegExp 101', url: 'https://regex101.com/', desc: '正则表达式测试和语法解释器。', category: '学习资源' },
  { name: 'Can I Use', url: 'https://caniuse.com/', desc: '浏览器特性兼容性查询，加新特性前必看。', category: '学习资源' },
  { name: 'Exercism', url: 'https://exercism.org/', desc: '免费编程练习，有导师点评。', category: '学习资源' },
];
