# NextKDE website

The organization website is a buildless HTML/CSS/JavaScript site in this folder. It is published from this repository to <https://nextkde.github.io/.github/> with GitHub Pages. `profile/README.md` remains the organization profile.

The page opens with a single navigation bar and eight horizontally scrolling NextKDE recordings. An interactive theme comparison, app slideshow, nine feature highlights, compatibility and installation details, developer links and footer follow.

Every claim is grounded in the product source (`NextKde/NextKde`): version 0.2.0, three shell styles, three glass presets, KWin 6.6+ / Quickshell 0.3.x / Qt 6.6+, distribution-specific installation paths and release test coverage, and GPLv3. Opt-in or limited features are labelled as such rather than marketed flatly.

The website workflow runs browser checks on a GitHub-hosted runner before publishing. Local application launches, browser tests, and previews are intentionally not part of the maintainer workflow. Test screenshots are uploaded as workflow artifacts.

## What is measured, not guessed

The opening gallery follows <https://www.apple.com/os/ipados/?version=no-hero>. Cards have 28 px corners, a 20 px gap and a maximum width of 1260 px. Available viewport height also limits their width. On the white cards the recording spans the width above the caption, or fills the height beside it in short landscape windows. Full Screen keeps a thin inset around the tablet.

- **Type.** Section headline 48 px / 600 / `-0.003em` / line-height 1.083. Eyebrow 21 px / 600 / `+0.011em`, in the surrounding band's full-contrast ink. Body and leads 17 px / 25 px / `-0.022em`. The grid item text is 17 px / 600 with the lead-in phrase in full ink and the rest in `#6e6e73`.
- **Bands.** The navigation and reel share a solid black background. Widgets, Full Screen and Stage Manager use white cards with dark captions. The comparison starts on a solid light gray surface directly below the reel. The white app slideshow follows the comparison.
- **Compatibility.** A single card holding the centred headline, one action, the runtime strip and a three-column environment list — the shape Apple uses, rather than a section title above a list.
- **Imagery.** Only real captures. The reel uses silent desktop recordings with localized HTML captions, and the app slides show original windows. Nothing draws a fake window, dock or control centre.

## Design system

Everything composes from tokens declared at the top of `styles.css`:

- **Typeface** — self-hosted Inter (`fonts/`, SIL OFL, license included). The previous `-apple-system` stack resolved to nothing on Linux and silently fell back to a face whose metrics the negative tracking was not designed for. `Inter Display` is used at display sizes, `Inter Variable` for text, with Noto Sans CJK behind them for Chinese runs.
- **Glass** — `--glass-bg`, `--glass-border`, `--glass-specular`, `--glass-blur`, `--glass-sat`.
- **Type** — a fluid scale (`--t-display` … `--t-micro`) plus per-role tracking (`--ls-display`, `--ls-eyebrow`, `--ls-text`). CJK drops the negative tracking, loosens leading, and keeps tabular figures so `0.2.0` does not collapse to `0.11`.
- **Rhythm** — `--gutter`, `--measure` (1024), `--wide` (1280) and `--section-y`, all `clamp()`-ed so spacing scales continuously rather than in breakpoint jumps.
- **Motion** — two curves only: `--ease-out` for feedback, `--ease-apple` for surfaces that travel.

A fixed film-grain layer (`.grain`) keeps the large dark gradients from banding.

## Content

- `index.html`: Chinese source markup; the visible language is resolved before first paint.
- `styles.css`: tokens, glass recipe, band system, layouts, and reduced-motion / reduced-transparency / increased-contrast variants.
- `site.js`: the English dictionary, the video reel, theme comparison, install-command copy and staggered reveal.
- `assets/`: captures, icons and logos.
- `fonts/`: the self-hosted Inter files and their OFL license.

## Language

The page language follows the operating system, using the same policy as the desktop (`shared/qml/i18n/SystemLanguage.mjs`): only the primary UI language counts — `zh` / `zh-*` start in Chinese, everything else starts in English. An explicit switch is stored in `localStorage` and wins on later visits.

A small `<head>` script resolves the language before first paint. English starts with `data-lang-pending`, which hides the Chinese source text until `site.js` has swapped it in; `<noscript>` lifts that gate so the page is still readable without JavaScript.

## Page views

The footer shows approximate page loads since the counter went live. Only the production homepage requests a count from [Count API](https://countapi.mileshilliard.com/). A reload counts again. Language changes, section links, local previews and the hosted browser checks do not increment the counter.

The browser sends a single request with a fixed public key, without cookies, referrer, page query or visitor ID. The service can see the visitor’s IP address and standard request headers. It allows public writes, so the number can be changed by others. A blocked request, timeout or invalid response leaves the counter hidden.

## Real captures

Product screenshots retain their intrinsic dimensions in the markup. The terminal is a scripted walkthrough. It never executes commands or reports installation status on the visitor’s computer.

| Slot | File | Source |
| --- | --- | --- |
| Highlights | `assets/highlights/*.mp4` and matching WebP posters | Silent H.264 recordings at 60 fps, 2520 × 1360 with 1890 × 1020 posters. Fullscreen and Stage Manager keep the entire 16:9 desktop at 2560 × 1440 with 1920 × 1080 posters. Control Center combines the recorded panel with the matching desktop and top bar from the Launcher take. Widgets shows a color music widget expanding from 1×1 to 2×1. Wallpaper Preview uses a 3558 × 1920 region of a 4K recording with glass widgets. Spatial Wallpaper uses a 3072 × 1920 crop of the supplied 4K capture, delivered at 2560 × 1600 with a 1920 × 1200 poster. The export retains the source timing and repeats frames to match the reel’s 60 fps. |
| Theme comparison | `assets/themes/{glass,material}.webp` and matching `-settings.webp` files | Original NextKDE desktop captures at 3840 × 2160 and theme settings at 1800 × 1612. Each desktop retains its own wallpaper, widget layout and Dock. |
| Settings → About | `assets/update-{zh,en}.webp` | Offscreen captures of kos-settings with an isolated example release record for v0.2.0. The magnified controls reuse the same image. |
| Social preview | `assets/desktop.png` | NextKDE desktop |
| App suite | `assets/suite/*.webp` | Nine window captures from `showcase/App-Suite/Windows`, including Calendar’s reminders view and a demo inbox. Notes, Mail, Photos and Shot icons come from the corresponding app projects. |

## Feature grid

`#more` follows the app slideshow. Its nine illustrated entries are selected from the [NextKDE features](https://github.com/NextKde/NextKde#features) and the corresponding Chinese README.

## Installation and development

`#install` animates a copy of the command text once on entry. `#update` enlarges the update controls, with a toggle for the full screenshot. Reduced motion shows both completed states. Distribution links jump to their prerequisites or the standalone NixOS guide. The developer directory links to architecture, widget examples, app and widget submissions, and contribution guides. Use `href` for the Chinese destination and `data-en-href` for the English one. Check both fragments against the headings rendered by GitHub. The alternate-language guide in the footer always opens the other language.

## Interaction notes

- The reel uses native horizontal scroll snapping with mouse drag, touch, trackpad, arrow keys, Home, End and a progress button for each recording. Only the active video loads. Playback pauses offscreen and in hidden tabs. Reduced motion starts on static posters. After the last clip, Play restarts the sequence.
- The theme comparison at `#design` sweeps once on entry, then rests at 50%. Drag, use the arrow keys or select a theme name to position the divider. Escape centers it. Desktop and Settings share the same split. Reduced motion skips the sweep and zoom.
- The app slideshow uses equal-height windows and snaps to each window’s actual position. Each caption links to its GitHub repository or app directory. Mouse dragging skips these links.
- The global navigation collapses into a menu below 834 px. Escape closes it and restores focus.

## Asset provenance

- `logo.svg`, `desktop.png`, `window-glass.png` and `glass-refraction.jpg` come from [NextKde/NextKde](https://github.com/NextKde/NextKde).
- Calendar, Reminders, Calculator and Weather retain the original app icons. Their source now lives in [NextKde/kos-apps](https://github.com/NextKde/kos-apps/tree/main/apps). Reminders is part of Calendar.
- `kmusic.png` and `icons/music.svg` come from [NextKde/NkMusic](https://github.com/NextKde/NkMusic).
- `fonts/`: [Inter](https://github.com/rsms/inter), SIL Open Font License 1.1.

These assets retain their upstream attribution and licensing. Website hosting does not change the licenses of the software, screenshots, or artwork shown.
