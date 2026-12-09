// 书签数据：常用站点，按分类登记。
export interface Bookmark {
  name: string;
  url: string;
  desc: string;
  category: string;
  icon?: string;
  /** 弹窗里展示的补充说明 */
  detail?: string;
  /** 弹窗里展示的标签 */
  tags?: string[];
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

  // —— 开发平台（补充） ——
  { name: 'GitHub Pages', url: 'https://pages.github.com/', desc: 'GitHub 自带的静态托管，仓库直接发布成网站。', category: '开发平台', tags: ['静态托管', '免费'], detail: '适合文档站和小型项目，绑定自定义域名需要配合 DNS 配置。' },
  { name: 'Deno Deploy', url: 'https://deno.com/deploy', desc: 'Deno 官方的边缘运行时，天然支持 TypeScript。', category: '开发平台', tags: ['边缘计算', 'TS'], detail: '写一个 TS 文件就能全球部署，适合小接口和定时任务。' },
  { name: 'Cloudflare Workers', url: 'https://workers.cloudflare.com/', desc: '边缘函数平台，做代理和轻量接口很合适。', category: '开发平台', tags: ['边缘函数', '代理'], detail: '免费额度足够个人使用，配合 KV、R2 可以做完整的小后端。' },
  { name: 'Upstash', url: 'https://upstash.com/', desc: 'Serverless Redis 和 Kafka，按请求计费。', category: '开发平台', tags: ['Redis', '缓存'], detail: '适合给边缘函数配缓存或限流计数器。' },
  { name: 'Clerk', url: 'https://clerk.com/', desc: '开箱即用的用户认证与登录组件。', category: '开发平台', tags: ['鉴权', '登录'], detail: '免去自己写注册登录流程，几行代码接入。' },
  { name: 'Prisma', url: 'https://www.prisma.io/', desc: 'Node.js 的类型安全 ORM，schema 即文档。', category: '开发平台', tags: ['ORM', '数据库'], detail: '迁移和类型提示体验很好，配合 Postgres 食用最佳。' },
  { name: 'Turso', url: 'https://turso.tech/', desc: '边缘部署的 SQLite，延迟很低。', category: '开发平台', tags: ['SQLite', '边缘'], detail: '本地开发零成本，线上可复制到多个区域。' },
  { name: 'pnpm', url: 'https://pnpm.io/', desc: '硬链接省磁盘的包管理器，速度快。', category: '开发平台', tags: ['包管理', 'Node'], detail: '多包仓库支持好，磁盘占用比 npm 少很多。' },

  // —— 文档手册（补充） ——
  { name: 'Svelte 文档', url: 'https://svelte.dev/docs', desc: '编译型前端框架，官方教程互动感很强。', category: '文档手册', tags: ['框架', '前端'], detail: '官方 tutorial 可以直接在浏览器里改代码看效果。' },
  { name: 'Nuxt 文档', url: 'https://nuxt.com/docs', desc: 'Vue 的全栈框架，约定式路由与 SSR。', category: '文档手册', tags: ['Vue', '全栈'], detail: '做 SEO 友好的 Vue 站点首选。' },
  { name: 'SolidJS 文档', url: 'https://www.solidjs.com/guides/getting-started', desc: '细粒度响应式框架，运行时极小。', category: '文档手册', tags: ['框架', '响应式'], detail: '写法像 React，性能接近原生。' },
  { name: 'Deno 文档', url: 'https://docs.deno.com/', desc: 'Deno 运行时与标准库官方文档。', category: '文档手册', tags: ['Deno', '运行时'], detail: '内置 TypeScript、测试和格式化工具。' },
  { name: 'Docker 文档', url: 'https://docs.docker.com/', desc: '容器从入门到镜像构建的官方手册。', category: '文档手册', tags: ['容器', '部署'], detail: 'Dockerfile 语法和 compose 编排都查这里。' },
  { name: 'Kubernetes 文档', url: 'https://kubernetes.io/zh-cn/docs/', desc: 'K8s 官方中文文档，概念与 API 齐全。', category: '文档手册', tags: ['K8s', '运维'], detail: '概念部分写得比很多教程清楚。' },
  { name: 'Pro Git', url: 'https://git-scm.com/book/zh/v2', desc: 'Git 官方书籍，中文版免费在线读。', category: '文档手册', tags: ['Git', '版本控制'], detail: '想彻底搞懂 rebase、reflog 看这本就够了。' },
  { name: 'GraphQL 文档', url: 'https://graphql.org/learn/', desc: 'GraphQL 查询语言官方入门。', category: '文档手册', tags: ['API', '查询'], detail: 'schema 设计规范和最佳实践都在这里。' },
  { name: 'Java 文档', url: 'https://docs.oracle.com/en/java/', desc: 'Java SE 官方 API 与语言特性文档。', category: '文档手册', tags: ['Java', '后端'], detail: '查 JDK 新特性时最权威的来源。' },
  { name: 'Kotlin 文档', url: 'https://kotlinlang.org/docs/home.html', desc: 'Kotlin 官方文档，语法与协程讲解到位。', category: '文档手册', tags: ['Kotlin', 'JVM'], detail: '协程章节值得反复读。' },

  // —— 学习资源（补充） ——
  { name: 'CS 自学指南', url: 'https://csdiy.wiki/', desc: '国内最全的计算机自学课程清单。', category: '学习资源', tags: ['自学', '课程'], detail: '按方向整理了 MIT、Stanford 等公开课和配套作业。' },
  { name: '代码随想录', url: 'https://programmercarl.com/', desc: '按题型梳理的算法刷题路线。', category: '学习资源', tags: ['算法', '刷题'], detail: '数组、链表、二叉树、回溯、动态规划逐类讲解。' },
  { name: '小林 coding', url: 'https://xiaolincoding.com/', desc: '图解计算机网络、操作系统、MySQL。', category: '学习资源', tags: ['八股', '基础'], detail: '面试常问的基础知识配了大量手绘图。' },
  { name: 'Hello GitHub', url: 'https://hellogithub.com/', desc: '每月推荐有意思的开源项目。', category: '学习资源', tags: ['开源', '项目'], detail: '找练手项目和轮子的好去处。' },
  { name: 'The Odin Project', url: 'https://www.theodinproject.com/', desc: '免费的全栈开发学习路径。', category: '学习资源', tags: ['全栈', '免费'], detail: '以做项目为主，从 HTML 一路到 Node。' },
  { name: 'Full Stack Open', url: 'https://fullstackopen.com/en/', desc: '赫尔辛基大学的全栈课程，深度足够。', category: '学习资源', tags: ['React', 'Node'], detail: '含 GraphQL、TypeScript、CI/CD 等现代内容。' },
  { name: 'Frontend Masters', url: 'https://frontendmasters.com/', desc: '高质量前端视频课程平台。', category: '学习资源', tags: ['视频', '前端'], detail: '付费订阅，讲师多是一线作者。' },
  { name: 'Egghead', url: 'https://egghead.io/', desc: '短小精悍的前端技能视频。', category: '学习资源', tags: ['视频', '技巧'], detail: '每节课几分钟，适合碎片时间补知识点。' },
  { name: '阿里云开发者社区', url: 'https://developer.aliyun.com/', desc: '国内技术文章与课程平台。', category: '学习资源', tags: ['中文', '文章'], detail: '云原生和 Java 方向内容偏多。' },

  // —— AI 编程 ——
  { name: 'v0', url: 'https://v0.dev/', desc: 'Vercel 出品，用自然语言生成前端界面。', category: 'AI 编程', icon: '✨', tags: ['生成界面', 'React'], detail: '生成的 shadcn/ui 组件可以直接粘贴进项目。' },
  { name: 'bolt.new', url: 'https://bolt.new/', desc: '浏览器里一句话生成并运行全栈应用。', category: 'AI 编程', tags: ['全栈', '在线 IDE'], detail: '改完直接部署，适合做原型验证想法。' },
  { name: 'Lovable', url: 'https://lovable.dev/', desc: '对话式构建产品并一键上线。', category: 'AI 编程', tags: ['原型', '部署'], detail: '和 Supabase 集成好，能很快做出带数据的小应用。' },
  { name: 'Windsurf', url: 'https://windsurf.com/', desc: '带上下文感知 Agent 的 AI 编辑器。', category: 'AI 编程', tags: ['编辑器', 'Agent'], detail: '多文件改动和终端操作都能自动完成。' },
  { name: 'Cline', url: 'https://cline.bot/', desc: 'VS Code 里的开源编程 Agent 插件。', category: 'AI 编程', tags: ['开源', 'VS Code'], detail: '可接自己的 API Key，改动前会征求确认。' },
  { name: 'Aider', url: 'https://aider.chat/', desc: '命令行里的 AI 结对编程工具。', category: 'AI 编程', tags: ['终端', 'Git'], detail: '自动提交 commit，适合在服务器上直接干活。' },
  { name: 'Continue', url: 'https://www.continue.dev/', desc: '开源的 IDE AI 助手，支持自建模型。', category: 'AI 编程', tags: ['开源', '本地模型'], detail: '可接 Ollama 做完全离线的补全和对话。' },
  { name: 'Zed', url: 'https://zed.dev/', desc: 'Rust 写的高性能编辑器，内置 AI。', category: 'AI 编程', tags: ['编辑器', '性能'], detail: '启动极快，协作功能也不错。' },
  { name: 'Replit', url: 'https://replit.com/', desc: '在线 IDE 加 Agent，零配置跑项目。', category: 'AI 编程', tags: ['在线 IDE', '部署'], detail: '临时写脚本、分享运行环境很方便。' },

  // —— API 与数据 ——
  { name: 'Postman', url: 'https://www.postman.com/', desc: '接口调试与团队协作的老牌工具。', category: 'API 与数据', icon: '🔌', tags: ['接口', '调试'], detail: '集合和环境变量功能适合团队共享接口文档。' },
  { name: 'RapidAPI', url: 'https://rapidapi.com/', desc: '各类第三方 API 的聚合市场。', category: 'API 与数据', tags: ['API', '市场'], detail: '找天气、翻译、图像识别等接口很方便。' },
  { name: 'Public APIs', url: 'https://publicapis.dev/', desc: '免费公开 API 目录，按分类检索。', category: 'API 与数据', tags: ['目录', '免费'], detail: '做练手项目时找数据源的第一站。' },
  { name: 'JSONPlaceholder', url: 'https://jsonplaceholder.typicode.com/', desc: '假的 REST 接口，测试前端用。', category: 'API 与数据', tags: ['测试', 'Mock'], detail: '增删改查都支持，直接拿来练手。' },
  { name: 'OpenAI 平台', url: 'https://platform.openai.com/', desc: 'OpenAI 的 API 控制台与文档。', category: 'API 与数据', tags: ['大模型', 'API'], detail: '查模型价格、限流和用量都在这里。' },
  { name: 'Anthropic 控制台', url: 'https://console.anthropic.com/', desc: 'Claude API 的密钥与用量管理。', category: 'API 与数据', tags: ['大模型', 'API'], detail: '文档清晰，长文本场景性价比不错。' },
  { name: '高德开放平台', url: 'https://lbs.amap.com/', desc: '国内地图、定位与路径规划接口。', category: 'API 与数据', tags: ['地图', '定位'], detail: '个人开发者可免费申请 Key，文档中文齐全。' },
  { name: '聚合数据', url: 'https://www.juhe.cn/', desc: '国内常用数据接口聚合平台。', category: 'API 与数据', tags: ['数据', '国内'], detail: '身份证、天气、新闻等接口一站配齐。' },
  { name: 'Kaggle 数据集', url: 'https://www.kaggle.com/datasets', desc: '数据科学与机器学习数据集社区。', category: 'API 与数据', tags: ['数据集', '机器学习'], detail: '附带 Notebook，可以直接在线跑分析。' },

  // —— 设计工具（补充） ——
  { name: 'Framer', url: 'https://www.framer.com/', desc: '设计即上线，动效表现力强。', category: '设计工具', tags: ['建站', '动效'], detail: '适合做落地页，组件化做完后直接发布。' },
  { name: 'Webflow', url: 'https://webflow.com/', desc: '可视化搭建网站，可导出干净代码。', category: '设计工具', tags: ['建站', '无代码'], detail: '不写代码也能做出结构清晰的站点。' },
  { name: 'Canva', url: 'https://www.canva.cn/', desc: '模板丰富的在线平面设计工具。', category: '设计工具', tags: ['模板', '海报'], detail: '封面、PPT、社交图都能快速出稿。' },
  { name: '即时设计', url: 'https://js.design/', desc: '国内的在线 UI 设计协作工具。', category: '设计工具', tags: ['UI', '协作'], detail: '中文界面，插件生态正在变全。' },
  { name: 'MasterGo', url: 'https://mastergo.com/', desc: '面向团队的设计与交付平台。', category: '设计工具', tags: ['UI', '交付'], detail: '设计稿到代码的标注和走查比较顺。' },
  { name: '蓝湖', url: 'https://lanhuapp.com/', desc: '设计稿标注、切图与协作平台。', category: '设计工具', tags: ['标注', '协作'], detail: '国内前端和设计配合常用。' },
  { name: '稿定设计', url: 'https://www.gaoding.com/', desc: '国内模板设计平台，素材本地化好。', category: '设计工具', tags: ['模板', '电商'], detail: '电商主图、详情页模板很多。' },
  { name: 'uizard', url: 'https://uizard.io/', desc: '用文字或草图生成界面原型。', category: '设计工具', tags: ['AI', '原型'], detail: '把想法快速变成可点的原型图。' },

  // —— 图片素材（补充） ——
  { name: 'unDraw', url: 'https://undraw.co/illustrations', desc: '可换色的免费矢量插画库。', category: '图片素材', tags: ['插画', 'SVG'], detail: '配色可一键改成品牌色，商用友好。' },
  { name: 'Storyset', url: 'https://storyset.com/', desc: '可编辑的动画插画素材。', category: '图片素材', tags: ['插画', '动画'], detail: '能导出 SVG 并在页面里做动效。' },
  { name: 'Icons8', url: 'https://icons8.com/', desc: '图标、插画和照片素材合集。', category: '图片素材', tags: ['图标', '素材'], detail: '风格统一，免费版需要署名。' },
  { name: 'Flaticon', url: 'https://www.flaticon.com/', desc: '数量庞大的图标素材库。', category: '图片素材', tags: ['图标', 'PNG'], detail: '支持下载 SVG、PNG 多种格式。' },
  { name: 'LottieFiles', url: 'https://lottiefiles.com/', desc: '轻量动画 JSON 素材库。', category: '图片素材', tags: ['动画', 'JSON'], detail: '配合 lottie-web 可以做出流畅小动画。' },
  { name: 'GIPHY', url: 'https://giphy.com/', desc: '动图搜索与分享平台。', category: '图片素材', tags: ['动图', 'GIF'], detail: '写文章配表情包时很好用。' },
  { name: 'Freepik', url: 'https://www.freepik.com/', desc: '矢量图、PSD 与照片素材站。', category: '图片素材', tags: ['矢量', 'PSD'], detail: '免费版每天有下载额度。' },

  // —— 效率工具（补充） ——
  { name: 'Todoist', url: 'https://todoist.com/', desc: '跨平台待办管理，自然语言录入。', category: '效率工具', tags: ['待办', 'GTD'], detail: '输入“明天下午三点开会”就会自动建任务。' },
  { name: 'flomo 浮墨', url: 'https://v.flomoapp.com/', desc: '轻量卡片笔记，随手记想法。', category: '效率工具', tags: ['笔记', '卡片'], detail: '不追求排版，只管记，适合素材积累。' },
  { name: '幕布', url: 'https://mubu.com/', desc: '大纲笔记，一键转成思维导图。', category: '效率工具', tags: ['大纲', '导图'], detail: '写提纲、梳思路很顺。' },
  { name: 'Readwise', url: 'https://readwise.io/', desc: '汇总各处的划线与高亮。', category: '效率工具', tags: ['阅读', '划线'], detail: '把 Kindle、微信读书、网页的划线集中回顾。' },
  { name: 'Pocket', url: 'https://getpocket.com/', desc: '稍后读工具，保存网页离线看。', category: '效率工具', tags: ['稍后读', '收藏'], detail: '清掉标签页焦虑的好办法。' },
  { name: 'tldraw', url: 'https://tldraw.com/', desc: '开源白板，画流程图和草图。', category: '效率工具', tags: ['白板', '开源'], detail: '可自部署，手感轻快。' },
  { name: 'Miro', url: 'https://miro.com/', desc: '团队在线白板与头脑风暴。', category: '效率工具', tags: ['白板', '协作'], detail: '模板齐全，适合远程会议共创。' },

  // —— 资讯社区（补充） ——
  { name: 'Product Hunt', url: 'https://www.producthunt.com/', desc: '每天的新产品发布榜单。', category: '资讯社区', tags: ['产品', '灵感'], detail: '独立开发者的产品主要曝光渠道。' },
  { name: 'Reddit r/programming', url: 'https://www.reddit.com/r/programming/', desc: '英文编程讨论区，深度讨论多。', category: '资讯社区', tags: ['讨论', '英文'], detail: '技术趋势和踩坑经验的高质量来源。' },
  { name: '36氪', url: 'https://36kr.com/', desc: '国内科技创业与投融资资讯。', category: '资讯社区', tags: ['科技', '创业'], detail: '看行业风向和创业公司动态。' },
  { name: '机器之心', url: 'https://www.jiqizhixin.com/', desc: '人工智能领域的专业媒体。', category: '资讯社区', tags: ['AI', '媒体'], detail: '论文解读和产业报道比较及时。' },
  { name: '量子位', url: 'https://www.qbitai.com/', desc: 'AI 行业快讯与深度报道。', category: '资讯社区', tags: ['AI', '快讯'], detail: '更新频率高，适合每天扫一眼。' },
  { name: 'TechCrunch', url: 'https://techcrunch.com/', desc: '硅谷科技创业公司报道。', category: '资讯社区', tags: ['科技', '英文'], detail: '融资与产品发布的第一手消息。' },
  { name: 'The Verge', url: 'https://www.theverge.com/', desc: '科技产品与数字文化报道。', category: '资讯社区', tags: ['数码', '评测'], detail: '消费电子和平台政策变动覆盖全面。' },

  // —— 求职面试（补充） ——
  { name: 'OfferShow', url: 'https://www.offershow.cn/', desc: '校招与社招薪资爆料查询。', category: '求职面试', tags: ['薪资', '校招'], detail: '谈薪前先看看同岗位的市场行情。' },
  { name: '面试鸭', url: 'https://www.mianshiya.com/', desc: '按岗位整理的面试题库。', category: '求职面试', tags: ['题库', '八股'], detail: 'Java、前端、算法题都有分类。' },
  { name: '程序员客栈', url: 'https://www.proginn.com/', desc: '程序员远程与兼职接单平台。', category: '求职面试', tags: ['远程', '接单'], detail: '适合做副业或自由职业。' },
  { name: 'LeetCode 讨论区', url: 'https://leetcode.cn/discuss/', desc: '题解、面经与竞赛讨论。', category: '求职面试', tags: ['题解', '面经'], detail: '不会做的题先看高赞题解思路。' },

  // —— 学术论文（补充） ——
  { name: 'ACL Anthology', url: 'https://aclanthology.org/', desc: '自然语言处理领域论文全集。', category: '学术论文', tags: ['NLP', '论文'], detail: 'ACL、EMNLP 等顶会论文免费获取。' },
  { name: 'Connected Papers', url: 'https://www.connectedpapers.com/', desc: '输入一篇论文生成关联图谱。', category: '学术论文', tags: ['文献', '图谱'], detail: '快速找到一个方向的经典与最新工作。' },
  { name: 'IEEE Xplore', url: 'https://ieeexplore.ieee.org/', desc: '电子电气与计算机工程文献库。', category: '学术论文', tags: ['工程', '期刊'], detail: '很多顶会论文都在这里收录。' },
  { name: 'Nature', url: 'https://www.nature.com/', desc: '综合性顶刊，跨学科前沿。', category: '学术论文', tags: ['顶刊', '综合'], detail: '看重大突破和综述文章。' },
  { name: 'ScienceDirect', url: 'https://www.sciencedirect.com/', desc: 'Elsevier 旗下期刊全文数据库。', category: '学术论文', tags: ['期刊', '数据库'], detail: '工程与医学方向文献非常全。' },

  // —— 英语学习（补充） ——
  { name: 'Anki', url: 'https://apps.ankiweb.net/', desc: '开源间隔重复记忆卡片工具。', category: '英语学习', tags: ['记忆', '卡片'], detail: '配合插件可以做成套的单词与专业课卡片。' },
  { name: 'Quizlet', url: 'https://quizlet.com/', desc: '在线单词卡与学习游戏。', category: '英语学习', tags: ['单词卡', '互动'], detail: '现成词集很多，适合快速上手。' },
  { name: '多邻国 Duolingo', url: 'https://www.duolingo.com/', desc: '游戏化语言学习 App。', category: '英语学习', tags: ['口语', '游戏'], detail: '每天几分钟坚持下来效果不错。' },
  { name: 'TED', url: 'https://www.ted.com/', desc: '各领域演讲视频，带多语言字幕。', category: '英语学习', tags: ['听力', '演讲'], detail: '练听力和开阔视野一举两得。' },
  { name: '可可英语', url: 'https://www.kekenet.com/', desc: '国内英语听力与口语练习站。', category: '英语学习', tags: ['听力', '国内'], detail: 'VOA、BBC 等材料带原文对照。' },

  // —— 视频课程（补充） ——
  { name: '慕课网', url: 'https://www.imooc.com/', desc: '国内 IT 技能视频课程平台。', category: '视频课程', tags: ['实战', '国内'], detail: '实战课多，跟着做能出成品。' },
  { name: '极客时间', url: 'https://time.geekbang.org/', desc: '技术专栏与体系课平台。', category: '视频课程', tags: ['专栏', '深度'], detail: '作者多是一线技术负责人。' },
  { name: '网易云课堂', url: 'https://study.163.com/', desc: '综合类在线课程平台。', category: '视频课程', tags: ['综合', '国内'], detail: '除技术外还有设计和职场课程。' },
  { name: 'Udemy', url: 'https://www.udemy.com/', desc: '海量付费课程，经常打折。', category: '视频课程', tags: ['英文', '实战'], detail: '打折时十几美元能买到完整项目课。' },
  { name: 'Khan Academy', url: 'https://www.khanacademy.org/', desc: '免费的基础学科视频课程。', category: '视频课程', tags: ['基础', '免费'], detail: '数学和计算机基础讲得非常清楚。' },

  // —— 云服务（补充） ——
  { name: '华为云', url: 'https://www.huaweicloud.com/', desc: '国内云服务，政企客户多。', category: '云服务', tags: ['国内', '云主机'], detail: '新用户活动力度大。' },
  { name: 'Resend', url: 'https://resend.com/', desc: '开发者友好的邮件发送 API。', category: '云服务', tags: ['邮件', 'API'], detail: '免费额度够个人站点发通知邮件。' },
  { name: 'Umami', url: 'https://umami.is/', desc: '开源轻量网站统计，可自建。', category: '云服务', tags: ['统计', '开源'], detail: '比传统统计更注重隐私，脚本很小。' },
  { name: 'Plausible', url: 'https://plausible.io/', desc: '隐私友好的简洁网站统计。', category: '云服务', tags: ['统计', '隐私'], detail: '看板一目了然，不做跨站追踪。' },
  { name: 'Google Analytics', url: 'https://analytics.google.com/', desc: '功能最全的网站流量分析。', category: '云服务', tags: ['统计', '免费'], detail: '事件和转化分析能力最强。' },
  { name: 'Backblaze B2', url: 'https://www.backblaze.com/cloud-storage', desc: '价格便宜的 S3 兼容对象存储。', category: '云服务', tags: ['存储', '备份'], detail: '配合 Cloudflare 免流量费，很划算。' },
];
