export interface AiToolRecord {
  id: string;
  slug: string;
  name: string;
  vendor: string;
  logo: string;
  officialUrl: string;
  category: string;
  summary: string;
  coreCapabilities: string[];
  typicalUseCases: string[];
  networkRequirements: string;
  regionAndAccountRules: string;
  commonConnectionIssues: string[];
  recommendedDomainsToProxy: string[];
  relatedGuidePath: string;
  verifiedAt: string;
}

/**
 * 官方 AI 工具网络连接知识库
 * 严格声明：仅提供官方网站入口与客观网络分流/排障知识，不承诺任何单一梯子可永久 100% 解锁全部 AI 平台
 */
export const AI_TOOLS: AiToolRecord[] = [
  {
    id: 'chatgpt',
    slug: 'chatgpt',
    name: 'ChatGPT',
    vendor: 'OpenAI',
    logo: '/assets/ai/chatgpt.svg',
    officialUrl: 'https://chatgpt.com/',
    category: '通用对话与深度推理助手',
    summary:
      'OpenAI 官方推出的多模态对话、编程、深度研究与实时语音平台，也是对出口 IP 地区策略与连接稳定性要求最典型的海外 AI 服务。',
    coreCapabilities: ['多模态图文与文档分析', '深度逻辑推理与代码生成', 'Canvas 协作编辑与实时语音对话'],
    typicalUseCases: ['跨语种技术资料研读', '代码重构调试', '结构化商业报告起草'],
    networkRequirements:
      '需要使用 OpenAI 官方支持国家/地区的节点（如美国、日本、新加坡等），且网页流式响应基于 SSE 长连接，要求晚高峰低丢包；实时语音模式依赖 WebRTC/UDP 连通性。',
    regionAndAccountRules:
      '官方明确不支持中国大陆及中国香港地区 IP 直接访问（使用香港节点常遇到 Unsupported Country 或 403 拦截）；iOS/macOS 客户端还需分流 Apple 校验或 OpenAI API 关联域名。',
    commonConnectionIssues: [
      '提示 Access Denied / Error 403：出口机房 IP 被高频滥用触发 Cloudflare/OpenAI 风控，需切换低复用率美/日/新节点。',
      '能打开页面但发送消息转圈断流：检查客户端 MTU 或关闭浏览器实验性 QUIC 协议，排查代理规则是否漏掉 oaiusercontent.com。'
    ],
    recommendedDomainsToProxy: ['chatgpt.com', 'openai.com', 'oaistatic.com', 'oaiusercontent.com', 'auth0.com'],
    relatedGuidePath: '/ai/chatgpt-connection-troubleshooting/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'gemini',
    slug: 'gemini',
    name: 'Gemini',
    vendor: 'Google',
    logo: '/assets/ai/gemini.svg',
    officialUrl: 'https://gemini.google.com/',
    category: '超长上下文多模态 AI 助手',
    summary:
      'Google 官方旗舰 AI 助手，深度打通 Google 搜索与 Workspace 生态，具备百万级 Token 超长文档、音视频原生多模态理解能力。',
    coreCapabilities: ['长篇 PDF/代码库/视频原生理解', 'Deep Research 联网深度调研', 'Google Docs / Gmail 生态联动'],
    typicalUseCases: ['整本英文技术白皮书精读', '长视频内容结构化提炼', '多源实时网页事实核查'],
    networkRequirements:
      '必须确保 Google 全系域名（含 google.com、gstatic.com、googleapis.com）统一走同一支持地区的代理节点，避免搜索归属地与当前出口 IP 冲突。',
    regionAndAccountRules:
      '不支持中国大陆及香港等未开放地区 IP（香港节点常被重定向至不支持提示页）；部分由 Google 自动判定地区受限的账号需保持稳定美/新/日节点一段时间或核对账号关联地区。',
    commonConnectionIssues: [
      '自动跳转至地区不支持说明页：检查分流规则是否把 google.com.hk 或 googleapis.com 分散到了香港节点，建议将 AI 策略组单独锁定美国/新加坡/日本。'
    ],
    recommendedDomainsToProxy: ['gemini.google.com', 'bard.google.com', 'googleapis.com', 'accounts.google.com'],
    relatedGuidePath: '/ai/gemini-ai-studio-requirements/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'claude',
    slug: 'claude',
    name: 'Claude',
    vendor: 'Anthropic',
    logo: '/assets/ai/claude.svg',
    officialUrl: 'https://claude.ai/',
    category: '工程编码与长文写作 AI',
    summary:
      'Anthropic 官方推出的对话与工程编程模型平台，在复杂代码架构、Artifacts 交互预览以及自然严谨的中文/英文长文写作上口碑突出。',
    coreCapabilities: ['高准确率软件工程与前端代码生成', 'Artifacts 实时可视化渲染', '200K+ 严谨上下文推理'],
    typicalUseCases: ['全栈工程开发辅助', '严谨学术与技术文档润色', '复杂 JSON/SQL 数据逻辑梳理'],
    networkRequirements:
      '对出口 IP 纯净度与登录环境一致性极其敏感；强烈建议在客户端分流规则中为 anthropic.com / claude.ai 建立固定单一节点策略组，切忌开启自动测速频繁跳 IP。',
    regionAndAccountRules:
      '仅限 Anthropic 官方支持国家与地区访问（不含中国大陆及香港），注册及付费订阅对海外手机号/支付卡风控审核较严，跨洲秒切节点极易触发账户复核。',
    commonConnectionIssues: [
      '提示 App unavailable in your region：当前代理规则未覆盖 claude.ai 或误走香港节点。',
      '频繁跳出人机验证或账号异常提醒：关闭客户端 `url-test` 自动切换，为 Claude 固定单一低负载美国或日本节点。'
    ],
    recommendedDomainsToProxy: ['claude.ai', 'anthropic.com', 'claudeusercontent.com', 'intercom.io'],
    relatedGuidePath: '/ai/claude-access-account-guide/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'deepseek',
    slug: 'deepseek',
    name: 'DeepSeek',
    vendor: '深度求索',
    logo: '/assets/ai/deepseek.svg',
    officialUrl: 'https://www.deepseek.com/',
    category: '国产开源推理与编程大模型',
    summary:
      '国内团队深度求索官方推出的高性价比推理与代码大模型平台（含网页对话端 chat.deepseek.com 与开放 API），国内网络可直接访问。',
    coreCapabilities: ['深度思维链数学与逻辑推理', '高性价比开源权重与兼容 OpenAI 格式 API', '中英双语代码与技术问答'],
    typicalUseCases: ['算法与数学推导', '本地 IDE 编程插件低成本接入 API', '中文长文档总结'],
    networkRequirements:
      '核心注意事项恰恰相反：**开启梯子全局模式或错误的国外分流规则反而会导致 DeepSeek 访问变慢、触发海外防护验证或 API 延迟翻倍**，应在分流规则中设为 `DIRECT（直连）`。',
    regionAndAccountRules:
      '中国大陆原生直连服务，支持国内手机号/微信便捷登录；开启 TUN 全局接管海外游戏或查阅外文资料时，务必检查 `deepseek.com` 是否命中直连规则。',
    commonConnectionIssues: [
      '挂着梯子时 DeepSeek 网页卡顿或频繁报错：代理客户端误将 `deepseek.com` 绕行至美国再折返国内，添加 `DOMAIN-SUFFIX,deepseek.com,DIRECT` 即可秒解。'
    ],
    recommendedDomainsToProxy: ['建议配置为 DIRECT（国内直连，免走代理损耗流量）'],
    relatedGuidePath: '/ai/ai-tools-network-comparison/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'perplexity',
    slug: 'perplexity',
    name: 'Perplexity',
    vendor: 'Perplexity AI',
    logo: '/assets/ai/perplexity.svg',
    officialUrl: 'https://www.perplexity.ai/',
    category: '实时引文式 AI 答案引擎',
    summary:
      '将实时多源网页检索与大模型综合归纳深度融合的 AI 搜索引擎，每一段结论均附带可点击溯源的原始网页引用标号。',
    coreCapabilities: ['实时全网检索与带角标事实溯源', '学术论文（Academic）专项过滤搜索', '多步追问研究空间（Spaces）'],
    typicalUseCases: ['技术选型与开源库最新动态查证', '跨语言一手新闻与财报核实', '替代传统广告密集的关键词搜索'],
    networkRequirements:
      '首包检索响应速度受节点到美西/新加坡机房的 RTT 延迟影响明显；对常见专线节点兼容性较好，偶遇 Cloudflare 质询时切换低负载节点即可。',
    regionAndAccountRules:
      '支持未登录快速体验基础检索，登录 Google 账号或邮箱后可使用历史记录与高级推理次数配额。',
    commonConnectionIssues: [
      '检索结果流式加载卡在半途：检查客户端 WebSocket / HTTP2 多路复用连通性，避开高丢包公网中转线。'
    ],
    recommendedDomainsToProxy: ['perplexity.ai', 'pplx.ai'],
    relatedGuidePath: '/ai/ai-tools-network-comparison/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'grok',
    slug: 'grok',
    name: 'Grok',
    vendor: 'xAI',
    logo: '/assets/ai/grok.svg',
    officialUrl: 'https://grok.com/',
    category: '实时社交信源与深度思考 AI',
    summary:
      'xAI 官方大模型服务，拥有独立官网 grok.com 并与 X（原 Twitter）实时公共讨论流深度联动，擅长突发科技动态追踪与长链条推理。',
    coreCapabilities: ['实时检索全球科技与社区一手动态', 'DeepSearch 与 Think 深度推理模式', '代码与图表分析'],
    typicalUseCases: ['开源社区突发故障/版本发布实时追踪', '多角度热点事件脉络梳理'],
    networkRequirements:
      '若通过 X 账户联登或调用关联媒体资源，需确保 `grok.com`、`x.ai` 以及 `x.com`、`twimg.com` 均在同一代理规则组内。',
    regionAndAccountRules:
      '建议优先选择美国、日本、新加坡等 xAI 完整开放服务地区的节点访问。',
    commonConnectionIssues: [
      '通过 X 授权登录时无限重定向：分流规则仅代理了 `x.com` 却漏掉了 `grok.com` 或 `x.ai`，补全域名后缀规则或临时开启全局/TUN 即可完成登录绑定。'
    ],
    recommendedDomainsToProxy: ['grok.com', 'x.ai', 'x.com', 'twitter.com', 'twimg.com'],
    relatedGuidePath: '/ai/ai-tools-network-comparison/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'google-ai-studio',
    slug: 'google-ai-studio',
    name: 'Google AI Studio',
    vendor: 'Google DeepMind',
    logo: '/assets/ai/google-ai-studio.png',
    officialUrl: 'https://aistudio.google.com/',
    category: '开发者模型调试与 API 原型工作台',
    summary:
      'Google 面向开发者与高级用户提供的官方模型提示词工程与 API Key 管理工作台，支持直接调节温度参数、System Prompt 与结构化 JSON 输出。',
    coreCapabilities: ['零门槛调试最新 Gemini 系列模型参数', '申请与管理官方 Gemini API Key', '多模态音视频与实时屏幕流交互实验'],
    typicalUseCases: ['开发者 Prompt 原型验证', '本地 CLI / IDE 工具调用官方免费额度或付费 API', '结构化数据提取实验'],
    networkRequirements:
      '除网页域名 `aistudio.google.com` 外，本地终端（PowerShell / Bash / Python / Node）调用 API 时必须能够通过 TUN 模式或 `HTTPS_PROXY` 环境变量访问 `generativelanguage.googleapis.com`。',
    regionAndAccountRules:
      '严格校验访问 IP 所在司法辖区（香港与大陆 IP 均会返回 `User location is not supported for the API use` 错误），推荐锁定美国或新加坡节点。',
    commonConnectionIssues: [
      '浏览器能打开 AI Studio，但本地 Python/Node 代码调 API 报超时或地区不支持：浏览器走了系统代理，而命令行终端默认不读取系统代理，需开启客户端 TUN 模式或在终端配置代理环境变量。'
    ],
    recommendedDomainsToProxy: ['aistudio.google.com', 'generativelanguage.googleapis.com', 'alkalimakersuite-pa.clients6.google.com'],
    relatedGuidePath: '/ai/gemini-ai-studio-requirements/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'microsoft-copilot',
    slug: 'microsoft-copilot',
    name: 'Microsoft Copilot',
    vendor: 'Microsoft',
    logo: '/assets/ai/microsoft-copilot.ico',
    officialUrl: 'https://copilot.microsoft.com/',
    category: 'Bing 搜索与办公生态集成 AI',
    summary:
      '微软官方 AI 生产力助手，与 Bing 搜索索引、Edge 浏览器及 Microsoft 365 深度融合，适合日常联网检索、文档摘要与跨平台轻量问答。',
    coreCapabilities: ['基于 Bing 实时索引的联网问答', '网页侧边栏长文即时摘要', '语音对话与图像生成'],
    typicalUseCases: ['Windows / Edge 办公环境无缝快速检索', '微软技术栈与官方文档查询'],
    networkRequirements:
      '关键分流陷阱：微软旗下的 `bing.com` 与 `microsoft.com` 在许多默认分流规则中被划入 `DIRECT（国内直连）`，导致访问 `copilot.microsoft.com` 时自动跳回国内版 cn.bing.com 而无法加载 Copilot！',
    regionAndAccountRules:
      '需要在代理规则中把 `copilot.microsoft.com`、`bing.com`（国际版）及 `edgeservices.bing.com` 明确前置指向非大陆支持地区节点（美/日/新等），并清理浏览器中残留的 cn.bing Cookie。',
    commonConnectionIssues: [
      '打开 copilot.microsoft.com 一直重定向回国内必应首页：在 Clash/小火箭规则最上方为 `copilot.microsoft.com` 与 `sydney.bing.com` 强制指定海外代理策略组，并用无痕窗口验证。'
    ],
    recommendedDomainsToProxy: ['copilot.microsoft.com', 'sydney.bing.com', 'edgeservices.bing.com', 'login.live.com'],
    relatedGuidePath: '/ai/browser-vs-client-network-config/',
    verifiedAt: '2026-12-20'
  }
];
