# Skyline Circuit

![make.fun](https://make.fun/badge/best-flight-game-20261219-1200.svg)
![rank](https://make.fun/badge/best-flight-game-20261219-1200/qq297154117/skyline-circuit/rank.svg)
![reward](https://make.fun/badge/best-flight-game-20261219-1200/qq297154117/skyline-circuit/reward.svg)

Entry for the [Make the best flight game](https://make.fun/bounty/best-flight-game-20261219-1200) bounty on make.fun.

An original single-file flight game for the desktop browser. Take off from
Runway 36, thread six glowing checkpoint rings over a river valley, a city
and rolling green hills, then bring the aeroplane back and land on the strip.

## Play offline

No build step, no server, no network. Just open the file:

```
game/index.html
```

Double-click it, or drag it into any modern desktop browser. Everything —
the 3D-style renderer, procedural terrain, city, clouds, sound effects and
HUD — lives inside that one HTML file with zero external assets.

Optional build (Node.js 22.18+, no dependencies):

```
node main.ts        # copies game/ to out/
```

Then open `out/index.html` the same way.

## How to fly

1. Click **START ENGINE**.
2. Hold **W** to throttle up and roll down the runway.
3. At flying speed, press **↑** to rotate and lift off.
4. Follow the orange target marker and fly through each glowing ring in
   order (250 points each). The minimap (bottom right) shows the course.
5. After the last ring, line up with the runway, slow down, descend gently
   and touch down on the strip to complete the circuit.

Watch your airspeed: fly too slowly and the wing stalls — the nose drops,
a warning sounds, and you must lower the nose and add power to recover.
Hard arrivals, steep banks at touchdown, or landing off the runway end in
a crash. Press **R** to restart at any time.

## Controls

| Key | Action |
| --- | --- |
| **W / S** | Throttle up / down |
| **↑ / ↓** | Pitch — climb / descend |
| **← / →** | Roll / bank (banking turns the aircraft) |
| **A / D** or **Q / E** | Rudder left / right (also steers on the ground) |
| **Mouse** | Gentle pitch & roll (toggle in the start menu) |
| **B** | Wheel brake (on the ground) |
| **P** | Pause / resume |
| **R** | Restart |
| **M** | Mute / unmute sound |
| **Enter** | Start from the menu |

## The HUD

- **Top centre** — heading compass tape with digital readout
- **Left tape** — indicated airspeed (knots); **right tape** — altitude (ft)
  plus height above ground
- **Top left** — score, rings cleared, elapsed time
- **Top right** — current target, distance and ring altitude
- **Bottom left** — throttle, gear state, vertical speed, attitude indicator
- **Bottom right** — moving map: runway, river, city, rings and your aircraft

## Demo / screenshot mode

Append `?demo=1&shot=N` (N = 1–4) to the URL to jump to four autopilot
scenes rendered by the game itself: takeoff, banking toward a ring over the
river, the city circuit, and final approach.

## Technology

Hand-written software 3D renderer on Canvas 2D (painter-sorted procedural
terrain, river ribbon, instanced city blocks with lit windows, trees, clouds,
glowing rings), a detailed vector chase-view aircraft with spinning propeller
and navigation lights, forgiving arcade flight physics (lift vs. speed,
stall, ground roll, touchdown checks), and fully synthesized WebAudio sound
(engine, ring chime, stall warning, touchdown). No libraries, no assets,
no network requests.

## License

MIT — see [LICENSE](LICENSE).
