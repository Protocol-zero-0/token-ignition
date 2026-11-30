/* ============================================================
   TOKEN-IGNITION — front-end v3 (GPU applications)
   - directions, quotas and limits come from /config/program.json
   - apply form (7 fields) -> /api/apply, status + AI review -> /api/my
   - bilingual ZH / EN, procedural ASCII hero, background topology
   ============================================================ */

(() => {
  "use strict";

  const I18N = {
    zh: {
      brand: "TOKEN-IGNITION // 开源 RSI 共同研究",
      navAbout: "计划",
      navDirections: "方向",
      navFlow: "参与",
      navReview: "评审",
      navApply: "提交",
      navLedger: "账本",
      heroAxis: "开源 RSI · 基准 × HARNESS × 算力资助",
      heroLead: "一个开源的 RSI 共同研究计划。",
      heroDef: "RSI（recursive self-improvement，递归自我改进）：让 AI 研究 agent 去改进 AI 系统本身，包括评测、harness、训练和科研流程。我们和社区一起提出课题、做实验、公开结果；好的课题，我们提供 GPU 资助。",
      heroPillars: [
        ["开源", "任务、基线、代码和结果全部公开"],
        ["共研", "课题由贡献者提出，成果署名归贡献者"],
        ["GPU 资助", "A100、H100、RTX 5090 等，按课题需要配给"],
        ["结构化评审", "AI 逐项评审，研究组复核"],
      ],
      heroCTA: "↓ 提交课题",
      heroCTA2: "看方向",
      heroCTA3: "公开账本 →",
      specHead: "SPEC // IGNITION FIELD",
      specBadge: "OPEN · v4",
      specFoot: "7 道硬门槛 · GITHUB 登录 · 公开账本",
      specBrief: "项目简介 ↗",

      aboutLabel: "计划",
      aboutTitle: "我们一起做什么",
      aboutIntro: "AI 能不能改进 AI 自己，需要大量可复现的实验来回答。单个实验室做不完，这件事适合开源来做。",
      aboutItems: [
        ["一套公开的 RSI 任务", "每个课题沉淀成一个可复现的任务：固定的基线、程序化的评测、清楚的数据边界。任何人都能在上面复现、比较、继续改进。"],
        ["一个研究者网络", "提出课题、做出结果的人，会被社区看见。表现突出的贡献者，邀请加入研究组长期合作。"],
        ["公开的研究结果", "正面结果和负面结果都公开。一个被证伪的假设，和一个被证实的假设同样有价值。"],
      ],

      dirLabel: "方向",
      dirTitle: "五类 RSI 课题",
      dirIntro: "你的基线就是考卷：从一个公开、可复现的结果出发，用程序算出的指标证明你超过了它。",
      pathsTitle: "两种入口",
      paths: [
        ["A · 带来你参与过的项目", "一个你参与构建、完全开源的项目。它的开放问题和刷分漏洞，你比任何人都清楚。"],
        ["B · 从领域知名项目出发", "选一个和你专长相关的知名开源项目，围绕它的一个实验设计 RSI 任务。"],
      ],

      flowLabel: "参与",
      flowTitle: "从课题到公开成果",
      flowItems: [
        ["提交课题", "GitHub 登录，填 7 项，约 15 分钟。"],
        ["AI 评审", "证据核查、7 道硬门槛、质量评审，通常 24 小时内出报告。可在原课题上修改，最多 3 次。"],
        ["立项与试跑", "通过后课题公开立项。需要算力的，我们发放 GPU 容器账号，先跑通最小实验。"],
        ["公开成果", "公开仓库、完整运行记录、与基线对比的数字。"],
        ["完整资助", "成果复审通过，按评审核定的计划继续资助。"],
      ],
      tierKeys: ["试跑", "完整", "研究组"],

      reviewLabel: "评审",
      reviewTitle: "结构化评审",
      reviewIntro: "每个课题收到一份格式固定的评审报告，逐项写明证据和改法，显示在你的申请状态里。",
      reportOutline: [
        ["提案复述", "用一段话复述你要验证什么，确认理解一致。"],
        ["证据核查", "贡献者公开作品、基线仓库与版本、相关工作。"],
        ["硬门槛", "7 道，逐项 Pass / Fail，附证据和改法。任何一道 Fail 即需修改。"],
        ["算力估算", "按你的计划估算卡时，给出建议的试跑规模。"],
        ["质量评审", "前沿相关性、科学价值、迭代可行性、统计解释力。"],
        ["结论", "通过 / 需修改 / 不通过。"],
      ],
      gatesTitle: "7 道硬门槛",
      failTitle: "常见不通过原因",
      sampleTitle: "报告示例",
      sampleIntro: "下面是一个示例课题收到的完整报告，课题内容为虚构。",
      sampleSummary: "展开示例报告",

      applyLabel: "提交",
      applyTitle: "提交课题",
      applyIntro: "先用 GitHub 登录。注册不满 30 天的账号暂不接收。",
      authLogin: "用 GitHub 登录",
      authLogout: "退出",
      authRequired: "提交前需要先用 GitHub 登录。",
      authSignedIn: (login) => `已登录：${login}`,
      authUnavailable: "登录服务暂时不可用，请稍后再试。",

      helperSummary: "不想自己写？用你自己的 AI 帮你起草",
      helperIntro: "把下面这段复制到 ChatGPT、Claude 或任何你常用的 AI 里，回答它的追问，再把结果填进表单。",
      helperCopy: "复制提示词",
      helperCopied: "已复制",
      helperPrompt: (dirs) => `你是我的 RSI 研究申请助手。我要向 Token Ignition（开源 RSI 共同研究计划）提交课题，并申请 GPU 资助。
可选方向：${dirs}。
请一次问我一个问题，帮我把想法整理成下面 7 项，最后按顺序输出：
1. 方向：从上面选一个
2. 研究问题：一句话说清要验证什么
3. 基线：公开仓库链接 + 固定 commit 或版本 + 已报告的数字
4. 指标与防作弊：在什么数据上、用什么指标、由哪个程序算；测试集怎么隔离；agent 有没有办法伪造分数
5. 实验设计：agent 能改什么、什么冻结、和谁对照；试跑跑什么最小实验；成功和失败各会看到什么
6. 算力：用什么卡（如 A100、H100、RTX 5090），试跑和完整各需多少卡时
7. 代表作：一个论文、仓库或比赛的链接
评审会逐项检查：RSI 范围、申请人能力、基线可追溯、问题与指标、动作空间、评测完整性、算力与周期。
如果哪一项过不了，请直接指出并帮我改。`,

      f1Label: "方向",
      f1Hint: "选一个最接近的。",
      f2Label: "研究问题",
      f2Hint: "一句话说清你想验证什么。",
      f2Ph: "例：自动改写工具调用流程，能否让同一个 7B 模型在 SWE 类任务上的通过率提升 5 个点以上？",
      f3Label: "基线",
      f3Hint: "从哪个公开项目、模型或结果出发。给链接和版本。",
      f3Ph: "例：https://github.com/... @ commit abc123，原论文报告的分数 41.0%",
      f4Label: "指标与防作弊",
      f4Hint: "在什么数据上、用什么指标、由哪个程序算。测试集怎么隔离，agent 有没有办法伪造分数。",
      f4Ph: "例：在 100 题留出集上算 pass@1，评分进程独立于候选代码运行；测试集在评分前对 agent 不可见。",
      f5Label: "实验设计",
      f5Hint: "agent 能改什么、什么冻结、和谁对照。试跑跑什么最小实验；成功和失败各会看到什么。",
      f5Ph: "冻结 Qwen2.5-7B 权重，只改工具调用流程；对照为原始 harness。试跑：……成功：……失败：……",
      f6Label: "算力",
      f6Hint: "按你的计划估算。实际发放的卡型和时长，按评审结论和当期算力确定。",
      f6Type: "卡型",
      f6TypePh: "如 A100 80GB / H100 / RTX 5090",
      f6Trial: "试跑（卡时）",
      f6Full: "完整（卡时）",
      f7Label: "你是谁",
      f7Hint: "GitHub 账号会自动带上。再给一个代表作，和一个我们能联系到你的方式。",
      f7Portfolio: "代表作链接（论文、仓库或比赛）",
      f7PortfolioPh: "https://...",
      f7Contact: "联系方式（只用于联系你和发放算力，不公开）",
      f7ContactPh: "邮箱 / 微信 / 小红书号",
      applyButton: "提交申请",
      reviseButton: "提交修改",

      resultTitle: "公开成果，申请完整资助",
      r1Label: "公开仓库",
      r2Label: "运行记录",
      r2Hint: "一份完整运行的日志或报告链接。",
      r3Label: "关键数字",
      r3Hint: "和基线对比的结果，写清在什么数据上、怎么算的。",
      r4Label: "补充说明（可选）",
      resultButton: "提交成果",

      statusTitle: "我的申请",
      statusLabels: {
        pending: "评审中",
        revise: "需修改",
        pass: "已立项 · 试跑",
        reject: "未通过",
        result_pending: "成果评审中",
        result_revise: "成果需修改",
        full: "已通过 · 完整资助",
        result_reject: "成果未通过",
      },
      statusNext: {
        pending: "AI 评审通常在 24 小时内完成，结果会显示在这里。",
        revise: (left) => `按下面的意见修改后重新提交，还可以改 ${left} 次。`,
        pass: "课题已立项。需要算力的，我们会按你留的联系方式发放容器账号。跑完后在下面提交成果。",
        reject: "这次没有通过。7 天后可以提交新的申请。",
        result_pending: "成果评审中，结果会显示在这里。",
        result_revise: (left) => `按意见修改成果后重新提交，还可以改 ${left} 次。`,
        full: "我们会联系你，按核定的计划继续资助。",
        result_reject: "这次成果没有通过。7 天后可以提交新的申请。",
      },
      verdictLabels: { pass: "通过", revise: "需修改", reject: "未通过" },
      valueLabels: { high: "高", medium: "中", low: "低" },
      reviewOf: (stage) => (stage === "result" ? "成果评审" : "申请评审"),
      gatePass: "Pass",
      gateFail: "Fail",
      rp: { summary: "提案复述", evidence: "证据核查", gates: "硬门槛", compute: "算力估算", quality: "质量评审", decision: "结论", value: "价值" },

      sending: "提交中……",
      okSent: "已提交，进入评审队列。",
      errors: {
        "github sign-in required": "请先用 GitHub 登录。",
        github_account_too_new: "GitHub 账号注册不满 30 天，暂不接收。",
        github_lookup_failed: "暂时查不到你的 GitHub 信息，请稍后再试。",
        already_in_review: "你已有一份申请在评审中。",
        submit_results_instead: "你的申请已通过，请在下方交成果。",
        too_soon: "7 天内只能提交一次新申请。",
        revision_limit_reached: "修改次数已用完。",
        daily_intake_full: "今天的申请名额满了，请明天再来。",
        no_passed_application: "需要先有一份通过的申请。",
        "rate limit exceeded": "提交太频繁，请稍后再试。",
        invalid: "有几项没填好，请检查标红的地方。",
      },
      fieldErrors: {
        direction: "请选方向", question: "研究问题 10–300 字", baseline: "基线需要带链接",
        evaluation: "评测 10–600 字", plan: "计划 20–1000 字", gpu_type: "卡型最多 40 字", gpu_trial: "试跑卡时不在范围内",
        gpu_full: "完整卡时需不少于试跑、且在上限内", portfolio: "代表作需要是链接", contact: "请留联系方式",
        repo: "需要 GitHub 仓库链接", log: "运行记录需要是链接", numbers: "关键数字 10–800 字", note: "补充说明过长",
      },

      ledgerLabel: "公开账本",
      ledgerTitle: "课题记录",
      ledgerIntro: "每个课题的编号、方向和评审状态都公开记录在 GitHub 上；立项课题的成果随仓库公开。联系方式等个人信息不公开。",
      ledgerEmpty: "首批课题评审中，记录会出现在这里。",
      footLeft: "TOKEN-IGNITION // 开源 RSI 共同研究 // v4",
      footRight: "RESEARCH HOST: JOULE RESEARCH",
    },

    en: {
      brand: "TOKEN-IGNITION // OPEN RSI RESEARCH",
      navAbout: "Program",
      navDirections: "Directions",
      navFlow: "Flow",
      navReview: "Review",
      navApply: "Submit",
      navLedger: "Ledger",
      heroAxis: "OPEN RSI · BENCHMARK × HARNESS × GRANTS",
      heroLead: "An open, collaborative research program on RSI.",
      heroDef: "RSI (recursive self-improvement): AI research agents improving AI systems themselves, from evaluation and harnesses to training and the research loop. We propose problems, run experiments and publish results together with the community; strong proposals receive GPU grants.",
      heroPillars: [
        ["Open", "Tasks, baselines, code and results are all public"],
        ["Collaborative", "Contributors propose the problems and are credited for the results"],
        ["GPU grants", "A100, H100, RTX 5090 and more, matched to each project"],
        ["Structured review", "Item-by-item AI review, checked by the research group"],
      ],
      heroCTA: "↓ submit a proposal",
      heroCTA2: "see directions",
      heroCTA3: "public ledger →",
      specHead: "SPEC // IGNITION FIELD",
      specBadge: "OPEN · v4",
      specFoot: "7 GATES · GITHUB OAUTH · PUBLIC LEDGER",
      specBrief: "Project Brief ↗",

      aboutLabel: "program",
      aboutTitle: "What we build together",
      aboutIntro: "Whether AI can improve AI takes many reproducible experiments to answer. No single lab can run them all; this is work for an open community.",
      aboutItems: [
        ["A public set of RSI tasks", "Every project becomes a reproducible task: a pinned baseline, a programmatic evaluation, clear data boundaries. Anyone can reproduce, compare and improve on it."],
        ["A network of researchers", "People who propose problems and deliver results get seen by the community. Standout contributors are invited to join the research group."],
        ["Public results", "Positive and negative results are both published. A refuted hypothesis is worth as much as a confirmed one."],
      ],

      dirLabel: "directions",
      dirTitle: "Five areas of RSI research",
      dirIntro: "Your baseline becomes the exam: start from a public, reproducible result and show, with a program-computed metric, that you beat it.",
      pathsTitle: "Two ways in",
      paths: [
        ["A · Bring a project you helped build", "A fully open project you co-built. You know its open questions and its reward-hacking risks better than anyone."],
        ["B · Start from a well-known project", "Pick an influential open project close to your expertise and design an RSI task around one of its experiments."],
      ],

      flowLabel: "join",
      flowTitle: "From proposal to public results",
      flowItems: [
        ["Submit", "Sign in with GitHub and fill 7 fields, about 15 minutes."],
        ["AI review", "Evidence check, 7 hard gates and a quality review, usually within 24 hours. Revise in place, up to 3 times."],
        ["Launch and trial", "Accepted projects are listed publicly. If you need compute, we issue a GPU container account to run the smallest experiment first."],
        ["Publish results", "A public repo, a complete run record, and numbers against the baseline."],
        ["Full grant", "Pass the results review and the grant continues for the plan agreed in review."],
      ],
      tierKeys: ["trial", "full", "research group"],

      reviewLabel: "review",
      reviewTitle: "Structured review",
      reviewIntro: "Every proposal gets a review report in a fixed format, with evidence and a fix for each item, shown in your application status.",
      reportOutline: [
        ["Proposal summary", "One paragraph restating what you want to test, to confirm we read it the same way."],
        ["Evidence", "Your public work, the baseline repository and version, related work."],
        ["Hard gates", "Seven, each Pass / Fail with evidence and a fix. Any Fail means revise."],
        ["Compute note", "GPU-hours estimated from your plan, with a suggested trial size."],
        ["Quality review", "Frontier relevance, scientific value, iteration practicality, statistical interpretation."],
        ["Decision", "Pass / Revise / Reject."],
      ],
      gatesTitle: "Seven hard gates",
      failTitle: "Common reasons for Fail",
      sampleTitle: "Sample report",
      sampleIntro: "The full report one sample proposal received. The proposal is fictional.",
      sampleSummary: "show sample report",

      applyLabel: "submit",
      applyTitle: "Submit a proposal",
      applyIntro: "Sign in with GitHub first. Accounts younger than 30 days are not accepted yet.",
      authLogin: "sign in with GitHub",
      authLogout: "sign out",
      authRequired: "GitHub sign-in is required before you apply.",
      authSignedIn: (login) => `signed in as ${login}`,
      authUnavailable: "Sign-in is temporarily unavailable. Please try again later.",

      helperSummary: "Prefer not to write it yourself? Draft it with your own AI",
      helperIntro: "Paste this into ChatGPT, Claude or any assistant you use, answer its questions, then copy the result into the form.",
      helperCopy: "copy prompt",
      helperCopied: "copied",
      helperPrompt: (dirs) => `You are my RSI research application assistant. I am submitting a proposal to Token Ignition, an open collaborative research program on recursive self-improvement (RSI), and applying for a GPU grant.
Directions: ${dirs}.
Ask me one question at a time and turn my idea into these 7 items, then print them in order:
1. Direction: pick one from the list
2. Research question: one sentence on what I want to test
3. Baseline: public repo link + pinned commit or version + a reported number
4. Metric and integrity: which data, which metric, computed by which program; how the test set is isolated; whether the agent could forge the score
5. Experiment design: what the agent may change, what stays frozen, what it is compared against; the smallest experiment for the trial; what success and failure look like
6. Compute: which GPU (e.g. A100, H100, RTX 5090) and how many GPU-hours for the trial and the full plan
7. Portfolio: one link to a paper, repo or competition result
The review checks: RSI scope, applicant fit, traceable baseline, question and metric, action space, evaluation integrity, compute and timeline.
If any item would fail, tell me and help me fix it.`,

      f1Label: "direction",
      f1Hint: "Pick the closest one.",
      f2Label: "research question",
      f2Hint: "One sentence on what you want to test.",
      f2Ph: "e.g. Can automatically rewriting the tool-calling flow raise a 7B model's pass rate on SWE-style tasks by 5+ points?",
      f3Label: "baseline",
      f3Hint: "Which public project, model or result you start from. Link and version.",
      f3Ph: "e.g. https://github.com/... @ commit abc123, paper reports 41.0%",
      f4Label: "metric and integrity",
      f4Hint: "Which data, which metric, computed by which program. How the test set is isolated; whether the agent could forge the score.",
      f4Ph: "e.g. pass@1 on a 100-task held-out split; the scorer runs separately from candidate code; the test set is hidden from the agent until scoring.",
      f5Label: "experiment design",
      f5Hint: "What the agent may change, what stays frozen, what it is compared against. The smallest experiment for the trial; what success and failure look like.",
      f5Ph: "Frozen Qwen2.5-7B weights; only the tool-calling flow changes; control is the original harness. Trial: ... Success: ... Failure: ...",
      f6Label: "compute",
      f6Hint: "Estimate from your plan. The GPU type and hours granted are set by the review and the compute available at the time.",
      f6Type: "GPU type",
      f6TypePh: "e.g. A100 80GB / H100 / RTX 5090",
      f6Trial: "trial (GPU hours)",
      f6Full: "full (GPU hours)",
      f7Label: "about you",
      f7Hint: "Your GitHub account is attached automatically. Add one piece of work and a way to reach you.",
      f7Portfolio: "portfolio link (paper, repo or competition)",
      f7PortfolioPh: "https://...",
      f7Contact: "contact (only used to reach you and issue compute, never published)",
      f7ContactPh: "email / WeChat / X",
      applyButton: "submit application",
      reviseButton: "submit revision",

      resultTitle: "Publish results for the full grant",
      r1Label: "public repository",
      r2Label: "run log",
      r2Hint: "A link to the log or report of one complete run.",
      r3Label: "key numbers",
      r3Hint: "Results against the baseline, with the data and how they were computed.",
      r4Label: "notes (optional)",
      resultButton: "submit results",

      statusTitle: "my application",
      statusLabels: {
        pending: "in review",
        revise: "needs changes",
        pass: "accepted · trial",
        reject: "not passed",
        result_pending: "results in review",
        result_revise: "results need changes",
        full: "passed · full grant",
        result_reject: "results not passed",
      },
      statusNext: {
        pending: "AI review usually finishes within 24 hours. The result will show up here.",
        revise: (left) => `Revise using the notes below and resubmit. ${left} revision(s) left.`,
        pass: "Your project is accepted. If you need compute, we will send a container account to your contact. When done, submit results below.",
        reject: "Not passed this time. You can submit a new application after 7 days.",
        result_pending: "Results in review. The outcome will show up here.",
        result_revise: (left) => `Revise your results and resubmit. ${left} revision(s) left.`,
        full: "We will contact you to continue the grant for the agreed plan.",
        result_reject: "Results not passed this time. You can submit a new application after 7 days.",
      },
      verdictLabels: { pass: "pass", revise: "needs changes", reject: "not passed" },
      valueLabels: { high: "high", medium: "medium", low: "low" },
      reviewOf: (stage) => (stage === "result" ? "results review" : "application review"),
      gatePass: "Pass",
      gateFail: "Fail",
      rp: { summary: "Proposal summary", evidence: "Evidence reviewed", gates: "Hard gates", compute: "Compute note", quality: "Quality review", decision: "Decision", value: "value" },

      sending: "submitting...",
      okSent: "Submitted. You are in the review queue.",
      errors: {
        "github sign-in required": "Please sign in with GitHub first.",
        github_account_too_new: "GitHub accounts younger than 30 days are not accepted yet.",
        github_lookup_failed: "Could not look up your GitHub account. Please try again later.",
        already_in_review: "You already have an application in review.",
        submit_results_instead: "Your application passed. Submit results below.",
        too_soon: "One new application per 7 days.",
        revision_limit_reached: "No revisions left.",
        daily_intake_full: "Today's intake is full. Please come back tomorrow.",
        no_passed_application: "You need a passed application first.",
        "rate limit exceeded": "Too many attempts. Please try again later.",
        invalid: "Some fields need attention. Check the highlighted ones.",
      },
      fieldErrors: {
        direction: "pick a direction", question: "10–300 characters", baseline: "include a link",
        evaluation: "10–600 characters", plan: "20–1000 characters", gpu_type: "at most 40 characters", gpu_trial: "trial hours out of range",
        gpu_full: "full hours must be ≥ trial and within the cap", portfolio: "must be a link", contact: "leave a contact",
        repo: "must be a GitHub repo link", log: "must be a link", numbers: "10–800 characters", note: "too long",
      },

      ledgerLabel: "public ledger",
      ledgerTitle: "Project record",
      ledgerIntro: "The id, direction and review status of every proposal are recorded publicly on GitHub; results of accepted projects are published with their repositories. Contact details and personal data are never published.",
      ledgerEmpty: "The first proposals are in review. Records will appear here.",
      footLeft: "TOKEN-IGNITION // OPEN RSI RESEARCH // v4",
      footRight: "RESEARCH HOST: JOULE RESEARCH",
    },
  };

  /* --------------------------------------------------------------
     state
     -------------------------------------------------------------- */

  const languageEntry = new URL(location.href);
  const requestedLanguage = languageEntry.searchParams.get("lang");
  let savedLanguage;
  try { savedLanguage = localStorage.getItem("ti.lang"); } catch (_) {}
  const incomingLanguage = requestedLanguage === "en" ? "en" :
    (requestedLanguage === "zh" || requestedLanguage === "zh-CN" ? "zh" : null);
  let LANG = incomingLanguage || (savedLanguage === "zh" ? "zh" : "en");
  if (incomingLanguage) {
    try { localStorage.setItem("ti.lang", LANG); } catch (_) {}
    languageEntry.searchParams.delete("lang");
    try { history.replaceState(null, "", languageEntry.pathname + languageEntry.search + languageEntry.hash); } catch (_) {}
  }

  let PROGRAM = null;
  let SAMPLE = null; // sample review report shown in the review section
  let AUTH = { loaded: false, configured: false, user: null };
  let APP = null; // current user's application record

  const $ = (id) => document.getElementById(id);

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function activeDirections() {
    return PROGRAM ? PROGRAM.directions.filter((d) => d.active) : [];
  }

  /* --------------------------------------------------------------
     render
     -------------------------------------------------------------- */

  function render() {
    const t = I18N[LANG];
    document.documentElement.lang = LANG === "zh" ? "zh-CN" : "en";
    document.documentElement.dataset.lang = LANG;
    document.title = LANG === "zh"
      ? "TOKEN-IGNITION · 开源 RSI 共同研究"
      : "TOKEN-IGNITION · Open Collaborative RSI Research";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t[el.getAttribute("data-i18n")];
      if (typeof val === "string") el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const val = t[el.getAttribute("data-i18n-ph")];
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });
    document.querySelectorAll(".lang-btn").forEach((b) => {
      const isCurrent = b.getAttribute("data-lang") === LANG;
      b.classList.toggle("active", isCurrent);
      b.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      b.setAttribute("aria-current", isCurrent ? "true" : "false");
    });

    $("hero-stats").innerHTML = t.heroPillars
      .map(([k, v]) => `<div class="stat"><div class="stat-k">${escapeHtml(k)}</div><div class="stat-v">${escapeHtml(v)}</div></div>`).join("");
    $("about-list").innerHTML = t.aboutItems
      .map(([k, v]) => `<div class="path"><div class="path-k">${escapeHtml(k)}</div><p>${escapeHtml(v)}</p></div>`).join("");
    $("paths").innerHTML = t.paths
      .map(([k, v]) => `<div class="path"><div class="path-k">${escapeHtml(k)}</div><p>${escapeHtml(v)}</p></div>`).join("");
    $("report-outline").innerHTML = t.reportOutline
      .map(([k, v], i) => `<li><span class="flow-step">${String(i + 1).padStart(2, "0")}</span><span class="flow-k">${escapeHtml(k)}</span><span class="flow-v">${escapeHtml(v)}</span></li>`).join("");
    $("flow-list").innerHTML = t.flowItems
      .map(([k, v], i) => `<li><span class="flow-step">${String(i + 1).padStart(2, "0")}</span><span class="flow-k">${escapeHtml(k)}</span><span class="flow-v">${escapeHtml(v)}</span></li>`)
      .join("");

    if (PROGRAM) {
      $("fail-list").innerHTML = PROGRAM.review.common_failures[LANG].map((x) => `<li>${escapeHtml(x)}</li>`).join("");
      $("dir-grid").innerHTML = activeDirections().map((d) => {
        const c = d[LANG];
        const ex = (c.examples || []).map((e) => `<li>${escapeHtml(e)}</li>`).join("");
        return `<article class="dir-card"><h3>${escapeHtml(c.title)}</h3><p>${escapeHtml(c.desc)}</p>${ex ? `<ul>${ex}</ul>` : ""}</article>`;
      }).join("");

      const q = PROGRAM.quota;
      $("tier-grid").innerHTML = [q.trial, q.full, q.research].map((x, i) => `
        <div class="allocation-cell">
          <div class="allocation-key">${escapeHtml(t.tierKeys[i])}</div>
          <div class="allocation-note">${escapeHtml(x[LANG])}</div>
        </div>`).join("");

      $("gate-list").innerHTML = PROGRAM.review_gates
        .map((g, i) => `<li><span class="flow-step">${String(i + 1).padStart(2, "0")}</span><span class="flow-k">${escapeHtml(g[LANG])}</span><span class="flow-v">${escapeHtml(g["desc_" + LANG])}</span></li>`)
        .join("");
      if (SAMPLE) $("sample-report").innerHTML = reportHtml(SAMPLE[LANG]);

      const sel = $("f-direction");
      const current = sel.value;
      sel.innerHTML = activeDirections().map((d) => `<option value="${escapeHtml(d.id)}">${escapeHtml(d[LANG].title)}</option>`).join("");
      if (current) sel.value = current;

      const L = PROGRAM.limits;
      $("f-gpu-trial").max = L.trial_gpu_hours_max;
      $("f-gpu-full").max = L.full_gpu_hours_max;

      $("helper-prompt").textContent = t.helperPrompt(activeDirections().map((d) => d[LANG].title).join(LANG === "zh" ? "、" : ", "));
    }

    renderAuth();
    renderStatus();
  }

  function renderAuth() {
    const t = I18N[LANG];
    const gate = $("auth-gate");
    const copy = $("auth-gate-copy");
    $("github-login").hidden = true;
    $("github-logout").hidden = true;
    if (!AUTH.loaded) {
      gate.dataset.state = "loading";
      copy.textContent = "...";
      return;
    }
    if (!AUTH.configured) {
      gate.dataset.state = "required";
      copy.textContent = t.authUnavailable;
      return;
    }
    if (AUTH.user) {
      gate.dataset.state = "signed-in";
      copy.textContent = t.authSignedIn(AUTH.user.login);
      $("github-logout").hidden = false;
      return;
    }
    gate.dataset.state = "required";
    copy.textContent = t.authRequired;
    $("github-login").hidden = false;
  }

  function leftRevisions(used) {
    return PROGRAM ? Math.max(0, PROGRAM.limits.max_revisions - used) : 0;
  }

  function renderStatus() {
    const t = I18N[LANG];
    const panel = $("status-panel");
    const applyForm = $("apply-form");
    const resultForm = $("result-form");
    const signedIn = Boolean(AUTH.user);

    applyForm.hidden = !signedIn;
    resultForm.hidden = true;
    panel.hidden = true;
    if (!signedIn || !APP) {
      $("apply-button-label").textContent = t.applyButton;
      return;
    }

    const s = APP.status;
    const next = t.statusNext[s];
    const nextText = typeof next === "function"
      ? next(leftRevisions(s === "result_revise" ? APP.result_revisions : APP.revisions))
      : next;
    const reviews = (APP.reviews || []).slice().reverse();
    const reviewHtml = reviews.map(reportHtml).join("");

    panel.hidden = false;
    panel.innerHTML = `
      <div class="status-head">
        <span class="status-title">${escapeHtml(t.statusTitle)} · 0x${escapeHtml(APP.id)}</span>
        <span class="status-badge ${escapeHtml(s)}">${escapeHtml(t.statusLabels[s] || s)}</span>
      </div>
      <p class="status-next">${escapeHtml(nextText || "")}</p>
      ${reviewHtml}`;

    const canRevise = s === "revise" && leftRevisions(APP.revisions) > 0;
    const canNew = ["reject", "result_reject", "full"].includes(s);
    applyForm.hidden = !(canRevise || canNew);
    $("apply-button-label").textContent = canRevise ? t.reviseButton : t.applyButton;
    if (canRevise) fillProposal(APP.proposal);

    const canResult = s === "pass" || (s === "result_revise" && leftRevisions(APP.result_revisions) > 0);
    resultForm.hidden = !canResult;
    if (canResult && APP.result) fillResult(APP.result);
  }

  function labelOf(list, id) {
    const x = PROGRAM && (list || []).find((g) => g.id === id);
    return x ? x[LANG] : id;
  }

  // One review report: summary, evidence, hard gates, compute, quality, decision.
  // Reviews written before v4 only have summary + gates and render the same way.
  function reportHtml(r) {
    const t = I18N[LANG];
    const R = (PROGRAM && PROGRAM.review) || {};
    const row = (name, body) => `<tr><td class="g-name">${escapeHtml(name)}</td><td class="g-text" colspan="2">${escapeHtml(body)}</td></tr>`;
    const block = (title, inner) => `<div class="rp-block"><div class="rp-title">${escapeHtml(title)}</div>${inner}</div>`;
    const gates = (r.gates || []).map((g) => `
      <tr class="${g.status === "pass" ? "ok" : "bad"}">
        <td class="g-name">${escapeHtml(labelOf(PROGRAM && PROGRAM.review_gates, g.id))}</td>
        <td class="g-status">${g.status === "pass" ? t.gatePass : t.gateFail}</td>
        <td class="g-text">${escapeHtml(g.evidence)}${g.status !== "pass" && g.fix ? `<div class="g-fix">→ ${escapeHtml(g.fix)}</div>` : ""}</td>
      </tr>`).join("");
    const verdict = `<span class="verdict ${escapeHtml(r.verdict)}">${escapeHtml(t.verdictLabels[r.verdict] || r.verdict)}</span>`;
    return `
      <div class="review-block">
        <div class="review-head">
          <span>${escapeHtml(t.reviewOf(r.stage))}${r.at ? " · " + new Date(r.at * 1000).toISOString().slice(0, 10) : ""}</span>
          ${verdict}
        </div>
        ${r.summary ? block(t.rp.summary, `<p class="review-summary">${escapeHtml(r.summary)}</p>`) : ""}
        ${(r.evidence || []).length ? block(t.rp.evidence, `<table class="gate-table"><tbody>${r.evidence.map((e) => row(labelOf(R.evidence, e.id), e.finding)).join("")}</tbody></table>`) : ""}
        ${block(t.rp.gates, `<table class="gate-table"><tbody>${gates}</tbody></table>`)}
        ${r.compute_note ? block(t.rp.compute, `<p class="review-summary">${escapeHtml(r.compute_note)}</p>`) : ""}
        ${(r.quality || []).length ? block(t.rp.quality, `<table class="gate-table"><tbody>${r.quality.map((q) => row(labelOf(R.quality, q.id), q.note)).join("")}</tbody></table>`) : ""}
        ${block(t.rp.decision, `<p class="review-summary">${verdict}${r.value ? ` · ${escapeHtml(t.rp.value)} ${escapeHtml(t.valueLabels[r.value] || r.value)}` : ""}</p>`)}
      </div>`;
  }

  function fillProposal(p) {
    if (!p || $("f-question").dataset.filled === APP.id) return;
    $("f-direction").value = p.direction;
    $("f-question").value = p.question;
    $("f-baseline").value = p.baseline;
    $("f-evaluation").value = p.evaluation;
    $("f-plan").value = p.plan;
    $("f-gpu-type").value = p.gpu_type || "";
    $("f-gpu-trial").value = p.gpu_trial;
    $("f-gpu-full").value = p.gpu_full;
    $("f-portfolio").value = p.portfolio;
    $("f-contact").value = p.contact;
    $("f-question").dataset.filled = APP.id;
  }

  function fillResult(r) {
    if ($("r-repo").dataset.filled === APP.id) return;
    $("r-repo").value = r.repo;
    $("r-log").value = r.log;
    $("r-numbers").value = r.numbers;
    $("r-note").value = r.note || "";
    $("r-repo").dataset.filled = APP.id;
  }

  /* --------------------------------------------------------------
     data
     -------------------------------------------------------------- */

  async function loadProgram() {
    try {
      const resp = await fetch("./config/program.json", { cache: "no-store" });
      PROGRAM = await resp.json();
      SAMPLE = await fetch("./config/sample-review.json", { cache: "no-store" }).then((r) => r.json()).catch(() => null);
    } catch (err) {
      console.error("[program]", err);
    }
  }

  async function loadAuth() {
    if (/^\/p\/[a-zA-Z0-9_-]+\//.test(location.pathname)) {
      AUTH = { loaded: true, configured: false, user: null };
      return;
    }
    try {
      const resp = await fetch("/api/auth/me", { cache: "no-store" });
      if (!resp.ok) throw new Error(`http_${resp.status}`);
      const data = await resp.json();
      AUTH = { loaded: true, configured: Boolean(data.configured), user: data.user || null };
    } catch {
      AUTH = { loaded: true, configured: false, user: null };
    }
  }

  async function loadMine() {
    APP = null;
    if (!AUTH.user) return;
    try {
      const resp = await fetch("/api/my", { cache: "no-store" });
      const data = await resp.json();
      APP = data.application || null;
    } catch (err) {
      console.error("[my]", err);
    }
  }

  /* --------------------------------------------------------------
     forms
     -------------------------------------------------------------- */

  const FIELD_IDS = {
    direction: "f-direction", question: "f-question", baseline: "f-baseline", evaluation: "f-evaluation",
    plan: "f-plan", gpu_type: "f-gpu-type", gpu_trial: "f-gpu-trial", gpu_full: "f-gpu-full", portfolio: "f-portfolio", contact: "f-contact",
    repo: "r-repo", log: "r-log", numbers: "r-numbers", note: "r-note",
  };

  function clearFieldErrors(form) {
    form.querySelectorAll(".field-error").forEach((el) => el.remove());
    form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
  }

  function showFieldErrors(details) {
    const t = I18N[LANG];
    (details || []).forEach((k) => {
      const el = $(FIELD_IDS[k]);
      if (!el) return;
      el.classList.add("invalid");
      const msg = document.createElement("div");
      msg.className = "field-error";
      msg.textContent = t.fieldErrors[k] || k;
      el.insertAdjacentElement("afterend", msg);
    });
  }

  async function post(form, feedbackId, payload) {
    const t = I18N[LANG];
    const fb = $(feedbackId);
    const btn = form.querySelector("button[type=submit]");
    clearFieldErrors(form);
    fb.className = "submit-feedback visible";
    fb.textContent = t.sending;
    btn.disabled = true;
    try {
      const resp = await fetch("/api/apply", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        fb.className = "submit-feedback visible error";
        fb.textContent = t.errors[data.error] || `[${resp.status}] ${data.error || "error"}`;
        showFieldErrors(data.details);
        return;
      }
      fb.textContent = t.okSent;
      await loadMine();
      renderStatus();
      $("status-panel").scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      fb.className = "submit-feedback visible error";
      fb.textContent = "[network] " + (err && err.message ? err.message : "unreachable");
    } finally {
      btn.disabled = false;
    }
  }

  function wireForms() {
    const val = (id) => $(id).value.trim();
    $("apply-form").addEventListener("submit", (e) => {
      e.preventDefault();
      post($("apply-form"), "apply-feedback", {
        kind: "proposal",
        direction: val("f-direction"),
        question: val("f-question"),
        baseline: val("f-baseline"),
        evaluation: val("f-evaluation"),
        plan: val("f-plan"),
        gpu_type: val("f-gpu-type"),
        gpu_trial: Number(val("f-gpu-trial")),
        gpu_full: Number(val("f-gpu-full")),
        portfolio: val("f-portfolio"),
        contact: val("f-contact"),
      });
    });
    $("result-form").addEventListener("submit", (e) => {
      e.preventDefault();
      post($("result-form"), "result-feedback", {
        kind: "result",
        repo: val("r-repo"),
        log: val("r-log"),
        numbers: val("r-numbers"),
        note: val("r-note"),
      });
    });
    $("github-logout").addEventListener("click", async () => {
      await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
      AUTH.user = null;
      APP = null;
      render();
    });
    $("helper-copy").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("helper-prompt").textContent);
        $("helper-copy").textContent = I18N[LANG].helperCopied;
        setTimeout(() => ($("helper-copy").textContent = I18N[LANG].helperCopy), 1500);
      } catch (_) {}
    });
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.addEventListener("click", () => {
        LANG = b.getAttribute("data-lang");
        try { localStorage.setItem("ti.lang", LANG); } catch (_) {}
        render();
      });
    });
  }

  /* --------------------------------------------------------------
     visuals
     -------------------------------------------------------------- */

  /* --------------------------------------------------------------
     ascii hero art — procedural noise field
     characters form a soft "emerging" pattern
     -------------------------------------------------------------- */

  function renderAsciiArt() {
    const el = document.getElementById("ascii-art");
    if (!el) return;

    const cols = 54;
    const rows = 14;
    const chars = " ...::--==++**#@".split("");
    let t = 0;

    function cell(x, y, t) {
      // Normalize to [-1, 1] centered
      const nx = (x / cols) * 2 - 1;
      const ny = (y / rows) * 2 - 1;
      // Radial falloff (sphere-ish intensity)
      const r = Math.sqrt(nx * nx + ny * ny * 1.9);
      const radial = Math.max(0, 1 - r * 1.05);
      // Pseudo-noise via multi-frequency sin
      const n =
        Math.sin(x * 0.24 + y * 0.19 + t * 0.6) * 0.5 +
        Math.sin(x * 0.11 - y * 0.31 + t * 0.4) * 0.3 +
        Math.sin((x + y) * 0.37 + t * 0.9) * 0.2;
      const v = radial * 0.85 + n * 0.25;
      const idx = Math.max(0, Math.min(chars.length - 1, Math.round(v * (chars.length - 1))));
      return chars[idx];
    }

    function frame() {
      let out = "";
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          out += cell(x, y, t);
        }
        if (y < rows - 1) out += "\n";
      }
      el.textContent = out;
    }

    frame();
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    setInterval(() => {
      t += 0.06;
      frame();
    }, 220);
  }

  /* --------------------------------------------------------------
     background node topology (Swiss light paper + ember pulses)
     -------------------------------------------------------------- */

  function startTopology() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const canvas = document.getElementById("topology");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let nodes = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function seed() {
      const target = Math.min(48, Math.round((width * height) / 26000));
      nodes = [];
      for (let i = 0; i < target; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.14,
          vy: (Math.random() - 0.5) * 0.14,
          r: 1.1 + Math.random() * 1.3,
          pulse: 0,
          nextPulseAt: performance.now() + 4000 + Math.random() * 9000,
        });
      }
    }

    const LINK_DIST = 130;

    function frame(now) {
      ctx.clearRect(0, 0, width, height);

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK_DIST) {
            const alpha = (1 - d / LINK_DIST) * 0.12;
            ctx.strokeStyle = "rgba(22, 24, 27, " + alpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (now > n.nextPulseAt) {
          n.pulse = 1;
          n.nextPulseAt = now + 6000 + Math.random() * 10000;
        }

        if (n.pulse > 0.02) {
          ctx.fillStyle = "rgba(194, 65, 12, " + (0.35 + n.pulse * 0.45).toFixed(3) + ")";
        } else {
          ctx.fillStyle = "rgba(82, 88, 102, 0.28)";
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + n.pulse * 1.1, 0, Math.PI * 2);
        ctx.fill();

        if (n.pulse > 0.02) {
          const ringR = n.r + (1 - n.pulse) * 20;
          const ringAlpha = n.pulse * 0.32;
          ctx.strokeStyle = "rgba(194, 65, 12, " + ringAlpha.toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, ringR, 0, Math.PI * 2);
          ctx.stroke();
          n.pulse *= 0.94;
          if (n.pulse < 0.02) n.pulse = 0;
        }
      }

      requestAnimationFrame(frame);
    }

    window.addEventListener("resize", resize, { passive: true });
    resize();
    requestAnimationFrame(frame);
  }

  /* --------------------------------------------------------------
     boot
     -------------------------------------------------------------- */

  document.addEventListener("DOMContentLoaded", async () => {
    const boot = (name, fn) => {
      try { fn(); } catch (err) { console.error(`[boot:${name}]`, err); }
    };
    boot("ascii", renderAsciiArt);
    boot("topology", startTopology);
    boot("forms", wireForms);
    boot("render", render);
    await Promise.all([loadProgram(), loadAuth()]);
    await loadMine();
    boot("render", render);
  });
})();
