# HANDOFF

## 2026-12-31 — FAQ 面包屑对齐

- 已上线 643efe7，Worker bace9e43-dabe-459f-a6b2-e6d01df61242 承载 100% 流量。
- app/faq/faq.css 同步导航宽度及边距，lib/public-page-cache.mjs 更新缓存版本。未改变博客和 FAQ 正文宽度。
- 31 项测试与构建通过，四语 FAQ 均返回 200。1880、1607、1280、761、760、390px 实测面包屑与 Logo 左侧偏差均为 0，桌面正文宽 864px 且居中。
- 无已知遗留问题。后续调整导航时复测 760px 断点。

## 2026-12-31 — 导航高度与方案头图对齐

- 状态：代码 0fb5279 已合入 main，生产 Worker 084871b1-8724-41f6-813f-c5072c1aa3bd 承载 100% 流量。
- 修改：app/globals.css 缩短导航及调整手机菜单高度，components/structured-catalog-pages.js 与 components/solution-asrs.css 让 Material Handling、Picking、Software 共用 ASRS 宽度规则，lib/public-page-cache.mjs 更新缓存版本。
- 验证：31 项测试通过，OpenNext 构建成功。四语 Solutions 总览、四个方案详情和 Contact 共 24 个 URL 均为 200，1880、1280、390px 下导航高 70px，标题与 Logo 左边缘偏差 0px。另查英文首页、Blog、FAQ 导航高度正常。
- 风险及后续：刚发布时两条旧 CSS 请求 404，完整复测未复现。后续发布检查旧资源过渡及移动端菜单。历史 Worker 9ed5e0a8 查询返回 404，实测对照为发布前线上版本 20a8fc12。

## 2026-12-31 — Contact 头图和语言菜单

- 状态：Contact 头图已与 ASRS 风格一致；语言下拉菜单文字恢复可见。Worker `35f0418c-7337-4b13-bbde-0ce618ba1161` 已部署。
- 修改文件：`components/structured-static-pages.js`、`app/globals.css`、`lib/public-page-cache.mjs`。
- 验证：`npm test` 31 项和构建通过；正式站四语 Contact 桌面、手机均为 200，头图分别为 560px、620px，橙色按钮文案已翻译；Software 与 Blog 语言菜单四项可读，无 CSS/JS 404 或横向溢出。
- 未解决问题：无本次改动相关的已知线上问题。
- 下一步：后续修改公共页首时复查四语及手机宽度，发布时同步更新公共 HTML 缓存版本。
- 风险区域：Contact 头图复用 ASRS 样式类，两页共用的 CSS 调整需一起验证。

## 2026-12-31 — 全站深色导航栏

- 状态：公共页和博文页顶部导航已统一为深色参考风格，白色 Coolyne 标志及橙色咨询按钮保持全站一致。Worker `6d05ca3e-d017-4700-a282-bc7b168c4aca` 已部署。
- 修改文件：`components/public-shell.js`、`components/cms-page-shell.jsx`、`public/assets/site-shell.css`、`public/assets/site-shell.js`、`public/assets/site-shell.min.js`、`app/globals.css`、`app/layout.js`、`lib/public-page-cache.mjs`。
- 验证：`npm test` 31 项通过，构建通过；本地四语桌面导航无重叠，公共页和博文页手机菜单可展开；正式站首页、Solutions、Blog、Contact 与法德西 Solutions 普通网址均为 200，白色 logo 加载成功，按钮为 `#ff842b`，CSS/JS 无 404，无横向溢出。
- 未解决问题：无本次导航改动相关的已知线上问题。
- 下一步：后续全站发布继续更新公共页面缓存版本，确认旧 HTML 不引用已删除的 Next 哈希资源。
- 风险区域：共享导航资源位于上级 `public/assets`，构建会同步覆盖工作目录副本；CSS 断点 1280px，修改菜单时需复查四语和博文页。

## 2026-12-31 — 页脚、Software 头图与 Contact 缓存

- 状态：页脚三个社交图标已移到左侧联系方式下方；Software 头图与 ASRS 同高；Contact 的旧缓存样式失效问题已修复。最终 Worker `3fb557e7-78f9-4cd7-8720-2716aa432cc3` 已部署。
- 修改文件：`components/public-shell.js`、`components/cms-page-shell.jsx`、`components/structured-catalog-pages.js`、`components/solution-asrs.css`、`public/assets/site-shell.css`、`public/assets/site-shell.js`、`public/assets/site-shell.min.js`、`app/globals.css`、`app/layout.js`、`lib/public-page-cache.mjs`。
- 验证：`npm test` 31 项通过，构建通过；正式站 Contact、Solutions、ASRS、Software、Blog 在桌面和手机宽度均为 200，CSS/JS 无 404，无横向溢出。ASRS 与 Software 头图桌面 560px、手机 620px；页脚三个社交图标仅在左侧品牌栏显示。
- 未解决问题：无本次修复相关的已知线上问题。
- 下一步：后续发布涉及哈希静态资源时，同步更新 `lib/public-page-cache.mjs` 的缓存版本并检查普通网址的 CSS/JS 响应。
- 风险区域：旧 HTML 边缘缓存可能在新部署后引用已删除的 Next 哈希资源；页脚公共资源需编辑上级 `public/assets` 源文件。

## 2026-12-31 — 页脚社交入口

- 状态：公共页和博文页脚的三个社交图标已置于右侧订阅区下方，Follow Us 已移除。Worker `6b3d1b6c-46ba-42e4-bdaa-174807349abe` 已部署。
- 修改文件：`components/public-shell.js`、`components/cms-page-shell.jsx`、`public/assets/site-shell.css`、`public/assets/site-shell.js`、`app/globals.css`、`app/layout.js`。
- 验证：Solutions 和 Blog 普通及刷新网址为 200，桌面与手机各显示三个图标，表单下方间距为 12px，无横向溢出。
- 未解决问题：无本次页脚改动相关问题。
- 下一步：保持各页脚入口链接与订阅表单一致。
- 风险区域：构建前同步脚本会从上级 `public/assets` 覆盖工作目录的同名资源，后续页脚修改应编辑上级源文件。

## 2026-12-30 — Software 页首

- 状态：Software 与 ASRS、Material Handling、Picking 的页首样式已统一，Worker `6d57a94f-0c51-4bad-8c65-dfe55ad602b3` 已部署。
- 修改文件：`components/structured-catalog-pages.js`、`components/solution-asrs.css`、`lib/public-page-cache.mjs`。
- 验证：正式四语普通网址均为 200，白底面包屑、深蓝遮罩、常规字重标题和橙色按钮生效，手机无横向溢出。
- 未解决问题：无本次页面改动相关问题。
- 下一步：按用户反馈继续调整方案页。
- 风险区域：页首样式在共享 CSS，改动时复查四个方案详情页。

## 2026-12-30 — Material Handling 与 Picking 页首

- 状态：两页已统一常规字重标题、橙色按钮、白底面包屑与深蓝图上遮罩。Worker `6a48e7f7-20ca-4694-a914-60af64939270` 已部署。
- 修改文件：`components/structured-catalog-pages.js`、`components/solution-asrs.css`、`lib/public-page-cache.mjs`。
- 验证：两页正式实时桌面、手机页面返回 200，标题字号与颜色正确且无横向溢出；两条普通网址也已命中新版。Solutions 和 ASRS 两页返回 200，无乱码，用户确认显示正常。
- 未解决问题：无本次页面改动相关问题。
- 下一步：继续按用户反馈调整其余方案页。
- 风险区域：页首样式由共享方案组件及其 CSS 提供，后续改动需核对 ASRS、Material Handling 与 Picking。

## 2026-12-30 — 本轮网站与博文发布

- 状态：Solutions 与 ASRS 联系区已居中；ASRS 首屏已按参考图改为白底面包屑、全宽图片、图上文字、深蓝渐变和橙色主按钮；VDA 5050 博文英、法、德、西四语已发布。最终 Worker `af7f8deb-fd9d-47b8-b983-42060cabb723`。
- 修改文件：`components/solution-overview.css`、`components/solution-asrs.css`、`lib/sanity/content.mjs`、`content/blog/vda-5050-agv-amr-interoperability.md`、三份翻译及封面 WebP；Sanity 四份博文文档与一份图片资源。
- 验证：OpenNext 构建通过；四语博文详情、列表和 sitemap 均为 200，互指 hreflang 与本地化封面正常；两处联系区在桌面/手机居中；ASRS 四语桌面/手机正式实时页的大图与文字边界、图片加载和横向宽度检查通过，四语普通 URL 也已刷新为新版。
- 未解决问题：无本轮发布阻断项。
- 下一步：后续上传新博文时继续同步英、法、德、西四语并核对线上列表、互链及 sitemap。
- 风险区域：Solutions 公共版心变量影响各页面对齐；ASRS 长语种标题需要保留窄屏换行规则；Cloudflare 公共页面缓存刷新可能滞后于 Worker 部署。

## 2026-12-30 — Solutions 与 ASRS 已对齐导航版心

- 状态：两页所有主体区块与顶部导航左右边界一致；代码 674ba12 已进 main，正式 Worker 7251e9e3-3977-4954-93c0-a64962a6eb76 承载 100% 流量。
- 修改文件：`components/solution-overview.css`、`components/solution-asrs.css`。
- 验证：OpenNext 构建通过；本地 1622/1463/1024/760/600/390/320px 的边界相等且无横向溢出，正式四语两页的桌面及手机实时页面均对齐；八个普通 URL 已命中新版并对齐。
- 未解决问题：无本次版式相关问题。
- 下一步：后续正文宽度调整以导航版心变量为准。
- 风险区域：站点变量定义于共享 `site-shell.css`；当前 Cloudflare API 凭据无 Zone 主动清缓存权限。

## 2026-12-30 — Solutions 与 ASRS 主体左右对齐

- 状态：两页正文、联系区及 ASRS 关联入口已统一左右边线；代码 09d71d4 已进 main，正式 Worker 89780f73-134a-4786-ba20-58d184788675 承载 100% 流量。
- 修改文件：`components/solution-asrs.css`、`components/structured-catalog-pages.js`。
- 验证：OpenNext 构建通过；本地 1463/1024/390px 与正式四语桌面/手机页面边界一致，四语普通 URL 已命中新版。
- 未解决问题：无本次版式相关问题。
- 下一步：若调整正文宽度，同步核对 ASRS 关联入口。
- 风险区域：关联入口为共享组件，仅 ASRS 使用专用容器；当前 Cloudflare API 凭据无 Zone 主动清缓存权限，普通 URL 更新仍可能短暂命中旧缓存。

## 2026-12-30 — ASRS 相关入口对齐

- 状态：`components/structured-catalog-pages.js` 和 `components/solution-asrs.css` 已移除 ASRS 可见的 Related Pathways 小标签，使说明与三个链接块桌面居中对齐。提交 1745593 已进 main，正式 Worker 41aa5472-e9f2-49e2-a151-f547f466c4c4 承载 100% 流量；其它页面的相关入口未改。
- 验证：OpenNext 构建通过；本地 1500/1024px 中线差为 0，390px 无横向溢出；四语正式实时和普通 URL 均为新版，三个链接保留。未解决事项：无本次改动相关问题。下一步：继续收集 ASRS 样板反馈后再调整其它方案详情页。风险区域：相关入口为共享组件，ASRS 条件仅按 `/solutions/asrs` 匹配。

## 2026-12-30 — ASRS 详情页版式样板

- 状态：仅 ASRS 详情页改为与 Solutions 总览一致的编辑式白底版式，代码在 `components/structured-catalog-pages.js`、`components/solution-asrs.css` 和四语词典键；提交 3803eec、52666ae 已进 main，正式 Worker e0548440-e080-4b0c-8a20-52f1f3f847e0 承载 100% 流量。其余三个核心方案详情页待按用户反馈逐一调整。
- 验证：OpenNext 构建、31 项测试通过；四语正式实时页的标题、三项场景、视频和联系链接正常，英文图片与播放交互正常，本地四语 320px 无溢出；普通 URL 均已命中新版。未解决事项：无本次改动相关问题。下一步：收集 ASRS 样板反馈后延伸到 Material Handling、Picking、Software。风险区域：场景与接口使用原有外部图片 URL；改动共享方案详情组件时要复查其他详情页。

## 2026-12-30 — Solutions 两张图片显示完整

- 状态：`components/solution-overview.css` 中 Picking 图片靠右取景、Software 图片按原比例展示；提交 392f881 已进 main，正式 Worker f15788ea-e9b4-4be8-8412-fff4ae2b37a6 承载 100% 流量。
- 验证：OpenNext 构建通过；本地桌面/手机主体完整且无横向溢出，四语正式实时和普通 URL 均引用新 CSS，线上原图成功解码。未解决事项：无本次改动相关问题。下一步：更换方案配图时复核各图自身比例。风险区域：Picking 与 Software 的定向覆盖依赖方案分区 ID。

## 2026-12-30 — Solutions 联系区左对齐

- 状态：`components/solution-overview.css` 的联系区容器与上方内容共用左右边距；提交 a26bd13 已进 main，正式 Worker bdd9be02-3dfa-4caf-8622-d2e42804b175 承载 100% 流量。
- 验证：OpenNext 构建通过；本地 1440/1024/390px 及正式页 1024/390px 左边线差为 0，手机无横向溢出；四语实时页返回 200，普通 URL 均已命中新 CSS。未解决事项：无本次改动相关问题。下一步：后续调整版心时同时核对联系区。风险区域：联系区与正文的共同页边距需同步维护。

## 2026-12-30 — Solutions 视频核查

- 状态：按用户最新要求，不添加非原总览页视频。误加的首页 YouTube 视频已通过 c78ede1 撤回，正式 Worker 56e5a471-3588-44bc-91a4-659ddc0cfb78 承载 100% 流量；改版前总览页实际只有 `WarehouseFlowSimulation` 动态演示。
- 验证：OpenNext 构建通过，英、法、德、西普通 `/solutions` 均为 200，右侧数据区及原系统大图存在，视频不存在；英文全新查询参数同样验证。未解决事项：已缓存的英文旧 `?refresh=1` 查询 URL 仍短暂呈现撤回前内容。下一步：如用户提供旧视频的确切链接或截图，再核对来源。风险区域：不要将首页视频误当成原总览视频。

## 2026-12-30 — Solutions 总览仅保留四个方案

- 状态：代码 1a34792 已合入 main，正式 Worker 5851573b-538e-4e21-b7f1-36759fef0b02 承载 100% 流量。仅修改 `components/solution-overview.jsx`，总览目录及分区保留 ASRS、Material Handling、Picking & Fulfillment、Software；两个被移除方案的详情页仍可访问。
- 验证：OpenNext 构建通过；英、法、德、西四语正式实时及普通 URL 均为 4 个目录项与 4 个分区，保留系统大图；手机端无横向溢出，两个独立详情页仍返回 200。普通 URL 旧缓存已刷新为新版 HIT。
- 未解决事项：无本次变更相关问题。下一步：如需调整其它方案入口，修改总览名单后复查四语页面。风险区域：不要误删两个方案独立详情页或其他导航入口。

## 2026-12-30 — Solutions 总览新版已上线

- 状态：代码 10c9282 已合入 main；正式 Worker d96f960c-2ddb-4d2b-85b3-c6593d0cd020 承载 100% 流量。变更在 `components/solution-overview.jsx`、同目录 CSS、`components/structured-catalog-pages.js` 和法/德/西词典；仅重排 `/solutions` 总览，方案详情保留原结构。
- 验证：OpenNext 构建与 31 项测试通过；英、法、德、西四语正式总览实时及普通 URL 均为 200，6 个方案入口、7 张图片、本地化标题与联系按钮正常，手机端无横向溢出。英文普通 URL 旧缓存已刷新。
- 未解决事项：保留的系统大图内嵌英文标注，四语共用原图。下一步：如需本地化图内标注，需制作对应语种图片。风险区域：方案入口将本地六个方案资料与 CMS 卡片合并，调整 CMS 卡片结构时要复查映射。

## 2026-12-29 — 四语 FAQ 博文式排版已上线

- 状态：代码 6157a59 已合入 main，正式 Worker 7d4b0e4f-adf2-489e-a3b7-b5bf5832e304 承载 100% 流量。变更文件：`app/faq/page.js`、`app/faq/faq.css`；沿用博文详情 CSS 的阅读区和联系区样式。
- 验证：OpenNext 构建和 31 项测试通过；本地桌面/手机预览、目录跳转及问答展开正常。正式站英、法、德、西四语 FAQ 实时及普通 URL 均返回 200，6 类 18 问、本地化标题和联系按钮正常，手机端无横向溢出。
- 未解决事项：无本次布局相关问题。下一步：若调整共用博文阅读 CSS，同时复查 FAQ。风险区域：FAQ 联系区和内容宽度依赖 `app/blog/[slug]/blog-detail.css` 的共用类名。

## 2026-12-29 — 博文详情联系区新配色已上线

- 状态：代码 a03b178 已合入 main；正式 Worker c207411c-43e6-48e1-a66c-b65a329451a9 承载 100% 流量。变更文件：`app/blog/[slug]/blog-detail.css`，影响所有语种的博文详情页。
- 验证：OpenNext 构建通过；本地桌面和手机预览通过；正式站英、法、德、西四语详情页的新渐变、文字颜色、按钮文案和链接均正常，手机端无横向溢出。
- 未解决事项：无本次配色变更相关问题。下一步：如需调整具体色值，可直接在共用 CSS 中修改并重新部署。风险区域：该联系区是四语共用组件，后续样式变更需同时核对桌面和手机。

## 2026-12-29 — 四语博文详情页单栏版式已上线

- 代码 0db4902 已合入 main，正式 Worker 8c0c19ae-6246-4790-8670-cadfec210919 承载 100% 流量。变更在 `app/blog/[slug]/page.js`、同目录 CSS、`components/blog-share-button.jsx`、Sanity 相关文章查询及三语词典；所有博文详情共用该模板。
- OpenNext 构建、31 项测试、本地四语及特殊媒体文章检查通过。正式四语 AGV Path Planning 普通及实时 URL、桌面/手机视觉、正文图片、推荐链接、分享复制、canonical 与互指链接均验证通过。旧产品/方案推荐卡片和清单下载入口已按参考版式移除；若业务需恢复，应放在不破坏单栏阅读结构的位置。

## 2026-12-29 — 全站导航 Logo 缩小

- `app/globals.css` 中完整 Logo 桌面宽度改为最多 88px、手机 72px，代码 e52309a 已合入 main；正式 Worker 0fff963b-5230-427c-8c0b-3a697088078d 承载 100% 流量。
- OpenNext 构建通过；本地预览及正式站浏览器实测图片加载成功，桌面/手机尺寸为 88px/72px。四语共 6 个页面样本的实时及普通 URL 均引用新 CSS，旧缓存已刷新。当前无该项遗留问题。

## 2026-12-29 — 全站导航统一透明底完整 Logo

- 最终版本：提交 28e2d07 已合入 main；`components/public-shell.js`、`components/cms-page-shell.jsx`、`components/structured-site.js` 的页头均使用透明底完整 Logo 图，`app/globals.css` 设置桌面及手机尺寸。Worker e4cf1c8e-b8ad-4cc6-a871-32564a2abea8 承载 100% 流量。
- OpenNext 构建、本地 1440px/390px 视觉检查通过。正式站四语共 24 个页面类型样本的绕过缓存及普通 URL 请求均为 200 且页头一致，图片资源返回 200。旧缓存已自动刷新，当前无该项遗留问题。

## 2026-12-29 — 博客列表卡片去除小字

- 代码提交 eb3a6af 已合入 main；`app/blog/page.js` 移除列表卡片的分类、日期和“Read article”，`app/structured-content.css` 清理相关样式，`scripts/check-multilingual.mjs` 改用标题链接检查。Worker 8d23e4d7-c297-403f-8852-bb2a3aeee2c8 承载 100% 流量。
- OpenNext 构建通过。英、法、德、西四语正式博客列表各 91 张卡片，实时及普通 URL 均返回 200，小字元素为 0，标题和图片链接各 91 个；多语博客列表回归检查通过。当前无该项遗留问题。

## 2026-12-29 — 首页页头恢复 coolyne 字样

- 当前正式版 Worker 6d557f68-814c-403f-bdc9-d3501d667610 承载 100% 流量。代码提交 77f6cd0 已合入 main，首页页头显示图标与 `coolyne` 文字，不显示小字。
- 四语首页绕过缓存及普通 URL 均返回 200 且页头符合要求。英文普通 URL 曾命中旧缓存，过期自动刷新后复测为 HIT。

## 2026-12-29 — 首页页头 Logo 去除副标题

- 首页页头仅显示现有图标和 `coolyne` 字样，移除“Warehouse Automation and AGV Systems”小字及首页专用的相关样式。代码提交 621329b 已先推送 main，OpenNext 构建通过，Worker db634e68-e0ea-4687-8348-8bf6b7cc8212 已承载 100% 流量。
- 英、法、德、西四语首页均返回 200，页头小字已消失。英文首页曾短暂返回旧缓存，刷新后普通 URL 再次验证通过。390px 与 1440px 浏览器实测图标成功加载，页头仅显示图标和 `coolyne`。其它页面页头未调整。

## 2026-12-29 — AGV Path Planning 四语博文补充两张路径规划图

- 两张用户提供的 JPG 按原字节归档至 `content/blog/assets/agv-path-planning-mapping-localization.jpg` 和 `content/blog/assets/agv-path-planning-multi-vehicle-routes.jpg`，SHA-256 校对通过，提交 bc6e0ea 已先合入 main。Sanity 上传经 SHA-1 验证，原图分别为 588×442、2922×2247。
- 四语正文在栅格地图和代价地图段落后插入“扫描、建图、定位、规划”示意图，在交叉路口交通资源协调段落后插入多车路线图。两张图片各有英、法、德、西本地化 alt 与图注。原先 44 个正文块完整保留，更新后各 46 个块。封面及分享图、标题、摘要、SEO、发布日期、四个正文链接和四项列表保持原值。四文档修订号保护的原子事务和 sourceRevision 同步、最终精确回读通过。
- 四语详情均返回 200 并核对正文两张图、位置、alt、图注、44 个原文字块、四个链接及 reciprocal hreflang、canonical。英文首次普通 URL 返回旧缓存，显式刷新请求验证后再次复测普通 URL 成功；英、法、德、西四语普通 URL 均已验证图片。两张实际渲染 CDN URL 返回 200 并成功解码（588×442、1200×923）。四语列表各 91 篇，sitemap 496 个 URL 均含对应文章。CMS-only 更新，未重新部署 Worker。

## 2026-12-28 — AGV Path Planning 四语博文发布

- Word 原稿 `AGV_Path_Planning_Coolyne (1).docx` 转为 `content/blog/agv-path-planning.md`，提交 11261e1 先合入 main。通过 Sanity production 将英文正文与法语、德语、西班牙语三种译文成组创建；原有 45 个非空 Word 段落（1 个标题、44 个正文块）、4 项列表、4 个站内链接、1,100 mm 和 1,625 mm 的数据完整保留。三语译文、摘要、SEO、图片文字均已本地化，并更新来源修订号。译文未经独立母语编辑审校。
- 原稿未附图，复用文章提到的注塑车间项目 AGV 搬运场景图（Sanity asset `image-80a58c4b6ed0f6988e58f84bcd42f7e8b8d9129c-1672x941-jpg`）作为封面和分享图，现有 CDN 裁切版返回 200 并解码为 1568×941。后续若收到专门配图，保留四语图片文字及正文引用。
- 发布前目标读取、文档创建/修改及图片 asset 创建 dry-run 通过。标准发布脚本预检通过，提交连接中断后确认四份文档尚未创建，改用同一四文档原子 REST transaction，之后用修订号保护补齐译文的 sourceRevision。四份 CMS 文档内容和源版本读回完全一致。法语 SEO 标题缩短以适应 65 字符页面标题限制，最终 Sanity 回读和生产绕过缓存请求均通过，普通缓存需等待刷新。
- 生产四语详情页均回传 200（西语一次连接重置后经绕过缓存及普通 URL 复查通过），逐块核对 44 段正文、4 个列表项、4 个本地化链接、语言标记、canonical、双向 hreflang、摘要和封面。四语博客列表各 91 篇并包含新译文标题，sitemap 共 496 个 URL，四语新文章均已纳入。四语发布过程中有本机网络连接重置，未改动前端或重新部署 Worker。

## 2026-12-28 — 官网健康修复与 Worker 资源诊断（进行中）

- 12 月 25 日已依次将修复提交 e564c67、e7c00b6、3a2abcf、6e561f3 合入 main 并发布。最后确认正式 Worker 889a9eb1-b4d3-49c0-acaf-766da8129749 承载 100% 流量。31 项测试和 OpenNext 构建通过。
- 四语机床上下料页的失效图片替换为真实 CNC 上下料现场照片，浏览器成功解码。移动端首页延至点击再加载 22.87 MB 机械臂模型，保留桌面自动加载和展示。英文移动端观测初始传输由 24.77 MB 降到约 1.05 MB（约 95.8%），西语约 1.14 MB。移动 LCP 抽样在 3.9–7.7s 波动，仍受网络和服务器响应影响；未取得真实用户 Core Web Vitals。
- 修正 sitemap 的虚假 lastmod（492 个唯一 URL，366 个采用实际 CMS 日期，其余 126 个省略），去除重复 JSON-LD、本地化 FAQ 和首页 schema、四语成功页 noindex、404 导航和语言、图片 alt 与过长 SEO 元数据。四语 AGV 博文配图、列表（每语 90 篇）、两张表格及七个链接复查通过。GPTBot 与显式 Markdown 访问返回 200，法语站内导航正常。
- 稳定性优化包括公共 HTML 与 sitemap 边缘缓存、缓存保留及后台刷新、非功能查询参数归一、Sanity 小型查询缓存及按需读取、单语字典惰性解析、带租约和超时的每 isolate 渲染控制。18 次三并发绕过缓存的同组详情请求由 7 次 1102 降至 0 次；最近一轮 176 页冷请求仍有 4 次异常（3 次 503、1 次 200 语言属性异常）。12 月 28 日先后复测四页，均返回 200，语言、canonical、hreflang、SEO 和结构化数据均通过。两次本机连接重置后再次复测通过，176 页累计逐页验收通过，首次冷请求仍有瞬时异常。
- 12 月 28 日 02:07 UTC 前 24 小时，Cloudflare 共 6,075 次调用，152 次 exceededResources（2.50%）；前一小时内 125 次资源超限集中在 01:09–01:13 UTC。约三天窗口资源超限 499/22,551（2.21%）。错误调用 CPU P50 为 10,000 微秒，内存 P99 约 72.5 MiB，提示 CPU 预算可能为主要瓶颈，须用详细日志确认 exceededCpu/exceededMemory 和触发路径。调用计数包含后台任务，不能直接当作用户 503 比例。
- 用户已授权临时开启 25% Worker 调用日志。配置提交 64605fa 已推送 main。Wrangler 重新部署连接失败后，通过 Cloudflare Worker script-settings API PATCH 成功启用日志并回读确认 25% 持久化采样。已部署的应用代码不需重新上传。现有令牌查询 Observability API 返回 HTTP 403（10104/no_access_to_workers_observability），需补充 Workers Observability Read 权限以采集错误。控制台浏览器连接超时。尚未确认账户套餐 CPU 限额，不应擅自变更收费套餐。详见 docs/SITE_AUDIT_2026-12-25.md。

## 2026-12-25 — 官网全面复查（修复前记录）

- 复查正式 Worker 1c60d8ca，sitemap.xml 含 492 个唯一 URL。实际抓取 176 页（四语各 44），全部 200，规范化后语言、canonical、hreflang 无冲突。246/247 个图片 URL 及 4 个下载/视频链接可访问，机床上下料方案四语页同一张 warehouse-network-1.webp 确认 404。Edge 抽样正常页面无横向溢出，联系接口拒绝空 JSON，四语咨询 API 响应正常。
- 发现 Cloudflare 24 小时 1,016/16,627 次资源超限、最新小时段 200/1,016 次（包含全部请求类型），移动首页本机观察传输 24.77 MB、LCP 8.23s；402/492 个 sitemap lastmod 随生成时间变化；schema 有重复输出且三语 FAQ 和首页部分 URL 未本地化；询盘成功页仍允许索引，404 仅英文且无返回导航。
- 明细、优先级、验证依据及限制见 docs/SITE_AUDIT_2026-12-25.md。当前仅完成审计，待修复网站问题；未更改前端或部署 Worker。

## 2026-12-25 — AGV Payload 四语博文配图更新

- 三张用户提供的 JPG 原图按 SHA 校验归档至 content/blog/assets，提交 b288462 已合入 main。1600×900 仓库叉车 AGV 图 agv-payload-warehouse-forklift-cover.jpg 用作四语详情、列表和分享封面。
- agv-payload-rack-transport.jpg 插入移动货架搬运段落之后，agv-payload-center-of-gravity.jpg 插入载荷重心与稳定性段落之后。四语 Sanity 正文各新增两张 imageWithAlt 图块，均有本地化替代文本和图注。原 56 个正文块、标题、摘要、发布日期、表格和链接完整保留。同步更新三种译文的 sourceRevision 并验证四份文档回读。
- 生产站四语详情、列表、站点地图均返回 200；缓存刷新后均显示新封面及两张正文图，分享图片、canonical、hreflang、两张表格和 7 个正文链接校验通过。每种语言仍为 90 篇文章。Edge 英文桌面 1440px 和四语手机 390px 均成功解码三张图，页面无横向溢出。后续重导正文须保留三张新图片引用。

## 2026-12-25 — AGV Payload 四语新博文已发布

- 英文 Word 原稿已转为 content/blog/agv-payload.md，提交 421d698 已合入远程 main。随后通过 scripts/publish-localized-articles.mjs 将英文源文和法、德、西三种译文成组发布至 Sanity production，复核翻译源版本及发布回读。
- 四语正文完整保留 56 个内容块（54 个文本块、两张表格分别含 6、4 行数据）、7 个站内链接及全部数字和单位。标题、摘要、SEO 及分享图片替代文本已本地化，站内链接按页面语言输出。Word 无配图，采用已有重载 AGV 案例的托盘搬运图片作为封面和分享图。译文由本次发布流程逐段翻译和校验，未经独立母语编辑审校。
- 生产站 /blog/agv-payload、/fr/blog/agv-payload、/de/blog/agv-payload、/es/blog/agv-payload 均返回 HTTP 200。逐块比对正文、表格、7 个链接、SEO、封面、各语言 canonical 和互指 hreflang 全部通过；四语博客列表均含新文章，sitemap.xml 含四语 URL，每种语言均为 90 篇文章。
- Edge 实测英文桌面 1440px、英法德西四语手机 390px 封面均成功加载，页面无横向溢出，较宽表格可在容器内横向滚动。本次为 CMS 内容发布，无前端修改或 Worker 重新部署。后续更新此文须同步四种语言和封面引用。

## 2026-12-25 — 法语、德语、西班牙语补齐与四语新博文发布规则

- 来源提交 150587b、5a1acb4、d0ac868 已进入 main；Cloudflare Worker 1c60d8ca-3d49-43b5-90a9-6b075a76e127 承载 100% 流量。历史比较版本 9ed5e0a8 查询返回 404，使用本次修复前生产审计与上线复测作对照。
- 修正西语显示邮箱，三语联系页一致显示并链接 sales@robotlyne.com。修正三语共 42 个英文搜索标题。案例路由、页级翻译字典和结构化数据已补齐，六个项目均有三语详情入口。30 个案例列表、分类和详情页与英文比较未检出原样复用的长段落。
- Sanity 新增 237 个 postTranslation，合计每种语言 89 篇。两篇此前仅来自本地正文的英文文章迁入 Sanity 以建立翻译引用。已核对源版本、媒体及表格结构，所有 356 个文章网址经首次抓取或逐个复测均返回 200，正文、语言、canonical 和互相指向的 hreflang 符合预期。四语博客列表和站点地图各 89 篇，无英文回退卡片。译文含机器翻译和关键段落、数字及完整性校验，未进行逐篇母语人工审校。
- 并发验收期间出现 Cloudflare 1102 资源超限。详情页相关文章查询的实测 JSON 由 234261 降至 702 字节，原文字段仅在媒体或规格卡定位时按需查询，翻译路由索引减量。23 项测试与 OpenNext 构建通过，产品规格卡、视频、表格和正文图片抽样通过。优化后本轮仍有 5 个页面需单独重试，12 月 25 日全部通过。12 小时监控有 9801 次 successful invocation 与 94 次 exceededResources，仍需关注突发访问下的 Worker 资源余量。
- 用户明确要求以后每篇官方新博文须同时发布英文、法文、德文和西班牙文。新增 scripts/publish-localized-articles.mjs 验证三种译文结构、原文及引用，并按文章成组发布。普通 Markdown 导入禁止直接新建仅英文文章；参见 docs/MULTILINGUAL.md。完成发布前核验四个详情页、列表、canonical、双向 hreflang 和 sitemap。

## 2026-12-23 — 工业机器人系统博文更新 CNC 上下料实拍图

- 图片源文件已归档到 content/blog/assets，提交 e791c5d 已进入 main。Sanity 正式文章 /blog/industrial-robotic-systems-vs-automation-systems 使用 industrial-robotic-systems-cnc-loading.webp 作为封面和分享图，正文在加工件取放和转运交接段落后各插入一张现场图。既有 36 个正文块与发布日期完整保留。
- 已核验文章页、博客列表、分享图和站点地图。Edge 1440px 与 390px 均可加载三张图，页面无横向溢出。后续重导正文时需保留两张 Sanity 图块及新的封面引用。

## 2026-12-23 — 工业机器人系统与工业自动化系统英文博文已发布

- Word 原稿转为 content/blog/industrial-robotic-systems-vs-automation-systems.md。原稿提交 d2e945b 已进入 main，随后发布至 Sanity production。发布保留 36 个正文块、6 行对比数据及 5 个站内链接，原稿中的 SEO 附录已录入对应字段。
- 原稿无图片，复用文中 CNC 上下料案例的 Sanity 图片作为封面及分享图。详情页、博客列表和站点地图均返回 200，列表及站点地图已包含文章链接。已检查 canonical、摘要、封面及表格，Edge 1440px 与 390px 下页面无横向溢出，手机端表格可在容器内横向查看。
- 本次通过 CMS 发布英文内容。后续若重导正文，保留对比表、原有链接、文章摘要及关联的 Sanity 封面。

## 2026-12-21 — WMS 博文更换封面并补充设备布局图

- 7583242 已先推送到 main。Sanity 正式文章 /blog/wms-integration-with-robotics-and-automation 使用 content/blog/assets/wms-integration-cover.webp 作为封面及分享图，白底横版保留原图全部像素。content/blog/assets/wms-integration-equipment.jpg 插入第二个 H2 下方、AGV/AMR 小节之前。原有 60 个正文块均保留。
- 详情页、列表及站点地图返回 200。已核对分享图、列表封面和正文位置。Edge 1440、390 像素下封面完整，820 像素下详情页现有 260px 高度上限和 object-fit 覆盖模式裁去封面上下部分。正文图完整。本次只更新内容，未部署前端。

## 2026-12-21 — WMS 与仓储机器人集成英文博文已发布

- 原稿已转为 content/blog/wms-integration-with-robotics-and-automation.md，提交 272e939 推送到 main 后发布到 Sanity production。原稿无图，封面和分享图复用 public/assets/images/g2p-guide-mobile-robot-system.webp。未修改前端或重新部署 Worker。
- https://www.coolyne.com/blog/wms-integration-with-robotics-and-automation、博文列表和站点地图均返回 200，后两者均包含新链接。Edge 1440 和 390 像素下核对全文、8 行评估表、10 个站内链接、封面与 canonical，页面无横向溢出。原稿中的 4 个列表项已保留，SEO 附录未进入正文。

## 补记 2026-12-16 — 仓库自动化集成英文博文

- 9729b40 包含 content/blog/warehouse-automation-integration.md、生成的 AGV 与输送线交接示意封面和 scripts/publish-warehouse-automation-integration.mjs。Sanity 已发布 /blog/warehouse-automation-integration，发布时验证了桌面与移动页面、3 张表格、6 个链接、博文列表与站点地图。

## 2026-12-17 — 四语首页机械臂关节修正与加载优化已上线

- 481d3f1 合入 main 6972831 后发布 40ebd3d4-5cb2-45dc-b912-c0199a6d9e47。关节修正 5f091d9 合入 main 7569fca 并推送后构建。Cloudflare huizong-automation-site-next 版本 bf49f77a-6c65-4db4-9983-e3f4e208f14c 已承载 100% 流量。
- app/layout.js、HeroRobot.jsx、lib/home-robot-assets.js 在首页并行预载模型、HDR、解码器与浏览组件。public-shell.js、inline-icon.js、structured-static-pages.js 使用内联图标、小图标、picking-home.webp 与 dual-roller-home-1080.webp，延迟加载下方品牌图。
- scripts/prepare-home-robot.mjs 在源模型哈希匹配时仅对工作副本中第 12 号网格的关节盖材质移除遮蔽贴图、设粗糙度 0.4。GLB 版本 20261217a。相较上个完整版本，22,810,004 字节二进制区完全一致，51 个网格和 69 个节点全部保留。实验减面版未发布。更换源模型后要重新定位材质。
- 23 项测试通过，OpenNext 构建成功，仍有一条 fetch-cache JSON 警告。英德法西四语首页及入口共 32 页语言匹配，sitemap.xml 含四个首页。线上 GLB、HDR、海报哈希均与构建一致。Chrome 桌面三角度复核关节黑纹已消失，德语桌面滚轮在加载优化版通过，最终版法语手机模拟 320/375/390px 滑动及方案图片通过。未测真机 Safari。
- 桌面 Chrome 观测传输量约 27.46 → 24.54 MB，GLB 单次请求约 22.87 MB。优化前英语冷启动一次 10.63 秒，首次发布后一次 28.99 秒。最终版英语桌面 12.55 秒、法语模拟手机 10.64 秒模型就绪。网络波动大，尚未证明稳定提速。后续优先测首字节与模型传输，避免继续减面。

## 2026-12-16 — 四语首页滚轮运镜已上线

- 预览分支 preview/coolyne-scroll-tour-1216 的 501ff2a、b6d86ad 已合并，main 0d2558f 已推送并构建。Cloudflare 版本 66909dd0-019e-476a-8914-be6c879ada1a 承载 100% 流量。
- HeroRobot.jsx、home-studio.css、structured-static-pages.js 上线四段滚轮镜头、机器人详情与四张可点击方案图，保留手机正常滑动及海报回退。lib/i18n/de.json、es.json、fr.json 更新行业用语，middleware.js 在本机开发环境二次重写时保留语言，不改变生产路由。
- 23 项测试通过，OpenNext 完成构建，仍有一条 fetch-cache JSON 警告。正式站 /、/de、/fr、/es 和各自 7 个去重目标均可访问，32 页语言正确。sitemap.xml 返回 200，含四个首页。Chrome 四语桌面实测前后滚动、分段、跳过、方案图片和链接。手机 320/375/390px 模拟验证两列方案和正常滚动，未做真机 Safari 验证。
- 首屏 GLB 约 22.9 MB。并发冷启动部分浏览器 60 秒超时，单独复测均通过；德语桌面、英语手机各约 10.5 秒就绪。建议后续优化模型传输与解码，并复核低速网络体验。

## 2026-12-16 — 首页滚轮运镜及方案入口，本地预览

- 分支 preview/coolyne-scroll-tour-1216 基于 c1f4f1f。预览 http://127.0.0.1:4326/，没有合入 main 或部署。线上仍为手机页脚修复版。
- HeroRobot.jsx、home-studio.css、structured-static-pages.js 复用原始首屏模型和补光。鼠标精细指针、视口至少 1101×580 且未开启减少动态效果时，在模型就绪后按原生滚动进度运行整机、机械臂、底盘、整机四段镜头。支持跳过、正反向滚动和分段点击。手机保持原有滑动，四张方案图均可跳转。
- 英文版 Chrome 本地验证正反向滚轮、按钮、拖动、重播、跳过、减少动态效果、无模型备用图、横向边界及手机两列；23 项测试通过。官网产品、方案及联系共 7 个目标返回 200。
- 限制及下一步：本地 Next 开发服务的 /de、/fr、/es 返回英文，多语言版排版尚未验收。确认视觉后再按项目流程提交到远程、合入、构建并上线。独立三维仓库演示不在本轮预览内。

## 2026-12-16 — 手机页脚与仓储流程适配已上线

- 修复分支 fix/coolyne-mobile-flow-footer-1216 提交 7e5827d，合入 main 的 11d8888 已推送。Cloudflare Worker huizong-automation-site-next 版本 44a4a489-c721-496a-ad06-691100823140 承载 100% 流量。
- public/assets/site-shell.css 和 next-migration/app/globals.css 修复订阅区强占第 5 列导致的裁切与空白，更新 CSS 版本。手机端两列导航，品牌和订阅区通栏。components/WarehouseFlowSimulation.jsx 在宽度不超过 1100px 时使用纵向五步，点按锁定，再点释放。宽屏保留路线动画，尊重减少动态效果偏好。
- 23 项测试及 OpenNext 构建通过。构建有既有 fetch-cache JSON 解析警告，未阻止生成 54 个静态页面。首页、CSS、sitemap.xml 均返回 200，线上 CSS 与构建文件哈希一致。
- Chrome 模拟 320 至 1440px 共 18 种宽度，检查页脚边界、连线、触摸及键盘交互。390px 下页面高度从 24910 降至 23747px。另查 /solutions、/blog、/contact 手机页脚没有溢出。未提交表单，未做真机 Safari 验证。后续回归关注多语言长文本及横屏。

## 2026-12-16 — Coolyne 首屏二次提亮及底座修复已上线

- 8830334 经 preview/coolyne-hero-1216 合入 main 并推送（2a8ffe9）。Cloudflare Worker huizong-automation-site-next 版本 eb637656-a9a9-4c82-8bec-8214dcdbb004 已承载 100% 流量。
- HeroRobot.jsx 和 structured-static-pages.js 使用新补光 cmr-studio-fill.hdr、更新的 cmr-studio-start.webp 及版本化模型。起止曝光改为 1.12 和 1.31。
- sync-legacy-public.mjs 调用 prepare-home-robot.mjs，仅在构建副本修正底座遮蔽贴图、顶点色和反射粗糙度。原始 GLB 未改，51 个网格、69 个节点及原有几何缓冲一致。
- 23 项测试与 OpenNext 构建通过。线上首页与 sitemap.xml 均返回 200，站点地图含首页。GLB、HDR 与加载图哈希和构建产物一致。Chrome 1440×900 和 390×844 检查通过，已验证重播、暂停、拖动及减少动态效果。正面同角度特写确认三角形暗斑已消除，护边反射平顺。
- 放大时黑色开孔仍有少量棱角。网页 GLB 从约 20.9 MB 增至 22.9 MB，慢网先显示海报。后续替换源模型时需复核脚本中的模型哈希及底座范围。

## 2026-12-16 — Coolyne 首屏已上线

- 本地分支 preview/coolyne-hero-1216，基于 9729b40。历史 Worker 9ed5e0a8 的查找此前返回 404，预览以首页实拍截图与本地代码为依据。
- 修改 structured-static-pages.js，增加 HeroRobot.jsx、home-studio.css、cmr-studio.hdr 和 cmr-studio-start.webp。沿用现有 GLB，镜头运行 6.2 秒，起始曝光 0.94，结束曝光 1.17，增加环境补光并更新加载海报。模型保持固定姿态。
- 本地 Next.js 首屏编译通过，Chrome 1440×900、390×844 已检查。已验证重播、暂停、拖动、减少动态效果和隐私提示布局，首页轮播的 3 项测试通过。
- 已获确认。daf9428 已推送到 main，23 项测试和 OpenNext 构建通过，Cloudflare 版本 792c4d5d-cc56-4257-8633-eb67086e15de 承载 100% 流量。线上首页与站点地图返回 200，HDR 和海报哈希一致。已验证 1440px 和 390px 页面及重播、暂停、拖动、减少动态效果，结束曝光 1.17。原模型约 20.9 MB，慢速网络加载时先显示同角度海报。

## 2026-12-14 - Wide input voltage article figures

- Four figures are live in `/blog/wide-input-voltage-agv-amr`. Source images and publishing script are in `da76945`.
- Checked the 55 Sanity body blocks, original cover, all four figures on desktop and mobile, three tables, and sitemap inclusion. Preserve the image blocks if reimporting the article.

## 2026-12-14 - Wide input voltage for AGVs and AMRs

- The article and illustrated cover are live at `/blog/wide-input-voltage-agv-amr`. The source, cover and publish script reached main in `e04f530`.
- Checked the Sanity readback, public page and image at 1440px and 390px, blog index, sitemap, sharing metadata, three tables and all six original links.
- Keep the four clickable product links under the vehicle comparison table when editing the post. The source document has no image. The cover illustrates an AGV open for service.

## 2026-12-09 - AGV wireless charging article figures

- Status: both supplied figures are live in `/blog/agv-wireless-charging` beside the working-principle and dedicated-station sections.
- Changed files: `content/blog/assets/agv-wireless-charging-diagram.webp`, `content/blog/assets/agv-wireless-charging-station.webp`, `scripts/add-agv-wireless-charging-images.mjs`, WORK_LOG, HANDOFF and project-progress. Source `00449aa` preceded the CMS write.
- Verified: CMS preflight and readback, 55 body blocks with the 53 originals intact, unchanged cover and metadata, public article 200, loaded figures and two tables at 1440px and 390px, no horizontal overflow.
- Unresolved: none. Next: preserve both Sanity image blocks on later article edits. Risk: a full Markdown reimport could replace these blocks.

## 2026-12-09 - AGV wireless charging article

- Status: the English article is live at `/blog/agv-wireless-charging` with an illustrative cover, two tables and seven source links.
- Changed files: `content/blog/agv-wireless-charging.md`, `content/blog/assets/agv-wireless-charging-cover.webp`, `scripts/set-agv-wireless-charging-cover.mjs`, WORK_LOG, HANDOFF and project-progress. Source commits `23b6031` and `8f441d4` preceded CMS publication.
- Verified: Sanity preflight and cover readback, article/index/sitemap 200, cover and tables at 1440px and 390px, no horizontal overflow.
- Unresolved: none. Next: preserve the Sanity cover on article reimports. Risk: cover is illustrative rather than a photograph of a Coolyne installation.

## 2026-12-08 - Outdoor AGV article photos

- Status: two supplied photos are live in `/blog/outdoor-agv` beside the relevant forklift and industrial transport sections.
- Changed files: `content/blog/assets/outdoor-agv-forklift.webp`, `content/blog/assets/outdoor-agv-industrial-transport.webp`, `scripts/add-outdoor-agv-images.mjs`, WORK_LOG, HANDOFF and project-progress. Source `4bc1eb8` preceded the Sanity write.
- Verified: CMS preflight and readback, 102 body blocks with the 100 originals intact, unchanged cover and metadata, public article 200, both images decoded at 1440px and 390px, table retained, no horizontal overflow.
- Unresolved: none. Next: preserve both Sanity image blocks on later article edits.
- Risk: a full Markdown reimport could replace the image blocks; reinsert them if reimporting the source text.

## 2026-12-08 - Outdoor AGV article

- Status: the English article is live at `/blog/outdoor-agv` with an illustrative cover, comparison table and 11 original links.
- Changed files: `content/blog/outdoor-agv.md`, `content/blog/assets/outdoor-agv-cover.webp`, `scripts/set-outdoor-agv-cover.mjs`, WORK_LOG, HANDOFF and project-progress. Source `daa8f6a` was pushed before the Sanity write.
- Verified: CMS write preflight, article/cover readback, public article/index/sitemap 200, loaded cover on desktop/mobile, table rendering, and no horizontal overflow. No frontend deployment was needed.
- Unresolved: none. Next: preserve the Sanity cover when editing or reimporting this article.
- Risk: the cover is an illustrative image, not a photograph of a Coolyne installation.

## 2026-12-05 - Localized blog card titles and excerpts

- Status: all 84 blog cards show titles and excerpts in French, German or Spanish when that language is selected. Cards for 74 pending articles per language identify and link to the English original.
- Changed files: `app/blog/page.js`, the three locale dictionaries, `scripts/check-multilingual.mjs` and `docs/MULTILINGUAL.md`.
- Verified: 23 tests, OpenNext build, eight production viewport/language combinations, sampled article links and sitemap. Source `4e153bc` preceded deployed Worker `6f87c9e0-8ff4-4bec-927e-01669c134c1a`. Evidence is in `ceshistitch/outputs/localized-blog-card-copy`.
- Next: add dictionary entries for new or revised English article titles and excerpts until full translations are published. Publish full translations in Sanity when available.
- Risk: the configured historic Worker comparison version is unavailable from the Cloudflare API. Verify current behavior directly in production.

## 2026-12-04 - Complete localized blog indexes

- Status: English, French, German and Spanish blog indexes show the same article catalog on load. Published translations take precedence and other cards link to the English original with a localized language label.
- Changed files: `app/blog/page.js`, `lib/sanity/content.mjs`, `app/layout.js`, `public/assets/site-motion.js`, the French, German and Spanish dictionaries, `scripts/check-multilingual.mjs`, and documentation.
- Verified: 23 tests, the OpenNext build, catalog equality and ordering, and eight production browser checks. Each list contained 84 articles. Each non-English list had 10 local translations and 74 English links. The sitemap and sampled article links returned 200.
- Release: catalog source `a93b595` preceded Worker `a2128483-7980-49f6-a08f-e7afcda4fb18`. The reveal-animation fix `c518175` preceded active Worker `440d9c67-cc83-4745-bd2e-af8d0c15a310` at 100%. Evidence is in `ceshistitch/outputs/multilingual-blog-index`.
- Next: publish new `postTranslation` documents as translations become ready. The catalog selects them automatically.
- Risk: localized article URLs and sitemap alternates still correspond to published translations.

## 2026-12-04 - Forklift AI article inline image

- Status: the supplied autonomous-forklift warehouse image is live in `/blog/will-forklift-drivers-be-replaced-by-ai`, immediately after the opening pallet-handling paragraph.
- Changed files: `content/blog/assets/forklift-ai-pallet-transport.webp`, `scripts/add-forklift-ai-image.mjs`, WORK_LOG, HANDOFF and project-progress. Source commit `956d100` preceded the Sanity write.
- Verified: preflight checks, uploaded asset checksum, 65 body blocks with the original 64 intact, unchanged cover and metadata, public article/index/sitemap/CDN 200, and loaded image at 1440px and 390px without overflow.
- Unresolved: none. Next: preserve the image block when editing or reimporting the article.
- Risk: the local Markdown text does not include the Sanity-only inline image; a full text reimport could replace it. No frontend deployment was needed.

## 2026-12-04 - Forklift drivers and AI article

- Status: the English article is live at `/blog/will-forklift-drivers-be-replaced-by-ai` with an illustrative cover.
- Changed files: `content/blog/will-forklift-drivers-be-replaced-by-ai.md`, `lib/blog-detail-editorial-copy.mjs`, WORK_LOG, HANDOFF and project-progress. Evidence is in `ceshistitch/outputs/forklift-ai-blog`.
- Verified: CMS readback, source links and employment table, public article/index/sitemap 200, index and sitemap inclusion, loaded cover, and corrected introduction. Source commits `7a32981` and `19549a6` preceded Worker `fd26e55f-d2eb-4534-ae36-5967c0a49fcc`.
- Unresolved: none for this publication. Next: preserve the Sanity cover and table on later article edits.
- Risk: the cover is illustrative rather than a photograph of a Coolyne installation. A text-only reimport could replace the article body; retain the existing Sanity fields.

## 2026-12-03 - Automatic replenishment cover

- Status: the fourth supplied image, the pallet-carrying AGV beside picking shelves, is live as the article and sharing cover at `/blog/automatic-replenishment`.
- Changed files: `scripts/set-automatic-replenishment-cover.mjs`, WORK_LOG, HANDOFF and project-progress. Source commits `d492ad1` and `9f94e15` reached main before final verification. Evidence is in `ceshistitch/outputs/automatic-replenishment-images`.
- Verified: Sanity readback preserves all 115 body blocks and the publication date; heroImage and seo.ogImage reference the selected asset. Public article and sitemap return 200. Desktop/mobile cover loads without overflow; the blog-index card shows the selected image.
- Unresolved: none for the cover change. No frontend deployment was needed.
- Next: retain the selected cover and four inline images on later edits.
- Risk: the selected image is an illustration supplied by the user and remains unchanged.

## 2026-12-03 - Automatic replenishment inline images

- Status: four supplied figures are live in `/blog/automatic-replenishment` at the relevant system, equipment, storage and AGV transport sections.
- Changed files: `scripts/add-automatic-replenishment-images.mjs`, WORK_LOG, HANDOFF and project-progress. Source commit `2dbee43` preceded the CMS update; evidence is in `ceshistitch/outputs/automatic-replenishment-images`.
- Verified: Sanity preflight, four asset uploads, revision-guarded readback, 115 body blocks, unchanged original 111 blocks and cover, public article/sitemap 200, and loaded images at 1440px and 390px without overflow.
- Unresolved: none for the requested upload. No frontend deployment was needed.
- Next: preserve all four `imageWithAlt` blocks on later text edits.
- Risk: the supplied blue-bin photo contains a visible equipment-maker mark and the supplied overview diagram retains its original labels; these files were published as supplied.

## 2026-12-02 - Homepage copy and case links

- Status: the corrected homepage is live in English, French, German, and Spanish.
- Changed files: `components/structured-static-pages.js`, three locale dictionaries, homepage page keys, and release documentation.
- Verified: all 23 tests and the OpenNext build passed. Eight public browser checks verified the updated copy, three case destinations, loaded photos and viewport fit. Source `3519114` preceded Worker `f58d3f9a-a927-4581-b2cb-e64289f78f9c`.
- Notes: the mini-load project and electronics logistics article link to their existing English pages. The material-handling category retains the visitor's locale where available.
- Next: keep homepage performance claims tied to documented equipment or project results.
- Risk: the forklift case card represents an application and links to a category. The electronics card describes a design case. Evidence is in `ceshistitch/outputs/coolyne-homepage-copy-corrections`.

## 2026-12-02 - Automatic replenishment article

- Status: the supplied English article and illustrative cover are live at `/blog/automatic-replenishment` in Sanity.
- Changed files: `content/blog/automatic-replenishment.md` was pushed earlier as `f43782a`; this release updates WORK_LOG, HANDOFF and project-progress. Cover/evidence: `ceshistitch/outputs/automatic-replenishment`.
- Verified: 112 source paragraphs map to the H1 plus 111 body blocks. Sanity write checks and readback passed. Article, blog index, sitemap and CDN cover return 200. Canonical, indexability, sharing image, desktop and mobile rendering pass.
- Unresolved: none for publication. No frontend deployment was required.
- Next: retain the cover and internal links when editing this article.
- Risk: a text-only reimport can replace later body additions; preserve the existing Sanity image and metadata fields.

## 2026-11-30 - Dual Roller Lift Robot product card

- Status: the product overview card now shows a larger robot image.
- Changed files: `components/structured-catalog-pages.js` and release documentation.
- Verified: the existing 23 tests and OpenNext build passed. Public checks measured a 17% increase at 390px and a 30% increase at 768px and 1536px. The full robot fits, the image panel retains its dimensions, and the detail link returns 200.
- Release: source `4c044dc` reached main before Worker `3a5747e5-7561-4900-8411-1d0a10037e1b`.
- Unresolved: none for the card. Evidence is in `ceshistitch/outputs/dual-roller-lift-robot-card`.
- Next: retain the full-robot framing when adjusting the card.
- Risk: the homepage and product detail use the same image asset, so keep overview-specific sizing in the card configuration.

## 2026-11-30 - Homepage Smart Warehousing AGV photo

- Status: the final supplied photograph of a forklift AGV carrying a wooden crate on a pallet is live.
- Changed files: `public/assets/images/home-warehousing-agv-pallet-transport.webp`, `components/structured-static-pages.js`, the French, German and Spanish dictionaries, and homepage translation keys.
- Verified: 23 tests, OpenNext build, five public browser checks, both English viewport screenshots, the case link and the image SHA-256. Source `efcbc72` preceded Worker `a39b3ce3-4153-41cc-9168-260599c88859`.
- Unresolved: none. Evidence is in `ceshistitch/outputs/home-warehousing-agv-image`.
- Next: retain the final photograph and centered framing in this module.
- Risk: the homepage module and linked case page use separate content.

## 2026-11-30 - Homepage High-Tech Assembly Robotics photo

- Status: the supplied yellow-robot workstation photo is live in the homepage case module.
- Changed files: `public/assets/images/home-electronics-robot-workstation.webp`, `components/structured-static-pages.js`, three locale dictionaries and homepage translation keys.
- Verified: OpenNext build, five desktop/mobile locale checks, both English screenshots, the case link, and the public image hash. Source `f1c6986` reached main before Worker `76c15a6c-b5b0-40d5-a9bf-77d288e219d4` deployed at 100%.
- Unresolved: none. Evidence is in `ceshistitch/outputs/home-electronics-image`.
- Next: retain the photo and its framing in the homepage module.
- Risk: the portfolio module and its linked project page use separate content.

## 2026-11-30 - Homepage ASRS case photograph

- Status: supplied blue-bin ASRS photo is live in the homepage ASRS case module.
- Changed files: `public/assets/images/home-asrs-bin-storage.webp`, `components/structured-static-pages.js`, locale dictionaries/page keys, WORK_LOG, HANDOFF and project-progress.
- Verified: OpenNext build and eight live locale/viewport checks pass; image loads with localized alt text and the central crane in frame. Case links remain valid; no overflow or page errors. Public asset hash matches committed file. Previous robot background/shadow removal is preserved.
- Release: `d44b5de` pushed before Worker `1dfa6b62-71bc-447c-afee-940744cca1fb` deployed.
- Unresolved: none. Evidence/source copy: `ceshistitch/outputs/home-asrs-image`.
- Next: retain the new asset and centered crop in this homepage module.
- Risk: this request changes the homepage illustration only; preserve other case images and existing detail-page content unless requested.

## 2026-11-30 - Homepage robot without image panel

- Status: deployed and publicly verified; the robot image container has no gray background or outer shadow.
- Changed files: `components/structured-static-pages.js`, WORK_LOG, HANDOFF and project-progress. The product asset and all text/translations remain unchanged.
- Verified: OpenNext build and 12 live locale/viewport checks pass; computed background is transparent, shadow none and border 0px. Complete machine framing, product links, no overflow and no page errors are confirmed. Evidence: `ceshistitch/outputs/home-flexible-machine-tending/panel-*`.
- Release: source `88df45f` pushed before Worker `bd61bcba-edf9-4611-9a0f-98c3611c4428` deployed.
- Unresolved: none.
- Next: retain the transparent, shadow-free container in later layout edits.
- Risk: preserve the existing transparent product asset and whole-machine framing; avoid reintroducing image-card backgrounds/shadows.

## 2026-11-30 - Homepage flexible machine tending

- Status: deployed and publicly verified. The former Live Analytics/warehouse module now shows the dual-station mobile manipulator and flexible loading/unloading content.
- Changed files: `components/structured-static-pages.js`, `lib/i18n/{fr,de,es}.json`, `lib/i18n/page-keys.json`, WORK_LOG, HANDOFF and project-progress. Reuses `/products/dual-roller-lift-robot.webp`; source/evidence: `ceshistitch/outputs/home-flexible-machine-tending`.
- Verified: 23 tests and OpenNext build pass; 12 local and 12 live locale/viewport checks show the whole machine, translated content, valid product links, no clipping/overflow or page errors. Public image hash matches source. English desktop and French mobile navigation pass.
- Release: source `0c426bf` pushed to main before Worker `e0f58691-4c58-42a5-aa17-0adb11b2c5dd` deployed at 100%.
- Unresolved: none. Historical reference Worker `9ed5e0a8-10ea-4b93-9587-6c5f2e028b8a` lookup returns 404; the prior active Worker was `7e5dce8e-1d02-4215-8550-f5f03a2907fa`.
- Next: keep full-machine framing and synchronize all three locale dictionaries/page keys when changing copy.
- Risk: localhost preview can reset the locale during rewrite; use the documented read-only production-Host preview proxy or verify the public locale routes. Preserve the existing video range wrapper and source asset directory conventions.

## 2026-11-30 - Bullwhip effect cover

- Status: first supplied image, the upstream amplification curve, is the article and sharing cover.
- Changed files: `scripts/set-bullwhip-effect-cover.py`, WORK_LOG, HANDOFF and project-progress; Sanity heroImage and seo.ogImage for `post-bullwhip-effect`.
- Verified: authenticated reads and create/update dry runs; source commit `7031b88` pushed before writes. All 116 body blocks, four inline images, title and publication date are preserved. After cache propagation, desktop/mobile hero, OG metadata and the actual blog-index card match the chosen asset, without overflow or page errors. Article/index/sitemap return 200.
- Unresolved: none. No frontend deployment was required.
- Next: retain cover/share references and all four inline figures in future edits.
- Risk: source re-imports can replace image-enriched content; retain the supplied illustration attribution. Evidence: `ceshistitch/outputs/bullwhip-effect-images`.

## 2026-11-30 - Bullwhip effect article images

- Status: four supplied images published in `/blog/bullwhip-effect` at the overview, amplification example, inventory impact and data-sharing sections.
- Changed files: `scripts/add-bullwhip-effect-images.py`, WORK_LOG, HANDOFF and project-progress; four Sanity assets and the post body. Evidence: `ceshistitch/outputs/bullwhip-effect-images`.
- Verified: authenticated target read and asset/document dry runs; source commit `5928bc7` pushed before writes. All 112 original blocks, table, formula, text, links, title, date, SEO and cover are preserved; final body has 116 blocks/four figures. Article/index/sitemap and asset URLs return 200. CDN binaries/pixels match supplied files. Desktop/mobile images load without overflow or page errors; original files and visible attribution remain unchanged.
- Unresolved: none for this request. No cover was selected and no frontend deployment was needed.
- Next: retain all four inline figures when editing the article.
- Risk: re-importing the initial text-only source can remove images. Preserve attribution in the supplied explanatory illustration.

## 2026-11-30 - Bullwhip effect article

- Status: published in Sanity and publicly verified at `/blog/bullwhip-effect`, document `post-bullwhip-effect`.
- Changed files: `content/blog/bullwhip-effect.md`, WORK_LOG, HANDOFF and project-progress. Evidence/publisher: `ceshistitch/outputs/bullwhip-effect`.
- Verified: all 112 source paragraphs (title plus 111 body text/heading blocks), six H2 headings, 17 H3 headings, three bullets, ratio formula, five-row/two-column table and five original links are preserved. Final body has 112 blocks including the table. Authenticated target read and create/update dry runs passed; Sanity readback matches the prepared document. Article/index/sitemap return 200 and include the article; all source text, ten table cells, canonical, indexable robots and BlogPosting metadata pass. Native Chrome at 1440px and 390px reports no overflow or page errors.
- Release: source commit `6094c4b` reached main before CMS publication. No frontend deployment was necessary.
- Unresolved: none for publication. No embedded image was supplied, so no cover was assigned.
- Next: patch cover and inline figures when images are supplied.
- Risk: preserve future image blocks during text edits. Credentials were used only in the publisher process environment and not retained in source, evidence or logs.

## 2026-11-27 - Order fulfillment cover

- Status: third supplied image (warehouse fulfillment workstations) is the article and share cover.
- Changed files: `scripts/set-order-fulfillment-cover.py`, WORK_LOG, HANDOFF and project-progress; Sanity heroImage and seo.ogImage for `post-order-fulfillment`.
- Verified: target/asset reads and create/update dry runs; source commit `06686d8` pushed before CMS write. Readback preserves all 150 body blocks, publication date and existing content. Article/index/sitemap return 200; actual blog-index card and desktop/mobile article cover match the chosen asset, sharing metadata matches, and no page overflow or browser errors occur.
- Unresolved: none. No frontend deployment was necessary.
- Next: retain the selected hero/share references and five inline figures in later edits.
- Risk: text-only imports can replace image-enriched content. Evidence remains in `ceshistitch/outputs/order-fulfillment-images`.

## 2026-11-27 - Order fulfillment article images

- Status: all five supplied illustrations published in `/blog/order-fulfillment`; the last photo uses the cleaned version without visible commercial branding.
- Changed files: `scripts/add-order-fulfillment-images.py`, WORK_LOG, HANDOFF and project-progress. Evidence/assets/edit prompts: `ceshistitch/outputs/order-fulfillment-images`; cleaned copy: `D:/推文文件/所有博文/博文11.27/05-仓库叉车AGV-去标识.png`.
- Verified: authenticated target read, document create/update and asset-create dry runs; source commit `1c646db` reached main before CMS writes. All 145 original body blocks, title, date, SEO and cover fields are preserved; final body has 150 blocks and five images. Article/index/sitemap and all five original CDN assets return 200. CDN binaries and decoded pixels match prepared assets. Desktop/mobile load all images without overflow or page errors. All source originals are unchanged.
- Unresolved: none for this request. No cover was requested or changed, and no frontend deployment was necessary.
- Next: preserve all five image blocks in future article edits.
- Risk: AI cleanup can alter fine photo details; original JPEG and cleaned PNG remain available. Text-only re-import can remove inline images.

## 2026-11-27 - Order fulfillment article

- Status: published in Sanity and publicly verified at `/blog/order-fulfillment`, document `post-order-fulfillment`.
- Changed files: `content/blog/order-fulfillment.md`, WORK_LOG, HANDOFF and project-progress. Evidence/publisher: `ceshistitch/outputs/order-fulfillment`.
- Verified: all 146 non-empty source paragraphs are preserved in the title plus 145 body blocks, including the kicker, five H2 headings, 21 H3 headings, four metric bullets and five original links. Authenticated target read and document create/update dry runs passed. Sanity readback exactly matches the prepared document; public article/index/sitemap return 200; canonical, indexable robots and BlogPosting metadata pass. Chrome desktop 1440px and mobile 390px report no overflow or page errors.
- Release: source commit `248f6bd` reached main before publication. No frontend deployment was required.
- Unresolved: none for publication. The Word document has no embedded images, so no cover was assigned.
- Next: patch hero and body image blocks if images are supplied later.
- Risk: do not replace a future image-enriched body with the original text-only import. Credentials were used only in the publisher process environment and were not retained in files or logs.

## 2026-11-25 - AGV programming images and cover

- Status: four cleaned images published in `/blog/agv-programming`; the route/task configuration interface is the cover and share preview.
- Changed files: `scripts/add-agv-programming-images.py`, WORK_LOG, HANDOFF and project-progress; Sanity post `post-agv-programming` and four image assets. Evidence: `ceshistitch/outputs/agv-programming-images`.
- Verified: authenticated create/update/asset dry runs; all 69 original blocks and publication date preserved; final body73blocks/fourimages. Article/index/sitemap return200. Actual hero, OG and index cover match image1; all four CDN images match source decoded pixels. Desktop/mobile images load with no overflow or browser errors.
- Unresolved: none for this request. No frontend deployment was needed.
- Next: preserve the four image blocks when editing article text.
- Risk: rerunning the text-only article import can replace inline images; image publisher intentionally rejects a post already containing these image blocks. Source originals and the cleaned image package remain available.

## 2026-11-25 - AGV programming image cleanup

- Status: four cleaned PNGs delivered; website article is unchanged.
- Changed files: WORK_LOG and HANDOFF; final image files, ZIP and prompts are in `D:/推文文件/所有博文/博文11.25/已去标识`. Workspace evidence: `ceshistitch/outputs/agv-programming-images`.
- Verified: reviewed all four outputs; second pass removed the remaining floor label from image3. Four PNGs decode, workspace/delivery hashes match, originals are unchanged and ZIP integrity passes.
- Unresolved: none for image cleanup.
- Next: await any separate request to add the images or set an article cover.
- Risk: AI retouching can alter fine details; originals remain available for comparison.

## 2026-11-25 - AGV programming article

- Status: published in Sanity and publicly verified at `/blog/agv-programming`, document `post-agv-programming`.
- Changed files: `content/blog/agv-programming.md`, WORK_LOG, HANDOFF and project-progress. Evidence and existing-flow publisher: `ceshistitch/outputs/agv-programming`.
- Verified: all 69 source paragraphs (title plus 68 body paragraphs), six H2 sections, seven H3 subsections, all 15 comparison-table cells and three original links. Authenticated target read and document create/update dry runs passed before creation. Sanity readback matches the prepared document; article/index/sitemap return 200. Canonical, indexable robots and BlogPosting metadata are present. Desktop 1440px and mobile 390px checks report no page overflow or browser errors.
- Release: source commit `0b3f0ea` was pushed to main before CMS publication. No frontend deployment was needed.
- Unresolved: none for this publication. The supplied Word document has no embedded images, so no cover was assigned.
- Next/risk: add cover/body images by patching the published post if supplied later. The publication helper creates a new document only and will reject a duplicate slug. The supplied credential was used only in the publishing process environment and was not written to repository files or logs.

## 2026-11-24 - Dual roller robot redesign

- Status: deployed and publicly verified at `/products/dual-roller-lift-robot` and its French, German and Spanish routes.
- Changed files: focused product component/CSS, product summary, three locale dictionaries/page keys, catalog appendix exclusions, browser check, English MP4/poster/stills, `worker-entry.mjs`, byte-range helper/asset manifest, Wrangler configs, tests and design/media docs.
- Verified: 23 unit tests, Next/OpenNext builds, eight viewport/language combinations, four catalog journeys, whole-machine framing at 360/390/768/1024/1440/1920px, native video playback/seeking, metadata and four sitemap entries. Existing multilingual regression passed live. Video and four WebP SHA-256 values match committed assets; first/middle/tail byte ranges return exact 206 content; unsatisfiable range returns 416.
- Release: source commits `18bb9bd` and `7346482` were pushed to main before deployment. Active Worker `7e5dce8e-1d02-4215-8550-f5f03a2907fa` includes the focused video streaming fix.
- Unresolved: roller payload/lift stroke/dimensions remain project-specific; mobile-base numbers remain reference values. The pre-existing shared mobile footer clips columns on this and other product pages; this redesign does not change that shared footer.
- Next/risk: update `lib/dual-roller-workflow-media.mjs` byte length if the MP4 is replaced; its test checks the actual file size. No further work remains for this product redesign.

## 2026-11-13 - Warehouse robots article images

- Status: two images are published in `/blog/types-of-warehouse-robots`; the wide blue-bin AS/RS image is the cover.
- Changed files: `scripts/add-warehouse-robot-images.mjs`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`; Sanity post `post-types-of-warehouse-robots` and two image assets.
- Verified: Sanity has 78 body blocks, two image blocks, and matching hero and Open Graph image references. The public article and sitemap return HTTP 200; both image alt texts and the cover asset appear in live HTML. Script commit `a54a791` was pushed before writes.
- Unresolved: none. Risk: re-importing the original text-only Markdown can replace the two inline image blocks.

## 2026-11-13 - Types of warehouse robots article

- Status: new Sanity article published at `/blog/types-of-warehouse-robots`.
- Changed files: `content/blog/types-of-warehouse-robots.md`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`; Sanity post `post-types-of-warehouse-robots`.
- Verified: 77 source paragraphs, eight H2 sections, and five original links were preserved in 76 body blocks. Article, blog index, and sitemap return HTTP 200; live page contains every source paragraph, canonical URL, and BlogPosting metadata.
- Unresolved: none. Risk: the supplied Word document has no embedded images, so the article currently has no cover image.

## 2026-11-11 - RGV guide article images

- Status: six images are published in `/blog/rail-guided-vehicle-rgv-guide`; the wide curved-track warehouse image is the cover.
- Changed files: `scripts/add-rgv-guide-images.mjs`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`; Sanity post `post-rail-guided-vehicle-rgv-guide` and six image assets.
- Verified: write dry-runs passed. Sanity has 94 body blocks, six inline images, and matching hero and Open Graph references. Public article, sitemap, and six image CDN URLs return HTTP 200; all six alt texts appear in live HTML. Script commit `087a3c5` was pushed before writes.
- Unresolved: none. Risk: re-importing the original text-only Markdown can replace Sanity inline image blocks; preserve them during future edits.

## 2026-11-11 - Rail guided vehicle RGV guide article

- Status: new article published and publicly verified at `/blog/rail-guided-vehicle-rgv-guide`.
- Changed files: `content/blog/rail-guided-vehicle-rgv-guide.md`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`; Sanity post `post-rail-guided-vehicle-rgv-guide`.
- Verified: source preserves 89 non-empty Word paragraphs, six H2 headings, ten H3 headings, and three links. Sanity has 88 body blocks and the canonical URL. Public article and sitemap return HTTP 200; live HTML contains the title, introduction, and all three link targets. Source commit `d0a3f92` was pushed before publication.
- Unresolved: none. Risk: the supplied Word document contains no embedded cover image; one can be added when supplied.

## 2026-11-09 - Enable browser translation sitewide

- Status: deployed; shared layout no longer instructs browsers or Google Translate to avoid translation.
- Changed files: `app/layout.js`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`.
- Verified: 18 tests and OpenNext Cloudflare build passed. Source commit `03c780e` was pushed before Worker version `b16e0a82-5056-4848-8811-5d27cde0c4bc` deployed. Six public routes return 200, retain `lang="en"`, and omit `translate="no"` and `notranslate`.
- Unresolved: none. Risk: browser translation quality and whether the user has enabled automatic translation depend on browser settings and the translation service; the site no longer blocks it.

## 2026-11-09 - AMR supply chain article images

- Status: three supplied images published in `/blog/amr-supply-chain`; the wide factory material flow image is the cover.
- Changed files: `scripts/add-amr-supply-chain-images.mjs`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`; Sanity post `post-amr-supply-chain` and three image assets.
- Verified: asset and document write dry-runs passed. Sanity has 78 body blocks, three inline images, and matching hero and Open Graph references. The public page, sitemap, and three image CDN URLs return HTTP 200; all three image references and alt texts appear in live HTML. Script commit `37b283b` was pushed before Sanity writes.
- Unresolved: none. Risk: re-importing the original text-only Markdown can replace the inline image blocks; preserve them during future article edits.

## 2026-11-09 - AMR supply chain article

- Status: new article published and publicly verified at `/blog/amr-supply-chain`.
- Changed files: `content/blog/amr-supply-chain.md`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`; Sanity post `post-amr-supply-chain`.
- Verified: all 76 non-empty Word paragraphs were preserved in the source. Sanity has 75 body blocks, four H2 headings, five H3 headings, three original links, and the canonical URL. Article and sitemap return HTTP 200; live HTML contains the title, introduction, and three link targets. Source commit `d4682b6` was pushed before publication.
- Unresolved: none. Risk: the supplied Word document has no embedded cover image; add one if provided later.

## 2026-11-06 - Food industry AGV article images

- Status: four supplied images are published in `/blog/agvs-for-the-food-industry`; the packaged food pallet and automated forklift image is the cover.
- Changed files: `scripts/add-food-industry-agv-images.mjs`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`; Sanity post `post-agvs-for-the-food-industry` and four image assets.
- Verified: asset and document write dry-runs passed. Sanity has 54 body blocks, four inline images, and matching cover and Open Graph references. The public article, sitemap, and four image CDN URLs return HTTP 200; all four alt texts render in the article HTML. Script commit `d6e010b` was pushed before the Sanity writes.
- Unresolved: none. Risk: re-importing the original text-only Markdown could replace the inline Sanity image blocks; preserve them in future article revisions.

## 2026-11-06 - AGVs for the Food Industry article

- Status: published and publicly verified at `/blog/agvs-for-the-food-industry`.
- Changed files: `content/blog/agvs-for-the-food-industry.md`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`; Sanity post `post-agvs-for-the-food-industry`.
- Verified: Markdown body matches all 51 source Word paragraphs after heading/link conversion. Sanity readback shows 50 body blocks, 15 headings, one contact link, and the canonical URL. The article, blog index, and sitemap return 200. Source commit `b80a39e` was pushed before publication; no frontend deployment was required.
- Unresolved: none. Risk: the supplied Word file has no embedded cover image; add one later if provided.

## 2026-11-05 - Solutions page copy revisions

- Status: deployed and verified on the Solutions overview and four dropdown detail pages.
- Changed files: `components/structured-catalog-pages.js`, five `content/solutions/*.mdx` files, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`.
- Verified: 18 tests, `git diff --check`, and OpenNext Cloudflare build passed. Source commit `c5bd87b` was pushed before Worker `bcf33232-4341-4b6d-ae37-67bc82f377d6` deployed. The five live routes return 200, show the revised copy, and the sitemap lists the detail routes.
- Unresolved: none for the requested copy revision. Risk: future edits to shared solution components should keep ASRS-specific text scoped to the ASRS route.

## 2026-11-05 - Six product detail page copy revisions

- Status: deployed and verified on all six product detail routes.
- Changed files: `components/structured-catalog-pages.js`, three forklift component files, six `content/products/*.mdx` files, `lib/seo-page-overrides.js`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`.
- Verified: 18 tests and OpenNext Cloudflare builds passed. Source commits `a498ef5` and `c18f660` were pushed before Worker `c06372c0-6cba-4294-a46e-71d0b55a2abd` was deployed. All six routes return 200 with updated body and metadata; the checked old claims are absent.
- Unresolved: none for the requested copy revision. Next: confirm retained numerical product specifications against approved datasheets when those figures are next reviewed. Risk: some product fields are supplied by Sanity, so later CMS edits may change displayed summaries.

## 2026-11-05 - Product overview copy revision

- Status: deployed and verified on production at `/products`.
- Changed files: `components/structured-catalog-pages.js`, `content/products/index.mdx`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`.
- Verified: 18 tests pass and the OpenNext Cloudflare build completes. Commits `4ba251b` and `a74eefe` were pushed before Worker version `e0aecbdc-a043-4bd0-92b0-590dfbae7b94` was deployed. The public page returns 200, displays the revised copy, and omits the old phrases.
- Unresolved: none for the visible product page. Risk: the forklift card summary and deployment capability originate in Sanity and are overridden at render time; future CMS edits to those fields will need corresponding frontend review.

## 2026-11-04 - Homepage copy revision

- Status: homepage copy deployed and verified on production.
- Changed files: `components/structured-static-pages.js`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`.
- Verified: 18 tests pass and the OpenNext Cloudflare build completes. Commit `9d56c66` was pushed before Worker version `f909fe7c-b865-4dc5-95c5-b02b4f5847a9` was deployed. The live homepage returns 200 and contains the new copy; the old kinetic-ecosystem, 60%, and 99.9% claims are absent.
- Unresolved: none for this homepage request. Risk: copy that includes numerical performance claims elsewhere on the site was outside this homepage request.

## 2026-11-04 - AGV diagram article

- Status: new article published and publicly verified at `/blog/automated-guided-vehicle-diagram`.
- Changed files: `content/blog/automated-guided-vehicle-diagram.md`, `content/blog/assets/automated-guided-vehicle-diagram.png`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`; Sanity post `post-automated-guided-vehicle-diagram` and its image asset.
- Verified: target read and create/update dry-runs passed; Sanity contains 33 body blocks, eight headings, one inline diagram, and a matching cover. Public article, blog index, sitemap, and image CDN URL each return 200. The public page includes its title, diagram, and Open Graph cover.
- Unresolved: none. Next: add further article images if supplied. Risk: re-importing the Markdown source with the current importer will replace the Sanity inline image block; preserve it on future updates.

## 2026-11-02 - AGV battery article images

- Status: three supplied images are in the Sanity article, with the automatic charging image selected as cover.
- Changed files: `docs/WORK_LOG.md`, `docs/HANDOFF.md`; Sanity document `post-automated-guided-vehicle-battery` and three image assets.
- Verified: preflight create/update dry-runs passed; Sanity readback shows 85 body blocks, exactly three inline images, and the selected `heroImage`. The canonical public article, sitemap, and three CDN image URLs return 200; the article HTML contains all three images, alt text, and the cover in Open Graph metadata.
- Unresolved: none for this request. Risk: a future source Markdown re-import can replace the inline image blocks.

## 2026-11-02 - AGV battery article

- Status: published and verified on production at `/blog/automated-guided-vehicle-battery`.
- Changed files: `content/blog/automated-guided-vehicle-battery.md`, `docs/WORK_LOG.md`, `docs/HANDOFF.md`, and `docs/project-progress.md`.
- Verified: Sanity has 82 body blocks, 5 H2 headings, 16 H3 headings, one comparison table, and the canonical URL. Article, blog index, and sitemap each return 200; the new article is listed in both index and sitemap.
- Release: source commit `9fda357` was pushed to `main` before Sanity publication. No frontend deployment was required.
- Unresolved: no cover image was supplied. Next: add a suitable battery/AGV image if requested. Risk: retain the comparison table and corrected formula if editing this post later.

## 2026-10-31 - Homepage popular blog carousel

- Status: deployed and verified on production.
- Changed files: `components/PopularBlogCarousel.jsx`, `components/structured-static-pages.js`, `app/globals.css`, `app/structured-content.css`, `test/home-popular-blog-carousel.test.mjs`, and the related design/implementation records under `docs/superpowers`.
- Result: the project-delivery steps module is replaced by a responsive, manually controlled carousel for the three unique high-interest article destinations supplied by the user.
- Verified: 17 tests pass; Next.js and OpenNext builds pass; desktop 1440px and mobile 390px production checks confirm three cards, functional next controls, loaded images, expected links, no page-level horizontal overflow, and no old module heading. The three article routes and sitemap return 200, and the sitemap retains all three URLs.
- Release: source commit `f855a5d` was pushed to `main` before deployment; Worker `29fe1fee-5afd-4c52-954a-4815ae842d77` is live.
- Unresolved: none for this request. Next: refresh the curated list when verified traffic priorities change. Risk: the list is intentionally editorial rather than automatically driven by GA/search data, so it will not reorder itself.

## 2026-10-29 - Blog index hero label
- Status: deployed and verified on production.
- Changed file: app/blog/page.js.
- Result: the small `Blog` label above `All Blog Posts` is removed; the heading, description, and 68 article entries remain.
- Checks: OpenNext build passed; public `/blog` returned `200` with no hero label.
- Release: source commit 30705aa pushed to main; Worker cca19eaa-b91e-4d58-9612-3e342cbd5a77. Next: none. Risk: none identified.


## 2026-10-29 - Shared blog detail presentation
- Status: deployed and verified across all 68 current blog routes.
- Files: app/blog/[slug]/page.js; lib/blog-detail-copy.mjs; lib/blog-detail-editorial-copy.mjs; test/blog-detail-copy.test.mjs.
- Verified: 8 focused tests, production build, all 68 article body hashes and hero URLs unchanged; descriptions distinct; labels absent; desktop/mobile spot checks passed.
- Release: source commit 21ee771; Worker 73c2063b-da63-4219-8598-90607abb87ca. Public 68-route audit passed; blog index and sitemap return 200. Next: no remaining work for this request.
- Risks: existing articles use reviewed copy; future articles use extractive fallback and may benefit from editorial refinement. No CMS content was changed.



## 2026-10-28 - Lifting robot article presentation
- Status: deployed and verified on production, including removal of the What This Covers heading (follow-up).
- Changed file: app/blog/[slug]/page.js.
- Result: distinct concise hero and sidecard descriptions; two requested labels removed for this article only; rendered body unchanged.
- Checks: production build and desktop/mobile overflow checks passed.
- Release: commit 3d13bbd pushed to main; Worker bb2a0c9d-b7a4-49dd-97f2-c27071a07a40 deployed. Article and sitemap return 200; live article body HTML and Sanity body are unchanged. Next: no remaining work for this request.
- Risk: shared template uses a slug-specific mapping; other article behavior is preserved.



## Current completion status
2026-10-08: Internal `/api/*` routes and static `/assets/fonts/*` files are now protected from search indexing through `X-Robots-Tag: noindex, nofollow`. Font requests are routed through the Worker before static delivery. Structured-page metadata and public `llms` files no longer reveal `/api/markdown` URLs, while the sitemap continues to contain only canonical public routes. The change is deployed and production verifies both headers.

2026-10-07: `/blog/lifting-automated-robot` now uses the supplied lifting-AGV reference layout for its 600kg and 1000kg models: title above a clickable product image, with rated load and speed stacked beside a full-height lifting indicator and navigation, accuracy, and battery tiles. The Next.js production build passed. The update is deployed; the public article shows both models and requested values, linked product images resolve to the Lifting AGV page, and the article, product page, and sitemap return `200`.

2026-10-07: `/blog/agv-forklift-meaning` now presents 1600kg AGV Forklift and 1400kg Stacking AGV Forklift specifications in the supplied dashboard reference layout. Each card includes a linked product image, rated load, aisle width, battery/charge, pallet size, navigation mode, lifting height, no-load speed, and positioning accuracy. The images and product links lead to `/products/agv-forklift`. Production build and live route checks passed.

2026-10-07: `/blog/lifting-automated-robot` now renders two responsive Lifting AGV product cards directly after the carrier-handling bottleneck paragraph: 600kg and 1000kg. Each card lists the requested load, 60mm lifting height, 1.5m/s no-load speed, Laser SLAM + QR Code navigation, ±10mm positioning accuracy, and 8h battery/charge information. Both product images and calls to action link to `/products/lifting-agv`. The release was built and deployed; the live blog route and product route both return `200`, and the live article response contains the two model names, specifications, and product link.

2026-10-07: `/blog/fleet-automation-solutions-cold-chain-logistics-challenges` is published and verified. The supplied AGV-fleet image is its Sanity hero and Open Graph image; two commissioning photos and one 3D digital-twin GIF are placed in their related body sections. Sanity readback, the public article, body-media rendering, the GIF asset, and `/sitemap.xml` were verified. No frontend deployment was required.

2026-10-07: `/blog/automated-stacker-crane-automated-warehousing` is published and verified. The horizontal stacker-crane scene is its Sanity hero and Open Graph image; four supplied images appear in the related body sections. Sanity readback, the public article, the four rendered image alt texts, and `/sitemap.xml` were verified. No frontend deployment was required.

2026-09-26: `/blog/conveyor-agv-roller-agv-automated-load-transfer` now contains the three supplied Roller AGV images with English alt text and captions. All 88 original blocks and the contact link remain unchanged; three `imageWithAlt` blocks were inserted at the equipment, station-handoff, and material-flow discussions. Article, images, blog index, sitemap, text coverage, and desktop/mobile display checks passed. No frontend deployment was required. Artifacts are under `tmp/conveyor-agv-images-20260926`.

2026-09-26: the guarded-workspace AMR image is now the cover for `/blog/amr-autonomous-mobile-robot-design-standards`. Article hero, blog-list card, Open Graph image, asset, and sitemap all passed live checks. The article body and its two inline images are unchanged. No frontend deployment was required.

2026-09-26: `/blog/amr-autonomous-mobile-robot-design-standards` now contains both supplied AMR images with English alt text and captions. All 78 original blocks and the contact link remain unchanged; two `imageWithAlt` blocks were inserted at the safety-LiDAR and load-condition discussions. Article, images, blog index, sitemap, text coverage, and desktop/mobile display checks passed. No frontend deployment was required. Artifacts are under `tmp/amr-design-standards-images-20260926`.

2026-09-26: `/blog/conveyor-agv-roller-agv-automated-load-transfer` is published and verified. All 89 source paragraphs, 7 headings, and the contact link are preserved in 88 body blocks. The Word source has no media. Article, blog index, and sitemap return 200; source coverage, canonical, BlogPosting, and indexability checks passed. No frontend deployment was required. Artifacts are under `tmp/docx-import-20260926-conveyor-agv-roller-agv-automated-load-transfer`.

2026-09-23: `/blog/amr-autonomous-mobile-robot-design-standards` is published and verified. All 79 source paragraphs, 8 headings, and the contact link are preserved in 78 body blocks. The Word source has no media. Article, blog index, and sitemap return 200; source coverage, canonical, BlogPosting, and indexability checks passed. No frontend deployment was required. Artifacts are under `tmp/docx-import-20260923-amr-autonomous-mobile-robot-design-standards`.

2026-09-22 IoT cover update: `/blog/smart-factory-iot-solutions` uses the high-resolution production monitoring dashboard as its hero image. The article body and inline images are unchanged. Authenticated preflight checks and live article, blog-list, Open Graph, sitemap, and browser-card checks passed. No frontend deployment was required.

2026-09-21 IoT article images: `/blog/smart-factory-iot-solutions` now contains the three supplied production-monitoring, connected-factory material-flow, and data-architecture visuals. The article's original 65 blocks and contact link are preserved, with three new English-captioned `imageWithAlt` blocks. Article, sitemap, images, text coverage, and desktop/mobile display checks passed. No frontend deployment was required. Artifacts are under `cloudflare-pages-site-ga4-clean/next-migration/tmp/smart-factory-iot-images-20260921`.

2026-09-21: `/blog/smart-factory-iot-solutions` is published and verified. All 66 source paragraphs, 6 headings, and the contact link are preserved (65 body blocks). Article, blog index and sitemap return 200; source coverage, canonical, BlogPosting and indexability checks passed. The Word source contains no media. No issue remains for this publication.

2026-09-21: the WMS image task is also verified complete. `/blog/warehouse-management-system-guide` contains both cleaned screenshots with English alt/captions, and the location-management image is the hero. Its original 109 blocks and 8 links are intact. Both images, cover and sitemap pass live checks, including desktop/mobile image display. The original screenshots are preserved alongside separately saved edited copies. No frontend deployment was required for either task.

2026-09-19 digital twin images: `/blog/3d-digital-twin-system-for-manufacturing` now contains all four supplied images with English captions and alt text; the warehouse overview is the hero. All 67 original body blocks and 8 links remain intact (71 blocks total). Production article, four image URLs, blog-list cover, Open Graph and sitemap were verified; desktop/mobile image loading, aspect ratio and overflow checks passed. No issue remains for this publication. Artifacts are under `cloudflare-pages-site-ga4-clean/next-migration/tmp/digital-twin-images-20260919`.

2026-09-19 cover update: the ROI article now uses the supplied CNC/mobile collaborative robot photo as heroImage as well as its existing inline image. Blog-list cover, article hero, Open Graph, image loading and sitemap were verified. Only heroImage changed; body and metadata remain intact.

2026-09-19 update: `/blog/collaborative-robotics-and-amr-roi` is published with the supplied mobile collaborative robot / CNC image inserted after the AMR material-flow paragraph. All 62 original body blocks remain unchanged; one English-captioned `imageWithAlt` block was added. Article, original and rendered image URLs, and sitemap return 200. Desktop (1440px) and mobile (390px) image loading, aspect ratio and overflow checks passed. No issue remains for this image update; no frontend deployment is required.

The original September 18 publication record and today's image record are in `docs/WORK_LOG.md`; progress is also recorded in `docs/project-progress.md`. Verification files and screenshots are under `cloudflare-pages-site-ga4-clean/next-migration/tmp/roi-image-20260919`. Existing unrelated status and risks below are preserved.

The visitor tracking API migration is complete and deployed. The current Next/OpenNext Worker now serves the legacy client endpoints for visit starts, conversions, and pageview completion, backed by the existing `FORM_DB` D1 binding.

The Project Review contact form reset error is fixed and deployed. The form now captures its DOM element before awaiting the contact request, then safely clears it after a successful response. Production Worker version `30293f39-fa91-4e9e-a55d-8923cedc8702` serves the fix.

The D1 database does not currently contain the `form_submissions` table. Successful contact submissions can still be emailed through Resend, but they are not persisted for website-side inquiry reporting until `database/form_submissions.sql` is applied to `FORM_DB`.

The latest Coolyne Sanity blog work is also complete.

2026-09-14 update: `/blog/warehouse-management-system-guide` has been published from `Warehouse Management System Guide.docx`. It contains 109 English-only Portable Text blocks covering WMS workflow, inventory and location control, receiving, putaway, picking, replenishment, traceability, deployment choices, and WMS/WES/WCS/RCS integration. Seven contextual Coolyne article links spanning six distinct targets are stored in Sanity, alongside the source contact link. The production page and sitemap return `200`; no deployment was required.

2026-09-09 update: `/blog/robot-control-system-for-agvs` has been published from `Robot Control System for AGVs.docx`. It contains `84` English-only Portable Text blocks covering task management, dispatching, route and traffic control, station handoffs, charging, exceptions, monitoring, integrations, and Coolyne's RCS implementation approach. The source document had no embedded media, so no hero or inline image was added.

2026-09-09 visual update: the three supplied RCS images are now Sanity-hosted in `/blog/robot-control-system-for-agvs`. The system architecture diagram is the article's hero and Open Graph image; the other visuals appear in the multi-AGV traffic-control and fleet-monitoring sections.

`/blog/agv-navigation-system` has been published from `AGV_Navigation_System_7_Navigation_Technologies.docx`. It contains 52 content blocks, 8 headings, a 7-row comparison table, and two original product links. The source DOCX had no embedded images, so this article has no cover or inline media.

2026-09-07 update: three user-supplied visuals were added as inline images for LiDAR SLAM, QR-code, and laser-reflector navigation. The supplied AVIF was a static image and was converted to PNG for asset compatibility. The LiDAR SLAM map is also the hero and SEO Open Graph image. Production page, all image CDN URLs, and sitemap return `200`.

`/blog/how-to-automate-a-factory-without-automating-the-wrong-processes` has been published from `How to Automate a Factory Without Automating the Wrong Processes.docx`. Its `89` content blocks preserve the source structure, including one task-cycle table and three original links. The DOCX contained no images, so this article currently has no cover or inline media.

2026-09-07 update: two user-supplied inline images were added to this factory-automation article. The task-management image follows the RCS automatic-task explanation; the factory AGV image follows the MES/RCS/PLC execution-and-feedback explanation. The factory AGV image is also the hero and SEO Open Graph image. Production page, both asset CDN URLs, and sitemap return `200`.

`/blog/manufacturing-logistics` has been published from `Manufacturing_Logistics_Blog.docx` and verified on production plus sitemap.

`/blog/how-we-designed-a-shared-composite-robot-machine-tending-layout-for-an-unmanned-workshop` has been updated with the supplied workshop layout diagram as a Sanity-hosted inline `imageWithAlt` body image. The image was inserted after the project-scope paragraph. The image was not set as the hero image because it is a tall portrait layout diagram rather than a wide cover visual.

The previous Word-link update batch remains complete:
- Six existing posts were patched with document-supplied links without re-importing full bodies or replacing media.
- Three new case-study blog posts were published and verified.
- The notebook-keyboard screw-fastening article remains unpublished unless the user explicitly asks to restore it.

The malformed autonomous-forklifts redirect fix remains deployed and verified. `/blog/autonomous-forklifts` redirects to `/blog/agv-forklift-meaning`, including accidental non-slug text appended after the old slug.

Earlier Material Handling, injection-molding, machine-tending, multi-floor electronics, automated-sortation, notebook-keyboard takedown, SMT buffer warehouse, and composite robot visual upload work remains complete.

## Files changed this time
- `app/api/track/visit/route.js`
- `app/api/track/conversion/route.js`
- `app/api/track/pageview-complete/route.js`
- `lib/visitor-store.mjs`
- `test/visitor-store.test.mjs`
- `package.json`
- `components/project-review-form.js`
- `test/project-review-form-reset.test.mjs`
- `docs/WORK_LOG.md`
- `docs/HANDOFF.md`

The 2026-09-04 factory-automation blog publication updated only Sanity content plus the two documentation files above; no application source or deployment configuration changed.

The 2026-09-09 RCS blog publication added `content/blog/robot-control-system-for-agvs.md` and corrected `scripts/import-blog-markdown-to-sanity.mjs` so URL Slug values written as `/blog/<slug>/` produce valid Sanity document IDs. It also updated the two documentation files above; no application deployment was required.

The 2026-09-14 WMS blog publication added `content/blog/warehouse-management-system-guide.md` and updated the two documentation files above. No application deployment was required because the live article reads Sanity content dynamically.

The visual update added `scripts/add-robot-control-system-images.mjs` and updated the two documentation files above. No application deployment was required because the live article reads Sanity content dynamically.

Temporary artifacts were written under:
- `tmp/docx-import-20260827-manufacturing-logistics`
- `tmp/shared-machine-tending-layout-image-20260827`

- 2026-10-07: Lifting AGV reference-layout change passed the optimized Next.js production build. The deployed article renders both product dashboards and links; article, product page, and sitemap return `200`.
- 2026-10-07: AGV Forklift dashboard layout passed the optimized Next.js production build; the live article and product routes return `200`, and the article HTML includes both forklift models, their images, and parameter values.
- 2026-10-07: Lifting AGV product-specification cards passed six focused injection test cases and an optimized Next.js production build. After deployment, `/blog/lifting-automated-robot` returned `200` with both models and requested parameters, while `/products/lifting-agv` returned `200`.
- 2026-10-07: Created `post-fleet-automation-solutions-cold-chain-logistics-challenges` with 53 body blocks, including one hero/OG image, two JPEG body images, and one GIF body image with descriptive alt text and captions. Production article, GIF asset, and sitemap return HTTP 200; all three body-media alt texts render in the article HTML.
- 2026-10-07: Created `post-automated-stacker-crane-automated-warehousing` with 58 body blocks, including a Sanity hero/OG image and four supplied inline images with descriptive alt text and captions. Production article and sitemap return HTTP 200; all four body-image alt texts render in the article HTML.
- `npm test` passes all three visitor-tracking behavior tests.
- `npm run build` succeeds and includes the three `/api/track/*` dynamic routes.
- Production `POST` requests to `/api/track/visit`, `/api/track/pageview-complete`, and `/api/track/conversion` each return success.
- Production D1 readback confirms the deployment check recorded source/medium attribution, one pageview, `12` seconds of duration, and the linked conversion event.
- Remote `main` includes deployment commit `870fc0d`; the Cloudflare OpenNext deployment was run after the remote SHA was confirmed.
- Manufacturing Logistics DOCX conversion: `137` source paragraphs, `3` hyperlinks, `missing_count: 0`.
- Published `/blog/manufacturing-logistics` with `136` English-only Sanity body blocks.
- Sanity readback for `/blog/manufacturing-logistics` verified document `post-manufacturing-logistics`, canonical `/blog/manufacturing-logistics`, `136` body blocks, and all `3` expected links.
- Production `/blog/manufacturing-logistics` returns `200`, includes the exact title, includes `BlogPosting`, contains all `3` expected links, and appears in `/sitemap.xml`.
- Uploaded layout diagram asset `image-9dc675b22d6612856a8a6a010efd862fe03c6f3b-434x705-png` to Sanity.
- Sanity readback for the shared composite robot machine-tending layout post shows body count `308`, image block count `1`, the expected caption, alt text, asset reference, CDN URL, and dimensions `434x705`.
- Production `/blog/how-we-designed-a-shared-composite-robot-machine-tending-layout-for-an-unmanned-workshop` returns `200`, includes the exact title, includes `BlogPosting`, contains the new image asset ID and caption, and remains present in `/sitemap.xml`.
- The Sanity CDN image URL returns `200 image/png`.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.
- Published `/blog/how-to-automate-a-factory-without-automating-the-wrong-processes` with `89` body blocks, `8` H2 headings, `2` H3 headings, one comparison table, and all three expected source links.
- Sanity readback confirms the exact title, canonical URL, SEO metadata, `noindex: false`, preserved table, and expected links.
- Production `/blog/how-to-automate-a-factory-without-automating-the-wrong-processes` returns `200`, includes the exact title and `BlogPosting`, renders all expected links, and is present in `/sitemap.xml`.
- Published `/blog/robot-control-system-for-agvs` with `84` English-only body blocks.
- Sanity readback confirms document `post-robot-control-system-for-agvs`, the exact title, canonical `/blog/robot-control-system-for-agvs`, publication timestamp, and `noindex: false`.
- Production `/blog/robot-control-system-for-agvs` returns `200`, and production `/sitemap.xml` returns `200` and contains the article URL.
- Sanity readback for `/blog/robot-control-system-for-agvs` confirms three `imageWithAlt` blocks with alt text, captions, 1672×941 dimensions, and public Sanity CDN URLs. The architecture image is both the hero and SEO Open Graph asset.
- Production `/blog/robot-control-system-for-agvs` renders all three uploaded image asset references and captions; each image CDN URL returns `200 image/png` and the article remains in the production sitemap.
- The Project Review reset regression test passes, `npm test` passes all four tests, and `npm run build` succeeds.
- Remote `main` includes contact-form fix commit `72619f8`; Cloudflare Worker `30293f39-fa91-4e9e-a55d-8923cedc8702` has 100% traffic.
- Production `/contact` returns `200` and its deployed JavaScript captures the form before the asynchronous contact request, then safely resets that saved reference.

## Unresolved issues
The local RCS visual-update commit is pending a remote push because GitHub returned a connection reset and then an empty reply on 2026-09-09. The Sanity publication, production article, image CDN assets, and sitemap were independently verified and are already live.

No open issue for the Manufacturing Logistics publication or the shared composite robot layout image upload.

No open issue for the 2026-09-04 factory-automation article publication. A wide image can be added later if the user wants a cover image.

Historical website inquiries cannot currently be counted from D1 because `form_submissions` has not been created. Check the configured inquiry mailbox for historical submissions; apply the existing schema before relying on database reporting for new submissions.

Google Search Console may continue showing the historical `/api/track/visit` `404` examples until its next recrawl. The production endpoint has already been verified as successful.

The only unrelated local git status item is the pre-existing modification to `../public/assets/site-shell.min.js`; it was not committed or changed intentionally during this migration.

## Recommended next step
- Check Search Console Crawl Stats again after one to two weeks. New `/api/track/visit` requests should no longer appear as `404`.
- Apply `database/form_submissions.sql` to production `FORM_DB`, then validate a real contact submission is both emailed and stored before presenting inquiry statistics.
- If the user wants the portrait layout diagram to also appear as a blog cover, create or request a wide cover version first; do not use the current portrait image as a wide hero without approval.

## Risk areas not to touch
- Do not remove the `visitor_sessions`, `visitor_pageviews`, or `visitor_conversions` D1 tables while the legacy `site-shell` tracking calls remain active.
- Do not treat an empty or missing `form_submissions` table as zero inquiries; historical submissions may exist only in the configured Resend destination mailbox.
- Do not recreate `/blog/how-we-designed-an-inline-robotic-screw-fastening-system-for-notebook-keyboards` unless the user explicitly asks to restore it.
- Do not remove the existing `/blog/autonomous-forklifts` to `/blog/agv-forklift-meaning` redirect from `middleware.js`.
- Do not re-import the patched existing posts unless the supplied Word content is intended to replace the full Sanity body and existing images/videos are preserved or re-added.
- Do not re-import `/blog/manufacturing-logistics` unless the supplied Word content is intended to replace the already published Sanity body.
- Do not add frontend static overrides for these posts unless Sanity rendering fails.
- Do not remove `../public/videos/machine-tending-cell-receiving-agv.mp4` unless the Sanity `videoEmbed` source is changed or removed first.

## 2026-09-16 latest blog completion

- Status: manufacturing digital twin article is live; article and sitemap verified.
- Changed: `content/blog/3d-digital-twin-system-for-manufacturing.md`, Sanity post, WORK_LOG and HANDOFF.
- Verified: 67 source-faithful body blocks, five headings, seven added contextual links plus the source contact link; page/sitemap/link targets 200; canonical and BlogPosting present; no noindex.
- Unresolved: none for this publication. Source contains no images, so no cover was added.
- Next: add user-supplied visuals if requested.
- Risk: preserve unrelated `public/assets/site-shell.min.js` changes; retain Portable Text markDefs and span marks when editing.

## 2026-10-30 latest blog completion

- Status: logistics-planning article is live; article, blog index, and sitemap verified.
- Changed: Sanity post `post-logistics-planning`, plus `project-progress.md`, `WORK_LOG.md`, and `HANDOFF.md`.
- Verified: 74 source paragraphs preserved as one title and 73 body blocks, with 5 H2 headings, 9 H3 headings, and one contact link; article/index/sitemap 200; canonical and BlogPosting present; no noindex.
- Unresolved: none for this publication. The source contains no images, so no cover was added.
- Next: add a user-supplied logistics-planning image as cover or inline media if requested.
- Risk: preserve the current Sanity body and contact-link mark definition when adding future media.

## 2026-10-30 logistics-planning image completion

- Status: three inline images are live on `/blog/logistics-planning`; article, blog index, sitemap, and desktop/mobile rendering verified.
- Changed: Sanity post `post-logistics-planning`, plus `project-progress.md`, `WORK_LOG.md`, and `HANDOFF.md`.
- Verified: 73 original body blocks preserved, 3 new image blocks, asset hashes and dimensions matched, captions and alt text rendered, and the hero field remained unchanged.
- Unresolved: none for the inline-image update. No cover was selected because the request only asked to upload the images.
- Next: if requested, use the warehouse-operations image as the most suitable cover candidate.
- Risk: retain all three image block keys and existing body order when making future content edits.

## 2026-10-31 logistics-planning cover completion

- Status: the warehouse-operations image is live as the article hero, blog-list cover, and Open Graph image for `/blog/logistics-planning`.
- Changed: Sanity `heroImage` on `post-logistics-planning`; no body or SEO content changed.
- Verified: article, blog index, and sitemap return 200; selected asset hash appears in the hero, card, and Open Graph metadata.
- Unresolved: none.
- Next: no action required unless the user wants a different crop or cover image.
- Risk: preserve the current hero asset reference when editing article metadata or body images.
- 2026-10-07: AGV Forklift dashboard layout passed the optimized Next.js production build; the live article and product routes return `200`, and the article HTML includes both forklift models, their images, and parameter values.
- 2026-10-07: Lifting AGV product-specification cards passed six focused injection test cases and an optimized Next.js production build. After deployment, `/blog/lifting-automated-robot` returned `200` with both models and requested parameters, while `/products/lifting-agv` returned `200`.
- 2026-10-07: Created `post-fleet-automation-solutions-cold-chain-logistics-challenges` with 53 body blocks, including one hero/OG image, two JPEG body images, and one GIF body image with descriptive alt text and captions. Production article, GIF asset, and sitemap return HTTP 200; all three body-media alt texts render in the article HTML.
- 2026-10-07: Created `post-automated-stacker-crane-automated-warehousing` with 58 body blocks, including a Sanity hero/OG image and four supplied inline images with descriptive alt text and captions. Production article and sitemap return HTTP 200; all four body-image alt texts render in the article HTML.
- `npm test` passes all three visitor-tracking behavior tests.
- `npm run build` succeeds and includes the three `/api/track/*` dynamic routes.
- Production `POST` requests to `/api/track/visit`, `/api/track/pageview-complete`, and `/api/track/conversion` each return success.
- Production D1 readback confirms the deployment check recorded source/medium attribution, one pageview, `12` seconds of duration, and the linked conversion event.
- Remote `main` includes deployment commit `870fc0d`; the Cloudflare OpenNext deployment was run after the remote SHA was confirmed.
- Manufacturing Logistics DOCX conversion: `137` source paragraphs, `3` hyperlinks, `missing_count: 0`.
- Published `/blog/manufacturing-logistics` with `136` English-only Sanity body blocks.
- Sanity readback for `/blog/manufacturing-logistics` verified document `post-manufacturing-logistics`, canonical `/blog/manufacturing-logistics`, `136` body blocks, and all `3` expected links.
- Production `/blog/manufacturing-logistics` returns `200`, includes the exact title, includes `BlogPosting`, contains all `3` expected links, and appears in `/sitemap.xml`.
- Uploaded layout diagram asset `image-9dc675b22d6612856a8a6a010efd862fe03c6f3b-434x705-png` to Sanity.
- Sanity readback for the shared composite robot machine-tending layout post shows body count `308`, image block count `1`, the expected caption, alt text, asset reference, CDN URL, and dimensions `434x705`.
- Production `/blog/how-we-designed-a-shared-composite-robot-machine-tending-layout-for-an-unmanned-workshop` returns `200`, includes the exact title, includes `BlogPosting`, contains the new image asset ID and caption, and remains present in `/sitemap.xml`.
- The Sanity CDN image URL returns `200 image/png`.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.
- Published `/blog/how-to-automate-a-factory-without-automating-the-wrong-processes` with `89` body blocks, `8` H2 headings, `2` H3 headings, one comparison table, and all three expected source links.
- Sanity readback confirms the exact title, canonical URL, SEO metadata, `noindex: false`, preserved table, and expected links.
- Production `/blog/how-to-automate-a-factory-without-automating-the-wrong-processes` returns `200`, includes the exact title and `BlogPosting`, renders all expected links, and is present in `/sitemap.xml`.
- Published `/blog/robot-control-system-for-agvs` with `84` English-only body blocks.
- Sanity readback confirms document `post-robot-control-system-for-agvs`, the exact title, canonical `/blog/robot-control-system-for-agvs`, publication timestamp, and `noindex: false`.
- Production `/blog/robot-control-system-for-agvs` returns `200`, and production `/sitemap.xml` returns `200` and contains the article URL.
- Sanity readback for `/blog/robot-control-system-for-agvs` confirms three `imageWithAlt` blocks with alt text, captions, 1672×941 dimensions, and public Sanity CDN URLs. The architecture image is both the hero and SEO Open Graph asset.
- Production `/blog/robot-control-system-for-agvs` renders all three uploaded image asset references and captions; each image CDN URL returns `200 image/png` and the article remains in the production sitemap.
- The Project Review reset regression test passes, `npm test` passes all four tests, and `npm run build` succeeds.
- Remote `main` includes contact-form fix commit `72619f8`; Cloudflare Worker `30293f39-fa91-4e9e-a55d-8923cedc8702` has 100% traffic.
- Production `/contact` returns `200` and its deployed JavaScript captures the form before the asynchronous contact request, then safely resets that saved reference.

## Unresolved issues
The local RCS visual-update commit is pending a remote push because GitHub returned a connection reset and then an empty reply on 2026-09-09. The Sanity publication, production article, image CDN assets, and sitemap were independently verified and are already live.

No open issue for the Manufacturing Logistics publication or the shared composite robot layout image upload.

No open issue for the 2026-09-04 factory-automation article publication. A wide image can be added later if the user wants a cover image.

Historical website inquiries cannot currently be counted from D1 because `form_submissions` has not been created. Check the configured inquiry mailbox for historical submissions; apply the existing schema before relying on database reporting for new submissions.

Google Search Console may continue showing the historical `/api/track/visit` `404` examples until its next recrawl. The production endpoint has already been verified as successful.

The only unrelated local git status item is the pre-existing modification to `../public/assets/site-shell.min.js`; it was not committed or changed intentionally during this migration.

## Recommended next step
- Check Search Console Crawl Stats again after one to two weeks. New `/api/track/visit` requests should no longer appear as `404`.
- Apply `database/form_submissions.sql` to production `FORM_DB`, then validate a real contact submission is both emailed and stored before presenting inquiry statistics.
- If the user wants the portrait layout diagram to also appear as a blog cover, create or request a wide cover version first; do not use the current portrait image as a wide hero without approval.

## Risk areas not to touch
- Do not remove the `visitor_sessions`, `visitor_pageviews`, or `visitor_conversions` D1 tables while the legacy `site-shell` tracking calls remain active.
- Do not treat an empty or missing `form_submissions` table as zero inquiries; historical submissions may exist only in the configured Resend destination mailbox.
- Do not recreate `/blog/how-we-designed-an-inline-robotic-screw-fastening-system-for-notebook-keyboards` unless the user explicitly asks to restore it.
- Do not remove the existing `/blog/autonomous-forklifts` to `/blog/agv-forklift-meaning` redirect from `middleware.js`.
- Do not re-import the patched existing posts unless the supplied Word content is intended to replace the full Sanity body and existing images/videos are preserved or re-added.
- Do not re-import `/blog/manufacturing-logistics` unless the supplied Word content is intended to replace the already published Sanity body.
- Do not add frontend static overrides for these posts unless Sanity rendering fails.
- Do not remove `../public/videos/machine-tending-cell-receiving-agv.mp4` unless the Sanity `videoEmbed` source is changed or removed first.

## 2026-09-16 latest blog completion

- Status: manufacturing digital twin article is live; article and sitemap verified.
- Changed: `content/blog/3d-digital-twin-system-for-manufacturing.md`, Sanity post, WORK_LOG and HANDOFF.
- Verified: 67 source-faithful body blocks, five headings, seven added contextual links plus the source contact link; page/sitemap/link targets 200; canonical and BlogPosting present; no noindex.
- Unresolved: none for this publication. Source contains no images, so no cover was added.
- Next: add user-supplied visuals if requested.
- Risk: preserve unrelated `public/assets/site-shell.min.js` changes; retain Portable Text markDefs and span marks when editing.

## 2026-11-16 latest blog completion

- Status: `/blog/what-is-a-vertical-lift-module` is live and appears in the blog index and sitemap.
- Changed files: `content/blog/what-is-a-vertical-lift-module.md`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`; the Sanity post was created.
- Verified results: 74 source paragraphs rendered; four main headings, nine subheadings, four bullet items, and two source links preserved; article, blog index, and sitemap return HTTP 200; canonical and BlogPosting present.
- Unresolved issues: none for publication. No image was supplied, so the post has no cover image.
- Next step: add a cover and inline images if supplied by the user.
- Risk area: retain the published Sanity body and links when adding media; use Sanity `imageWithAlt` blocks and avoid frontend overrides.

## 2026-11-16 latest VLM media completion

- Status: five unbranded VLM images and the selected cover are live on `/blog/what-is-a-vertical-lift-module`.
- Changed files: five `content/blog/assets/vlm-*-unbranded.png` images, `scripts/add-vlm-images.mjs`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`; Sanity body, hero, and SEO Open Graph image updated.
- Verified results: 78 body blocks including five inline images; cover and Open Graph reference match; article, blog index, sitemap, and all five image CDN URLs return HTTP 200; original 74 Word paragraphs and links remain on the live page.
- Unresolved issues: none for media publication.
- Next step: no action required unless the user supplies further images.
- Risk area: edited images were generated for brand removal and may differ in fine equipment or packaging details; use the preserved originals for technical validation.

## 2026-11-19 latest AGV ROI article completion

- Status: `/blog/agv-roi-calculation` is live and appears in the blog index and sitemap.
- Changed files: `content/blog/agv-roi-calculation.md`, `docs/WORK_LOG.md`, and `docs/HANDOFF.md`; the Sanity post was created.
- Verified results: 80 Sanity body blocks, four tables with 18 data rows, three source links, correct ROI calculations, canonical URL, and HTTP 200 for the article, index, and sitemap.
- Unresolved issues: none for publication. The source document contains no images, so no cover image was added.
- Next step: add a cover or inline images if supplied by the user.
- Risk area: retain the four tables, formulas, and source links when adding media or editing the post.

## 2026-11-21 - Heavy load AGVs in heavy manufacturing

- Published Sanity post `post-heavy-load-agvs-in-heavy-manufacturing` from the supplied English Word document. Source file: `content/blog/heavy-load-agvs-in-heavy-manufacturing.md`, source commit `117e813`.
- Verified 66 body blocks, one comparison table and both original internal links. The public article returns HTTP 200 and renders the table and closing paragraph. The blog index and sitemap both include the article URL.
- No cover image was supplied. No pending release steps.

## 2026-11-21 - Multilingual release

- Status: multilingual implementation is live. Production verification completed on 2026-11-23; see the latest entry below.
- Changed files: app routes, shared localization components, lib/i18n dictionaries and routing, Sanity translation schema/importer, native shell localization and browser checks. See docs/MULTILINGUAL.md.
- Verified: production build, 18 existing tests, desktop/mobile locale checks, form contracts with intercepted submissions, localized redirects, three-language search and 30 current Sanity translations.
- Remaining: native-language editorial review of initial machine translations. Other blog articles do not yet have published translations.
- Risk areas: new English main-page wording needs dictionary updates; a changed English article raises a revision warning on its translation. New published Sanity translations become available after the 60-second availability cache refresh.

## 2026-11-23 - AGV ROI media publication

- Status: two inline images and the selected English payback-chart cover are live at `/blog/agv-roi-calculation`.
- Changed records: Sanity `post-agv-roi-calculation` body, heroImage and SEO ogImage; project work log and this handoff. No frontend code was changed for this request.
- Verified results: article/index/sitemap HTTP 200, both inline figures present, cover and Open Graph match, both CDN assets byte-identical to the supplied JPEGs, original 80 blocks and four tables retained.
- Unresolved issues: none for this media request. Previously pending multilingual frontend changes remain separate in the worktree.
- Next steps: no further publication action required for this request.
- Risk areas: image figures use different example assumptions; captions explicitly distinguish them from the article's worked calculation.


## 2026-11-23 - Dual Roller Lift Robot production release

- Status: `/products/dual-roller-lift-robot` and `/fr`, `/de`, `/es` equivalents are live. The product overview, header and footer link to the new detail page.
- Changed files: `lib/dual-roller-lift-robot.mjs`, `components/products/DualRollerLiftRobot.jsx`, catalog registry/renderer, navigation, locale dictionaries/routes/page keys, `public/products/dual-roller-lift-robot.webp`, browser regression script and design/plan documents.
- Verified results: 19 unit tests, Next/OpenNext builds, eight product desktop/mobile checks, four overview-to-detail navigations, translated page titles, 13 parameter rows, image loading, canonical/hreflang and sitemap. All 117 localized routes plus the existing English lifting product returned 200, with 38 sitemap URLs per added language. Public image SHA-256 matches the committed WebP. Existing multilingual browser regression also passed, including SPA navigation to translated blog specification cards.
- Release: source `7ddb65f`, preceded by page-context fix `48a290c`, pushed to main before deployment. Active Cloudflare Worker `07a505d6-66f9-42ea-984d-2e9aab67fdc4`.
- Unresolved issues: no blocking publication issues. Roller payload and lift travel remain project-specific as authorized by the user's continuation.
- Next steps: replace project-specific labels when the actual engineering specification becomes available.
- Risk areas: the selected mobile-base values are explicitly a reference configuration, not a verified rating of the pictured machine. Initial locale copy has not received native-language editorial review.

## 2026-11-23 - Airfreight AGVs publication

- Status: `/blog/airfreight-agvs` is live and listed in the blog index and sitemap.
- Changed files: `content/blog/airfreight-agvs.md`, `docs/WORK_LOG.md`, `docs/HANDOFF.md`; Sanity document `post-airfreight-agvs` created.
- Verified results: 78 body blocks, all 79 source paragraphs preserved, six H2 and thirteen H3 headings, four original links, HTTP 200 for article/index/sitemap, correct canonical and BlogPosting metadata. Desktop/mobile checks passed without overflow or browser errors.
- Unresolved issues: none for this publication. No images were supplied, so the article has no cover.
- Next steps: add images or a cover if the user provides them.
- Risk areas: retain the ULD-specific terminology, named case examples and source links in future edits. This request published the English source; translated article versions were not requested.

## 2026-11-24 - Airfreight edited cover

- Status: four cleaned image files delivered locally; the third image is live as `/blog/airfreight-agvs` cover, share preview and blog-list image.
- Changed records/files: Sanity `post-airfreight-agvs` heroImage and SEO ogImage; WORK_LOG and HANDOFF. Edited files and ZIP are in `D:/推文文件/所有博文/博文11.24/已去标识`.
- Verified results: all 78 body blocks and publication fields preserved, article/index/sitemap HTTP 200, selected image confirmed in hero/Open Graph/index, CDN hash matches the local edited file.
- Unresolved issues: none for image cleanup or cover publication.
- Next steps: no action required. The three remaining edited files are available if inline placement is requested.
- Risk areas: image_gen edits can change fine equipment details. The source photographs were not overwritten.
