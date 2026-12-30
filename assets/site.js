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
      "sec.experience": "01 / 实习经历",
      "exp.bdName": "字节跳动 · ByteDance",
      "exp.bdRole": "实习生 · 北京",
      "exp.bdTime": "当前",
      "exp.ksName": "快手 · Kuaishou",
      "exp.ksRole": "实习生 · 北京",
      "exp.ksTime": "曾实习",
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
      "sec.experience": "01 / EXPERIENCE",
      "exp.bdName": "ByteDance",
      "exp.bdRole": "Intern · Beijing",
      "exp.bdTime": "Present",
      "exp.ksName": "Kuaishou",
      "exp.ksRole": "Intern · Beijing",
      "exp.ksTime": "Previous",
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
      if (val.includes("<strong>")) {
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
    const tabs = document.querySelectorAll(".wb-tab");
    const panels = document.querySelectorAll(".wb-panel");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-tab");
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        panels.forEach((p) => {
          const show = p.id === `panel-${target}`;
          p.classList.toggle("is-active", show);
          p.hidden = !show;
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
