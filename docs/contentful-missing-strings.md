# Contentful: text the redesign reads, and what's still missing

The redesign (see `design/HANDOFF.md`) used to keep the text Contentful didn't have in
`lib/copy.js`. Those strings now live in Contentful (space `6scwnh3dgq12`, environment `master`)
and the pages read them from there. This file lists the fields that were added for that, and
what the content model still doesn't cover.

The French strings were written during the implementation and still need review.

## What stays in code

`lib/copy.js` only holds what an error page needs when Contentful can't be reached:

- the text and buttons of the "500 - Server Error" `errorPage` entry, in EN and FR. Keep them in
  sync with that entry. A 404 shown while Contentful is down uses this text too, since the 404
  entry can't be loaded either.
- `FALLBACK_SITE_NAME` ("Gabriel Laroche"), shown in the header when the `mainMenu` entry
  couldn't be loaded.

New text should go in Contentful. If a string has to be added to `lib/copy.js`, list it here.

## Fields added to existing content types

| Content type | Field | Type | Read by |
|---|---|---|---|
| `layout` | `newTabLabel` | Symbol | `components/external-link/external-link.js` (screen-reader notice after external links), through `components/layout/layout-context.js` |
| `mainMenu` | `navigationLabel` | Symbol | `components/header/header.js` (`<nav aria-label>`) |
| `mainMenu` | `siteName` | Symbol | Header site name; also the homepage portrait `alt` when the `avatar` asset has no description |
| `link` | `icon` | Symbol (Remix Icon name, e.g. `github-line`) | `socialIconName()` in `components/icon/icon.js`. The icon must be one of the paths inlined in that file; otherwise `links-line` is shown |
| `homepage` | `heroLead`, `locationSticker`, `aboutTitle`, `aboutIntro`, `hobbiesText` | Symbol / Text | `pages/index.js`. `locationSticker` keeps its line break |
| `projectsPage` | `intro`, `allFilterLabel`, `emptyFilterMessage`, `resultCountOne`, `resultCountOther` | Symbol / Text | `pages/projects/index.js`. `{count}` in `resultCountOther` is replaced with the number |
| `project` | `backLabel`, `storyLabel`, `featuresLabel`, `linksLabel` | Link → `label` | `pages/projects/[slug].js`. All six projects link the same four `label` entries |
| `project` | `summary` | Symbol | Line under the title on the detail page, and the one-line story on project cards (cards fall back to the first sentence of `description`) |
| `project` | `type`, `typeLabel` | Symbol, Link → `label` | "Type" row in the detail page's side card. Shown only when both are set |
| `aboutPage` | `hobbiesTitle` | Symbol | `pages/about.js` |
| `aboutPage` | `hobbies` | Array → `hobby` | Polaroids under "Away from the keyboard" |
| `aboutPage` | `versions` | Array → `siteVersion` | v1–v3 timeline. The last one is highlighted as the current version |
| `aboutPage` | `sourceCodeLabel`, `sourceCodeUrl` | Link → `label`, Symbol | GitHub button under the timeline |
| `contactPage` | `intro`, `socialLabel`, `successText` | Symbol / Text | `pages/contact.js` |
| `contactPage` | `sendAnotherButton` | Link → `label` | Button that brings the form back after sending |

`projectsPage.filterSkillsLabel` is now the screen-reader label of the filter row. It still says
"Filter Skills" / "Filtrer les compétences"; the redesign wanted "Filter by skill" / "Filtrer par
compétence".

## New content types

| Content type | Fields | Used for |
|---|---|---|
| `hobby` | `name` (entry title), `caption`, `icon` (Remix Icon name), `image` (optional) | About page polaroids. When `image` is set, the photo replaces the icon |
| `siteVersion` | `version`, `text` | About page timeline rows |
| `errorPage` | `name`, `statusCode` (unique), `meta` (→ `meta`), `title`, `lead`, `primaryButton`, `secondaryButton` | `pages/_error.js`. One entry for 404 and one for 500; every other status code uses the 500 one. A button is a `link` (goes to its URL) or a `label` with no URL (reloads the page, i.e. "Try again"). The first button is the dark one |

Error pages are rendered on each request, so changes to `errorPage` entries show up like any
other page (404s are cached for 60 seconds).

## Still missing

### Project content the design shows but nothing provides

| Design element | Current behaviour | What to do |
|---|---|---|
| "What it does" feature tiles | Rendered from `sections` (title + text), but every project's `sections` is empty, so the block is hidden. Section images aren't shown in the tiles | Fill in `sections` |

### Overlap with existing About content

- **Hobbies:** they are also described in the last paragraph of `aboutMeText`, so the About page
  says them twice.
- **Timeline:** the v1–v3 rows repeat what `aboutThisWebsiteText` already says. The second
  paragraph of that text also mentions "little bugs running around" and animations, which the
  redesign removed.
- **Lead paragraph:** the intro under the H1 is the first paragraph of `aboutMeText`, and the
  "About Me" section shows the rest. A separate `intro` field would make that split explicit.

### Fields the redesign no longer uses

These are kept because the site on `main` still reads them. They can be removed once the
redesign ships.

- `projectsPage.clearFilterLabel` ("Clear Filters")
- `link.fontAwesomeIcon` (replaced by `link.icon`)

The footer's `sourceCode` markdown also contains the repository URL, which is now in
`aboutPage.sourceCodeUrl` as well.
