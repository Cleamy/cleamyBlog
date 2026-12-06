// 相册数据：手动登记要展示的图片。
// 添加新照片：在这里加一项 { src, title, desc, category }，src 用
// public/img/ 下的相对路径（不带 base 前缀，页面会自动补）。
export interface Photo {
  src: string; // 相对 public/img/ 的路径
  title: string;
  desc: string;
  category: string;
}

export const photos: Photo[] = [
  { src: 'assets/cleamy.jpg', title: 'Cleamy 的头像', desc: '博客主人的一张头像照，用作相册开页第一张。', category: '生活' },
  { src: 'assets/1.png', title: '便签页一', desc: '灵感图：撕页笔记本的纹理特写。', category: '灵感' },
  { src: 'assets/10.png', title: '便签页二', desc: '便利贴墙，手写感的重要素材。', category: '灵感' },
  { src: 'assets/11.png', title: '便签页三', desc: '方格纸底纹，配代码块很好看。', category: '灵感' },
  { src: 'assets/13.png', title: '笔具静物', desc: '钢笔和墨水，静物写生练习。', category: '手账' },
  { src: 'assets/14.png', title: '桌面一角', desc: '电脑、咖啡和便签纸的桌面静物。', category: '手账' },
  { src: 'assets/15.png', title: '咖啡渍', desc: '抹茶拿铁的褐色圆环，很适合做背景纹理。', category: '手账' },
  { src: 'assets/16.png', title: '胶带收藏', desc: '一排纸胶带的封面对照图。', category: '手账' },
  { src: 'assets/1685074637082-03033021-2e2d-4fbb-a74f-0afb51fc7495.png', title: '技术笔记配图一', desc: '软件设计师学习笔记的思维导图。', category: '笔记' },
  { src: 'assets/1685076961406-e231bd41-5363-4450-b54e-a54309c0ca1f.png', title: '技术笔记配图二', desc: '系统架构图的翻拍页。', category: '笔记' },
  { src: 'assets/1685076987965-4eb8a665-addc-4c1c-b5e9-d8be10efe4b0.png', title: '技术笔记配图三', desc: '流程图的截图。', category: '笔记' },
  { src: 'assets/1685077023148-90ee2ff1-8953-4b90-9477-933822d2bfdd.png', title: '技术笔记配图四', desc: '代码片段的截图，红色批注清晰可见。', category: '笔记' },
];
