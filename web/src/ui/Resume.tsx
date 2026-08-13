import { motion } from 'framer-motion'
import { ZooopLogo } from './ZooopLogo'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  {
    id: 'phone',
    label: '电话',
    href: 'tel:173****7856',
  },
  {
    id: 'email',
    label: '邮箱',
    href: 'mailto:192****6348@qq.com',
  },
]

// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'Résumé',
    entries: [
      {
        period: '2021.09 – 2024.06',
        place: 'Hubei University',
        role: 'Cartography & GIS · M.S.',
        groups: [
          {
            heading: 'Contact',
            items: ['Phone: 173****7856', 'Email: 192****6348@qq.com'],
            links: SOCIAL_LINKS,
          },
        ],
      },
      {
        period: '2017.09 – 2021.06',
        place: 'Anhui Agricultural University',
        role: 'Geographic Information Science · B.S.',
      },
      {
        period: '2022.12 – 2024.04',
        place: 'Wuhan Zondy Cyber Co., Ltd.',
        role: 'WebGIS Developer',
        points: [
          'Engine kernel R&D & maintenance for Cesium, Leaflet, Mapbox GL, OpenLayers — new features, detailed design, development, and system testing',
          'Authored and maintained the developer-platform example site; proficient in producing, publishing, and updating geospatial data',
          'Participated in the localization upgrade of the GIS platform, including feature development and base-object interface design & implementation',
        ],
      },
      {
        period: '2022.12 – 2023.12',
        place: 'Locally-Made GIS Platform Upgrade',
        role: 'WebGIS Developer',
        points: [
          'Built a scene-roaming tool on Cesium',
          'Implemented shadow-ratio analysis on Cesium',
          'Authored and maintained the developer-platform example site',
          'Designed and implemented the Geometry base-class interface (pre-research)',
          'Delivered an innovative, self-developed GIS platform supporting multiple project applications',
          'Tech: Cesium & Leaflet secondary development',
        ],
      },
      {
        period: '2022.12 – 2024.03',
        place: 'Locally-Made GIS Server Maintenance',
        role: 'GIS Data & Ops Engineer',
        points: [
          'Produced, published, updated, archived, and maintained geospatial data',
          'Maintained the server daily to guarantee stable data access and API calls',
          'Kept the localized GIS server running to support features, site showcases, and project delivery',
          'Tech: ArcGIS · MapGIS · IGServer',
        ],
      },
    ],
  },
  zh: {
    title: 'Résumé',
    entries: [
      {
        period: '2021.09 – 2024.06',
        place: '湖北大学',
        role: '地图学与地理信息系统 · 研究生',
        groups: [
          {
            heading: '联系方式',
            items: ['电话：173****7856', '邮箱：192****6348@qq.com'],
            links: SOCIAL_LINKS,
          },
        ],
      },
      {
        period: '2017.09 – 2021.06',
        place: '安徽农业大学',
        role: '地理信息科学 · 本科',
      },
      {
        period: '2022.12 – 2024.04',
        place: '武汉中地数码科技有限公司',
        role: 'WebGIS 开发工程师',
        points: [
          '参与 cesium、leaflet、mapboxgl、openlayer 等地图引擎内核库新功能的详细设计、研发、维护、系统测试及相关配套工作',
          '负责开发者平台示例站点的编写和维护，熟悉各种地理数据的制作发布和更新',
          '参与国产化 GIS 平台的升级改造项目，包括各种需求功能的研发、基础对象接口的设计与实现',
        ],
      },
      {
        period: '2022.12 – 2023.12',
        place: '国产化 GIS 平台的升级改造',
        role: 'WebGIS 开发工程师',
        points: [
          '基于 cesium 的场景漫游工具的实现',
          '基于 cesium 的阴影率分析功能的实现',
          '负责开发者平台示例站点的编写和维护',
          'Geometry 几何基类接口预研设计和实现',
          '提供自主创新的国产化 GIS 平台，支持各种项目应用',
          '项目技术：cesium 二次开发、leaflet 二次开发',
        ],
      },
      {
        period: '2022.12 – 2024.03',
        place: '国产化 GIS 服务器的维护',
        role: 'GIS 数据与运维工程师',
        points: [
          '各种空间地理数据的制作、发布、更新、归档和维护',
          '服务器的日常维护，保证数据的稳定访问及调用',
          '运维国产化 GIS 服务器平台，以支撑功能实现、站点展示和项目交付',
          '项目技术：Arcgis、Mapgis、IGServer',
        ],
      },
    ],
  },
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.logo === 'zooop' ? (
      <a
        className="zooop-logo-link"
        href={group.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="ZOOOP"
      >
        <ZooopLogo className="zooop-logo" animated />
      </a>
    ) : group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
