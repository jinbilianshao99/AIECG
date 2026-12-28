# AIECG · AI 提示词广场与多模型契约工作台

收录 **118 条高信噪比提示词**（94 项精选角色/技能 + 24 个深度行业专家角色），覆盖 **10 大专业领域**，支持 **简体中文 / English / 日本語** 三语界面与全量内容切换，并内置 **6 大模型厂商定向优化引擎**（通用标准、OpenAI GPT、Anthropic Claude、Google Gemini、DeepSeek R1/V3、阿里通义 Qwen）。纯静态离线运行，无需构建或联网。

---

## 一、快速开始

- 下载并解压项目，保留目录结构，直接双击打开 `index.html`（或原工作台入口 `AI Execution Contract Generator.html`）。所有样式、图标、多语言资源包与提示词数据均随项目提供，支持 `file://` 本地离线打开。
- 也可在项目根目录运行 `python3 -m http.server 8765`，访问 <http://localhost:8765/>。
- 发布到 GitHub Pages：在 [Settings → Pages](https://github.com/jinbilianshao99/AIECG/settings/pages) 选择 **Deploy from a branch** → 分支 **master** → 目录 **/ (root)**。访问地址：<https://jinbilianshao99.github.io/AIECG/>（全部使用相对路径，根目录含 `.nojekyll`）。
- 快捷操作：按 `/` 聚焦搜索（支持中/英/日跨语种关键词检索），点击书签收藏，点击卡片查看详情并按目标模型一键切换优化格式，点击「在工作台精调」自动携带当前模板、目标模型与语言参数进入工作台。

---

## 二、多模型厂商定向优化引擎

广场详情弹窗与契约工作台共用 `assets/compiler.js` 编译引擎，依据各厂商最新官方提示词工程指南，将同一份需求契约编译为最贴合目标模型偏好的结构：

| 模式 | 适用模型 | 核心优化策略 |
|---|---|---|
| **通用标准** (`standard`) | 各类通用对话模型 | 五段式角色锚定、三重引号素材隔离与明确验收标准 |
| **OpenAI · GPT** (`openai`) | GPT-5 / GPT-4.1 / ChatGPT | 遵循 OpenAI 官方顺序：`# Identity → # Instructions → # Output Contract → # Examples → # Context`（稳定前缀利于 Prompt Caching 与精准指令遵循） |
| **Anthropic · Claude** (`claude`) | Claude 4 / Sonnet / Opus | 一致性语义 XML 标签（`<role>` `<context>` `<input_material>` `<objective>` `<guardrails>` `<output_contract>`）；上下文置顶、任务置底，并附温和正向的规则动机说明 |
| **Google · Gemini** (`gemini`) | Gemini 2.5 / Gemini 3 | 遵循 Gemini 官方长上下文策略：**完整背景与素材置顶，具体核心任务与输出结构锚定在最末尾**，避免长输入过早截断 |
| **DeepSeek · 推理** (`deepseek`) | DeepSeek-R1 / V3 / o3 | 合并为单轮直接用户指令，自动精简过程式思维链干预词；检测到 Few-Shot 时自动提醒并转为纯格式参照，避免干扰原生推理链 |
| **阿里通义 · Qwen** (`qwen`) | Qwen3 / Qwen3.5 / Max | 结构化分段标题 + 思考算力聚焦约束（引导将推理集中在核心权衡与边界条件，避免复述输入） |

> 旧版草稿和资产库中的 `xml` 与 `reasoning` 模式会自动无损映射到 `claude` 与 `deepseek`。

---

## 三、多语言支持（中文 / English / 日本語）

- **全量三语本地化**：顶部语言切换器支持 **简体中文 (`zh-CN`)**、**English (`en`)**、**日本語 (`ja`)** 即时切换，覆盖全部 UI 界面、10 大行业分类、6 条正向护栏、全部 **94 条广场提示词** 与 **24 个专家角色实战示例**（语言包位于 `assets/i18n.js`、`assets/locales/en.js`、`assets/locales/ja.js`）。
- **跨语种检索**：无论当前处于何种界面语言，搜索框均可直接输入中文、英文或日文关键词命中对应提示词（如在日文界面搜 `STRIDE` 或在中文界面搜 `SQL`）。
- **独立输出语言**：在广场详情页与工作台预览栏顶部，可单独指定编译后的**提示词输出语言**（默认「跟随界面」，也可选择中文/英文/日文），方便中文/日文界面用户一键输出英文高质量提示词。

---

## 四、内容来源与扩充

共收录 **118 条提示词**，每条均配备专属护栏（`rules`）与推荐交付载体（`output`），覆盖编程开发、内容写作、产品运营、创意设计、数据分析、职场效率、商业金融、学术教育、医疗健康与心理人文 10 大领域：

| 来源 | 数量 | 说明 |
|---|---:|---|
| [prompts.chat 文本榜](https://prompts.chat/api/prompts?sort=upvotes&type=TEXT&perPage=100) | 46 | 精选高赞通用职业条目，经结构化重写并补充领域专属护栏，按 [CC0 1.0](https://github.com/f/prompts.chat/blob/main/LICENSE) 改编 |
| [Fabric patterns](https://github.com/danielmiessler/Fabric/tree/main/data/patterns) | 19 | 含 `extract_wisdom`、`analyze_claims`、`create_threat_model` 等经典模式，按 [MIT](assets/Fabric-LICENSE.txt) 改编 |
| AIECG 精选原创 & 官方库灵感改编 | 29 | 融合 Anthropic Prompt Library、OpenAI Academy Prompt Packs 与 2026 高频场景（SQL 优化、API 契约、Spec 驱动开发、A/B 实验、LLM 裁判评测、6-Pager 备忘录、STAR 面试、NVC 非暴力沟通等） |
| AIECG 深度内置专家角色 | 24 | 保留 24 个完整行业实战演示案例与工作台配置（含三语完整示例） |

---

## 五、四步契约工作台与本地资产库

1. **步骤 1 · 行业角色与评判准则**：统一 10 大分类标签（无重复分类），支持跨语种实时搜索、自定义角色定位与专业视角、一键载入当前角色或技能模板。
2. **步骤 2 · 上下文与输入材料隔离**：填写背景前提、选择素材类型并粘贴原始材料；编译时以三重引号或 XML 标签隔离并附防提示词注入声明。
3. **步骤 3 · 单一核心任务与正向护栏**：勾选 6 项高频正向护栏、填写领域专属红线，支持折叠式 Few-Shot 少样本示范。
4. **步骤 4 · 输出格式与验收标准**：内置 7 种标准交付载体、验收重点与补充备注。
5. **信噪比仪表盘与多语种 Token 估算**：实时检测 4 项护栏完整度与信噪比区间，支持中/日/韩/英文混合精确估算 Token。
6. **自动保存与资产库备份**：所有编辑 400ms 防抖自动保存至浏览器 `localStorage`；支持导出 `.md` / `.json` 以及本地资产库 JSON 合并去重导入导出。

---

## 六、文件结构与校验测试

```text
AIECG/
├── index.html                             # 提示词广场入口（支持多语言与 6 厂商优化）
├── AI Execution Contract Generator.html   # 多模型高信噪比契约工作台
├── assets/
│   ├── i18n.js                            # 多语言字典、分类、护栏、格式与 6 厂商模型配置
│   ├── compiler.js                        # 6 厂商 × 3 语言提示词编译引擎与语法高亮
│   ├── prompts.js                         # 94 条精选提示词（含专属护栏与交付格式）
│   ├── roles.js                           # 24 个深度行业专家角色与完整实战示例
│   ├── locales/
│   │   ├── en.js                          # 全部 118 条英文完整本地化
│   │   └── ja.js                          # 全部 118 条日文完整本地化
│   ├── gallery.js / gallery.css           # 广场交互逻辑与深浅色样式
│   ├── workbench.css                      # 工作台预编译 Tailwind 样式
│   └── icons.js / logo.svg / studio.svg   # 本地 Lucide 图标子集与插画
├── verification/
│   ├── catalog.mjs                        # 数据完整性、三语覆盖率与 6×3 编译器单元测试
│   └── e2e.mjs                            # Headless Chrome 端到端浏览器自动化测试（27 项）
└── README.md
```

修改提示词、翻译或编译逻辑后，可运行以下命令全量校验：

```bash
node verification/catalog.mjs
node verification/e2e.mjs
```

---

## 七、隐私与安全说明

- 所有提示词编译、收藏、草稿与资产库均在**本地浏览器**完成，无后端服务、无网络上报。
- 全部动态渲染内容经严格 HTML 转义，防止 XSS 注入；导入备份仅做 JSON 字段校验。
- 医疗、法律、税务、心理等专业角色输出仅作信息整理与辅助参考，不构成正式执业意见。
