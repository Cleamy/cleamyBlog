// 全站集中配置：改一处全站生效
export const site = {
  email: 'keycleamy@gmail.com',
  github: 'https://github.com/cleamy',
  gitee: '', // TODO: 用户补充
  rss: '/rss.xml',
};

export const ai = {
  // AI 功能配置（任务包 7.1）。留空则按钮显示「未设置」
  endpoint: '', // TODO: 浏览器直连 AI 服务的端点
  model: '',
};

export const giscus = {
  // 留空则评论区显示「未配置」。获取方法：https://giscus.app/ （填好 id 后自动启用）
  repo: 'Cleamy/cleamyBlog',
  repoId: '',
  category: 'Announcements',
  categoryId: '',
};
