---
name: beautiful-ui
description: Implement or adapt polished AI-native React interfaces using the bundled Beautiful UI component library. Use for agent status, streaming answers, approvals, tool activity, prompts, AI data tables, navigation, insights, or contextual AI actions; do not use for non-React native/mobile UI.
---

# Beautiful UI

Use the bundled source snapshot to add AI-native interface primitives without rediscovering their interaction and motion details. The assets contain all 20 upstream components, their shared compatibility primitives, the exact upstream compiled styles, a machine-readable manifest, and the MIT license.

## Route the request

Read [references/component-catalog.md](references/component-catalog.md) when choosing components or comparing variants. Read [references/integration.md](references/integration.md) before copying code into a project, resolving dependencies, or adapting styles.

Use `node scripts/install-component.mjs --list` to inspect the catalog. For an authorized project edit, the script can copy one or more components with `--target <repo> --component <slug>`. Use `--all` only when the user actually wants the entire library installed. The script never installs packages or edits `package.json`.

## Implement

1. Inspect the target framework, source root, package manager, path aliases, Tailwind version, existing tokens, and global stylesheet before editing.
2. Select the smallest component set that satisfies the product behavior. Treat the bundled components as working reference implementations, not mandatory page architecture.
3. Preserve the interaction state machine, keyboard behavior, reduced-motion handling, and responsive sizing while replacing demo copy, mock timers, sample URLs, analytics, and callbacks with the target application's real data and actions.
4. Choose a styling strategy from the integration reference. Prefer adapting tokens into an existing design system; use the compiled CSS snapshot when exact fidelity or a standalone prototype matters more than avoiding global CSS overlap.
5. Resolve local imports for `Button`, `Shimmer`, `StreamText`, and `GlideMenu`. Install external packages only when the user has authorized project changes and the component needs them.
6. Preserve `assets/LICENSE` in redistributed copies or substantial portions of upstream code.
7. Verify the result in the target app. At minimum, run its relevant typecheck/build and exercise the component's main interaction, dark mode, and reduced-motion path when available.

## Boundaries

- These assets provide UI behavior only. Do not imply that approvals execute tools, streaming text connects to a model, or tables persist data until the host application wires those capabilities.
- Do not silently overwrite an existing component, atom, style file, or license. Review and merge instead; the installer requires `--force` for collisions.
- Keep upstream source files intact inside the skill. Make application-specific changes in the target project so the snapshot remains reusable and auditable.
