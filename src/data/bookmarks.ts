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

  // —— 模型平台（第三方聚合） ——
  { name: 'OpenRouter', url: 'https://openrouter.ai/', desc: '一个 Key 调几百个模型，统一接口和计费。', category: '模型平台', icon: '🧭', tags: ['聚合', 'API', '多模型'], detail: '支持按价格和可用性自动路由，做对比实验很方便。' },
  { name: '硅基流动 SiliconFlow', url: 'https://siliconflow.cn/', desc: '国内的模型云服务，推理快、单价低。', category: '模型平台', tags: ['国内', '推理'], detail: '中文模型齐全，注册送额度，适合国内项目接入。' },
  { name: '火山方舟', url: 'https://www.volcengine.com/product/ark', desc: '字节的模型服务平台，接入豆包系列模型。', category: '模型平台', tags: ['国内', '豆包'], detail: '企业级稳定性，支持在线推理和微调。' },
  { name: '阿里云百炼', url: 'https://bailian.console.aliyun.com/', desc: '阿里的大模型服务平台，通义系列一站接入。', category: '模型平台', tags: ['国内', '通义'], detail: '和阿里云其他产品打通，适合已有阿里云账号的团队。' },
  { name: '智谱开放平台', url: 'https://open.bigmodel.cn/', desc: '智谱 GLM 系列的官方 API 平台。', category: '模型平台', tags: ['GLM', 'API'], detail: '文档中文友好，有免费额度可试。' },
  { name: 'Moonshot 开放平台', url: 'https://platform.moonshot.cn/', desc: 'Kimi 背后的模型 API 平台，长上下文见长。', category: '模型平台', tags: ['长文本', 'Kimi'], detail: '超长上下文场景（读整本手册、合同）表现好。' },
  { name: 'DeepSeek 开放平台', url: 'https://platform.deepseek.com/', desc: 'DeepSeek 官方 API，价格极低。', category: '模型平台', tags: ['低价', '推理'], detail: '性价比高，接口兼容 OpenAI 格式，迁移成本低。' },
  { name: 'Together AI', url: 'https://www.together.ai/', desc: '开源模型推理与微调平台。', category: '模型平台', tags: ['开源模型', '微调'], detail: '能跑很多开源权重，适合自部署替代方案。' },
  { name: 'Fireworks AI', url: 'https://fireworks.ai/', desc: '主打低延迟推理的模型平台。', category: '模型平台', tags: ['低延迟', '推理'], detail: '吞吐和首字延迟表现好，适合做实时产品。' },
  { name: 'Replicate', url: 'https://replicate.com/', desc: '按次计费的模型运行平台，图像视频类多。', category: '模型平台', tags: ['按次计费', '多模态'], detail: '一行 API 调用各种开源图像、音频、视频模型。' },
  { name: 'Groq', url: 'https://groq.com/', desc: '自研芯片做推理，输出速度极快。', category: '模型平台', tags: ['极速', 'LPU'], detail: '同样模型比 GPU 方案快数倍，适合语音助手类场景。' },
  { name: '302.AI', url: 'https://302.ai/', desc: '国内的 AI 聚合平台，模型与工具一站用。', category: '模型平台', tags: ['聚合', '国内'], detail: '按量付费，支持主流国内外模型和图像视频工具。' },
  { name: 'Poe', url: 'https://poe.com/', desc: ' Quora 出品的 AI 对话聚合客户端。', category: '模型平台', tags: ['聚合', '客户端'], detail: '一个订阅同时用多个模型，还能自建机器人。' },

  // —— 语言模型 ——
  { name: 'Google Gemini', url: 'https://gemini.google.com/', desc: 'Google 的多模态对话助手，长上下文很强。', category: '语言模型', icon: '💬', tags: ['多模态', '长文本'], detail: '可以直接丢视频、文档进去问答。' },
  { name: 'Grok', url: 'https://grok.com/', desc: 'xAI 的对话模型，接入实时信息。', category: '语言模型', tags: ['实时', 'xAI'], detail: '联网检索和推理性价比不错。' },
  { name: 'Le Chat', url: 'https://chat.mistral.ai/', desc: 'Mistral 官方对话助手，欧洲代表模型。', category: '语言模型', tags: ['Mistral', '欧洲'], detail: '响应速度快，代码与多语言能力均衡。' },
  { name: '文心一言', url: 'https://yiyan.baidu.com/', desc: '百度的对话大模型，中文知识扎实。', category: '语言模型', tags: ['百度', '中文'], detail: '中文语料和国内知识问答表现稳定。' },
  { name: '智谱清言', url: 'https://chatglm.cn/', desc: '智谱的 GLM 对话助手，带智能体功能。', category: '语言模型', tags: ['GLM', '智能体'], detail: '内置数据分析、绘图等插件。' },
  { name: '腾讯元宝', url: 'https://yuanbao.tencent.com/', desc: '腾讯的 AI 助手，可检索公众号内容。', category: '语言模型', tags: ['腾讯', '搜索'], detail: '搜中文互联网内容尤其是公众号文章很方便。' },
  { name: '阶跃星辰 · 跃问', url: 'https://yuewen.cn/', desc: '阶跃星辰的对话助手，多模态理解不错。', category: '语言模型', tags: ['多模态', '国内'], detail: '图片理解和长文本问答体验好。' },
  { name: '海螺 AI', url: 'https://hailuoai.com/', desc: 'MiniMax 出品，语音和视频能力突出。', category: '语言模型', tags: ['MiniMax', '语音'], detail: '语音对话自然，同门的视频模型也很强。' },
  { name: '商量 SenseChat', url: 'https://chat.sensetime.com/', desc: '商汤的对话大模型。', category: '语言模型', tags: ['商汤', '中文'], detail: '中文理解和行业解决方案见长。' },
  { name: '天工 AI', url: 'https://www.tiangong.cn/', desc: '昆仑万维的 AI 助手，搜索与写作兼顾。', category: '语言模型', tags: ['搜索', '写作'], detail: '做研究类长文和联网检索挺顺手。' },
  { name: '360 智脑', url: 'https://chat.360.com/', desc: '360 的对话模型，安全场景积累深。', category: '语言模型', tags: ['安全', '国内'], detail: '国内老牌厂商，接口和插件生态可用。' },
  { name: '百川大模型', url: 'https://www.baichuan-ai.com/', desc: '百川智能的模型与搜索增强能力。', category: '语言模型', tags: ['搜索增强', '国内'], detail: '医疗和长文档方向有专门优化。' },

  // —— 视频模型 ——
  { name: 'Sora', url: 'https://sora.com/', desc: 'OpenAI 的视频生成模型，物理感出色。', category: '视频模型', icon: '🎞️', tags: ['文生视频', 'OpenAI'], detail: '镜头语言和物体运动一致性在第一梯队。' },
  { name: 'Runway', url: 'https://runwayml.com/', desc: '老牌视频生成平台，Gen 系列持续迭代。', category: '视频模型', tags: ['文生视频', '剪辑'], detail: '除生成外还有视频编辑、抠像等工具链。' },
  { name: 'Pika', url: 'https://pika.art/', desc: '主打趣味特效的视频生成工具。', category: '视频模型', tags: ['特效', '创意'], detail: '做短视频特效和创意片段很快出效果。' },
  { name: '可灵 Kling', url: 'https://klingai.kuaishou.com/', desc: '快手的视频生成模型，中文提示友好。', category: '视频模型', tags: ['快手', '中文'], detail: '运动幅度大、时长长，国内可直接用。' },
  { name: '海螺视频', url: 'https://hailuoai.video/', desc: 'MiniMax 的视频生成模型，画面质感好。', category: '视频模型', tags: ['MiniMax', '质感'], detail: '人物和场景细节表现稳定。' },
  { name: 'Vidu', url: 'https://www.vidu.cn/', desc: '生数科技的视频模型，角色一致性不错。', category: '视频模型', tags: ['一致性', '国内'], detail: '同一角色多镜头保持一致，适合做短片。' },
  { name: '即梦', url: 'https://jimeng.jianying.com/', desc: '字节的视频与图像生成平台。', category: '视频模型', tags: ['字节', '剪辑'], detail: '和剪映生态打通，做完直接进剪辑。' },
  { name: 'Luma Dream Machine', url: 'https://lumalabs.ai/dream-machine', desc: 'Luma 的视频生成，运镜自然。', category: '视频模型', tags: ['运镜', '3D'], detail: '继承 Luma 的 3D 重建能力，空间感好。' },
  { name: 'Google Veo', url: 'https://deepmind.google/models/veo/', desc: 'Google 的视频生成模型，音画同步。', category: '视频模型', tags: ['Google', '音画同步'], detail: '能同时生成环境音和画面。' },
  { name: '通义万相 · 视频', url: 'https://tongyi.aliyun.com/wanxiang/', desc: '阿里的视频生成模型，开源版本可用。', category: '视频模型', tags: ['阿里', '开源'], detail: '有开源权重，可自部署研究。' },
  { name: '混元视频', url: 'https://video.hunyuan.tencent.com/', desc: '腾讯混元的视频生成模型。', category: '视频模型', tags: ['腾讯', '开源'], detail: '开源版本在社区评测里表现不错。' },

  // —— 语音与音乐 ——
  { name: 'ElevenLabs', url: 'https://elevenlabs.io/', desc: '目前最自然的语音合成与克隆平台。', category: '语音与音乐', icon: '🎙️', tags: ['TTS', '克隆'], detail: '多语言情感丰富，做配音和有声内容首选。' },
  { name: 'Suno', url: 'https://suno.com/', desc: '输入歌词或描述生成完整歌曲。', category: '语音与音乐', tags: ['音乐', '生成'], detail: '人声和编曲质量高，几分钟出一首。' },
  { name: 'Udio', url: 'https://www.udio.com/', desc: '音乐生成平台，风格控制细致。', category: '语音与音乐', tags: ['音乐', '风格'], detail: '段落结构和音色控制比同类更细。' },
  { name: 'Fish Audio', url: 'https://fish.audio/', desc: '开源语音合成与声音克隆平台。', category: '语音与音乐', tags: ['开源', '克隆'], detail: '模型可自部署，中文效果好。' },
  { name: 'CosyVoice', url: 'https://github.com/FunAudioLLM/CosyVoice', desc: '阿里开源的语音合成模型。', category: '语音与音乐', tags: ['开源', 'TTS'], detail: '零样本克隆和情感控制都在项目里。' },
  { name: 'Whisper', url: 'https://github.com/openai/whisper', desc: 'OpenAI 开源的语音识别模型。', category: '语音与音乐', tags: ['ASR', '开源'], detail: '多语言转写准确，本地跑也很稳。' },
  { name: 'GPT-SoVITS', url: 'https://github.com/RVC-Boss/GPT-SoVITS', desc: '开源的声音克隆与语音合成项目。', category: '语音与音乐', tags: ['开源', '克隆'], detail: '少量样本就能克隆音色，中文社区活跃。' },
  { name: '讯飞开放平台', url: 'https://www.xfyun.cn/', desc: '科大讯飞的语音识别与合成接口。', category: '语音与音乐', tags: ['国内', 'ASR'], detail: '中文语音技术积累深，接口稳定。' },
  { name: '通义听悟', url: 'https://tingwu.aliyun.com/', desc: '阿里的录音转写与会议纪要工具。', category: '语音与音乐', tags: ['转写', '会议'], detail: '长录音转文字并自动提炼要点。' },
  { name: '火山语音', url: 'https://www.volcengine.com/product/voice', desc: '字节的语音合成与识别服务。', category: '语音与音乐', tags: ['国内', 'TTS'], detail: '音色多，和火山方舟同一账号体系。' },
  { name: 'Murf', url: 'https://murf.ai/', desc: '面向视频配音的语音合成工具。', category: '语音与音乐', tags: ['配音', '商用'], detail: '模板化流程，适合做产品讲解视频。' },

  // —— 图像模型 ——
  { name: 'Black Forest Labs', url: 'https://blackforestlabs.ai/', desc: 'FLUX 模型的开发团队官网。', category: '图像模型', icon: '🖼️', tags: ['FLUX', '开源'], detail: 'FLUX 系列在文字渲染和真实感上领先。' },
  { name: 'ComfyUI', url: 'https://github.com/comfyanonymous/ComfyUI', desc: '节点式图像生成工作流工具。', category: '图像模型', tags: ['工作流', '开源'], detail: '可控性最强，社区工作流可直接复用。' },
  { name: 'Ideogram', url: 'https://ideogram.ai/', desc: '擅长图中渲染文字的图像生成工具。', category: '图像模型', tags: ['文字渲染', '海报'], detail: '做带标题的海报、logo 很合适。' },
  { name: 'Recraft', url: 'https://www.recraft.ai/', desc: '面向设计的矢量与图标生成工具。', category: '图像模型', tags: ['矢量', '设计'], detail: '能直接出 SVG 和风格一致的图标集。' },
  { name: 'Leonardo AI', url: 'https://leonardo.ai/', desc: '带画布与素材库的图像生成平台。', category: '图像模型', tags: ['画布', '游戏素材'], detail: '游戏和概念设计方向的模型很多。' },
  { name: 'Adobe Firefly', url: 'https://firefly.adobe.com/', desc: 'Adobe 的生成式图像工具，商用安全。', category: '图像模型', tags: ['商用', 'PS 集成'], detail: '训练数据版权清晰，可直接在 Photoshop 里用。' },
  { name: 'Krea', url: 'https://www.krea.ai/', desc: '实时生成与图像放大工具。', category: '图像模型', tags: ['实时', '放大'], detail: '边画边出图，放大与修复效果也好。' },
  { name: 'LiblibAI', url: 'https://www.liblib.art/', desc: '国内模型与工作流分享社区。', category: '图像模型', tags: ['社区', '模型'], detail: '中文 LoRA 和工作流资源丰富。' },
  { name: 'SeaArt', url: 'https://www.seaart.ai/', desc: '在线图像生成社区，模型丰富。', category: '图像模型', tags: ['社区', '在线'], detail: '不用本地显卡也能跑各类模型。' },
  { name: 'Stability AI', url: 'https://stability.ai/', desc: 'Stable Diffusion 的开发公司。', category: '图像模型', tags: ['SD', '开源'], detail: '开源生态的源头，新模型持续发布。' },

  // —— 世界模型 ——
  { name: 'World Labs', url: 'https://www.worldlabs.ai/', desc: '李飞飞团队的空间智能与世界模型公司。', category: '世界模型', icon: '🌍', tags: ['空间智能', '3D'], detail: '从单张图片生成可交互的 3D 世界。' },
  { name: 'NVIDIA Cosmos', url: 'https://developer.nvidia.com/cosmos', desc: '英伟达面向机器人的世界基础模型平台。', category: '世界模型', tags: ['机器人', '仿真'], detail: '生成物理合理的视频数据用于训练机器人。' },
  { name: 'Genie', url: 'https://deepmind.google/models/genie/', desc: 'DeepMind 的可交互世界生成模型。', category: '世界模型', tags: ['DeepMind', '交互'], detail: '输入一张图就能生成可操作的 2D/3D 世界。' },
  { name: 'Wayve GAIA', url: 'https://wayve.ai/thinking/gaia-1/', desc: 'Wayve 面向自动驾驶的生成式世界模型。', category: '世界模型', tags: ['自动驾驶', '仿真'], detail: '用真实驾驶数据训练，可生成罕见场景。' },
  { name: 'Meta V-JEPA', url: 'https://ai.meta.com/research/vjepa/', desc: 'Meta 的视频联合嵌入预测架构。', category: '世界模型', tags: ['Meta', '表征学习'], detail: '从视频里学习物理常识的表征模型。' },
  { name: 'Decart', url: 'https://www.decart.ai/', desc: '实时可交互的世界模型创业公司。', category: '世界模型', tags: ['实时', '交互'], detail: '把世界模型做成可以实时玩的体验。' },
  { name: 'Odyssey', url: 'https://odyssey.systems/', desc: '做可交互视频与空间模拟的团队。', category: '世界模型', tags: ['交互视频', '模拟'], detail: '探索把生成式视频变成可操控的环境。' },
  { name: 'SpatialLM', url: 'https://github.com/manycore-research/SpatialLM', desc: '群核科技开源的空间理解模型。', category: '世界模型', tags: ['开源', '空间理解'], detail: '从点云或视频里恢复房间布局和物体位置。' },

  // —— AI 机器人 ——
  { name: 'Figure AI', url: 'https://www.figure.ai/', desc: '通用人形机器人公司，迭代速度快。', category: 'AI 机器人', icon: '🤖', tags: ['人形机器人', '美国'], detail: 'Figure 系列已进工厂做物流分拣测试。' },
  { name: 'Tesla Optimus', url: 'https://www.tesla.com/optimus', desc: '特斯拉的人形机器人项目。', category: 'AI 机器人', tags: ['人形机器人', '特斯拉'], detail: '端到端神经网络驱动，走路步态进展明显。' },
  { name: '1X', url: 'https://www.1x.tech/', desc: '挪威的人形机器人公司，NEO 面向家庭。', category: 'AI 机器人', tags: ['家用', '软体'], detail: '主打家庭场景和安全的软体材料设计。' },
  { name: '宇树科技 Unitree', url: 'https://www.unitree.com/', desc: '国产四足与人形机器人，性价比高。', category: 'AI 机器人', tags: ['四足', '国产'], detail: 'G1/H1 人形机器人价格亲民，开发者生态好。' },
  { name: '智元机器人', url: 'https://www.agibot.com/', desc: '国内通用人形机器人公司，量产推进快。', category: 'AI 机器人', tags: ['人形机器人', '国产'], detail: '远征系列已进入工厂实训。' },
  { name: '波士顿动力', url: 'https://bostondynamics.com/', desc: '机器人界的老牌标杆，Atlas 与 Spot。', category: 'AI 机器人', tags: ['Atlas', 'Spot'], detail: '全电动 Atlas 展示了高难度动作能力。' },
  { name: 'Agility Robotics', url: 'https://agilityrobotics.com/', desc: 'Digit 双足机器人，已在仓库落地。', category: 'AI 机器人', tags: ['物流', '双足'], detail: '在真实仓库里做搬运和上架作业。' },
  { name: 'Sanctuary AI', url: 'https://sanctuary.ai/', desc: '加拿大的人形机器人公司，主打灵巧手。', category: 'AI 机器人', tags: ['灵巧手', '通用'], detail: 'Phoenix 机器人的手部操作能力是卖点。' },
  { name: '傅利叶智能', url: 'https://www.fftai.com/', desc: '上海的康复与通用人形机器人公司。', category: 'AI 机器人', tags: ['康复', '国产'], detail: 'GR 系列人形机器人在多场景展示。' },
  { name: '优必选', url: 'https://www.ubtech.com/', desc: '深圳的人形机器人企业，Walker 系列。', category: 'AI 机器人', tags: ['Walker', '国产'], detail: '已在多家工厂做实训和展示。' },
  { name: '众擎机器人', url: 'https://www.engineai.com/', desc: '深圳的通用人形机器人创业公司。', category: 'AI 机器人', tags: ['人形机器人', '国产'], detail: '产品迭代快，关节电机自研。' },
  { name: '银河通用', url: 'https://www.galbot.com/', desc: '做具身大模型与通用机器人的团队。', category: 'AI 机器人', tags: ['具身大模型', '国产'], detail: '强调大模型驱动的泛化操作能力。' },
  { name: '星动纪元', url: 'https://www.robotera.com/', desc: '清华系的人形机器人创业公司。', category: 'AI 机器人', tags: ['人形机器人', '国产'], detail: '小星系列主打高动态运动能力。' },
  { name: '逐际动力', url: 'https://www.limxdynamics.com/', desc: '深圳的双足与四足机器人公司。', category: 'AI 机器人', tags: ['双足', '国产'], detail: '强化学习驱动的运动控制表现突出。' },
  { name: 'Apptronik', url: 'https://apptronik.com/', desc: '奥斯汀的人形机器人公司，Apollo 面向工业。', category: 'AI 机器人', tags: ['工业', 'Apollo'], detail: '与多家制造企业合作试点。' },

  // —— 具身智能 ——
  { name: 'NVIDIA Isaac Lab', url: 'https://developer.nvidia.com/isaac/lab', desc: '机器人仿真训练框架，GPU 加速。', category: '具身智能', icon: '🦾', tags: ['仿真', '训练'], detail: '强化学习训练机器人策略的主流框架。' },
  { name: 'Habitat', url: 'https://github.com/facebookresearch/habitat-sim', desc: 'Meta 的具身 AI 仿真平台。', category: '具身智能', tags: ['仿真', 'Meta'], detail: '室内导航和操作任务的标准评测环境。' },
  { name: 'ManiSkill', url: 'https://github.com/haosulab/ManiSkill', desc: '面向操作技能的仿真基准。', category: '具身智能', tags: ['基准', '操作'], detail: '任务多、评测统一，适合对比算法。' },
  { name: 'RoboSuite', url: 'https://robosuite.readthedocs.io/', desc: '基于 MuJoCo 的机器人操作仿真框架。', category: '具身智能', tags: ['MuJoCo', '仿真'], detail: '模块化好，做策略学习实验上手快。' },
  { name: 'LeRobot', url: 'https://github.com/huggingface/lerobot', desc: 'Hugging Face 的机器人学习库与数据集。', category: '具身智能', tags: ['开源', '数据集'], detail: '把真机数据和策略训练做成统一流程。' },
  { name: 'Open X-Embodiment', url: 'https://robotics-transformer-x.github.io/', desc: '跨机器人本体的开源数据集与 RT-X 模型。', category: '具身智能', tags: ['数据集', 'RT-X'], detail: '多机构联合采集，是跨本体迁移的重要基线。' },
  { name: 'robomimic', url: 'https://robomimic.github.io/', desc: '机器人模仿学习算法与数据集。', category: '具身智能', tags: ['模仿学习', '基准'], detail: '演示数据加离线算法的标准实验平台。' },
  { name: 'BEHAVIOR-1K', url: 'https://behavior.stanford.edu/', desc: '斯坦福的 1000 个日常任务具身基准。', category: '具身智能', tags: ['基准', '日常任务'], detail: '覆盖真实家庭场景的长序列任务。' },
  { name: 'AI2-THOR', url: 'https://ai2thor.allenai.org/', desc: '可交互的室内 3D 环境。', category: '具身智能', tags: ['环境', '视觉'], detail: '做视觉导航和物体操作实验常用。' },
  { name: 'RoboCasa', url: 'https://robocasa.ai/', desc: '面向厨房场景的大规模机器人仿真环境。', category: '具身智能', tags: ['仿真', '厨房'], detail: '任务和数据生成都围绕日常家务。' },

  // —— 人工智能（综合） ——
  { name: 'OpenAI', url: 'https://openai.com/', desc: 'ChatGPT 与 GPT 系列的官方站点。', category: '人工智能', icon: '🧠', tags: ['前沿实验室', 'GPT'], detail: '研究博客和产品发布都第一时间在这里。' },
  { name: 'Google DeepMind', url: 'https://deepmind.google/', desc: 'Google 的 AI 研究实验室。', category: '人工智能', tags: ['前沿实验室', '研究'], detail: 'AlphaFold、Gemini 等成果的产出地。' },
  { name: 'Google AI 博客', url: 'https://blog.google/technology/ai/', desc: 'Google 的 AI 技术与产品动态。', category: '人工智能', tags: ['博客', '资讯'], detail: '看 Gemini 生态更新和研究成果解读。' },
  { name: 'Meta AI', url: 'https://ai.meta.com/', desc: 'Meta 的 AI 研究与开源模型主页。', category: '人工智能', tags: ['开源', 'Llama'], detail: 'Llama 系列权重和研究成果的发布页。' },
  { name: 'BAIR 博客', url: 'https://bair.berkeley.edu/', desc: '伯克利人工智能实验室的博客。', category: '人工智能', tags: ['学术', '博客'], detail: '文章深入浅出，适合追踪前沿方向。' },
  { name: 'Stanford HAI', url: 'https://hai.stanford.edu/', desc: '斯坦福以人为中心的人工智能研究院。', category: '人工智能', tags: ['学术', '治理'], detail: 'AI Index 报告每年都值得读。' },
  { name: 'MIT CSAIL', url: 'https://www.csail.mit.edu/', desc: '麻省理工计算机与人工智能实验室。', category: '人工智能', tags: ['学术', 'MIT'], detail: '机器人与机器学习方向成果密集。' },
  { name: '北京智源社区', url: 'https://www.baai.ac.cn/', desc: '智源研究院的学术社区与大会。', category: '人工智能', tags: ['国内', '学术'], detail: '悟道模型与具身智能等方向都有专题。' },
  { name: '中国人工智能学会', url: 'https://www.caai.cn/', desc: '国内 AI 学术组织与会议信息。', category: '人工智能', tags: ['国内', '学会'], detail: '会议通知、论文与产业报告。' },
  { name: '动手学深度学习', url: 'https://zh.d2l.ai/', desc: '李沐团队的中文深度学习教材。', category: '人工智能', tags: ['教材', '中文'], detail: '代码和书同步开源，入门最友好的中文资料。' },
  { name: 'fast.ai', url: 'https://www.fast.ai/', desc: '面向实践者的深度学习课程。', category: '人工智能', tags: ['课程', '实践'], detail: '自顶向下的教学方式，先跑通再讲原理。' },
  { name: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/', desc: '吴恩达的 AI 课程与资讯平台。', category: '人工智能', tags: ['课程', '吴恩达'], detail: '短课程覆盖提示工程、Agent 等热门方向。' },
  { name: 'Hugging Face Learn', url: 'https://huggingface.co/learn', desc: 'Hugging Face 的免费 AI 课程。', category: '人工智能', tags: ['课程', '开源'], detail: 'NLP、扩散模型、强化学习都有入门路径。' },
];
