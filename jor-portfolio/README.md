# Jordan Lee — portfolio

A one-screen-at-a-time portfolio. Scrolling, swiping, the arrow keys, the nav or the
side dots crossfade from one section to the next.

Sections: **Jordan Lee!** (typewriter greeting) · **about!** · **code!** · **connect!** · **resume!**

## Run it

```bash
npm install
npm run dev        # local preview
npm run lint       # ESLint
npm run build      # production build in dist/
npm run preview    # serve the production build
```

Stack: Vite, React 19, Tailwind CSS v4 (`@tailwindcss/vite`), ESLint.

| Package | What it does here |
| --- | --- |
| `swiper` | Section scrolling (vertical, crossfade, wheel/keys/swipe/#hash) and the repo carousel |
| `react-type-animation` | The start-page typewriter |
| `react-icons` | All icons |
| `motion` | Content reveals, the sliding nav underline, the mobile menu fade |
| `@headlessui/react` | Accessible about! tabs and the mobile menu dialog (focus trap, Escape) |
| `swr` | Loads and caches your GitHub repos |
| `usehooks-ts` | Remembers the theme (localStorage), copy-to-clipboard, key listeners |
| `@fontsource*` | Self-hosted fonts (Bricolage Grotesque, Inter, JetBrains Mono, Caveat) |

## Make it yours: edit `src/data/profile.js`

Everything personal lives in that one file:

| Field | What it does |
| --- | --- |
| `tagline` | One line under the greeting on the start page |
| `photo` | Put a picture in `src/assets/` (e.g. `me.jpg`), import it at the top of the file and set `photo` |
| `greetings` | The typewriter phrases and their language labels |
| `about.biography / experiences / skills / leadership / awards` | The five tabs on about! |
| `about.biography` | `introduction` paragraphs, `personality` traits (shown as pills) and `education` entries (shown as a timeline), in that order |
| `about.skills` | Groups in display order. A group can have `subgroups` (Languages → Programming / Natural); `inProgress: true` gives the hand-written "In Progress!" style |
| `github.username` | Your GitHub username. Public, non-fork repos load into the code! carousel |
| `github.featured` / `github.hidden` | Repo names to pin first / leave out |
| `connect.email` | Shown on connect! with "send an email" and "copy address" |
| `connect.linkedin` | Set `ready: true` and `url` when your profile is done |
| `resume` | Add `public/resume.pdf`, then set `ready: true`. The nav item unlocks automatically |

Anything in `[square brackets]` is a placeholder.

## Themes

The palette button in the header cycles **forest** (dark grey + green, the default) →
**cyberpunk** → **dark** → **light** → **pink** and remembers the choice. Colours live in
`src/index.css` under `[data-theme="…"]`; the order and names are in `src/data/themes.js`.
Everything (text, glows, buttons) is drawn from five variables: `ink`, `fg`, `accent`,
`secondary` and `shade`, so a new theme is one more block of five colours.

## Folder layout

```
public/                 favicons (and resume.pdf when ready)
src/
  assets/               pictures (profile photo / placeholder)
  components/
    layout/             Navbar, NavLink, ThemeSwitcher, MenuButton, MobileMenu, PageDots, SlideCounter
    ui/                 Slide, Backdrop, Reveal, Swap, Heading, Message, SoonBadge
    home/ about/ code/ connect/ resume/   the pieces of each section
  context/SlideContext.js   tells a section's contents whether it's on screen
  data/                 profile.js, themes.js, example repos, language colours
  hooks/                useTheme, useGithubRepos, useScrollPanel, useExtraSlideKeys
  sections/             Home, About, Code, Connect, Resume
  App.jsx  main.jsx  index.css  config.js
```

## How the transitions work

- `App.jsx` puts every enabled section in a vertical Swiper with the fade effect. Swiper's
  Mousewheel, Keyboard and HashNavigation modules turn one wheel/trackpad gesture, swipe,
  ↑ ↓ PageUp PageDown, or a `#about` link into exactly one section change.
  `useExtraSlideKeys` adds Space, Home and End.
- Each section's content rises in (`Reveal`) when it becomes active and sinks away when you
  leave, so the entrance replays on every visit. Tune speeds in `src/config.js`.
- The about! tab panel scrolls on its own first (`useScrollPanel`); the section only changes
  once you reach its edge, pause, and scroll again.
- The repo carousel is a nested horizontal Swiper: sideways trackpad scrolls, drags and swipes
  move the cards, vertical ones change the section.

## GitHub notes

The carousel calls the public GitHub API from the visitor's browser
(`/users/<username>/repos`). It's limited to 60 requests an hour per visitor, and the
result is cached for the session. If GitHub can't be reached, visitors see a "try again"
button and a link to your GitHub profile.

## Deploying to GitHub Pages

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

1. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions** (one time).
2. Push to `main`. Watch it run in the **Actions** tab; the green "deploy" job shows the URL.

The workflow works out the base path itself, so it works for `username.github.io`,
`username.github.io/<repo>` and custom domains without editing `vite.config.js`.

Elsewhere: `npm run build` outputs a static site in `dist/` that you can drag onto Netlify
or deploy with Vercel.
