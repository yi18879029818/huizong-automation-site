# Coolyne 官网复查报告（2026-12-25）

## 范围与结果

复查生产域名 https://www.coolyne.com。正式 Worker 当前版本为 1c60d8ca-3d49-43b5-90a9-6b075a76e127，承载 100% 流量。指定历史比较版本 9ed5e0a8-10ea-4b93-9587-6c5f2e028b8a 查询返回 404，本报告以本次线上结果和项目记录为依据。

- sitemap.xml 共 492 个唯一网址：每种语言 33 个非博文详情页面和 90 篇博文，无重复 URL、缺失项或悬空的语言替代链接。
- 实际抓取 176 页（132 个非博文详情页面、44 个分层抽样的博文详情页面，四种语言各 44 页）。全部返回 HTTP 200、页面语言正确、可索引，标题、描述与 viewport 均存在。规范化 URL 后 canonical 和 hreflang 无冲突。抽样正文未检出与英文原样重复的 32 字符以上段落。
- 检查上述页面及列表引用的 247 个不同图片 URL、4 个下载或视频链接。246 张图片可访问，1 张图片确认 HTTP 404。4 个资料/视频链接均返回 200，MIME 类型正确。Sanity CDN 113 个链接、Google/YouTube 24 个链接经现有系统代理复测全部返回 200；直连部分超时，浏览器抽样 Google 图片也成功解码。
- Edge 模拟英文首页桌面 1440px、移动端 390px，以及产品列表、叉车详情、法语方案列表、德语首页、西语联系页和西语新博文。8 个正常页面没有横向溢出和页面 JavaScript 异常，首屏图像成功加载。另测试法语不存在页面，返回正确 404 状态，但只显示英文 Page not found。
- 联系表单必填项、标签与空表单校验正常。向联系接口提交空 JSON 返回 HTTP 400，无有效询盘提交。四语叉车咨询 API 均给出对应语言的回答及本地化产品链接。有效询盘的邮件投递及 CRM/数据库记录未实测。
- robots.txt 可访问，声明 sitemap；主站 HTTPS 路由正常，HTTP 和裸域跳至 www，随机不存在网址返回 404。HSTS、nosniff、X-Frame-Options、Referrer-Policy 和 Permissions-Policy 存在。未做渗透测试。

## 待处理问题（按优先级）

| 优先级 | 发现 | 验证依据 | 修复方向 |
| --- | --- | --- | --- |
| P0 | Cloudflare Worker 间歇性资源超限 | 过去 24 小时（UTC 12-24 01:29:45 至 12-25 01:29:45）共 16,627 次调用；15,526 success、85 clientDisconnected、1,016 exceededResources，资源超限约 6.11%。另一次按小时查询，12-25 01:00 UTC 小时段 1,016 次调用中 200 次 exceededResources（19.69%）。本轮抓取 176 页全部 200，故障呈间歇性。该数据包含所有调用，可能包含此前审计、机器人和用户请求，不能换算为真实顾客损失率。区域路径分析权限不足。 | 优先获取资源超限的具体请求及版本、CPU/内存依据，找出高成本模板/请求，降低动态渲染和 Sanity 查询负担；完成后再按小时监控。 |
| P1 | 机床上下料方案页背景图 404 | /assets/images/warehouse-network-1.webp 返回 404，引用该图的 /solutions/machine-tending-automation 及 fr/de/es 三种版本受影响。Edge 1440px 实测图像未解码，页面预留约 1410×600px 占位。代码 components/structured-catalog-pages.js:4702，源 public 目录未找到同名文件。 | 找到对应原图归档，或选用确认匹配的现有 CNC 现场图片，修复引用并验证四语页面。 |
| P1 | 首页 3D 模型过重、首屏延迟 | 英文新浏览器移动端观察 LCP 8.23s、TTFB 4.16s、约 24.77 MB 资源传输；桌面 LCP 4.74s、约 24.38 MB；德语移动 LCP 4.61s、约 24.47 MB。GLB 单个请求约 22.87 MB，占移动端资源约 92%。抽样其它移动模板 LCP 4.04–6.74s。上述为本机网络单次浏览器实验，非 CrUX 实际用户指标。 | 优先减少首页初始传输、延后非必要模型资源，并保留原展示质量，优化首屏服务器响应。 |
| P1 | Sitemap lastmod 不可信 | 约 3 分钟间隔抓取两次，492 个 URL 中 402 个 lastmod 改变。例：首页和 /fr/blog/agv-payload 均由 01:28:01.817Z 变为 01:31:00.698Z，而正文没有变化。app/sitemap.js:70、94、113 使用生成时刻。 | 使用各页面或 CMS 文档实际更新时间，无法得知时省略 lastmod；翻译页使用对应译文的更新时间。 |
| P1 | 重复和未本地化的结构化数据 | 176 页中 84 页重复出现相同类型/名称/URL 的 JSON-LD 实体摘要；/products/agv-forklift 3 个 JSON-LD 脚本中有一个完全相同的重复脚本，/fr 首页 2 个脚本完全相同。/fr/faq、/de/faq、/es/faq 的 FAQPage URL 仍是 /faq，问题和答案仍用英文。多语言首页的 WebPage URL 指到英文首页。app/faq/page.js:146、app/[[...slug]]/page.js:143 和各壳组件存在相应输出路径。 | 合并同一页面的 schema 输出，确保 FAQPage 问答和 URL、首页 WebPage URL 与页面语言一致。 |
| P2 | 询盘成功页可索引、标题重复品牌、404 无导航 | /thanks 与 /fr/thanks 返回 200 且 robots=index, follow；法语正文为 Merci，标题仍为 Thank You | coolyne | coolyne。法语随机不存在页面在浏览器中仅显示 Page not found，html 未设置 lang、无返回入口。 | 成功页四语设 noindex、标题本地化；四语统一提供友好的 404 页面和回首页、产品页、联系页链接，并维持 HTTP 404。 |
| P2 | 图片替代文本与部分 SEO 标题仍需整理 | 抽样 28 页有 36 个图片引用的 alt 缺失或为空，部分可能仅用于装饰，需逐项判定。英文、德语、西语博客列表标题相同为 Blog | coolyne，部分标题/描述较长。 | 先补影响理解的产品和案例图片 alt，逐步优化博客列表标题及过长元数据，保留需要为空的装饰图。 |

## 技术评估

以下为本次抽样证据支持的人工评估分，不是 Lighthouse 或搜索排名分数。

| 项目 | 分数（/10） | 依据 |
| --- | --- | --- |
| 抓取 | 8 | 492 个 URL 可发现，抽样全 200；有失效图片与错误 lastmod |
| 索引信号 | 8 | canonical/hreflang 正常，成功页错误地允许索引 |
| 页面性能 | 4 | Worker 资源超限，模型首屏传输过大 |
| 移动适配 | 9 | 抽样正常页面无溢出，404 体验不足 |
| HTTPS 与基础响应头 | 8 | 正常 HTTPS 跳转、主要安全响应头齐备；未做深入安全测试 |
| URL 与导航 | 9 | 抽样页面及资料目标可达，随机 404 状态正确；404 缺导航 |
| 结构化数据 | 6 | JSON-LD 可解析；重复输出和多语言 FAQ 信号有问题 |
| 国际化 | 8 | 四语页面、正文、文章列表和索引信号良好；部分 schema/系统页未本地化 |

总分 60/80，折算约 75/100。Google Search Console 实际索引覆盖率、CrUX 真实用户 INP/LCP/CLS、有效表单邮件投递和完整 492 页逐页验收本轮未实测。不将本地观察数据视为真实用户分布。

本次为检查任务，发现问题已记录；尚未修改或部署网站。


## 2026-12-28 — 官网健康修复与 Worker 资源诊断（进行中）

- 12 月 25 日已依次将修复提交 e564c67、e7c00b6、3a2abcf、6e561f3 合入 main 并发布。最后确认正式 Worker 889a9eb1-b4d3-49c0-acaf-766da8129749 承载 100% 流量。31 项测试和 OpenNext 构建通过。
- 四语机床上下料页的失效图片替换为真实 CNC 上下料现场照片，浏览器成功解码。移动端首页延至点击再加载 22.87 MB 机械臂模型，保留桌面自动加载和展示。英文移动端观测初始传输由 24.77 MB 降到约 1.05 MB（约 95.8%），西语约 1.14 MB。移动 LCP 抽样在 3.9–7.7s 波动，仍受网络和服务器响应影响；未取得真实用户 Core Web Vitals。
- 修正 sitemap 的虚假 lastmod（492 个唯一 URL，366 个采用实际 CMS 日期，其余 126 个省略），去除重复 JSON-LD、本地化 FAQ 和首页 schema、四语成功页 noindex、404 导航和语言、图片 alt 与过长 SEO 元数据。四语 AGV 博文配图、列表（每语 90 篇）、两张表格及七个链接复查通过。GPTBot 与显式 Markdown 访问返回 200，法语站内导航正常。
- 稳定性优化包括公共 HTML 与 sitemap 边缘缓存、缓存保留及后台刷新、非功能查询参数归一、Sanity 小型查询缓存及按需读取、单语字典惰性解析、带租约和超时的每 isolate 渲染控制。18 次三并发绕过缓存的同组详情请求由 7 次 1102 降至 0 次；最近一轮 176 页冷请求仍有 4 次异常（3 次 503、1 次 200 语言属性异常）。12 月 28 日先后复测四页，均返回 200，语言、canonical、hreflang、SEO 和结构化数据均通过。两次本机连接重置后再次复测通过，176 页累计逐页验收通过，首次冷请求仍有瞬时异常。
- 12 月 28 日 02:07 UTC 前 24 小时，Cloudflare 共 6,075 次调用，152 次 exceededResources（2.50%）；前一小时内 125 次资源超限集中在 01:09–01:13 UTC。约三天窗口资源超限 499/22,551（2.21%）。错误调用 CPU P50 为 10,000 微秒，内存 P99 约 72.5 MiB，提示 CPU 预算可能为主要瓶颈，须用详细日志确认 exceededCpu/exceededMemory 和触发路径。调用计数包含后台任务，不能直接当作用户 503 比例。
- 用户已授权临时开启 25% Worker 调用日志。配置提交 64605fa 已推送 main。Wrangler 重新部署连接失败后，通过 Cloudflare Worker script-settings API PATCH 成功启用日志并回读确认 25% 持久化采样。已部署的应用代码不需重新上传。现有令牌查询 Observability API 返回 HTTP 403（10104/no_access_to_workers_observability），需补充 Workers Observability Read 权限以采集错误。控制台浏览器连接超时。尚未确认账户套餐 CPU 限额，不应擅自变更收费套餐。详见 docs/SITE_AUDIT_2026-12-25.md。

诊断依据：Cloudflare Workers [资源限制](https://developers.cloudflare.com/workers/platform/limits/) 和 [指标与分析](https://developers.cloudflare.com/workers/observability/metrics-and-analytics/)。低采样日志配置与查询方式见 [Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) 和 [Query Builder](https://developers.cloudflare.com/workers/observability/query-builder/)。

后续验收：获得日志读取权限后查询故障结果及路径，确认账户 Workers CPU 预算并复测突发访问。服务器稳定性问题仍未关闭。
