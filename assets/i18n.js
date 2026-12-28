// AIECG Multi-Language & Domain Registry (zh-CN / en / ja)
// Offline-first, zero-build, compatible with file:// and GitHub Pages.
(function (global) {
  const SUPPORTED_LANGS = ['zh-CN', 'en', 'ja'];
  const LANG_META = {
    'zh-CN': { code: 'zh-CN', label: '简体中文', short: '中文', htmlLang: 'zh-CN' },
    'en': { code: 'en', label: 'English', short: 'EN', htmlLang: 'en' },
    'ja': { code: 'ja', label: '日本語', short: '日本語', htmlLang: 'ja' }
  };

  const CATEGORIES = [
    { id: 'all', icon: 'layout-grid', ink: '#475569', tint: '#f1f5f9', label: { 'zh-CN': '全部分类', en: 'All Categories', ja: 'すべて' } },
    { id: 'coding', icon: 'code-xml', ink: '#3575eb', tint: '#e9f1ff', label: { 'zh-CN': '编程开发', en: 'Coding & Dev', ja: '開発・エンジニア' } },
    { id: 'writing', icon: 'pen-line', ink: '#9153dd', tint: '#f2eaff', label: { 'zh-CN': '内容写作', en: 'Writing & Content', ja: 'ライティング' } },
    { id: 'product', icon: 'briefcase', ink: '#ee7027', tint: '#ffefdf', label: { 'zh-CN': '产品运营', en: 'Product & Growth', ja: 'プロダクト・運用' } },
    { id: 'design', icon: 'palette', ink: '#dc538b', tint: '#feeaf2', label: { 'zh-CN': '创意设计', en: 'Design & Creative', ja: 'デザイン・創作' } },
    { id: 'data', icon: 'chart-column', ink: '#0c9d80', tint: '#dcf8f1', label: { 'zh-CN': '数据分析', en: 'Data & Analytics', ja: 'データ分析' } },
    { id: 'workplace', icon: 'coffee', ink: '#b67a0b', tint: '#fff4cf', label: { 'zh-CN': '职场效率', en: 'Workplace & Ops', ja: '業務効率化' } },
    { id: 'business', icon: 'landmark', ink: '#3275c6', tint: '#e6f2ff', label: { 'zh-CN': '商业金融', en: 'Business & Legal', ja: 'ビジネス・法務' } },
    { id: 'academia', icon: 'graduation-cap', ink: '#6558d5', tint: '#eeebff', label: { 'zh-CN': '学术教育', en: 'Academia & Study', ja: '学術・教育' } },
    { id: 'medical', icon: 'heart-pulse', ink: '#e35358', tint: '#ffe8e8', label: { 'zh-CN': '医疗健康', en: 'Medical & Health', ja: '医療・ヘルスケア' } },
    { id: 'humanities', icon: 'book-open', ink: '#008f97', tint: '#dff7f7', label: { 'zh-CN': '心理人文', en: 'Psychology & Culture', ja: '心理・人文学' } }
  ];

  const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

  const LEGACY_CATEGORY_TO_ID = {
    '全部分类': 'all',
    '编程开发': 'coding', '软件研发与架构': 'coding', tech: 'coding', category_编程开发: 'coding',
    '内容写作': 'writing', '内容营销与翻译': 'writing', media: 'writing', category_内容写作: 'writing',
    '产品运营': 'product', category_产品运营: 'product',
    '创意设计': 'design', category_创意设计: 'design',
    '数据分析': 'data', category_数据分析: 'data',
    '职场效率': 'workplace', category_职场效率: 'workplace',
    '商业金融': 'business', '商业金融与法务': 'business', finance: 'business', category_商业金融: 'business',
    '学术教育': 'academia', '学术科研与教育': 'academia', academia: 'academia', category_学术教育: 'academia',
    '医疗健康': 'medical', '医疗健康与生科': 'medical', medical: 'medical', category_医疗健康: 'medical',
    '心理人文': 'humanities', '心理咨询与管理': 'humanities', '国学人文与易学': 'humanities', psychology: 'humanities', humanities: 'humanities', category_心理人文: 'humanities'
  };

  const MATERIAL_TYPES = [
    {
      id: 'raw_text',
      legacy: ['原始素材/文本', '原始素材 / 文本'],
      label: { 'zh-CN': '原始素材 / 文本', en: 'Raw Source / Text', ja: '元資料・テキスト' }
    },
    {
      id: 'code_logs',
      legacy: ['报错日志与代码片段', '报错日志 / 代码片段'],
      label: { 'zh-CN': '报错日志 / 代码片段', en: 'Error Logs & Code', ja: 'エラーログ・コード断片' }
    },
    {
      id: 'finance_legal',
      legacy: ['财报数据与商业条款', '财报数据 / 合同条款'],
      label: { 'zh-CN': '财报数据 / 合同条款', en: 'Financials & Contract Clauses', ja: '財務データ・契約条項' }
    },
    {
      id: 'medical_lit',
      legacy: ['病历摘要与文献数据', '临床摘要 / 文献数据'],
      label: { 'zh-CN': '临床摘要 / 文献数据', en: 'Clinical Summary & Literature', ja: '臨床サマリー・文献データ' }
    },
    {
      id: 'academic_paper',
      legacy: ['学术论文与实验结果', '论文原文 / 实验数据'],
      label: { 'zh-CN': '论文原文 / 实验数据', en: 'Research Paper & Experiments', ja: '論文原稿・実験結果' }
    },
    {
      id: 'classics_divination',
      legacy: ['古典原典与命理盘面', '古文原典 / 盘面象意'],
      label: { 'zh-CN': '古文原典 / 盘面象意', en: 'Classical Texts & Case Charts', ja: '古典原典・命理チャート' }
    },
    {
      id: 'interview_case',
      legacy: ['访谈记录与案例自述', '访谈记录 / 案例自述'],
      label: { 'zh-CN': '访谈记录 / 案例自述', en: 'Interview Notes & Case Narrative', ja: 'インタビュー記録・事例メモ' }
    }
  ];

  const OUTPUT_FORMATS = [
    {
      id: 'markdown_list',
      legacy: ['结构化 Markdown 清单', '结构化 Markdown 清单（层级分明，核心结论加粗）'],
      label: { 'zh-CN': '结构化 Markdown 清单', en: 'Structured Markdown Checklist', ja: '構造化 Markdown リスト' },
      prompt: {
        'zh-CN': '结构化 Markdown 清单（层级分明，核心结论加粗）',
        en: 'Structured Markdown checklist with clear hierarchy and bolded key conclusions',
        ja: '階層が明確で重要結論を太字にした構造化 Markdown リスト'
      }
    },
    {
      id: 'matrix_tree',
      legacy: ['多维度对比矩阵表 + 决策树', '多维度 Markdown 对比矩阵表 + 场景决策树'],
      label: { 'zh-CN': '多维度对比矩阵表 + 决策树', en: 'Comparison Matrix + Decision Tree', ja: '多軸比較マトリクス＋意思決定ツリー' },
      prompt: {
        'zh-CN': '多维度 Markdown 对比矩阵表 + 场景决策树',
        en: 'Multi-dimensional Markdown comparison matrix plus scenario-based decision tree',
        ja: '多軸の Markdown 比較表＋シナリオ別意思決定ツリー'
      }
    },
    {
      id: 'satcom_budget',
      legacy: ['链路预算与关键参数对比表 + 物理层/协议栈根因排查清单 + 工程权衡（Trade-off）建议'],
      label: { 'zh-CN': '链路预算对比表 + 根因排查 + Trade-off', en: 'Link Budget Table + Root-Cause + Trade-offs', ja: 'リンクバジェット表＋原因調査＋トレードオフ' },
      prompt: {
        'zh-CN': '链路预算与关键参数对比表 + 物理层/协议栈根因排查清单 + 工程权衡（Trade-off）建议',
        en: 'Link budget & parameter table + PHY/protocol root-cause checklist + engineering trade-offs',
        ja: 'リンクバジェット・主要パラメータ比較表＋物理層/プロトコル原因調査リスト＋工学的トレードオフ提案'
      }
    },
    {
      id: 'three_stage',
      legacy: ['三段式报告（假设 → 验证动作 → 修复）', '三段式排查/分析报告（假设排序 → 验证动作 → 落地修复）'],
      label: { 'zh-CN': '三段式报告（假设 → 验证 → 修复）', en: '3-Stage Report (Hypotheses → Verify → Fix)', ja: '3段階レポート（仮説→検証→修正）' },
      prompt: {
        'zh-CN': '三段式排查/分析报告（假设排序 → 验证动作 → 落地修复）',
        en: 'Three-stage report: ranked hypotheses → concrete verification steps → actionable fix',
        ja: '3段階分析レポート（優先順位付き仮説 → 検証手順 → 実行可能な修正案）'
      }
    },
    {
      id: 'deliverable_notes',
      legacy: ['定稿交付物 + 逐点批注', '主推定稿交付物 + 关键决策/术语逐点批注'],
      label: { 'zh-CN': '定稿交付物 + 逐点批注', en: 'Final Deliverable + Point-by-Point Notes', ja: '完成版成果物＋項目別解説ノート' },
      prompt: {
        'zh-CN': '主推定稿交付物 + 关键决策/术语逐点批注',
        en: 'Ready-to-use final deliverable followed by point-by-point rationale and terminology annotations',
        ja: 'そのまま使える完成版成果物＋重要な判断根拠・用語の逐条解説'
      }
    },
    {
      id: 'tldr_deep',
      legacy: ['TL;DR 高管摘要 + 深度推演', '先给 3 句话高管摘要（TL;DR），再展开深度推演'],
      label: { 'zh-CN': 'TL;DR 高管摘要 + 深度推演', en: 'Executive TL;DR + Deep Dive', ja: 'エグゼクティブ要約（TL;DR）＋深掘り分析' },
      prompt: {
        'zh-CN': '先给 3 句话高管摘要（TL;DR），再展开深度推演',
        en: '3-sentence executive TL;DR first, followed by structured deep-dive analysis',
        ja: '最初に3文の要旨（TL;DR）を示し、その後に構造化された深掘り分析を展開'
      }
    },
    {
      id: 'strict_json',
      legacy: ['严格合法的纯 JSON 对象（不包含任何 Markdown 寒暄）', '纯 JSON 结构化数据'],
      label: { 'zh-CN': '纯 JSON 结构化数据', en: 'Strict JSON Output Only', ja: '厳密な純粋 JSON 出力' },
      prompt: {
        'zh-CN': '严格合法的纯 JSON 对象（不包含任何 Markdown 代码围栏或寒暄说明）',
        en: 'Strictly valid raw JSON object only (no Markdown fences, no prose preamble or trailing commentary)',
        ja: '厳密に有効な純粋 JSON オブジェクトのみ（Markdown コードブロックや前置き・補足文を含めない）'
      }
    }
  ];

  const GUARDRAILS = [
    {
      id: 'c_evidence_only',
      text: {
        'zh-CN': '严格依据给定上下文作答；信息不足之处明确列出【待确认假设】，不自行脑补事实',
        en: 'Ground every claim strictly in the provided context; list missing facts under [Assumptions to Confirm] instead of fabricating details',
        ja: '提供されたコンテキストのみに基づいて回答し、情報不足の点は【要確認の前提】として明示し推測や捏造を行わない'
      }
    },
    {
      id: 'c_hypothesis_first',
      text: {
        'zh-CN': '先输出核心结论框架或按置信度排序的假设列表，再展开具体推演细节',
        en: 'Present the core conclusion or confidence-ranked hypotheses first, then expand supporting details',
        ja: '最初に核心結論または信頼度順の仮説一覧を提示し、その後に詳細な根拠を展開する'
      },
      reasoningText: {
        'zh-CN': '按置信度或风险优先级排序输出最终结论与关键依据',
        en: 'Rank final conclusions and supporting evidence by confidence or risk severity',
        ja: '最終結論と主要根拠を信頼度またはリスク優先度順に整理して出力する'
      }
    },
    {
      id: 'c_keep_contract',
      text: {
        'zh-CN': '保持原有接口签名、核心术语或原文核心语义完整，仅做目标范围内的精准增量修改',
        en: 'Preserve existing API signatures, domain terminology, and core intent; make only scoped, minimal incremental changes',
        ja: '既存のインターフェース署名・専門用語・原文の核心的意図を保持し、対象範囲内の最小限の差分変更にとどめる'
      }
    },
    {
      id: 'c_edge_cases',
      text: {
        'zh-CN': '显式指出边界条件、适用前提、潜在副作用及反例场景',
        en: 'Explicitly call out boundary conditions, prerequisites, potential side effects, and counterexamples',
        ja: '境界条件、適用前提、潜在的な副作用、および反例シナリオを明示する'
      }
    },
    {
      id: 'c_verifiable',
      text: {
        'zh-CN': '每项结论或建议均附带可执行的验证动作、量化指标或原文依据出处',
        en: 'Attach an executable verification step, quantitative metric, or direct source quote to every recommendation',
        ja: '各結論・提案には実行可能な検証手順、定量指標、または原文の根拠箇所を必ず添える'
      }
    },
    {
      id: 'c_concise',
      text: {
        'zh-CN': '省略寒暄客套与正确但无用的背景铺垫，直接切入高信息密度交付物',
        en: 'Skip pleasantries and generic filler; deliver high-signal output directly',
        ja: '挨拶や一般的な前置きを省き、情報密度の高い成果物を直接提示する'
      }
    }
  ];

  const MODEL_PROFILES = [
    {
      id: 'standard',
      vendor: 'Universal',
      short: { 'zh-CN': '通用标准', en: 'Universal', ja: '汎用標準' },
      name: { 'zh-CN': '通用五段契约', en: 'Universal Contract', ja: '汎用5段契約' },
      models: 'All LLMs',
      hint: {
        'zh-CN': '通用均衡模式：五段式角色锚定、三重引号素材隔离与明确验收标准，适配各类对话模型。',
        en: 'Balanced 5-section contract with role anchoring, triple-quote input isolation, and clear acceptance criteria.',
        ja: '役割定義・三重引用符による素材隔離・明確な検収基準を備えた汎用5段構成。あらゆる対話モデルに対応。'
      }
    },
    {
      id: 'openai',
      vendor: 'OpenAI',
      short: { 'zh-CN': 'OpenAI', en: 'OpenAI', ja: 'OpenAI' },
      name: { 'zh-CN': 'OpenAI · GPT 系列', en: 'OpenAI · GPT Series', ja: 'OpenAI・GPT 系列' },
      models: 'GPT-5 / GPT-4.1',
      hint: {
        'zh-CN': '遵循 OpenAI 官方指南：采用 # Identity → # Instructions → # Examples → # Context 顺序（利于前缀缓存与指令精准遵循），明确交付验收标准。',
        en: 'Follows OpenAI official guide: # Identity → # Instructions → # Examples → # Context ordering for prefix caching and surgical instruction adherence.',
        ja: 'OpenAI公式ガイド準拠：# Identity → # Instructions → # Examples → # Context の順序（プレフィックスキャッシュと厳密な指示追従に最適）で構成。'
      }
    },
    {
      id: 'claude',
      vendor: 'Anthropic',
      short: { 'zh-CN': 'Claude', en: 'Claude', ja: 'Claude' },
      name: { 'zh-CN': 'Anthropic · Claude 系列', en: 'Anthropic · Claude', ja: 'Anthropic・Claude' },
      models: 'Claude 4 / Sonnet / Opus',
      hint: {
        'zh-CN': '遵循 Anthropic Claude 4 指南：采用语义 XML 标签高精隔离，将长上下文置顶、任务与约束置底，并用温和正向措辞说明规则动机。',
        en: 'Follows Anthropic Claude 4 best practices: consistent XML tags, long context placed near the top before instructions, and calm motivation-backed rules.',
        ja: 'Anthropic Claude 4 ガイド準拠：一貫したXMLタグ構造、長文コンテキストを上部・指示を下部に配置し、ルールの意図を穏やかな肯定表現で明示。'
      }
    },
    {
      id: 'gemini',
      vendor: 'Google',
      short: { 'zh-CN': 'Gemini', en: 'Gemini', ja: 'Gemini' },
      name: { 'zh-CN': 'Google · Gemini 系列', en: 'Google · Gemini', ja: 'Google・Gemini' },
      models: 'Gemini 2.5 / 3',
      hint: {
        'zh-CN': '遵循 Google Gemini 官方策略：采用“先给完整上下文素材，末尾锚定具体任务与输出格式”结构，避免长输入漏读后半段。',
        en: 'Follows Google Gemini prompting guide: supplies full source context FIRST and anchors the concrete task & output schema at the very END.',
        ja: 'Google Gemini 公式戦略準拠：ソース資料を最初にすべて提示し、具体的なタスクと出力スキーマを末尾に固定することで長文の読み飛ばしを防止。'
      }
    },
    {
      id: 'deepseek',
      vendor: 'DeepSeek',
      short: { 'zh-CN': 'DeepSeek', en: 'DeepSeek', ja: 'DeepSeek' },
      name: { 'zh-CN': 'DeepSeek · 推理模型', en: 'DeepSeek · Reasoning', ja: 'DeepSeek・推論モデル' },
      models: 'DeepSeek-R1 / V3 / o3',
      hint: {
        'zh-CN': '遵循 DeepSeek-R1 / 推理模型建议：合并为单轮直接用户指令，剔除过程式思维链干预词；官方提示 R1 零样本效果更佳，样例仅作格式参考。',
        en: 'Tailored for DeepSeek-R1 / o3 reasoning models: single direct user prompt, strips procedural CoT micromanagement, and treats few-shot as format schema only.',
        ja: 'DeepSeek-R1 / o3 推論モデル向け最適化：単一ユーザープロンプトに統合し思考手順の過剰指定を排除。Few-Shotは推論を阻害しない出力形式参照として扱う。'
      }
    },
    {
      id: 'qwen',
      vendor: 'Alibaba',
      short: { 'zh-CN': '通义 Qwen', en: 'Qwen', ja: 'Qwen' },
      name: { 'zh-CN': '阿里通义 · Qwen 系列', en: 'Alibaba · Qwen Series', ja: 'Alibaba・Qwen 系列' },
      models: 'Qwen3 / Qwen3.5 / Max',
      hint: {
        'zh-CN': '遵循通义千问 Qwen3 最佳实践：采用清晰的分段标题与推理算力聚焦指引（将思考集中于核心权衡而非复述输入），适合中英双语与混合思考模式。',
        en: 'Follows Qwen3 best practices: crisp section headers with reasoning-budget focus (spend thinking on key trade-offs rather than restating input).',
        ja: 'Qwen3 ベストプラクティス準拠：明確なセクション見出しと推論配分ガイド（入力の反復ではなく核心判断に思考を集中）を付与。'
      }
    }
  ];

  const MODEL_ALIASES = {
    xml: 'claude',
    reasoning: 'deepseek'
  };

  function normalizeModelProfile(mode) {
    if (!mode) return 'standard';
    if (MODEL_ALIASES[mode]) return MODEL_ALIASES[mode];
    return MODEL_PROFILES.some(m => m.id === mode) ? mode : 'standard';
  }

  function normalizeCategoryId(raw) {
    if (!raw) return 'coding';
    if (CATEGORY_MAP[raw]) return raw;
    return LEGACY_CATEGORY_TO_ID[raw] || 'coding';
  }

  function normalizeMaterialTypeId(raw) {
    if (!raw) return 'raw_text';
    if (MATERIAL_TYPES.some(m => m.id === raw)) return raw;
    const found = MATERIAL_TYPES.find(m => m.legacy.includes(raw));
    return found ? found.id : 'raw_text';
  }

  function normalizeOutputFormatId(raw) {
    if (!raw) return 'markdown_list';
    if (OUTPUT_FORMATS.some(f => f.id === raw)) return raw;
    const found = OUTPUT_FORMATS.find(f => f.legacy.includes(raw));
    return found ? found.id : raw; // keep custom string if user entered custom format
  }

  function getOutputFormatText(idOrCustom, lang) {
    const found = OUTPUT_FORMATS.find(f => f.id === idOrCustom || f.legacy.includes(idOrCustom));
    if (found) return found.prompt[lang] || found.prompt['zh-CN'];
    return idOrCustom || OUTPUT_FORMATS[0].prompt[lang] || OUTPUT_FORMATS[0].prompt['zh-CN'];
  }

  function getMaterialTypeLabel(idOrLegacy, lang) {
    const found = MATERIAL_TYPES.find(m => m.id === idOrLegacy || m.legacy.includes(idOrLegacy));
    if (found) return found.label[lang] || found.label['zh-CN'];
    return idOrLegacy || MATERIAL_TYPES[0].label[lang];
  }

  function getCategoryLabel(idOrLegacy, lang) {
    const id = normalizeCategoryId(idOrLegacy);
    const cat = CATEGORY_MAP[id] || CATEGORY_MAP.coding;
    return cat.label[lang] || cat.label['zh-CN'];
  }

  const UI = {
    'zh-CN': {
      galleryTitle: 'AIECG · AI 提示词广场与多模型契约库',
      galleryDesc: '探索多语言高信噪比 AI 提示词与行业技能，按 OpenAI / Claude / Gemini / DeepSeek / Qwen 模型一键优化，支持离线使用。',
      workbenchTitle: 'AI 执行契约生成器 · 多模型高信噪比提示词工作台',
      navGallery: '提示词广场',
      navFavorites: '我的收藏',
      navWorkbench: '契约工作台',
      navGitHub: 'GitHub 项目',
      toggleTheme: '切换深色模式',
      switchLang: '切换界面语言',
      heroTitleHtml: '发现好用的 <em>AI 提示词</em>',
      heroFavTitleHtml: '我的<em>收藏</em>',
      heroIntro: '精选 {count} 条高质量提示词，覆盖 {cats} 个专业领域，支持 6 大模型厂商定向优化与中/英/日三语切换',
      heroFavIntro: '收藏常用提示词，随时在当前浏览器中按目标模型一键优化与复制。',
      searchPlaceholder: '搜索提示词、角色、行业技能或场景…',
      searchAria: '搜索提示词',
      searchBtn: '搜索',
      hotLabel: '热门搜索',
      hotTags: ['代码审查', '深度洞察', 'SQL 优化', '产品经理', 'A/B 实验', '面试教练'],
      sidebarHeading: '行业分类',
      typeAll: '全部提示词',
      typeRole: '角色扮演',
      typeSkill: '行业技能',
      sortFeatured: '精选推荐',
      sortVotes: '社区赞同',
      sortTitle: '名称排序',
      gridView: '网格视图',
      listView: '列表视图',
      loadMore: '加载更多',
      copyQuick: '复制',
      votesSuffix: '票',
      bookmarkAria: '收藏 {title}',
      copyAria: '复制 {title}',
      statusTotal: '共 {n} 条',
      statusNoFav: '暂无收藏，点击卡片右上角的书签即可收藏。',
      statusEmpty: '没有匹配的提示词',
      statusVotesNote: ' · 按社区原作赞同票排序，未提供票数的条目排在最后',
      browseGallery: '浏览广场',
      resetFilters: '重置筛选',
      modalModelLabel: '目标模型优化',
      modalPromptLangLabel: '输出语言',
      modalContentLabel: '已优化提示词 · 可直接编辑',
      modalShare: '分享链接',
      modalWorkbench: '在工作台精调',
      modalCopy: '复制提示词',
      modalClose: '关闭',
      metaBuiltin: 'AIECG 内置专家角色 · 工作台含完整行业实战示例',
      metaCurated: 'AIECG 精选原创 · 融合主流工程与业务最佳实践',
      metaAnthropicInspired: '灵感源自 Anthropic 官方提示词库 · 结构化改编',
      metaOpenAIInspired: '灵感源自 OpenAI Academy 实战提示词包 · 结构化改编',
      metaPromptsChat: ' · CC0 改编 · 原作 {votes} 票',
      metaFabric: ' · MIT 结构化改编',
      toastCopied: '提示词已复制（{model}）',
      toastShareCopied: '已复制模板分享链接',
      toastCopyFail: '复制失败，请在详情中手动复制',
      toastStorageLimit: '浏览器限制存储，更改仅在本次访问有效',
      footerText: 'AIECG · 纯本地离线运行，收藏与草稿仅存于当前浏览器',
      // Workbench strings
      wbTitle: '契约工作台',
      wbDraftSaved: '草稿已自动保存',
      wbDraftSaving: '正在保存草稿…',
      wbDraftRestored: '已恢复上次草稿',
      wbDraftError: '草稿保存不可用（存储受限）',
      wbDraftTooltip: '工作台改动会自动保存在本机浏览器',
      wbReset: '清空重置',
      wbVault: '本地契约资产库',
      wbStep1: '选择行业角色与核心评判标准',
      wbRoleSearch: '搜索角色 / 技能 / 关键词...',
      wbRoleTune: '角色坐标系微调（可直接修改下方参数）',
      wbLoadDemo: '载入当前角色或技能模板',
      wbRoleTitleLabel: '角色定位（支持自定义）',
      wbRoleTitlePlaceholder: '如：资深系统架构师',
      wbRoleLensLabel: '专业视角、评判准则与方法论',
      wbRoleLensPlaceholder: '如：以第一性原理与边界条件为核心，优先给出可验证排查假设',
      wbNoRoleMatch: '未找到匹配“{q}”的预设角色，你可以直接在下方自定义角色名称与评判标准。',
      wbStep2: '上下文与原始输入材料',
      wbInjectionBadge: '已启用边界分隔符隔离（防指令注入）',
      wbContextEnvLabel: '运行环境 / 业务背景 / 目标受众',
      wbContextEnvPlaceholder: '例：生产环境 K8s + Go 1.22；或：面向非技术背景董事会的并购尽调汇报',
      wbMaterialTypeLabel: '输入素材类型标签',
      wbInputMaterialLabel: '待处理原始材料（粘贴日志、合同、文献、原文或病例等）',
      wbInputMaterialPlaceholder: '在此粘贴你要让 AI 严格依据的事实材料。留空则自动生成带占位符的标准契约模板...',
      wbCharUnit: '字',
      wbStep3: '单一核心任务与正向执行护栏',
      wbPositiveTip: '正向指令比单纯“不要做某事”更有效',
      wbTaskGoalLabel: '核心交付目标（用动宾短语写清唯一主目标）',
      wbTaskGoalPlaceholder: '例：定位数据库连接池耗尽的 Top 3 根因，并给出零停机验证步骤',
      wbGuardrailsLabel: '高信噪比正向护栏（点击勾选/取消）',
      wbCustomConstraintsLabel: '领域专属约束与边界红线（每行一条）',
      wbCustomConstraintsPlaceholder: '例：\n仅输出修改后的增量补丁，保持原有对外函数签名不变\n每项结论必须引用输入材料中的具体条款编号或原文依据',
      wbFewShotToggle: '高级增强：添加 Few-Shot 少样本示范（输入 → 期望输出样例）',
      wbFewShotActive: '已启用',
      wbFewShotDesc: '当任务涉及特定分类标准、独特文风或严苛 JSON 字段映射时，提供 1 组对照样例可大幅提升命中率。（DeepSeek-R1 推理模式将自动转为格式参照）',
      wbFewShotInput: '示范输入（Sample Input）',
      wbFewShotInputPh: '例：用户反馈：页面转圈 10 秒后白屏',
      wbFewShotOutput: '期望输出（Expected Output）',
      wbFewShotOutputPh: '例：[一级分类: 前端超时] | [疑似模块: 首屏接口聚合] | [排查优先级: P0]',
      wbStep4: '输出格式、验收标准与补充备注',
      wbStep4Tip: '定义“什么才算交付合格”',
      wbOutputFormatLabel: '交付载体结构',
      wbOutputHighlightLabel: '核心验收维度（重点突出内容）',
      wbOutputHighlightPlaceholder: '如：可验证命令、风险等级量化、核心取舍依据',
      wbExtraNotesLabel: '补充备注说明（通用契约格式之外的特殊要求）',
      wbExtraNotesTip: '仅在填写时输出至契约末尾',
      wbExtraNotesPlaceholder: '填写标准契约之外的补充说明：例如先向我反问 3 个澄清问题再开始执行、指定文风基调、特殊合规声明或交互约定...',
      wbMeterTitle: '提示词信噪比与契约护栏检测',
      wbGuardRole: '角色边界',
      wbGuardContext: '素材隔离',
      wbGuardConstraint: '正向护栏',
      wbGuardFormat: '验收标准',
      wbEffNeedGoal: '待补充核心任务目标',
      wbEffGold: '黄金高信噪比区间',
      wbEffLong: '指令偏长 · 注意精简噪音',
      wbEffLean: '精简骨架已就绪',
      wbEngineHeading: '多厂商模型定向优化引擎',
      wbPromptLangFollow: '跟随界面',
      wbPromptLangLabel: '契约语言',
      wbDeepSeekFewShotWarn: '提示：DeepSeek-R1 官方建议零样本提问，已自动将您的 Few-Shot 样例降权为纯输出格式参考，避免干扰推理链。',
      wbClaudeLongContextTip: '已触发长上下文优化：将 <input_material> 置于指令之前，符合 Anthropic 长文档检索最佳实践。',
      wbCopyContract: '一键复制完整执行契约',
      wbSaveTemplate: '沉淀为本地模板',
      wbExportMd: '导出 .md',
      wbExportJson: '导出 JSON',
      wbSaveModalTitle: '沉淀至本地契约资产库',
      wbTplNameLabel: '契约模板名称 *',
      wbTplNamePh: '例：投行并购财报风险尽调契约',
      wbTplIndustryLabel: '所属行业分类标签',
      wbTplIndustryPh: '例：商业金融与法务',
      wbStripMaterial: '保存时自动抽空“具体原始素材”（保留契约骨架，方便下次直接填入新数据）',
      wbCancel: '取消',
      wbConfirmSave: '确认沉淀',
      wbVaultSearchPh: '按名称、角色或行业筛选已保存模板...',
      wbVaultExport: '导出 JSON 备份',
      wbVaultImport: '导入 JSON 备份',
      wbVaultFooter: '模板仅存于当前浏览器本地（localStorage）。换设备或清理缓存前请先导出备份；导入支持合并去重，不会删除现有模板。',
      wbVaultEmptyTitle: '暂无匹配的契约模板',
      wbVaultEmptyDesc: '调整搜索词，或在工作台点击“沉淀为本地模板”积累你的专属资产。',
      wbVaultRolePrefix: '角色：',
      wbVaultUnspecified: '未指定',
      wbVaultLoadBtn: '载入工作台使用',
      wbVaultDeleteTitle: '删除',
      wbToastSwitchedRole: '已切换角色：{title}（点击载入按钮可同步任务模板）',
      wbToastLoadedDemo: '已载入【{title}】模板',
      wbToastReset: '已清空输入内容，保留当前角色坐标系',
      wbToastCopied: '已复制 {model} 优化版执行契约到剪贴板',
      wbToastCopyErr: '复制失败，请手动全选右侧文本框复制',
      wbToastExported: '已导出文件：{file}',
      wbToastVaultEmpty: '资产库为空，暂无可导出的模板',
      wbToastVaultExported: '已导出 {n} 个模板的 JSON 备份',
      wbToastStorageFull: '保存失败：浏览器本地存储不可用或已满',
      wbToastImportInvalid: '导入失败：不是合法的 JSON 文件',
      wbToastImportNoArr: '导入失败：缺少 templates 数组',
      wbToastImportDone: '导入完成：新增 {added} 项，副本 {updated} 项，跳过 {skipped} 项',
      wbToastImportReadErr: '导入失败：无法读取文件',
      wbToastNeedTplName: '请输入契约模板名称',
      wbToastSavedTpl: '已沉淀至资产库：{name}',
      wbToastLoadedTpl: '已载入契约模板：{name}',
      wbToastDeletedTpl: '已从本地资产库移除',
      wbConfirmReplaceDraft: '载入「{title}」将替换当前工作台草稿，是否继续？',
      wbProvidePrefix: '请提供：'
    },
    en: {
      galleryTitle: 'AIECG · AI Prompt Gallery & Multi-Model Contract Studio',
      galleryDesc: 'Explore curated high-signal AI prompts and domain skills, tailored for OpenAI, Claude, Gemini, DeepSeek, and Qwen with multi-language support.',
      workbenchTitle: 'AI Execution Contract Generator · Multi-Model Prompt Workbench',
      navGallery: 'Prompt Gallery',
      navFavorites: 'Bookmarks',
      navWorkbench: 'Workbench',
      navGitHub: 'GitHub Repo',
      toggleTheme: 'Toggle Dark Mode',
      switchLang: 'Switch Interface Language',
      heroTitleHtml: 'Discover High-Signal <em>AI Prompts</em>',
      heroFavTitleHtml: 'My <em>Bookmarks</em>',
      heroIntro: '{count} curated prompts across {cats} domains — model-tuned for 6 AI providers in English, Chinese & Japanese',
      heroFavIntro: 'Save your go-to prompts locally and adapt them for any AI model with one click.',
      searchPlaceholder: 'Search prompts, expert roles, skills, or use cases…',
      searchAria: 'Search prompts',
      searchBtn: 'Search',
      hotLabel: 'Trending',
      hotTags: ['Code Review', 'Extract Wisdom', 'SQL', 'Product Manager', 'A/B Test', 'Interview'],
      sidebarHeading: 'Categories',
      typeAll: 'All Prompts',
      typeRole: 'Expert Roles',
      typeSkill: 'Domain Skills',
      sortFeatured: 'Featured',
      sortVotes: 'Community Votes',
      sortTitle: 'A–Z Name',
      gridView: 'Grid View',
      listView: 'List View',
      loadMore: 'Load More',
      copyQuick: 'Copy',
      votesSuffix: 'votes',
      bookmarkAria: 'Bookmark {title}',
      copyAria: 'Copy {title}',
      statusTotal: '{n} prompts',
      statusNoFav: 'No bookmarks yet — click the bookmark icon on any card to save it.',
      statusEmpty: 'No matching prompts found',
      statusVotesNote: ' · Sorted by original community votes (unvoted entries appear last)',
      browseGallery: 'Browse Gallery',
      resetFilters: 'Reset Filters',
      modalModelLabel: 'Target Model Optimization',
      modalPromptLangLabel: 'Prompt Lang',
      modalContentLabel: 'Model-Optimized Prompt · Editable',
      modalShare: 'Share Link',
      modalWorkbench: 'Open in Workbench',
      modalCopy: 'Copy Prompt',
      modalClose: 'Close',
      metaBuiltin: 'AIECG Built-in Expert Role · Full Demo Included in Workbench',
      metaCurated: 'AIECG Curated Original · Modern Engineering & Business Best Practices',
      metaAnthropicInspired: 'Inspired by Anthropic Prompt Library · Structured Adaptation',
      metaOpenAIInspired: 'Inspired by OpenAI Academy Prompt Packs · Structured Adaptation',
      metaPromptsChat: ' · CC0 Adaptation · {votes} original votes',
      metaFabric: ' · MIT Structured Adaptation',
      toastCopied: 'Prompt copied ({model})',
      toastShareCopied: 'Template link copied',
      toastCopyFail: 'Copy failed — please select and copy manually',
      toastStorageLimit: 'Browser storage is restricted; changes last for this session only',
      footerText: 'AIECG · 100% offline-first, bookmarks & drafts stay in your browser',
      // Workbench strings
      wbTitle: 'Contract Workbench',
      wbDraftSaved: 'Draft auto-saved',
      wbDraftSaving: 'Saving draft…',
      wbDraftRestored: 'Previous draft restored',
      wbDraftError: 'Auto-save unavailable (storage restricted)',
      wbDraftTooltip: 'Workbench edits are automatically saved in your local browser',
      wbReset: 'Reset',
      wbVault: 'Local Contract Vault',
      wbStep1: 'Select Domain Role & Evaluation Criteria',
      wbRoleSearch: 'Search roles, skills, keywords...',
      wbRoleTune: 'Fine-tune Role Coordinates (editable below)',
      wbLoadDemo: 'Load Role / Skill Template',
      wbRoleTitleLabel: 'Role Identity (customizable)',
      wbRoleTitlePlaceholder: 'e.g., Principal Systems Architect',
      wbRoleLensLabel: 'Domain Lens, Criteria & Methodology',
      wbRoleLensPlaceholder: 'e.g., First-principles reasoning, observability evidence chains, ranked hypotheses',
      wbNoRoleMatch: 'No preset matched "{q}". You can define a custom role and criteria below.',
      wbStep2: 'Context & Raw Source Material',
      wbInjectionBadge: 'Delimiter Isolation Active (Prompt-Injection Guard)',
      wbContextEnvLabel: 'Environment / Business Context / Target Audience',
      wbContextEnvPlaceholder: 'e.g., Prod K8s + Go 1.22; or Executive M&A briefing for non-technical board',
      wbMaterialTypeLabel: 'Source Material Type',
      wbInputMaterialLabel: 'Raw Input Material (paste logs, contracts, papers, drafts, or notes)',
      wbInputMaterialPlaceholder: 'Paste factual material the model must strictly rely on. Leave blank to emit a reusable placeholder...',
      wbCharUnit: 'chars',
      wbStep3: 'Single Core Objective & Positive Guardrails',
      wbPositiveTip: 'Positive framing outperforms vague "do not" rules',
      wbTaskGoalLabel: 'Core Deliverable Goal (one clear action-oriented objective)',
      wbTaskGoalPlaceholder: 'e.g., Identify top 3 root causes of DB pool exhaustion with zero-downtime verification',
      wbGuardrailsLabel: 'High-Signal Positive Guardrails (click to toggle)',
      wbCustomConstraintsLabel: 'Domain-Specific Constraints & Red Lines (one per line)',
      wbCustomConstraintsPlaceholder: 'e.g.\nOutput minimal incremental diff only; preserve public function signatures\nCite exact clause numbers or verbatim quotes for every finding',
      wbFewShotToggle: 'Advanced: Add Few-Shot Example (Sample Input → Expected Output)',
      wbFewShotActive: 'Active',
      wbFewShotDesc: 'Provide 1 input/output pair when enforcing strict classification, tone, or JSON mapping. (DeepSeek-R1 automatically treats it as format schema only.)',
      wbFewShotInput: 'Sample Input',
      wbFewShotInputPh: 'e.g., User report: page spins for 10s then renders blank',
      wbFewShotOutput: 'Expected Output',
      wbFewShotOutputPh: 'e.g., [Category: Frontend Timeout] | [Suspect: BFF Aggregation] | [Priority: P0]',
      wbStep4: 'Output Format, Acceptance Criteria & Notes',
      wbStep4Tip: 'Define what "done & acceptable" looks like',
      wbOutputFormatLabel: 'Deliverable Structure',
      wbOutputHighlightLabel: 'Key Acceptance Dimensions',
      wbOutputHighlightPlaceholder: 'e.g., Runnable commands, quantified risk levels, trade-off rationale',
      wbExtraNotesLabel: 'Additional Notes (special instructions outside standard contract)',
      wbExtraNotesTip: 'Appended only when filled',
      wbExtraNotesPlaceholder: 'e.g., Ask 3 clarifying questions before executing, specify tone, or add compliance disclaimers...',
      wbMeterTitle: 'Signal-to-Noise & Contract Guardrail Check',
      wbGuardRole: 'Role Scope',
      wbGuardContext: 'Input Isolation',
      wbGuardConstraint: 'Guardrails',
      wbGuardFormat: 'Acceptance',
      wbEffNeedGoal: 'Add Core Objective',
      wbEffGold: 'Optimal Signal Zone',
      wbEffLong: 'Verbose · Trim Noise',
      wbEffLean: 'Lean Skeleton Ready',
      wbEngineHeading: 'Multi-Vendor Model Optimization Engine',
      wbPromptLangFollow: 'Follow UI',
      wbPromptLangLabel: 'Prompt Lang',
      wbDeepSeekFewShotWarn: 'Note: DeepSeek-R1 docs recommend zero-shot prompting. Your Few-Shot pair is formatted purely as an output schema reference so it will not bias internal reasoning.',
      wbClaudeLongContextTip: 'Long-context boost active: <input_material> is placed above instructions per Anthropic Claude 4 best practices.',
      wbCopyContract: 'Copy Complete Execution Contract',
      wbSaveTemplate: 'Save to Local Vault',
      wbExportMd: 'Export .md',
      wbExportJson: 'Export JSON',
      wbSaveModalTitle: 'Save to Local Contract Vault',
      wbTplNameLabel: 'Template Name *',
      wbTplNamePh: 'e.g., M&A Financial Red-Flag Audit Contract',
      wbTplIndustryLabel: 'Category / Industry Tag',
      wbTplIndustryPh: 'e.g., Business & Legal',
      wbStripMaterial: 'Clear raw source material on save (keep reusable skeleton)',
      wbCancel: 'Cancel',
      wbConfirmSave: 'Save Template',
      wbVaultSearchPh: 'Filter saved templates by name, role, or category...',
      wbVaultExport: 'Export JSON Backup',
      wbVaultImport: 'Import JSON Backup',
      wbVaultFooter: 'Templates are stored locally in your browser (localStorage). Export a backup before switching devices; imports merge without duplicates.',
      wbVaultEmptyTitle: 'No matching templates',
      wbVaultEmptyDesc: 'Adjust your search or click "Save to Local Vault" to build your personal library.',
      wbVaultRolePrefix: 'Role: ',
      wbVaultUnspecified: 'Unspecified',
      wbVaultLoadBtn: 'Load into Workbench',
      wbVaultDeleteTitle: 'Delete',
      wbToastSwitchedRole: 'Switched to {title} (click Load Template to populate full task)',
      wbToastLoadedDemo: 'Loaded template: {title}',
      wbToastReset: 'Inputs cleared; kept current role coordinates',
      wbToastCopied: 'Copied {model}-optimized execution contract',
      wbToastCopyErr: 'Copy failed — please select and copy from the preview pane',
      wbToastExported: 'Exported: {file}',
      wbToastVaultEmpty: 'Vault is empty; nothing to export',
      wbToastVaultExported: 'Exported JSON backup ({n} templates)',
      wbToastStorageFull: 'Save failed: browser storage unavailable or full',
      wbToastImportInvalid: 'Import failed: invalid JSON file',
      wbToastImportNoArr: 'Import failed: missing templates array',
      wbToastImportDone: 'Import complete: {added} added, {updated} copies, {skipped} skipped',
      wbToastImportReadErr: 'Import failed: unable to read file',
      wbToastNeedTplName: 'Please enter a template name',
      wbToastSavedTpl: 'Saved to vault: {name}',
      wbToastLoadedTpl: 'Loaded template: {name}',
      wbToastDeletedTpl: 'Removed from local vault',
      wbConfirmReplaceDraft: 'Loading "{title}" will replace your current workbench draft. Continue?',
      wbProvidePrefix: 'Please provide: '
    },
    ja: {
      galleryTitle: 'AIECG · AI プロンプト広場＆マルチモデル契約ワークベンチ',
      galleryDesc: '厳選された高品質プロンプトと実務スキルを探索。OpenAI / Claude / Gemini / DeepSeek / Qwen 向けに最適化し、日中英3言語に対応。',
      workbenchTitle: 'AI 実行契約ジェネレーター · マルチモデル対応プロンプトワークベンチ',
      navGallery: 'プロンプト広場',
      navFavorites: 'お気に入り',
      navWorkbench: '契約ワークベンチ',
      navGitHub: 'GitHub リポジトリ',
      toggleTheme: 'ダークモード切替',
      switchLang: '表示言語を切替',
      heroTitleHtml: '実務で使える <em>AI プロンプト</em> を発見',
      heroFavTitleHtml: 'マイ <em>お気に入り</em>',
      heroIntro: '{cats} 分野・厳選 {count} 件のプロンプトを収録。主要 6 モデル向け最適化と日・中・英3言語に対応',
      heroFavIntro: 'よく使うプロンプトをブラウザに保存し、モデル別に最適化してすぐコピーできます。',
      searchPlaceholder: 'プロンプト、役割、業務スキル、キーワードを検索…',
      searchAria: 'プロンプトを検索',
      searchBtn: '検索',
      hotLabel: '人気検索',
      hotTags: ['コードレビュー', '洞察抽出', 'SQL', 'プロダクト', 'A/B テスト', '面接'],
      sidebarHeading: '分野カテゴリ',
      typeAll: 'すべて',
      typeRole: '専門家ロール',
      typeSkill: '実務スキル',
      sortFeatured: 'おすすめ順',
      sortVotes: 'コミュニティ評価',
      sortTitle: '名前順',
      gridView: 'グリッド表示',
      listView: 'リスト表示',
      loadMore: 'さらに読み込む',
      copyQuick: 'コピー',
      votesSuffix: '票',
      bookmarkAria: '{title} を保存',
      copyAria: '{title} をコピー',
      statusTotal: '全 {n} 件',
      statusNoFav: 'まだお気に入りがありません。カード右上のブックマークから追加できます。',
      statusEmpty: '一致するプロンプトが見つかりません',
      statusVotesNote: ' · 原作のコミュニティ投票数順（票数未掲載の項目は末尾に表示）',
      browseGallery: '広場を見る',
      resetFilters: '条件をリセット',
      modalModelLabel: '対象モデル最適化',
      modalPromptLangLabel: '出力言語',
      modalContentLabel: 'モデル最適化済みプロンプト · 直接編集可',
      modalShare: 'リンク共有',
      modalWorkbench: 'ワークベンチで調整',
      modalCopy: 'プロンプトをコピー',
      modalClose: '閉じる',
      metaBuiltin: 'AIECG 標準エキスパートロール · ワークベンチに実戦サンプル収録',
      metaCurated: 'AIECG 厳選オリジナル · 最新のエンジニアリング＆業務ベストプラクティス',
      metaAnthropicInspired: 'Anthropic 公式プロンプト集着想 · 構造化アレンジ',
      metaOpenAIInspired: 'OpenAI Academy プロンプトパック着想 · 構造化アレンジ',
      metaPromptsChat: ' · CC0 改変 · 原作 {votes} 票',
      metaFabric: ' · MIT 構造化アレンジ',
      toastCopied: 'プロンプトをコピーしました（{model}）',
      toastShareCopied: 'テンプレート共有リンクをコピーしました',
      toastCopyFail: 'コピーに失敗しました。詳細画面から手動でコピーしてください',
      toastStorageLimit: 'ブラウザのストレージ制限により、変更は今回の閲覧のみ有効です',
      footerText: 'AIECG · 完全ローカル動作。お気に入り・下書きはこのブラウザにのみ保存されます',
      // Workbench strings
      wbTitle: '契約ワークベンチ',
      wbDraftSaved: '下書き自動保存済み',
      wbDraftSaving: '下書きを保存中…',
      wbDraftRestored: '前回の草稿を復元しました',
      wbDraftError: '自動保存不可（ストレージ制限）',
      wbDraftTooltip: 'ワークベンチの編集内容はブラウザに自動保存されます',
      wbReset: 'リセット',
      wbVault: 'ローカル資産庫',
      wbStep1: '専門ロールと評価基準を選択',
      wbRoleSearch: 'ロール・スキル・キーワード検索...',
      wbRoleTune: 'ロール座標の微調整（下の欄で直接編集可能）',
      wbLoadDemo: '選択中ロール/スキルの雛形を読込',
      wbRoleTitleLabel: 'ロール定義（カスタム可）',
      wbRoleTitlePlaceholder: '例：シニアシステムアーキテクト',
      wbRoleLensLabel: '専門視点・評価基準・メソッド',
      wbRoleLensPlaceholder: '例：第一原理と可観測性エビデンスに基づき、確率順で原因仮説を整理',
      wbNoRoleMatch: '「{q}」に一致するプリセットはありません。下の欄で自由にカスタム定義できます。',
      wbStep2: 'コンテキストと入力素材',
      wbInjectionBadge: '境界区切り保護有効（プロンプトインジェクション対策）',
      wbContextEnvLabel: '実行環境 / 業務背景 / 想定読者',
      wbContextEnvPlaceholder: '例：本番 K8s + Go 1.22、または非技術役員向けの M&A デューデリ報告',
      wbMaterialTypeLabel: '入力素材タイプ',
      wbInputMaterialLabel: '対象の元資料（ログ・契約書・論文・原稿・メモなどを貼り付け）',
      wbInputMaterialPlaceholder: 'AI が厳密に依拠すべき事実資料を貼り付けてください。空欄の場合は再利用用のプレースホルダを生成します...',
      wbCharUnit: '文字',
      wbStep3: '単一のコア目標と肯定ガードレール',
      wbPositiveTip: '単なる禁止より「どう振る舞うか」の肯定指示が有効です',
      wbTaskGoalLabel: 'コア達成目標（動詞＋目的語で1つの主目標を明確化）',
      wbTaskGoalPlaceholder: '例：DBコネクションプール枯渇の主因トップ3を特定し、無停止検証手順を提示',
      wbGuardrailsLabel: '高S/N比 肯定ガードレール（クリックで切替）',
      wbCustomConstraintsLabel: 'ドメイン固有の制約・禁止ライン（1行に1項目）',
      wbCustomConstraintsPlaceholder: '例：\n既存の公開関数シグネチャを維持し最小限の差分パッチのみ出力\n各指摘に契約条項番号または原文引用を必ず付記',
      wbFewShotToggle: '高度設定：Few-Shot 入出力サンプルを追加（入力 → 期待出力）',
      wbFewShotActive: '有効',
      wbFewShotDesc: '特定の分類基準・文体・厳密な JSON 変換を求める際、1組の対照例を入れると精度が大きく向上します。（DeepSeek-R1では出力形式参照として自動変換）',
      wbFewShotInput: 'サンプル入力（Sample Input）',
      wbFewShotInputPh: '例：ユーザー報告：画面が10秒回転した後に白紙になる',
      wbFewShotOutput: '期待出力（Expected Output）',
      wbFewShotOutputPh: '例：[分類: フロントタイムアウト] | [被疑箇所: 初回API集約] | [優先度: P0]',
      wbStep4: '出力形式・検収基準と補足メモ',
      wbStep4Tip: '「何をもって合格とするか」を定義',
      wbOutputFormatLabel: '成果物フォーマット',
      wbOutputHighlightLabel: '重点検収ポイント',
      wbOutputHighlightPlaceholder: '例：実行可能な検証コマンド、リスク定量評価、トレードオフ根拠',
      wbExtraNotesLabel: '補足メモ（標準契約外の特別指示）',
      wbExtraNotesTip: '記入時のみ末尾に追加',
      wbExtraNotesPlaceholder: '例：実行前に3つの確認質問をする、文体指定、免責注記など...',
      wbMeterTitle: 'プロンプト S/N 比＆契約ガードレール診断',
      wbGuardRole: 'ロール境界',
      wbGuardContext: '素材隔離',
      wbGuardConstraint: '肯定ルール',
      wbGuardFormat: '検収基準',
      wbEffNeedGoal: 'コア目標を入力してください',
      wbEffGold: '最適 S/N 比ゾーン',
      wbEffLong: '指示が長め・冗長部分を削減',
      wbEffLean: '軽量骨格レディ',
      wbEngineHeading: 'モデル各社向け最適化エンジン',
      wbPromptLangFollow: 'UI に連動',
      wbPromptLangLabel: '契約言語',
      wbDeepSeekFewShotWarn: 'ヒント：DeepSeek-R1 公式ガイドはゼロショットを推奨するため、Few-Shot例は推論を阻害しない「出力形式参照」として自動整形されます。',
      wbClaudeLongContextTip: '長文コンテキスト最適化が有効：<input_material> を指示より上部に配置しました（Claude 4 公式推奨）。',
      wbCopyContract: '実行契約全文をワンクリックコピー',
      wbSaveTemplate: 'ローカル資産庫に保存',
      wbExportMd: '.md 出力',
      wbExportJson: 'JSON 出力',
      wbSaveModalTitle: 'ローカル資産庫へ保存',
      wbTplNameLabel: '契約テンプレート名 *',
      wbTplNamePh: '例：M&A 財務デューデリ・リスク監査契約',
      wbTplIndustryLabel: '分野・業界タグ',
      wbTplIndustryPh: '例：ビジネス・法務',
      wbStripMaterial: '保存時に「具体的な元資料」を空にする（再利用しやすい骨格のみ保存）',
      wbCancel: 'キャンセル',
      wbConfirmSave: '保存する',
      wbVaultSearchPh: '名前・ロール・分野で保存済みテンプレートを検索...',
      wbVaultExport: 'JSON バックアップ出力',
      wbVaultImport: 'JSON バックアップ読込',
      wbVaultFooter: 'テンプレートはこのブラウザ内（localStorage）にのみ保存されます。端末移行前にバックアップを出力してください。読込時は重複を自動統合します。',
      wbVaultEmptyTitle: '一致するテンプレートがありません',
      wbVaultEmptyDesc: '検索語を変えるか、「ローカル資産庫に保存」からテンプレートを蓄積してください。',
      wbVaultRolePrefix: 'ロール：',
      wbVaultUnspecified: '未指定',
      wbVaultLoadBtn: 'ワークベンチに読み込む',
      wbVaultDeleteTitle: '削除',
      wbToastSwitchedRole: 'ロール切替：{title}（雛形読込ボタンでタスクを同期できます）',
      wbToastLoadedDemo: 'テンプレート【{title}】を読み込みました',
      wbToastReset: '入力をクリアしました（現在のロール座標は保持）',
      wbToastCopied: '{model} 最適化版の実行契約をコピーしました',
      wbToastCopyErr: 'コピーに失敗しました。右のプレビュー欄から手動コピーしてください',
      wbToastExported: 'ファイルを書き出しました：{file}',
      wbToastVaultEmpty: '資産庫が空のため出力できません',
      wbToastVaultExported: '{n} 件のテンプレートを JSON 出力しました',
      wbToastStorageFull: '保存失敗：ブラウザのローカルストレージが利用不可または満杯です',
      wbToastImportInvalid: '読込失敗：有効な JSON ファイルではありません',
      wbToastImportNoArr: '読込失敗：templates 配列が見つかりません',
      wbToastImportDone: '読込完了：新規 {added} 件、複製 {updated} 件、スキップ {skipped} 件',
      wbToastImportReadErr: '読込失敗：ファイルを読み取れません',
      wbToastNeedTplName: 'テンプレート名を入力してください',
      wbToastSavedTpl: '資産庫に保存しました：{name}',
      wbToastLoadedTpl: 'テンプレートを読み込みました：{name}',
      wbToastDeletedTpl: 'ローカル資産庫から削除しました',
      wbConfirmReplaceDraft: '「{title}」を読み込むと現在の下書きが置き換わります。続行しますか？',
      wbProvidePrefix: '入力してください：'
    }
  };

  function detectLang() {
    try {
      const fromUrl = new URLSearchParams(global.location?.search || '').get('lang');
      if (fromUrl && SUPPORTED_LANGS.includes(fromUrl)) return fromUrl;
    } catch {}
    try {
      const saved = global.localStorage?.getItem('aiecg.lang');
      if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
    } catch {}
    const nav = (global.navigator?.language || 'zh-CN').toLowerCase();
    if (nav.startsWith('ja')) return 'ja';
    if (nav.startsWith('en')) return 'en';
    return 'zh-CN';
  }

  function saveLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    try { global.localStorage?.setItem('aiecg.lang', lang); } catch {}
  }

  function t(key, vars, lang) {
    const useLang = SUPPORTED_LANGS.includes(lang) ? lang : 'zh-CN';
    const dict = UI[useLang] || UI['zh-CN'];
    let str = dict[key] !== undefined ? dict[key] : (UI['zh-CN'][key] ?? key);
    if (vars && typeof str === 'string') {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replaceAll('{' + k + '}', String(v));
      }
    }
    return str;
  }

  function getLocalePack(lang) {
    const packs = global.AIECG_LOCALES || {};
    return packs[lang] || null;
  }

  function localizePromptEntry(entry, lang) {
    if (!entry) return entry;
    const catId = normalizeCategoryId(entry.categoryId || entry.category);
    const kindId = entry.kindId || (entry.kind === '角色扮演' ? 'role' : 'skill');
    const pack = lang !== 'zh-CN' ? getLocalePack(lang)?.prompts?.[entry.id] : null;
    return {
      ...entry,
      categoryId: catId,
      categoryLabel: getCategoryLabel(catId, lang),
      kindId,
      kindLabel: kindId === 'role' ? t('typeRole', null, lang) : t('typeSkill', null, lang),
      title: pack?.title || entry.title,
      summary: pack?.summary || entry.summary,
      material: pack?.material || entry.material,
      task: pack?.task || entry.task,
      rules: pack?.rules || entry.rules || '',
      output: pack?.output || entry.output || ''
    };
  }

  function localizeRoleEntry(role, lang) {
    if (!role) return role;
    const catId = normalizeCategoryId(role.categoryId || role.industry);
    const pack = lang !== 'zh-CN' ? getLocalePack(lang)?.roles?.[role.id] : null;
    const demo = role.demo || {};
    const demoPack = pack?.demo || {};
    const matId = normalizeMaterialTypeId(demo.materialTypeId || demo.materialType);
    const fmtId = normalizeOutputFormatId(demo.outputFormatId || demo.outputFormat);
    return {
      ...role,
      categoryId: catId,
      industryLabel: getCategoryLabel(catId, lang),
      title: pack?.title || role.title,
      badge: pack?.badge || role.badge,
      lens: pack?.lens || role.lens,
      defaultFormatId: normalizeOutputFormatId(role.defaultFormatId || role.defaultFormat),
      demo: {
        ...demo,
        contextEnv: demoPack.contextEnv ?? demo.contextEnv ?? '',
        materialTypeId: matId,
        materialType: matId,
        inputMaterial: demoPack.inputMaterial ?? demo.inputMaterial ?? '',
        taskGoal: demoPack.taskGoal ?? demo.taskGoal ?? '',
        customConstraints: demoPack.customConstraints ?? demo.customConstraints ?? '',
        outputFormatId: fmtId,
        outputFormat: fmtId,
        outputHighlight: demoPack.outputHighlight ?? demo.outputHighlight ?? '',
        extraNotes: demoPack.extraNotes ?? demo.extraNotes ?? ''
      }
    };
  }

  global.AIECG_LOCALES = global.AIECG_LOCALES || {};
  global.AIECG_I18N = {
    SUPPORTED_LANGS,
    LANG_META,
    CATEGORIES,
    CATEGORY_MAP,
    MATERIAL_TYPES,
    OUTPUT_FORMATS,
    GUARDRAILS,
    MODEL_PROFILES,
    UI,
    detectLang,
    saveLang,
    t,
    normalizeModelProfile,
    normalizeCategoryId,
    normalizeMaterialTypeId,
    normalizeOutputFormatId,
    getCategoryLabel,
    getMaterialTypeLabel,
    getOutputFormatText,
    localizePromptEntry,
    localizeRoleEntry
  };
})(typeof window !== 'undefined' ? window : globalThis);
