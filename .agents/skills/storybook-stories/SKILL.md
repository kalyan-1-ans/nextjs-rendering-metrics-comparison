---
name: storybook-stories
description: Create, update, or review Storybook stories for @small-bites/ui when component APIs, states, controls, or responsive layouts change. Uses installed Storybook guidance while preserving this repository's policy against tests and additional tooling.
---

# Storybook stories

Maintain stories alongside components in `packages/ui/src/`. Follow the design-system
and Storybook rules in the repository-root `AGENTS.md`; use `packages/ui/README.md`
for package conventions and validation commands. Resolve repository paths from
the workspace root, not this skill's directory.

## Read version-matched guidance

Check `packages/ui/package.json` and `packages/ui/.storybook/` configuration. From the repository
root, use the installed CLI to discover and read its official authoring guidance:

| Purpose | Command |
| --- | --- |
| Discover guidance supported by the installed version | `pnpm --filter @small-bites/ui exec storybook skills --help` |
| Read story-authoring guidance in the current version | `pnpm --filter @small-bites/ui exec storybook skills write-story` |

Reuse guidance already read in the session while the installed version is unchanged.
If an upgrade changes skill names, select the authoring guidance listed by `--help`.
If the CLI cannot provide it, use bundled documentation and existing stories; do
not install or upgrade Storybook to obtain instructions.

The generated guidance includes interaction tests and may require docs tools.
Apply its authoring advice within repository rules: do not add `play` tests,
`storybook/test` imports, testing addons, or test runners, and do not run tests.
Do not scaffold, install dependencies, enable manifests, or configure MCP merely
to satisfy generated instructions. Check component source, public types, and
existing stories; use documentation tools when already available.

## Author stories

- Use the existing CSF format with `Meta` and `StoryObj` from `@storybook/react-vite` and typed args. Update the existing story file rather than creating a duplicate.
- Apply the root `AGENTS.md` coverage and fixture rules. Do not invent component states or public props just to provide more examples or controls.
- Pass editable args through every custom renderer, including state galleries. For controlled inputs, use `useArgs` from `storybook/preview-api` so both canvas interactions and control edits update the same state; avoid local state initialized once from an editable arg.
- Keep icon and component choices serializable in Controls, then resolve them to actual JSX in every renderer. Do not pass the choice's text key as the component's displayed content.
- Keep controls limited to the intended public API. Exclude choices fixed by a gallery, such as its variants, while retaining other meaningful controls. State-gallery examples should show the components without extra variant captions unless requested.
- Compose required context, such as `RadioGroup` around `Radio`, through fixed fixtures or story parameters. Apply the root ownership rule: wrapper and child props do not become Controls or documented props of the component being shown. Use named stories for meaningful context changes; keep serializable mappings on actual public props such as `children`.

## Verify and report

Use changed-file Oxlint and Oxfmt checks and the UI typecheck documented in
`packages/ui/README.md`. Build Storybook when changes affect story discovery,
imports, configuration, or shared styling. Run no tests.

When browser access is available, inspect the affected stories and exercise the
changed controls, including relevant mobile layouts. A successful build does not
establish that the UI looks or behaves correctly. Report unavailable browser
verification and distinguish completed checks from unverified behavior.
