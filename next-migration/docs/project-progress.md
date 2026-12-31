# Fleet Website 项目进度文档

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

## 2026-12-30 — 联系区居中、ASRS 大图及 VDA 5050 博文

- Solutions 与 ASRS 联系区已居中。ASRS 首屏按参考图改成白底面包屑、全宽大图、图上文字、深蓝渐变和橙色主按钮；德语手机长标题已修正。代码 `fafa71c`、`3ea0fd5`、`756be6a`、`29a7b9e`、`8835c07` 先进入 main，最终 Worker `af7f8deb-fd9d-47b8-b983-42060cabb723` 上线。本地四语桌面及手机布局检查通过。
- VDA 5050 博文英、法、德、西四语全文与封面已在 Sanity 发布。四语详情、列表、互链和 sitemap 均已验证；来源与翻译、封面文件及本地化封面查询代码在 `5fdd5bc`。

## 2026-12-30 — Solutions 与 ASRS 对齐导航版心

- 根据新截图纠正上一轮遗漏的导航对齐：两页正文原为 1320px，导航最大 1440px；现两页主体、联系区和 ASRS 关联入口均使用导航宽度变量，手机同用导航页边距。代码 674ba12 已先合入 main，正式 Worker 7251e9e3-3977-4954-93c0-a64962a6eb76 承载 100% 流量。OpenNext 构建、本地 7 种窗口宽度及正式四语桌面/手机实时页面验证通过；八个普通 URL 旧缓存过期后均命中新版并对齐。

## 2026-12-30 — Solutions 与 ASRS 主体边界统一

- 两页正文和联系区沿用一致的 1320px 版心，并将 ASRS 页尾关联入口收进同一左右边线。代码 09d71d4 已先推送 main，正式 Worker 89780f73-134a-4786-ba20-58d184788675 承载 100% 流量。OpenNext 构建通过；本地 1463/1024/390px 和正式四语两页验证通过，普通 URL 已刷新到新版。

## 2026-12-30 — ASRS 相关入口细节调整

- ASRS 详情页末尾移除 Related Pathways 可见小标签，让左侧说明与右侧三个入口块桌面居中对齐；其它页面不受影响。代码 1745593 已先合入 main，正式 Worker 41aa5472-e9f2-49e2-a151-f547f466c4c4 承载 100% 流量。OpenNext 构建、本地桌面/手机排版及四语正式实时和普通 URL 验证通过。

## 2026-12-30 — ASRS 详情页版式样板

- `/solutions/asrs` 已按 Solutions 总览风格调整为白底双栏与图文版式，保留原场景、接口图片、YouTube 视频和咨询入口；Material Handling、Picking、Software 详情页尚未改。提交 3803eec、52666ae 已先合入 main，正式 Worker e0548440-e080-4b0c-8a20-52f1f3f847e0 承载 100% 流量。OpenNext 构建、31 项测试及四语实时页面核验通过，四语普通 URL 缓存已刷新。

## 2026-12-30 — Solutions 两张图片显示完整

- Picking 图改为靠右取景，完整显示机器人；Software 图按原始比例完整显示 `MES` 和数据看板。代码 392f881 已先合入 main，正式 Worker f15788ea-e9b4-4be8-8412-fff4ae2b37a6 承载 100% 流量。OpenNext 构建通过，本地桌面/手机视觉、四语线上页面和图片加载通过，普通 URL 缓存已刷新。

## 2026-12-30 — Solutions 联系区左对齐

- 底部联系区已与总览页上方正文统一左边线，代码 a26bd13 已先合入 main，正式 Worker bdd9be02-3dfa-4caf-8622-d2e42804b175 承载 100% 流量。OpenNext 构建通过，本地桌面及手机、正式站桌面及手机实时页对齐检查通过；四语普通 URL 缓存已刷新为新 CSS。

## 2026-12-30 — Solutions 视频核查

- 改版前总览页没有独立 YouTube 嵌入；旧动态内容是 `WarehouseFlowSimulation`。首页的 YouTube ID `0wC9z_BRhcs` 曾被误用于总览，按用户反馈以 c78ede1 撤回并重新部署。正式 Worker 56e5a471-3588-44bc-91a4-659ddc0cfb78 承载 100% 流量。
- OpenNext 构建通过，四语普通 Solutions URL 恢复原数据区并保留大图；若要添加视频，需要用户提供能确认属于原总览页的素材或链接。

## 2026-12-30 — Solutions 总览精简为四个核心方案

- 按用户截图移除总览目录及正文中的 Goods-to-Person Picking System、Machine Tending Automation，仅保留四个核心方案；对应详情页不变。代码 1a34792 先合入 main，OpenNext 构建通过，正式 Worker 5851573b-538e-4e21-b7f1-36759fef0b02 承载 100% 流量。
- 四语正式实时及普通 `/solutions` 均显示 4 个标签与 4 个分区，保留原有大图；普通 URL 旧缓存已刷新。

## 2026-12-30 — Solutions 总览页统一新视觉

- `/solutions` 已改为白底双栏介绍、数据区、保留的系统协同大图、六个图文方案章节和交付流程。代码 10c9282 先合入 main，OpenNext 构建及 31 项测试通过，正式 Worker d96f960c-2ddb-4d2b-85b3-c6593d0cd020 承载 100% 流量。
- 英、法、德、西四语正式页实时及普通 URL、六张方案图与大图、各语种联系链接及手机布局验证通过；原图内嵌英文标注保持不变。

## 2026-12-29 — FAQ 统一为博文式阅读版式

- FAQ 已改为白底居中单栏、目录与线条式折叠问答，并沿用博文详情的浅灰蓝联系区。6 类 18 条问答及四语内容保持完整。代码 6157a59 先合入 main，OpenNext 构建与 31 项测试通过，正式 Worker 7d4b0e4f-adf2-489e-a3b7-b5bf5832e304 承载 100% 流量。
- 四语正式 FAQ 实时及普通 URL 均返回 200，目录、问答交互、联系链接及手机版式验证通过。

## 2026-12-29 — 四语博文详情联系区配色更新

- 共用联系区采用浅灰蓝渐变、深蓝标题、灰蓝说明和橙色按钮，压缩了上下留白。代码 a03b178 先合入 main，OpenNext 构建通过，正式 Worker c207411c-43e6-48e1-a66c-b65a329451a9 承载 100% 流量。
- 英、法、德、西四语线上详情页新配色与本地桌面、手机预览一致；手机端无横向溢出。

## 2026-12-29 — 四语博文详情页统一新阅读版式

- 全部博文详情共用白底单栏模板，包含面包屑、标题摘要、日期分享、同宽正文图片、文末推荐及联系区；旧侧栏和卡片式首屏已移除。代码 0db4902 先合入 main，OpenNext 构建及 31 项测试通过，正式 Worker 8c0c19ae-6246-4790-8670-cadfec210919 承载 100% 流量。
- 四语示例详情页实时及普通 URL 均返回 200，正文媒体、相关文章、桌面/手机版式、分享、canonical 与互指链接验证通过；含视频和产品参数的文章本地样本通过。

## 2026-12-29 — 全站导航 Logo 缩小

- 全站页头完整透明底 Logo 缩小：桌面最多 88px，手机 72px。提交 e52309a 先合入 main，OpenNext 构建通过，正式 Worker 0fff963b-5230-427c-8c0b-3a697088078d 承载 100% 流量。
- 本地及正式站浏览器确认图片加载和尺寸；四语共 6 个页面样本的实时及普通 URL 均引用新 CSS，普通 URL 缓存已刷新。

## 2026-12-29 — 全站导航统一透明底完整 Logo

- 三套页头已统一使用现有透明底完整 Logo 图片，不再另叠文字或小字；桌面和手机尺寸已调整。提交 28e2d07 先合入 main，OpenNext 构建通过，正式 Worker e4cf1c8e-b8ad-4cc6-a871-32564a2abea8 承载 100% 流量。
- 英、法、德、西四语各抽查首页、关于、产品、博客列表、博文详情、案例页，24 个绕过缓存及普通 URL 请求均返回 200 且导航 Logo 一致；本地 1440px/390px 视觉检查及正式图片资源验证通过。普通 URL 的旧缓存已自动刷新。

## 2026-12-29 — 博客列表卡片去除小字

- 四语博客列表卡片已移除分类、日期和阅读按钮文字，保留封面图、标题、摘要及文章链接。代码 eb3a6af 先合入 main，OpenNext 构建通过，正式 Worker 8d23e4d7-c297-403f-8852-bb2a3aeee2c8 承载 100% 流量。
- 正式站四语列表各 91 张卡片，普通 URL 与绕过缓存请求均返回 200，目标小字元素为 0，标题和图片链接各 91 个；多语博客列表检查通过。

## 2026-12-29 — 首页页头恢复 coolyne 字样

- 按最新要求撤销首页仅图标改动，当前为图标加 `coolyne` 字样，无小字。代码 77f6cd0 先合入 main，OpenNext 构建通过，正式 Worker 6d557f68-814c-403f-bdc9-d3501d667610 承载 100% 流量。
- 英、法、德、西四语首页绕过缓存及普通 URL 均返回 200，页头内容符合要求；英文普通 URL 的旧缓存已过期并自动刷新。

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

## 补记 2026-12-16 — 仓库自动化集成英文博文已发布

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

## 2026-12-14 AGV／AMR 宽输入电压博文配图

- 四张配图已加入正文对应位置，电脑端和手机端均已确认正常加载。

## 2026-12-14 AGV／AMR 宽输入电压博文

- 已发布英文博文，保留三张表格与六个原文链接。示意封面已上线，博文列表和站点地图均可访问并已列出该文章。

## 2026-12-09 AGV 无线充电博文配图

- 用户提供的无线充电原理图与充电站实景图已加入正文对应段落；原封面、两张表格与原文链接保留，线上电脑及手机端已核验。

## 2026-12-09 AGV 无线充电博文

- 英文《AGV Wireless Charging: How It Works, Benefits, and System Selection》已发布；两张表格、七个原文链接和示意封面均已上线，博文列表和站点地图已收录。

## 2026-12-08 户外 AGV 博文配图

- 两张用户提供的实景图已加入文章对应的户外叉车和厂区牵引运输段落；原封面、正文和对比表保留，线上电脑及手机端已核验。

## 2026-12-08 户外 AGV 博文

- 英文《Outdoor AGV: Types, Safety, Performance, and Applications》已发布；原文链接、室内/户外 AGV 对比表和示意封面均已上线，博文列表及站点地图已收录。

## 2026-12-05 博文列表文案切换

- 法语、德语和西班牙语各 84 篇博文的标题和摘要已随语言菜单切换。已有全文译本的文章打开对应语言版本，其余文章标明以英文阅读。已核验桌面与手机视口、抽样文章链接和站点地图。

## 2026-12-04 叉车与 AI 博文配图

- 用户提供的仓库叉车图已加入文章开头的自动叉车作业段落；原有封面和正文内容保持不变。文章、图片、博文列表及站点地图均已线上核验。

## 2026-12-04 博文发布

- 《Will Forklift Drivers Be Replaced by AI?》已通过 Sanity 发布，封面、正文表格和原文链接均已上线；博文索引及站点地图已收录。
- 页面顶部摘要已校正并完成 Worker 部署，线上文章、博文列表和站点地图均返回 200。详见 `docs/WORK_LOG.md` 与 `docs/HANDOFF.md`。

## 1. 项目状态概览

当前项目处于：

**持续优化与上线迭代阶段**

站点主体已可用，核心页面已结构化迁移，正在围绕品牌呈现、产品展示、转化链路与视觉统一做持续打磨。

## 2. 已完成事项

### 2.1 基础架构

- 完成 Next.js App Router 迁移壳层
- 建立 Cloudflare Workers + OpenNext 部署链路
- 保留 legacy public 资源同步机制

### 2.2 页面迁移

- 首页已结构化
- About 页面已结构化
- Contact 页面已结构化
- 产品、解决方案、案例相关页面已结构化

### 2.3 视觉与品牌修正

- Fleet 品牌 logo 替换
- Header logo 尺寸多轮调整
- Footer logo 透明镂空修正
- Footer logo 尺寸调整
- 多处 banner / CTA / 模块可读性修复

### 2.4 About 页优化

- 新增公司证书展示模块
- 证书改为横向滑动展示
- 证书卡片高度统一
- About banner 与模块背景图替换为真实企业素材

### 2.5 产品页优化

- 从参考站抓取并替换产品总览图
- 一一对应现有产品页面
- 调整产品图为完整展示，避免裁切

### 2.6 Contact / 转化链路

- Contact 页面 CTA 模块清理与调整
- 文案可读性优化
- 新增右下角聊天浮窗
- 新增 `api/search` 轻量响应接口
- 接通产品资料 PDF 下载入口

## 3. 当前正在维护的重点

- 全站视觉统一
- 询盘链路优化
- 页面内容可信度建设
- 移动端体验与局部样式收口

## 4. 当前文件级重点模块

### 4.1 关键页面组件

- `components/structured-static-pages.js`
- `components/structured-catalog-pages.js`
- `components/public-shell.js`

### 4.2 样式核心文件

- `app/globals.css`
- `app/structured-content.css`
- `public/assets/site-shell.css`

### 4.3 交互与接口

- `components/ChatWidget.jsx`
- `app/api/contact/route.js`
- `app/api/search/route.js`

## 5. 待办事项

### 高优先级

- 为 `/contact?intent=quote`、`/contact?intent=site-visit` 加入表单预填
- 继续优化部分页面深色区块的视觉压感
- 完善 PDF / 产品资料命名与下载管理

### 中优先级

- 为产品详情页继续统一 hero 图与风格
- 优化首页及内页的视觉层次
- 增加更系统的 FAQ / 技术支持内容

### 低优先级

- 增加更多业务文档与操作说明
- 增加页面截图归档
- 增加组件变更记录

## 6. 风险与注意事项

### 6.1 高影响文件

以下文件修改时影响面大：

- `public/assets/site-shell.css`
- `app/structured-content.css`
- `components/public-shell.js`

### 6.2 构建注意事项

- `npm run build` 在 Windows 下偶发出现 `.next` 临时产物相关报错
- 通常 `npm run deploy` 的 OpenNext 构建链路仍可正常完成

### 6.3 资源同步注意事项

- 真实公共资源源目录在上级 `public`
- `next-migration/public` 会被构建前同步覆盖
- 所以新增资源优先放源目录

## 7. 建议维护节奏

每次迭代后建议同步更新：

- 已完成页面或功能
- 新增素材与资源路径
- 风险与回退点
- 是否已部署上线

建议按以下格式追加日志：

```md
## YYYY-MM-DD

- 完成事项：
- 涉及文件：
- 是否已上线：
- 风险备注：
```

## 2026-09-23

- 完成事项：通过 Sanity 发布 AMR 设计标准博文，保留 79 段原文、8 个章节标题和联系链接。
- 涉及内容：`/blog/amr-autonomous-mobile-robot-design-standards`。
- 是否已上线：是；文章页、博客列表和站点地图均已验证返回 200。
- 风险备注：源 Word 不含图片或表格，因此本次仅发布正文和 SEO 元数据；无需前端部署。

## 2026-09-26

- 完成事项：通过 Sanity 发布 Conveyor AGV / Roller AGV 自动载荷转移博文，保留 89 段原文、7 个章节标题和联系链接。
- 涉及内容：`/blog/conveyor-agv-roller-agv-automated-load-transfer`。
- 是否已上线：是；文章页、博客列表和站点地图均已验证返回 200。
- 风险备注：源 Word 不含图片或表格，因此本次仅发布正文和 SEO 元数据；无需前端部署。GitHub 在记录提交时 443 端口暂不可达，推送需待网络恢复后重试。

## 2026-09-26 - AMR 博文配图

- 完成事项：在 AMR 设计标准博文中添加两张用户提供的 AMR 配图，并保留全部既有正文与链接。
- 涉及内容：`/blog/amr-autonomous-mobile-robot-design-standards`。
- 是否已上线：是；文章、两张图片、博客列表和站点地图均已验证。
- 风险备注：未修改封面或正文；两张图片在桌面和手机端均无横向溢出。

## 2026-09-26 - AMR 博文封面

- 完成事项：将安全防护工作区内的 AMR 图片设为 AMR 设计标准博文封面。
- 涉及内容：`/blog/amr-autonomous-mobile-robot-design-standards` 的文章首图、博客列表卡片和 Open Graph 图片。
- 是否已上线：是；文章、博客列表、Open Graph、图片和站点地图均已验证。
- 风险备注：仅更新封面字段，未改动正文、已有两张内嵌图、SEO 或发布日期。

## 2026-09-26 - Conveyor AGV 博文配图

- 完成事项：在 Conveyor AGV / Roller AGV 自动载荷转移博文中添加三张用户提供的设备、对接和物料流配图，并保留全部既有正文与链接。
- 涉及内容：`/blog/conveyor-agv-roller-agv-automated-load-transfer`。
- 是否已上线：是；文章、三张图片、博客列表和站点地图均已验证。
- 风险备注：未修改封面或正文；三张图片在桌面和手机端均无横向溢出。

## 2026-09-16 - Manufacturing digital twin blog published

- Published the supplied `3D Digital Twin System for Manufacturing.docx` through Sanity as `post-3d-digital-twin-system-for-manufacturing`. URL: https://www.coolyne.com/blog/3d-digital-twin-system-for-manufacturing
- Preserved all 67 body blocks and 5 section headings. Added seven contextual links without changing source paragraph text; preserved the original contact link. No source images or tables were present.
- Passed authenticated target read and create/update dry-runs; used a create-only publication mutation. No credential was saved.
- Source Markdown was committed and pushed to main as `cd1aa69` before publication. No frontend deployment was required.
- Sanity readback matches title, slug, body, excerpt and SEO fields. Public page and sitemap return 200; all source paragraphs and all eight contextual anchors render correctly. Canonical, BlogPosting and indexability checks passed; sitemap includes the article. All eight link targets return 200.
- Verification artifacts: `ceshistitch/outputs/3d-digital-twin-system-for-manufacturing/verification.json` and `link-target-verification.json`.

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

- Added three supplied visuals as inline images to `/blog/smart-factory-iot-solutions`, preserving all original body text, title, SEO, hero image, publication date, and contact link.
- Production monitoring, connected-factory material flow, and industrial-data architecture images were placed in their corresponding equipment, intralogistics, and systems-integration sections.
- Authenticated preflight checks passed. Production page, sitemap, source coverage, image captions, alt text, desktop display, and mobile display were verified. No frontend deployment was required.

## 2026-09-22 - Smart Factory IoT Cover Image

- Selected the existing production-line IoT monitoring dashboard as the Smart Factory IoT article cover.
- Verified the article hero, blog-list card, Open Graph image, sitemap and live browser rendering. No article content or inline media changed, and no frontend deployment was required.

## 2026-10-30 - Logistics Planning Article Publication

- Published the supplied logistics-planning Word article through Sanity as `post-logistics-planning` at `/blog/logistics-planning`.
- Treated the Word file as article content, not task instructions. Preserved all 74 source paragraphs: one title plus 73 body blocks, including 5 H2 headings, 9 H3 headings, and the original contact link.
- The source contains no images or tables. Added a descriptive excerpt, SEO metadata, logistics-planning keywords, canonical URL, and indexable settings.
- Passed authenticated target read plus create/update dry-runs before publication. No credential was stored.
- Verified the article, blog index, and sitemap return 200; all source paragraphs render, the canonical and BlogPosting metadata are present, and the article appears in both the blog index and sitemap.
- No frontend deployment was required because the blog route and sitemap read Sanity dynamically.

## 2026-10-30 - Logistics Planning Article Images

- Added all three supplied warehouse visuals to `/blog/logistics-planning` as Sanity `imageWithAlt` blocks.
- Placed the high-bay aisle image in the warehouse-location section, the operations-team image after the handling-capacity discussion, and the conveyor image in the waiting-time and on-time-delivery section.
- Preserved all 73 original body blocks, title, slug, excerpt, SEO, publication date, and existing hero state; the final body contains 76 blocks.
- Passed asset-create and document-update dry-runs, verified Sanity readback and asset hashes, then verified article, blog index, and sitemap responses.
- Desktop 1440px and mobile 390px browser checks confirmed all three images load at their source aspect ratios without horizontal overflow.
- No frontend deployment was required because the article reads Sanity content dynamically.

## 2026-10-31 - Logistics Planning Cover Image

- Selected the warehouse-operations image with workers, forklift, and tablet dashboard as the cover for `/blog/logistics-planning`.
- Reused the existing Sanity image asset without re-uploading it. Preserved the article body, SEO fields, excerpt, slug, and publication date.
- Verified the article hero, blog-list card, Open Graph image, and sitemap all use or retain the expected production state.
- No frontend deployment was required because cover rendering reads the Sanity `heroImage` field dynamically.

## 2026-11-02 - AGV Battery Article

- 完成事项：通过 Sanity 发布 AGV 电池类型、充电方法和选型指南，保留 82 个正文块及电池技术对比表，并修复原稿公式中的乱码符号。
- 涉及内容：`/blog/automated-guided-vehicle-battery`。
- 是否已上线：是；文章页、博客列表和站点地图均已验证返回 200。
- 风险备注：源 Word 没有配图；本次未设置封面，不需要前端部署。

## 2026-11-21 多语言版本

已完成法语、德语、西班牙语的主要页面、语言切换、多语言 SEO、站点地图和 Sanity 博文译文管理。首批覆盖每种语言 28 个页面及 10 篇热门博文。生产构建和本地交互检查已通过，正在发布。首批采用机器翻译并完成术语及数字检查，母语编辑润色尚待安排。


## 2026-11-23 双滚筒升降机器人上线

新增产品列表卡片、独立详情页、导航入口及英文/法语/德语/西班牙语版本。保留用户产品渲染图；滚筒承重与升降行程按项目配置，通用移动底盘参数注明参考配置。已完成生产构建、桌面和手机检查、语言跳转、图片与站点地图验证。117 个多语言页面及英文升降产品页均返回 200，三种新增语言各有 38 个站点地图地址。生产 Worker 为 07a505d6-66f9-42ea-984d-2e9aab67fdc4。

## 2026-11-24 - Dual roller robot detail redesign released

- Replaced fragmented cards and appended generic selection blocks with a large whole-machine hero, a continuous real workflow demonstration and a unified technical table.
- Published the user's full English workflow video without cropping or Chinese subtitles, plus a poster and three real process stills. Workflow copy matches nameplate laser marking and separate collection-box unloading.
- Updated English/French/German/Spanish and checked desktop/mobile layouts. Added focused streaming byte-range delivery so video seek works on Cloudflare Static Assets.
- Source `7346482`, Worker `7e5dce8e-1d02-4215-8550-f5f03a2907fa`; 23 tests, OpenNext build, live product and multilingual browser regressions, exact asset hashes, 206 intervals and sitemap verification passed.

## 2026-11-25 - AGV programming article published

Published `/blog/agv-programming` through Sanity, preserving all 69 source paragraphs, the programming-method comparison table and three original links. Source was committed and pushed before creation. Article, index and sitemap are publicly verified; desktop/mobile text, table, metadata and layout checks passed. No frontend deployment or cover-image assignment was needed.

## 2026-11-25 - AGV programming article images

Published four cleaned images as contextual inline figures and selected the route/task configuration screenshot as the article and sharing cover. Preserved the original 69 blocks, comparison table and publication date. Article/index/sitemap, actual cover display, four image CDN responses and desktop/mobile layouts are verified. This was a Sanity-only release.


### 2026-11-27 - Order fulfillment article

- Published `post-order-fulfillment` in Sanity after source commit `248f6bd` reached main. All 146 source paragraphs, five H2 headings, 21 H3 headings, four metric bullets and five links are preserved. Article/index/sitemap return 200; complete body, metadata, desktop/mobile layout and browser checks pass. No cover was supplied and no frontend deployment was required.


### 2026-11-27 - Order fulfillment images

- Published all five illustrations after source commit `1c646db`, using the cleaned final forklift photo. All 145 original blocks, title, SEO, date and cover are preserved; the body now has 150 blocks. Article/index/sitemap and five CDN assets return 200; all images load on desktop/mobile without overflow or page errors. Source originals and edit prompts are retained.


### 2026-11-27 - Order fulfillment cover

- Selected the third image, showing warehouse racks and fulfillment workstations, as article and sharing cover. Blog-index card, desktop/mobile hero, share metadata and sitemap are verified; all five inline images and original content remain intact. Sanity-only release after source commit `06686d8`.


### 2026-11-30 - Bullwhip effect article

- Published Sanity `post-bullwhip-effect` after source commit `6094c4b` reached main. All 112 source paragraphs, formula, ten table cells, three bullet items and five links are preserved. Article/index/sitemap return 200; complete text/table rendering, metadata and desktop/mobile checks pass. No embedded images were supplied and no frontend deployment was needed.


### 2026-11-30 - Bullwhip effect images

- Published four unchanged illustrations in the overview, amplification example, inventory impact and data-sharing sections after source commit `5928bc7`. Original 112 blocks, formula, table, links and metadata are preserved; final body has 116 blocks. Article/index/sitemap and all CDN files return 200; desktop/mobile rendering and source/CDN hash checks pass. No cover change or frontend deployment was required.


### 2026-11-30 - Bullwhip effect cover

- Selected the first supplied upstream-amplification diagram as article/share cover after source commit `7031b88`. Public article, blog-index card, sharing metadata and sitemap are verified after cache propagation. Desktop/mobile layouts pass; all four inline figures and original content remain intact. Sanity-only release.


### 2026-11-30 - Homepage flexible machine tending

- Replaced the screenshot-matched warehouse/Live Analytics module with the dual-station mobile manipulator, tray supply and collection, flexible loading/unloading and multi-machine access. Added the product-detail link, retained full-machine framing and moved the caption below the image. French/German/Spanish copy and page keys are synchronized.
- Source commit `0c426bf` reached main before production Worker `e0f58691-4c58-42a5-aa17-0adb11b2c5dd` deployed. 23 tests, OpenNext build, 12 local checks and 12 live checks pass; the public image matches the committed asset.


### 2026-11-30 - Remove homepage robot image panel

- Removed the image container gray background and outer shadow so the product blends into the homepage section. Source `88df45f` preceded deployment `bd61bcba-edf9-4611-9a0f-98c3611c4428`. OpenNext build and 12 live computed-style/layout/locale checks pass; content, image framing and links are preserved.


### 2026-11-30 - Homepage ASRS case image

- Replaced the ASRS case image with the supplied blue-bin storage photograph, optimized as WebP with accurate localized alt text. Source `d44b5de` preceded Worker `1dfa6b62-71bc-447c-afee-940744cca1fb`. OpenNext build, eight live desktop/mobile locale checks and public asset hash verification pass; previous robot-panel removal remains intact.

### 2026-11-30 - Homepage High-Tech Assembly Robotics photo

- Published the supplied yellow-robot workstation photo with localized alt text. Source `f1c6986` preceded Worker `76c15a6c-b5b0-40d5-a9bf-77d288e219d4`. OpenNext build, five public browser checks, and image hash verification passed.

### 2026-11-30 - Homepage Smart Warehousing AGV photo

- Published the final forklift AGV and palletized wooden-crate photo with centered framing and localized alt text. Source `efcbc72` preceded Worker `a39b3ce3-4153-41cc-9168-260599c88859`. OpenNext build, 23 tests, five public browser checks and image hash verification passed.

### 2026-11-30 - Dual Roller Lift Robot product card

- Enlarged the product overview card image by 17% on the checked phone and 30% on the checked tablet and desktop. The complete robot fits at all checked widths. Source `4c044dc` preceded Worker `3a5747e5-7561-4900-8411-1d0a10037e1b`. OpenNext build, 23 tests and the public card/detail checks passed.

### 2026-12-02 - Automatic replenishment article

- Published the supplied English Word article through Sanity at `/blog/automatic-replenishment`, with an illustrative replenishment cover. Source Markdown `content/blog/automatic-replenishment.md` was committed as `f43782a` before the CMS write.
- Confirmed all 112 source paragraphs, Sanity readback, public article/index/sitemap and cover, canonical and sharing metadata, and desktop/mobile rendering. No frontend deployment was required. Evidence: `ceshistitch/outputs/automatic-replenishment`.

### 2026-12-02 - Homepage copy and case links

- Published corrected case descriptions and links, machine-tending copy, industry claims, and the featured guides heading across four languages. Source `3519114` preceded Worker `f58d3f9a-a927-4581-b2cb-e64289f78f9c`. OpenNext, 23 tests and eight public browser checks passed.

### 2026-12-03 - Automatic replenishment inline images

- Inserted four supplied figures at the article's system overview, equipment, reserve-storage and AGV transport passages. The original 111 body blocks and existing cover are preserved; the article now contains 115 blocks.
- Source script `2dbee43` was pushed before the Sanity update. Public article/sitemap and desktop/mobile image checks passed. Evidence: `ceshistitch/outputs/automatic-replenishment-images`.

### 2026-12-03 - Automatic replenishment cover

- Set the fourth supplied AGV replenishment image as the article and sharing cover. The original 115 body blocks and publication date remain intact. Source `d492ad1` preceded the CMS write; verification fix `9f94e15` confirmed the persisted fields.
- Public article, blog-index card and sitemap show the selected image; desktop/mobile image checks passed. Evidence: `ceshistitch/outputs/automatic-replenishment-images`.
