---
layout: post
title: "A VJ Loop for a Ribbon and Two Towers"
description: "Give one amber dot four seconds to cross three LED surfaces. The gap between screens is where the composition gets interesting."
date: 2026-12-04 16:58:00 +0300
author: guillaumelauzier
image: "/images/a-vj-loop-for-a-ribbon-and-two-towers.jpg"
tags: [tutorials]
---

An amber dot climbs the left-hand screen, disappears into a little darkness, then comes out on the strip above the stage. Two seconds later it reaches the right-hand screen and falls. Nobody has to see a dot fly through the air between cabinets. Give the eye a convincing departure and arrival, and it will do that part itself.

This is a small piece to make when a venue sends you a drawing of an unfamiliar stage. It takes one shape, one colour and three short movements. By the end you have something you can actually play, along with a way of finding out whether the screen layout you were sent makes sense from the floor.

## Draw what the crowd sees

For this exercise, picture two upright LED towers, each 360 pixels wide and 640 high. Above them hangs a ribbon 1,920 pixels wide and 240 high. Assume all three surfaces have the same pixel pitch, meaning adjacent pixels are the same physical distance apart. On a sketch facing the stage, line up the outside edge of each tower with the corresponding end of the ribbon. Each tower’s centre now sits 180 pixels in from that end. Leave a little air between the tops of the towers and the strip. Draw the performer in the space between the towers. That empty middle belongs in the picture.

The LED technician may also send a drawing that packs all three rectangles into one outgoing video frame. It tells you exactly where to deliver the pixels. Keep both drawings handy. In Resolume Arena, a slice in Input Selection chooses which part of your composition to sample. Output Transformation places it where the processor expects it in the outgoing frame. That lets your working canvas resemble the stage even when the processor puts the two towers side by side in a corner. [Resolume’s guide to input maps](https://resolume.com/support/en/input-maps) · [Output Transformation](https://resolume.com/support/en/output-transformation)

## Pass the dot from screen to screen

Draw a solid amber disc 48 pixels across on a dark blue background. Give it a short, dim tail so a still frame shows which way it was moving. Build the passage on one four-second timeline. Three independently looping copies would make the handoffs harder to adjust.

- **0–1 second.** Fade the dot in near the foot of the left tower. Send it straight up the tower’s centre and let the top edge swallow it. Keep the background still. That first climb gives the audience a chance to learn the shape.
- **1–3 seconds.** Bring the dot in through the ribbon’s lower edge directly above the left tower. Bend its path to the right and let it travel nearly the length of the strip. Start the turn down while there is still room to see the curve. It should leave the lower edge directly over the other tower.
- **3–4 seconds.** Pick it up at the top of the right tower. Let it fall almost to the foot and fade away. Leave a few frames of dark blue before the next climb. The pause makes the return to the left feel like the start of another trip.

Watch the first handoff with the tail turned off. If the ribbon seems to produce a second dot before the first one has left, delay its entrance by a frame or two. If you find yourself searching for where the dot went, move the entrance closer to the point directly above the tower. Change one thing at a time. A timing adjustment can hide a bad alignment on the laptop and reveal it again at full scale.

<video controls loop muted playsinline preload="none" width="720" style="max-width:100%;height:auto" aria-label="Silent four-second study. An amber dot climbs the left tower, crosses the upper ribbon and descends the right tower." poster="/images/a-vj-loop-for-a-ribbon-and-two-towers.jpg">
  <source src="/assets/media/field-notes/ribbon-and-towers.mp4" type="video/mp4">
</video>

The silent study shows the three surfaces as the audience sees them. Watch the patch of darkness above each tower as the dot passes. [Open the four-second loop (MP4)](/assets/media/field-notes/ribbon-and-towers.mp4)

## Play the same piece on one screen

For a conventional widescreen wall, keep the same four-second timeline. On a 1,920 × 1,080 canvas, draw the route up from roughly a quarter of the way across, around a rounded corner near the top, then down at the three-quarter mark. Give the path one continuous stroke. The uninterrupted corners are a small pleasure that this version can offer. Keep the dot round and retain the brief rest before it returns.

## Take the loop to the floor

Before soundcheck, put a large **L** on the tower to the audience’s left, an **R** on the other, and an arrow pointing right on the ribbon. Confirm those marks from the floor. Then play the loop twice, first from the middle of the room and again from well to one side. Ask someone there to point to the next surface just as the dot leaves the first. A confident point tells you more about the handoff than another minute spent watching the output preview.

Once it reads, give yourself a way to hold the dot on the ribbon. A performer can take an extra breath, or a drummer can leave a little more space. You can wait there with them. The audience has already seen the climb and knows there is a second tower. For a moment, the interesting part is deciding when to fall.
