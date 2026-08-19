# Beautiful UI Codex Skill

`beautiful-ui` 是一个用于构建精致 AI 原生 React 界面的 Codex Skill。仓库收录
[Beautiful UI](https://www.beautifului.dev/) 的全部 20 个组件，以及共享基础组件、
上游原始样式、依赖信息和集成指南。

这个 Skill 可以帮助 Codex 选择、安装和改造 Agent 状态、流式回答、人工审批、
提示词输入、AI 数据表格、导航、图表及上下文编辑组件。

## 安装 Skill

将仓库克隆到 Codex Skills 目录：

```bash
git clone https://github.com/zneghao777/beautiful-ui-skill.git \
  ~/.codex/skills/beautiful-ui
```

安装完成后开启一个新的 Codex 任务，然后显式调用 Skill，或者直接描述相应的
React UI 开发需求。

```text
使用 $beautiful-ui 为这个应用添加 Thinking、Tool Chips 和 Streaming Text。
```

## 组件清单

仓库收录了 2026 年 8 月 19 日创建快照时 Beautiful UI 官网发布的全部组件。

| 组件 | Slug | 用途 | 变体 |
| --- | --- | --- | --- |
| Loading State | `loading-state` | 带微光效果和耗时显示的像素网格加载器 | Drive、Dots、Orbit、Surfer |
| Thinking | `thinking-state` | 可展开的 Agent 执行轨迹 | Steps、Reasoning、Search、Coding |
| Streaming Text | `streaming-text` | 带来源和追问建议的渐进式回答 | — |
| Approval Card | `approval-card` | Agent 执行操作前的人工审批问题 | — |
| Tool Chips | `tool-chips` | 可展开的工具调用和代码修改记录 | — |
| Task Rows | `task-rows` | 展示运行、失败、重试和完成状态的任务行 | Capsules |
| Chat | `chat-composer` | 带回复内容和输入框的多标签聊天面板 | — |
| Prompt Bar | `prompt-bar` | 支持来源、命令、模型选择、语音输入和发送 | Rounded、Pill |
| Recommendation Card | `recommendation-card` | 展示推荐、置信度、备选方案和确认操作 | — |
| Context Cards | `context-cards` | 展示检索到的知识片段及其来源 | — |
| Diff Table | `diff-table` | 审核 AI 提出的表格数据修改 | — |
| Records Table | `records-table` | AI 电子表格及 CRM 风格属性网格 | — |
| Filter Table | `filter-table` | 使用状态标签筛选实时数据 | — |
| Sidebar Nav | `sidebar-nav` | 工作区、导航、历史记录、搜索和折叠侧边栏 | — |
| Search | `search` | 支持实时筛选的命令搜索 | — |
| Flowchart | `flowchart` | 可拖动的触发器和条件工作流 | — |
| Insight Cards | `insight-cards` | 带实时图表的分页 Agent 洞察卡片 | — |
| Code Block | `code-block` | 逐行流式显示 Agent 生成的代码 | — |
| Fine-tune Card | `fine-tune-card` | 可交互的设计属性检查器 | — |
| Selection Actions | `selection-actions` | 附着在选中文本上的 AI 上下文操作 | — |

机器可读的清单位于 `assets/component-manifest.json`，更详细的使用说明位于
`references/component-catalog.md`。

## 将组件安装到项目

仓库提供的安装脚本会复制指定组件、共享基础组件、编译样式和上游许可证。脚本
不会安装软件包、修改 `package.json`，也不会覆盖内容不同的已有文件，除非传入
`--force`。

查看全部可用组件：

```bash
node scripts/install-component.mjs --list
```

安装指定组件：

```bash
node scripts/install-component.mjs \
  --target /path/to/react-project \
  --component thinking-state \
  --component streaming-text
```

安装全部组件：

```bash
node scripts/install-component.mjs \
  --target /path/to/react-project \
  --all
```

如果目标应用已经使用 Tailwind 或其他全局 CSS 重置，请先阅读
`references/integration.md`，再导入编译样式。

## 依赖

大多数组件只依赖 React。组件清单记录了特定组件需要的额外软件包。

| 组件 | 额外软件包 |
| --- | --- |
| Tool Chips、Sidebar Nav | `react-dom` |
| Chat | `posthog-js` |
| Prompt Bar | `glimm` |
| Insight Cards | `liveline` |
| Sidebar Nav | `@central-icons-react/round-outlined-radius-2-stroke-2` |
| Selection Actions | `iconoir-react` |

Chat 组件仅使用 PostHog 记录一个演示分析事件。如果目标应用不使用 PostHog，
可以删除相应调用。

## 仓库结构

仓库将可复用的 Skill 指令、组件源码和按需读取的集成资料分开存放。

```text
beautiful-ui-skill/
├── SKILL.md
├── agents/openai.yaml
├── assets/
│   ├── components/       # 20 个上游 TSX 组件
│   ├── atoms/            # Button、Shimmer 和 StreamText
│   ├── primitives/       # GlideMenu
│   ├── styles/           # 上游编译样式原始快照
│   ├── component-manifest.json
│   └── LICENSE           # Beautiful UI 上游许可证
├── references/
│   ├── component-catalog.md
│   └── integration.md
└── scripts/
    └── install-component.mjs
```

## 验证情况

当前发布的快照已经通过以下检查：

- Codex Skill 目录结构校验。
- 20 个组件的清单完整性比对。
- 20 个组件和 4 个共享实现的 TSX 语法解析。
- 本地导入及外部依赖覆盖检查。
- 全量安装演练和重复安装安全测试。

## 许可证与署名

Skill 封装和集成工具采用根目录 `LICENSE` 中的 MIT License。

仓库收录的 Beautiful UI 组件源码和样式继续遵循 `assets/LICENSE` 中的上游
MIT License 及版权声明。Beautiful UI 由 Shane Levine 创建，官网为
[beautifului.dev](https://www.beautifului.dev/)。

## 后续维护

如果上游组件发生变化、集成方式需要新的兼容层，或者组件依赖信息已经失效，
可以在仓库中提交 Issue。
