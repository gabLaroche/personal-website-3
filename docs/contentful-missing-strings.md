# Contentful: strings the redesign needs that the API doesn't provide yet

The redesign (see `design/HANDOFF.md`) shows some text that has no field in the Contentful
content model. For now that text lives in `lib/copy.js` (EN + FR) and is read with
`getCopy(locale)`. Once a field exists in Contentful, read it from the page's content and delete
the matching entry from `lib/copy.js`.

The French strings were written during the implementation and still need review.

Content types below refer to the IDs in Contentful (`homepage`, `projectsPage`, `project`,
`aboutPage`, `contactPage`, `link`). The "Suggested field" column is only a proposal.

## Shared across pages

| Key in `lib/copy.js` | Where it shows | English | French | Suggested field |
|---|---|---|---|---|
| `common.newTab` | Screen-reader notice after every external link (hidden text, or appended to the link's `aria-label` for icon-only links). Used by `components/external-link/external-link.js` | (opens in a new tab) | (s'ouvre dans un nouvel onglet) | `newTabLabel` (Symbol, localized) on a shared entry such as `layout` or `footer`, since every page needs it |
| `common.mainNav` | Screen-reader name of the header menu (`<nav aria-label>`), in `components/header/header.js` | Main | Principale | `navigationLabel` (Symbol, localized) on the `mainMenu` entry |

## Homepage (`homepage`, used by `pages/index.js`)

| Key in `lib/copy.js` | Where it shows | English | French | Suggested field |
|---|---|---|---|---|
| `home.heroLead` | Lead paragraph under the hero H1 | I build engaging, user-friendly web experiences and love watching designs come to life in the browser. | Je crée des expériences web engageantes et conviviales, et j'adore voir les maquettes prendre vie dans le navigateur. | `heroLead` (Symbol/Text, localized) |
| `home.sticker` | Round peach sticker on the portrait (`\n` = line break) | Based in\nQuébec | Basé à\nQuébec | `locationSticker` (Symbol, localized) |
| `home.portraitAlt` | Portrait `alt`, only when the `avatar` asset has no description | Gabriel Laroche | Gabriel Laroche | Fill in the `avatar` asset description instead |
| `home.aboutTitle` | Heading of the lilac About card | Front-end is my true calling. | Le front-end, c'est ma vocation. | `aboutTitle` (Symbol, localized) |
| `home.aboutIntro` | First paragraph of the About card | I started in 2015 in CEGEP's Multimedia Integration program and have worked across web design and full-stack development since. These days I'm a front-end developer at Centiva. | J'ai commencé en 2015 au programme d'Intégration multimédia du cégep et j'ai touché au design web et au développement full-stack depuis. Aujourd'hui, je suis développeur front-end chez Centiva. | `aboutIntro` (Text, localized) |
| `home.hobbies` | Hobbies line in the About card | Outside of code, I photograph Québec City, collect tattoo art and play D&D, tabletop and video games. | En dehors du code, je photographie la ville de Québec, je collectionne l'art du tatouage et je joue à D&D, à des jeux de société et à des jeux vidéo. | `hobbiesText` (Text, localized) |

## Projects page (`projectsPage`, used by `pages/projects/index.js`)

| Key in `lib/copy.js` | Where it shows | English | French | Suggested field |
|---|---|---|---|---|
| `projects.intro` | Paragraph under the H1 | Side projects, client work and challenges. Each one comes with the story of how it was made. | Projets personnels, mandats et défis. Chacun vient avec l'histoire de sa création. | `intro` (Text, localized) |
| `projects.all` | First filter pill (shows every project) | All | Tous | `allFilterLabel` (Symbol, localized) |
| `projects.filterLabel` | Screen-reader label of the filter row | Filter by skill | Filtrer par compétence | Could reuse the existing `filterSkillsLabel` ("Filter Skills") |
| `projects.empty` | Message when no project matches the filter (also what screen readers hear in that case) | No project uses this skill yet. | Aucun projet n'utilise encore cette compétence. | `emptyFilterMessage` (Symbol, localized) |
| `projects.countOne` | Hidden status message announced to screen readers when the filter leaves one project | 1 project | 1 projet | `resultCountOne` (Symbol, localized) |
| `projects.countOther` | Same, for several projects (`{count}` is replaced with the number) | {count} projects | {count} projets | `resultCountOther` (Symbol, localized) |

`projectsPage.clearFilterLabel` ("Clear Filters") is no longer used by the redesign.

## Project detail (`project`, used by `pages/projects/[slug].js`)

These are shared UI labels. They could go on each `project` as `label` links, like the existing
`stackLabel`, `demoLabel` and `sourceCodeLabel`, or on a shared entry.

| Key in `lib/copy.js` | Where it shows | English | French | Suggested field |
|---|---|---|---|---|
| `project.back` | Back pill above the title | All projects | Tous les projets | `backLabel` (Link → `label`) |
| `project.story` | Heading above the description | The story | L'histoire | `storyLabel` (Link → `label`) |
| `project.features` | Heading above the feature tiles (built from `sections`) | What it does | Ce que ça fait | `featuresLabel` (Link → `label`) |
| `project.links` | Heading of the links list in the side card | Links | Liens | `linksLabel` (Link → `label`) |

### Project content the design shows but nothing provides

These aren't in `lib/copy.js`, so the site doesn't show them yet.

| Design element | Current behaviour | Suggested field |
|---|---|---|
| One-line summary under the project title (detail page) | Not shown | `summary` (Symbol, localized) |
| One-line story on project cards | Uses the first sentence of `description`; Simple Case Converter has no description, so its card has none | Same `summary` field |
| "Type" row in the side card (e.g. "Personal project") | Not shown | `type` (Symbol, localized) or a Link → `label` |
| "What it does" feature tiles | Rendered from `sections` (title + text), but every project's `sections` is empty, so the block is hidden. Section images aren't shown in the tiles | Fill in `sections` |

## About page (`aboutPage`, used by `pages/about.js`)

| Key in `lib/copy.js` | Where it shows | English | French | Suggested field |
|---|---|---|---|---|
| `about.hobbiesTitle` | "Away from the keyboard" section heading | Away from the keyboard | Loin du clavier | `hobbiesTitle` (Symbol, localized) |
| `about.hobbies[0]` | Polaroid 1 caption (icon `camera-line`) | I photograph Québec City. | Je photographie la ville de Québec. | `hobbies` (Array → new `hobby` type: `caption`, `image`, `icon`) |
| `about.hobbies[1]` | Polaroid 2 caption (icon `pen-nib-line`) | I collect and admire tattoo art. | Je collectionne et j'admire l'art du tatouage. | Same as above |
| `about.hobbies[2]` | Polaroid 3 caption (icon `dice-line`) | I play D&D, tabletop and video games. | Je joue à D&D, à des jeux de société et à des jeux vidéo. | Same as above |
| `about.timeline[0]` | v1 row in "About this Website" | PHP with JSON files for translations. The design was not great. | PHP avec des fichiers JSON pour les traductions. Le design laissait à désirer. | `versions` (Array → new `siteVersion` type: `version`, `text`) |
| `about.timeline[1]` | v2 row | Node.js and an Express server, still with JSON translations. | Node.js et un serveur Express, toujours avec des traductions en JSON. | Same as above |
| `about.timeline[2]` | v3 row (highlighted in mint) | The version you're looking at. Next.js and Contentful, so each project could tell its story instead of just linking to a demo. | La version que vous consultez. Next.js et Contentful, pour que chaque projet raconte son histoire au lieu de simplement mener à une démo. | Same as above |
| `about.sourceButton` | GitHub button under the timeline | View the code on GitHub | Voir le code sur GitHub | `sourceCodeLabel` (Link → `label`) |

The hobby polaroids show icons instead of photos because the design's photos were placeholders.
A `hobby` entry with an `image` field would let real photos replace them.

### Overlap with existing About content

- **Hobbies:** they are also described in the last paragraph of `aboutMeText`, so the About page says them twice.
- **Timeline:** the v1–v3 rows repeat what `aboutThisWebsiteText` already says. The second paragraph of that text also mentions "little bugs running around" and animations, which the redesign removed.
- **Lead paragraph:** the intro under the H1 is the first paragraph of `aboutMeText`, and the "About Me" section shows the rest. A separate `intro` field would make that split explicit.

## Contact page (`contactPage`, used by `pages/contact.js`)

| Key in `lib/copy.js` | Where it shows | English | French | Suggested field |
|---|---|---|---|---|
| `contact.intro` | Paragraph under the H1 | Questions about a project, a job, or just want to talk front-end? Send me a message and I'll get back to you. | Une question sur un projet, un emploi, ou envie de jaser front-end? Écrivez-moi et je vous répondrai. | `intro` (Text, localized) |
| `contact.findMe` | Text above the GitHub/LinkedIn pills | You can also find me on | Vous pouvez aussi me trouver sur | `socialLabel` (Symbol, localized) |
| `contact.sentText` | Text under the success heading (heading uses the existing `success` field) | I'll get back to you as soon as I can. | Je vous réponds dès que possible. | `successText` (Symbol, localized) |
| `contact.sendAnother` | Button that brings the form back after sending | Send another | Envoyer un autre message | `sendAnotherButton` (Link → `label`) |

## Error pages (`pages/_error.js`)

All error pages are rendered by `pages/_error.js`. They have no Contentful entry of their own; they
only load the shared `layout` entry for the header and footer. A 404 uses the `notFound` strings;
every other status code (500 and anything else) uses the `serverError` strings.

| Key in `lib/copy.js` | Where it shows | English | French | Suggested field |
|---|---|---|---|---|
| `errors.notFound.metaTitle` | Browser tab title of the 404 page | Page not found \| Gabriel Laroche | Page introuvable \| Gabriel Laroche | New `errorPage` type, one entry per code: `meta` (Link → `meta`) |
| `errors.notFound.title` | 404 H1 | This page doesn't exist | Cette page n'existe pas | `errorPage.title` (Symbol, localized) |
| `errors.notFound.lead` | 404 lead line | The link might be broken, or the page may have moved. Let's get you back on track. | Le lien est peut-être brisé, ou la page a déménagé. Retrouvons votre chemin. | `errorPage.lead` (Text, localized) |
| `errors.notFound.home` | 404 dark button (links to the homepage) | Back to the homepage | Retour à l'accueil | `errorPage.primaryButton` (Link → `link`) |
| `errors.notFound.projects` | 404 light button (links to `/projects`) | See my projects | Voir mes projets | `errorPage.secondaryButton` (Link → `link`) |
| `errors.serverError.metaTitle` | Browser tab title of the 500 / other error pages | Something went wrong \| Gabriel Laroche | Un problème est survenu \| Gabriel Laroche | `errorPage.meta` |
| `errors.serverError.title` | 500 H1 | Something went wrong | Un problème est survenu | `errorPage.title` |
| `errors.serverError.lead` | 500 lead line | That one's on me, not you. Try again in a moment, or head back to the homepage. | C'est de ma faute, pas la vôtre. Réessayez dans un instant, ou retournez à l'accueil. | `errorPage.lead` |
| `errors.serverError.retry` | 500 dark button (reloads the page) | Try again | Réessayer | `errorPage.primaryButton` (Link → `label`, since it has no URL) |
| `errors.serverError.home` | 500 light button (links to the homepage) | Back to the homepage | Retour à l'accueil | `errorPage.secondaryButton` |

Error pages are rendered on each request, so text moved to Contentful would update like any other
page (404s are cached for 60 seconds). Keep a fallback in code: a 500 has to render even when
Contentful is the thing that's down.

## Other hard-coded values

| Value | Where | Note |
|---|---|---|
| `SITE_REPO_URL` = `https://github.com/gabLaroche/personal-website-3` | `lib/copy.js`, About page GitHub button | Already inside the footer's `sourceCode` markdown; could be a `url` field next to `about.sourceButton` |
| "Gabriel Laroche" | `components/header/header.js` | Site name in the header, hard-coded before the redesign too |

## Icon field on `link` entries

`link.fontAwesomeIcon` still holds Font Awesome classes (`fa-github-square`, `fa-linkedin`), but
the site now uses Remix Icon. `components/icon/icon.js` maps those values to Remix Icon names
(`github-line`, `linkedin-box-line`), falling back to the link's domain. Adding an `icon` field
that holds a Remix Icon name (e.g. `github-line`) would let the mapping go away.
