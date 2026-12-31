# Work Log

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

## 2026-12-31 — Contact 头图与语言菜单对比度

- Contact 页首采用 ASRS 相同的白底面包屑、全宽图片、深蓝遮罩、常规字号标题和橙色按钮；按钮跳转至本页项目咨询表单。头图桌面 560px、手机 620px，英、法、德、西语按钮文案均有对应翻译。
- 修复深色导航改版后语言下拉菜单白底配白字的问题，菜单项改用深蓝色并保留浅色选中态。公共 HTML 缓存版本更新为 `20261231-contact-hero-lang`。代码 `ee5704d` 先进入 main，Worker `35f0418c-7337-4b13-bbde-0ce618ba1161` 已部署。
- `npm test` 31 项和构建通过。正式站四语 Contact 在 1440px 与 390px 下均为 200，头图高度与 ASRS 相同、按钮橙色且无横向溢出，CSS/JS 无 404；Software 和 Blog 的语言菜单能显示 English、Français、Deutsch、Español，文字颜色为 `#102a56`。

## 2026-12-31 — 全站深色导航栏

- 参照用户提供的深色导航示例，将公共页和博文页顶部统一为深海军蓝背景、白色 Coolyne 标志与白色紧凑导航；移除桌面端重复的 Home 文字入口，标志仍可返回首页。咨询按钮保留 Coolyne 橙色。产品、方案、案例菜单支持悬停和点击展开；博文页补齐平板和手机菜单。代码 `4ba23da` 先进入 main，Worker `6d05ca3e-d017-4700-a282-bc7b168c4aca` 已部署。
- 公共页面缓存版本更新为 `20261231-dark-header`，避免普通网址继续引用旧哈希样式。`npm test` 31 项通过，构建通过。本地四语 1290px 导航无重叠，1280px 与手机使用展开菜单；正式站首页、Solutions、Blog、Contact 及法德西 Solutions 普通网址均为 200，深色背景 `#061a2f`、橙色按钮 `#ff842b`、白色 logo 正常，CSS/JS 无 404，手机菜单可展开且无横向溢出。

## 2026-12-31 — 页脚位置纠正、Software 头图高度和 Contact 样式恢复

- 按截图把 Facebook、LinkedIn、YouTube 三个图标从右侧订阅区移到左侧品牌栏四个联系方式按钮下方；未显示 Follow Us。公共页、博文页和旧版动态页脚均已同步，代码 `9cceb87` 先进入 main，再部署 Worker `62bea0a0-0f9f-4492-a651-0fb0e1b73863`。
- Software 头图高度与 ASRS 统一：桌面 560px、手机 620px。代码 `7cc512c` 已进入 main 并部署 Worker `9349a8fa-315c-46af-8a55-4d93ece22270`。
- Contact 页面因旧 HTML 缓存引用已失效的 CSS 文件而出现排版散乱。将公共页面缓存统一切换到新版本 `20261231-assets-1`，代码 `24bb52e` 进入 main，Worker `3fb557e7-78f9-4cd7-8720-2716aa432cc3` 已部署。正式站 Contact、Solutions、ASRS、Software、Blog 在 1440px 与 390px 下均为 200，CSS/JS 无 404，页脚图标位于左侧且无横向溢出；Software 与 ASRS 的头图高度分别一致为 560px、620px。Contact 桌面截图确认导航和头图排版恢复。
- 风险：后续部署如更换 Next 的哈希样式资源，需同步更新公共页面缓存版本，否则旧 HTML 可能引用已删除的资源。

## 2026-12-31 — 页脚社交图标移至订阅区下方

- 在公共页脚与博文页脚中移除 Follow Us 标题，三个社交图标紧接订阅表单。桌面图标靠订阅区右边界，手机按订阅区左边界排列。公共资源目录的 `site-shell.css` 和 `site-shell.js` 是构建时同步的源文件，已一并修改并更新资源版本号。代码 `2376075` 先进入 main，Worker `6b3d1b6c-46ba-42e4-bdaa-174807349abe` 已部署。
- 正式站 Solutions 与 Blog 页脚的普通和刷新网址均返回 200。桌面与手机各有三个图标，无 Follow Us，图标与表单间距 12px，页面无横向溢出。

## 2026-12-30 — Software 页首统一

- Software 页首沿用方案详情页的白底面包屑、全宽图片、深蓝遮罩、常规字重标题和 Coolyne 橙色按钮。标题中的 Software 改为白色以保证对比。代码 `12c0fb2` 进入 main 后，Worker `6d57a94f-0c51-4bad-8c65-dfe55ad602b3` 已部署。
- 本地桌面预览与手机宽度检查通过；正式站英、法、德、西四语普通网址均返回 200，遮罩、面包屑和橙色按钮生效，手机无横向溢出。`lib/public-page-cache.mjs` 为此路由使用新缓存标识，普通网址直接获取新版。

## 2026-12-30 — Material Handling 与 Picking 页首排版

- 将页首标题调整为与 ASRS 接近的字号并取消加粗，按钮改为 Coolyne 橙色，加入 Home / Solutions / Material Handling 白底面包屑。代码 `4785138` 和 `f11b80e` 已合入 main，Worker `c1454d37-19a2-4cb4-9f03-248d260618fb` 已部署。
- 正式站普通网址与刷新网址均显示新版。桌面标题为 46px、手机为 34px、字重 400，按钮为 `#ff842b`。Solutions 与 ASRS 的桌面和手机页面返回 200，无乱码或横向溢出，用户随后确认两页已正常显示。
- Material Handling 加深深蓝遮罩，Picking 同步使用白底面包屑、全宽大图、深蓝遮罩、常规字重标题和橙色按钮。代码 `3a0d3e2`、`214673b` 已进入 main，最终 Worker `123bc461-9619-4db7-9ca1-896a0c20bd99` 已部署。两页正式实时桌面和手机页面返回 200，标题分别为 46px 和 34px、字重 400，遮罩与橙色按钮生效且无横向溢出。
- 两页普通网址曾命中旧缓存。`a80b8b2` 为这两条路由更新缓存标识并先进入 main，Worker `6a48e7f7-20ca-4694-a914-60af64939270` 部署后，普通网址均返回 200 和新遮罩、橙色按钮，手机无横向溢出。

## 2026-12-30 — ASRS 大图文字叠加、两处联系区居中及 VDA 5050 四语博文

- 将 Solutions 总览和 ASRS 详情的联系区标题、说明、按钮整体居中。提交 `fafa71c` 先进入 main，再部署。正式站两页在 1440px 与 390px 下，容器及三项内容的水平中心一致且无横向溢出。
- 将 ASRS 详情页首从双栏改成参考图式的全宽大图：面包屑置于白底区域，标题、说明和两个咨询入口叠放在图片左侧，深蓝渐变和橙色主按钮使用 Coolyne 主题色。修正德语手机长标题的换行边界。提交 `3ea0fd5`、`756be6a`、`29a7b9e`、`8835c07` 依次进入 main，最终 Worker `af7f8deb-fd9d-47b8-b983-42060cabb723` 承载 100% 正式流量。OpenNext 构建通过；本地及正式实时英、法、德、西四语在 1440px 与 390px 的八个页面均为全宽图片、文字在图片内、无横向溢出，正式图片全部解码成功。四语普通 URL 的旧缓存刷新后也均命中新版橙色按钮。
- 从用户提供的 `VDA_5050_Coolyne.docx` 发布 `/blog/vda-5050-agv-amr-interoperability`，同时发布法、德、西语全文、标题、摘要、SEO 与封面替代文字。来源与三份翻译 Markdown、原创新封面已提交为 `5fdd5bc`；四份 Sanity 文档和封面资源已创建并逐字段回读一致。正文保留原文全部非表格段落与四处链接，将重复的架构示意整理成网页对照表。四语详情页、博客列表和站点地图均返回 200；四页 canonical、互指 hreflang、封面、正文链接和表格正确。

## 2026-12-30 — Solutions 与 ASRS 对齐导航版心

- 用户截图指出上一轮只统一了页面内部边界，正文仍比导航两侧各缩进约 60px。根因是两页正文固定为 1320px，而导航按站点变量最大 1440px。将 Solutions 总览和 ASRS 详情的面包屑、正文、视频、联系区及 ASRS 关联入口统一为导航所用宽度变量；760px 以下沿用导航的手机边距。代码 674ba12 已先合入 main，OpenNext 构建通过，正式 Worker 7251e9e3-3977-4954-93c0-a64962a6eb76 承载 100% 流量。
- 本地 1622/1463/1024/760/600/390/320px 下所有目标区块与导航容器的左右边界一致且无横向溢出；1622px 时均为左 91px、右 1531px。正式站英、法、德、西两页在桌面及手机的实时页面均返回 200 并精确对齐；四语两页的八个普通 URL 旧缓存过期后均命中新版并再次验证对齐。

## 2026-12-30 — Solutions 与 ASRS 主体边界统一

- 对照截图实测：Solutions 总览与 ASRS 正文、联系区原本均使用同一 1320px 版心；ASRS 页尾三个关联入口沿用更宽的共享容器。仅对 ASRS 入口加专用容器，桌面使用与正文相同的 1320px/64px 宽度规则，手机使用 40px 页边距；其他详情页入口不变。代码 09d71d4 已先推送 main 和工作分支，OpenNext 构建通过，Worker 89780f73-134a-4786-ba20-58d184788675 承载 100% 流量。
- 本地 1463/1024/390px 的 Solutions 与 ASRS 各区块左右边界一致；正式站英、法、德、西两页的实时和普通 URL 均返回 200，桌面正文、联系区及 ASRS 入口边界一致，手机无横向溢出。旧普通 URL 缓存经重新验证后均命中新版；当前 API 凭据不能执行 Zone 缓存主动清除（Cloudflare 10000），后续更新需留意缓存刷新。

## 2026-12-30 — ASRS 相关入口去标签并对齐

- 按截图仅调整 ASRS 详情页末尾的 Related Pathways 区域：移除可见的橙色小标签，保留说明文字和三个链接，并使桌面说明与链接块在同一水平中线上；手机继续上下堆叠。其它页面使用的共用相关入口组件保持原样。代码 1745593 已先合入 main，OpenNext 构建通过，正式 Worker 41aa5472-e9f2-49e2-a151-f547f466c4c4 承载 100% 流量。
- 本地 1500/1024px 的说明与链接中心线差为 0；390px 无横向溢出。正式四语实时及普通 ASRS URL 均返回 200，橙色小标签不存在、三个入口保留，普通缓存已刷新。

## 2026-12-30 — ASRS 详情页作为四方案样板统一版式

- 先单独改造 `/solutions/asrs`：采用 Solutions 总览同款白底面包屑、双栏首屏、细线指标与能力说明、三段交错图文场景、原 YouTube 工作流程视频、接口说明及浅灰蓝咨询区。原有三张场景图、接口图、两个首屏咨询入口、接口时序信息和咨询弹窗保留。其余三个核心方案详情页未改。
- 代码 3803eec 已先合入 main；随后 52666ae 补齐法、德、西三语完整标题及按页面裁剪的词典键，并先合入 main。OpenNext 构建及 31 项测试通过，正式 Worker e0548440-e080-4b0c-8a20-52f1f3f847e0 承载 100% 流量。
- 四语正式实时页面均返回 200，完整标题与三项场景、视频 ID 和各语种联系路径正确；英文线上六张图片解码成功、视频点击后生成原 YouTube iframe；本地 320px 四语及正式手机无横向溢出。四语普通 URL 缓存均已刷新为最新标题。

## 2026-12-30 — Solutions 两张图片显示完整

- Picking 原图 2172×724，固定 1.45 比例居中裁切导致右侧机器人缺失；改为靠右取景，使机器人完整进入画面。Software 原图 1304×664，固定比例裁掉左侧 `MES`；改为按原图比例完整显示。仅修改 `components/solution-overview.css`，提交 392f881 已先合入 main，OpenNext 构建通过，正式 Worker f15788ea-e9b4-4be8-8412-fff4ae2b37a6 承载 100% 流量。
- 本地 1280px/390px 视觉复查两图主体完整，手机无横向溢出；四语正式实时页均返回 200 且引用新 CSS，线上两张原图成功解码。四语普通 URL 缓存已刷新为新 CSS。

## 2026-12-30 — Solutions 联系区左对齐

- 按截图将总览页底部联系区的标题、说明及按钮与上方正文统一左边线；桌面沿用 1320px 容器及 64px 页边距，手机沿用 40px 页边距。仅修改 `components/solution-overview.css`，提交 a26bd13 已先推送 main，OpenNext 构建通过，正式 Worker bdd9be02-3dfa-4caf-8622-d2e42804b175 承载 100% 流量。
- 本地 1440/1024/390px 与正式页 1024/390px 实测左右边线差为 0，手机无横向溢出；四语正式页实时请求返回 200，四语普通 URL 缓存已刷新为新 CSS。

## 2026-12-30 — Solutions 视频核查与撤回

- 核查改版前 `SolutionOverviewBody`：总览页保留的是 `WarehouseFlowSimulation` 动态演示，并无独立 YouTube 嵌入。ID `0wC9z_BRhcs` 属于首页的仓库自动化视频。
- 曾将首页视频试放总览首屏右栏；用户明确表示若原总览页没有该视频就不要添加。已以 c78ede1 撤回 f493c65，并在重新构建后部署 Worker 56e5a471-3588-44bc-91a4-659ddc0cfb78。四语普通 Solutions URL 均恢复数据区和原系统大图，英文全新查询参数也确认无视频。

## 2026-12-30 — Solutions 总览移除两个方案入口

- 按截图从 `/solutions` 的横向目录和对应图文分区移除 Goods-to-Person Picking System、Machine Tending Automation；总览保留 ASRS、Material Handling、Picking & Fulfillment、Software 四个核心方案。两个方案的独立详情页及站内其他入口未修改。代码 1a34792 已先合入 main，OpenNext 构建通过，正式 Worker 5851573b-538e-4e21-b7f1-36759fef0b02 承载 100% 流量。
- 英、法、德、西四语正式实时及普通 `/solutions` 均返回 200，目录与分区均为 4，系统协同大图仍在；手机端无横向溢出。两个独立详情页仍返回 200。普通 URL 的法/德/西语曾短暂命中旧缓存，随后均刷新为新版 HIT。

## 2026-12-30 — Solutions 总览页改为参考页式编辑布局

- 按用户提供的 Hai Robotics 页面布局重排 `/solutions`：白底面包屑、左右分栏介绍与深蓝数据区、居中的系统协同大图、横向方案目录、图文交替的方案章节、交付步骤与浅灰蓝联系区。保留原有 `/downloads/home-smart-logistics-solutions.webp` 大图，并允许点击查看原尺寸；补齐 CMS 当前仅返回两张卡片时缺少的四个方案入口，优先使用 CMS 已有内容，补充法/德/西译文。代码 10c9282 已先合入 main。
- OpenNext 构建及 31 项测试通过。正式 Worker d96f960c-2ddb-4d2b-85b3-c6593d0cd020 承载 100% 流量；英、法、德、西四语实时及普通 `/solutions` 均返回 200，均显示 6 个方案分区和本地化文案。正式站六张方案图及系统大图全部成功解码，手机端无横向溢出。英文普通 URL 曾短暂命中旧缓存，随后刷新为新版 HIT。

## 2026-12-29 — FAQ 改为博文式单栏排版

- 将 FAQ 从深色双栏首屏、侧栏卡片与卡片式问答改为博文详情同款白底单栏：面包屑、标题与简介、六类目录、分节标题、细线分隔的原生折叠问答及浅灰蓝联系区。保留原有 6 类 18 条问答、FAQPage 结构化数据和四语内容；代码 6157a59 已合入 main。
- OpenNext 构建及 31 项测试通过；本地桌面和手机视觉预览通过，目录和问答展开正常。正式 Worker 7d4b0e4f-adf2-489e-a3b7-b5bf5832e304 承载 100% 流量；英、法、德、西四语 FAQ 实时及普通 URL 均返回 200，6 类 18 问、联系文案和对应语种链接正常，手机端无横向溢出。

## 2026-12-29 — 博文详情联系区配色调整

- 将四语共用详情模板的深蓝联系区改为浅灰蓝渐变、深海军蓝标题、灰蓝说明文字及橙色按钮，并收紧桌面与手机端留白。代码 a03b178 已合入 main，OpenNext 构建通过，正式 Worker c207411c-43e6-48e1-a66c-b65a329451a9 承载 100% 流量。
- 本地 1440px、390px 视觉预览通过；正式站英、法、德、西四语 AGV Path Planning 详情页均显示新配色，按钮文案和目标链接按语种对应，手机端无横向溢出。

## 2026-12-29 — 四语博文详情页改为单栏阅读版式

- 参考用户提供的 Hai Robotics 详情页视觉结构，将共用 `app/blog/[slug]/page.js` 改为白底单栏：面包屑、标题与摘要、日期和分享、居中正文、正文内封面、文末两篇推荐和蓝色联系区。移除旧封面侧栏、正文侧栏、首屏按钮及产品/方案卡片与清单下载区。正文 Portable Text、图片、视频、表格和产品参数块仍由原数据渲染；封面与正文同图时避免重复。新增 `blog-detail.css` 和可复制文章链接的分享按钮，相关文章查询补充封面图，法/德/西文案同步补齐。
- 代码提交 0db4902 已先合入 main，OpenNext 构建和 31 项测试通过，Worker 8c0c19ae-6246-4790-8670-cadfec210919 承载 100% 流量。本地四语手机详情页均返回 200、无横向溢出；视频及产品参数文章样本通过。正式四语 AGV Path Planning 详情页实时及普通 URL 均返回 200，单栏、28 个正文段落、3 张正文图、2 条推荐、四语文案及链接正常；canonical 和 en/fr/de/es/x-default 互指保持正确。正式桌面和手机图片成功解码，分享按钮复制文章 URL。

## 2026-12-29 — 全站导航 Logo 缩小

- 按用户反馈将完整透明底 Logo 的桌面宽度从 108px 缩至 88px、手机从 88px 缩至 72px，仅修改 `app/globals.css` 的统一页头尺寸。代码提交 e52309a 先合入 main，OpenNext 构建通过，Worker 0fff963b-5230-427c-8c0b-3a697088078d 承载 100% 流量。
- 本地 1440px/390px 视觉预览及正式站浏览器实测确认图片加载成功、宽度分别为 88px/72px。英、法、德、西语首页、博客或产品页共 6 个页面的实时与普通 URL 均引用新 CSS；普通 URL 旧缓存已自动刷新。

## 2026-12-29 — 全站导航统一透明底完整 Logo

- 按用户补充的最终参考图，将三套导航页头 `public-shell`、`cms-page-shell`、`structured-site` 统一改为现有透明底完整 Logo 图 `coolyne-logo-transparent.png`，移除重复叠加的 `coolyne` 文字和小字，调整桌面及手机尺寸。正式代码提交 28e2d07 先合入 main，OpenNext 构建通过，Worker e4cf1c8e-b8ad-4cc6-a871-32564a2abea8 承载 100% 流量。
- 本地桌面 1440px 与手机 390px 预览均确认透明图正常加载、完整显示。正式站原图返回 200；英、法、德、西四语各抽查首页、关于、产品、博客列表、博文详情、案例页，共 24 页绕过缓存及普通 URL 请求均为 200 且页头只使用同一完整 Logo。普通 URL 的旧缓存过期后已自动刷新并复查通过。

## 2026-12-29 — 博客列表卡片去除小字

- 按截图移除四语博客列表所有卡片的分类、日期和“Read article”小字，保留封面图、标题、摘要及封面和标题的文章链接。同步删除闲置样式，并将多语检查脚本改为验证标题链接与小字缺席。代码提交 eb3a6af 先合入 main，OpenNext 构建通过，Worker 8d23e4d7-c297-403f-8852-bb2a3aeee2c8 承载 100% 流量。
- 英、法、德、西四语正式博客列表各 91 张卡片，实时及普通 URL 均返回 200；每页分类/日期行与阅读按钮均为 0，标题和图片链接各 91 个。英文普通 URL 短暂命中旧缓存，随后刷新为 HIT。`check-multilingual.mjs --blog-index-only` 对正式站通过。

## 2026-12-29 — 首页页头恢复 coolyne 字样

- 按最新要求撤销仅图标的首页页头改动（revert 提交 77f6cd0），恢复现有图标与 `coolyne` 文字组合；小字继续隐藏。提交先推送 main，再完成 OpenNext 构建并部署 Worker 6d557f68-814c-403f-bdc9-d3501d667610，目前承载 100% 流量。
- 正式站英、法、德、西四语首页绕过缓存及普通 URL 均返回 200，核对页头图标、`coolyne` 字样存在，小字不存在。英文普通 URL 曾短暂命中旧缓存，过期后自动刷新并复测为 HIT。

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

- Published the four supplied figures to the article in Sanity. Placed the battery enclosure, architecture diagram, drive components illustration and converter diagram beside their corresponding explanations.
- Source commit `da76945` preceded publication. Sanity readback confirmed the original content and cover with four additions. Both desktop and mobile checks loaded the four images in order with all three tables and no horizontal overflow.

## 2026-12-14 - Wide input voltage for AGVs and AMRs

- Published the supplied Word article in Sanity at `/blog/wide-input-voltage-agv-amr`. Preserved all three tables and six original links. The four product links from the comparison table appear immediately beneath it.
- Used the built-in image generator for the cover, showing an unbranded industrial mobile robot with its battery and power modules visible. Saved the 1672 × 941 WebP in `content/blog/assets`.
- Source commit `e04f530` reached main before publication. The public article, blog index and sitemap returned 200. The index and sitemap list the article. Verified the sharing image, three tables, six links and cover loading at 1440px and 390px.
- Rechecked the earlier wireless charging article. Its diagram cover appears in the blog index and sharing metadata.

## 2026-12-09 - AGV wireless charging article figures

- Uploaded two user-supplied figures to Sanity and inserted them into `/blog/agv-wireless-charging`: the inductive charging diagram after the working-principle explanation and the charging-pad photograph after the dedicated-station description.
- Converted the sources to 850 × 381 lossless and 864 × 511 WebP. Source commit `00449aa` preceded the CMS write. Sanity preflight and readback passed; the 53 original blocks, cover and metadata were preserved, and the article now has 55 blocks.
- Public article returned 200 with both figures and two tables. Both images decoded at 1440px and 390px with no horizontal overflow. No frontend deployment was needed.

## 2026-12-09 - AGV wireless charging article

- Published the supplied English Word article in Sanity at `/blog/agv-wireless-charging`. The prepared source and illustrative cover were already committed as `23b6031`; the cover upload script was pushed as `8f441d4` before the CMS write.
- Preserved 53 body blocks, including two comparison/calculation tables and seven original links. Sanity read, create, update and asset dry-runs passed; the cover was uploaded as hero and sharing image.
- Verified public article, blog index and sitemap HTTP 200 and slug inclusion; desktop and mobile browser checks confirmed the cover loaded, both tables rendered and no horizontal overflow. No frontend deployment was required.

## 2026-12-08 - Outdoor AGV article photos

- Uploaded two user-supplied images to Sanity and inserted them into `/blog/outdoor-agv`: the outdoor forklift beside the forklift AGV explanation, and the tugger with trailers beside the industrial-park example.
- Converted the images to 1095 × 908 and 600 × 342 WebP files. Source commit `4bc1eb8` reached main before the CMS update. Sanity preflight and readback passed; 100 original body blocks, the cover and metadata were preserved, and the article now has 102 blocks.
- Public HTML contains both images. Desktop and mobile browser checks confirmed both decode, the comparison table remains, the page returns 200 and has no horizontal overflow. No frontend deployment was required.

## 2026-12-08 - Outdoor AGV article

- Published the supplied English Word article in Sanity at `/blog/outdoor-agv`. Preserved 100 non-empty paragraphs, 11 links, and the indoor/outdoor AGV comparison table as 100 body blocks including one table.
- The Word file contained no image. Created an unbranded illustrative outdoor forklift AGV cover using the built-in image generation tool, saved a 1672 × 941 WebP, and uploaded it as both hero and sharing image.
- Sanity read/create/update and asset dry-runs passed. Source commit `daa8f6a` reached main before CMS publication. ISO 3691-4:2023 was checked against ISO's published standard page.
- Verified article, blog index and sitemap HTTP 200, cover and table in public HTML, and loaded cover at 1440px and 390px with no horizontal overflow. No frontend deployment was required. Screenshots are in `ceshistitch/outputs/outdoor-agv-*.png`.

## 2026-12-05 - Localized blog card titles and excerpts

- Updated the blog index to use the site dictionaries for card text when a full article translation is pending. Reused existing translations for 68 articles and added French, German and Spanish titles and excerpts for the six recent articles with missing entries.
- Each localized index shows 84 articles. Ten cards link to published translations and 74 cards link to the English articles with a localized reading label. Card text and image alt text follow the selected site language.
- Source `4e153bc` reached main before Worker `6f87c9e0-8ff4-4bec-927e-01669c134c1a` went active at 100%. All 23 tests and the OpenNext build passed. Production desktop/mobile language-menu checks, catalog checks, article link samples and sitemap checks passed. Evidence is in `ceshistitch/outputs/localized-blog-card-copy`.
- Cloudflare returned 100146 for requested comparison version `9ed5e0a8-10ea-4b93-9587-6c5f2e028b8a`. The pre-release production catalog reproduced the issue.

## 2026-12-04 - Forklift AI article inline image

- Compressed the user-supplied warehouse forklift image to a 1534 × 1025 WebP (207 KB) and placed it after the article's introductory description of autonomous pallet handling.
- Uploaded the image through Sanity as an `imageWithAlt` block with descriptive alt text and caption. The article now has 65 body blocks; the 64 original blocks, hero image, SEO fields and publication date were preserved.
- Sanity read/create/update dry-runs passed. Source commit `956d100` reached main before the CMS update. The public article, image CDN, blog index and sitemap return 200; desktop and mobile browser checks show the image loaded with no horizontal overflow. Evidence is in `ceshistitch/outputs/forklift-ai-blog`.

## 2026-12-04 - Forklift drivers and AI article

- Published the supplied English Word article in Sanity at `/blog/will-forklift-drivers-be-replaced-by-ai`. The source was committed as `7a32981` before CMS publication.
- Preserved the article's five links and BLS employment table in 64 Portable Text body blocks. The Word file contained no image, so an illustrative warehouse cover was created and uploaded as the hero and sharing image.
- Corrected the page's editorial introduction to reflect the article's main conclusion. Source `19549a6` reached main before Worker `fd26e55f-d2eb-4534-ae36-5967c0a49fcc` was deployed.
- Verified public article, blog index and sitemap HTTP 200; the index and sitemap list the slug, and the live article contains the corrected introduction, cover and table. Desktop and mobile screenshots are in `ceshistitch/outputs/forklift-ai-blog`.

## 2026-11-13 - Warehouse robots article images

- Uploaded the two user-supplied warehouse robot images to Sanity and inserted them after the goods-to-person and bin-based AS/RS explanations in `/blog/types-of-warehouse-robots`.
- Set the blue-bin AS/RS photograph as both the article cover and Open Graph image. The post now has 78 body blocks, including two `imageWithAlt` blocks.
- Passed Sanity create and update dry-runs before writing. Verified both image alt texts and the cover asset in the live article HTML, plus article and sitemap HTTP 200 responses.

## 2026-11-13 - Types of warehouse robots article

- Published `Coolyne_Types_of_Warehouse_Robots.docx` as a new Sanity post at `/blog/types-of-warehouse-robots`.
- Converted all 77 non-empty Word paragraphs, including eight H2 sections and five original Coolyne links, into importer-ready Markdown and 76 Portable Text body blocks. The source contains no embedded images.
- Confirmed the slug was absent before creation; the Sanity read, create dry-run, and update dry-run passed before publishing.
- Verified the live article, blog index, sitemap, complete source text, contact link, canonical URL, and BlogPosting metadata. No frontend deployment was required.

## 2026-10-29 - Blog Index Hero Label

- Removed the small `Blog` label above `All Blog Posts` on the blog index, without changing the heading, description, or article list.
- OpenNext production build passed; the live page returned `200`, rendered no hero label, and retained all 68 article entries.
- Source commit `30705aa` was pushed to `main` before Worker deployment `cca19eaa-b91e-4d58-9612-3e342cbd5a77`.

## 2026-10-08 - Internal API Search Indexing Isolation

- Added `X-Robots-Tag: noindex, nofollow` to every `/api/*` response through the shared middleware.
- Added the same header to `/assets/fonts/*`; Cloudflare routes font requests through the Worker before serving the static asset.
- Removed public `/api/markdown` references from structured-page metadata and the public `llms` index files; the sitemap does not generate API URLs.
- Added regression coverage for API and font headers and for excluding internal API URLs from public crawl resources. The full test suite and optimized OpenNext build passed. Production verifies both headers plus the absence of API URLs from the sitemap, `llms` files, and `/solutions/picking` HTML.

## 2026-10-07 - Lifting AGV Blog Specification Layout

- Reworked the parameter section on `/blog/lifting-automated-robot` to match the supplied lifting-AGV reference: each model title sits above a linked product image and a three-part dashboard for load/speed, lifting height, and navigation/accuracy/battery.
- Kept the six values from the reference for both 600kg and 1000kg models, with responsive stacking on narrower screens.
- Verified the optimized Next.js production build, deployed Worker, article rendering for both models and parameters, linked product page, and sitemap response.

## 2026-10-07 - AGV Forklift Blog Product Specifications

- Added 1600kg AGV Forklift and 1400kg Stacking AGV Forklift specification cards to `/blog/agv-forklift-meaning` after the introductory pallet-flow paragraph.
- Matched the supplied dashboard reference with a linked product image, rated-load ring, compact operating-specification panel, lifting-height meter, speed gauge, and positioning target. The layout adapts to narrower screens.
- Product images and links lead to `/products/agv-forklift`.
- Verified the optimized Next.js production build. Live article and product-page checks confirmed both routes return `200` and the article renders both models and their specification details.

## 2026-10-07 - Lifting Automated Robot Product Specifications

- Added a responsive product-specification section to `/blog/lifting-automated-robot` immediately after the introductory carrier-handling bottleneck paragraph.
- The section presents 600kg and 1000kg Lifting AGV cards with rated load, lifting height, no-load speed, navigation mode, positioning accuracy, and battery/charge information.
- Each product image and the accompanying product action now link to `/products/lifting-agv`.
- Verified the focused injection tests (6 total test cases), the optimized Next.js production build, the deployed article response, and the Lifting AGV product page response.

## 2026-09-14 - Warehouse Management System Guide Sanity Publication

- Published `Warehouse Management System: How WMS Manages Inventory and Warehouse Operations` from the supplied Word document at `/blog/warehouse-management-system-guide`.
- Converted 110 source paragraphs into 109 English-only Portable Text body blocks, preserving the WMS process flow, inventory and location management, receiving, putaway, picking, replenishment, traceability, deployment options, and WMS/WES/WCS/RCS integration boundaries.
- Added seven contextual Coolyne blog link marks across six unique target articles: WCS (in two relevant contexts), Goods-to-Person, AS/RS, automated warehouse picking, warehouse automation, and RCS. Retained the source contact link.
- Verified Sanity document `post-warehouse-management-system-guide` contains 109 body blocks and eight link marks. The production article and sitemap return `200`; the production HTML contains every expected internal article link and the contact link. No Cloudflare deployment was required because the blog route and sitemap read Sanity dynamically.

## 2026-09-09 - Robot Control System for AGVs Sanity Publication

- Published `Robot Control System for AGVs: What Is an RCS?` from the supplied Word document at `/blog/robot-control-system-for-agvs`.
- Converted the source into importer-ready Markdown and corrected the importer so `/blog/.../` metadata paths normalize to valid Sanity document IDs.
- Verified Sanity readback for document `post-robot-control-system-for-agvs`: canonical URL, `84` Portable Text blocks, published timestamp, and `noindex: false`.
- Verified the production article and `/sitemap.xml` both return `200`, and the sitemap contains the new article URL. No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-09-09 - Robot Control System for AGVs Visual Update

- Uploaded the three supplied RCS visuals to Sanity and added each as an `imageWithAlt` block in the matching system-architecture, multi-AGV traffic-control, and fleet-monitoring sections.
- Set the RCS system-architecture diagram as both the Sanity `heroImage` and SEO Open Graph image.
- Verified Sanity readback for all three image assets, alt text, captions, and dimensions; the production article renders all three images and captions, and the article remains in `/sitemap.xml`.

## 2026-08-03 - Unit Load ASRS Case Study Layout Alignment

- Applied the verified legacy Unit Load ASRS case-study structure to `/case-studies/projects/unit-load-asrs-pallet-handling`.
- Reused the compact ASRS template shared with the Mini Load page, preserving the configured YouTube process video, Sanity project content, reported storage and payback metrics, and responsive mobile stack.
- Verified `npm run build` successfully for all generated routes.

## 2026-08-03 - Mini Load ASRS Case Study Layout Alignment

- Rebuilt only `/case-studies/projects/mini-load-asrs-bin-storage` into the compact project-narrative layout used by the verified legacy Mini Load ASRS reference.
- Kept the existing YouTube process video, Sanity project content, and route metadata; the page now presents project name and background beside the video, followed by solution, results, reported metrics, and a consultation CTA.
- Added a responsive mobile stack without changing the other five case-study detail layouts.
- Verified `npm run build` successfully for all generated routes.

## 2026-07-30 - Real Case Study Migration

- Migrated six verified legacy projects into Sanity `caseStudy` documents, including the existing `automated-warehouse-upgrade` path.
- Added a filterable case-study listing and dedicated `/case-studies/projects/[slug]` detail template.
- Added locally hosted legacy project images under `case-study-assets/`; the production prebuild sync copies them to `public/images/case-studies/`.
- Added local-image metadata, project metrics, sections, specifications, scope tables, gallery, canonical metadata, JSON-LD, and sitemap coverage.
- Verified the Sanity queries, local page and image responses, sitemap coverage, and `npm run build`.
- Published Cloudflare Worker version `bc04b85c-a14a-4326-b8b6-7f3deb1b52b8` after pushing `main`; all six production routes return `200`.

## 2026-07-30 - Electronics Case Study Cover Correction

- Replaced the electronics manufacturer case-study card cover with the verified original production-floor image from the legacy case-study listing.
- Localized the source as `electronics-manufacturer-cover.webp`, updated the Sanity `coverImage`, and kept the existing detail-page gallery unchanged.
- Verified the updated Sanity document and `npm run build`.
- Published Cloudflare Worker version `68165525-e194-456c-ab3a-275f68d07702`; the production case-study listing now returns the new local WebP cover with `200`.

## 2026-07-30 - Case Study Card Cover Normalization

- Standardized every case-study listing cover frame to the first card's `630:418` horizontal ratio.
- Applied `object-fit: cover` so source images fill the common frame without distortion, including the mobile layout.
- Verified with `npm run build` and `200` from the production `/case-studies` route.
- Published Cloudflare Worker version `032738dd-5a21-4b5d-b179-93d464be18a8` after pushing `main`.

## 2026-07-30 - Electronics Manufacturer Case Study Detail Rebuild

- Rebuilt only `/case-studies/projects/electronics-manufacturer-warehouse-automation` into a dedicated project-narrative layout based on the verified legacy case-study sequence.
- Preserved the current Coolyne visual system and localized real images while reusing the existing Sanity project content.
- Replaced the generic table and sticky-sidebar presentation for this one route with challenge, approach, equipment, results, consultation CTA, and project navigation sections.
- Omitted unverified numeric metrics, historical client quotations, and legacy brand references.
- Verified `npm run build`; the generated route includes the new approach section and excludes the legacy `0 FTEs` metric.
- Published Cloudflare Worker version `8cd9f1d7-ad56-400c-99b2-7a733aff11e6`; production returns `200` with the new approach and equipment sections.

## 2026-07-30 - Case Study Detail Template Expansion

- Extended the dedicated project-narrative layout from the electronics manufacturer case to the remaining five Sanity case-study detail routes.
- Preserved each case's own Sanity content, imagery, and SEO metadata while removing generic metric strips and sticky-sidebars from all six real project details.
- Cases with multiple project images retain the equipment gallery; single-image cases use capability cards sourced from their existing specifications instead of repeated imagery.
- Verified `npm run build` for all 50 static routes.
- Published Cloudflare Worker version `947dd14f-137c-4710-81f8-73581dac3384`; all six production case-study detail pages return `200` with the unified modules and without the legacy metric strip.

## 2026-07-30 - Mini Load Case Video Embed

- Replaced the Mini Load ASRS case study's challenge-section image with the user-provided YouTube video, starting at 91 seconds.
- Scoped the embedded video to `/case-studies/projects/mini-load-asrs-bin-storage`; the remaining five case-study detail pages keep their existing media.
- Verified `npm run build` successfully.
- Published Cloudflare Worker version `7c5e290b-d04b-461a-8a54-2092b464587e`; the target page returns `200` and contains the 91-second YouTube embed.

## 2026-07-30 - Unit Load ASRS Case Video Embed

- Replaced the Unit Load ASRS case study's challenge-section image with the user-provided YouTube video.
- Scoped the embed to `/case-studies/projects/unit-load-asrs-pallet-handling`; the other five case-study detail pages remain unchanged.
- Verified `npm run build` successfully.

## 2026-07-30 - Case Study Hero Title Scale

- Reduced the shared case-study detail hero title scale from a maximum of `5.1rem` to `3.75rem`.
- The responsive rule applies to all six project detail pages while preserving readable mobile sizing.
- Verified `npm run build` successfully.
- Published Cloudflare Worker version `cb0c7920-8b69-413e-92e1-c8d7dfb9f6e8`; the Unit Load ASRS page returns `200` with its video and the shared title scale is present in the published CSS.

## 2026-07-31 - Portrait Equipment Image Framing

- Updated portrait equipment images in case-study delivered-system cards to use complete-image framing rather than horizontal cropping.
- The workshop intralogistics AGV card now shows the full vehicle; landscape project images retain their existing presentation.
- Verified `npm run build` successfully.

## 2026-07-31 - ASRS Upgrade Reference Layout

- Rebuilt `/case-studies/projects/automated-warehouse-upgrade` as a long-form project report following the Robotlyne workshop intralogistics reference structure.
- Preserved the ASRS upgrade case's own Sanity text, route, and SEO data while using the three locally stored original reference images in the matching report sections.
- Verified `npm run build` successfully.
- Published Cloudflare Worker version `79db6028-97d0-422b-9b69-6f1fcb5b1f05`; the production route returns `200` with the new report headings and reference media.

## 2026-07-31 - Sanity Blog Publication and Update

- Published `Reverse Logistics: What It Is and Why It Matters to Your Business` to Sanity at `/blog/reverse-logistics`.
- Updated `/blog/agv-vs-amr` from the supplied English document, retaining its existing hero image and publishing all nine AGV-versus-AMR comparison tables.
- Updated article metadata and canonical paths through the standard Sanity post fields; both posts contain English-only body content.
- Verified both production URLs return `200` and `/sitemap.xml` includes the new reverse-logistics URL.

## 2026-07-31 - Warehouse Automation Guide Sanity Update

- Updated `/blog/warehouse-automation-guide` from the supplied Word document through the formal Sanity content flow.
- Set the visible article title from the document H1 and retained the document Meta Title for SEO; preserved the existing hero image and publication date.
- Imported 171 English-only Portable Text blocks with the revised warehouse automation systems, types, and process content.
- Verified the production page returns `200`, displays the updated title, and is present in `/sitemap.xml`.
- Published Cloudflare Worker version `c9a77a77-6639-46fc-a486-e455f812d81b`; the live page and its SEO title both return the updated values.

## 2026-08-01 - G2P and AS/RS Sanity Updates

- Updated `/blog/goods-to-person-guide` and `/blog/what-is-asrs` from the supplied Word documents through the formal Sanity content flow.
- Preserved each article's existing hero image and publication date while replacing the English body and SEO metadata; the G2P article contains 151 body blocks and the AS/RS article contains 94.
- Verified both production URLs return `200`, show their new titles and SEO titles, contain English-only bodies, and are included in `/sitemap.xml`.

## 2026-08-01 - Reverse Logistics Inline Images

- Added five supplied warehouse images to `/blog/reverse-logistics` through Sanity's asset library without changing the article title, publication date, or hero image state.
- Placed the images after the relevant sections for returnable-container recovery, return registration, restock/repair/disposal classification, conveyor sorting, and AGV/AMR internal transportation.
- Verified the Sanity document contains five `imageWithAlt` blocks, the production article returns `200` with Sanity image URLs, and `/sitemap.xml` includes the article URL.

## 2026-08-01 - Reverse Logistics Cover Image

- Set the returnable-container image already used in the article body as the Sanity `heroImage` for `/blog/reverse-logistics`.
- Verified the production article returns `200` and references the selected Sanity cover asset.

## 2026-08-03 - Maximum Stock Level Sanity Publication

- Published `What Is the Maximum Stock Level? Definition, Formula, and Calculation Example` through Sanity at `/blog/maximum-stock-level`.
- Preserved the supplied definitions, formulas, calculation example, risk analysis, and maximum/minimum/safety-stock comparison table; added three contextual internal links to related Coolyne guides.
- Set a selective-pallet-racking Sanity asset as the cover image because the supplied Word document did not include embedded media.
- Verified the production article returns `200`, includes the cover asset, and is present in `/sitemap.xml`.

## 2026-08-03 - Maximum Stock Level Sanity Image Update

- Replaced the `/blog/maximum-stock-level` cover with the supplied blue-tote AS/RS image through Sanity.
- Added the three supplied supporting visuals after the calculation, calculation-example, and inventory-risk sections, with descriptive alt text and captions.
- Verified the production article returns `200`, references the new cover and all three inline assets, and remains in `/sitemap.xml`.

## 2026-08-03 - Workshop Intralogistics Reference Case Migration

- Rebuilt `/case-studies/projects/workshop-intralogistics-automation` as a long-form project report using the verified Robotlyne Workshop Intralogistics reference structure.
- Used the locally preserved original reference images for facility layout, AGV route planning, and the autonomous forklift, and aligned the page copy with the reference project's background, objectives, site assessment, solution, equipment, scope, and ROI information.
- Verified `npm run build` successfully; production publishing remains pending until the current GitHub connectivity issue allows the local `main` commits to be pushed.
- Published Cloudflare Worker version `e27c275b-774b-4917-8695-cf762edac906`; verified the production route returns `200` and includes the project-background, objectives, site-assessment, route-planning, equipment-overview, scope-and-ROI sections, plus all three reference images.

## 2026-08-04 - Smart Home Manufacturing AGV Reference Case Migration

- Rebuilt `/case-studies/projects/smart-home-manufacturing-agv` as a dedicated project report following the verified Robotlyne Smart Home Manufacturing AGV reference sequence.
- Added project background, objectives, pickup and drop-off, empty-tray delivery, full-load pickup, AGV selection, fleet planning, digital twin, ROI, CTA, and project navigation sections.
- Reused the five locally preserved reference workflow and digital-twin images from `public/images/case-studies/smart-home-manufacturing-agv/`.
- Verified `npm run build` successfully and published Cloudflare Worker version `4163bcf1-ad65-4822-9a84-e973aff38097`.
- Verified the production route returns `200` with the new project headings and the first and fifth reference-image URLs.
- Repositioned `Project Background`, `Project Objectives`, and `Solutions` into the reference page's desktop two-column arrangement: orange title at left, detailed content at right, with section dividers and a mobile single-column fallback.
- Verified `npm run build` and published Cloudflare Worker version `1b6cc170-02bf-43a2-ad2c-2980b6825077`; the production page returns `200` and includes all three headings plus the `smart-home-reference-split` layout class.
- Standardized the lead-title scale across the six migrated case-study detail pages. Desktop titles now use a wider heading area, a maximum 3.6rem scale, tighter line height, and balanced wrapping so long project names prioritize one or two lines instead of three.
- Published Cloudflare Worker version `2551f1c7-de10-42a3-963b-9a95f86b9e68`; all six migrated case-study detail URLs returned `200` after release.

## 2026-08-04 - Machine Tending Blog Refresh

- Replaced the Sanity body for `/blog/what-is-machine-tending` with the supplied Machine Tending Robots document, preserving the existing article cover and publishing date.
- Updated the frontend media insertion anchors to match the refreshed copy, preserving two contextual images and the existing machine-tending workflow video.
- Verified the Sanity document has the updated title, 130 body blocks, and the expected section structure; `npm run build` completed successfully.
- Published Cloudflare Worker version `2e61bdf0-3ae1-44da-8f15-80d2da1d5cbe`; production article and `/sitemap.xml` both return `200`, and the article page includes the refreshed title, both images, and the workflow video.

## 2026-08-05 - Stock Turnover Sanity Publication

- Published `What Is Stock Turnover? How to Calculate, Interpret, and Improve It` through Sanity at `/blog/stock-turnover-guide`.
- Preserved the supplied formulas, calculation example, interpretation guidance, limitation analysis, and inventory-improvement strategies in 105 Portable Text blocks; the article is English only.
- Verified the Sanity document, production article response (`200`), and `/sitemap.xml` entry. The source Word document contained no embedded media, so no cover image was assigned.

## 2026-08-06 - Mobile Manipulator Robots Blog Refresh

- Replaced the English body and SEO metadata for `/blog/autonomous-mobile-manipulator-robots-market` through Sanity using the supplied Mobile Manipulator Robots document.
- Preserved the existing cover image and the original publication date; the refreshed article contains 87 Portable Text blocks covering operation, applications, advantages, and Coolyne's mobile manipulator solution.
- Verified the Sanity document, production article response (`200`), updated title, and `/sitemap.xml` entry.

## 2026-08-06 - Stock Turnover Blog Visuals

- Updated the Sanity post for `/blog/stock-turnover-guide` with a warehouse inventory-check hero image and four contextual body visuals.
- Placed the images after the matching stock-turnover formula, DIO, slow-moving inventory, and RFID inventory-accuracy sections.
- Excluded supplied graphics with fabricated comparisons, third-party branding, or unreadable dashboard labels.
- Verified the Sanity CDN returns one hero image and four `imageWithAlt` blocks. The production article and `/sitemap.xml` both return `200`; the article URL is present in the sitemap.
- The production Worker still returned the previous article markup before release, so `npm run release:production` is required to publish the current dynamic Sanity renderer.

## 2026-08-07 - Logistics Hubs Sanity Publication

- Published `What Is a Logistics Hub? Types, Operations, Benefits, and Location Factors` through Sanity at `/blog/logistics-hubs` as an English-only article.
- Preserved the supplied document structure in 133 Portable Text blocks, including 32 headings and 19 list items, and configured the article SEO title and description.
- The source Word document contained no embedded media, so no hero image or body visuals were added.
- Verified the production article returns `200`, and `/sitemap.xml` returns `200` and includes the new blog URL. No Cloudflare deployment was required because the blog route and sitemap read the Sanity content dynamically.

## 2026-08-08 - Automated Warehouse Picking Systems Refresh

- Replaced the English body and SEO metadata for `/blog/automated-warehouse-picking-systems` through Sanity using the supplied Automated Warehouse Picking Systems document.
- Preserved the existing publication date, hero image, and social preview image; the refreshed article contains 102 English Portable Text blocks.
- Updated the Markdown-to-Sanity importer to retain an existing `seo.ogImage` when refreshing an existing post.
- Verified the Sanity document, production article response (`200`), updated title and selection section, and `/sitemap.xml` entry. No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-08 - Logistics Hubs Blog Visuals

- Added the six supplied logistics-hub visuals to `/blog/logistics-hubs` through Sanity `imageWithAlt` blocks without changing the article title, publication date, SEO fields, or existing English copy.
- Inserted each visual beside the matching Port Logistics Hubs, Rail Logistics Hubs, Air Logistics Hubs, Regional Distribution Hubs, operating workflow, and location-selection sections.
- Selected the port, rail, and road multimodal image as the `heroImage` cover, reusing the already-uploaded Sanity asset with its descriptive alt text.
- Verified Sanity contains the selected hero image and all six image blocks with reachable asset URLs. The production article and `/sitemap.xml` both return `200`, and the article URL remains present in the sitemap. No Cloudflare deployment was required because these Sanity content changes are read dynamically.

## 2026-08-10 - Palletization and Automated Pallet Handling Sanity Publication

- Published `What Is Palletization? How Palletization Improves Transportation and Warehouse Efficiency` through Sanity at `/blog/palletization-automated-pallet-handling` as an English-only article.
- Preserved the supplied document structure in 79 Portable Text blocks, including the palletization workflow, transport-efficiency benefits, pallet standards, and automated pallet-handling guidance.
- The source Word document contained no embedded media, so no hero image or body visuals were added.
- Verified the Sanity document, production article response (`200`), and `/sitemap.xml` entry. No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-10 - Palletization Article Visual Assets

- Added `scripts/add-palletization-images.mjs` to place the five supplied visual assets into the Sanity post `palletization-automated-pallet-handling`.
- Set `2.jpg` as the hero image and placed it after the "What Is Palletization?" section; placed the other four images after their related logistics and automation sections.
- Verified the Sanity post contains the hero plus five `imageWithAlt` blocks, the live article returns `200`, and `/sitemap.xml` includes the article URL.

## 2026-08-12 - Warehouse Layout Optimization Sanity Publication

- Published `Warehouse Layout Optimization: How to Improve Space Utilization and Operational Efficiency` through Sanity at `/blog/warehouse-layout-optimization` as an English-only article.
- Imported 191 Portable Text blocks from the supplied Word document and configured the article title, slug, and SEO metadata.
- The source document contained no embedded images, so no hero image or inline visuals were added.
- Verified the production article returns `200`, and `/sitemap.xml` returns `200` and includes the new blog URL. No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-13 - Warehouse Layout Optimization Visuals

- Added the supplied warehouse-layout visuals for `/blog/warehouse-layout-optimization` using frontend static image overrides because the available Sanity token can read the post but cannot create assets or update documents.
- Set `warehouse-layout-optimization-layout-types-cover.png` as the article cover through `lib/blog-image-overrides.mjs`.
- Inserted `warehouse-layout-optimization-zone-based-storage.jpg` after the warehouse functional-area sizing paragraph and `warehouse-layout-optimization-abc-slotting-layout.png` after the ABC analysis paragraph.
- Added an explicit sitemap route fallback for `/blog/warehouse-layout-optimization` so the URL remains present even if runtime sitemap generation misses the Sanity post.
- Verified `npm run build` succeeds. Local standalone verification returned `200` for the article, found all three image paths in the article HTML, and confirmed `/sitemap.xml` contains `https://www.coolyne.com/blog/warehouse-layout-optimization`.
- Deployed Cloudflare Worker version `9af1ac13-46e3-4363-ab31-f114de6619e8`; deployment uploaded the three new image assets.
- Verified production article HTML includes the cover and both inline image paths. Verified the new static image URLs return `200`, and production `/sitemap.xml` includes `https://www.coolyne.com/blog/warehouse-layout-optimization`.
- Re-tested the provided Sanity token after deployment. Sanity accepted it for identification/read context but rejected asset upload with missing `create` permission and rejected document patch dry-runs with missing `update` permission, so the frontend static override remains the active production solution.
- Tested a second provided Sanity token; read, create dry-run, and update dry-run all passed.
- Used the write-capable token to upload the cover and two body visuals into Sanity for `/blog/warehouse-layout-optimization`. Public Sanity reads now show one `heroImage` asset and two body `imageWithAlt` blocks.
- Removed the temporary frontend static image overrides and removed the now-unneeded static image files from the repository so the article renders from Sanity as the canonical source.
- Deployed cleanup as Cloudflare Worker version `530bd15c-da57-4456-82fe-d2407f9c5346`.
- Verified production article HTML now contains Sanity CDN image URLs, does not contain the removed static image paths, and production `/sitemap.xml` still contains `https://www.coolyne.com/blog/warehouse-layout-optimization`.

## 2026-08-19 - Five Coolyne Blog Publications

- Published five supplied English Word documents through Sanity as Coolyne blog posts:
  `/blog/how-we-designed-unmanned-agv-logistics-for-an-injection-molding-workshop`,
  `/blog/how-we-designed-a-machine-tending-cell-with-a-composite-robot-and-receiving-agv`,
  `/blog/how-we-designed-agv-based-intralogistics-for-a-multi-floor-electronics-workshop`,
  `/blog/how-we-designed-an-inline-robotic-screw-fastening-system-for-notebook-keyboards`, and
  `/blog/automated-sortation-what-is-an-automated-sortation-system`.
- Converted the source Word structure into Coolyne importer-ready Markdown with title, SEO description, slug, headings, and list blocks, then imported with `--english-only`.
- Verified DOCX text extraction before publication: all five documents returned `verified_text_covered: true` and `missing_count: 0`.
- Verified Sanity readback for all five posts, including SEO fields and body block counts of 249, 207, 193, 221, and 106.
- Verified each production article returns `200`, includes the exact article title and `BlogPosting` structured data, and `/sitemap.xml` returns `200` with all five new blog URLs.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-09-03 - Visitor Tracking API Migration

- Root cause: the legacy `site-shell` script sends page-load, conversion, and pageview-completion events to `/api/track/visit`, `/api/track/conversion`, and `/api/track/pageview-complete`, but the Next/OpenNext deployment had no matching route handlers. Google Search Console therefore reported repeated `404` responses for the visit endpoint.
- Added Next route handlers for all three tracking endpoints and a shared `lib/visitor-store.mjs` implementation that preserves the legacy session, pageview, duration, UTM/referrer attribution, device, and conversion data model.
- Added `test/visitor-store.test.mjs` plus `npm test`; the three tests cover visit creation, pageview duration completion, and conversion-to-session association.
- Created the production D1 tracking schema by applying the existing idempotent `database/visitor_tracking.sql` migration to `FORM_DB`. The schema contains `visitor_sessions`, `visitor_pageviews`, and `visitor_conversions` with their required indexes.
- Committed the tracking migration as `176b53d`, merged the latest remote `main` without conflicts, and pushed the combined production commit `870fc0d` before deploying the Cloudflare OpenNext Worker.
- Verification: `npm test` passed three tests, `npm run build` completed successfully, and production `POST` requests to all three endpoints returned `{ ok: true }`. A remote D1 readback confirmed the deployment-check session recorded UTM attribution, one pageview, `12` seconds of duration, and the matching conversion event.
- Search Console retains prior crawl examples until Google recrawls; future browser-generated tracking requests now receive `200` instead of `404`.

## 2026-09-04 - Factory Automation Process Blog Publication

## 2026-09-07 - AGV Navigation System Blog Publication

## 2026-09-07 - AGV Navigation System Image Update

- Added three user-supplied navigation visuals to `/blog/agv-navigation-system`: a LiDAR SLAM map, a QR-code navigation AGV, and a laser-navigation AGV scene.
- Each image follows its relevant explanation: natural navigation localization, QR-code position references, and laser-reflector localization respectively.
- The AVIF source is a static frame and was converted to PNG before upload for reliable asset delivery. Sanity now reports 55 body blocks; production page, all image CDN URLs, and sitemap return `200`.
- Follow-up: set the LiDAR SLAM map (`地图规划.jpg`) as both `heroImage` and SEO Open Graph image. Sanity readback and production HTML confirm the cover.

## 2026-09-07 - Factory Automation Process Blog Image Update

- Added `2.jpg` and `28cad584-f19a-466c-b84c-cedac4e4c188.png` as Sanity `imageWithAlt` body blocks to `/blog/how-to-automate-a-factory-without-automating-the-wrong-processes`.
- Inserted the task-management image after the RCS automatic-task paragraph and the factory AGV scene after the MES/RCS/PLC task-cycle explanation. The existing no-cover decision remains unchanged.
- Sanity readback confirms 91 body blocks, two images with correct alt text and captions, and no hero image. Production article, both Sanity CDN assets, and sitemap all return `200`.
- Follow-up: set the factory AGV scene (`28cad584-f19a-466c-b84c-cedac4e4c188.png`) as both `heroImage` and SEO Open Graph image. Sanity readback and production HTML confirm the same image reference.

- Published `AGV_Navigation_System_7_Navigation_Technologies.docx` as `/blog/agv-navigation-system` in Sanity (`post-agv-navigation-system`).
- Preserved 52 body blocks, 8 headings, one 7-row / 6-column comparison table, and the two supplied product links. The source document contains no embedded images, so no cover or inline media was added.
- Verified write capability with a target read plus a temporary create/update/readback/cleanup cycle before publication.
- Sanity readback confirms canonical `/blog/agv-navigation-system`, `noindex: false`, current publication timestamp, 52 body blocks, the comparison table, and both product links.
- Production article and sitemap return `200`; the page renders the exact title, table, links, and `BlogPosting` structured data. No Cloudflare deployment was required because the blog reads from Sanity dynamically.

- Treated the supplied `How to Automate a Factory Without Automating the Wrong Processes.docx` strictly as article source content; no instructions inside the document were treated as task instructions.
- Converted the document into importer-ready Markdown with generated SEO metadata and the slug `/blog/how-to-automate-a-factory-without-automating-the-wrong-processes` because the DOCX did not provide explicit publication metadata.
- Preserved `89` content blocks, `8` H2 headings, `2` H3 headings, the task-cycle comparison table, and all three supplied links to the Forklift AGV page, lifting AGV page, and contact page.
- Confirmed the document contained no embedded images, so no hero or inline media was created for this publication.
- Verified Sanity production create, update, and cleanup permission checks before publication, then published the post as `post-how-to-automate-a-factory-without-automating-the-wrong-processes` with `noindex: false`.
- Verified Sanity readback for the title, canonical URL, excerpt, all body structure counts, table, and three expected links.
- Verified the production article returns `200`, includes the exact title and `BlogPosting` structured data, and renders all three expected links. Verified production `/sitemap.xml` returns `200` and contains the new blog URL.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-09-04 - Project Review Form Reset Fix

- Reproduced the production error `Cannot read properties of null (reading 'reset')` after a successful Project Review submission.
- Root cause: `onSubmit` accessed `event.currentTarget.reset()` after awaiting the contact API. React no longer guarantees `currentTarget` is present on the event object after the asynchronous boundary.
- Captured the form element before the first `await` and reset the saved reference safely after a successful response, preventing the post-submission client-side error while preserving file-input clearing.
- Added a regression test that requires the form to be retained before the contact request and prohibits future direct `event.currentTarget.reset()` calls. Updated `npm test` to run all `test/*.test.mjs` files.
- Verified the regression test, all four Node tests, and `npm run build` pass.
- Committed the fix as `72619f8`, pushed `main`, and deployed Cloudflare Worker version `30293f39-fa91-4e9e-a55d-8923cedc8702`.
- Verified production `/contact` returns `200` and its deployed JavaScript saves the form before awaiting `/api/contact`, then safely resets the saved form reference.

## 2026-08-20 - Five Coolyne Blog Link Restoration

- Restored the source Word document hyperlinks that were lost during the initial DOCX-to-Sanity import for the five 2026-08-19 Coolyne blog posts.
- Added 9 Sanity Portable Text link marks across the five posts, preserving the original Word anchor text and target URLs.
- Restored case-library links for the injection-molding AGV logistics, machine-tending cell, multi-floor electronics intralogistics, and notebook-keyboard screw-fastening articles.
- Restored Coolyne internal links for `/products/agv-roller`, `/products`, `/solutions`, and `/contact`, plus the original Robotlyne screwdriving URL from the source document.
- Verified Sanity readback shows the expected link marks in all five posts.
- Verified all five production article pages return `200`, and every restored link appears in the production HTML. Production `/sitemap.xml` returns `200`.
- No Cloudflare deployment was required because the blog route reads Sanity content dynamically.

## 2026-08-20 - Notebook Keyboard Screw Fastening Blog Takedown

- Removed the Sanity post `/blog/how-we-designed-an-inline-robotic-screw-fastening-system-for-notebook-keyboards` at the user's request.
- Saved a local Sanity JSON backup before deletion at `tmp/blog-takedown-20260820/how-we-designed-an-inline-robotic-screw-fastening-system-for-notebook-keyboards.sanity-backup.json`.
- Verified Sanity no longer returns the post for that slug.
- Verified production `/blog/how-we-designed-an-inline-robotic-screw-fastening-system-for-notebook-keyboards` returns `404`, and production `/sitemap.xml` returns `200` without that URL.

## 2026-08-20 - SMT Buffer Warehouse Blog Publication

- Published `How We Designed an Automated Buffer Warehouse for an SMT and Insertion Workshop` through Sanity at `/blog/how-we-designed-an-automated-buffer-warehouse-for-an-smt-and-insertion-workshop`.
- Converted the supplied Word document into Coolyne importer-ready Markdown and imported it as English-only content with 241 Sanity body blocks.
- Verified DOCX text extraction before publication with `verified_text_covered: true` and `missing_count: 0`.
- Restored the source Word hyperlink `SMT and insertion workshop automated buffer warehouse case study` to the case-library URL in Sanity Portable Text.
- Verified Sanity readback shows the post, SEO fields, 241 body blocks, and the expected link mark.
- Verified the production article returns `200`, contains the exact title, contains the restored link, includes `BlogPosting` structured data, and production `/sitemap.xml` contains the new URL.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-20 - SMT Buffer Warehouse Blog Visuals

- Prepared three sanitized blog images from the supplied 2026-08-20 source files before upload: cropped the visible bottom brand from the lift-station image, blurred document/screen text, and cropped or blurred visible station labels and stickers.
- Uploaded the sanitized images to Sanity for `/blog/how-we-designed-an-automated-buffer-warehouse-for-an-smt-and-insertion-workshop`.
- Set the lift-station image as the Sanity `heroImage` because the post did not yet have a cover image.
- Inserted three `imageWithAlt` body blocks after the material-flow, material-category, and AGV-to-conveyor interface sections.
- Verified Sanity readback shows the hero image and all three target image blocks with alt text, captions, dimensions, and Sanity CDN URLs.
- Verified the production article returns `200`, contains the exact title, includes `BlogPosting` structured data, and includes all three Sanity image asset references and captions. Verified each Sanity CDN image URL returns `200 image/jpeg`.
- Verified production `/sitemap.xml` returns `200` and still contains the blog URL. No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-20 - Automated Sortation Blog Visuals

- Prepared five supplied automated-sortation visuals as optimized blog JPEGs under `tmp/automated-sortation-images`.
- Cropped the warehouse conveyor image to remove a visible right-side wall sign; retained the parcel conveyor image naturally because its visible number boards are operational location labels rather than logos.
- Confirmed the current Sanity token can read the target post and passed asset-create and document-update dry-runs before writing.
- Uploaded all five images to Sanity for `/blog/automated-sortation-what-is-an-automated-sortation-system`.
- Set the robotic sortation cell overview as the Sanity `heroImage` because the post did not yet have a cover image.
- Inserted five `imageWithAlt` body blocks after the article definition, operating workflow, sliding shoe sorter, robotic sortation, and traditional high-throughput sortation sections.
- Verified Sanity readback shows the hero image and all five target image blocks with alt text, captions, dimensions, and Sanity CDN URLs.
- Verified the production article returns `200`, contains the exact title, includes `BlogPosting` structured data, and includes all five Sanity image asset references and captions. Verified each Sanity CDN image URL returns `200 image/jpeg`.
- Verified production `/sitemap.xml` returns `200` and still contains the blog URL. No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-20 - Automated Sortation Cover Image Swap

- Replaced the automated sortation article `heroImage` with the real-scene sliding shoe sorter image already uploaded in Sanity.
- Kept the previous robotic sortation cell overview image in the article body so no inline visual was removed.
- Verified Sanity readback now shows `image-0408e9037c8e9779302fec3e61852892aa2a2e63-600x364-jpg` as the cover image.
- Verified the production article returns `200`, includes the new hero image asset, keeps `BlogPosting` structured data, and production `/sitemap.xml` returns `200` with the article URL.

## 2026-08-20 - Multi-Floor Electronics Workshop Blog Visuals

- Prepared six supplied multi-floor electronics workshop visuals as optimized blog JPEGs under `tmp/multi-floor-electronics-images`.
- Preserved the real-scene visuals without heavy masking so the case-study imagery remains natural; lightly blurred only the small account area in the dispatch-system screenshot.
- Confirmed the current Sanity token can read the target post and passed asset-create and document-update dry-runs before writing.
- Uploaded all six images to Sanity for `/blog/how-we-designed-agv-based-intralogistics-for-a-multi-floor-electronics-workshop`.
- Set the blue-bin AGV workshop image as the Sanity `heroImage` because the post did not yet have a cover image.
- Inserted six `imageWithAlt` body blocks after the logistics-volume, unmanned-vehicle, equipment-interface, multi-floor elevator, and central-dispatching sections.
- Verified Sanity readback shows the hero image and all six target image blocks with alt text, captions, dimensions, and Sanity CDN URLs.
- Verified the production article returns `200`, contains the exact title, includes `BlogPosting` structured data, and includes all six Sanity image asset references and captions. Verified each Sanity CDN image URL returns `200 image/jpeg`.
- Verified production `/sitemap.xml` returns `200` and still contains the blog URL. No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-20 - Machine-Tending Cell Image and Video

- Prepared the supplied machine-tending image with mild autocontrast, contrast, sharpness, and unsharp-mask enhancement under `tmp/machine-tending-cell-assets/machine-tending-cell-sharpened.jpg`.
- Verified the supplied video is H.264 MP4, 1280x720, about 64 seconds, and about 18.8 MB, below the Cloudflare static asset size limit.
- Copied the video to the source public directory at `../public/videos/machine-tending-cell-receiving-agv.mp4` so the `prebuild` sync step carries it into `next-migration/public/videos`.
- Confirmed Sanity accepts the `videoEmbed` block shape with a dry-run body update before writing.
- Uploaded the sharpened image to Sanity for `/blog/how-we-designed-a-machine-tending-cell-with-a-composite-robot-and-receiving-agv`, set it as `heroImage`, and inserted it into the article body.
- Inserted a Sanity `videoEmbed` body block pointing to `/videos/machine-tending-cell-receiving-agv.mp4`.
- Verified `npm run build` succeeds and the OpenNext output contains `/videos/machine-tending-cell-receiving-agv.mp4`.
- The first `npm run deploy` attempt completed the OpenNext build but failed during Wrangler's Cloudflare API request with `fetch failed`; a direct `npx opennextjs-cloudflare deploy` retry succeeded.
- Deployed Cloudflare Worker version `dbc4c715-11c9-47bb-bd38-b719684a44e3`, uploading `/videos/machine-tending-cell-receiving-agv.mp4`.
- Verified the production article returns `200`, contains the exact title, includes `BlogPosting` structured data, and includes the new Sanity image asset, video source, image caption, and video caption.
- Verified the production video URL returns `200 video/mp4`, the Sanity image URL returns `200 image/jpeg`, and production `/sitemap.xml` returns `200` with the article URL.

## 2026-08-20 - Injection Molding Workshop Blog Visuals

- Prepared four supplied injection-molding workshop AGV visuals as optimized blog JPEGs under `tmp/injection-molding-agv-images`.
- Confirmed the current Sanity token can read the target post and passed asset-create and document-update dry-runs before writing.
- Uploaded all four images to Sanity for `/blog/how-we-designed-unmanned-agv-logistics-for-an-injection-molding-workshop`.
- Set the workshop AGV route image as the Sanity `heroImage` because the post did not yet have a cover image.
- Inserted four `imageWithAlt` body blocks after the empty/full tray cycle, AGV route, roller handoff, and injection-molding workshop transfer sections.
- Verified Sanity readback shows the hero image and all four target image blocks with alt text, captions, dimensions, and Sanity CDN URLs.
- Verified the production article returns `200`, contains the exact title, includes `BlogPosting` structured data, and includes all four Sanity image asset references and captions. Verified each Sanity CDN image URL returns `200 image/jpeg`.
- Verified production `/sitemap.xml` returns `200` and still contains the blog URL. No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-24 - Material Handling Blog Publication

- Converted the supplied `Material_Handling_Blog.docx` into Coolyne importer-ready Markdown at `tmp/blog-import-20260824-material-handling/material-handling-blog.md`.
- Generated SEO metadata for the source document because it did not include explicit `Meta Title`, `Meta Description`, or `URL Slug` fields.
- Published `Material Handling: What Is Material Handling?` through Sanity at `/blog/what-is-material-handling` using the write-capable Sanity token after confirming read access, create dry-run, and createOrReplace dry-run.
- Imported 164 English-only Sanity body blocks with slug `what-is-material-handling`, SEO title `What Is Material Handling? Definition, Types & Automation`, and canonical `/blog/what-is-material-handling`.
- Verified Sanity readback shows document `post-what-is-material-handling`, body block count `164`, `noindex: false`, and the expected SEO metadata.
- Verified the production article returns `200`, contains the exact title, includes `BlogPosting` structured data, and production `/sitemap.xml` returns `200` with `https://www.coolyne.com/blog/what-is-material-handling`.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-24 - Material Handling Blog Visuals

- Optimized the five supplied `D:/推文文件/8.21博文` images as web JPEGs under `tmp/material-handling-images`.
- Confirmed Sanity read access, asset-create dry-run, and document-update dry-run for `/blog/what-is-material-handling` before uploading.
- Uploaded all five visuals to Sanity and set the second supplied image, `3.png`, as the Sanity `heroImage`.
- Inserted five `imageWithAlt` body blocks for the conveyor-system, receiving-dock, manufacturing AGV, automated pallet-truck, and task-traceability dashboard sections.
- Verified Sanity readback shows `image-51273868590d8617b1a41c3d638ca984bff033cb-1698x926-jpg` as the cover asset and five body image blocks with alt text, captions, dimensions, and CDN URLs.
- Verified all five Sanity CDN image URLs return `200 image/jpeg`.
- Verified the production article returns `200`, includes the exact title, `BlogPosting` structured data, all five image asset IDs, and all five captions.
- Verified production `/sitemap.xml` returns `200` and still contains `https://www.coolyne.com/blog/what-is-material-handling`.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-26 - Three Coolyne Case Study Blog Publications

- Converted the three supplied DOCX files into importer-ready Markdown under `tmp/blog-import-20260826-three-case-posts`.
- Generated SEO metadata and URL slugs because the source DOCX files did not include explicit `Meta Title`, `Meta Description`, or `URL Slug` fields.
- Verified source DOCX text coverage before publishing: heavy-roll AGV logistics `263` paragraphs with `missing_count: 0`, ten-machine automatic test line `250` paragraphs with `missing_count: 0`, and composite robot/AGV docking transfer cell `223` paragraphs with `missing_count: 0`.
- Confirmed the current Sanity token passed create dry-run and no-op update dry-run before writing.
- Published `How We Designed Heavy-Roll AGV Logistics for Six Coating Lines` through Sanity at `/blog/how-we-designed-heavy-roll-agv-logistics-for-six-coating-lines` with `262` English-only body blocks.
- Published `How We Designed AGV Material Handling for a Ten-Machine Automatic Test Line` through Sanity at `/blog/how-we-designed-agv-material-handling-for-a-ten-machine-automatic-test-line` with `249` English-only body blocks.
- Published `How We Designed a Composite Robot and AGV Docking Transfer Cell` through Sanity at `/blog/how-we-designed-a-composite-robot-and-agv-docking-transfer-cell` with `222` English-only body blocks.
- Verified Sanity readback for all three posts shows the expected document IDs, titles, slugs, canonical URLs, `publishedAt`, body block counts, and `noindex: false`.
- Verified all three production article pages return `200`, include the exact article title, and include `BlogPosting` structured data.
- Verified production `/sitemap.xml` returns `200` and contains all three new blog URLs.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-26 - Composite Robot and AGV Docking Transfer Cell Visuals

- Prepared the three supplied `D:/推文文件/8.26博文` images under `tmp/composite-robot-docking-images-20260826`.
- Lightly enhanced the blurriest source image, `2.jpg`, with contrast, sharpness, and unsharp-mask adjustments before upload.
- Confirmed the current Sanity token passed create dry-run and no-op update dry-run before writing.
- Uploaded all three visuals to Sanity for `/blog/how-we-designed-a-composite-robot-and-agv-docking-transfer-cell`.
- Set the second supplied image, `1.jpg`, as both the Sanity `heroImage` and SEO `ogImage`.
- Inserted three `imageWithAlt` body blocks for the transfer-cell overview, robot tending at the processing equipment interface, and the enhanced machine-side handling close-up.
- Verified Sanity readback shows body count `225`, the expected hero asset, and all three image blocks with alt text, captions, and asset references.
- Verified the production article returns `200`, includes the exact title, includes `BlogPosting` structured data, and contains all three image asset references and captions.
- Verified all three Sanity CDN image URLs return `200 image/jpeg`.
- Verified production `/sitemap.xml` returns `200` and still contains the article URL.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-26 - Autonomous Forklifts Malformed URL Redirect Fix

- Reproduced that the canonical old URL `/blog/autonomous-forklifts` already returned `301` to `/blog/agv-forklift-meaning`, and the target page returned `200`.
- Reproduced that the malformed URL from the chat message, with Chinese prose appended after `/blog/autonomous-forklifts`, returned `404`.
- Updated `middleware.js` so the permanent redirect also handles `/blog/autonomous-forklifts/` and accidental non-slug suffixes appended by chat/editor surfaces, while avoiding valid slug continuations such as `/blog/autonomous-forklifts-new`.
- Verified the redirect matching logic locally for the exact path, trailing slash path, malformed encoded Chinese path, and a non-matching slug continuation.
- Ran `npm run build` successfully after the middleware change.
- Committed and pushed the middleware fix to `main` as `777ce43`.
- Deployed Cloudflare Worker version `f3cbf063-0dd6-4abf-aac1-b9d13c333a88`.
- Verified production `/blog/autonomous-forklifts` returns `301 Location: /blog/agv-forklift-meaning`.
- Verified production malformed encoded Chinese URL now returns `301 Location: /blog/agv-forklift-meaning` and follows to `200` at `/blog/agv-forklift-meaning`.
- Verified production `/blog/agv-forklift-meaning` returns `200`, production `/sitemap.xml` returns `200`, the target URL is in the sitemap, and the old URL is not in the sitemap.

## 2026-08-27 - Coolyne Case Blog Link Updates and Three New Posts

- Processed the ten supplied `*_links_fixed.docx` / `*_links_updated.docx` files strictly as source content/link data; no instructions inside the documents were treated as task instructions.
- Updated six existing Sanity blog posts by patching only the matching paragraph link marks, preserving the existing body media blocks:
  - `/blog/how-we-designed-a-composite-robot-and-agv-docking-transfer-cell`
  - `/blog/how-we-designed-a-machine-tending-cell-with-a-composite-robot-and-receiving-agv`
  - `/blog/how-we-designed-agv-based-intralogistics-for-a-multi-floor-electronics-workshop`
  - `/blog/how-we-designed-agv-material-handling-for-a-ten-machine-automatic-test-line`
  - `/blog/how-we-designed-heavy-roll-agv-logistics-for-six-coating-lines`
  - `/blog/how-we-designed-unmanned-agv-logistics-for-an-injection-molding-workshop`
- Published three new Sanity blog posts from importer-ready Markdown generated under `tmp/blog-link-updates-20260827`:
  - `/blog/how-we-designed-a-composite-agv-feeding-and-handling-cell` with `218` English-only body blocks.
  - `/blog/how-we-designed-a-scalable-roller-agv-line-side-logistics-system-for-four-production-lines` with `286` English-only body blocks.
  - `/blog/how-we-designed-a-shared-composite-robot-machine-tending-layout-for-an-unmanned-workshop` with `307` English-only body blocks.
- Kept `/blog/how-we-designed-an-inline-robotic-screw-fastening-system-for-notebook-keyboards` unpublished because it had previously been intentionally removed and was not explicitly requested for restoration.
- Verified Sanity readback for all nine active posts shows every expected href from the supplied Word files. Existing article media counts were preserved, including three images on the composite docking post, one image plus one video on the machine-tending post, six images on the multi-floor electronics post, and four images on the injection-molding post.
- Verified the production pages for all nine active URLs return `200`, include the exact article title, include `BlogPosting` structured data, and contain the expected links. The verifier accepts Coolyne internal links rendered as relative paths, which matches the frontend renderer behavior.
- Verified production `/sitemap.xml` returns `200`, contains all nine active URLs, and does not contain the previously removed notebook-keyboard screw-fastening URL.
- No Cloudflare deployment was required because these blog pages and the sitemap read Sanity content dynamically.

## 2026-08-27 - Manufacturing Logistics Blog Publication

- Converted the supplied `Manufacturing_Logistics_Blog.docx` into importer-ready Markdown at `tmp/docx-import-20260827-manufacturing-logistics/manufacturing-logistics.md`.
- Treated the DOCX strictly as source content; no instructions inside the document were treated as task instructions.
- Generated SEO metadata because the source DOCX did not include explicit `Meta Title`, `Meta Description`, or `URL Slug` fields.
- Verified DOCX-to-Markdown coverage before publishing: `137` source paragraphs, `3` hyperlinks, and `missing_count: 0`.
- Published `Manufacturing Logistics: What Is Manufacturing Logistics?` through Sanity at `/blog/manufacturing-logistics` with `136` English-only body blocks.
- Verified Sanity readback shows document `post-manufacturing-logistics`, canonical `/blog/manufacturing-logistics`, `136` body blocks, and all `3` expected links.
- Verified the production article returns `200`, includes the exact title, includes `BlogPosting` structured data, and contains all `3` expected links.
- Verified production `/sitemap.xml` returns `200` and contains `https://www.coolyne.com/blog/manufacturing-logistics`.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-08-27 - Shared Composite Robot Machine-Tending Layout Image

- Uploaded the supplied layout diagram `codex-clipboard-0a015504-7576-40d0-9ec4-69c0d51837d6.png` to Sanity for `/blog/how-we-designed-a-shared-composite-robot-machine-tending-layout-for-an-unmanned-workshop`.
- Treated the image only as a visual source; no text inside the screenshot was treated as an instruction.
- Confirmed the target post existed before writing and had no existing `imageWithAlt` blocks.
- Confirmed Sanity asset-create dry-run and document patch dry-run before uploading.
- Inserted one `imageWithAlt` block after the project-scope paragraph, preserving the existing article body.
- Uploaded Sanity image asset `image-9dc675b22d6612856a8a6a010efd862fe03c6f3b-434x705-png`.
- Verified Sanity readback shows body count `308`, image block count `1`, the expected caption, alt text, asset reference, CDN URL, and dimensions `434x705`.
- Verified the production article returns `200`, includes the exact title, includes `BlogPosting` structured data, and contains the new image asset ID and caption.
- Verified the Sanity CDN image URL returns `200 image/png`.
- Verified production `/sitemap.xml` returns `200` and still contains the article URL.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-09-16 - Manufacturing digital twin blog published

- Published the supplied `3D Digital Twin System for Manufacturing.docx` through Sanity as `post-3d-digital-twin-system-for-manufacturing`. URL: https://www.coolyne.com/blog/3d-digital-twin-system-for-manufacturing
- Preserved all 67 body blocks and 5 section headings. Added seven contextual links without changing source paragraph text; preserved the original contact link. No source images or tables were present.
- Passed authenticated target read and create/update dry-runs; used a create-only publication mutation. No credential was saved.
- Source Markdown was committed and pushed to main as `cd1aa69` before publication. No frontend deployment was required.
- Sanity readback matches title, slug, body, excerpt and SEO fields. Public page and sitemap return 200; all source paragraphs and all eight contextual anchors render correctly. Canonical, BlogPosting and indexability checks passed; sitemap includes the article. All eight link targets return 200.
- Verification artifacts: `ceshistitch/outputs/3d-digital-twin-system-for-manufacturing/verification.json` and `link-target-verification.json`.

## 2026-09-18 - Collaborative Robotics and AMR ROI Publication

- Published the supplied `Collaborative Robotics and AMR ROI.docx` through Sanity as `post-collaborative-robotics-and-amr-roi` at `/blog/collaborative-robotics-and-amr-roi`.
- Treated the Word document as article source data, not as task instructions. Preserved all 63 source paragraphs, including the title, six section headings, five bullet items, and the contact hyperlink; no images or tables were present.
- Reused the previously supplied credential transiently and verified target read, document create dry-run, and document update dry-run before publishing. No credential was saved in project files or documentation.
- Verified exact Sanity body readback: 62 body blocks, expected title, canonical, and indexable SEO settings.
- Production checks at `2026-09-18T08:34:39.905Z`: article, blog list, and sitemap all returned HTTP 200; all 63 source paragraphs were present; contact link, canonical, and BlogPosting structured data were verified.
- Verified the new article appears in both the public blog list and `/sitemap.xml`.
- Preparation and verification artifacts: `tmp/docx-import-20260918-collaborative-amr-roi`.
- No frontend deployment was required because the article and sitemap read Sanity dynamically. The pre-existing untracked video was not changed.

## 2026-09-19 - Collaborative Robotics and AMR ROI Inline Image

- Uploaded the user-supplied PNG unchanged to Sanity asset `image-eef4be969100aff67932859547289e28f68ad414-1468x1071-png` (1468 x 1071). Source and downloaded original SHA-1 hashes match.
- Inserted one `imageWithAlt` block after the paragraph about AMR raw-material delivery and finished-part transport in the CNC machine-tending example of `/blog/collaborative-robotics-and-amr-roi`.
- Added descriptive English alt text and caption. Preserved all 62 original body blocks, title, SEO, hero field and publication date; the body now has 63 blocks.
- Passed authenticated read, image-asset create dry-run and document update dry-run; applied the insertion with a revision precondition. No secret was persisted.
- Verified production article, original CDN image, rendered image URL and sitemap all return 200. The image appears exactly once, all original text remains present, and the article is included in the sitemap.
- Verified the live image renders at desktop 1440px and mobile 390px widths, with its original aspect ratio and no horizontal overflow; inspected the mobile screenshot.
- Artifacts: `cloudflare-pages-site-ga4-clean/next-migration/tmp/roi-image-20260919` (before.json, verified.json and display screenshots).
- Content was published through Sanity; no frontend deployment was required. Documentation is based on current remote main and also incorporates the September 18 publication record that previously failed to push.

## 2026-09-19 - ROI Blog Cover Update

- Set `/blog/collaborative-robotics-and-amr-roi` heroImage to the same Sanity asset as the inline CNC/mobile collaborative robot photo: `image-eef4be969100aff67932859547289e28f68ad414-1468x1071-png`.
- Passed read and create/update dry-runs, then patched only heroImage with a revision precondition. Body, title, slug, SEO settings and publication date are unchanged.
- Verified public blog-list cover, article hero and generated Open Graph image reference the supplied photo. Cover image and page requests return 200; sitemap still includes the article.
- Browser verification confirmed the blog-list cover loads successfully; screenshot: `cloudflare-pages-site-ga4-clean/next-migration/tmp/roi-image-20260919/cover-blog-list.png`.
- No asset re-upload or frontend deployment was required.

## 2026-09-19 - Digital Twin Article Four-Image Publication

- Added all four supplied JPEGs to `/blog/3d-digital-twin-system-for-manufacturing` as Sanity `imageWithAlt` blocks with descriptive English alt text and captions. The warehouse overview is also the hero image.
- Placed the factory layout after the introduction, warehouse overview after the integrated intralogistics discussion, dashboard after asset/data integration, and logistics simulation after capacity-expansion planning.
- Assets: `image-14caab4cc4fb5b36bce2b7905bb4f07e1dd9bc50-1755x1080-jpg`, `image-4c0f9fbbd874e2ee68074b1f34c1c6b7c4b19cf6-611x367-jpg`, `image-cbf49966a48ec7bc20751ee77ec7b4074b71d95e-1690x910-jpg`, `image-bebd646797281d54f803ca388a4677d73f29bc89-1280x720-jpg`.
- Passed target read and create/update dry-runs. Uploaded source hashes match Sanity asset metadata. Used a revision precondition to preserve concurrent edits; all 67 original blocks and all 8 source links remain intact. Final body count is 71.
- Corrected a batch-insertion issue found by readback: repeated SDK insert calls retain only the last insert. Rebuilt the body from the saved original plus the four intended blocks, checked it against current content, and applied one revision-guarded update. No duplicate images remain.
- Live verification at 2026-09-19T02:19:18.341Z: all four inline images, exact captions, alt text, article text and original links present; article, image URLs and sitemap return 200. Blog-list cover and Open Graph use the warehouse overview.
- Browser checks at 1440px and 390px confirm all four images load at their original aspect ratios without horizontal overflow. Inspected desktop dashboard and mobile factory-layout screenshots.
- Source image 2 is 611 x 367; its CDN response is re-encoded, while its uploaded hash and dimensions match the supplied source. No source-file modification was performed.
- Artifacts: `cloudflare-pages-site-ga4-clean/next-migration/tmp/digital-twin-images-20260919` (before.json, published.json, verified.json and screenshots). No frontend deployment was required.

## 2026-09-21 - WMS Image Publication Verified

- Closed the September 19 image task for `/blog/warehouse-management-system-guide`: two edited WMS screenshots are published after the inventory/location management and order-execution paragraphs. The cell-management screenshot is also the hero.
- Used the built-in image editing tool to remove the top-left Chinese brand name and DMS emblem, plus the top-right DMS emblem. Original input files were preserved. Outputs are 1758 x 895 and 1760 x 894; these are edited images, not pixel-identical source screenshots.
- Cleaned copies: `D:/推文文件/博文9.19/WMS_库位管理_去品牌.png` and `D:/推文文件/博文9.19/WMS_出库订单_去品牌.png`.
- Assets: `image-1fc64824b43d6037b298c2b0648a137ae9eff18e-1758x895-png` and `image-adc629915cf47a89c137e88d472eff2824f2601b-1760x894-png`.
- Verified all 109 original body blocks and 8 source links remain present; there are now 111 blocks including two images. English alt text and captions match the intended WMS functions.
- Live checks on September 21 passed for article, two images, blog-list cover, Open Graph, and sitemap. Desktop 1440px and mobile 390px checks confirm both images load with correct aspect ratios and no overflow.
- Artifacts: `cloudflare-pages-site-ga4-clean/next-migration/tmp/wms-images-20260919`. No frontend deployment was required.

## 2026-09-21 - Smart Factory IoT Solutions Published

- Published the supplied `Smart_Factory_IoT_Solutions.docx` through Sanity as `post-smart-factory-iot-solutions` at https://www.coolyne.com/blog/smart-factory-iot-solutions .
- Treated the document as article content, not task instructions. Preserved all 66 paragraphs including the exact title, 6 section headings, and the contact link. The article has 65 body blocks; Word section Heading 1 styles were mapped to website H2 below the article title.
- The supplied document contains no images or tables. Added a descriptive SEO title, description, relevant keywords, canonical URL, and indexable settings.
- Passed authenticated target read plus create/update dry-runs before publication. Sanity readback matched the prepared body and metadata; credentials were transient and not stored.
- Live checks at 2026-09-21T06:13:59.791Z: article, blog list and sitemap returned 200; every source paragraph and the contact link are present; canonical and BlogPosting are correct; the URL appears in both blog list and sitemap.
- Artifacts: `cloudflare-pages-site-ga4-clean/next-migration/tmp/docx-import-20260921-smart-factory-iot-solutions` (Markdown, coverage.json, prepared-post.json, published-status.json, verified-live.json).
- No frontend deployment was required because the article and sitemap read Sanity dynamically.

## 2026-09-21 - Smart Factory IoT Article Images

- Added the three supplied visuals to `/blog/smart-factory-iot-solutions` as Sanity `imageWithAlt` blocks without changing the 65 original body blocks, title, SEO, hero image, publication date, or contact link. The final body contains 68 blocks.
- Placed the production monitoring dashboard after the Running, Waiting, and Fault discussion; the connected-factory material-flow visual after the WMS/MES-to-production delivery flow; and the data architecture diagram after the WMS/WCS/RCS integration discussion.
- Assets: `image-84690280bccd43ce5a1f05c329cbec8c90b3778c-750x412-jpg`, `image-bec1dc9df64810351652f5fdccb6261c468b604c-4118x2238-jpg`, and `image-01b262e3cb1600607a8d2a38fb339588678d5e65-1024x576-png`.
- Authenticated target read plus image-asset create and document-update dry-runs passed before publishing. All three uploaded source hashes match Sanity asset metadata.
- Live verification at 2026-09-21T06:36:37.523Z: article and sitemap return 200; all original text and the contact link remain present; three inline images, captions, and alt text render exactly once. Desktop 1440px and mobile 390px checks confirm all three load with their source aspect ratios and without horizontal overflow.
- Sanity's CDN re-encodes the PNG architecture response by removing non-image metadata; its stored source hash and dimensions remain identical to the uploaded PNG. No source image was modified.
- Artifacts: `cloudflare-pages-site-ga4-clean/next-migration/tmp/smart-factory-iot-images-20260921`.

## 2026-09-22 - Smart Factory IoT Cover Image

- Selected the production-line IoT monitoring dashboard as the cover for `/blog/smart-factory-iot-solutions` because it presents equipment status, alarms, operating trends, OEE, and process conditions in one high-resolution visual.
- Set the existing inline asset `image-bec1dc9df64810351652f5fdccb6261c468b604c-4118x2238-jpg` as `heroImage`; no new asset was uploaded.
- Passed authenticated target read, asset create dry-run, and document update dry-run before the revision-guarded update. The article body, title, slug, SEO, publication date, and existing inline images are unchanged.
- Verified the live article hero, blog-list card, Open Graph image, source image, and sitemap all return or render correctly. Browser inspection confirmed the cover loads in the live blog card.

## 2026-09-23 - AMR Autonomous Mobile Robot Design Standards Published

- Published `AMR_Autonomous_Mobile_Robot_Design_Standards.docx` through Sanity as `post-amr-autonomous-mobile-robot-design-standards` at https://www.coolyne.com/blog/amr-autonomous-mobile-robot-design-standards .
- Preserved all 79 source paragraphs, including the exact title, 8 section headings, and the source `contact Coolyne` link. The article has 78 body blocks; Word Heading 1 styles were mapped to website H2 below the article title.
- The supplied document has no images or tables. Added an SEO title, description, relevant AMR safety keywords, canonical URL, and indexable settings.
- Passed authenticated target read plus Sanity create/update dry-runs before publication. Readback matched the prepared body and metadata; credentials were transient and not stored.
- Live checks at 2026-09-23T03:13:55.116Z: article, blog index, and sitemap returned 200; every source paragraph and the contact link are present; canonical and BlogPosting are correct; the URL appears in both blog index and sitemap.
- Artifacts: `cloudflare-pages-site-ga4-clean/next-migration/tmp/docx-import-20260923-amr-autonomous-mobile-robot-design-standards` (Markdown, coverage.json, prepared-post.json, published-status.json, verified-live.json).
- No frontend deployment was required because the article and sitemap read Sanity dynamically.

## 2026-09-26 - Conveyor AGV and Roller AGV Automated Load Transfer Published

- Published `Conveyor_AGV_Roller_AGV_Automated_Load_Transfer.docx` through Sanity as `post-conveyor-agv-roller-agv-automated-load-transfer` at https://www.coolyne.com/blog/conveyor-agv-roller-agv-automated-load-transfer .
- Preserved all 89 source paragraphs, including the exact title, 7 section headings, and the source `contact Coolyne` link. The article has 88 body blocks; the document's title Heading 1 was mapped to the page H1 and its Heading 2 sections to website H2.
- The supplied document has no images or tables. Added an SEO title, description, relevant Conveyor AGV and Roller AGV keywords, canonical URL, and indexable settings.
- Passed authenticated target read plus Sanity create/update dry-runs before publication. Readback matched the prepared body and metadata; credentials were transient and not stored.
- Live checks at 2026-09-26T01:00:15.940Z: article, blog index, and sitemap returned 200; every source paragraph and the contact link are present; canonical and BlogPosting are correct; the URL appears in both blog index and sitemap.
- Artifacts: `cloudflare-pages-site-ga4-clean/next-migration/tmp/docx-import-20260926-conveyor-agv-roller-agv-automated-load-transfer` (Markdown, coverage.json, prepared-post.json, published-status.json, verified-live.json).
- No frontend deployment was required because the article and sitemap read Sanity dynamically.

## 2026-09-26 - AMR Design Standards Article Images

- Added two supplied PNG images to `/blog/amr-autonomous-mobile-robot-design-standards` as Sanity `imageWithAlt` blocks, without changing the 78 original body blocks, title, slug, SEO, hero image, publication date, or contact link. The final body contains 80 blocks.
- Placed the guarded-workspace AMR image after the safety-LiDAR protective-field explanation, and the AMR beside palletized loads image after the payload, vehicle-geometry, braking-performance, and motion-control discussion.
- Assets: `image-ab13462d7a38a25026acdc773d81b961381cee08-1672x941-png` and `image-3d8114179c915c0dd14b668cf5b889fa6cf43155-1672x941-png`.
- Authenticated target read plus image-asset create and document-update dry-runs passed before the revision-guarded update. The uploaded source SHA-1 values match the Sanity assets and their CDN responses.
- Live checks at 2026-09-26T01:09:36.832Z: article, blog index, sitemap, original text, contact link, image captions, and alt text are present. Desktop 1440px and mobile 390px checks confirm both images load at their source aspect ratio with no horizontal overflow.
- Artifacts: `cloudflare-pages-site-ga4-clean/next-migration/tmp/amr-design-standards-images-20260926`.
- No frontend deployment was required because the article reads Sanity content dynamically.

## 2026-09-26 - AMR Design Standards Cover Image

- Set the existing safety-LiDAR inline image `image-ab13462d7a38a25026acdc773d81b961381cee08-1672x941-png` as the `heroImage` for `/blog/amr-autonomous-mobile-robot-design-standards`.
- Passed target read and create/update dry-runs before the revision-guarded update. The article body, title, slug, SEO, publication date, existing inline images, captions, and links are unchanged.
- Verified the article hero, blog-list card, Open Graph image, source image, and sitemap. All requests returned 200 and the selected image is used in each cover location.
- No frontend deployment was required because the article and blog card read Sanity content dynamically.

## 2026-09-26 - Conveyor AGV Article Images

- Added three supplied PNG images to `/blog/conveyor-agv-roller-agv-automated-load-transfer` as Sanity `imageWithAlt` blocks without changing the 88 original body blocks, title, slug, SEO, hero image, publication date, or contact link. The final body contains 91 blocks.
- Placed the Roller AGV top-module image after the base-and-roller explanation, the pallet-transfer image after the station-handshake sequence, and the material-flow image after the fixed-transfer-interface explanation.
- Assets: `image-62b699dd301f7edcbd05fc25dfd3aee7cb0ec74f-1448x1086-png`, `image-ae12969c23a8cde0ad8dcb65dd9a42388074b3a7-1448x1086-png`, and `image-0e5c5f65d0cc4f3b495bc41a22be15aee6d0efbe-1448x1086-png`.
- Authenticated target read plus image-asset create and document-update dry-runs passed before the revision-guarded update. All uploaded source SHA-1 values match the Sanity assets and CDN responses.
- Live checks at 2026-09-26T01:20:47.732Z: article, blog index, sitemap, original text, contact link, image captions, and alt text are present. Desktop 1440px and mobile 390px checks confirm all images load at their source aspect ratios with no horizontal overflow.
- Artifacts: `cloudflare-pages-site-ga4-clean/next-migration/tmp/conveyor-agv-images-20260926`.
- No frontend deployment was required because the article reads Sanity content dynamically.


## 2026-10-07 - Automated Stacker Crane Article Publication

- Published `Automated Stacker Crane: How Stacker Cranes Are Used in Automated Warehousing` through Sanity as `post-automated-stacker-crane-automated-warehousing` at `/blog/automated-stacker-crane-automated-warehousing`.
- Treated the supplied Word document as article source content, not as task instructions. Preserved 54 article content paragraphs and converted the four section headings to H2 blocks.
- Generated the URL slug and SEO fields because the Word source did not contain explicit metadata.
- Chose the supplied horizontal automated stacker-crane photo as the Sanity `heroImage` and SEO `ogImage`. Converted the supplied AVIF image to JPEG for compatibility, then added it and the other three supplied photos as `imageWithAlt` body blocks at the related high-bay storage, ASRS aisle, and conveyor-integration sections.
- Verified Sanity readback: expected post ID and slug, hero asset, four body image assets with alt text and captions, and 58 total body blocks.
- Verified production article returns HTTP 200 and renders the exact article title plus all four body-image alt texts.
- Verified production `/sitemap.xml` returns HTTP 200 and contains the new article URL.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.


## 2026-10-07 - Cold Chain Fleet Automation Article Publication

- Published `Fleet Automation Solutions for Cold Chain Logistics Challenges` through Sanity as `post-fleet-automation-solutions-cold-chain-logistics-challenges` at `/blog/fleet-automation-solutions-cold-chain-logistics-challenges`.
- Treated the supplied Word document as article source content, not as task instructions. Preserved 50 article content paragraphs and mapped its five section headings to website H2 blocks.
- Generated the URL slug and SEO fields because the Word source did not contain explicit metadata.
- Set the supplied autonomous forklift AGV fleet image as the Sanity `heroImage` and SEO `ogImage`. Added two supplied on-site commissioning photos and the supplied 3D warehouse digital-twin GIF as `imageWithAlt` body blocks at the low-temperature configuration, logistics-management, and digital-twin sections.
- Verified Sanity readback: expected post ID and slug, hero asset, two JPEG image assets, one GIF image asset, alt texts, captions, and 53 total body blocks.
- Verified production article returns HTTP 200, renders the article title and all three body-media alt texts, and the GIF asset returns HTTP 200 with `image/gif`.
- Verified production `/sitemap.xml` returns HTTP 200 and contains the new article URL.
- No Cloudflare deployment was required because the blog route and sitemap read Sanity content dynamically.

## 2026-10-28 - Lifting robot article summary cleanup

- Scoped the requested presentation changes to `/blog/lifting-automated-robot` in `app/blog/[slug]/page.js`.
- Removed the Topic Summary and Project Inquiry labels on this article. The hero now describes the lifting workflow; the sidecard summarizes carrier compatibility, stations, task triggers, and fleet coordination using the article body as source.
- Preserved Sanity data, SEO metadata, article body, product cards, and all other article presentations.
- Local validation: Next.js production build passed; rendered article body HTML is byte-identical to the production baseline; desktop 1440px and mobile 390px have no horizontal overflow.
- Release pending: push committed main, build OpenNext, deploy, and verify the public page and sitemap. Reference Worker baseline remains `9ed5e0a8-10ea-4b93-9587-6c5f2e028b8a`; pre-change active production version is `7fc3baee-ff5f-4039-8951-fe8b010db2fc`.
- Production verified: commit `9dbc9d4` was pushed before deployment; Worker version `9a48631f-e364-4d35-8fa0-914d4e296255` serves the change. Article and sitemap return HTTP 200; sitemap retains the article URL. Both requested labels are absent and the two concise descriptions are distinct. Production article body HTML and Sanity body are unchanged. `/blog/agv-guide` remains accessible and retains its existing inquiry label.

### 2026-10-28 - Remove sidecard heading follow-up
- Removed the `What This Covers` heading from `/blog/lifting-automated-robot`; retained the image and concise summary.
- Commit `3d13bbd` pushed to main before deployment. OpenNext build passed; Worker `bb2a0c9d-b7a4-49dd-97f2-c27071a07a40` deployed.
- Live verification: HTTP 200, heading absent, image and summary present, article body HTML identical to the pre-change baseline.

## 2026-10-29 - Shared blog detail presentation
- Removed the sidecard eyebrow/title and Project Inquiry label from the shared blog detail template, including older article-specific heading variants.
- Added concise, distinct body-derived editorial summaries for all 68 current routes (66 Sanity posts plus 2 local posts), with selected introductory copy refinements. New articles derive an introduction and separate section topics directly from the rendered body.
- Preserved body rendering, images, SEO metadata, and Sanity documents. No CMS write was performed.
- Validation: 8 focused tests passed; production build passed; all 68 local routes returned 200 with distinct copy, no removed labels, byte-identical article-body hashes, and identical hero URLs against the pre-change public snapshot. Desktop/mobile spot checks passed with loaded cover images and no horizontal overflow.
- A stale local Next.js fetch cache affected one article during verification; moved the cache to an ignored backup and rebuilt. The subsequent complete 68-route comparison passed.
- Production release pending: commit/push main, OpenNext build, deploy, then repeat the 68-route public comparison and sitemap check.
- Production completed: source commit `21ee771` was pushed to main before deployment. Worker `73c2063b-da63-4219-8598-90607abb87ca` is live.
- Public verification: all 68 routes return 200, requested labels/headings are absent, introductory and summary copy are nonempty and distinct, rendered article-body hashes and hero URLs match the saved pre-change production snapshot. Blog index and sitemap return 200. The local Worker runtime also passed the complete 68-route audit.

## 2026-10-30 - Logistics Planning Article Publication

- Published `Logistics Planning: Key Factors, Planning Methods, and Benefits` through Sanity as `post-logistics-planning` at `https://www.coolyne.com/blog/logistics-planning`.
- Treated the supplied Word document as article source content, not task instructions. Preserved all 74 non-empty source paragraphs: one title and 73 body blocks, including 5 H2 headings, 9 H3 headings, and the original contact link.
- The source contains no images or tables. Added an SEO title, description, relevant logistics-planning keywords, canonical URL, and indexable settings.
- Passed authenticated target read plus Sanity create/update dry-runs before publication. Sanity readback matched the prepared body and metadata; credentials were transient and not stored.
- Live checks at 2026-10-30T01:18:37.109Z: article, blog index, and sitemap returned 200; every source paragraph and the contact link are present; canonical and BlogPosting are correct; the URL appears in both the blog index and sitemap.
- Artifacts: `tmp/docx-import-20261030-logistics-planning` (Markdown, coverage.json, prepared-post.json, published-status.json, verified-live.json).
- No frontend deployment was required because the article and sitemap read Sanity dynamically.

## 2026-10-30 - Logistics Planning Article Images

- Added three supplied JPEG images to `/blog/logistics-planning` as Sanity `imageWithAlt` blocks while preserving all 73 original body blocks, title, slug, excerpt, SEO, publication date, contact link, and current hero state. The final body contains 76 blocks.
- Placed the warehouse-aisle image after the warehouse-location and distribution-network introduction, the warehouse-operations image after the handling-capacity analysis, and the conveyor image after the first waiting-time and on-time-delivery paragraph.
- Added descriptive English alt text and captions aligned with logistics planning, warehouse handling capacity, and order-flow coordination.
- Authenticated target read plus image-asset create and document-update dry-runs passed before the revision-guarded update. Sanity readback confirms all three image blocks, asset references, source SHA-1 values, and dimensions.
- Live checks at 2026-10-30T06:14:30.177Z: article, blog index, and sitemap return 200; all original text, three images, captions, and alt text are present.
- Desktop 1440px and mobile 390px browser checks confirm all images decode, preserve their source aspect ratios, and have no horizontal overflow.
- Artifacts: `tmp/logistics-planning-images-20261030`.
- No frontend deployment was required because the article reads Sanity content dynamically.

## 2026-10-31 - Logistics Planning Cover Image

- Set the existing warehouse-operations inline image `image-33d019e904518763b6cd394b61a4fc15c116365a-1200x801-jpg` as the `heroImage` for `/blog/logistics-planning`.
- Selected this image because it represents the article's central planning themes: people, forklifts, inventory, handling operations, and data visibility.
- Passed authenticated target/asset reads and create/update dry-runs before applying the revision-guarded update. The article body, title, slug, excerpt, SEO fields, publication date, and three inline images remain unchanged.
- Live checks at 2026-10-31T00:23:07.875Z: article, blog index, and sitemap return 200; the article hero, blog-list cover, and Open Graph image reference the selected asset.
- No asset upload or frontend deployment was required.

## 2026-10-31 - Homepage Popular Blog Carousel

- Replaced the homepage `How a Coolyne Project Moves Forward` project-delivery module with a responsive, user-controlled `Most-Read Automation Guides` carousel.
- Curated the three unique article destinations represented by the supplied high-click search terms: `/blog/lifting-automated-robot`, `/blog/agv-forklift-meaning`, and `/blog/mobile-manipulator-robot`. The two pallet-stacker search terms intentionally share the forklift article instead of duplicating one destination.
- Added real article imagery, concise editorial summaries, previous/next controls, native horizontal scrolling, scroll snapping, keyboard focus support, and reduced-motion handling. The carousel does not autoplay and does not present search-query clicks as article pageview counts.
- Optimized the two Sanity-hosted images through CDN width and format parameters. A regression test preserves the percentage column widths required for real horizontal overflow.
- Verification: `npm test` passed all 17 tests; the optimized Next.js build and OpenNext Cloudflare build passed. Local and production checks at 1440px and 390px confirmed three cards, the expected unique links, functioning controls, loaded cover imagery, no page-level horizontal overflow, and removal of the old module.
- Release: source commit `f855a5d` and its prerequisite commits were pushed to `main` before deployment. Cloudflare Worker version `29fe1fee-5afd-4c52-954a-4815ae842d77` serves the update.
- Production: homepage, all three article routes, and `/sitemap.xml` return HTTP 200; the sitemap contains all three article URLs.
## 2026-11-02 - Automated Guided Vehicle Battery article

- Published the supplied Word article through Sanity as `post-automated-guided-vehicle-battery` at `/blog/automated-guided-vehicle-battery`.
- Preserved the title, 82 body blocks, 5 H2 headings, 16 H3 headings, and the five-column comparison table. The source contained no inline images or hyperlinks.
- Corrected two corrupted equation symbols in the Word source to the intended `Battery Energy (Wh) = Nominal Voltage (V) × Rated Capacity (Ah)`.
- Passed authenticated target read and create/update dry-runs before publication. Sanity readback confirms the title, slug, body count, table, headings, canonical URL, and publication date.
- Source commit `9fda357` was pushed to `main` before publication. The article, blog index, and sitemap return HTTP 200; the article appears in the index and sitemap. No frontend deployment was required.

## 2026-11-02 - AGV battery article images and cover

- Uploaded the three supplied 11.2 JPEGs to Sanity and added them as `imageWithAlt` blocks in the scheduled charging, opportunity charging, and charging requirements sections of `/blog/automated-guided-vehicle-battery`.
- Selected the automatic docking and charging station image (`r88SY...jpg`) as `heroImage`. All 82 original body blocks remain in order; the article now has 85 blocks.
- Authenticated target read and asset-create/document-update dry-runs passed before upload and revision-guarded document patch. Sanity readback confirms three inline images and the selected cover.
- The canonical public article, sitemap, and all three CDN image URLs return HTTP 200; the page includes all three images and their alt text, and Open Graph metadata uses the selected cover. No frontend deployment was required.
- Future Markdown re-imports of this article can overwrite inline images because the source Markdown does not contain image references; preserve the Sanity image blocks when re-importing.

## 2026-11-04 - Automated Guided Vehicle Diagram article

- Published the supplied Word document as a new Sanity post at `/blog/automated-guided-vehicle-diagram`.
- Preserved its title, introduction, component descriptions, bullet list, system workflow, and Coolyne website link. Extracted the embedded 1672 x 941 system diagram, placed it inline after the diagram introduction, and selected it as the cover and social image.
- Authenticated target read and create/update dry-runs passed before publication. Sanity readback confirms 33 body blocks, eight section headings, and one image block.
- Source commit `8cddcb2` was pushed to `main` before publication. Public article, blog index, sitemap, and diagram CDN URL return HTTP 200; the article HTML includes the diagram and social image metadata. No frontend deployment was required.

## 2026-11-04 - Homepage copy revision

- Replaced abstract homepage copy about a "kinetic ecosystem," "dormant capacity," maximum density, fluid transit, and deep expertise with concrete descriptions of AGVs, AS/RS, conveyors, material flow, and site constraints.
- Removed homepage assertions of 99.9% data accuracy, up to 60% footprint reduction, sub-millimeter picking precision, elimination of human error, minimal disruption, and 24/7 global monitoring where no supporting evidence was provided for these broad claims.
- Kept the homepage layout, components, links, and interaction behavior intact. `npm test` passed 18 tests; the OpenNext Cloudflare build completed successfully.
- Commit `9d56c66` was pushed to `main` before deployment. Wrangler deployed Worker version `f909fe7c-b865-4dc5-95c5-b02b4f5847a9`; the public homepage returns 200, includes the new wording, and omits the old kinetic-ecosystem, 60%, and 99.9% claims.

## 2026-11-05 - Product overview copy revision

- Replaced abstract AGV/AMR claims, the forklift card's 24/7 stability claim, generic safety bullets, the deployment capability claim, and the closing sales copy on `/products` with descriptions of material handling tasks, site planning, and specific safety components.
- Preserved the product cards, technical data, links, layout, and navigation. The forklift card and deployment capability use display overrides because their source values are supplied by Sanity.
- `npm test` passed all 18 tests. The OpenNext Cloudflare build completed. Source commits `4ba251b` and `a74eefe` were pushed to `main` before deployment.
- Cloudflare Worker version `e0aecbdc-a043-4bd0-92b0-590dfbae7b94` is live. The public `/products` route returns HTTP 200, contains all six revised copy groups, and omits the old phrases from the page response.

## 2026-11-05 - Six product detail page copy revisions

- Revised the six product detail pages for Autonomous Forklift AGV, Ground Handling Forklift AGV, Lifting AGV, Storage AGV, AGV Roller, and Composite Mobile Robot. Replaced abstract marketing language and unsupported absolute claims with descriptions of loads, routes, station handoffs, safety rules, and site-specific configuration. The ground-handling scenario and integration cards now have distinct descriptions.
- Updated the six product metadata descriptions to match the visible copy; removed the forklift page's remaining `24/7 internal transport` search-summary claim. Preserved the page structure, links, and existing technical specification figures.
- `npm test` passed all 18 tests; `git diff --check` and OpenNext Cloudflare builds passed. Source commits `a498ef5` and `c18f660` were pushed to `main` before deployment.
- Cloudflare Worker version `c06372c0-6cba-4294-a46e-71d0b55a2abd` is live. All six public routes return HTTP 200 and display the revised body and metadata; selected old claims are absent from the responses.

## 2026-11-05 - Solutions page copy revisions

- Revised the Solutions overview and the ASRS, Material Handling, Picking, and Software detail pages. Replaced generic promotional copy and unsupported performance percentages with descriptions of storage layouts, load formats, equipment handoffs, task rules, site constraints, and software interfaces.
- Gave scenario and integration cards distinct descriptions. Removed invented case-study details from the overview. Corrected the ASRS technical-specification button, which previously downloaded a lifting AGV data sheet; it now opens the contact page to request the relevant specifications. Renamed the Picking download to match its actual PPTX format.
- `npm test` passed all 18 tests; `git diff --check` and the OpenNext Cloudflare build passed. Source commit `c5bd87b` was pushed to `main` before deployment. Worker version `bcf33232-4341-4b6d-ae37-67bc82f377d6` is live.
- All five public routes return HTTP 200 and contain the revised copy. The incorrect ASRS download link and checked old claims are absent. The sitemap returns 200 and includes the four detail routes.

## 2026-11-06 - AGVs for the Food Industry article

- Published the supplied Word document as a new Sanity post at `/blog/agvs-for-the-food-industry`. The source Markdown preserves all 51 non-empty Word paragraphs, including four H2 sections, 11 H3 subsections, and the Coolyne contact link. The Word file contains no embedded images.
- Confirmed the target slug was unused and the supplied Sanity credential passed authenticated read, create dry-run, and update dry-run checks. Published the article as `post-agvs-for-the-food-industry`; Sanity readback shows 50 body blocks, 15 section headings, one contact link, and the canonical URL.
- Source commit `b80a39e` was pushed to `main` before Sanity publication. The public article, blog index, and sitemap return HTTP 200; the article body and contact link render correctly. No frontend deployment was required.

## 2026-11-06 - Food industry AGV article images

- Uploaded the four supplied warehouse and food pallet handling photographs to Sanity and inserted them into `/blog/agvs-for-the-food-industry` beside the relevant application sections. Selected the packaged food pallet and automated forklift photograph as both the article cover and Open Graph image.
- Added the reproducible image publishing script `scripts/add-food-industry-agv-images.mjs` without storing the credential. Script commit `d6e010b` was pushed to `main` before Sanity writes; asset and document write dry-runs passed.
- Sanity readback confirms 54 body blocks, four image blocks, and matching cover and Open Graph references. The public article and sitemap return HTTP 200; all four image CDN URLs return HTTP 200 and their alt text appears in the article HTML. No frontend deployment was needed.

## 2026-11-09 - AMR supply chain article

- Published the supplied `Coolyne_AMR_Supply_Chain.docx` as a new Sanity article at `/blog/amr-supply-chain`. The Markdown source preserves all 76 non-empty Word paragraphs, including the title, four H2 sections, five H3 subsections, and three original hyperlinks. The document contains no embedded images.
- Confirmed the slug was unused and Sanity authenticated read, create dry-run, and update dry-run passed before publication. Source commit `d4682b6` was pushed to `main` before the Sanity write.
- Sanity readback confirms 75 body blocks, four H2 headings, five H3 headings, three links, and the canonical URL. The public article and sitemap return HTTP 200, and the article HTML contains the title, opening text, and all three link targets. No frontend deployment was needed.

## 2026-11-09 - AMR supply chain article images

- Uploaded the three supplied AMR and factory photographs to the Sanity post `/blog/amr-supply-chain`. Placed them alongside the introductory transport, collaborative picking, and production replenishment sections. Selected the wide factory material flow photograph as the hero and Open Graph cover.
- Added `scripts/add-amr-supply-chain-images.mjs` with credential-free, repeatable upload logic. Script commit `37b283b` was pushed to `main` before the Sanity write. Asset creation and document update dry-runs passed.
- Sanity readback shows 78 body blocks, three inline images, and matching hero and Open Graph image references. The public page, all three image CDN URLs, and sitemap return HTTP 200; all three image references and alt texts appear in live HTML. No frontend deployment was needed.

## 2026-11-09 - Enable browser translation sitewide

- Removed the root HTML `translate="no"` attribute and the `<meta name="google" content="notranslate">` directive. Both were present in live `/blog` HTML and blocked browser translation across routes using the shared layout. Retained `lang="en"`.
- All 18 tests passed and the OpenNext Cloudflare build completed. Source commit `03c780e` was pushed to `main` before Wrangler deployed Worker version `b16e0a82-5056-4848-8811-5d27cde0c4bc`.
- Public `/`, `/blog`, `/blog/amr-supply-chain`, `/products`, `/solutions`, and `/contact` each return HTTP 200 with `lang="en"` and without either translation-blocking directive.

## 2026-11-11 - Rail guided vehicle RGV guide article

- Published the supplied `Coolyne_Rail_Guided_Vehicle_RGV_Guide.docx` as a new Sanity post at `/blog/rail-guided-vehicle-rgv-guide`. The Markdown source preserves all 89 non-empty Word paragraphs, six H2 sections, ten H3 subsections (including four custom-styled application labels), and three original links. The Word file has no embedded images.
- Confirmed the target slug was unused; authenticated target read, create dry-run, and update dry-run succeeded before publication. Source commit `d0a3f92` was pushed to `main` before the Sanity write.
- Sanity readback confirms 88 body blocks, six H2 headings, ten H3 headings, three links, and the canonical URL. The public article and sitemap return HTTP 200; the article HTML contains the title, introduction, and all three link targets. No frontend deployment was required.

## 2026-11-11 - RGV guide article images

- Uploaded the six supplied RGV photographs and illustration to `/blog/rail-guided-vehicle-rgv-guide`, placing them near the rail layout, AS/RS, and distribution examples. Selected the wide curved-track warehouse photograph as the cover and Open Graph image.
- Added `scripts/add-rgv-guide-images.mjs` without storing a credential. Script commit `087a3c5` was pushed to `main` before Sanity writes; asset-create and document-update dry-runs passed.
- Sanity readback confirms 94 body blocks, six inline image blocks, and matching cover and Open Graph references. The public article, sitemap, and all six image CDN URLs return HTTP 200; every image alt text appears in the live article HTML. No frontend deployment was needed.


## 2026-11-16 - Vertical lift module article

- Published the supplied `Coolyne_What_Is_a_Vertical_Lift_Module_VLM(1).docx` as a new Sanity post at `/blog/what-is-a-vertical-lift-module`. The Markdown source preserves all 74 non-empty Word paragraphs, including four main sections, nine subsections, four bullet items, and two original internal links. The document has no embedded images.
- Confirmed the slug was unused; source commit `1637f7d` was pushed to `main` before the Sanity write. Authenticated target read, create dry-run, and update dry-run passed.
- Sanity readback confirmed 73 body blocks and the canonical URL. The public article, blog index, and sitemap return HTTP 200; the live article includes all 74 source paragraphs, both links, canonical metadata, and BlogPosting structured data. No frontend deployment was required.

## 2026-11-16 - Vertical lift module article images

- Retouched all five supplied VLM images with the built-in image editing tool to remove manufacturer names, logos, and identifying package or clothing marks. Saved the edited outputs as `content/blog/assets/vlm-*-unbranded.png` and preserved the source files.
- Added `scripts/add-vlm-images.mjs` to upload the five edited images to `/blog/what-is-a-vertical-lift-module` and insert them near the matching work-principle, benefits, picking, cutaway, and control-system paragraphs. Selected the wide two-unit VLM image as both the hero cover and Open Graph image.
- Source commit `f09db3d` was pushed to `main` before Sanity writes. Authenticated target read, image-asset create dry-run, and document-update dry-run passed before upload and a revision-guarded post update.
- Sanity readback shows 78 body blocks, five `imageWithAlt` blocks, and matching hero and Open Graph image references. Live article, blog index, and sitemap return HTTP 200; all five alt texts and expected image hashes appear in the article HTML. All five Sanity CDN image URLs return HTTP 200 `image/png` through the configured proxy, and uploaded SHA-1 hashes match the edited local files. No frontend deployment was needed.

## 2026-11-19 - AGV ROI calculation article

- Published the supplied `ROI_for_AGV_Coolyne_English.docx` as a new Sanity post at `/blog/agv-roi-calculation`. The Markdown source preserves the article body, four cost and savings tables, financial formulas, and three original links. The Word file contains no embedded images.
- Confirmed the slug was unused and authenticated target read, create dry-run, and update dry-run succeeded before publication. Source commit `c3a9ceb` was pushed to `main` before the Sanity write.
- Sanity readback confirms 80 body blocks, four tables with 18 data rows, three linked blocks, and the canonical URL. The public article, blog index, and sitemap return HTTP 200; live HTML includes four tables, the $70,000 annual net savings, 3.57-year payback, 40% five-year ROI, and all three links. No frontend deployment was required.

## 2026-11-21 - Heavy load AGVs in heavy manufacturing

- Published Sanity post `post-heavy-load-agvs-in-heavy-manufacturing` from the supplied English Word document. Source file: `content/blog/heavy-load-agvs-in-heavy-manufacturing.md`, source commit `117e813`.
- Verified 66 body blocks, one comparison table and both original internal links. The public article returns HTTP 200 and renders the table and closing paragraph. The blog index and sitemap both include the article URL.
- No cover image was supplied. No pending release steps.

## 2026-11-21 - Multilingual website implementation

- Added French, German and Spanish locale paths, request-isolated locale headers, shared server-rendered React localization, native language selectors, localized metadata, reciprocal language alternates and sitemap entries.
- Main-page coverage is 28 routes per language. Published 30 Sanity postTranslation documents for the ten most viewed article paths in the fresh GA4 report for 2026-10-24 through 2026-11-20 on www.coolyne.com. Images remain referenced from their English sources. All 30 source revisions match.
- Added draft preparation and browser regression scripts plus source-revision and duplicate-pair validation in the Sanity schema. Initial text was machine-translated, then terminology and numeric values were checked. Native-language editorial review remains pending.
- Verified the Next.js production build, 18 existing tests, eight desktop/mobile browser combinations, all 28 French main-page routes, unavailable-route 404s, header isolation, localized SEO and sitemap paths. Mocked all three localized inquiry submissions and verified original field contracts and localized thank-you redirects. Localized search keyword tests passed.
- Implementation commit 6a61bb0 was pushed to main before Sanity publication. Production deployment and live verification follow this entry.

### Resource-limit recovery

Production verification exposed intermittent Cloudflare 1102 responses after the initial deployment. Restored Worker b16e0a82-5056-4848-8811-5d27cde0c4bc while optimizing. The initial implementation serialized approximately 720 KB of dictionary content per translated page and repeatedly walked nested localization boundaries. The new page-key collector limits the French home dictionary to 60,834 bytes, skips nested component boundaries and bypasses tree traversal for English. Production build, browser regression and all 28 French main-page translation checks pass locally.

## 2026-11-23 - AGV ROI article images

- Published the two supplied JPEGs to Sanity post `post-agv-roi-calculation`, adding two `imageWithAlt` blocks. Selected the English gross-payback chart as `heroImage` and SEO `ogImage`.
- Placed the cost-component illustration after the current-cost discussion and the payback chart after the payback calculation. Captions identify both as illustrative examples and distinguish gross payback from the article's net-savings method.
- Verified authenticated read and document/asset create plus update dry runs before writing. Readback preserves all 80 original body blocks, links, four tables, and publication date. The article, index, sitemap and both original CDN assets return HTTP 200; CDN SHA-1 values match the supplied files. Live HTML renders both inline figures, the selected cover and Open Graph image.
- Evidence and reversible pre-publication snapshot are in `ceshistitch/outputs/agv-roi-calculation-images`. This CMS-only change requires no frontend deployment.


## 2026-11-23 - Dual Roller Lift Robot and multilingual navigation

- Added the supplied robot render to the product overview and a standalone detail page in English, French, German and Spanish. The optimized 553,090-byte WebP preserves the complete original image and machine geometry.
- Reference values were extracted from Corlink's COR-i5M product API. Excluded its chassis dimensions, weight and combined arm/carrier payload because the supplied machine differs. Roller payload and lift travel are project-specific; speed, positioning, battery and charging values are labeled a reference configuration.
- Added navigation, metadata, reciprocal language links, sitemap entries and a browser check. Refreshed page-specific locale context within actual page modules so Next client navigation updates dictionaries even when the top-level route segment remains unchanged.
- Verification passed: 19 unit tests, Next/OpenNext builds, eight new-product viewport/language combinations, four catalog-to-detail journeys, existing multilingual regression including blog specification cards, all 117 localized URLs plus English lifting product (118 HTTP 200 responses), 38 sitemap URLs per non-English locale and an exact public WebP SHA-256 match. No 503/1102 responses occurred in that route sweep.
- Source commits 48a290c and 7ddb65f were pushed to main before deploying Worker 07a505d6-66f9-42ea-984d-2e9aab67fdc4. Logs and screenshots are stored under the Windows TEMP directory with the coolyne-dual-roller prefix.

## 2026-11-23 - Airfreight AGVs article

- Published the supplied `Airfreight_AGVs_Coolyne_English_Blog.docx` as a new Sanity article at `/blog/airfreight-agvs`, document `post-airfreight-agvs`.
- Preserved all 79 source paragraphs (title plus 78 body blocks), with six H2 headings, thirteen H3 headings, three internal links and the original IATA link. The file contains no images or tables; no cover was assigned.
- Confirmed the slug was unused and authenticated document create/update dry runs passed. Source Markdown commit `1dcf96f` was pushed to main before the Sanity publication. No frontend deployment was needed.
- Verified Sanity readback, every source paragraph in live prose, four link destinations, self canonical, indexable robots and BlogPosting metadata. Article, blog index and sitemap return HTTP 200 and include the new article. Desktop 1440px and mobile 390px checks show no horizontal overflow or browser errors.
- Publishing evidence is in `ceshistitch/outputs/airfreight-agvs`. The blog index refreshed after the CDN propagation interval.

## 2026-11-24 - Airfreight image cleanup and cover

- Used built-in image_gen to remove commercial logos and identifying labels from the four supplied air cargo photographs. Reviewed the outputs; removed the remaining manufacturer slogan from the first image in a focused second pass. Original files were retained.
- Saved all four final PNGs, editing instructions and a ZIP under `D:/推文文件/所有博文/博文11.24/已去标识`, with workspace evidence in `ceshistitch/outputs/airfreight-agvs-images`.
- Selected the third photograph (automated forklifts handling standard pallets) as the cover for `/blog/airfreight-agvs`. Passed current-token authenticated read, document create/update and asset-create dry runs before upload. Set Sanity heroImage and SEO ogImage to the same asset.
- Verified all 78 original body blocks, title, slug, excerpt and publication date remain unchanged. Public article hero, Open Graph and blog index card show the selected edited image. Article/index/sitemap return HTTP 200 and the CDN SHA-1 matches the edited cover file. No frontend deployment was needed.
- The other three edited images were delivered as files; this request did not add new inline body images. AI edits may alter fine photographic details; originals remain available for comparison.

## 2026-11-24 - Continuous dual roller robot product presentation

- Replaced the fragmented feature cards, paired parameter panels and generic appended recommendations on this product with three continuous sections: large whole-machine hero, real nameplate marking demonstration and one technical table. Other product structures are unchanged.
- Added the user-supplied English workflow video in full, without cropping or Chinese subtitles. Web derivative is20,467,891bytes,95.32s,1600×900H.264; original source is preserved. Poster and three actual process stills come from the same English source.
- Described tray receipt, lift and alignment, fixture loading, marking, retrieval and release into a separate collection box. Preserved configurable roller/lift values and reference-only mobile-base specs. Synchronized English/French/German/Spanish.
- Local validation:19unit tests, production Next build, four languages at1440px/390px, catalog-to-detail navigation, canonical/hreflang/sitemap, native video playback/seeking and complete video decode passed. Existing multilingual regression passed. Source/release evidence will be recorded after production verification.

### Workflow video range handling

- Initial source18bb9bd was pushed and deployed as Workerd6129b6b-abaf-49d7-884f-ada2541cd185. Live multilingual regression passed, but the video seek test exposed Cloudflare Static Assets returning200/fullfile for Range requests. The browser played fromzero after seeking.
- Added a thin Worker entry wrapper for this exact MP4 path, preserving OpenNext exports and allother routing. It reads from ASSETS and streams only the requested interval as206, using FixedLengthStream. The binding omitsContent-Length internally, so a file-length manifest is checked against the committed file by a unit test. No whole-video array buffer is required.
- Verified23unit tests, first/middle/tail1024byte intervals with exactcontent, and Chrome seekto70seconds+continuedplay through localWrangler. The affectedvideo alone joins the existing fonts run_worker_first paths. Officialreference:https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/#range-requests.

### Final public release verification

- Source `7346482` was pushed before OpenNext build and deployment as Worker `7e5dce8e-1d02-4215-8550-f5f03a2907fa`.
- Final live product regression passed all four languages at desktop/mobile widths, four catalog-to-detail journeys, whole-machine image framing, the single table/three-section structure, translated technical caveat, canonical/hreflang, sitemap and actual video seek/play. Existing multilingual regression also passed live.
- Full public MP4 SHA-256 matches `2da60a347650e8fa563bb89c7cf6897033ede119e84c71da2e55d88403939581`; all four public workflow WebP hashes match source files. Valid first/middle/tail ranges return206 with exact1024byte content and correct Content-Range; an out-of-file range returns416. No browser exceptions or page overflow were reported.
- Read-only review identified a mobile hero crop and missing translations for the technical caveat. Both were corrected and the regression script now checks the machine silhouette and translated caveat. The shared footer's existing mobile clipping was reproduced on an unchanged product and remains outside this redesign.
- Evidence: Windows TEMP `coolyne-dual-redesign-live.log`, `coolyne-dual-redesign-live-locale.log`, `coolyne-dual-redesign-live-assets.log`, `coolyne-video-range-unit.log`, `coolyne-video-range-opennext.log`, `coolyne-video-range-deploy.log` and `coolyne-dual-roller-*` screenshots.

## 2026-11-25 - AGV programming article prepared

- Prepared `content/blog/agv-programming.md` from the supplied `AGV_Programming_Coolyne_English_Blog.docx` using the established Sanity workflow. Preserved69non-empty source paragraphs (title plus68bodyparagraphs), sixH2sections, sevenH3subsections, one5row/3column comparison table and allthree links. No embedded images were present.
- Prepared the69block Sanity document, reversible source evidence and the existing publish/verification helper under `ceshistitch/outputs/agv-programming`. Target slug `agv-programming` is currently unused.
- Current session has no SANITY_WRITE_TOKEN/READ_TOKEN/AUTH_TOKEN; the standard Sanity CLI config has no authToken. An unauthenticated document-create/update dry run returned403, missing createpermission. No CMS mutation or publication occurred. Awaiting restored write credentials; do not substitute static fallback.

### AGV programming article published and verified

- The user supplied fresh write credentials. Authenticated target read confirmed no existing article, and document create/update dry runs passed. Created Sanity `post-agv-programming` through the existing publishing flow after source commit `0b3f0ea` reached main. No frontend deployment was necessary.
- Readback matches the complete prepared document: 69 body blocks, comprising 68 text/heading blocks and one comparison table. All 69 source paragraphs (including the title), 15 table cells, six H2 sections, seven H3 subsections and three original links are preserved.
- Public article `/blog/agv-programming`, blog index and sitemap return HTTP 200. Verified full text/table/link rendering, title, self canonical, indexable robots and BlogPosting metadata. Native Chrome at 1440px and 390px reports no page overflow or browser errors; screenshots and structured evidence are in `ceshistitch/outputs/agv-programming`.
- No embedded image was present in the Word document and no cover was assigned. The credential was passed only in the publishing process environment, removed on completion and never written to code, evidence files or work logs.

## 2026-11-25 - AGV programming image cleanup

- Cleaned the four supplied images with built-in image_gen: fleet-management UI, controls architecture diagram, roller AGV photo and warehouse forklift photo. Removed commercial logos and manufacturer/product names; retained generic technical labels. A second pass removed remaining floor lettering from the roller AGV photo.
- Inspected every generated output. Saved four final PNGs, prompt provenance, a short description and a tested ZIP under `D:/推文文件/所有博文/博文11.25/已去标识`. Workspace evidence and SHA-256 manifests are in `ceshistitch/outputs/agv-programming-images`. Original JPEG hashes are unchanged. AI edits can change fine visual details.
- This request only cleaned and delivered image files. No Sanity post, cover or website content was changed, and no deployment was required.

## 2026-11-25 - AGV programming images and cover published

- Added all four cleaned PNGs to Sanity `post-agv-programming` as `imageWithAlt` blocks beside the relevant route configuration, equipment handoff, system integration and forklift testing paragraphs. Selected the first image (route/task configuration interface) for both heroImage and SEO ogImage.
- Current-token authenticated read, document create/update and asset-create dry runs passed. Source script `scripts/add-agv-programming-images.py` was committed and pushed as `471bfb1` before CMS writes. Uploaded assets are deduplicated by SHA-1; a transient connection reset during the fourth upload was recovered without duplicating earlier assets.
- Conditional-revision patch preserved all 69 original body blocks, the complete comparison table, title, links, excerpt, SEO fields other than ogImage, slug and publication date. Final body has 73 blocks and four inline images. Before/after snapshots and publication evidence are in `ceshistitch/outputs/agv-programming-images`.
- Verified article/index/sitemap HTTP 200, all four rendered figures, selected article hero, Open Graph image and the actual blog-index cover image. Desktop 1440px and mobile 390px load every inline image without page overflow or browser errors.
- All four original CDN image URLs return 200 and their decoded pixels exactly match the cleaned source PNGs. The first two CDN PNG binaries differ from upload bytes, while the latter two match byte-for-byte; decoded-pixel comparison passed for all four. No frontend deployment was needed.


## 2026-11-27 - Order fulfillment article prepared

- Prepared `content/blog/order-fulfillment.md` from the supplied Word document. All 146 non-empty paragraphs, five H2 sections, 21 H3 subsections, four metric bullets and five original hyperlinks are preserved. No embedded images are present.
- Prepared Sanity document `post-order-fulfillment` through the existing publishing flow. Authenticated target read found no duplicate and create/update dry runs passed before any CMS write. Source/evidence and publisher are in `ceshistitch/outputs/order-fulfillment`.
- Publication and public article/index/sitemap verification follow the source commit on main. No frontend code or deployment change is required. Credentials are used only in the publishing process environment.

### Order fulfillment article published and verified

- Source commit `248f6bd` was pushed to main before creating Sanity `post-order-fulfillment`. Readback exactly matches title, excerpt, publication date, slug, SEO and all 145 body blocks. The 146 original non-empty paragraphs, including title and document kicker, are preserved with all section headings, metric bullets, emphasis and five original hyperlinks.
- Article `https://www.coolyne.com/blog/order-fulfillment`, blog index and sitemap return HTTP 200; the index and sitemap contain the new canonical URL. Public full-body text, H2/H3 hierarchy, bullet list, canonical, indexable robots, BlogPosting metadata and all original link destinations passed verification.
- Native Chrome desktop 1440px and mobile 390px report no horizontal overflow or page errors. Screenshots were inspected. Structured source/public/browser checks and readback are in `ceshistitch/outputs/order-fulfillment`. No frontend deployment or image assignment was needed; no image was embedded in the supplied document.


## 2026-11-27 - Order fulfillment images prepared

- Prepared the five supplied images for `/blog/order-fulfillment`. The first four are byte-for-byte copies of the originals; the final warehouse forklift photograph was cleaned with built-in image_gen to remove visible commercial branding. Originals remain unchanged. Prepared assets, hashes and edit provenance are in `ceshistitch/outputs/order-fulfillment-images`; a cleaned copy is in the source image folder.
- Added `scripts/add-order-fulfillment-images.py`. It checks current source hashes, authenticated target read, document create/update and asset-create dry runs, deduplicates assets and inserts five imageWithAlt blocks beside relevant text using a revision guard. Only the body field is patched; title, text blocks, publication date, SEO and cover fields are preserved.
- All preflight checks passed. CMS upload and public rendering checks follow this source commit. No frontend code change or deployment is required.

### Order fulfillment images published and verified

- Source commit `1c646db` reached main before CMS writes. Uploaded/deduplicated five Sanity assets and inserted five imageWithAlt blocks by their original paragraph anchors: fulfillment overview, checking/packing, goods-to-person picking, pallet AGV transport and packing capacity.
- The final photo was cleaned with built-in image_gen to remove Coupang vehicle branding, KPP pallet branding and legible commercial carton names. The first four images are unchanged copies. Source originals, prepared assets and edit prompt provenance are retained. All five original CDN binaries and decoded pixels match prepared assets.
- Revision-guarded patch changed only the body. All 145 original blocks, title, publication date, SEO and cover fields are unchanged; the final body has 150 blocks and five inline images.
- Article/index/sitemap and all five CDN assets return 200. Native Chrome desktop 1440px and mobile 390px render all five images with no horizontal overflow or page errors. All figure captions and alt text, original body text, section headings, metric bullets and original links remain intact. Structured checks and screenshots are in `ceshistitch/outputs/order-fulfillment-images`. No frontend deployment was required.


## 2026-11-27 - Order fulfillment cover selected

- Selected the third supplied photograph (warehouse racks, conveyor lines and fulfillment workstations) as Sanity heroImage and SEO ogImage, reusing existing asset `image-d04f61db2be51202c999b18cec244217377e7547-1024x1024-jpg`.
- `scripts/set-order-fulfillment-cover.py` passed authenticated target/asset reads and document create/update dry runs. Source commit `06686d8` reached main before the revision-guarded patch. Readback confirms all 150 body blocks, five inline images, publication date and other content fields are preserved.
- Native Chrome verified article cover and sharing metadata at 1440px and 390px; all five inline images remain, without overflow or page errors. The actual blog-index card displays the selected asset. Article/index/sitemap return 200 and sitemap contains the article. Evidence: `ceshistitch/outputs/order-fulfillment-images/cover-verification.json` and cover screenshots. No frontend deployment was required.


## 2026-11-30 - Bullwhip effect article prepared

- Prepared `content/blog/bullwhip-effect.md` from the supplied Word document. All 112 non-empty source paragraphs, six H2 sections, 17 H3 subsections, three list items, the bullwhip-ratio formula, all ten cells of the five-row comparison table and five original hyperlinks are preserved. The document has no embedded images.
- Prepared Sanity `post-bullwhip-effect` using the existing article flow. Authenticated target read found no duplicate; document create/update dry runs passed. Evidence and publisher are in `ceshistitch/outputs/bullwhip-effect`. Source commit on main precedes CMS publication and public checks. No frontend change or deployment is required.

### Bullwhip effect article published and verified

- Source commit `6094c4b` was pushed to main before creating Sanity `post-bullwhip-effect`. Readback exactly matches title, slug, excerpt, publication date, SEO and complete body. The body has 111 text/heading blocks and one comparison-table block; all 112 original paragraphs including the title, ten table cells, three bullet items, formula and five hyperlinks are preserved.
- Article `https://www.coolyne.com/blog/bullwhip-effect`, blog index and sitemap return HTTP 200; index and sitemap contain the new route. Verified every original paragraph and table cell, all links, H1/H2/H3 hierarchy, canonical URL, indexable robots and BlogPosting metadata.
- Native Chrome desktop 1440px and mobile 390px show six H2 headings, 17 H3 headings, three bullets and five table rows, without horizontal overflow or page errors. Screenshots were inspected; evidence is in `ceshistitch/outputs/bullwhip-effect`. No cover was assigned because the Word document has no embedded images. No frontend deployment was required.


## 2026-11-30 - Bullwhip effect contextual images

- Added four supplied JPEGs to Sanity `post-bullwhip-effect` as imageWithAlt blocks after relevant original paragraphs: explanatory illustration after the introduction (`block-2`), upstream amplification chart after the beverage example (`block-9`), inventory photo after the inventory/stockout discussion (`block-72`), and illustrative inventory dashboards after the ERP/WMS data-sharing paragraph (`block-90`). Added contextual English captions and alt text. Original image bytes and visible author credit remain unchanged.
- Source script `scripts/add-bullwhip-effect-images.py` was committed and pushed as `5928bc7` before CMS writes. Authenticated target read, document create/update and asset-create dry runs passed. Uploads deduplicate by SHA-1 and the body patch uses a revision guard.
- All 112 original blocks, formula, ten comparison-table cells, three bullets, headings, links, title, publication date, SEO and cover fields are preserved. Final body has 116 blocks and four inline figures; no cover was requested or changed.
- Article/index/sitemap and all four CDN assets return 200. CDN binaries and decoded pixels match supplied files; all source originals are unchanged. Chrome desktop 1440px and mobile 390px load all figures without overflow or page errors. Figure screenshots were inspected. Evidence: `ceshistitch/outputs/bullwhip-effect-images`. No frontend deployment was necessary.


## 2026-11-30 - Bullwhip effect cover selected

- Selected the first supplied image, the customer-to-supplier amplification curve, for heroImage and SEO ogImage of `post-bullwhip-effect`. Its landscape composition keeps the concept readable in the existing cover layout; the more text-heavy fourth illustration remains intact in the body. Reused asset `image-164efde04f5563761147ce7a66ebaff61b7f610c-635x408-jpg`.
- `scripts/set-bullwhip-effect-cover.py` passed authenticated target/asset reads and document create/update dry runs. Source commit `7031b88` reached main before the revision-guarded CMS patch. Readback confirms all 116 body blocks, four inline images, title, publication date and unrelated fields are unchanged.
- An initial browser read saw the pre-update cached article. After propagation, fresh API/CDN and public HTML confirmed the selected hero and OG asset. Native Chrome desktop 1440px and mobile 390px show the correct cover with no overflow or page errors. Actual blog-index card matches the chosen asset, and article/index/sitemap return 200. Screenshots and `cover-verification.json` are in `ceshistitch/outputs/bullwhip-effect-images`. No frontend deployment was necessary.


## 2026-11-30 - Homepage flexible loading and unloading module

- Replaced the screenshot-matched homepage warehouse/Live Analytics module with a dual-station mobile manipulator feature. Reused committed `/products/dual-roller-lift-robot.webp`, showing the full arm and mobile base. Replaced storage-density/control-system copy with tray supply/collection, robotic loading/unloading and service across compatible machines. Added the localized product-detail link. Moved the old image overlay into a caption below the photo so it does not obscure the machine.
- Changed `components/structured-static-pages.js`, French/German/Spanish dictionaries and homepage page keys. Preserved the existing two-column layout, other homepage sections, product page and media. Source commit `0c426bf` was pushed to main before production build and deployment.
- All 23 existing tests and the OpenNext Cloudflare build pass. Local and live browser checks pass in 12 language/viewport combinations: English 360/390/768/1024/1440/1920px and French/German/Spanish 390/1440px. The complete machine fits inside the frame; text remains within the section; there is no horizontal overflow or page error. English desktop and French mobile product-link journeys pass. Public image SHA-256 matches the committed source.
- Local preview required production Host and forwarded-protocol conditions: localhost requests underwent a second middleware pass and reset the language. A read-only loopback proxy verified the same Worker bundle with production request headers. This required no source or middleware change. Actual public locale routes pass independently after deployment.
- Deployment: Worker `e0f58691-4c58-42a5-aa17-0adb11b2c5dd` is active at 100%, replacing `7e5dce8e-1d02-4215-8550-f5f03a2907fa`. Historical comparison reference remains `9ed5e0a8-10ea-4b93-9587-6c5f2e028b8a`; its version lookup returns 404, so no historical bundle was retrieved or rolled back. The bounded update follows the user-provided screenshot and preserves the current repository release.
- Logs, deployment snapshots, hashes, native browser screenshots and local/live verification JSON: `ceshistitch/outputs/home-flexible-machine-tending`. No unresolved work remains for this request.


## 2026-11-30 - Remove homepage robot image panel

- Removed the gray background and outer box shadow from the flexible-machine-tending image container in `components/structured-static-pages.js`. The product now sits directly against the section background. Preserved the product asset, full-machine framing, copy, caption, localized product link and translations.
- Source commit `88df45f` was pushed to main before the committed-source OpenNext build and deployment. Worker `bd61bcba-edf9-4611-9a0f-98c3611c4428` is deployed.
- The OpenNext build and 12 public locale/viewport checks pass. Computed image-container background is transparent, box shadow is none and border is 0px in every checked view. The whole machine remains visible; text stays inside the section; there is no horizontal overflow or page error. Product-link journeys remain valid. Actual public screenshots were inspected. Evidence: `ceshistitch/outputs/home-flexible-machine-tending/panel-*`.


## 2026-11-30 - Homepage ASRS case image replaced

- Replaced the homepage ASRS Global Logistics Hub image with the supplied photograph of blue storage bins and the central stacker crane. Added `public/assets/images/home-asrs-bin-storage.webp` (1024x673, 153,604 bytes) using WebP format optimization without changing framing; the supplied source is retained in workspace evidence. Updated accurate alt text and French/German/Spanish translations/homepage keys. Case copy, destination link and other portfolio images remain unchanged.
- Source commit `d44b5de` was pushed to main before the successful OpenNext build and Worker deployment `1dfa6b62-71bc-447c-afee-940744cca1fb`.
- Eight live locale/viewport checks (English/French/German/Spanish at 390px and 1440px) pass. The image loads with correct localized alt text, the central crane remains in frame, and the case link is correct; there is no horizontal overflow or page error. The preceding robot module remains transparent and shadow-free. Actual case screenshots were inspected. Public image returns 200 and SHA-256 matches the committed asset.
- Evidence: `ceshistitch/outputs/home-asrs-image` contains source/asset manifests, build/deploy logs, screenshots and live checks. No unresolved work remains.

## 2026-11-30 - Homepage High-Tech Assembly Robotics photo

- Replaced the homepage case image with the supplied yellow-robot workstation photograph, optimized as a 1400 × 920 WebP. Updated localized alt text and retained the existing crop, case text, and link.
- Confirmed source `f1c6986` on remote main, completed the OpenNext build, and deployed Worker `76c15a6c-b5b0-40d5-a9bf-77d288e219d4` at 100%.
- Verified the public image hash, case link, English desktop and mobile views, and French, German, and Spanish homepage variants. Evidence is in `ceshistitch/outputs/home-electronics-image`.

## 2026-11-30 - Homepage Smart Warehousing AGV photo

- Used the final supplied warehouse photograph of a forklift AGV carrying a palletized wooden crate. Added a 1400 × 920 WebP with centered framing and localized alt text. The case copy, links and neighboring images were preserved.
- Confirmed source `efcbc72` on remote main before the OpenNext build and Cloudflare Worker deployment `a39b3ce3-4153-41cc-9168-260599c88859`.
- All 23 tests and five public browser checks passed. The entire forklift AGV and pallet are visible at the checked widths. The case link returned 200 and the public image hash matched the build asset. Evidence is in `ceshistitch/outputs/home-warehousing-agv-image`.

## 2026-11-30 - Dual Roller Lift Robot product card

- Increased the robot's display size on `/products` using a card-specific frame and padding. Compared with the immediately preceding public page, linear image scale increased by 17% at 390px and 30% at 768px and 1536px. All three views retained the full robot, existing panel dimensions and original image file.
- Source `4c044dc` reached main before the OpenNext build and Worker deployment `3a5747e5-7561-4900-8411-1d0a10037e1b`. All 23 existing tests passed. The public product page and detail link returned 200.
- The historical Worker reference lookup returned Cloudflare code 100146. Before and after screenshots, dimensions and logs are in `ceshistitch/outputs/dual-roller-lift-robot-card`.

## 2026-12-02 - Homepage copy and case links

- Aligned the case cards with the mini-load bin-storage project, the forklift AGV material-handling category and the multi-floor electronics logistics design case. Revised the laser-marking robot copy to follow the documented tray, fixture and separate collection box workflow. Removed unsupported throughput and compliance claims from the relevant industry cards and changed the article module to Featured Automation Guides.
- Localized 40 revised strings in English, French, German and Spanish. Source `3519114` reached origin/main before the successful OpenNext build and Cloudflare Worker deployment `f58d3f9a-a927-4581-b2cb-e64289f78f9c`.
- All 23 tests and eight public browser checks passed. All three case destinations returned 200 in each checked locale. Existing English project and article routes serve as locale fallbacks. Evidence is in `ceshistitch/outputs/coolyne-homepage-copy-corrections`.

## 2026-12-04 - Complete localized blog indexes

- The localized blog query formerly supplied only published translations, which left each non-English index with 10 articles while English listed 84. The blog index now merges the English catalog with available translations by slug and links the English fallbacks to their original URLs.
- Source `a93b595` reached main before the OpenNext build and Worker deployment `a2128483-7980-49f6-a08f-e7afcda4fb18`. The catalog regression failed against the previous release and passed against the new release. The 23 existing tests passed.
- Production desktop and mobile checks found 84 cards in each language. The non-English indexes show 10 translated and 74 English cards each. Checked translations, English articles, and sitemap returned 200. Evidence is in `ceshistitch/outputs/multilingual-blog-index`.
- A production screenshot reproduced the empty viewport after the catalog fix. The existing blog motion exemption matched only unprefixed routes. Extended it to French, German and Spanish and updated the script URL version. Source `c518175` preceded Worker `440d9c67-cc83-4745-bd2e-af8d0c15a310` at 100%. All eight browser checks confirmed the index remains visible when the motion script initializes.

## 2026-12-02 - Automatic replenishment article

- Published the supplied English Word article in Sanity as `post-automatic-replenishment` at `/blog/automatic-replenishment`. The prepared Markdown source is `content/blog/automatic-replenishment.md`, already pushed to main as `f43782a` before publication.
- All 112 nonempty source paragraphs are accounted for: one H1 page title and 111 Portable Text body blocks. Added a generated illustrative warehouse replenishment cover with descriptive alt text; the source document contained no embedded images. Authenticated Sanity target read, temporary create/update checks, and final document/asset readback passed.
- Public article, blog index, sitemap and cover asset return 200. Canonical, indexability and Open Graph cover are present. Desktop 1440px and mobile 390px render the cover without horizontal overflow. Evidence and the final cover are in `ceshistitch/outputs/automatic-replenishment`. No frontend deployment was needed.

## 2026-12-03 - Automatic replenishment inline images

- Uploaded the four supplied images to Sanity and inserted them after the system-components overview, replenishment-equipment explanation, reserve-storage example and AGV transport example in `/blog/automatic-replenishment`. Added descriptive alt text and captions; the original image bytes are retained in `ceshistitch/outputs/automatic-replenishment-images`.
- Source script `scripts/add-automatic-replenishment-images.mjs` reached main as `2dbee43` before CMS writes. Target read, document create/update and asset-create dry runs passed. A revision-guarded body patch expanded 111 original blocks to 115 while preserving every original block, title, SEO, publication date and the existing cover.
- Public article and sitemap return 200. All four images load at desktop 1440px and mobile 390px without horizontal overflow. Live screenshots and Sanity asset/readback records are in `ceshistitch/outputs/automatic-replenishment-images`. No frontend deployment was needed.

## 2026-12-03 - Automatic replenishment cover selected

- Selected the fourth supplied image, the AGV bringing a pallet to picking shelves, as `heroImage` and `seo.ogImage` for `post-automatic-replenishment`. Reused the existing Sanity asset `image-11d670bffd44f717c2b477faa4902d8bd5748bdb-1448x1086-png` without changing the source image.
- Source script `scripts/set-automatic-replenishment-cover.mjs` was committed as `d492ad1` before the CMS patch. Sanity normalized object field ordering, so the first readback comparison reported a mismatch even though the mutation succeeded. Fixed order-independent verification in `9f94e15`; readback confirms the cover, SEO image, all 115 body blocks and publication date.
- Public article, blog-index card and sitemap were checked. The selected image loads on desktop 1440px and mobile 390px without horizontal overflow. Screenshots and before/after Sanity records are in `ceshistitch/outputs/automatic-replenishment-images`. No frontend deployment was needed.
