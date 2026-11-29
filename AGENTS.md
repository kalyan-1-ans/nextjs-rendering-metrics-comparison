# Agent instructions

- Setup commands and project overview: [README.md](README.md).
- This is a demo app. Follow the intended tech stack in the README; listed tools are not permission to install or scaffold them.
- Keep changes inside this repo; the adjacent `nextjs-payload-cms-example` is read-only.
- Add frameworks, app/package manifests, dependencies, and deployment configuration only when requested.
- Copied skills provide guidance; they do not authorize scaffolding.
- Do not add ESLint, unit tests, end-to-end tests, testing tools, or test files. Do not run tests. Playwright is planned for metrics collection, not end-to-end tests.
- Place future apps in `apps/` and shared packages in `packages/`.
- Future package TypeScript configs should extend `tsconfig.base.json`.

## Framework documentation

- Start with repository code and documentation, installed package versions, and bundled documentation, types, and source.
- For Next.js work, follow the app's `AGENTS.md` and read the relevant version-matched guide in its `node_modules/next/dist/docs/` before changing Next.js code.
- Use Context7 for specific library, framework, or API questions that local evidence does not answer. Request the installed version; if unavailable, verify differences against installed documentation, types, and source.
- Reuse documentation already read in this session unless the topic or installed version changes.
- Routine Storybook, styling, copy, and component-owned prop changes do not require external documentation lookups unless they raise a library or framework API question.

## React

- Prefer standalone `startTransition` over `useTransition` when pending state is not needed. Use `useTransition` only when the component consumes its `isPending` state.

## Validation

- Rely on the CMS schema and generated types for required content. Do not duplicate schema validation with field-by-field presence checks, defensive optional chaining, or fallback content unless handling a known runtime case.
- Keep necessary validation for configuration, untrusted input, and external request failures; do not repeat checks already handled by the SDK or framework.

## ISR caching

- In `apps/isr`, keep Cache Components enabled and cache CMS-driven page output and metadata with a page-file `'use cache'` directive and explicit `cacheLife('max')` calls. Do not use the legacy `dynamic` or `revalidate` route exports.
- Keep CMS requests at `cache: 'no-store'` through `@small-bites/cms-data`; do not add separate persistent caching to CMS clients or data-fetching helpers.
- Use Payload publishing to trigger `revalidatePath()` for the supplied path, or root-layout invalidation for `"all"` after shared site content changes. Vercel and Netlify handle CDN invalidation through their Next.js integrations; do not add site-wide CDN purges for individual page updates. The `max` profile remains a time-based backstop.
- Preserve automatic Next.js cache headers and the Vercel/Netlify behavior documented in [apps/isr/README.md](apps/isr/README.md). Other rendering-comparison apps may use different strategies.

## Design system

- Create, modify, move, rename, or delete components in `packages/ui` only when explicitly requested by the user or covered by their approval.
- App, Storybook, documentation, or validation work does not implicitly authorize UI component changes, API additions, or changes to shared styles, tokens, or helpers that affect components.
- For a required UI change outside the authorized scope, describe the affected files and proposed change, explain why it is needed, and wait for approval before editing. Keep approved changes within that scope.
- All app-authored visual design in `apps/`, including layout, typography, spacing, and responsive behavior, must come from `@small-bites/ui` in `packages/ui`.
- Do not add app-specific CSS, Sass, CSS Modules, CSS-in-JS, Tailwind utility classes, inline styles, or styling overrides through `className` or `style` props in apps.
- App stylesheets may only import design-system styles/fonts and framework-required styles; do not define custom CSS rules or override design tokens in apps.
- Once a UI change is authorized, add missing styles, tokens, component variants, and layouts to `packages/ui` first. Apps compose the design system through its public component props, children, and slots.
- Keep appearance, layout, and width independent. When a component needs configurable responsive sizing, use a scalar or `{ base, sm? }` through the shared `ResponsiveValue` type; implement breakpoints in CSS inside `packages/ui`, avoid device-specific booleans such as `fullWidthOnMobile`, and document a component-appropriate default. See [responsive sizing](packages/ui/README.md#responsive-sizing).
- Expose component-specific configuration only when required by a current consumer, requested behavior, or concrete accessibility need. Do not expose Base UI/shadcn options merely because upstream types provide them; use Pick/Omit to restrict the public API.
- Do not expose `className` in public `@small-bites/ui` component props. Keep component styling internal and expose semantic variants or layout props when a consumer needs configuration.
- Keep automatic behavior, such as focus retention during loading, internal. Inherit and forward native HTML/ARIA attributes, events, and refs for the appropriate element or composite part. Restrict native props only for fixed component semantics; keep visual configuration separate from native attributes such as `size`.
- Stateful form controls must support controlled and uncontrolled usage through their value/default-value pairs (`value`/`defaultValue`, `checked`/`defaultChecked`, or `pressed`/`defaultPressed`) and preserve native change and form-reset behavior where applicable.
- Inputs must work without `FormField`. Checkbox owns its option label through children; RadioGroup owns its option labels. Other inputs support the public `Label` component or native ARIA naming. Keep group legends separate from individual option labels.
- `FormField` is optional composition for labels/legends, `invalid`, `errorMessage`, and error associations. Allow already labeled controls without a second label. Controls inherit field validation when present and forward native ARIA attributes independently; keep validation messages out of raw controls. Use one field per independent control or related group when composing field validation.
- Keep validation rules and timing in the consuming app; when using `FormField`, pass the resulting state and messages to it.

## Storybook

- For Storybook authoring and controls work, follow the [local story workflow](.agents/skills/storybook-stories/SKILL.md).
- Give every component a concise Docs description explaining its purpose, when to use it, and any built-in responsive behavior.
- Add Controls only for props owned and consumed by the documented component's public API, including supported native attributes and slots. Keep wrapper/child props and demo-only switches in fixed fixtures, story parameters, or named stories; exclude them from Controls and prop tables. Do not add component props merely to enable a control.
- When creating or changing a component, add or update named stories only for supported variants and states with a meaningful visual difference in appearance, layout, or content structure, such as loading, disabled, invalid, or empty. Use representative states; do not enumerate prop combinations already covered by existing visual states.
- Each state story must render in its intended state on initial load, without requiring clicks or control changes.
- Do not add dedicated focused-state stories or force focus with story setup or `autoFocus`; check keyboard focus through regular stories.
- Controls supplement named state stories; they do not replace them. A state story may show multiple variants together when useful, such as both button variants loading.
- Use the real component with deterministic fixtures, fixed dates, and local assets. Stories must work independently of live APIs, CMS content, and other stories.
- Add a `Mobile` story only when it demonstrates a responsive layout change, such as different columns, stacking, option widths, or navigation arrangement. Typography, colors, spacing, control heights, and ordinary text wrapping alone do not justify a viewport story. Use an explicit mobile viewport and the component's own responsive styles so the layout change appears on initial load.
- Use [AGDS Storybook](https://design-system.agriculture.gov.au/storybook/index.html) and [Atlassian Design System](https://atlassian.design/components) as references for component states, accessibility, and interactions. Adapt patterns to our tokens and Base UI; do not copy their full APIs or add dependencies.
- Form input stories use fixed accessible names; do not add dedicated ARIA Controls. Native ARIA attributes remain supported through the component's inherited props.
- Do not add separate stories for behavior-only or implementation modes such as controlled/uncontrolled, or read-only states with no distinct styling. Keep those APIs supported and documented; use existing stories and Controls to explore them.
- Component stories must isolate the documented component with an accessible name and only required context, such as Select parts. Document control-owned labels with their controls and standalone labeling with Label; do not require FormField in raw-input stories.
- Put field composition, legends, validation messages, and composed invalid states under FormField stories, with named examples for each supported input. Expose field `invalid` and `errorMessage` controls only there.
- FormField invalid-state stories must show a complete field or group with an associated, descriptive error message. Cover selected-invalid combinations where meaningful; never rely on color alone.
