# Reusable project card pattern

The homepage Projects section uses a data-driven card renderer with a visual preview, concise
project details, and GitHub metadata. This guide records the pattern so it can be reused or extended.

## Source files

- React component and project data: `client/src/components/sections/Projects.tsx`
- Project preview images: `client/public/projects/`
- Bilingual project names and descriptions: `client/src/lib/translations.ts`
- Shared card surface and shadow: `.project-card` in `client/src/index.css`

`Projects.tsx` defines the `Project` type and two data lists: `FEATURED` and `OTHERS`. Both lists use
the same `renderCard` function, so adding a card does not duplicate its markup.

## Card data

Each project provides:

| Field | Purpose |
| --- | --- |
| `key` | Selects the bilingual title and description from `t.projects` |
| `icon` | Small emoji mark shown over the image |
| `image` | Root-relative path to a local image in `client/public/` |
| `accent` | Hex color used for the image's tinted overlay |
| `repo` | GitHub repository name used by the card link and activity badges |
| `tags` | Short technology and capability labels |
| `lang`, `langColor` | Language label and matching color dot |

Keep `accent` as a six-digit hex value because the overlay adds alpha by appending a hex pair.
The `key` must also be part of the `Project` union and exist in both language dictionaries in
`translations.ts`.

## Visual structure

The card is one GitHub link. Its preview image occupies the top half, with a per-project tint and a
dark bottom gradient to keep the overlaid text readable. A frosted pill labels it as a project
preview; the repo name and project icon sit at the bottom edge. The content panel holds the title,
description, tags, language, star/fork badges, and a small external-link arrow.

The preview wrapper uses a `2:1` ratio on narrow screens and `2.2:1` from the `sm` breakpoint up.
The image is decorative (`alt=""`), lazy-loaded, and decoded asynchronously. Hovering zooms the image
slightly and lifts the card; the surrounding `motion.div` adds a one-time reveal as the card enters
the viewport. The section switches from one column to two at `md`.

Use imagery that matches the project. A screenshot is best when it shows the real product; concept
art is useful when the README has no clear interface screenshot. Keep the generic “Project preview”
label so the card does not imply every visual is a literal product screenshot.

## Add or reuse a card

1. Add a suitable preview image under `client/public/projects/`. Prefer WebP at roughly 1100 pixels
   wide or less; quality around 78–80 keeps the current six images compact. For example, with
   `cwebp` installed:

   ```sh
   cwebp -q 80 -resize 1100 0 input.png -o client/public/projects/new-project.webp
   ```

2. Add the image path, accent, repo, tags, and language fields to a `Project` object in `FEATURED`
   or `OTHERS`. Add the project's translation key to the `Project` union.
3. Add the matching English and Chinese `title` and `description` under `projects` in
   `client/src/lib/translations.ts`.
4. Check the image crop at mobile and desktop widths. The current `object-cover` framing centers the
   image; change `object-position` for an image whose focal point is off-center.
5. Verify both language modes and light/dark themes, then run `pnpm check` and `pnpm build`.

The root `docs/` folder contains repository notes and implementation guides; it is not published
with the website.
