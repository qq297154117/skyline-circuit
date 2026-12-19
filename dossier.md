# Submission Dossier — Skyline Circuit

## Game

**Skyline Circuit** — an original arcade flight game in a single HTML file.
You start on Runway 36 in a red-and-white propeller aeroplane, take off,
thread six glowing checkpoint rings in order over a river valley, a city
and green hills, then return and land on the runway to complete the circuit
against the clock.

## Why it stands out in a screenshot

- **Chase view with a detailed aircraft**: gradient fuselage, glass canopy
  with highlight, spinning three-blade propeller with translucent disc,
  roundels and registration on the wing, red cheatline, tail fin, landing
  gear that retracts with speed/height, and lit navigation lights
  (red port, green starboard, white tail strobe, anti-collision beacon).
  The aircraft visibly banks with your roll input.
- **A living landscape**: procedural low-poly terrain with fields, pasture
  and rocky/snowy high ground, a winding blue river, a city of ~100
  buildings with lit windows, pine trees, drifting clouds, sun glare,
  hangars and a control tower, and a marked runway with centreline dashes,
  threshold bars, edge lights and green approach lights.
- **A full glass HUD**: heading compass tape, airspeed and altitude tapes,
  score / rings / timer, target distance, throttle bar, gear state,
  vertical speed, attitude indicator, and a moving minimap showing the
  runway, river, city, rings and aircraft.
- **Glowing objective rings** with pulsing highlight and chevron on the
  active ring, plus an on-screen target marker / off-screen direction arrow.

## Gameplay

- Complete loop: start menu → ground roll → takeoff → six ordered rings
  (250 pts each) → final approach → touchdown → circuit-complete screen
  with score and time.
- Forgiving arcade physics: thrust/drag/gravity along the flight path,
  lift that fades at low speed, a real stall (warning, nose drop, alarm),
  banking turns, rudder, ground steering and wheel brakes.
- Fair failure: crash on hard/steep/off-runway arrivals; gentle aligned
  touchdowns roll out safely and can take off again. Pause (P) and instant
  restart (R) included.
- Synthesized WebAudio sound: engine note tied to throttle, ring chime,
  stall warning, touchdown thump, success jingle. Mutable with M.

## Controls

- **W / S** throttle · **↑ ↓** pitch · **← →** roll · **A D / Q E** rudder
- **Mouse** gentle pitch & roll (toggleable in the menu)
- **B** brake · **P** pause · **R** restart · **M** mute · **Enter** start

## Technology

- One self-contained `game/index.html` (inline CSS/JS). **Zero network
  requests, zero external assets** — runs offline from `file://` in any
  modern desktop browser.
- Hand-written software 3D renderer on Canvas 2D: perspective projection,
  painter-sorted procedural terrain, ribbon river/runway, box-projected
  city, billboard clouds and trees, distance haze.
- `main.ts` is a dependency-free build script for Node.js 22.18+ that
  copies `game/` and `screenshots/` to the output directory and writes
  `dossier.json` with the vendored make.fun library
  (`vendor/makefun-game.ts`, copied from the kit unchanged).
- Built-in demo mode `?demo=1&shot=N` (N = 1–4) poses the aircraft in four
  scenes — takeoff, ring approach over the river, city circuit, final
  approach — rendered by the game's own code; the submission screenshots
  were captured from exactly these scenes.

## Files

- `game/index.html` — the complete game
- `main.ts` — Node 22.18+ build script (no dependencies)
- `README.md` — how to play, controls, offline instructions
- `LICENSE` — MIT
- `screenshots/shot1.jpg` … `shot4.jpg` — in-game captures (1280×720)
