# Component catalog

The source snapshot was extracted from <https://www.beautifului.dev/> on 2026-08-19. The authoritative machine-readable inventory is `assets/component-manifest.json`.

## Agent feedback and output

| Slug | File | Use | Variants |
| --- | --- | --- | --- |
| `loading-state` | `LoadingState.tsx` | Long-running activity with elapsed time | Drive, Dots, Orbit, Surfer |
| `thinking-state` | `ThinkingState.tsx` | Expandable reasoning/tool trace | Steps, Reasoning, Search, Coding |
| `streaming-text` | `StreamingText.tsx` | Progressive answer with citations and follow-ups | — |
| `code-block` | `CodeBlock.tsx` | Line-by-line generated code with copy | — |
| `tool-chips` | `ToolChips.tsx` | Expandable tool calls and file edits | — |
| `task-rows` | `TaskRows.tsx` | Running, failed, retried, and completed tasks | Capsules |

## Human control and composition

| Slug | File | Use | Variants |
| --- | --- | --- | --- |
| `approval-card` | `ApprovalCard.tsx` | Multi-step human-in-the-loop questions | — |
| `recommendation-card` | `RecommendationCard.tsx` | Recommendation, confidence, alternatives, confirmation | — |
| `selection-actions` | `SelectionActions.tsx` | Contextual rewrite actions attached to selected text | — |
| `chat-composer` | `ChatComposer.tsx` | Chat panel, response sequence, and composer | — |
| `prompt-bar` | `PromptBar.tsx` | Attachments, sources, commands, model picker, dictation | Rounded, Pill |
| `fine-tune-card` | `FineTuneCard.tsx` | Scrubbable design-property inspector | — |

## Knowledge, data, and workflows

| Slug | File | Use | Variants |
| --- | --- | --- | --- |
| `context-cards` | `ContextCards.tsx` | Retrieved chunks with source metadata | — |
| `diff-table` | `DiffTable.tsx` | Include/exclude proposed tabular edits | — |
| `records-table` | `RecordsTable.tsx` | AI spreadsheet/CRM grid with configurable properties | — |
| `filter-table` | `FilterTable.tsx` | Live status filtering | — |
| `flowchart` | `Flowchart.tsx` | Draggable trigger and condition workflow | — |
| `insight-cards` | `InsightCards.tsx` | Carousel of interactive live charts | — |

## Navigation and discovery

| Slug | File | Use | Variants |
| --- | --- | --- | --- |
| `sidebar-nav` | `SidebarNav.tsx` | Workspace switcher, chat history, collapse, search | — |
| `search` | `Search.tsx` | Command search, filtering, and empty state | — |

## Common compositions

- Agent response: `thinking-state` → `tool-chips` or `task-rows` → `streaming-text`.
- Guarded action: `recommendation-card` → `approval-card` → host application callback.
- AI data workspace: `sidebar-nav` + `prompt-bar` + `records-table` or `diff-table`.
- Research answer: `thinking-state` + `context-cards` + `streaming-text`.

Do not render every intermediate primitive simultaneously unless the information architecture calls for it. The components intentionally overlap in how they represent agent progress.
