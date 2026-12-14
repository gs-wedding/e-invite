# Changelog

## V1.2 (14 Dec 2026)
- "View on Maps" buttons now use full Google Maps links, so they open on laptops as well as phones.
- The countdown stays hidden until all three hearts are scratched, then appears with the line "The start of a beautiful journey…". The line can be changed with `countdownLine` in `config.js`.
- A peacock feather now rests on the opening envelope, with "G & S" above it.
- New opening transition: on tap, the feather lifts off and zooms toward the screen at full sharpness; the envelope stays until the feather is close, then the invitation appears and the feather disappears. People who have reduced motion turned on get a simple fade instead.
- Confetti popper: a burst of confetti from the hearts once all three are scratched, just before the countdown appears (canvas-confetti, open-source, ISC licence, bundled in `vendor/`).
- New WhatsApp preview image: the envelope with "G & S", the feather, and the names and date. Share the link as `…/e-invite/?v=3` so WhatsApp picks up the new image.

## V1.1 (14 Dec 2026)
- Rituals section is now a swipe carousel with arrows, progress dots and a counter.
- RSVP asks which days guests will attend (3, 4 and 6 March); these questions are hidden when a guest declines. The sheet script now saves the days.
- Opening envelope monogram "G & S" changed to calligraphy.
- Animated Ganesha (video) above the couple's names.
- WhatsApp preview image and title added.
- Ganesha tab icon; tab title shortened to "G & S · Wedding Invitation".
- Fixed gold script lettering being clipped (names, signature, monogram).
- RSVP connected to the Google Sheet.

## V1.0 (14 Dec 2026)
- First version: envelope opening, names and families, scratch-to-reveal date with countdown, two venues, three-day timeline, ten ritual illustrations, note from the couple, RSVP form.
