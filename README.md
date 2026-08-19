# Beautiful UI skill for Codex

`beautiful-ui` is a Codex skill for building polished, AI-native React
interfaces. It packages all 20 components from
[Beautiful UI](https://www.beautifului.dev/), their shared primitives, exact
upstream styles, dependency metadata, and integration guidance.

The skill helps Codex select, install, and adapt components for agent progress,
streaming responses, approvals, prompts, AI data tables, navigation, charts,
and contextual editing.

## Install the skill

Clone the repository into your Codex skills directory:

```bash
git clone https://github.com/zneghao777/beautiful-ui-skill.git \
  ~/.codex/skills/beautiful-ui
```

Start a new Codex task after installation, then invoke the skill explicitly or
describe a matching React UI task.

```text
Use $beautiful-ui to add Thinking, Tool Chips, and Streaming Text to this app.
```

## Component catalog

The repository contains every component published on the Beautiful UI homepage
when this snapshot was created on August 19, 2026.

| Component | Slug | Purpose | Variants |
| --- | --- | --- | --- |
| Loading State | `loading-state` | Pixel-grid loader with shimmer and elapsed time | Drive, Dots, Orbit, Surfer |
| Thinking | `thinking-state` | Expandable agent traces | Steps, Reasoning, Search, Coding |
| Streaming Text | `streaming-text` | Progressive answer with sources and follow-ups | — |
| Approval Card | `approval-card` | Human-in-the-loop questions before an agent acts | — |
| Tool Chips | `tool-chips` | Expandable tool calls and code edits | — |
| Task Rows | `task-rows` | Running, failed, retried, and completed tasks | Capsules |
| Chat | `chat-composer` | Tabbed chat panel with replies and a composer | — |
| Prompt Bar | `prompt-bar` | Sources, commands, model picker, dictation, and send | Rounded, Pill |
| Recommendation Card | `recommendation-card` | Recommendation, confidence, alternatives, and confirmation | — |
| Context Cards | `context-cards` | Retrieved knowledge chunks with sources | — |
| Diff Table | `diff-table` | Reviewable AI-proposed tabular edits | — |
| Records Table | `records-table` | AI spreadsheet and CRM-style property grid | — |
| Filter Table | `filter-table` | Status chips that filter live data | — |
| Sidebar Nav | `sidebar-nav` | Workspace, navigation, history, search, and collapse | — |
| Search | `search` | Command search with live filtering | — |
| Flowchart | `flowchart` | Draggable trigger and condition workflow | — |
| Insight Cards | `insight-cards` | Paged agent insights with live charts | — |
| Code Block | `code-block` | Agent-written code streamed line by line | — |
| Fine-tune Card | `fine-tune-card` | Interactive design-property inspector | — |
| Selection Actions | `selection-actions` | Contextual AI actions attached to selected text | — |

The machine-readable catalog is available in
`assets/component-manifest.json`. Detailed usage guidance is available in
`references/component-catalog.md`.

## Install components into a project

The bundled installer copies selected components, shared primitives, compiled
styles, and the upstream license. It doesn't install packages, modify
`package.json`, or overwrite different files unless you pass `--force`.

List all available components:

```bash
node scripts/install-component.mjs --list
```

Install selected components:

```bash
node scripts/install-component.mjs \
  --target /path/to/react-project \
  --component thinking-state \
  --component streaming-text
```

Install the complete component set:

```bash
node scripts/install-component.mjs \
  --target /path/to/react-project \
  --all
```

Review `references/integration.md` before importing the compiled styles into an
application that already uses Tailwind or another global CSS reset.

## Dependencies

Most components require only React. The manifest records the additional
packages used by specific components.

| Component | Additional package |
| --- | --- |
| Tool Chips, Sidebar Nav | `react-dom` |
| Chat | `posthog-js` |
| Prompt Bar | `glimm` |
| Insight Cards | `liveline` |
| Sidebar Nav | `@central-icons-react/round-outlined-radius-2-stroke-2` |
| Selection Actions | `iconoir-react` |

The Chat component uses PostHog only for a demonstration analytics event. You
can remove that call when the target application doesn't use PostHog.

## Repository layout

The repository keeps reusable instructions separate from source assets and
conditional integration references.

```text
beautiful-ui-skill/
├── SKILL.md
├── agents/openai.yaml
├── assets/
│   ├── components/       # 20 upstream TSX components
│   ├── atoms/            # Button, Shimmer, and StreamText
│   ├── primitives/       # GlideMenu
│   ├── styles/           # Exact upstream compiled CSS
│   ├── component-manifest.json
│   └── LICENSE           # Upstream Beautiful UI license
├── references/
│   ├── component-catalog.md
│   └── integration.md
└── scripts/
    └── install-component.mjs
```

## Validation

The published snapshot has passed the following checks:

- Codex skill structure validation.
- A 20-of-20 component inventory comparison.
- TSX parsing for 20 components and four shared implementations.
- Local import and external dependency coverage checks.
- A full installation rehearsal and repeat-install safety test.

## License and attribution

The skill wrapper and integration tooling are available under the MIT License
in `LICENSE`.

The bundled Beautiful UI component source and styles remain subject to the
upstream MIT License and copyright notice in `assets/LICENSE`. Beautiful UI was
created by Shane Levine and is available at
[beautifului.dev](https://www.beautifului.dev/).

## Next steps

Open an issue when a component changes upstream, an integration path needs a
new compatibility layer, or a component dependency is no longer accurate.
