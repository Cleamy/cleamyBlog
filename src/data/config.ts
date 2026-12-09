// 全站集中配置：改一处全站生效
export const site = {
  email: 'keycleamy@gmail.com',
  github: 'https://github.com/cleamy',
  gitee: 'https://gitee.com/cleamy/cleamy-personal-blog',
  rss: '/rss.xml',
};

export const ai = {
  // AI 功能配置（任务包 7.1）。留空则按钮显示「未设置」
  endpoint: '', // TODO: 浏览器直连 AI 服务的端点
  model: '',
};

export const giscus = {
  // 已启用 GitHub Discussions 并配置完成（2026-12-08）。
  // repoId / categoryId 来自 giscus.app 或 GitHub GraphQL API，改动仓库后需重新获取。
  repo: 'Cleamy/cleamyBlog',
  repoId: 'R_kgDOWGyZqw',
  category: 'Announcements',
  categoryId: 'DIC_kwDOWGyZq84DM91i',
};
