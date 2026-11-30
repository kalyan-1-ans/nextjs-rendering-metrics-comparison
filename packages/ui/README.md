# Small Bites UI

Private React 19 workspace package: `@small-bites/ui`. Small Bites foundations,
components, and shared layout use Tailwind CSS v4 and Base UI-backed shadcn source.
Vite powers Storybook; consumers import TypeScript source without building a
separate JavaScript library.

## Develop

Use the root Node.js and pnpm versions. From the repository root:

```sh
pnpm install
pnpm storybook
pnpm typecheck:ui
pnpm build:storybook
```

Storybook runs on port 6006. Its production output is `storybook-static/` in this
package. Stories are component documentation and manual examples, with no testing
addons, interaction test functions, or test runner.

## Use in a future Next.js app

Add `"@small-bites/ui": "workspace:*"` to the app's dependencies and configure
`transpilePackages: ['@small-bites/ui']` in its Next.js configuration. The app
needs Tailwind v4's PostCSS integration to process the shared CSS.

Import the shared stylesheet once from the app's root stylesheet:

```css
@import '@small-bites/ui/styles.css';
/* Optional bundled, self-hosted Inter and Noto Serif fonts. */
@import '@small-bites/ui/fonts.css';
```

This stylesheet includes Tailwind's reset and utilities; avoid a second
`@import 'tailwindcss'`. Font, theme, and other visual changes belong in this
package; apps must not add custom styling or override design tokens. All font
files remain local; no browser request to Google Fonts is required. The stylesheet
supplies the existing light theme only.

Use individual component entry points:

```tsx
import { Button } from '@small-bites/ui/forms/button'
import { Heading } from '@small-bites/ui/typography/heading'
import { ContentContainer } from '@small-bites/ui/layout/content-container'

export default function Page() {
  return (
    <ContentContainer as="main" id="main-content" tabIndex={-1}>
      <Heading as="h1" size="title">
        A few good things to eat.
      </Heading>
      <Button type="submit">Search recipes</Button>
    </ContentContainer>
  )
}
```

Static components and layout are server-compatible. Interactive components have their own
`'use client'` boundary; use event handlers and controlled state from a client
component. There is no package-wide client boundary or barrel export. Storybook
builds a browser application and may report RSC directive warnings from its
bundler; the source files imported by Next.js retain those directives.

## Foundations

The site background is light warm gray `#F8F8F5`, with cream card and popover surfaces
`#FCFBF8` to distinguish raised content. The palette uses ink `#242C26`, muted text `#626B64`, accent
`#315E43`, and border `#DCDDD5`. Noto Serif headings and Inter body text follow an
8px spacing rhythm. CSS semantic tokens cover colors, typography, borders, focus,
widths, and radii. Tailwind's responsive breakpoints and 4px spacing step support
the design's 8px rhythm and smaller control details. Motion respects
`prefers-reduced-motion`.

TextInput, TextArea, RecipeSearch inputs, Select triggers, unchecked checkboxes,
unselected radio options, and unpressed ToggleButtons use the cream `input-background`
token, which follows the popover surface (`#FCFBF8`). Selected, hover, and disabled
states retain their existing feedback.

Default content and wide containers have maximum inner widths of 60rem (960px) and 70rem (1120px),
with 16px side gutters below 640px and 32px on larger screens. Nested containers
reuse the outer mobile gutter instead of adding horizontal padding. Interactive input borders use a darker
token than decorative dividers.

## Component categories

Source folders, public import paths, and Storybook use functional categories:

| Category        | Import prefix    | Components                                                                                                                                                   |
| --------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand and icons | `brand/`         | `SiteLogo`, `BrandWordmark`, `BrandIcon`, `Icon`                                                                                                             |
| Typography      | `typography/`    | `Heading`, `Text`                                                                                                                                            |
| Navigation      | `navigation/`    | `TextLink`, `RecipeLink`, `RecipeTeaserLink`, `AccountMenu`                                                                                                  |
| Forms and Input | `forms/`         | `Button`, `IconButton`, `ToggleButton`, `Form`, `FormRow`, `FormField`, `Label`, `TextInput`, `TextArea`, `RecipeSearch`, `Select`, `RadioGroup`, `Checkbox` |
| Content         | `content/`       | `Card`, `Divider`, `HeroBanner`, `PageIntroduction`, `ContentSection`, `Callout`, `RecipeTeaser`, `RecipeCarousel`                                           |
| Data display    | `data-display/`  | `Tag`, `PageTimestamps`                                                                                                                                      |
| Feedback        | `feedback/`      | `Spinner`, `StatusMessage`, `Skeleton`, `RecipeTeaserSkeleton`, `RecipeCarouselSkeleton`, `SelectionFormSkeleton`                                            |
| Accessibility   | `accessibility/` | `SkipLink`, `VisuallyHidden`                                                                                                                                 |
| Layout          | `layout/`        | `ContentContainer`, `SiteHeader`, `SiteFooter`, `SiteLayout`, `PageContent`, `CenteredPageContent`, `Stack`                                                  |

For example, import `TextInput` from `@small-bites/ui/forms/text-input`,
`TextLink` from `@small-bites/ui/navigation/text-link`, and `PageTimestamps`
from `@small-bites/ui/data-display/page-timestamps`.
The former `forms/text-link` entry point has moved to `navigation/text-link`.
The former `atoms/*` entry points and `layout/page-timestamps` have been replaced
by these category paths. There is no `Atoms` group in Storybook.

Storybook Controls describe the documented component's public props. Wrappers,
child components, and demo fixtures use fixed examples or story parameters.
For example, RadioGroup owns `options`, `layout`, and `variant`. IconButton
chooses icons through its `children` slot. Controls for validation state and
error messages belong to the component that owns them: TextInput, TextArea, or FormField.
Form input stories keep accessible names in fixed fixtures. Named stories cover
meaningful visual differences; behavior-only modes such as controlled/uncontrolled
usage stay in the API documentation. Native attributes remain supported without
dedicated ARIA Controls.

- `HeroBanner` receives `eyebrow`, `heading`, and `description`, preserving line breaks.
  It keeps its green panel and light text across viewport sizes, with a 32px
  heading below 640px and a 54px heading on larger screens. Panel padding is 24px
  horizontally and 32px vertically below 640px, increasing to 44px and 48px on
  larger screens. Apps supply only the copy.
- `BrandWordmark` accepts a string as `children` for CMS-managed branding, with
  the existing Small Bites text as its default.
- `SiteLogo` always combines `BrandIcon` and `BrandWordmark`, including their
  alignment and spacing. Pass a string as `children` for CMS-managed branding.
- `Heading` separates semantic level (`as`) from visual size. `Text` supports
  body, caption, and eyebrow variants with default, muted, accent, and error tones.
- `StatusMessage` presents result summaries with muted body text inside a native
  `<output>`. It owns polite, atomic live-region announcements. Keep it mounted,
  including when its children are empty, and update its content when results
  change. Use one status region per result set; ordinary supporting text uses
  `Text`. Import it from `@small-bites/ui/feedback/status-message`.
- `PageIntroduction` combines the eyebrow, page heading (32px on mobile, 42px
  on larger screens), and description, preserving authored line breaks.
- `ContentSection` combines a heading and a `paragraphs` array of plain-text
  strings. Each entry renders as its own paragraph, preserving internal line breaks,
  with responsive typography and shared spacing. Import it from `content/content-section`.
  Alternatively, pass `section={section}` with `{ heading, paragraphs: [{ text, id? }] }`,
  matching a CMS section directly. The object form and separate props are mutually
  exclusive. React's `key` stays on the element: `<ContentSection key={section.id} section={section} />`.
- `Callout` highlights a short tip or related note in a softly tinted, full-width
  panel. Pass a `heading` and supporting content as children. It uses a small
  accent heading, prose-colored caption text, and 20px horizontal by 16px vertical
  padding. Import it from `content/callout`.
- All `TextLink`s underline on hover, with consistent typography and sizing. They
  support the same optional `linkComponent` integration as the header. `TextLink`
  and `RecipeLink` navigate in the current tab and do not expose a `target` prop.
- `AccountMenu` combines an Ink avatar with a cream `initial` and a secondary-surface
  chevron into one button. The avatar is 24px below 640px and 28px on larger
  screens; the chevron circle stays 20px. The button retains a
  44px-high click target. Supply a required `aria-label` that names the account
  and `onSignOut` for its single Sign out action. Opening and dismissal are
  managed internally, with no public open-state props or disabled state.
  It forwards native button attributes, events, and refs, except `disabled`
  and the fixed button `type`.
  Base UI handles keyboard navigation, Escape, outside dismissal, and focus return.
  The 128px-wide menu is portaled, aligned to the trigger's end, and constrained
  by available viewport width and height, with 16px collision padding.
  Import it from `@small-bites/ui/navigation/account-menu`. Event handlers belong
  in a consuming client component; authentication stays in the app.
- `Card` provides a cream surface, subtle border, and 8px corners using a dedicated
  radius token. Existing components keep their square corners. Padding increases
  from 20px to 32px at 640px. `width` defaults to `full`; `form` caps the width at
  24rem. It accepts scalar values or `{ base, sm? }` through `ResponsiveValue`.
  Compose `CardHeader` for centered branding/headings, `CardContent` for the body,
  and `CardFooter` for centered supporting copy. All parts forward native div
  attributes, events, and refs. Import the parts from `@small-bites/ui/content/card`.
  Reuse `Form`, `TextInput`, `Button`, and `TextLink` for authentication forms;
  validation and submission belong to the consuming app. Storybook's Login and
  Signup examples are static compositions with no authentication requests.
- `RecipeLink` is a full-row recipe link with a serif `title` and supporting
  `metadata`. It owns row spacing, dividers between adjacent rows, hover and
  keyboard-focus feedback, and wrapping within the available width. Native anchor
  attributes other than `target`, events, and refs are forwarded; `linkComponent`
  supports app routers.
  Import it from `@small-bites/ui/navigation/recipe-link`.
- `RecipeTeaser` previews a recipe with an `eyebrow`, `heading`, `description`,
  and an arrow link using `href` and `linkLabel`. It owns the top divider and
  spacing, preserves authored line breaks, and wraps within its available width.
  `headingAs` defaults to `h2`; use `h3` beneath a section heading without changing
  its visual size. A trailing arrow in `linkLabel` is replaced by the decorative
  arrow. The summary has a maximum width of 28rem. Native article
  attributes, events, and refs are forwarded. Optional `metadata` displays caller-authored
  text such as `"128 saves"` between the description and link. Supply `linkComponent` for router
  navigation. Import it from `@small-bites/ui/content/recipe-teaser`.
- `RecipeTeaserLink` is a bordered card with the same content props, including
  optional `metadata`. Its entire surface is one anchor; the arrow CTA is text
  inside that link. `headingAs` defaults to `h3`. It fills its available height
  and keeps metadata and the CTA at the bottom. Native anchor attributes other
  than `target`, events, and refs are forwarded, with `linkComponent` for router
  navigation. Import it from `@small-bites/ui/navigation/recipe-teaser-link`.
- `RecipeCarousel` uses shadcn/ui's Base carousel composition with Embla. Import
  it and its `RecipeCarouselContent`, `RecipeCarouselItem`,
  `RecipeCarouselPrevious`, and `RecipeCarouselNext` parts from
  `@small-bites/ui/content/recipe-carousel`. Supply an accessible name through
  `aria-label` or `aria-labelledby`; compose the visible section heading separately.
  Place direct item children inside the content, with a `RecipeTeaserLink` in
  each item. Slide position labels are automatic; an item's `aria-label` overrides
  its position label. Cards have 16px gaps and show one per view below 640px, two
  from 640px, and three from 1024px. Circular arrow controls sit below the cards
  on smaller screens and beside them on desktop. Arrows advance one card and
  disable at the ends. Swipe, left/right keys, focus navigation, and reduced motion
  are supported. Native attributes, events, and refs follow each part's element;
  the root is a section, content and items are divs, and controls are buttons.
  Embla options remain internal; there is no looping or autoplay.

  ```tsx
  <RecipeCarousel aria-label="Reader favourites">
    <RecipeCarouselContent>
      {recipes.map((recipe) => (
        <RecipeCarouselItem key={recipe.href}>
          <RecipeTeaserLink {...recipe} />
        </RecipeCarouselItem>
      ))}
    </RecipeCarouselContent>
    <RecipeCarouselPrevious />
    <RecipeCarouselNext />
  </RecipeCarousel>
  ```

- `RecipeCarouselSkeleton` provides heading, card, and circular-control
  placeholders for a loading carousel. It matches `RecipeCarousel`: one card
  below 640px, two from 640px, and three from 1024px, with controls below the cards
  on smaller screens and beside them on desktop. It is decorative and has no
  interactive controls; supply accessible loading text alongside it. Import it
  from `feedback/recipe-carousel-skeleton`.
- `RecipeTeaserSkeleton` shows one decorative recipe teaser placeholder beneath
  a top divider. It fills the available width, keeps its vertical layout
  on smaller screens, and respects reduced-motion preferences. Supply accessible
  loading text alongside it. Import it from `feedback/recipe-teaser-skeleton`.
- `SelectionFormSkeleton` shows an introduction and configurable option groups
  for a loading selection form. Set each group’s option count and `pill` or
  `rectangle` style; options wrap on smaller screens. Supply accessible loading
  text alongside it. Import it from `feedback/selection-form-skeleton`.
- `Button` has one fixed size and fills the available width below the `sm`
  breakpoint (640px), with natural sizing on larger screens. Its variants are
  `default` and `outline`. `IconButton` supports `default` and `ghost` and has
  a fixed 44 × 44px size.
- Set `loading` on `Button` or `IconButton` to show the shared spinner, mark the
  control `aria-busy`, and block activation. Loading buttons automatically retain
  keyboard focus; other disabled buttons are skipped when tabbing. Text labels stay
  visible; `IconButton` replaces its icon with the spinner. The caller owns
  the loading state and can change the label through children.
- `IconButton` requires `aria-label`. Interface `Icon` uses Lucide and is
  decorative unless given `label`. Give `BrandIcon` `alt=""` beside the wordmark.
- `ToggleButton` has square corners for independent selection. Use `pressed`
  and `onPressedChange` for controlled usage, or `defaultPressed` for uncontrolled
  usage. It forwards native button attributes, including `form`, `type`, and `value`.
  It manages `aria-pressed` and keeps its natural width on every screen size.
  Use it for the “Also free from” preferences, where either or both options can
  be selected. Import it from `@small-bites/ui/forms/toggle-button`.
- `RecipeSearch` owns a visible `label` through FormField and a dropdown of
  `RecipeLink` rows. Supply prefiltered `items` (`{ title, href, metadata }[]`),
  `suggestionsLabel` for the list's accessible name, `formatSuggestionCount(count)`
  for the visible result summary, `loadingMessage`, and `emptyMessage`. Optional
  `emptyDescription` adds supporting text. Set `loading` to announce the loading
  message and show decorative skeleton lines while hiding stale results. Arrow
  keys highlight results, Enter follows a link, and Escape dismisses the dropdown.
  Pass `linkComponent` for router navigation. The popup matches the input width
  and scrolls within the viewport. `value` (a string) and `onValueChange` are required;
  the app owns the query. Native input attributes, events, and refs are forwarded.
  Optional `open`/`onOpenChange` lets the app keep suggestions closed for an empty
  query. Import it from `@small-bites/ui/forms/recipe-search`. Enabled Storybook
  examples automatically type their queries through `play` demos, search five local
  recipes, and log query changes, popup changes, and search results in Actions.
  The Loading example keeps its search pending to show skeletons; Empty searches
  for an unmatched query. Disabled remains static.
- `Skeleton` is a decorative placeholder, hidden from assistive technology.
  `variant="text" | "heading"` controls height; `width="full" | "half"` controls
  its proportion of the available space. Defaults are `text` and `full`. Its
  pulse respects reduced-motion preferences. The consuming composition supplies
  accessible loading text. Import it from `@small-bites/ui/feedback/skeleton`.
- `TextInput` and `TextArea` accept optional `label`, `invalid`, and `errorMessage`
  props and render the complete field using shared `FormField` composition internally.
  Labels associate automatically, including when no `id` is supplied. An error message
  implies invalid state unless `invalid={false}` explicitly hides it. Native attributes,
  events, and refs remain on the input or textarea; controlled and uncontrolled values
  and native form resets remain supported. When placed inside an existing `FormField`,
  they use its label and validation instead; pass field props to that parent.

  ```tsx
  <TextInput
    label="Email address"
    name="email"
    type="email"
    errorMessage={errors.email?.message}
  />
  <TextArea label="Message" name="message" rows={5} />
  ```

- Every input works without an app-authored `FormField`. `Checkbox` takes its option label as
  children, and `RadioGroup` labels each option from its `options` array. Use
  the public `Label` with matching `htmlFor`/`id` for `TextInput`, `TextArea`,
  or a `SelectTrigger`. Native `aria-label` and `aria-labelledby`
  remain available when appropriate. Label forwards native attributes and refs.

  ```tsx
  <Label htmlFor="email">Email address</Label>
  <TextInput id="email" name="email" type="email" />

  <Checkbox name="terms">I agree to the terms</Checkbox>
  ```

- `FormField` is optional field composition. It can supply a `label` and
  `htmlFor` for one control, or a `legend` for a related group rendered as a
  native fieldset. Omit the label when the control already supplies its own.
  Its `invalid` state and `errorMessage` are associated with Base UI controls
  automatically, including `TextInput`, `TextArea`, `Select`,
  `RadioGroup`, and `Checkbox`. An error message implies invalid state unless
  `invalid={false}` explicitly hides it. Apps do not need to repeat error IDs,
  `aria-invalid`, or `aria-describedby`; additional native ARIA descriptions are
  preserved. TextInput and TextArea can render their own field messages; other
  controls use FormField for messages. When composing
  validation, give each independent control its own field; related choices can
  share one `FormField legend="…"` and one error message. Each labeled Checkbox
  automatically isolates its Base UI label association inside a field, including
  groups. In Storybook, control-owned labels appear with their controls; field
  composition appears under FormField. TextInput and TextArea also document their
  own label and validation props and states.

  ```tsx
  <FormField invalid={Boolean(error)} errorMessage={error}>
    <Checkbox name="terms">I agree to the terms</Checkbox>
  </FormField>
  ```

  Invalid controls retain normal content colors and show a red border plus an
  explanatory red message. Focus keeps its visible ring; selected choices retain
  their selected indicator. Validation schemas, timing, and focus management stay
  in the app; the UI package has no React Hook Form or Zod dependency.
  TextInput and RecipeSearch each have one fixed 44px input height and preserve native
  numeric `size`. TextArea has one standard
  appearance and preserves native `rows`, `cols`, and vertical resizing.

- `Form` and `FormRow` provide shared form spacing and responsive layout. Use
  `Stack gap="sm" align="start"` to group actions and helper text, and
  `Button type="submit"` for submit buttons. Use typography's
  `Text variant="caption" tone="muted"` for helper or privacy copy. These components
  forward native props and do not
  handle submission.
- App-specific forms, their CMS field selection, validation, and submission behavior
  belong in the consuming app. The ISR Contact form composes these reusable pieces
  without app-authored styling and performs its dummy navigation in the app.
- `RadioGroup` is the single public radio component. Pass an `options` array of
  `{ value, label, disabled? }` objects; it renders each option with its label.
  Use `variant="default"` for bordered rectangular options with circular
  indicators and a green selected state, or `variant="button"` for compact
  selectable pills. Set `size="sm"` for compact 36px options with smaller text,
  padding, and circular indicators. The default `size="lg"` preserves 56px
  rectangles and 44px pills. Size is independent of appearance, layout, and width.
  Both variants default to `optionWidth="content"` on every
  screen. Set `optionWidth="full"` to fill each row, or
  `optionWidth={{ base: 'full', sm: 'content' }}` for full width below 640px and
  content width on larger screens. Width is independent of variant and layout.
  The group owns `value`/`onValueChange` or `defaultValue`, the form `name`,
  and `layout="stacked"` (default) or wrapping
  `layout="inline"`. Diet style and meal filters use the button appearance.
  Compose it inside `FormField legend="…"` for a visible group name and shared
  error, or provide an `aria-label` for a standalone group.
- `Checkbox` supports independent selections through `checked`/`onCheckedChange`
  or `defaultChecked`, preserving native change and form-reset behavior. Children
  render a visible label beside the control; clicking the label toggles it. Long
  labels wrap beside the box. Native props, events, refs, and input refs remain on
  the Base UI control. Without children, supply a Label or native ARIA name.
- `Select` exports its trigger, value, content, item, group, label, and separator
  parts. Its trigger has one fixed 44px height. Associate `Label` with the
  `SelectTrigger` id or give the trigger an
  `aria-label`. `FormField` can optionally supply its label and error. Map option labels
  through the Base UI `items` prop. The popup is portaled above page content.
- Public component props omit `className`, including inherited native and Base UI
  props. Apps use semantic variants, layout props, and composition. Private
  implementations in `src/lib/` retain class merging for design-system composition
  and are not package entry points. Native props, ARIA attributes, and React 19 refs are forwarded.
  Native props come from the appropriate element type. For composite controls,
  put DOM attributes on the rendered part, such as `aria-label` on SelectTrigger.

| Control              | Controlled                    | Uncontrolled     |
| -------------------- | ----------------------------- | ---------------- |
| TextInput / TextArea | `value` + `onChange`          | `defaultValue`   |
| RecipeSearch         | `value` + `onValueChange`     | Not supported    |
| Checkbox             | `checked` + `onCheckedChange` | `defaultChecked` |
| RadioGroup / Select  | `value` + `onValueChange`     | `defaultValue`   |
| ToggleButton         | `pressed` + `onPressedChange` | `defaultPressed` |

For controls that support both modes, use one mode for each mounted control.
Changing an uncontrolled default prop does not replace an edited value. Behavior-only
modes are documented through APIs and Controls instead of separate visual stories.

## Responsive sizing

Keep configurable sizing separate from appearance and layout. Use a scalar for
one value on every screen, or `{ base, sm? }` when it changes at a breakpoint.
The shared `ResponsiveValue` type lives in `src/lib/responsive.ts`: `base` is
required, and `sm` overrides it from Tailwind's 640px breakpoint. Omitting `sm`
keeps the base value on larger screens. Implement these changes with CSS inside
this package, keeping the same DOM and form state across viewport changes.

Expose responsive sizing only when a consumer needs it, with semantic values
and a documented default appropriate to the component. RadioGroup's
`optionWidth` accepts `content` (default) or `full` for both appearances. This
lets compact serving choices retain their width while food preferences can
fill mobile rows. Other components adopt the same API pattern when needed;
their existing sizing behavior remains component-owned.

## Layout

- `SiteLayout`: built-in `SiteHeader`, `SiteLogo`, and `SiteFooter`, with page
  content supplied through `children`. Pass one resolved `site` object containing
  `branding.siteName`, `navigation.links`, optional `navigation.label`, and
  `footer.tagline`/`footer.description`, plus `currentHref` or `linkComponent`
  when needed. CMS query results can supply `site={settings}` directly; fetching
  and router-specific caching stay in the app. It supplies the main landmark and
  viewport-height layout, and keeps the header skip link synchronized with `mainContentId`
  (default `main-content`). Native div attributes, events, and refs are forwarded.
  Import it from `@small-bites/ui/layout/site-layout`.
- `ContentContainer`: `as="div" | "main" | "section"`, and
  `width="content" | "wide"`, plus native element props.
- `Stack`: vertical layout with `gap="none" | "xs" | "sm" | "md" | "lg"` and
  `align="start" | "center" | "end" | "stretch"`. Defaults are `md` spacing and
  stretched children. Use `align="start"` when children should size naturally;
  responsive button width remains owned by `Button`.
- `PageContent`: content-width layout for information pages, with responsive
  vertical spacing, room below short pages, and built-in `PageTimestamps`.
  Gaps between items are 32px below 640px and 64px on larger screens.
  Supply the required `serverRenderedAt` ISO string from the page's render/cache boundary.
  `createdAt` and `updatedAt` are shown when available. Pass
  `timestampLabels={settings.timestamps}` directly, using `createdLabel`,
  `updatedLabel`, and `renderedLabel`; PageContent maps these to its built-in
  timestamps. Callers supply data rather than a timestamp component slot.
- `CenteredPageContent`: standalone layout for focused pages such as login and signup.
  Uses the same content width and timestamp props as `PageContent`, fills at least
  the viewport height, and centers content above horizontally centered timestamps.
  Wrapped timestamp rows stay centered on mobile; short screens scroll naturally.
  Use `as="main"` outside `SiteLayout`.
  Import it from `@small-bites/ui/layout/centered-page-content`.
- `SiteHeader`: required `links` (`{ label, href }[]`); optional `currentHref`,
  `homeHref`, `linkComponent`, `brand` slot, `badge`, `navigationLabel`, `skipLinkLabel`, and
  `mainContentId`. The app supplies its active route and can use `badge` to identify
  the rendering strategy. `badgeTone` defaults to `"info"` (blue); `"highlight"`
  uses purple. `environmentLabel` adds a neutral slate badge beside the rendering
  badge; apps decide when it is shown. The badges wrap together below the logo
  when space is limited. `SiteLayout` forwards all three badge props. Native anchors work without
  a router dependency. Its default brand is `SiteLogo`; use
  `brand={<SiteLogo>{siteName}</SiteLogo>}` for a CMS-managed name. Point the skip
  link at a main element with `tabIndex={-1}`.
  For Next.js navigation, import `Link` from `next/link` in the app and pass
  `linkComponent={Link}`. The header forwards the logo and navigation links'
  `href`, children, styles, and accessibility props to that component. The default
  is a native anchor; the skip link always remains a native anchor.
  The optional `account` slot accepts a React node and is forwarded by
  `SiteLayout`. Use it to render app-owned account controls in the header.
  The default `SiteHeaderAccount` shows a Log in / Sign up link to `/login`, a
  skeleton when `isLoadingAuth` is true, or an account menu when `initial` and
  `onSignOut` are supplied. Apps can also compose `SiteHeaderAccount` within
  their account slot to reuse these states.
  Below 640px, navigation takes a full-width row beneath the brand, with 16px
  gaps and the account control aligned to the right. On larger screens, gaps
  increase to 24px and navigation sits alongside the brand when space allows.

  ```tsx
  <SiteHeader links={links} account={<SiteHeaderAccount initial="K" onSignOut={handleSignOut} />} />
  ```

- `SiteFooter`: required `tagline` and `copyright` content; optional footer
  `links` and `navigationLabel`. The app supplies the copyright year.

Layouts do not import Payload, Next.js routing, or data-fetching code. The first
ISR app composes the shared shell and hero for Home, and the introduction, text
sections, back link, and timestamps for About. Contact reuses the introduction
and page layout, with an app-owned form composed from shared fields and controls,
and a separate confirmation preview.
Recipe search, browsing, recommendations, details, and their content-listing
composition live in `apps/isr/src/components`. They use the CMS types and shared
UI primitives, and have no Storybook entries.

The existing primitives support these app compositions:

- `Stack` renders a `div` by default, or a semantic `article`, `section`, `header`,
  `aside`, or `label` through `as`, forwarding that element's native props and ref.
  `direction="row"` wraps its children; `align` and `justify` control alignment.
  Gaps include `compact` (12px), `controls` (16px), `field` (20px), and `section`
  (24px below 640px, 38px above), alongside the existing gaps. The `xl` gap used
  between homepage sections is 32px below 640px and 64px above.
  `surface="outlined"` or `"muted"` controls appearance independently of padding.
  `padding="sm"` uses 16px; `"panel"` uses 20px below 640px and 32px above.
  `divider="top"` or `"bottom"` adds a border, `paddingTop="md"` adds 24px,
  and `paddingBlock="row"` uses 24px below 640px and 32px above. All default to none.
- `ContentContainer` supports an optional top `divider` and
  `paddingBlock="section"` (32px above, 48px below), independent of its width.
- `Heading preserveLines` preserves authored line breaks. `Text` supports
  `tone="prose"`, `measure="prose"` (65ch) or `"wide"` (48rem), and semantic
  `as="ul"`/`"ol"` lists with built-in markers and spacing. Text defaults to no
  measure constraint. Native props and refs follow the chosen element.
- `SelectTrigger width` defaults to `"content"`; `"standard"` uses 13rem.
  It also accepts `{ base, sm? }` through `ResponsiveValue`, with `sm` from 640px.

## Data display

- `PageTimestamps`: optional ISO `createdAt`, `updatedAt`, and `serverRenderedAt`
  strings plus label overrides. Missing or invalid dates are omitted. Values are
  formatted consistently in `en-AU` and `Australia/Brisbane` on server and client.
  The app supplies rendering time; the component never reads the current clock.

## Original brand assets

`src/assets/brand/icon.svg` and `favicon.svg` are the supplied originals, copied
unchanged. `BrandIcon` renders the icon; Storybook uses the favicon and brand
symbol. Raw files are exported at `@small-bites/ui/assets/brand/*`.

For a future Next.js app, copy the shared `favicon.svg` to `src/app/icon.svg`.
Next.js discovers it as file-based metadata. Keep the shared asset as the source
when updating app copies. SVG assets are not `.ico` files and must not be renamed
to `favicon.ico` without conversion.

## Adding components

`components.json` configures Base UI (`base-nova`) and package-local aliases.
The `#components/*` alias resolves from `src/`, including category paths.
Always choose the component's functional category with `--path`; for example,
from the repository root:

```sh
pnpm --filter @small-bites/ui exec shadcn add COMPONENT --path src/forms --dry-run
```

Review the dry run before removing `--dry-run`. Use `src/forms`, `src/content`,
or another category when appropriate. The CLI has one default UI alias; update
generated imports to their category paths, including imports of dependencies
installed in another category. Adapt the source to the shared tokens, public names,
and client boundaries. Do not overwrite existing customized components. Generated
Base UI state class-name callbacks should use the local `mergeClassNames` helper.

The initial Button, Input, Checkbox, RadioGroup, Select, Label, and Spinner
source was generated with shadcn 4.23.0 from its `base-nova` registry,
then customized. RecipeCarousel adapts the same registry's Embla carousel source.
shadcn/ui is MIT-licensed; see `LICENSE.shadcn`.

The project Tailwind skill is pinned with provenance under
`.agents/skills/tailwind-design-system`. Base UI, the Figma design, and the root
repository instructions take precedence over its generic Radix examples.
