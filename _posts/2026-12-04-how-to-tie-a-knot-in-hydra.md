---
layout: post
title: "How to Tie a Knot in Hydra"
description: "Turn a field of copper stripes into a knot and release it in eight seconds. The playable Hydra sketch lets you choose when each turn begins."
date: 2026-12-04 18:08:00 +0300
author: guillaumelauzier
image: "/images/editorial/how-to-tie-a-knot-in-hydra.jpg"
tags: [tutorials]
---

Look at one of the thin teal lines near the edge of the picture. Follow it inward and it takes a hairpin turn, winds around an oval, then comes out the other side. A moment later you can follow the same line straight across the screen. Watching the knot come undone is half the piece. If it kept turning, you would soon lose the pleasure of recognizing what had been there before.

This is a small instrument for a VJ playing alongside someone else. You can leave it on a still image while a singer holds the floor. When you hear a place for movement, one keystroke sets the whole knot in motion.

## Run the first turn

Open the preloaded sketch, or paste the code below into a fresh Hydra editor. Run the whole sketch with **Ctrl + Shift + Enter**. With Hydra's clock at its default speed, the first turn takes eight seconds. After it settles, put the cursor on the very last line and press **Ctrl + Enter** to play it again. Typing that line only edits the text. Evaluating it gives the cue. [Open the sketch in Hydra](https://hydra.ojack.xyz/?code=JTJGJTJGJTIwSG93JTIwdG8lMjBUaWUlMjBhJTIwS25vdCUyMGluJTIwSHlkcmElMjAlRTIlODAlOTQlMjBHdWlsbGF1bWUlMjBMYXV6aWVyJTJDJTIwVkpzJTIwTWFnLiUwQSUyRiUyRiUyMFN0YXJ0JTIwaW4lMjBhJTIwZnJlc2glMjBIeWRyYSUyMGVkaXRvci4lMjBSdW4lMjB0aGUlMjB3aG9sZSUyMHNrZXRjaCUyMG9uY2UuJTBBd2luZG93LnR1cm5TdGFydCUyMCUzRCUyMHRpbWUlMjAtJTIwOCUwQXdpbmRvdy50dXJuQ3VydmUlMjAlM0QlMjBwJTIwJTNEJTNFJTIwTWF0aC5zaW4oTWF0aC5QSSUyMColMjBwKSUyMCoqJTIwMiUwQXdpbmRvdy50dXJuJTIwJTNEJTIwKCklMjAlM0QlM0UlMjAlN0IlMEElMjAlMjBjb25zdCUyMHAlMjAlM0QlMjBNYXRoLm1heCgwJTJDJTIwTWF0aC5taW4oMSUyQyUyMCh0aW1lJTIwLSUyMHdpbmRvdy50dXJuU3RhcnQpJTIwJTJGJTIwOCkpJTBBJTIwJTIwcmV0dXJuJTIwMi40JTIwKiUyMHdpbmRvdy50dXJuQ3VydmUocCklMEElN0QlMEElMEF3aW5kb3cuaW5rJTIwJTNEJTIwb3NjKDUyJTJDJTIwMCUyQyUyMDApJTBBd2luZG93LnNwb3QlMjAlM0QlMjBzaGFwZSg4MCUyQyUyMDAuMzQlMkMlMjAwLjM1KSUwQXdpbmRvdy5pbmsudGhyZXNoKDAuNzclMkMlMjAwLjA2KS5jb2xvcigwLjkyJTJDJTIwMC40OCUyQyUyMDAuMjIpJTBBJTIwJTIwLmFkZChvc2MoNTIlMkMlMjAwJTJDJTIwMCkuaW52ZXJ0KCkudGhyZXNoKDAuOTglMkMlMjAwLjAxNCkuY29sb3IoMC4xMyUyQyUyMDAuNTAlMkMlMjAwLjU2KSklMEElMjAlMjAuYWRkKHNvbGlkKDAuMDE4JTJDJTIwMC4wMzUlMkMlMjAwLjA1NSkpJTBBJTIwJTIwLnJvdGF0ZSgwLjI4KSUwQSUyMCUyMC5tb2R1bGF0ZVJvdGF0ZSh3aW5kb3cuc3BvdCUyQyUyMCgpJTIwJTNEJTNFJTIwd2luZG93LnR1cm4oKSklMEElMjAlMjAub3V0KG8wKSUwQXJlbmRlcihvMCklMEElMEElMkYlMkYlMjBQbGFjZSUyMHRoZSUyMGN1cnNvciUyMG9uJTIwdGhlJTIwbmV4dCUyMGxpbmUuJTIwQ3RybCUyQkVudGVyJTIwcGxheXMlMjBvbmUlMjB0dXJuLiUwQXdpbmRvdy50dXJuU3RhcnQlMjAlM0QlMjB0aW1lJTBB) · [Editor shortcuts](https://hydra.ojack.xyz/docs/docs/learning/web-editor/)

```javascript
window.turnStart = time - 8
window.turnCurve = p => Math.sin(Math.PI * p) ** 2
window.turn = () => {
  const p = Math.max(0, Math.min(1, (time - window.turnStart) / 8))
  return 2.4 * window.turnCurve(p)
}

window.ink = osc(52, 0, 0)
window.spot = shape(80, 0.34, 0.35)
window.ink.thresh(0.77, 0.06).color(0.92, 0.48, 0.22)
  .add(osc(52, 0, 0).invert().thresh(0.98, 0.014).color(0.13, 0.50, 0.56))
  .add(solid(0.018, 0.035, 0.055))
  .rotate(0.28)
  .modulateRotate(window.spot, () => window.turn())
  .out(o0)
render(o0)

window.turnStart = time
```

<a href="{{ '/media/editorial/hydra-knot.js' | relative_url }}" download>Download the Hydra sketch (JavaScript)</a>

## Find the part that stands still

The two oscillators draw the stripes. Their zero speed keeps the bands still, and two different thresholds give them different widths. The broad copper band is easy to pick out across a room. The narrow teal line gives you something finer to follow around the bend. Both get the same permanent tilt from `rotate(0.28)`.

The soft-edged shape stored in `window.spot` does a different job. Its bright centre tells `modulateRotate` where to turn the stripes most. Its dark exterior leaves them alone. Look at a corner, then at the middle. Both places belong to one continuous line, yet only the middle seems to have slipped. The amount of rotation comes from a function Hydra reads as it renders each frame. The curve reaches its crest halfway through and eases down to zero at the end. [Hydra on modulation](https://hydra.ojack.xyz/docs/docs/learning/video-synth-basics/modulate/) · [Using functions as live parameters](https://hydra.ojack.xyz/docs/docs/learning/sequencing/arrow-functions/)

## Give the reply a different shape

Wait for the stripes to straighten. Add this line below the sketch and evaluate **only this line** with Ctrl + Enter.

```javascript
window.turnCurve = p => -(Math.sin(Math.PI * p) ** 4)
```

Return the cursor to `window.turnStart = time` and trigger it. The minus sign curls the knot the other way. Raising the curve to the fourth power keeps it close to straight for longer at either end. Both turns reach their fullest twist at the same instant, four seconds after the cue, but the second feels like a quicker catch and release. You can restore the first gesture by evaluating its original `window.turnCurve` line.

Try this with a recording that has two contrasting sounds, perhaps a long bowed note and a short answer on a drum. On the first pass, start each turn the instant its sound begins. On the second, anticipate the bowed note by four seconds so the knot is tightest when the note arrives. Leave the stripes alone through the drum answer. In one take the note seems to wind the lines up. In the other it seems to set them loose. Same patch, same recording. Which musician appears to have moved the picture?
