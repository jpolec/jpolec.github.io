Tags: preview, animation
Created: 2026-12-30
Updated: 2026-12-30
ADRs: None

# Homepage animation

The homepage and `/test2/` share the animation. Rockets fly diagonally across the lower half of the screen.
One craft appears at a time. Flights alternate between left and right. Each flight starts four seconds after the previous craft leaves the screen.
A fighter replaces every second or third rocket at random. Its width is four times the rocket width.
The fighter loops once at one-third or two-thirds of the screen width. It then continues on the same diagonal.
The reduced motion setting disables the flights. Only the preview asks search engines to ignore it.

## Changelog

2026-12-30 — Added the animation to the homepage with a four-second pause between flights.

2026-12-30 — Added a two-second pause after each flight.

2026-12-30 — Enlarged the fighter and randomized the loop position and flight interval.

2026-12-30 — Removed the cursor animation and added random fighter flights.

2026-12-30 — Moved the rocket from the heading to alternating diagonal flights.

2026-12-30 — Added the local preview on branch test2.

## Roadmap

No further changes are planned.
