# 笔盒导航自检清单（PENCASE-CHECK）

自动已验证（2026-12-06）：
- [x] npm run build 通过
- [x] Esc 收起、单击展开
- [x] 375px 小屏默认收起，无横向滚动
- [x] 11 个导航项全部带 /cleamyBlog/ 前缀，分类齐全
- [x] 打印样式隐藏笔盒（CSS @media print）
- [x] prefers-reduced-motion 下无过渡动画

需人工验证（桌面 Chrome）：
- [ ] 按住把手拖动到四边，松手有 260ms 缓动吸附
- [ ] 拖到角落收起成圆形图标，位置存 localStorage，刷新不丢
- [ ] 吸边后点击空白处收起，Esc 也能收起
- [ ] hover 导航项显示 tooltip；当前页高亮（--color-accent 描边）
- [ ] 拖动中对应边缘出现高亮辅助线
- [ ] 1440px 下笔盒不遮挡正文左栏目录

需人工验证（手机实测）：
- [ ] 触摸拖动可用（touch-action: none）
- [ ] 展开态在手机上不挤压正文

已知限制：
- 旧 Navbar.astro 文件仍在磁盘但未挂载（无引用），需要可删
- 旧导航的语言切换按钮（EN/中）随 Navbar 下线，如需要可在笔盒加回
