# Changelog

## 1.4.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.3.3 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.

## 1.3.2 - 2026-12-10

### Fixes
- Translations: a card drawn while its language file was loading is redrawn in that language once it is in, even when it is not on the page then (masonry view, a view kept in cache, a cold start of the Home Assistant app), as is its visual editor. A language file that fails to load is fetched again a few times, and the language picked in Home Assistant is fetched at once, before the cards are drawn.
- Buttons: outlined on a see-through face, as on the other ha-* cards (no filled button); the main action keeps an accent outline and icon.

## 1.3.1 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a fraction of a pixel kept the old placement, the title cut beside the pill.
- Status pill: a title cut by less than a pixel is now seen — its whole width is measured from its text (fractional), not from the whole-pixel scroll width.

## 1.3.0 - 2026-12-03

### Features
- **Timer lists** (Home Assistant 2026.12): the timers of every `timer_list` entity — the voice timers of an ESPHome satellite among others — are shown with the others, found on their own or listed in `timers`. Their timers come from Home Assistant's subscription while the card is on the page (several timers per entity, each with its name, its end and its length), with pause / resume, +1 min and cancel, each only when the entity supports it.

## 1.2.8 - 2026-11-27

### Fixes
- Updates of Home Assistant no longer rewrite the whole card: it is brought up to date in place, so the page no longer jumps under you, the animations no longer start over and the focus, hover and inner scroll stay.
- An update that changes nothing on the card no longer redraws it.

## 1.2.7 - 2026-11-27

### Fixes
- Idle states use the theme's secondary text colour (`--secondary-text-color`), like every ha-* card.

## 1.2.6 - 2026-11-26

### Fixes
- Timer rows: the ring of a running timer is drawn inside its round icon, on the edge, instead of 2 px beyond it. The rows that run now line up with the paused and idle ones.
- Dial: the dot goes round once a minute, like a seconds hand in step with the clock, instead of every 3 seconds. It runs on an orbit inside the ring, so it no longer passes over the arc.
- A custom icon (`<ha-icon>`) is centred in its round row icon.

## 1.2.5 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/` (entry `src/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.2.4 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.2.3 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.2.2 - 2026-11-20

### Fixes
- An unavailable timer helper reads "Unavailable", with no start button (a start could only fail), is listed last and is never the quick-start target; the mini card no longer lists it among the other timers.
- Duration popup: the minute unit is written in the card's language ("мин.", "λεπ.") instead of a fixed "min".
- Visual editor: `timers` / `counters` written in YAML as objects (`entity` + `name`) are no longer shown in an entity picker that would drop their names on the next change; the field is hidden (YAML only) and comes back for plain entity lists.

### Performance
- The entity ids are listed once per state update and shared by every card and call, instead of a full scan of the states each time.

### Maintenance
- CI: npm downloads cached (validate, release, screenshots); the screenshots job no longer installs the unused `gh` package.
- Styles: unused rules left over from the card template removed (tiles, pill, hero picture, text field).

## 1.2.1 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 1.2.0 - 2026-11-17

### Features
- Illustrated header, 90 px high on the full and the mini card: a kitchen scene beside the title (tiled wall, worktop, a pot on the hob and a kitchen timer) with a tiled floor strip, that follows the timers' state: running (the hob glows, the pot steams, the timer's hand turns), paused (the hand stops, a pause badge), finished (a speaker timer rings: the kitchen timer shakes and rings out) and idle (all still).
- The header icon's colour is the state: orange running, amber paused, red ringing, grey idle, day and night.
- Day and night pictures: night when `sun.sun` is below the horizon or with the dark theme, forced with `illustration_theme: day | night`; `illustration: false` keeps the classic header with its status chip. Both options are in the visual editors.
- Mini card: the subtitle (how many timers run, are paused or ring) shows in the illustrated header.
- The status pill is back in the illustrated header, on the title row right after the title, in the icon's colour (Ringing, N running, N paused, Idle); the subtitle keeps the other counts. It stays there only when the whole title and its whole label fit (measured, in every language); otherwise it takes its own line under the subtitle (then kept to one line), and only its dot when even that does not fit in the banner above the floor or beside the picture, or on a card 200 px wide or less. The mini card's detail button sits in the banner's top-right corner, in the frosted style of the other cards.
- With `illustration: false`, the classic header has the same status pill on the title row (Ringing, N running, N paused, Idle) in its own style and in the icon's colour, with the same placement rule; its subtitle no longer repeats the count the pill gives.
- Night picture with the dark theme even while the sun is up (a day picture would glare on a dark dashboard); `illustration_theme: day | night` still forces one.

## 1.1.0 - 2026-11-16

### Features
- New look, in line with the other cards: a kitchen timer with the live ring of the next timer in the hero, its time in large with when it ends, its length and the next timer after it; text buttons (Pause, +1 min, Resume, Start).
- Timers as rows with their own live ring, the time left and when they end in color, a pause badge when paused; the timer shown in large is no longer listed again.
- Mini card: a small kitchen timer, the time in large and the other timers on one line.
- Timers of Alexa Devices (core): the *Next timer* sensor of each Echo, ending at its state.

### Fixes
- Mini card: the other timers' countdowns are live again.
- A running timer whose end is not known (Alexa Media without its remaining time) no longer reads "Paused" or "Ringing".
- Rows keep +1 min and cancel as round buttons; on narrow cards the main action and +1 min stay.
- "No timer running" is said once.
- Alexa Media Player: older formats of `sorted_active` (a JSON string, or a list of `[id, timer]` pairs) are read too.

## 1.0.0 - 2026-11-16

First release.

### Features
- **Timer Card** (`custom:timer-card`): the next timer to end in a large dial (time left, length, end time, speaker), every timer with its ring and live countdown, quick starts and counters; collapsible sections.
- **Timer Mini Card** (`custom:timer-mini-card`): compact view with the next timer's ring, the running timers and a pause, dismiss or start button; the detail button switches to the full card.
- Timer helpers (start with a duration popup, pause, resume, add a minute, cancel), Google Home timers (Google Home community integration, dismissed with `google_home.delete_timer`) and Alexa timers (Alexa Media Player), found through the entity registry; counter helpers with − and +.
- Animations while the next timer runs (a dot sweeps round its dial) and while a speaker timer rings (dial and ring flashing, bell shaking).
- Visual editor for both cards; light and dark themes; 22 languages, English in the bundle and every other language in its own file loaded on demand.
