# Integration guide

## Asset layout

- `assets/components/`: all 20 original component source files.
- `assets/atoms/`: compatible `Button`, `Shimmer`, and `StreamText` implementations required by local imports.
- `assets/primitives/GlideMenu.tsx`: compatible animated menu highlight primitive.
- `assets/styles/upstream-base.css`: exact upstream base and generated utility CSS snapshot.
- `assets/styles/upstream-components.css`: exact upstream component rules, tokens, themes, and keyframes.
- `assets/LICENSE`: upstream MIT license.

The upstream TSX assumes `@/components/...` resolves to the project source root. Rewrite those imports if the target uses another alias.

## External packages

Most components require only React. Additional dependencies are component-specific:

| Component | Package | Notes |
| --- | --- | --- |
| Tool Chips, Sidebar Nav | `react-dom` | Portals; normally already installed with React |
| Chat Composer | `posthog-js` | Only used for a demo analytics capture; remove the call if the host does not use PostHog |
| Prompt Bar | `glimm` | Animated shader sweep |
| Insight Cards | `liveline` | Live chart rendering |
| Sidebar Nav | `@central-icons-react/round-outlined-radius-2-stroke-2` | Icon package and subpath imports |
| Selection Actions | `iconoir-react` | Action icons |

Check current package APIs before upgrading or substituting dependencies. Prefer the target project's existing icon set when visual consistency matters.

## Styling strategies

### Existing Tailwind/design system

Map Beautiful UI semantic tokens (`page`, `canvas`, `surface`, `ink`, `ink-2`, `ink-3`, `line`, `line-strong`, `field`, `accent`, status colors, radii, and shadows) into the host theme. Copy the component-specific rules and keyframes needed by the selected components from `upstream-components.css`. This avoids importing a second preflight or a large generated utility snapshot.

### Exact standalone fidelity

Import `upstream-base.css` first and `upstream-components.css` second in a global client stylesheet or application entry. These are compiled snapshots, so the component classes work without rebuilding the upstream Tailwind configuration. Review them before combining with another reset or Tailwind build because global base rules can overlap.

### No Tailwind

Use both compiled stylesheets. If application code changes class names or introduces new utility classes, those new classes will not exist in the snapshot; add ordinary CSS or adopt Tailwind rather than assuming runtime utility generation.

## Production adaptation

- Replace sample data and staged timers with controlled props or host state.
- Connect approval, retry, send, apply, and selection actions to explicit callbacks. Keep destructive or externally mutating actions behind the host application's confirmation boundary.
- Loading State's `Surfer` variant defaults to `/subway-surfers.mp4`; pass a valid `videoSrc` or choose another variant.
- Streaming Text contains demonstration source URLs and embedded SVG avatars; replace them with real citations.
- Chat Composer emits a PostHog event in the snapshot. Remove or route it through the host analytics layer.
- Portals need a browser environment. Keep affected files as client components in Next.js.
- Preserve focus styles, labels, `aria-expanded`, and reduced-motion behavior during visual adaptation.

## Verification checklist

- Selected component and every local import resolve.
- External packages match the selected manifest entries.
- Both light and `.dark` token sets render with readable contrast.
- Primary mouse/touch interaction and keyboard focus work.
- Popovers/portals are not clipped by a host stacking context.
- `prefers-reduced-motion` does not leave content invisible.
- The target typecheck/build passes and the MIT notice is retained.
