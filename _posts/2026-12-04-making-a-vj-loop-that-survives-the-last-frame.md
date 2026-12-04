---
layout: post
title: "Making a VJ Loop That Survives the Last Frame"
description: "A four-second orbit reveals why a clip can hesitate at the join. Build it in 120 frames, watch the example, and test the loop before it reaches the screen."
date: 2026-12-04 13:00:00 +0300
author: guillaumelauzier
image: '/images/editorial/seamless-loop.webp'
image_alt: "Four consecutive positions of an orbiting dot, labeled 118, 119, 000 and 001, straddle the loop point."
tags: [tutorials]
---

A gold dot travels around a dial. Once per revolution it passes three o’clock, and that is precisely where a VJ can get into trouble. Put the same three-o’clock frame at both ends of the file and the dot hangs there an instant longer than anywhere else. It looks like a tiny catch in a bearing. On a big screen, after a few repeats, you start waiting for it.

The clip below is a four-second exercise you can put on a timeline and inspect one frame at a time. Watch the gold dot as it passes the right edge of the ring. Its turquoise tail makes the direction of travel easy to follow even with the sound off.

<video controls muted loop playsinline preload="metadata" width="640" height="360" style="display:block;max-width:100%;height:auto" aria-label="A gold dot travels clockwise around a dial in four seconds. Silent reference loop.">
  <source src="{{ '/media/editorial/four-second-orbit.mp4' | relative_url }}" type="video/mp4">
  <a href="{{ '/media/editorial/four-second-orbit.mp4' | relative_url }}">Open the silent four-second orbit</a>
</video>

<a href="{{ '/media/editorial/four-second-orbit.mp4' | relative_url }}" download>Download the reference loop (MP4, 640 × 360, 30 fps)</a>. The file contains 120 frames and no audio track.

## Decide what a single turn costs

At 30 frames per second, four seconds buys 120 frames. For a complete revolution at constant speed, the dot must advance three degrees between successive pictures. Place it at zero degrees in frame 0, three degrees in frame 1, and 357 degrees in frame 119. The player then returns to frame 0. From 357 degrees to zero, the dot has advanced the same three degrees it did everywhere else.

In an animation editor with a zero-based timeline, put a keyframe at frame 0 and a second keyframe one full turn later at frame 120. Use linear interpolation for the rotation and export frames 0 through 119 inclusive. On a timeline that starts at 1, the equivalent keys are 1 and 121, with an export range of 1 through 120. Scrub one frame past your chosen range. Seeing the opening pose there is a good sign.

For a sketch or shader, calculate the angle as `2 × π × frameIndex / 120`, with the index running from 0 to 119. Cosine gives the horizontal offset from the centre and sine gives the vertical offset. In a coordinate system where y increases downward, that combination draws the clockwise motion you see above. The openFrameworks animation chapter illustrates how the two offsets trace a circle. [Circular movement in the openFrameworks book](https://openframeworks.cc/ofBook/chapters/animation.html)

## Read the join in four frames

Place two copies of the export back to back. Step through the final two pictures of copy one and the opening two of copy two. The reference file should give you **354°, 357°, 0°, 3°**. Four positions, four distinct pictures. If you see the dot at three o’clock twice in succession, check your export range. If all four positions differ but the dot creeps toward the join and then accelerates away, inspect the rotation curve. Easing at the endpoints can make a mathematically closed orbit feel like a new launch every four seconds.

Then look beyond the dot. A procedural grain layer with a fresh random seed at the join can expose the cut even when the underlying motion is perfect. Hide the grain and repeat the four-frame check. Bring the other layers back one at a time. This is quicker than adjusting the orbit to correct a jump in the background.

## Take the loop into the set

Try the finished file in forward **Loop** mode. Switch to **Ping Pong** for one pass and watch what happens at three o’clock. The dot changes direction. That may suit a swinging light or a slow push into a texture. For an orbit, the reversal changes the gesture you designed. Resolume documents these playback choices in its [clip transport guide](https://resolume.com/support/en/video).

Finally, let the loop run under another layer for a full musical phrase. At 120 BPM, four seconds spans eight quarter-note beats. A viewer may eventually read each return to three o’clock as an accent. Use that expectation. Uncover the dial just before the dot arrives, then leave the next revolution in shadow. The technical work at the join gives you the choice of when the audience notices it.
