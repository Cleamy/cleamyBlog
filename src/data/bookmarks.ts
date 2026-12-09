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
  { name: 'Gitee', url: 'https://gitee.com/', desc: '国内代码托管，访问速度快。', category: '开发平台' },
  { name: 'Vercel', url: 'https://vercel.com/', desc: '前端部署首选，静态站点一条命令上线。', category: '开发平台' },
  { name: 'Netlify', url: 'https://www.netlify.com/', desc: '另一家主流静态托管，支持表单和函数。', category: '开发平台' },
  { name: 'Cloudflare Pages', url: 'https://pages.cloudflare.com/', desc: '免费额度大，全球 CDN 加速。', category: '开发平台' },
  { name: 'Render', url: 'https://render.com/', desc: '后端服务和数据库都能免费起步。', category: '开发平台' },
  { name: 'Railway', url: 'https://railway.app/', desc: '一键部署容器和数据库，演示项目很方便。', category: '开发平台' },
  { name: 'Fly.io', url: 'https://fly.io/', desc: '把应用部署到全球边缘节点。', category: '开发平台' },
  { name: 'Supabase', url: 'https://supabase.com/', desc: '开源的 Firebase 替代，数据库 + 鉴权 + 存储。', category: '开发平台' },
  { name: 'Firebase', url: 'https://firebase.google.com/', desc: 'Google 的实时数据库与认证套件。', category: '开发平台' },
  { name: 'MongoDB Atlas', url: 'https://www.mongodb.com/atlas', desc: '托管 MongoDB，免费额度够个人项目用。', category: '开发平台' },
  { name: 'Neon', url: 'https://neon.tech/', desc: 'Serverless PostgreSQL，分支功能很实用。', category: '开发平台' },
  { name: 'Docker Hub', url: 'https://hub.docker.com/', desc: '镜像仓库，找官方镜像第一站。', category: '开发平台' },
  { name: 'npm', url: 'https://www.npmjs.com/', desc: 'Node 包管理器的官方仓库。', category: '开发平台' },
  { name: 'jsDelivr', url: 'https://www.jsdelivr.com/', desc: '免费 CDN，引用 npm / GitHub 资源。', category: '开发平台' },

  // —— 文档手册 ——
  { name: 'MDN Web Docs', url: 'https://developer.mozilla.org/', desc: '前端最权威的手册，查询 API 首选。', category: '文档手册' },
  { name: 'TypeScript 手册', url: 'https://www.typescriptlang.org/docs/', desc: 'TS 官方文档，类型系统讲得最清楚。', category: '文档手册' },
  { name: 'Astro 文档', url: 'https://docs.astro.build/zh-cn/', desc: '本站的技术框架文档，中文版可用。', category: '文档手册' },
  { name: 'Tailwind CSS', url: 'https://tailwindcss.com/docs', desc: '原子化 CSS 文档，查阅工具类用。', category: '文档手册' },
  { name: 'React 文档', url: 'https://react.dev/', desc: 'React 官方文档，新版写得很好。', category: '文档手册' },
  { name: 'Vue 文档', url: 'https://cn.vuejs.org/', desc: 'Vue 3 中文官方文档。', category: '文档手册' },
  { name: 'Node.js 文档', url: 'https://nodejs.org/docs/latest/api/', desc: 'Node API 官方参考。', category: '文档手册' },
  { name: 'Vite 文档', url: 'https://cn.vitejs.dev/', desc: '构建工具 Vite 的中文文档。', category: '文档手册' },
  { name: 'Next.js 文档', url: 'https://nextjs.org/docs', desc: 'React 全栈框架文档。', category: '文档手册' },
  { name: 'Python 文档', url: 'https://docs.python.org/zh-cn/3/', desc: 'Python 官方中文文档。', category: '文档手册' },
  { name: 'Go 文档', url: 'https://go.dev/doc/', desc: 'Go 语言官方文档与教程。', category: '文档手册' },
  { name: 'Rust 文档', url: 'https://doc.rust-lang.org/book/', desc: 'The Rust Programming Language，入门必读。', category: '文档手册' },
  { name: 'DevDocs', url: 'https://devdocs.io/', desc: '把几十种语言文档聚合在一个界面里。', category: '文档手册' },
  { name: 'web.dev', url: 'https://web.dev/', desc: 'Google 出品的前端性能与最佳实践。', category: '文档手册' },
  { name: 'CSS-Tricks', url: 'https://css-tricks.com/', desc: 'CSS 技巧文章库，flexbox 指南很经典。', category: '文档手册' },

  // —— 学习资源 ——
  { name: 'LeetCode 力扣', url: 'https://leetcode.cn/', desc: '刷题平台，算法和 SQL 题都有。', category: '学习资源', icon: '💻' },
  { name: '菜鸟教程', url: 'https://www.runoob.com/', desc: '入门级教程，语法速查很方便。', category: '学习资源' },
  { name: 'Stack Overflow', url: 'https://stackoverflow.com/', desc: '问答社区，报错时先搜这里。', category: '学习资源' },
  { name: 'RegExp 101', url: 'https://regex101.com/', desc: '正则表达式测试和语法解释器。', category: '学习资源' },
  { name: 'Can I Use', url: 'https://caniuse.com/', desc: '浏览器特性兼容性查询，加新特性前必看。', category: '学习资源' },
  { name: 'Exercism', url: 'https://exercism.org/', desc: '免费编程练习，有导师点评。', category: '学习资源' },
  { name: 'freeCodeCamp', url: 'https://www.freecodecamp.org/', desc: '免费全栈课程，边做项目边学。', category: '学习资源' },
  { name: 'roadmap.sh', url: 'https://roadmap.sh/', desc: '开发者学习路线图，按方向梳理知识点。', category: '学习资源' },
  { name: '廖雪峰教程', url: 'https://liaoxuefeng.com/', desc: 'Python / Git / JS 中文入门教程。', category: '学习资源' },
  { name: '30 seconds of code', url: 'https://www.30secondsofcode.org/', desc: '短小的代码片段集合。', category: '学习资源' },
  { name: 'Frontend Mentor', url: 'https://www.frontendmentor.io/', desc: '用真实设计稿练前端的项目平台。', category: '学习资源' },
  { name: 'CS50', url: 'https://cs50.harvard.edu/', desc: '哈佛计算机导论公开课。', category: '学习资源' },
  { name: 'MIT OCW', url: 'https://ocw.mit.edu/', desc: '麻省理工公开课程资料。', category: '学习资源' },
  { name: 'W3Schools', url: 'https://www.w3schools.com/', desc: '前端入门示例最多的教程站。', category: '学习资源' },

  // —— AI 工具 ——
  { name: 'ChatGPT', url: 'https://chatgpt.com/', desc: '通用对话助手，写代码查资料都顺手。', category: 'AI 工具', icon: '🤖' },
  { name: 'Claude', url: 'https://claude.ai/', desc: '长文本和代码任务表现稳定。', category: 'AI 工具' },
  { name: 'DeepSeek', url: 'https://chat.deepseek.com/', desc: '国内可用，推理和代码能力都不错。', category: 'AI 工具' },
  { name: 'Kimi', url: 'https://kimi.moonshot.cn/', desc: '长文档阅读和联网搜索。', category: 'AI 工具' },
  { name: '通义千问', url: 'https://tongyi.aliyun.com/', desc: '阿里的大模型助手。', category: 'AI 工具' },
  { name: '豆包', url: 'https://www.doubao.com/', desc: '字节的 AI 助手，日常问答够用。', category: 'AI 工具' },
  { name: 'Cursor', url: 'https://www.cursor.com/', desc: 'AI 驱动的代码编辑器。', category: 'AI 工具' },
  { name: 'GitHub Copilot', url: 'https://github.com/features/copilot', desc: '编辑器里的代码补全。', category: 'AI 工具' },
  { name: 'Hugging Face', url: 'https://huggingface.co/', desc: '开源模型和数据集社区。', category: 'AI 工具' },
  { name: 'Perplexity', url: 'https://www.perplexity.ai/', desc: '带引用来源的 AI 搜索。', category: 'AI 工具' },
  { name: 'Midjourney', url: 'https://www.midjourney.com/', desc: '高质量 AI 图像生成。', category: 'AI 工具' },
  { name: 'Civitai', url: 'https://civitai.com/', desc: 'Stable Diffusion 模型与作品社区。', category: 'AI 工具' },

  // —— 设计工具 ——
  { name: 'Figma', url: 'https://www.figma.com/', desc: '界面设计协作工具，设计稿都在这。', category: '设计工具', icon: '🎨' },
  { name: 'Iconfont', url: 'https://www.iconfont.cn/', desc: '阿里矢量图标库，中文项目最常用。', category: '设计工具' },
  { name: 'Lucide', url: 'https://lucide.dev/', desc: '开源线性图标集，SVG 可直接复制。', category: '设计工具' },
  { name: 'Heroicons', url: 'https://heroicons.com/', desc: 'Tailwind 团队出品的图标集。', category: '设计工具' },
  { name: 'Google Fonts', url: 'https://fonts.google.com/', desc: '免费字体库，中文字体也在变多。', category: '设计工具' },
  { name: 'Coolors', url: 'https://coolors.co/', desc: '配色生成器，按空格换一套。', category: '设计工具' },
  { name: 'Adobe Color', url: 'https://color.adobe.com/', desc: '色轮配色的经典工具。', category: '设计工具' },
  { name: 'Excalidraw', url: 'https://excalidraw.com/', desc: '手绘风白板，画架构图很快。', category: '设计工具' },
  { name: 'Carbon', url: 'https://carbon.now.sh/', desc: '把代码片段生成好看的图片。', category: '设计工具' },
  { name: 'Dribbble', url: 'https://dribbble.com/', desc: '设计灵感社区。', category: '设计工具' },
  { name: 'Behance', url: 'https://www.behance.net/', desc: 'Adobe 的作品集平台。', category: '设计工具' },

  // —— 图片素材 ——
  { name: 'Unsplash', url: 'https://unsplash.com/', desc: '高质量免费图库，商用也可。', category: '图片素材' },
  { name: 'Pexels', url: 'https://www.pexels.com/', desc: '免费图片和视频素材。', category: '图片素材' },
  { name: 'Pixabay', url: 'https://pixabay.com/', desc: '图片、矢量、音频素材库。', category: '图片素材' },
  { name: 'TinyPNG', url: 'https://tinypng.com/', desc: '在线压缩 PNG / JPG。', category: '图片素材' },
  { name: 'Squoosh', url: 'https://squoosh.app/', desc: 'Google 的图片压缩工具，支持现代格式。', category: '图片素材' },
  { name: 'remove.bg', url: 'https://www.remove.bg/', desc: '一键抠图去背景。', category: '图片素材' },
  { name: 'SVG Repo', url: 'https://www.svgrepo.com/', desc: '免费 SVG 素材库。', category: '图片素材' },

  // —— 效率工具 ——
  { name: 'Notion', url: 'https://www.notion.so/', desc: '笔记 + 数据库 + 看板一体。', category: '效率工具', icon: '⚡' },
  { name: 'Obsidian', url: 'https://obsidian.md/', desc: '本地 Markdown 笔记，双链好用。', category: '效率工具' },
  { name: '语雀', url: 'https://www.yuque.com/', desc: '中文文档协作，知识库搭得舒服。', category: '效率工具' },
  { name: '飞书', url: 'https://www.feishu.cn/', desc: '文档、表格、会议一体协作。', category: '效率工具' },
  { name: '滴答清单', url: 'https://dida365.com/', desc: '待办与习惯打卡。', category: '效率工具' },
  { name: 'Raycast', url: 'https://www.raycast.com/', desc: 'macOS 启动器，效率党必备。', category: '效率工具' },
  { name: 'JSON Crack', url: 'https://jsoncrack.com/', desc: '把 JSON 可视化成结构图。', category: '效率工具' },
  { name: 'Hoppscotch', url: 'https://hoppscotch.io/', desc: '网页版接口调试工具。', category: '效率工具' },
  { name: 'Apifox', url: 'https://www.apifox.cn/', desc: '接口文档 + 调试 + Mock 一体。', category: '效率工具' },
  { name: 'DevToys', url: 'https://devtoys.app/', desc: '开发者瑞士军刀，格式转换离线可用。', category: '效率工具' },

  // —— 资讯社区 ——
  { name: 'Hacker News', url: 'https://news.ycombinator.com/', desc: '技术圈最热的新闻与讨论。', category: '资讯社区', icon: '📰' },
  { name: 'V2EX', url: 'https://www.v2ex.com/', desc: '国内开发者社区，节点话题很细。', category: '资讯社区' },
  { name: '掘金', url: 'https://juejin.cn/', desc: '中文技术文章平台，前端内容多。', category: '资讯社区' },
  { name: '少数派', url: 'https://sspai.com/', desc: '数字生活与效率工具评测。', category: '资讯社区' },
  { name: '思否 SegmentFault', url: 'https://segmentfault.com/', desc: '中文技术问答与文章。', category: '资讯社区' },
  { name: 'InfoQ', url: 'https://www.infoq.cn/', desc: '架构与工程实践的深度报道。', category: '资讯社区' },
  { name: 'dev.to', url: 'https://dev.to/', desc: '英文开发者博客社区。', category: '资讯社区' },
  { name: 'Lobsters', url: 'https://lobste.rs/', desc: '小而精的技术新闻站。', category: '资讯社区' },
  { name: 'GitHub Trending', url: 'https://github.com/trending', desc: '每天看热门开源项目。', category: '资讯社区' },

  // —— 求职面试 ——
  { name: 'BOSS 直聘', url: 'https://www.zhipin.com/', desc: '直接和招聘方聊的求职平台。', category: '求职面试', icon: '💼' },
  { name: '牛客网', url: 'https://www.nowcoder.com/', desc: '笔试题、面经和内推。', category: '求职面试' },
  { name: 'JavaGuide', url: 'https://javaguide.cn/', desc: '后端面试知识点整理。', category: '求职面试' },
  { name: 'CS-Notes', url: 'https://cyc2018.github.io/CS-Notes/', desc: '计算机基础与面试笔记。', category: '求职面试' },
  { name: '拉勾招聘', url: 'https://www.lagou.com/', desc: '互联网岗位招聘平台。', category: '求职面试' },

  // —— 学术论文 ——
  { name: 'Google Scholar', url: 'https://scholar.google.com/', desc: '学术文献检索与引用追踪。', category: '学术论文', icon: '📚' },
  { name: 'arXiv', url: 'https://arxiv.org/', desc: '预印本论文库，AI 方向更新最快。', category: '学术论文' },
  { name: 'Semantic Scholar', url: 'https://www.semanticscholar.org/', desc: 'AI 驱动的论文检索与摘要。', category: '学术论文' },
  { name: '知网 CNKI', url: 'https://www.cnki.net/', desc: '中文学术期刊与学位论文。', category: '学术论文' },
  { name: 'Zotero', url: 'https://www.zotero.org/', desc: '开源文献管理与 PDF 标注。', category: '学术论文' },
  { name: 'Papers with Code', url: 'https://paperswithcode.com/', desc: '论文配套代码与榜单。', category: '学术论文' },

  // —— 英语学习 ——
  { name: '扇贝单词', url: 'https://www.shanbay.com/', desc: '背单词与阅读练习。', category: '英语学习', icon: '🔤' },
  { name: '墨墨背单词', url: 'https://www.maimemo.com/', desc: '记忆曲线背单词，考研党常用。', category: '英语学习' },
  { name: '有道词典', url: 'https://dict.youdao.com/', desc: '查词、例句和发音。', category: '英语学习' },
  { name: '欧路词典', url: 'https://www.eudic.net/', desc: '可导入词库的桌面词典。', category: '英语学习' },
  { name: 'BBC Learning English', url: 'https://www.bbc.co.uk/learningenglish', desc: 'BBC 英语学习频道。', category: '英语学习' },
  { name: 'Grammarly', url: 'https://www.grammarly.com/', desc: '英文写作语法检查。', category: '英语学习' },

  // —— 视频课程 ——
  { name: '哔哩哔哩', url: 'https://www.bilibili.com/', desc: '中文视频社区，技术教程很多。', category: '视频课程', icon: '🎬' },
  { name: '中国大学 MOOC', url: 'https://www.icourse163.org/', desc: '国内高校公开课平台。', category: '视频课程' },
  { name: 'Coursera', url: 'https://www.coursera.org/', desc: '海外名校在线课程。', category: '视频课程' },
  { name: 'edX', url: 'https://www.edx.org/', desc: 'MIT / Harvard 等开设的公开课。', category: '视频课程' },
  { name: 'YouTube', url: 'https://www.youtube.com/', desc: '英文技术视频与会议录像。', category: '视频课程' },

  // —— 云服务 ——
  { name: 'Cloudflare 控制台', url: 'https://dash.cloudflare.com/', desc: 'DNS、CDN、Pages 都在这里管。', category: '云服务', icon: '☁️' },
  { name: '阿里云', url: 'https://www.aliyun.com/', desc: '国内服务器、域名、OSS 存储。', category: '云服务' },
  { name: '腾讯云', url: 'https://cloud.tencent.com/', desc: '国内云主机与云开发。', category: '云服务' },
  { name: 'AWS', url: 'https://aws.amazon.com/', desc: '全球云服务，产品线最全。', category: '云服务' },
  { name: '七牛云', url: 'https://www.qiniu.com/', desc: '对象存储与 CDN。', category: '云服务' },
  { name: 'Uptime Kuma', url: 'https://uptime.kuma.pet/', desc: '自建站点监控面板。', category: '云服务' },
  { name: 'Sentry', url: 'https://sentry.io/', desc: '前端错误监控与告警。', category: '云服务' },
];
