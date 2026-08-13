// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: {
    title: 'Works',
    closeLabel: '返回',
    openLabel: '展开作品',
    hint: '继续下滑',
    awardsLabel: '获奖',
    visitLabel: '访问作品',
    detailPlaceholder: '你的作品介绍',
    phImageLabel: '图片 / 视频',
    phButtonLabel: '跳转按钮',
    countLabel: (n) => `${n} 件作品`,
    sections: [
      {
        id: 'skills',
        no: '01',
        title: '专业技能',
        tagline: 'WebGIS 开发',
        items: [
          { name: '前端基础', meta: 'HTML · CSS · JavaScript' },
          { name: '地图引擎 SDK', meta: 'CesiumJS · Leaflet · Mapbox GL · OpenLayers' },
          { name: '代码与文档工具', meta: 'Git · Typora · Xmind' },
          { name: '地理数据', meta: '空间数据制作 · 发布 · 更新 · 归档' },
        ],
        footer: '善于编写和总结文档，具备实际项目开发经验',
      },
      {
        id: 'engines',
        no: '02',
        title: '地图引擎',
        tagline: 'Cesium 二次开发',
        items: [
          { name: 'CesiumJS', meta: '场景漫游 · 阴影率分析 · 二次开发' },
          { name: 'Leaflet', meta: '二次开发 · 地图应用' },
          { name: 'Mapbox GL', meta: '内核库新功能研发 · 系统测试' },
          { name: 'OpenLayers', meta: '内核库新功能研发 · 维护' },
        ],
        footer: '地图引擎内核库功能设计 · 研发 · 维护 · 系统测试',
      },
      {
        id: 'tools',
        no: '03',
        title: 'GIS 软件',
        tagline: '专业软件操作',
        items: [
          { name: 'ArcGIS', meta: '空间数据处理' },
          { name: 'MapGIS', meta: '国产化 GIS 平台' },
          { name: 'IGServer', meta: 'GIS 服务器运维' },
          { name: '开发者平台', meta: '示例站点编写与维护' },
        ],
        footer: '国产化 GIS 平台的升级改造 · 服务器维护与数据保障',
      },
      {
        id: 'honors',
        no: '04',
        title: '荣誉与职务',
        tagline: 'Beats 选手',
        items: [
          { name: '安徽省 beatbox 大赛冠军', meta: '2018' },
          { name: '中国 beatbox 公开赛季军', meta: '2018' },
          { name: '校 beatbox 协会会长', meta: '担任多项校园职务' },
          { name: '安徽省 beatbox 协会会长', meta: '班级宣传委员' },
        ],
        awards: ['2018 安徽省 beatbox 大赛冠军', '2018 中国 beatbox 公开赛季军'],
      },
    ],
  },
  en: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit site',
    detailPlaceholder: 'Your work description',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Link button',
    countLabel: (n) => `${n} works`,
    sections: [
      {
        id: 'skills',
        no: '01',
        title: 'Core Skills',
        tagline: 'WebGIS Development',
        items: [
          { name: 'Front-end basics', meta: 'HTML · CSS · JavaScript' },
          { name: 'Map engine SDKs', meta: 'CesiumJS · Leaflet · Mapbox GL · OpenLayers' },
          { name: 'Code & docs tools', meta: 'Git · Typora · Xmind' },
          { name: 'Geodata', meta: 'Production · Publishing · Update · Archiving' },
        ],
        footer: 'Good at writing and summarizing documentation, with hands-on project experience',
      },
      {
        id: 'engines',
        no: '02',
        title: 'Map Engines',
        tagline: 'Cesium secondary dev',
        items: [
          { name: 'CesiumJS', meta: 'Scene roaming · Shadow-ratio analysis' },
          { name: 'Leaflet', meta: 'Secondary development · Map apps' },
          { name: 'Mapbox GL', meta: 'Kernel new features · System testing' },
          { name: 'OpenLayers', meta: 'Kernel new features · Maintenance' },
        ],
        footer: 'Map-engine kernel: feature design · development · maintenance · system testing',
      },
      {
        id: 'tools',
        no: '03',
        title: 'GIS Software',
        tagline: 'Professional tools',
        items: [
          { name: 'ArcGIS', meta: 'Spatial data processing' },
          { name: 'MapGIS', meta: 'Locally-made GIS platform' },
          { name: 'IGServer', meta: 'GIS server operations' },
          { name: 'Dev Platform', meta: 'Example site authoring & maintenance' },
        ],
        footer: 'Locally-made GIS platform upgrade · server maintenance & data assurance',
      },
      {
        id: 'honors',
        no: '04',
        title: 'Honors & Roles',
        tagline: 'Beats artist',
        items: [
          { name: 'Anhui Beatbox Champion', meta: '2018' },
          { name: 'China Beatbox Open — 3rd', meta: '2018' },
          { name: 'Campus Beatbox Association President', meta: 'Multiple campus roles' },
          { name: 'Anhui Beatbox Association President', meta: 'Class publicity officer' },
        ],
        awards: ['2018 Anhui Beatbox Champion', '2018 China Beatbox Open 3rd place'],
      },
    ],
  },
}

// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下。
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
export const SECTION_COVERS: Record<string, string> = {
  ad: `${import.meta.env.BASE_URL}works/covers/ad.jpg`,
  maker: `${import.meta.env.BASE_URL}works/covers/maker.jpg`,
  product: `${import.meta.env.BASE_URL}works/covers/product.jpg`,
  graphics: `${import.meta.env.BASE_URL}works/covers/graphics.jpg`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
