(() => {
  "use strict";

  const I18N = {
    zh: {
      title: "孙阔 · Kuo Sun — 大模型后训练、Coding Agent 与无线智能",
      skip: "跳转到正文",
      "nav.experience": "实习经历",
      "nav.research": "科研论文",
      "nav.codepulse": "CodePulse",
      "nav.education": "教育荣誉",
      "nav.stack": "技术栈",
      "nav.contact": "联系",
      "hero.eyebrow": "北京邮电大学 硕士 · 字节跳动实习（曾实习于快手） · 北京",
      "hero.namePrimary": "孙阔",
      "hero.nameSecondary": "Kuo Sun",
      "hero.role": "大模型后训练、Coding Agent 与无线智能",
      "hero.lede": "现于字节跳动实习（曾实习于快手），北京邮电大学网络空间安全硕士。聚焦参数高效微调（MoE-LoRA / 动态路由）、端侧推理优化与自主 Coding Agent 架构设计，以一作与二作推进两篇顶刊论文，并核心构建了 CodePulse 编程助手。",
      "hero.m1Val": "字节跳动 · 快手",
      "hero.m1Sub": "现字节跳动实习 · 曾快手实习",
      "hero.m2Val": "2 篇在投顶刊",
      "hero.m2Sub": "IEEE TWC 一作 · Nature Comm. 二作",
      "hero.m3Val": "CodePulse Agent",
      "hero.m3Sub": "MCP Token 降 85% · 保留率 17% → 90%",
      "hero.ctaResearch": "浏览科研成果",
      "hero.ctaCodepulse": "CodePulse 架构台",
      "hero.dragHint": "可拖动旋转",
      "sec.experience": "01 / 实习经历与技术深潜",
      "exp.bdBadge": "算法实习生 · Tako（Personal Agent，对标 Muse）· 北京",
      "exp.bdName": "字节跳动 · ByteDance",
      "exp.bdTime": "2026.10 — 至今",
      "exp.bdContext": "<strong>项目背景（Tako Personal Agent）：</strong>字节跳动面向个人用户的下一代任务型智能助手（对标 Muse），核心目标是突破传统单轮对话 Bot 的能力边界，构建集<strong>云端浏览器自主执行（Browser-Use）</strong>、<strong>长期记忆与个人上下文（Insight 画像 + Action 行为检索）</strong>及<strong>多技能任务路由</strong>于一体的个人助理闭环。实习期间聚焦轻量化模型部署下的四大核心挑战：多步网页执行可靠性、实时交互延迟、个性化记忆精准召回与防幻觉，以及超长记忆上下文下的指令遵循退化。",
      "exp.bdK1L": "伪全双工执行耗时",
      "exp.bdK2L": "Browser 回归达标率",
      "exp.bdK3L": "Memory 召回 / 冗余率",
      "exp.bdK4L": "长上下文思考命中率",
      "exp.probLabel": "核心问题归因",
      "exp.solLabel": "关键解决手段",
      "exp.tab1": "01 · Browser 策略演进",
      "exp.tab2": "02 · 伪全双工架构 (Live)",
      "exp.tab3": "03 · Memory 三代演进",
      "exp.tab4": "04 · 年终 Agent & 长上下文",
      "exp.t1Intro": "将云端浏览器子 Agent 从高延迟旗舰模型迁移至轻量化推理模型（Skydive 阶段），系统定位并治理长链路网页操作中的状态失步、无效重试与终态结果丢失问题。",
      "exp.t1P1": "<strong>步数触顶丢结果：</strong>达到 50 步硬上限时 Runtime 自动关闭工具调用并标记失败，模型末轮仍尝试调用 <code>task_handoff</code>，导致此前已核实的全部网页证据丢失、前端卡片消失。",
      "exp.t1P2": "<strong>页面切换定位失效：</strong>跨页跳转或局部 DOM 刷新后沿用旧 <code>ref_scope</code> 元素引用，引发高频参数校验报错与对同一控件的反复无效点击。",
      "exp.t1P3": "<strong>主控重复派单：</strong>子任务交回摘要存在未确认项时主 Agent 反复重派相似子任务，操作量翻倍但最终任务质量并未提升。",
      "exp.t1P4": "<strong>授权与澄清冲突：</strong>云浏览器未授权进入 <code>waiting_input</code> 时被主控误转通用澄清工具，出现重复授权卡并打断恢复流程。",
      "exp.t1S1": "<strong>前置定位校验与熔断：</strong>在策略层强约束 <code>ref_scope</code> 与元素 ref 配对校验，引入同目标连续 2 次无进展熔断、下拉选项预读取与逐项证据标记机制。",
      "exp.t1S2": "<strong>软硬阈值主动交回 + 末轮文本降级：</strong>设定软/硬步数阈值提前触发主动 <code>task_handoff</code>；进入仅允许纯文本的末轮时按统一结构交回已核实事实、来源与缺口，确保主控无损接收并合并跨任务证据。",
      "exp.t1S3": "<strong>分任务终止准则：</strong>针对打开、下载、查询、比价、操作 5 类场景显式定义完成终态，前置校验日期/预算/税费等硬约束后再结束任务。",
      "exp.t1S4": "<strong>状态契约分流：</strong>严格分离平台原生授权等待与普通业务澄清，建立「路由 → 工具执行 → 子任务终态 → 主回复交付」四层回归口径。",
      "exp.t1Impact": "子任务结果丢失清零 · 参数错误 -69% · 回归达标率 56.6% → 79.2% (+22.6pp) · 同题均时较强模型基线 -42.7%",
      "exp.t2Intro": "针对同步 ReAct 浏览器“每轮必须等待整页 <code>network_idle</code> + 整页快照”导致单步空等 5–9 秒的架构瓶颈，推进向基于 WebSocket 的伪全双工流式架构演进。",
      "exp.t2P1": "<strong>串行同步阻塞：</strong>传统 ReAct 每步需等非核心资源与整页快照完成才进入模型推理，感知与执行完全串行，复杂网页任务动辄耗时 3–4 分钟。",
      "exp.t2P2": "<strong>全双工旧帧竞态：</strong>切入持续流式连接后，动作发出到页面完成渲染存在时间差，过早回执会导致模型基于过期画面重复点击或操作错位。",
      "exp.t2P3": "<strong>速度-质量权衡与尾延迟：</strong>流式提速伴随部分任务提前结束或条件漏核，且浏览器完成后主控生成终答仍存在明显尾延迟，同时站点风控与登录会污染模型对比口径。",
      "exp.t2S1": "<strong>WebSocket 双向增量帧协议：</strong>上行（Browser → Model）流式推送紧凑纯文本增量帧（<code>[full]</code> 基准帧 / <code>[diff]</code> 变更帧 / <code>[nav_delta]</code> 跳转增量）并折叠重复导航栏；下行（Model → Browser）在目标控件或证据就绪后立即异步下发 <code>act / finish / handoff</code>。",
      "exp.t2S2": "<strong>状态同步与证据核验规则：</strong>配合非阻塞动作静默确认后移至新帧就绪，在 Live 策略中约束“以完整帧建基、导航后重检可交互对象、分候选隔离规格/价格防止串用”，抑制旧帧误操作。",
      "exp.t2S3": "<strong>分段计时与无风控配对评测：</strong>拆分单轮 TTFT、浏览器执行时长与交回后尾延迟，建立风控/登录整对剔除规则，客观量化全双工与多模型选型的收益边界。",
      "exp.t2Impact": "浏览器执行均时 -83.2% (6.0× 提速) · 步数触顶率 33.3% → 13.3% · 交回尾延迟压缩至均值 7.85s",
      "exp.mV0": "首轮前固定预算（4k Token）注入 48h 短期 + 30d 中期主题，无查询改写与来源过滤。",
      "exp.mV1": "模型按需调用单一记忆检索工具（7d 窗口），推荐与搜索共用入口，缺完整历史会话能力。",
      "exp.mV2": "静态注入每日更新的用户画像（Insight）+ 动态按需检索多源行为（Action：推荐/搜索 30d、完整会话 365d、双模式检索与统计）。",
      "exp.t3P1": "<strong>召回未注入断点：</strong>上游记忆服务成功召回，但惰性渲染模板缺失记忆入口 key，导致模型实际输入完全看不到长期记忆信号。",
      "exp.t3P2": "<strong>来源漏选与时区偏移：</strong>查询“搜索页分享”仅查推荐流导致假空；按同名 UTC 日期查询引发跨时区自然日窗口偏移，漏召当地清晨记录；混淆搜索来源与主动点击（<code>strict_click</code>）。",
      "exp.t3P3": "<strong>冗余补查与附加断言幻觉：</strong>已有足够证据仍反复变参补查；工具满分返回后，模型常补充无法由现有记录证明的“全集断言”或将截断样本外推至全量。",
      "exp.t3S1": "<strong>端到端数据流对齐：</strong>沿「召回 → 合并 → 模板渲染 → 模型输入」排查并对齐版本化 Prompt 与测试路由，恢复长期信号注入。",
      "exp.t3S2": "<strong>多源参数契约与双模式治理：</strong>明确 <code>list</code>（时间倒序 + <code>skip_pack</code> 截断前统计）与 <code>search</code>（多语义查询）分工，规范跨来源组合、用户时区自然日窗与空结果分级补查策略。",
      "exp.t3S3": "<strong>反向构造四层评测闭环：</strong>基于账号真实可查行为反向出题并加入无记录/免查对照，解耦「应调覆盖 / 传参合理性 / 召回明细 / 回答证据忠实度」四层指标，按证据缺口遏制冗余调用。",
      "exp.t3Impact": "动态证据获取率 40% → 60% · 传参准确率 96.4% · 目标召回 98.2% · 冗余调用占比 43.4% → 7.5%",
      "exp.t4Intro": "搭建并优化年终个性化总结 Agent，统一承接纯个性化问答、年度创意产物与年度形象 Recap 三类高频场景，攻克长上下文指令稀释与复杂产物交付稳定性问题。",
      "exp.t4P1": "<strong>Skill 路由绕过与交叉误判：</strong>部分创意场景与普通问答均输出文本，轻量模型面对简单计数/回忆请求易跳过 Skill 直接调数据工具，导致规范失效。",
      "exp.t4P2": "<strong>&gt;10k 长上下文指令稀释：</strong>注入全年个人记忆后，系统提示词（M1）与用户 Query 间隔超 10k Token，轻量模型的场景化思考过程输出率跌至仅 ~5%。",
      "exp.t4P3": "<strong>复杂产物交付链路断点：</strong>PDF 生成出现短行不规则表格校验失败、跨地域存储/下载签名映射遗漏，以及工具 formatter 覆盖模型动态进度预告等问题。",
      "exp.t4S1": "<strong>3 类 Skill 优先级与先载规范约束：</strong>扩展个人数据与产物工具集（4 → 7），按交付形式与个人数据依赖显式界定路由边界，在 SP 顶部强约束“先加载 Skill 再查数”与隐私脱敏规则，推动主 SP 模块化合版。",
      "exp.t4S2": "<strong>近端 Few-shot + 首尾双向锚点：</strong>在用户 Query 紧邻前置位注入含典型对话示例的近端锚点消息（M4），联合 M1 首尾双向自然语言锚点并禁用内部术语，经消融验证移除首尾锚点命中率下降 15.1pp。",
      "exp.t4S3": "<strong>产物交付端到端修复：</strong>协同落地表格短行尾部空单元格归一化、跨地域存储/签名映射补齐与异步终稿回收校验（文件标识 + SHA256 + 逐页渲染）。",
      "exp.t4Impact": "个性化 Skill 召回 63.8% → 91.5% (+27.7pp) · 首步加载 53.2% → 89.4% · 思考命中 ~5% → 88.2% (路由 100%) · PDF 回归 0/10 → 8/10",
      "exp.ksBadge": "算法实习生 · 北京",
      "exp.ksName": "快手 · Kuaishou",
      "exp.ksTime": "曾实习",
      "exp.ksSummary": "曾于快手担任算法实习生，参与大模型与智能体相关算法研发与评测工作。",
      "sec.research": "02 / 科研经历与论文",
      "paper1.badge": "第一作者 · IEEE TWC 在投（中科院一区 / JCR Q1）",
      "paper1.title": "时频解耦多任务无线智能的大语言模型",
      "paper1.time": "2026.03 — 至今",
      "paper1.summary": "面向复杂物理时序场景，基于 Decoder-only（GPT）架构构建统一多任务预测框架，在单一模型中联合完成信道预测、波束选择与链路自适应等异构任务。",
      "paper1.k1Label": "可训练参数",
      "paper1.k2Label": "注意力复杂度",
      "paper1.k3Label": "LEO 信道 NMSE",
      "paper1.k4Label": "部署加速",
      "paper1.k4Val": "INT8 量化 · Scaling Law",
      "paper1.b1": "<strong>时序 Token 化与表征学习：</strong>设计时间帧编码器与子载波混合器，将连续、高维、异构物理状态映射至 LLM 表征空间，结合任务标识与物理条件嵌入联合建模长程时间依赖与跨频域相关性。",
      "paper1.b2": "<strong>参数高效微调与动态路由：</strong>引入 LoRA 与轻量级双驱动 Router（融合输入序列动态物理特征与 Task-Id 联合条件先验），自适应计算 Top-k 专家激活权重，实现任务通用特征共享与特异性建模解耦。",
      "paper1.b3": "<strong>效率优化与实验验证：</strong>通过时频解耦注意力与 INT8 低比特量化优化端侧吞吐，在 LEO 多任务仿真数据集上系统完成基线对比、消融实验、专家路由分析与 Scaling Law 验证。",
      "paper2.badge": "第二作者 · Nature Communications 在投（论文撰写中）",
      "paper2.title": "基于 Transformer 的空天地智能仿真与预测系统",
      "paper2.time": "2025.09 — 至今",
      "paper2.summary": "参与构建跨域多任务智能仿真与预测大模型闭环系统，将高维动态异构序列抽象为统一时空 Token 流，打通“合成数据生成—预训练基座迁移—多任务联合训练—闭环评测”全流程。",
      "paper2.k1Label": "微调参数量",
      "paper2.k2Label": "路由结构",
      "paper2.k2Val": "8 专家 MoE-LoRA",
      "paper2.k3Label": "多任务扩展成本",
      "paper2.k3Val": "降低 90%+",
      "paper2.k4Label": "6 项序列任务平均提升",
      "paper2.b1": "<strong>语义空间对齐：</strong>设计轻量级可学习 Adapter（两层 Linear + 1D-CNN + GELU），实现跨分布、多场景连续特征与大模型隐层空间的端到端对齐，并针对下游任务定制轻量化预测头。",
      "paper2.b2": "<strong>参数高效多任务训练：</strong>冻结预训练 Transformer 主干，在 FFN 层引入 8 专家 MoE-LoRA 并结合 Task-Gating 动态软路由，有效抑制多任务负迁移。",
      "paper2.b3": "<strong>两阶段训练与梯度平衡：</strong>设计“模态对齐预热 + 联合微调”两阶段范式，融合 Cosine Annealing 与动态权重平均（DWA）平衡异构梯度，在多项任务上展现优异的 Few-shot 跨域迁移能力。",
      "sec.codepulse": "03 / 核心工程 · CODEPULSE AGENT",
      "cp.badge": "核心开发者 · 独立负责五层架构与核心技术决策",
      "cp.title": "CodePulse Coding Agent — 轻量级 AI 编程助手",
      "cp.summary": "以 ReAct 驱动 LLM 自主完成代码理解、任务规划、工具调用与修改验证，采用五层解耦架构，支持 Anthropic 与 OpenAI 双协议流式接入及大规模 MCP 工具生态。",
      "cp.tabArch": "01 · 五层解耦架构",
      "cp.tabMcp": "02 · MCP 延迟加载 (-85%)",
      "cp.tabEval": "03 · SWE-bench-Live 评测",
      "cp.l5Name": "交互与任务编排层",
      "cp.l4Name": "ReAct 核心推理循环",
      "cp.l3Name": "元数据驱动工具调度器",
      "cp.l2Name": "两层渐进式上下文预算",
      "cp.l1Name": "双协议流式适配与 MCP 注册",
      "cp.mcpIntro": "在百级 MCP 工具场景下，全量注入工具 JSON Schema 会迅速挤占上下文窗口。CodePulse 通过延迟加载机制仅在首轮暴露轻量级工具索引，按需拉取完整 Schema，配合两层渐进式预算管理显著抑制 Token 膨胀。",
      "cp.mcpBase": "全量 Schema 注入（基线 · 100+ Tools）",
      "cp.mcpOpt": "CodePulse MCP 延迟加载",
      "cp.mcpNote1": "· 流式协议归一化：统一封装 Anthropic 与 OpenAI 兼容协议",
      "cp.mcpNote2": "· 权限控制、并发策略与结果裁剪统一收口至框架层",
      "cp.evalIntro": "基于 SWE-bench-Live 搭建 Agent 自动化评测流水线，覆盖 Bug 定位、代码修复与长对话上下文保留测试，以量化数据驱动 Prompt 与压缩摘要模板持续迭代。",
      "cp.evalBase": "初始压缩策略 · 关键信息保留率",
      "cp.evalOpt": "评测数据迭代后 · 关键信息保留率",
      "cp.evalNote1": "· 工程实践：结合 Claude Code / Codex、Plan Mode、Subagent 与自动化验证形成闭环工作流",
      "sec.education": "04 / 教育背景、校园经历与荣誉",
      "edu.buptName": "北京邮电大学（211）",
      "edu.buptDeg": "网络空间安全 · 工学硕士",
      "edu.buptRole": "实验室室长：负责实验室日常运营与计算资源调度，定期组织学术研讨并搭建组内知识库与项目进度追踪。",
      "edu.buptTime": "2025.09 — 至今",
      "edu.ncepuName": "华北电力大学（211）",
      "edu.ncepuDeg": "计算机科学与技术 · 工学学士",
      "edu.ncepuRole": "班级班长：统筹 30+ 人班级日常与学业互助小组，协调师生沟通，所在班级获评“优秀班集体”。",
      "honors.compTitle": "学科竞赛",
      "honors.c1": "第九届“互联网+”大学生创新创业大赛 <strong>省级金奖</strong>",
      "honors.c2": "“挑战杯”大学生学术科技作品竞赛 <strong>省级一等奖</strong>",
      "honors.awardTitle": "奖学金与语言能力",
      "honors.a1": "科技创新奖学金 · 国家励志奖学金 · 校级二等奖学金",
      "honors.a2": "院系三好学生 · 社会实践先进个人 · 通过 CET-6（熟练阅读英文论文与技术文档）",
      "sec.stack": "05 / 技术栈",
      "stack.g1": "核心语言与深度学习",
      "stack.g2": "基座模型与后训练微调",
      "stack.g3": "分布式训练与推理优化",
      "stack.g4": "Agent 系统与工程实践",
      "sec.contact": "06 / 联系方式",
      "contact.note": "欢迎交流大模型后训练、MoE-LoRA、无线智能或 Coding Agent 架构与评测方向的研究合作与实习机会。",
      "contact.copy": "复制邮箱",
      "contact.copied": "已复制",
      "contact.locK": "LOCATION",
      "contact.locV": "北京 · 北京邮电大学",
      "footer.top": "返回顶部 ↑"
    },
    en: {
      title: "Kuo Sun · 孙阔 — LLM Post-Training, Coding Agents & Wireless AI",
      skip: "Skip to content",
      "nav.experience": "Experience",
      "nav.research": "Research",
      "nav.codepulse": "CodePulse",
      "nav.education": "Education",
      "nav.stack": "Stack",
      "nav.contact": "Contact",
      "hero.eyebrow": "BUPT M.S. · INTERN AT BYTEDANCE (PREV. KUAISHOU)",
      "hero.namePrimary": "Kuo Sun",
      "hero.nameSecondary": "孙阔",
      "hero.role": "LLM post-training, coding agents & wireless AI",
      "hero.lede": "Interning at ByteDance (previously Kuaishou) and pursuing an M.S. at BUPT. Focused on parameter-efficient MoE-LoRA routing, edge low-bit inference, and autonomous Coding Agents — advancing two manuscripts (IEEE TWC 1st author, Nature Communications 2nd author) and core architect of CodePulse.",
      "hero.m1Val": "ByteDance · Kuaishou",
      "hero.m1Sub": "Current Intern · prev. Kuaishou",
      "hero.m2Val": "2 Papers Under Review",
      "hero.m2Sub": "IEEE TWC (1st) · Nature Comm. (2nd)",
      "hero.m3Val": "CodePulse Agent",
      "hero.m3Sub": "-85% MCP Tokens · 17% → 90% Retention",
      "hero.ctaResearch": "Explore Research",
      "hero.ctaCodepulse": "CodePulse Workbench",
      "hero.dragHint": "Drag to rotate",
      "sec.experience": "01 / EXPERIENCE & DEEP DIVES",
      "exp.bdBadge": "Algorithm Intern · Tako (Personal Agent, Muse-class) · Beijing",
      "exp.bdName": "ByteDance",
      "exp.bdTime": "2026.10 — Present",
      "exp.bdContext": "<strong>Context (Tako Personal Agent):</strong> ByteDance's next-generation task-oriented Personal Agent (benchmarking Muse), moving beyond single-turn chat to unify <strong>cloud Browser-Use execution</strong>, <strong>long-term Personal Context & Memory (Insight persona + Action retrieval)</strong>, and <strong>multi-skill orchestration</strong>. Focused on four core challenges under lightweight reasoning model deployment: multi-step web execution reliability, real-time latency, memory precision & anti-hallucination, and instruction following across &gt;10k-token contexts.",
      "exp.bdK1L": "Full-Duplex Latency",
      "exp.bdK2L": "Browser Pass Rate",
      "exp.bdK3L": "Memory Recall / Redundancy",
      "exp.bdK4L": "Long-Ctx Thinking Hit",
      "exp.probLabel": "Problems & Root Causes",
      "exp.solLabel": "Solutions & Mechanisms",
      "exp.tab1": "01 · Browser Policy",
      "exp.tab2": "02 · Full-Duplex (Live)",
      "exp.tab3": "03 · Memory V0 → V2",
      "exp.tab4": "04 · Year-End & Long-Ctx",
      "exp.t1Intro": "Migrated the cloud Browser sub-agent from high-latency flagship models to lightweight reasoning models (Skydive phase), resolving state drift, redundant loops, and terminal result drops across long-horizon web workflows.",
      "exp.t1P1": "<strong>Dropped Results at Step Cap:</strong> Hitting the 50-turn hard limit disabled tool calls and marked tasks failed, yet models still invoked <code>task_handoff</code> on the final turn — losing verified evidence and dropping frontend cards.",
      "exp.t1P2": "<strong>Stale Element References:</strong> Reusing outdated <code>ref_scope</code> handles after page navigations or DOM updates caused frequent parameter validation failures and repeated clicks on dead controls.",
      "exp.t1P3": "<strong>Main-Agent Re-Dispatch Loops:</strong> Incomplete handoff summaries caused the main agent to repeatedly dispatch redundant browser sub-tasks without improving answer quality.",
      "exp.t1P4": "<strong>Auth vs. Clarification Conflict:</strong> Unauthenticated browser <code>waiting_input</code> states were misrouted into generic user clarification cards, duplicating prompts and breaking resumption.",
      "exp.t1S1": "<strong>Pre-Call Locator Validation & Circuit Breakers:</strong> Enforced strict <code>ref_scope</code> pairing, 2-step no-progress circuit breakers, dropdown option pre-reading, and explicit per-item verification tags.",
      "exp.t1S2": "<strong>Proactive Threshold Handoff & Text Fallback:</strong> Added soft/hard step thresholds for proactive <code>task_handoff</code> and a structured text-only final-turn fallback preserving facts, sources, and gaps for cross-task merging.",
      "exp.t1S3": "<strong>Task-Specific Stopping Criteria:</strong> Defined explicit completion endpoints across 5 web task classes (open, download, query, compare, act) with front-loaded hard-constraint checks.",
      "exp.t1S4": "<strong>State Contract Separation:</strong> Isolated native auth gates from business clarifications and established a 4-layer regression rubric (routing → tool execution → terminal state → final delivery).",
      "exp.t1Impact": "Zero dropped sub-task results · -69% param errors · 56.6% → 79.2% pass rate (+22.6pp) · -42.7% latency vs. flagship baseline",
      "exp.t2Intro": "Broke through the 5–9s/step synchronous ReAct bottleneck (waiting for full <code>network_idle</code> and complete page snapshots every turn) by evolving to a WebSocket pseudo-full-duplex streaming loop.",
      "exp.t2P1": "<strong>Synchronous Blocking Overhead:</strong> Traditional ReAct serialized page idle waits, full snapshots, reasoning, and execution — pushing complex web tasks to 3–4 minutes.",
      "exp.t2P2": "<strong>Stale-Frame Race Conditions:</strong> Under streaming full-duplex connections, premature acknowledgments caused models to dispatch duplicate or misaligned actions against pre-render frames.",
      "exp.t2P3": "<strong>Speed-Quality Trade-off & Tail Latency:</strong> Faster streaming risked premature stops or missed constraints, while post-handoff main-agent synthesis added tail latency and site WAF/login noise skewed benchmarks.",
      "exp.t2S1": "<strong>WebSocket Incremental Frame Protocol:</strong> Streamed compact text-only frames uplink (<code>[full]</code> baseline, <code>[diff]</code> mutations, <code>[nav_delta]</code> transitions with folded chrome) while dispatching <code>act / finish / handoff</code> asynchronously downlink as soon as target controls appeared.",
      "exp.t2S2": "<strong>State Reconciliation & Evidence Isolation:</strong> Paired deferred quiet-ack (after new frame readiness) with Live rules grounding state on full frames, re-checking controls post-navigation, and isolating specs/prices per candidate.",
      "exp.t2S3": "<strong>Segmented Latency & Clean Paired Benchmarks:</strong> Split single-turn TTFT, browser execution time, and post-handoff tail latency with symmetric WAF/login pair filtering.",
      "exp.t2Impact": "-83.2% browser execution latency (6.0× speedup) · Step-cap rate 33.3% → 13.3% · Post-handoff tail latency 7.85s avg",
      "exp.mV0": "Static pre-injection (4k token cap) of 48h short-term + 30d mid-term topics before Turn 1; no query rewriting or source filtering.",
      "exp.mV1": "On-demand single memory tool (7d window); shared feed/search entry; no full historical chat retrieval.",
      "exp.mV2": "Static daily-updated Insight persona + dynamic Action multi-source retrieval (30d feed/search, 365d full chat, list/search dual modes & stats).",
      "exp.t3P1": "<strong>Post-Recall Injection Break:</strong> Upstream memory service recalled records normally, yet lazy-rendering templates lacked the memory key, leaving long-term signals invisible to the model.",
      "exp.t3P2": "<strong>Source Omissions & Timezone Drift:</strong> Single-source queries missed search-origin shares; UTC-aligned date windows dropped early-morning local records; search-page views were conflated with active clicks (<code>strict_click</code>).",
      "exp.t3P3": "<strong>Redundant Follow-Ups & Post-Retrieval Hallucinations:</strong> Models re-queried after having sufficient evidence, or appended unsupported universal claims / extrapolated truncated samples to full history.",
      "exp.t3S1": "<strong>End-to-End Dataflow Alignment:</strong> Traced recall → merge → template render → model input to fix lazy-injection gaps and align versioned prompts & routes.",
      "exp.t3S2": "<strong>Multi-Source Parameter Contracts:</strong> Separated <code>list</code> (reverse-chron + <code>skip_pack</code> pre-truncation stats) from <code>search</code> (multi-query semantic), enforcing local-timezone day bounds and cross-source composition.",
      "exp.t3S3": "<strong>Reverse-Constructed 4-Layer Eval:</strong> Built test cases from real verifiable account histories plus zero-record & skip-memory controls, decoupling coverage, parameters, recall details, and answer faithfulness.",
      "exp.t3Impact": "Dynamic evidence hit 40% → 60% · 96.4% param accuracy · 98.2% target recall · Redundant calls 43.4% → 7.5%",
      "exp.t4Intro": "Built and optimized the Year-End Personalization Agent unifying pure personalization Q&A, annual creative artifacts, and Recap flows while solving >10k long-context degradation and artifact delivery stability.",
      "exp.t4P1": "<strong>Skill Bypass & Cross-Routing Errors:</strong> Overlapping text deliverables caused lightweight models to bypass Skills on simple counting/recall queries and hit raw data tools directly.",
      "exp.t4P2": "<strong>&gt;10k Long-Context Dilution:</strong> Injecting full-year memory separated System Prompt (M1) from the user query by &gt;10k tokens, collapsing lightweight model thinking-process compliance to ~5%.",
      "exp.t4P3": "<strong>Artifact Delivery Breaks:</strong> Irregular short table rows failed PDF rendering, cross-region storage/signature mappings were missing, and static tool formatters overwrote dynamic progress hints.",
      "exp.t4S1": "<strong>3-Skill Priority & Skill-First Enforcement:</strong> Expanded tools (4 → 7), defined deliverable + personal-data routing boundaries with top-of-SP skill-first and PII rules, and modularized main SP merges.",
      "exp.t4S2": "<strong>Proximal Few-Shot + Bidirectional Anchors:</strong> Inserted a proximal M4 message with curated dialogue examples directly before the user query alongside M1 top/bottom anchors (ablation verified +15.1pp) and banned internal jargon.",
      "exp.t4S3": "<strong>End-to-End Artifact Hardening:</strong> Delivered short-row PDF table normalization, cross-region storage/signing mapping fixes, and async final-file recovery verified via SHA256 & page rendering.",
      "exp.t4Impact": "Skill recall 63.8% → 91.5% (+27.7pp) · First-step load 53.2% → 89.4% · Thinking hit ~5% → 88.2% (100% routing) · PDF reg. 0/10 → 8/10",
      "exp.ksBadge": "Algorithm Intern · Beijing",
      "exp.ksName": "Kuaishou",
      "exp.ksTime": "Previous",
      "exp.ksSummary": "Previously served as an Algorithm Intern at Kuaishou working on LLM and Agent algorithm engineering and evaluation.",
      "sec.research": "02 / RESEARCH & PUBLICATIONS",
      "paper1.badge": "First Author · IEEE TWC Under Review (CAS Q1 / JCR Q1)",
      "paper1.title": "Time-Frequency Decoupled Multi-Task LLM for Wireless Intelligence",
      "paper1.time": "2026.03 — Present",
      "paper1.summary": "Built a unified Decoder-only (GPT) multi-task prediction framework for complex physical time-series, jointly solving channel prediction, beam selection, and link adaptation within a single model.",
      "paper1.k1Label": "Trainable Params",
      "paper1.k2Label": "Attention Complexity",
      "paper1.k3Label": "LEO Channel NMSE",
      "paper1.k4Label": "Edge Acceleration",
      "paper1.k4Val": "INT8 Quant · Scaling Law",
      "paper1.b1": "<strong>Temporal Tokenization & Representation:</strong> Designed a time-frame encoder and subcarrier mixer mapping continuous heterogeneous physical states into LLM latent space with task-ID and physical conditioning.",
      "paper1.b2": "<strong>PEFT & Dual-Driven Dynamic Routing:</strong> Combined LoRA with a lightweight dual-driven Router (dynamic physical features + Task-Id prior) computing adaptive Top-k expert weights to decouple shared and task-specific representations.",
      "paper1.b3": "<strong>Efficiency & Empirical Validation:</strong> Reduced attention cost via time-frequency decoupling and INT8 quantization, validating baselines, ablations, routing specialization, and scaling laws on LEO multi-task datasets.",
      "paper2.badge": "Second Author · Nature Communications (Under Review / In Prep)",
      "paper2.title": "Transformer-Based Space-Air-Ground Intelligent Simulation & Prediction",
      "paper2.time": "2025.09 — Present",
      "paper2.summary": "Co-built a closed-loop cross-domain multi-task simulation and prediction foundation system, abstracting heterogeneous dynamics into unified spatiotemporal token streams from data synthesis to closed-loop evaluation.",
      "paper2.k1Label": "Tuned Params",
      "paper2.k2Label": "Routing Design",
      "paper2.k2Val": "8-Expert MoE-LoRA",
      "paper2.k3Label": "Expansion Cost",
      "paper2.k3Val": "> 90% Reduction",
      "paper2.k4Label": "Avg Gain (6 Tasks)",
      "paper2.b1": "<strong>Semantic Space Alignment:</strong> Engineered a lightweight learnable Adapter (2-layer Linear + 1D-CNN + GELU) aligning multi-distribution continuous features with LLM hidden spaces alongside task-specific heads.",
      "paper2.b2": "<strong>Parameter-Efficient Multi-Task Training:</strong> Froze the pretrained Transformer backbone and inserted 8-expert MoE-LoRA with Task-Gating dynamic soft routing in FFN layers to suppress negative transfer.",
      "paper2.b3": "<strong>Two-Stage Training & Gradient Balancing:</strong> Combined alignment warmup and joint fine-tuning with Cosine Annealing and Dynamic Weight Averaging (DWA), delivering strong few-shot cross-domain transfer.",
      "sec.codepulse": "03 / FEATURED ENGINEERING · CODEPULSE AGENT",
      "cp.badge": "Core Developer · 5-Layer Architecture & Core Design Decisions",
      "cp.title": "CodePulse Coding Agent — Lightweight AI Coding Assistant",
      "cp.summary": "ReAct-driven Coding Agent performing autonomous code understanding, task planning, tool invocation, and edit verification across a decoupled 5-layer architecture supporting Anthropic/OpenAI protocols and MCP.",
      "cp.tabArch": "01 · 5-Layer Architecture",
      "cp.tabMcp": "02 · MCP Deferred Loading (-85%)",
      "cp.tabEval": "03 · SWE-bench-Live Eval",
      "cp.l5Name": "Interaction & Task Orchestration",
      "cp.l4Name": "ReAct Reasoning Loop",
      "cp.l3Name": "Metadata-Driven Tool Scheduler",
      "cp.l2Name": "Two-Tier Progressive Context Budget",
      "cp.l1Name": "Dual-Protocol Streaming & MCP Registry",
      "cp.mcpIntro": "Injecting full JSON schemas for 100+ MCP tools rapidly saturates the context window. CodePulse exposes lightweight metadata indices first and lazily loads schemas on demand, cutting tool token usage by 85%.",
      "cp.mcpBase": "Eager Schema Injection (Baseline · 100+ Tools)",
      "cp.mcpOpt": "CodePulse Deferred MCP Loading",
      "cp.mcpNote1": "· Stream normalization unifying Anthropic and OpenAI-compatible endpoints",
      "cp.mcpNote2": "· Permissions, concurrency policies, and result truncation centralized in framework",
      "cp.evalIntro": "Built an automated agent evaluation pipeline on SWE-bench-Live covering bug localization, patch generation, and context retention, iterating prompt and summary compaction templates from empirical scores.",
      "cp.evalBase": "Initial Compaction · Key-Info Retention",
      "cp.evalOpt": "Eval-Driven Iteration · Key-Info Retention",
      "cp.evalNote1": "· Complexity-tiered engineering workflow combining Claude Code / Codex, Plan Mode, Subagents & automated tests",
      "sec.education": "04 / EDUCATION, LEADERSHIP & HONORS",
      "edu.buptName": "Beijing University of Posts and Telecommunications (BUPT · 211)",
      "edu.buptDeg": "M.S. in Cyberspace Security",
      "edu.buptRole": "Lab Director: manage daily lab operations and GPU compute scheduling, organize research seminars, and maintain internal knowledge base & project tracking.",
      "edu.buptTime": "2025.09 — Present",
      "edu.ncepuName": "North China Electric Power University (NCEPU · 211)",
      "edu.ncepuDeg": "B.E. in Computer Science and Technology",
      "edu.ncepuRole": "Class Monitor: coordinated 30+ students, study groups, and faculty communication; awarded University Excellent Collective.",
      "honors.compTitle": "Competitions",
      "honors.c1": "9th China International “Internet+” Innovation Competition — <strong>Provincial Gold Award</strong>",
      "honors.c2": "“Challenge Cup” Academic Science & Technology Competition — <strong>Provincial First Prize</strong>",
      "honors.awardTitle": "Scholarships & Credentials",
      "honors.a1": "Tech Innovation Scholarship · National Encouragement Scholarship · 2nd-Class Scholarship",
      "honors.a2": "Merit Student · Advanced Individual in Social Practice · CET-6 (fluent academic reading)",
      "sec.stack": "05 / TECHNICAL STACK",
      "stack.g1": "Core & Deep Learning",
      "stack.g2": "Foundation Models & Post-Training",
      "stack.g3": "Distributed Training & Inference",
      "stack.g4": "Agent Systems & Engineering",
      "sec.contact": "06 / CONTACT",
      "contact.note": "Open to research collaborations and engineering internships in LLM post-training, MoE-LoRA, wireless AI, and Coding Agent systems.",
      "contact.copy": "Copy email",
      "contact.copied": "Copied",
      "contact.locK": "LOCATION",
      "contact.locV": "Beijing, China · BUPT",
      "footer.top": "Back to top ↑"
    }
  };

  const ARCH_LAYERS = {
    zh: [
      {
        eyebrow: "LAYER 05 · ORCHESTRATION",
        title: "交互与任务编排层",
        body: "依据任务复杂度分层路由执行策略：面向跨文件修改、架构调整与复杂排障结合 Plan Mode、Subagent 并行拆分与自动化测试验证，确保长链路任务可控交付。",
        impact: "目标：任务规划 → 并行执行 → 自动验证闭环"
      },
      {
        eyebrow: "LAYER 04 · REASONING",
        title: "ReAct 核心推理循环",
        body: "驱动模型以“观察—推理—工具调用—修改验证”的最小闭环自主推进编码任务，与具体工具实现完全解耦，保持核心循环轻量可测。",
        impact: "目标：高内聚、低耦合的自主代码理解与修复循环"
      },
      {
        eyebrow: "LAYER 03 · TOOL SCHEDULER",
        title: "元数据驱动工具调度器",
        body: "将权限控制、并发执行策略、工具注册与大体积输出裁剪统一纳入框架调度层，Agent Loop 仅声明意图，安全与稳定性边界由框架强约束。",
        impact: "目标：大幅降低 Agent Loop 与具体工具的耦合度"
      },
      {
        eyebrow: "LAYER 02 · CONTEXT BUDGET",
        title: "两层渐进式上下文预算",
        body: "按轮次与关键事实优先级动态管理上下文窗口，结合 SWE-bench-Live 评测数据持续打磨压缩摘要模板，有效抑制长程编码任务中的 Token 膨胀。",
        impact: "结果：关键信息保留率由 17% 提升至 90%"
      },
      {
        eyebrow: "LAYER 01 · PROTOCOL & MCP",
        title: "双协议流式适配与 MCP 注册",
        body: "设计流式协议归一化层，同时兼容 Anthropic 与 OpenAI 接口；结合 MCP 工具延迟加载机制，在百级工具生态下按需拉取工具定义。",
        impact: "结果：百级工具场景下工具描述 Token 占用降低 85%"
      }
    ],
    en: [
      {
        eyebrow: "LAYER 05 · ORCHESTRATION",
        title: "Interaction & Task Orchestration",
        body: "Routes execution strategy by task complexity — combining Plan Mode, parallel Subagent delegation, code review, and automated verification for multi-file refactors and debugging.",
        impact: "Outcome: end-to-end plan → execute → verify delivery loop"
      },
      {
        eyebrow: "LAYER 04 · REASONING",
        title: "ReAct Reasoning Loop",
        body: "Drives autonomous code reading, planning, tool execution, and patch verification inside a lean ReAct loop strictly decoupled from concrete tool implementations.",
        impact: "Outcome: clean, testable core reasoning kernel"
      },
      {
        eyebrow: "LAYER 03 · TOOL SCHEDULER",
        title: "Metadata-Driven Tool Scheduler",
        body: "Centralizes permission checks, concurrency policies, tool registration, and output truncation inside the scheduling layer so safety and resource limits stay uniform across all tools.",
        impact: "Outcome: minimal coupling between Agent Loop and tool implementations"
      },
      {
        eyebrow: "LAYER 02 · CONTEXT BUDGET",
        title: "Two-Tier Progressive Context Budget",
        body: "Manages long-horizon context growth with tiered compaction and summary templates refined directly against SWE-bench-Live retention evaluations.",
        impact: "Result: lifted key-information retention from 17% to 90%"
      },
      {
        eyebrow: "LAYER 01 · PROTOCOL & MCP",
        title: "Dual-Protocol Streaming & MCP Registry",
        body: "Normalizes streaming tool calls across Anthropic and OpenAI-compatible APIs while lazily loading MCP tool definitions on demand in 100+ tool workspaces.",
        impact: "Result: reduced tool schema token footprint by 85%"
      }
    ]
  };

  let currentLang = document.documentElement.dataset.lang === "en" ? "en" : "zh";
  let selectedLayer = 0;

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
    document.documentElement.dataset.lang = currentLang;
    document.title = dict.title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key || !(key in dict)) return;
      const val = dict[key];
      if (val.includes("<strong>") || val.includes("<code>")) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = currentLang === "zh" ? "EN" : "中文";
      langBtn.setAttribute("aria-label", currentLang === "zh" ? "Switch to English" : "切换到中文");
    }

    renderArchDetail(selectedLayer);
    try {
      localStorage.setItem("sk-lang", currentLang);
    } catch {}
  }

  function renderArchDetail(idx) {
    selectedLayer = idx;
    const item = ARCH_LAYERS[currentLang][idx] || ARCH_LAYERS[currentLang][0];
    const eyebrow = document.getElementById("arch-detail-eyebrow");
    const title = document.getElementById("arch-detail-title");
    const body = document.getElementById("arch-detail-body");
    const impact = document.getElementById("arch-detail-impact");
    if (eyebrow) eyebrow.textContent = item.eyebrow;
    if (title) title.textContent = item.title;
    if (body) body.textContent = item.body;
    if (impact) impact.textContent = item.impact;

    document.querySelectorAll(".arch-layer").forEach((btn) => {
      const isMatch = Number(btn.getAttribute("data-layer")) === idx;
      btn.classList.toggle("is-selected", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });
  }

  function initWorkbench() {
    document.querySelectorAll(".workbench").forEach((wb) => {
      const tabs = wb.querySelectorAll(".wb-tab");
      const panels = wb.querySelectorAll(".wb-panel");
      tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const targetId = tab.getAttribute("aria-controls");
          tabs.forEach((t) => {
            const active = t === tab;
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", String(active));
          });
          panels.forEach((p) => {
            const show = p.id === targetId;
            p.classList.toggle("is-active", show);
            p.hidden = !show;
          });
        });
      });
    });

    document.querySelectorAll(".arch-layer").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderArchDetail(Number(btn.getAttribute("data-layer")));
      });
    });
  }

  function initThemeAndCopy() {
    const themeBtn = document.getElementById("theme-toggle");
    const meta = document.getElementById("theme-color-meta");

    function setTheme(theme) {
      document.documentElement.dataset.theme = theme;
      if (meta) meta.setAttribute("content", theme === "dark" ? "#141413" : "#faf9f5");
      try {
        localStorage.setItem("sk-theme", theme);
      } catch {}
    }

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        setTheme(next);
      });
    }

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "zh" ? "en" : "zh");
      });
    }

    const copyBtn = document.getElementById("copy-email");
    const copyStatus = document.getElementById("copy-status");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = copyBtn.getAttribute("data-email") || "";
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
          } else {
            const ta = document.createElement("textarea");
            ta.value = email;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
          }
          copyBtn.textContent = I18N[currentLang]["contact.copied"];
          if (copyStatus) copyStatus.textContent = I18N[currentLang]["contact.copied"];
          window.setTimeout(() => {
            copyBtn.textContent = I18N[currentLang]["contact.copy"];
          }, 1800);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      });
    }
  }

  // Interactive 3D State Manifold canvas mirroring the GitHub Profile Hero SVG geometry
  function initManifoldCanvas() {
    const canvas = document.getElementById("manifold-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const vertices = [
      [0.0, -0.82, 0.92],
      [0.86, -0.72, 0.34],
      [0.54, -0.76, -0.74],
      [-0.56, -0.74, -0.72],
      [-0.86, -0.78, 0.32],
      [0.0, 0.0, 0.0],
      [1.08, 0.04, 0.16],
      [0.42, -0.06, -0.96],
      [-0.82, 0.06, -0.68],
      [-0.98, -0.02, 0.48],
      [0.24, 0.08, 1.02],
      [0.64, 0.78, 0.56],
      [0.06, 0.84, -0.78],
      [-0.74, 0.76, 0.18]
    ];

    const lattice = [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 0],
      [6, 7], [7, 8], [8, 9], [9, 10], [10, 6],
      [11, 12], [12, 13], [13, 11],
      [0, 10], [1, 6], [2, 7], [3, 8], [4, 9],
      [6, 11], [7, 12], [8, 12], [9, 13], [10, 11],
      [5, 0], [5, 2], [5, 6], [5, 9], [5, 11], [5, 12], [5, 13]
    ];

    const trace = [4, 9, 5, 1, 6, 11];
    const traceSet = new Set(trace);
    const intercepted = new Set([3, 12]);
    const interceptedEdges = [[5, 3], [5, 12]];

    let rotX = 0.34;
    let rotY = -0.58;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getPalette() {
      const dark = document.documentElement.dataset.theme === "dark";
      return dark
        ? { ink: [244, 242, 236], clay: [224, 128, 94], glowAlpha: 0.24 }
        : { ink: [20, 20, 19], clay: [217, 119, 87], glowAlpha: 0.18 };
    }

    function rgba(rgb, alpha) {
      return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;
    }

    function draw() {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w < 10 || h < 10) return;

      ctx.clearRect(0, 0, w, h);
      const pal = getPalette();
      const cx = w * 0.5;
      const cy = h * 0.5;
      const radius = Math.min(w, h) * 0.36;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const fov = 4.2;

      const pts = vertices.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const scale = fov / (fov + z2 + 1.15);
        return [cx + x1 * radius * scale, cy + y2 * radius * scale, z2];
      });

      // Equatorial dashed ellipse
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([2, 5]);
      ctx.ellipse(cx, cy, radius * 0.98, radius * 0.33, 0, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(pal.ink, 0.14);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Lattice edges sorted back-to-front
      const sortedEdges = lattice.slice().sort(
        (e1, e2) => (pts[e2[0]][2] + pts[e2[1]][2]) - (pts[e1[0]][2] + pts[e1[1]][2])
      );
      for (const [a, b] of sortedEdges) {
        const depth = Math.max(0.18, Math.min(1.0, (1.4 - (pts[a][2] + pts[b][2]) * 0.5) / 2.5));
        ctx.beginPath();
        ctx.moveTo(pts[a][0], pts[a][1]);
        ctx.lineTo(pts[b][0], pts[b][1]);
        ctx.strokeStyle = rgba(pal.ink, 0.08 + depth * 0.14);
        ctx.lineWidth = 0.85 + depth * 0.35;
        ctx.stroke();
      }

      // Intercepted dashed branches
      ctx.save();
      ctx.setLineDash([3, 4]);
      for (const [a, b] of interceptedEdges) {
        ctx.beginPath();
        ctx.moveTo(pts[a][0], pts[a][1]);
        ctx.lineTo(pts[b][0], pts[b][1]);
        ctx.strokeStyle = rgba(pal.clay, 0.5);
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
      ctx.restore();

      // Active terracotta routing trace
      ctx.lineCap = "round";
      for (let i = 0; i < trace.length - 1; i++) {
        const a = trace[i];
        const b = trace[i + 1];
        const depth = Math.max(0.35, Math.min(1.0, (1.45 - (pts[a][2] + pts[b][2]) * 0.5) / 2.4));
        ctx.beginPath();
        ctx.moveTo(pts[a][0], pts[a][1]);
        ctx.lineTo(pts[b][0], pts[b][1]);
        ctx.strokeStyle = rgba(pal.clay, 0.62 + depth * 0.34);
        ctx.lineWidth = 1.65 + depth * 0.65;
        ctx.stroke();
      }

      // Nodes back-to-front
      const orderedNodes = pts.map((p, idx) => ({ p, idx })).sort((a, b) => b.p[2] - a.p[2]);
      for (const { p, idx } of orderedNodes) {
        const depth = Math.max(0.25, Math.min(1.0, (1.5 - p[2]) / 2.6));
        if (traceSet.has(idx)) {
          const r = 3.0 + depth * 1.2;
          ctx.beginPath();
          ctx.arc(p[0], p[1], r + 3.4, 0, Math.PI * 2);
          ctx.fillStyle = rgba(pal.clay, pal.glowAlpha);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
          ctx.fillStyle = rgba(pal.clay, 0.96);
          ctx.fill();
        } else if (intercepted.has(idx)) {
          const r = 3.6 + depth * 0.6;
          ctx.beginPath();
          ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(pal.clay, 0.9);
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else {
          const r = 1.7 + depth * 0.85;
          ctx.beginPath();
          ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
          ctx.fillStyle = rgba(pal.ink, 0.25 + depth * 0.32);
          ctx.fill();
        }
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.0085;
      velX = dy * 0.0085;
      rotY += velY;
      rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
      if (reducedMotion) draw();
    });

    const endDrag = () => {
      dragging = false;
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    window.addEventListener("resize", () => {
      resize();
      draw();
    });

    // Redraw immediately when theme changes
    const observer = new MutationObserver(() => draw());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    resize();
    draw();

    if (!reducedMotion) {
      const tick = () => {
        if (!dragging) {
          rotY += 0.0028 + velY;
          rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
          velX *= 0.92;
          velY *= 0.92;
        }
        draw();
        window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initWorkbench();
    initThemeAndCopy();
    applyLanguage(currentLang);
    initManifoldCanvas();
  });
})();
