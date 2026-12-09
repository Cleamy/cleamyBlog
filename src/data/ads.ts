/**
 * 全站广告位集中配置 —— 改这一个文件即可全站生效
 *
 * 支持三种变现方式：
 *  1. 图片广告（自营 / 淘宝客 / 联盟图片）：填 image + url，最简单
 *  2. 自定义 HTML 广告（百度联盟 / 360 / 任何给一段代码的平台）：填 html
 *  3. Google AdSense：在 head 配 adsense.client，广告位填 type:'adsense' + slot
 *
 * 想暂停全部广告：把 ads.enabled 设为 false（不用删代码）。
 * 单个广告位不想显示：把该位 enabled 设为 false。
 */

export type AdType = 'image' | 'html' | 'adsense';

export interface AdSlot {
  enabled: boolean;
  type: AdType;
  /** 广告位名称，仅后台识别 */
  name?: string;
  /** 图片广告：图片地址（建议 728×90 横幅 / 300×250 方形） */
  image?: string;
  /** 图片广告：点击跳转地址 */
  url?: string;
  /** 图片广告：替代文字 */
  alt?: string;
  /** 自定义 HTML 广告代码（百度联盟等） */
  html?: string;
  /** AdSense 广告位 ID（data-ad-slot） */
  slot?: string;
  /** AdSense 广告格式 */
  format?: 'auto' | 'horizontal' | 'rectangle' | 'fluid';
  /** 容器宽度样式类：full=通栏 / box=方形卡片 */
  shape?: 'full' | 'box';
}

export const ads = {
  /** 全站广告总开关 */
  enabled: true,

  /** Google AdSense 发布商 ID，形如 ca-pub-xxxxxxxxxxxxxxxx。留空则不加载 AdSense 脚本 */
  adsense: {
    client: '', // TODO: 填入你的 AdSense 发布商 ID，例如 'ca-pub-1234567890123456'
  },

  slots: {
    /** 文章详情页：正文顶部通栏 */
    articleTop: {
      enabled: true,
      type: 'image',
      name: '文章顶部横幅',
      image: '/ads/demo-banner-wide.svg',
      url: '/about',
      alt: '示例广告位 · 728×90 横幅',
      shape: 'full',
    } satisfies AdSlot,

    /** 文章详情页：正文中部（加载到正文段落之间） */
    articleInline: {
      enabled: true,
      type: 'image',
      name: '文中方形广告',
      image: '/ads/demo-banner-box.svg',
      url: '/about',
      alt: '示例广告位 · 300×250 方形',
      shape: 'box',
    } satisfies AdSlot,

    /** 文章详情页：正文底部通栏 */
    articleBottom: {
      enabled: true,
      type: 'image',
      name: '文章底部横幅',
      image: '/ads/demo-banner-wide.svg',
      url: '/about',
      alt: '示例广告位 · 728×90 横幅',
      shape: 'full',
    } satisfies AdSlot,

    /** 文章列表页：卡片流中的横幅 */
    listBanner: {
      enabled: true,
      type: 'image',
      name: '列表页横幅',
      image: '/ads/demo-banner-wide.svg',
      url: '/about',
      alt: '示例广告位 · 列表页横幅',
      shape: 'full',
    } satisfies AdSlot,

    /** 首页：最新笔记区上方的横幅 */
    homeBanner: {
      enabled: true,
      type: 'image',
      name: '首页横幅',
      image: '/ads/demo-banner-wide.svg',
      url: '/about',
      alt: '示例广告位 · 首页横幅',
      shape: 'full',
    } satisfies AdSlot,

    /** 页脚上方：通栏 */
    footerBanner: {
      enabled: true,
      type: 'image',
      name: '页脚横幅',
      image: '/ads/demo-banner-wide.svg',
      url: '/about',
      alt: '示例广告位 · 页脚横幅',
      shape: 'full',
    } satisfies AdSlot,
  } as const,
};

/** 判断某个广告位是否应该渲染 */
export function slotActive(slot: AdSlot | undefined): boolean {
  if (!ads.enabled || !slot || !slot.enabled) return false;
  if (slot.type === 'image') return Boolean(slot.image);
  if (slot.type === 'html') return Boolean(slot.html);
  if (slot.type === 'adsense') return Boolean(ads.adsense.client && slot.slot);
  return false;
}
