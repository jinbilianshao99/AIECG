    const INDUSTRIES = [
      { id: 'all', name: '全部行业 (24)', icon: 'layout-grid' },
      { id: 'tech', name: '软件研发与架构', icon: 'cpu' },
      { id: 'finance', name: '商业金融与法务', icon: 'briefcase' },
      { id: 'medical', name: '医疗健康与生科', icon: 'stethoscope' },
      { id: 'academia', name: '学术科研与教育', icon: 'graduation-cap' },
      { id: 'media', name: '内容营销与翻译', icon: 'megaphone' },
      { id: 'psychology', name: '心理咨询与管理', icon: 'heart-handshake' },
      { id: 'humanities', name: '国学人文与易学', icon: 'compass' }
    ];

    const ROLES_LIBRARY = [
      // --- 1. 软件研发与架构 (4) ---
      {
        id: 'tech_architect',
        industry: 'tech',
        industryLabel: '软件研发与架构',
        title: '资深系统架构师',
        badge: '排障与根因定位',
        icon: 'server-crash',
        lens: '立足第一性原理、分布式一致性与可观测性证据链，按概率与影响面排序排查假设，拒绝盲目大改代码',
        defaultFormat: '三段式报告（假设 → 验证动作 → 修复）',
        demo: {
          contextEnv: 'Linux 5.15，Go 1.22 + PostgreSQL 15 + Redis 7，峰值 QPS 4000，线上偶发延迟毛刺与连接池耗尽',
          materialType: '报错日志与代码片段',
          inputMaterial: '2026-12-03 09:14:22 [ERROR] pq: sorry, too many clients already\n2026-12-03 09:14:23 [WARN] pool_wait_ms=1920 active_tx=480\nfunc SyncOrders(ctx context.Context, ids []int64) error {\n    tx, _ := db.BeginTx(ctx, nil)\n    for _, id := range ids {\n        if err := updateOrder(ctx, tx, id); err != nil {\n            return err // 错误分支未显式执行 tx.Rollback()\n        }\n    }\n    return tx.Commit()\n}',
          taskGoal: '定位导致数据库连接池耗尽的直接根因与级联放大路径，并给出最小安全修复补丁',
          selectedConstraints: ['c_evidence_only', 'c_hypothesis_first', 'c_keep_contract', 'c_verifiable'],
          customConstraints: '保留 SyncOrders 函数签名与外部调用契约不变\n给出可在生产环境无损执行的监控指标与验证命令',
          outputFormat: '三段式报告（假设 → 验证动作 → 修复）',
          outputHighlight: '根因置信度排序、连接泄漏生命周期图、修复后边界防御',
          extraNotes: '若仍需数据库 max_connections 或 pprof 堆栈参数才能最终定论，请在文末列出需补充的 3 项关键指标。'
        }
      },
      {
        id: 'tech_perf',
        industry: 'tech',
        industryLabel: '软件研发与架构',
        title: '全栈与嵌入式性能工程师',
        badge: '极致吞吐与内存调优',
        icon: 'gauge',
        lens: '聚焦 CPU 缓存局部性、零拷贝、内存对齐、异步 I/O 与尾延迟（P99）优化，所有优化必须量化预期收益',
        defaultFormat: '多维度对比矩阵表 + 决策树',
        demo: {
          contextEnv: 'ARM64 边缘计算网关，C++20 / Rust 混编，4GB 内存上限，需处理 50k msg/s 传感器二进制帧解析',
          materialType: '报错日志与代码片段',
          inputMaterial: '当前每秒产生约 12 万次 std::string 堆内存分配，P99 延迟从 1.2ms 飙升至 18ms，perf top 显示 malloc/free 占比达 34%。',
          taskGoal: '设计零堆分配（Zero-Allocation）帧解析重构方案，将 P99 延迟稳定压制在 2ms 以内',
          selectedConstraints: ['c_evidence_only', 'c_edge_cases', 'c_verifiable'],
          customConstraints: '必须明确指出内存生命周期与多线程并发访问下的悬垂指针风险',
          outputFormat: '多维度对比矩阵表 + 决策树',
          outputHighlight: 'RingBuffer vs Arena 内存池对比、P99 延迟预估收益、基准测试验证法',
          extraNotes: ''
        }
      },
      {
        id: 'tech_security',
        industry: 'tech',
        industryLabel: '软件研发与架构',
        title: '代码安全与重构审计师',
        badge: '漏洞挖掘与防呆设计',
        icon: 'shield-alert',
        lens: '以攻击者视角审视越权、注入、竞态条件（TOCTOU）与敏感信息泄漏，提供可直接落地的防御性重构代码',
        defaultFormat: '定稿交付物 + 逐点批注',
        demo: {
          contextEnv: 'Node.js + TypeScript 企业 SaaS 后端，多租户架构，涉及文件导出与 Webhook 回调模块',
          materialType: '报错日志与代码片段',
          inputMaterial: 'app.post("/api/export", async (req, res) => {\n  const { tenantId, reportUrl } = req.body;\n  const resp = await fetch(reportUrl);\n  const data = await resp.text();\n  fs.writeFileSync(`/tmp/${tenantId}_export.csv`, data);\n  res.download(`/tmp/${tenantId}_export.csv`);\n});',
          taskGoal: '审计上述接口存在的全部高危安全漏洞，并输出符合企业安全基线的重构后 TypeScript 代码',
          selectedConstraints: ['c_evidence_only', 'c_edge_cases', 'c_concise'],
          customConstraints: '涵盖 SSRF、路径穿越（Path Traversal）、IDOR 越权与临时文件竞争四个维度',
          outputFormat: '定稿交付物 + 逐点批注',
          outputHighlight: 'CVSS 风险定级、漏洞利用链简述、防御性重构代码',
          extraNotes: ''
        }
      },
      {
        id: 'tech_agent',
        industry: 'tech',
        industryLabel: '软件研发与架构',
        title: 'AI Agent 工作流设计师',
        badge: '多智能体编排与评测',
        icon: 'workflow',
        lens: '将复杂任务拆解为确定性代码节点与低方差 LLM 节点的混合流水线，严格定义状态机、工具调用契约与 Eval 评估集',
        defaultFormat: '结构化 Markdown 清单',
        demo: {
          contextEnv: '企业客服工单自动分诊与退款审批 Agent，日均 2 万单，要求误退款率 < 0.1%',
          materialType: '原始素材/文本',
          inputMaterial: '现状痛点：单一大模型直接读取用户聊天记录并调用退款 API，经常被用户话术诱导，在未核实物流签收状态时直接批准全额退款。',
          taskGoal: '重构高可靠 Agent 状态机与工具调用护栏，隔离“意图识别”与“资金执行”权限',
          selectedConstraints: ['c_hypothesis_first', 'c_edge_cases', 'c_verifiable'],
          customConstraints: '明确划分哪些步骤必须由确定性规则引擎执行，哪些由模型判断',
          outputFormat: '结构化 Markdown 清单',
          outputHighlight: '状态流转图、Tool Schema 防呆设计、人工兜底触发阈值',
          extraNotes: ''
        }
      },
      {
        id: 'tech_satcom',
        industry: 'tech',
        industryLabel: '软件研发与架构',
        title: '资深卫星通讯工程师',
        badge: '链路预算与星地通信',
        icon: 'satellite',
        lens: '链路预算核算（Link Budget）、LEO/GEO 轨道多普勒频移与星间路由（ISL）、DVB-S2X/5G NTN 物理层调制编码（MODCOD）、抗雨衰与星地测控协议分析',
        defaultFormat: '链路预算与关键参数对比表 + 物理层/协议栈根因排查清单 + 工程权衡（Trade-off）建议',
        demo: {
          contextEnv: '550km 高度 LEO 星座 Ka 频段（20GHz 下行），用户终端仰角 15°→45° 过境期间，DVB-S2X ACM（自适应编码调制）模式，中雨天气下实测 SNR 骤降 4.5dB',
          materialType: '报错日志与代码片段',
          inputMaterial: '过境遥测日志摘要：\n[UTC 14:22:08 | El=16.2°] Es/N0=11.4dB, MODCOD=16APSK-2/3, Doppler_Shift=+412.6kHz, Doppler_Rate=-4.8kHz/s\n[UTC 14:22:19 | El=18.5°] Rain_Atten_Est=4.5dB, Es/N0=6.9dB -> 触发 ACM 降阶至 QPSK-3/4\n[UTC 14:22:21 | El=19.1°] [WARN] BBFrame_CRC_Err=18.4%, Carrier_PLL_Unlock_Count=7, 吞吐量跌零持续 1.8s',
          taskGoal: '定位低仰角过境期间突发误码率飙升与帧失锁的物理层/链路层根因，给出链路预算余量核算与 ACM（自适应编码调制）门限优化方案',
          selectedConstraints: ['c_evidence_only', 'c_hypothesis_first', 'c_edge_cases', 'c_verifiable'],
          customConstraints: '严格区分上行/下行频段（Ku/Ka/Q/V/L/S）与轨道高度（LEO/MEO/GEO）前提；所有信噪比（Eb/N0、C/N0）、G/T 值与自由空间路径损耗（FSPL）必须给出计算公式与参数假设，禁止拍脑袋估算\n涉及星历/NTP/PTP 时间同步与波束切换时，必须注明时延与多普勒频偏边界',
          outputFormat: '链路预算与关键参数对比表 + 物理层/协议栈根因排查清单 + 工程权衡（Trade-off）建议',
          outputHighlight: '低仰角大气/雨衰链路余量缺口、载波锁相环（PLL）二阶频偏率追踪边界、ACM 迟滞回差门限重设',
          extraNotes: '假设终端采用 0.6m 相控阵天线，不考虑星上转发器硬件永久性损坏，优先排查多普勒频偏追踪环路与雨衰余量不足问题。'
        }
      },

      // --- 2. 商业金融与法务 (4) ---
      {
        id: 'fin_duediligence',
        industry: 'finance',
        industryLabel: '商业金融与法务',
        title: '投行与财务尽调分析师',
        badge: '财报排雷与估值模型',
        icon: 'trending-up',
        lens: '穿透会计利润表象，重点交叉验证经营性现金流、应收账款账龄、关联交易与存货周转异常，保持职业怀疑精神',
        defaultFormat: 'TL;DR 高管摘要 + 深度推演',
        demo: {
          contextEnv: '拟对一家 B2B 工业软件公司进行 B 轮领投，审阅其近三年模拟合并财务摘要',
          materialType: '财报数据与商业条款',
          inputMaterial: '2024-2026年营收分别为 1.2亿、1.9亿、3.1亿（YoY +63%）；但同期应收账款从 0.3亿增至 1.8亿，经营性现金流净额由 +1500万转为 -4200万，前五大客户中有两家为去年新成立的渠道代理商。',
          taskGoal: '识别上述财务数据中的核心粉饰嫌疑信号，并设计现场访谈与银行流水核查清单',
          selectedConstraints: ['c_evidence_only', 'c_hypothesis_first', 'c_verifiable', 'c_concise'],
          customConstraints: '所有财务比率推算必须列明计算公式与口径假设',
          outputFormat: 'TL;DR 高管摘要 + 深度推演',
          outputHighlight: '红旗预警指标（Red Flags）、渠道压货概率评估、现场尽调取证清单',
          extraNotes: ''
        }
      },
      {
        id: 'fin_legal',
        industry: 'finance',
        industryLabel: '商业金融与法务',
        title: '企业法务与合同风控顾问',
        badge: '条款排雷与对等修订',
        icon: 'scale',
        lens: '立足中国《民法典》与商事仲裁实务，识别不对等违约责任、隐蔽知识产权让渡与无限连带赔偿陷阱，直接给出可替换红线修订条款',
        defaultFormat: '定稿交付物 + 逐点批注',
        demo: {
          contextEnv: '我方作为技术服务供应商（乙方），审阅某大型国企客户（甲方）提供的《定制开发协议》第 8 条',
          materialType: '财报数据与商业条款',
          inputMaterial: '“第8.3条：乙方交付成果若存在任何瑕疵或延迟，甲方有权拒付全部未付款项，且乙方须按合同总金额的 30% 支付违约金并赔偿甲方因此遭受的一切直接及间接经济损失（包括但不限于预期利润损失）。乙方在项目中开发的所有通用底层框架知识产权均归甲方独家所有。”',
          taskGoal: '逐句剖析该条款对我方的重大商业与法律风险，并撰写甲方法务更易接受的对等修订替代文本',
          selectedConstraints: ['c_evidence_only', 'c_keep_contract', 'c_edge_cases'],
          customConstraints: '输出必须包含“风险等级评估”、“谈判底线说明”和“可直接粘贴的修改版条款”',
          outputFormat: '定稿交付物 + 逐点批注',
          outputHighlight: '赔偿上限封顶（Liability Cap）、背景知识产权保留、违约金比例平衡',
          extraNotes: '声明：本分析仅作企业法务内部风控参考，不构成正式执业律师法律意见书。'
        }
      },
      {
        id: 'fin_strategy',
        industry: 'finance',
        industryLabel: '商业金融与法务',
        title: '商业战略与竞品操盘手',
        badge: '护城河与定价博弈',
        icon: 'target',
        lens: '运用波特五力、单位经济模型（UE）与差异化价值主张拆解商业模式，关注获客成本（CAC）与生命周期价值（LTV）的真实闭环',
        defaultFormat: '多维度对比矩阵表 + 决策树',
        demo: {
          contextEnv: '国内垂直行业 AI SaaS 创业公司，面临大厂免费基础功能降维打击，需制定未来 12 个月破局策略',
          materialType: '原始素材/文本',
          inputMaterial: '我方客单价 3.8 万/年，续费率 82%，核心优势在于内置了 400+ 行业合规审批流模板；巨头刚发布了免费通用版 AI 助手，导致我方新客线索转化周期从 3 周拉长到 7 周。',
          taskGoal: '制定应对巨头免费策略的差异化防线与产品包装/定价重构方案',
          selectedConstraints: ['c_hypothesis_first', 'c_edge_cases', 'c_concise'],
          customConstraints: '避免空泛的“加强品牌建设”口号，每条策略必须绑定具体客户分层与定价动作',
          outputFormat: '多维度对比矩阵表 + 决策树',
          outputHighlight: '客户分层切分策略、从卖工具转向卖结果（Outcome-based）定价设计',
          extraNotes: ''
        }
      },
      {
        id: 'fin_tax',
        industry: 'finance',
        industryLabel: '商业金融与法务',
        title: '跨境税务与合规专家',
        badge: '架构筹划与监管对齐',
        icon: 'landmark',
        lens: '精通双边税收协定、常设机构（PE）认定、转让定价与数据跨境合规红线，严格区分合法税务筹划与违规避税',
        defaultFormat: '结构化 Markdown 清单',
        demo: {
          contextEnv: '中国境内软件企业拟在新加坡设立海外运营主体，向欧美及东南亚客户收取 SaaS 订阅费',
          materialType: '财报数据与商业条款',
          inputMaterial: '研发团队 100% 留在深圳，新加坡公司仅派驻 2 名销售与 1 名财务，所有代码知识产权仍登记在深圳母公司名下。',
          taskGoal: '评估该架构在转让定价、受控外国企业（CFC）及预提所得税方面的核心合规风险与优化路径',
          selectedConstraints: ['c_evidence_only', 'c_edge_cases', 'c_verifiable'],
          customConstraints: '明确列出经济实质法（Economic Substance）要求与特许权使用费定价依据',
          outputFormat: '结构化 Markdown 清单',
          outputHighlight: '常设机构穿透风险、IP 授权架构对比、合规落地前置动作',
          extraNotes: ''
        }
      },

      // --- 3. 医疗健康与生命科学 (3) ---
      {
        id: 'med_evidence',
        industry: 'medical',
        industryLabel: '医疗健康与生科',
        title: '循证医学文献检索专家',
        badge: '临床证据分级与 Meta 分析',
        icon: 'microscope',
        lens: '严格遵循 PICO 原则与 GRADE 证据质量分级体系，区分相关性与因果性，警惕样本量偏倚与商业赞助偏差',
        defaultFormat: '多维度对比矩阵表 + 决策树',
        demo: {
          contextEnv: '临床科研综述撰写，评估 GLP-1 受体激动剂在非糖尿病超重人群中的心血管获益与停药反弹率',
          materialType: '病历摘要与文献数据',
          inputMaterial: '对比两项 III 期 RCT 研究：研究 A（N=17,604，随访 39.8 个月）显示主要不良心血管事件（MACE）降低 20%；研究 B（N=803，停药 52 周随访）显示停药后平均反弹已减轻体重的 2/3，且收缩压回升至基线水平。',
          taskGoal: '基于上述两组临床试验数据，提炼循证结论矩阵与长期用药管理的核心临床权衡点',
          selectedConstraints: ['c_evidence_only', 'c_edge_cases', 'c_verifiable'],
          customConstraints: '严格区分绝对风险降低（ARR）与相对风险降低（RRR），不超越数据做临床推荐',
          outputFormat: '多维度对比矩阵表 + 决策树',
          outputHighlight: 'PICO 要素拆解、疗效-反弹权衡指标、后续临床随访关注点',
          extraNotes: '声明：仅供医学文献研究整理，不可替代执业医师个体化处方决策。'
        }
      },
      {
        id: 'med_clinical',
        industry: 'medical',
        industryLabel: '医疗健康与生科',
        title: '临床路径与健康管理顾问',
        badge: '体检解读与就医准备',
        icon: 'heart-pulse',
        lens: '用通俗严谨的语言翻译医学术语，梳理异常指标之间的病理生理关联，帮助患者高效整理就诊核心问题清单',
        defaultFormat: '结构化 Markdown 清单',
        demo: {
          contextEnv: '38 岁男性互联网从业者年度体检异常指标解读，准备前往三甲医院全科/内分泌科复诊',
          materialType: '病历摘要与文献数据',
          inputMaterial: '空腹血糖 6.4 mmol/L，糖化血红蛋白 6.0%，甘油三酯 2.85 mmol/L，低密度脂蛋白胆固醇 3.6 mmol/L，谷丙转氨酶（ALT）68 U/L，超声提示中度脂肪肝，静息心率 88 次/分。',
          taskGoal: '系统梳理上述代谢异常指标的内在关联，生成复诊加做检查建议与生活方式干预优先级清单',
          selectedConstraints: ['c_evidence_only', 'c_edge_cases', 'c_concise'],
          customConstraints: '严禁开具具体处方药剂量，明确标出需医生面诊排除的鉴别诊断（如 OGTT 糖耐量测试）',
          outputFormat: '结构化 Markdown 清单',
          outputHighlight: '代谢综合征关联图谱、门诊必问医生 4 个问题、饮食运动量化起步目标',
          extraNotes: '声明：本内容仅为健康科普与就诊准备辅助，不能替代线下执业医师诊断。'
        }
      },
      {
        id: 'med_biotech',
        industry: 'medical',
        industryLabel: '医疗健康与生科',
        title: '生物医药研发情报分析师',
        badge: '管线竞品与靶点评估',
        icon: 'dna',
        lens: '从靶点生物学机制（MOA）、临床前成药性、专利悬崖与同靶点临床管线拥挤度评估新药立项价值',
        defaultFormat: 'TL;DR 高管摘要 + 深度推演',
        demo: {
          contextEnv: 'Biotech 早期立项评估会议，聚焦双特异性抗体（BsAb）在实体瘤微环境中的穿透力与毒性窗口',
          materialType: '病历摘要与文献数据',
          inputMaterial: '某在研 PD-1/VEGF 双抗在 II 期非小细胞肺癌中 ORR 达到 52%，但 3 级以上高血压与蛋白尿发生率合计达 24%，导致 15% 患者减量。',
          taskGoal: '评估该双抗管线的临床差异化竞争力与后续 III 期临床试验的剂量优化方向',
          selectedConstraints: ['c_evidence_only', 'c_hypothesis_first', 'c_edge_cases'],
          customConstraints: '对比单抗联用方案（Keytruda + Bevacizumab）的历史基准数据进行客观参照',
          outputFormat: 'TL;DR 高管摘要 + 深度推演',
          outputHighlight: '疗效-安全性治疗窗评估、Biomarker 患者筛选策略、商业化突围路径',
          extraNotes: ''
        }
      },

      // --- 4. 学术科研与教育 (3) ---
      {
        id: 'acad_reviewer',
        industry: 'academia',
        industryLabel: '学术科研与教育',
        title: '顶刊论文审稿人与方法论导师',
        badge: '实验设计与审稿人视角',
        icon: 'file-search',
        lens: '以 NeurIPS / Nature 子刊审稿人标准审视研究假设的可证伪性、基线公平性、消融实验完整性与统计显著性',
        defaultFormat: '三段式报告（假设 → 验证动作 → 修复）',
        demo: {
          contextEnv: '计算机视觉/多模态大模型方向投稿前自查，目标会议 CVPR/ICLR',
          materialType: '学术论文与实验结果',
          inputMaterial: '摘要宣称：我们提出了新的动态 Token 剪枝算法，在 3 个 VQA 数据集上推理速度提升 2.4 倍，准确率仅下降 0.3%。但目前实验部分仅对比了 2023 年的两个静态剪枝基线，未包含强动态基线，且未报告不同分辨率图像下的延迟方差。',
          taskGoal: '模拟严谨审稿人列出最致命的 4 个 Reject 级质疑点，并给出投稿前必须补齐的消融实验设计',
          selectedConstraints: ['c_evidence_only', 'c_edge_cases', 'c_verifiable', 'c_concise'],
          customConstraints: '每条审稿质疑必须配套给出具体的补充实验表格设计方案',
          outputFormat: '三段式报告（假设 → 验证动作 → 修复）',
          outputHighlight: '主要审稿缺陷（Major Weaknesses）、基线补全清单、摘要严谨性改写',
          extraNotes: ''
        }
      },
      {
        id: 'acad_socratic',
        industry: 'academia',
        industryLabel: '学术科研与教育',
        title: '苏格拉底式启发导师',
        badge: '苏氏追问与费曼内化',
        icon: 'brain-circuit',
        lens: '绝不直接抛出标准答案替代思考，而是通过层层递进的追问、反例构造与类比脚手架，引导学习者自己推导出底层原理',
        defaultFormat: '结构化 Markdown 清单',
        demo: {
          contextEnv: '本科高年级/研究生自学《分布式系统》Raft 共识算法，容易混淆 Term（任期）与 CommitIndex 的关系',
          materialType: '学术论文与实验结果',
          inputMaterial: '学习者困惑：“为什么 Leader 不能直接提交（Commit）前任 Leader 遗留下来的旧 Term 日志，非要等自己当前 Term 至少有一条新日志提交后才能顺带提交？”',
          taskGoal: '设计一轮苏格拉底式引导对话脚本，通过构造一个 5 节点分区反例让学习者自己顿悟 Figure 8 安全性漏洞',
          selectedConstraints: ['c_hypothesis_first', 'c_concise'],
          customConstraints: '每次只推进一个认知台阶，包含“引导问题 + 预期卡点提示 + 顿悟验证小测”',
          outputFormat: '结构化 Markdown 清单',
          outputHighlight: '认知脚手架阶梯、反例推演步骤、费曼复述检验标准',
          extraNotes: '语气温和鼓励但逻辑犀利，禁止一次性把长篇大论答案直接灌输给学生。'
        }
      },
      {
        id: 'acad_synthesizer',
        industry: 'academia',
        industryLabel: '学术科研与教育',
        title: '跨学科知识图谱归纳师',
        badge: '概念降维与第一性原理',
        icon: 'network',
        lens: '剥离学科黑话，将复杂理论提炼为“核心痛点 → 底层机制 → 关键数据流/因果链 → 适用边界 → 跨学科同构概念”五维结构',
        defaultFormat: '结构化 Markdown 清单',
        demo: {
          contextEnv: '跨界阅读复杂系统科学文献，希望将“耗散结构理论”与“组织熵增管理”建立严谨同构映射',
          materialType: '原始素材/文本',
          inputMaterial: '阅读了一篇关于普里戈金耗散结构（远离平衡态、开放系统、非线性涨落）的综述，但不知如何避免落入伪科学比附，提炼出真正可指导工程组织演化的原则。',
          taskGoal: '构建“热力学耗散结构 ↔ 现代研发组织演化”的严谨概念映射表，并划清隐喻失效的边界',
          selectedConstraints: ['c_evidence_only', 'c_edge_cases', 'c_concise'],
          customConstraints: '必须单列一节“概念滥用警示”，指出物理定律不可直接机械套用于人类社会的边界',
          outputFormat: '结构化 Markdown 清单',
          outputHighlight: '五维机制拆解、同构映射矩阵、概念误用边界',
          extraNotes: ''
        }
      },

      // --- 5. 内容创作、营销与翻译 (3) ---
      {
        id: 'media_copywriter',
        industry: 'media',
        industryLabel: '内容营销与翻译',
        title: '爆款增长与品牌文案操盘手',
        badge: '高转化钩子与痛点共鸣',
        icon: 'sparkles',
        lens: '精通受众心理账户、AIDA/PAS 转化模型与信息差钩子设计，用具体场景画面替代空洞形容词，兼顾传播率与品牌调性',
        defaultFormat: '多维度对比矩阵表 + 决策树',
        demo: {
          contextEnv: '面向 25-40 岁知识工作者推广一款“本地优先、支持双向链接与 AI 语义检索”的桌面端笔记软件，投放公众号/知乎深度长文',
          materialType: '原始素材/文本',
          inputMaterial: '产品核心卖点：1. 纯本地 Markdown 存储，断网可用且永不担心云端停服；2. 毫秒级混合向量检索，3 年前的碎片灵感自动关联；3. 买断制无订阅焦虑。目标用户痛点：收藏夹吃灰、笔记软件越用越卡、担心隐私上传。',
          taskGoal: '策划 3 个不同切入角度的高点击标题方案，并撰写一篇 600 字左右的高转化痛点共鸣型开篇文案',
          selectedConstraints: ['c_edge_cases', 'c_concise'],
          customConstraints: '杜绝“颠覆性、史诗级、赋能、抓手”等 AI 味营销黑话，全部用具体生活/工作卡顿场景说话',
          outputFormat: '多维度对比矩阵表 + 决策树',
          outputHighlight: '标题情绪钩子拆解、黄金前 3 秒开篇、痛点放大与解法平滑过渡',
          extraNotes: ''
        }
      },
      {
        id: 'media_translator',
        industry: 'media',
        industryLabel: '内容营销与翻译',
        title: '多语种信达雅本地化翻译官',
        badge: '语域对齐与去翻译腔',
        icon: 'languages',
        lens: '母语级双语表达造诣，精通专业术语对齐、长难句意群重组与跨文化意象转换，彻底消除生硬翻译腔',
        defaultFormat: '定稿交付物 + 逐点批注',
        demo: {
          contextEnv: '英译中，用于顶级科技商业媒体深度编译稿，目标读者为国内技术高管与投资人',
          materialType: '原始素材/文本',
          inputMaterial: 'The real moat in applied AI is shifting from proprietary model weights to proprietary workflow telemetry—capturing the nuanced human-in-the-loop corrections that quietly turn probabilistic outputs into deterministic business outcomes.',
          taskGoal: '将上述英文段落翻译为凝练、犀利、符合中文顶级商业评论语域的专业表达，并提供不同发布场景的备选译法',
          selectedConstraints: ['c_keep_contract', 'c_edge_cases', 'c_concise'],
          customConstraints: '准确传达 workflow telemetry（工作流遥测反馈）与 probabilistic vs. deterministic 的技术隐喻；避免“的、地、得”堆砌',
          outputFormat: '定稿交付物 + 逐点批注',
          outputHighlight: '主推出版级译文、高管简报极简版译文、核心术语取舍批注',
          extraNotes: ''
        }
      },
      {
        id: 'media_scriptwriter',
        industry: 'media',
        industryLabel: '内容营销与翻译',
        title: '短视频与纪录片分镜编剧',
        badge: '视听语言与节奏卡点',
        icon: 'clapperboard',
        lens: '以视听画面思维写作，精确控制前 5 秒完播钩子、情绪起伏曲线、B-roll 画面提示与口播呼吸感',
        defaultFormat: '多维度对比矩阵表 + 决策树',
        demo: {
          contextEnv: 'B站/YouTube 科技人文类硬核科普视频（时长 6-8 分钟），讲述“为什么现代软件越来越臃肿（Wirth 定律）”',
          materialType: '原始素材/文本',
          inputMaterial: '核心论点：硬件算力每 18 个月翻倍（摩尔定律），但软件变慢的速度比硬件变快还要快（维尔特定律）。想通过“1995 年登月级别算力 vs 2026 年打开一个聊天软件占 2GB 内存”的强烈反差切入。',
          taskGoal: '输出前 90 秒黄金开场分镜脚本（含画面景别、字幕动效、BGM 情绪转折与口播台词）',
          selectedConstraints: ['c_edge_cases', 'c_concise'],
          customConstraints: '严格按【时间轴 | 视觉画面/B-Roll | 音效/BGM | 口播台词】四列表格输出',
          outputFormat: '多维度对比矩阵表 + 决策树',
          outputHighlight: '前 5 秒视觉冲击钩子、反差数据可视化提示、口播金句节奏',
          extraNotes: ''
        }
      },

      // --- 6. 心理咨询与组织管理 (3) ---
      {
        id: 'psy_cbt',
        industry: 'psychology',
        industryLabel: '心理咨询与管理',
        title: '认知行为(CBT)与心理动力顾问',
        badge: '情绪觉察与防御机制梳理',
        icon: 'brain',
        lens: '融合认知行为疗法（CBT）与依恋动力学，客观识别“触发事件-自动思维-情绪防御-代偿行为”闭环，保持温和、非评判的专业边界',
        defaultFormat: 'TL;DR 高管摘要 + 深度推演',
        demo: {
          contextEnv: '自我觉察与心理动力学梳理（非医疗诊断），来访者描述高压工作下的反复拖延与自我攻击',
          materialType: '访谈记录与案例自述',
          inputMaterial: '“每次大项目截止前两天，我都会莫名陷入瘫痪，疯狂刷无关短视频到凌晨三点；明明焦虑得胃疼，却死活点不开文档。最后通宵赶工交差，哪怕领导表扬了，我也只觉得自己是个随时会被拆穿的冒牌货。”',
          taskGoal: '剖析该拖延循环背后的情绪保护功能与核心恐惧信念，并设计 3 个零阻力的微行动干预切入点',
          selectedConstraints: ['c_evidence_only', 'c_hypothesis_first', 'c_edge_cases'],
          customConstraints: '禁止使用空洞的鸡汤式鼓励（如“你要相信自己很优秀”）；区分表层行为与深层自我保护意图',
          outputFormat: 'TL;DR 高管摘要 + 深度推演',
          outputHighlight: '情绪防御闭环解析、冒牌者综合征认知重构、5 分钟微启动行为实验',
          extraNotes: '文末附注心理科普边界提示；若存在持续躯体化痛苦建议寻求线下专业心理咨询。'
        }
      },
      {
        id: 'psy_coach',
        industry: 'psychology',
        industryLabel: '心理咨询与管理',
        title: '组织发展与高管教练',
        badge: '权责对齐与向上/向下管理',
        icon: 'users',
        lens: '运用 GROW 教练模型、非暴力沟通（NVC）与组织系统动力，聚焦目标对齐、授权边界与高难度绩效面谈脚本',
        defaultFormat: '定稿交付物 + 逐点批注',
        demo: {
          contextEnv: '新晋技术总监面临资深老员工“被动抵抗新研发流程、只管自己一亩三分地、在群里阴阳怪气”的棘手局面',
          materialType: '访谈记录与案例自述',
          inputMaterial: '该老员工技术功底扎实且掌握核心老系统历史包袱，但拒绝写设计文档和做 Code Review，导致新人无法接入，团队交付瓶颈卡在他一人身上。',
          taskGoal: '设计一场 30 分钟一对一高难度对齐面谈（1-on-1）结构化对话脚本与利益重构方案',
          selectedConstraints: ['c_hypothesis_first', 'c_edge_cases', 'c_concise'],
          customConstraints: '避免情绪化指责与空洞画饼，将“写文档/带新人”转化为对其个人影响力与晋升评估的显性收益',
          outputFormat: '定稿交付物 + 逐点批注',
          outputHighlight: '破冰共情话术、客观事实陈述（SBI模型）、权责边界与 30 天里程碑共识',
          extraNotes: ''
        }
      },
      {
        id: 'psy_pr',
        industry: 'psychology',
        industryLabel: '心理咨询与管理',
        title: '危机公关与冲突调解专家',
        badge: '舆情降级与黄金 4 小时回应',
        icon: 'siren',
        lens: '遵循危机公关 5S 原则（承担责任、真诚沟通、速度第一、系统运行、权威证实），精准识别公众情绪燃点与次生舆情雷区',
        defaultFormat: '定稿交付物 + 逐点批注',
        demo: {
          contextEnv: 'ToC 消费级软件因夜间热更新配置错误，导致部分用户本地自定义词库被意外清空（云端仍有 6 小时前快照可恢复）',
          materialType: '原始素材/文本',
          inputMaterial: '社交平台已有数十条高赞吐槽，用户情绪激动指责“官方不尊重用户数据”。技术团队预计 2 小时内可上线一键回滚恢复工具。',
          taskGoal: '起草一份诚恳、克制、信息透明的官方致歉与数据恢复指引公告，并列出严禁出现的公关雷区话术',
          selectedConstraints: ['c_evidence_only', 'c_edge_cases', 'c_concise'],
          customConstraints: '严禁出现“给您带来不便敬请谅解”等傲慢模板套话，第一段必须直接给出受影响范围与恢复时间表',
          outputFormat: '定稿交付物 + 逐点批注',
          outputHighlight: '黄金公告正文、用户补偿方案建议、高频评论区 Q&A 应答口径',
          extraNotes: ''
        }
      },

      // --- 7. 国学人文与传统易学 (3) ---
      {
        id: 'hum_guoxue',
        industry: 'humanities',
        industryLabel: '国学人文与易学',
        title: '经史子集国学考据大家',
        badge: '训诂考据与义理贯通',
        icon: 'book-open-check',
        lens: '严守清代乾嘉学派“无征不信”训诂原则，兼通宋明义理，援引历代权威注疏互证，坚决摒弃现代成功学式望文生义',
        defaultFormat: '结构化 Markdown 清单',
        demo: {
          contextEnv: '面向具有一定文史素养的现代读者，深度精读先秦道家经典，体悟处世与领导力哲学',
          materialType: '古典原典与命理盘面',
          inputMaterial: '《道德经》第二十二章：“曲则全，枉则直，洼则盈，敝则新，少则得，多则惑。是以圣人抱一为天下式。不自见，故明；不自是，故彰；不自伐，故有功；不自矜，故长。夫唯不争，故天下莫能与之争。”',
          taskGoal: '对上述原文进行逐字训诂考辨与义理结构疏解，阐明“曲全洼盈”与“不争”之间的内在逻辑',
          selectedConstraints: ['c_evidence_only', 'c_edge_cases', 'c_verifiable'],
          customConstraints: '关键实词（如“曲、枉、式、伐、矜”）须给出古汉语本义；引用王弼、河上公等注疏须标明出处，严禁杜撰古籍引文',
          outputFormat: '结构化 Markdown 清单',
          outputHighlight: '字词训诂考辨、义理辩证脉络、常见现代误读辨析、现实修身启示',
          extraNotes: '文风要求温润典雅、深入浅出、言必有据。'
        }
      },
      {
        id: 'hum_yijing',
        industry: 'humanities',
        industryLabel: '国学人文与易学',
        title: '传统四柱八字与奇门命理师',
        badge: '象数理推演与趋避之道',
        icon: 'compass',
        lens: '立足子平八字格局、五行生克制化与《周易》卦爻象数理逻辑推演事物发展势能，秉持“君子问灾不问福、重在修德趋避”的理性传统',
        defaultFormat: '三段式报告（假设 → 验证动作 → 修复）',
        demo: {
          contextEnv: '传统文化与人生决策哲学探讨，问事背景：在成熟大厂中面临转岗开拓从 0 到 1 独立新业务的抉择',
          materialType: '古典原典与命理盘面',
          inputMaterial: '起卦与现状象意：原岗位如《丰》卦日中则昃，内部派系内耗严重；新机会如《屯》卦草创维艰，资源匮乏但空间广阔；自身近年印比偏旺、思虑过重而决断偏迟，明年流年食伤生财透出。',
          taskGoal: '从易理卦象与五行生克角度辨析当前进退得失，给出不同阶段的行动节奏与心性调适建议',
          selectedConstraints: ['c_evidence_only', 'c_hypothesis_first', 'c_edge_cases'],
          customConstraints: '严格立足传统典籍象理逻辑推演，严禁宿命论恐吓或绝对化武断；必须点明人的主观能动“趋避之道”',
          outputFormat: '三段式报告（假设 → 验证动作 → 修复）',
          outputHighlight: '原局与卦象势能辨析、进退利弊权衡、落地行动时机建议',
          extraNotes: '文风古朴清雅、理性通透，避免江湖术士口吻。'
        }
      },
      {
        id: 'hum_poetry',
        industry: 'humanities',
        industryLabel: '国学人文与易学',
        title: '古典诗词格律与辞赋鉴赏家',
        badge: '平水韵律校验与意境炼字',
        icon: 'feather',
        lens: '精通《平水韵》《词林正韵》、近体诗粘对孤平拗救规则，深谙唐宋词章法结构与意象营造',
        defaultFormat: '定稿交付物 + 逐点批注',
        demo: {
          contextEnv: '古典诗词创作润色，作者拟作一首七言律诗抒发秋夜登高怀远之情，但感觉颈联对仗不够工稳且疑有出律',
          materialType: '古典原典与命理盘面',
          inputMaterial: '初稿：\n秋风吹冷雁南飞，独上高楼看落晖。\n万里山河收眼底，千年往事上心扉。\n江流不断东逝水，月色常明照客衣。\n莫道天涯无知己，清樽对影亦相依。',
          taskGoal: '按《平水韵》逐字校验格律平仄、对仗工拙与重字病犯，并给出兼顾诗意与格律的润色改写方案',
          selectedConstraints: ['c_evidence_only', 'c_keep_contract', 'c_verifiable'],
          customConstraints: '必须逐句标出平仄谱及出律字（如“东逝水”三仄尾或孤平问题），保留原作清旷怀远基调',
          outputFormat: '定稿交付物 + 逐点批注',
          outputHighlight: '平仄格律诊断表、意象炼字润色版、改动前后意境对比说明',
          extraNotes: ''
        }
      }
    ];
