---
layout: post
title: "The Third Image in a Two-Picture Wipe"
description: "On an LZX FKG3, a grey circle can decide where two moving pictures meet. Download the key image and rehearse a reveal you can hold halfway through."
date: 2026-12-06 10:04:00 +0300
author: guillaumelauzier
image: "/images/editorial/the-third-image-in-a-two-picture-wipe.jpg"
tags: [hardware, technology, tutorials]
---

Imagine amber stripes passing across a screen. A small round opening appears in the middle. Through it you see a blue contour map moving in an entirely different direction. The opening grows just far enough to catch a bend in the river, then holds there for four beats. Both pictures keep moving. What holds still is the boundary between them.

A modular video keyer lets you play that boundary. The LZX FKG3 has inputs for two pictures and a third input for the signal that decides where they meet. In this patch, that third signal is a still image. Its centre is white, its corners are black and the grey between them falls away evenly with distance. Changing one knob can make a hole appear to grow, although the file in the key input never changes. [LZX designer Lars Larsen on patching an external shape](https://community.lzxindustries.net/t/lzx-gen3-modular-releases-2021-2022/3397/13)

## Give the grey image its own input

Start with two visibly different pictures available as compatible modular RGB signals. A pair of patterns generated in the rack works well. Put the stripes into Background and the contour map into Foreground. Route the module’s RGB outputs through your rig’s usual video encoder to a preview monitor. The jacks on the FKG3 carry analogue component signals in the LZX 0–1 V range. To use a computer for the third picture, bring its video through a compatible input decoder in the same timed system. An HDMI lead goes to that input device.

<a href="{{ '/media/editorial/fkg3-radial-key-1920x1080.png' | relative_url }}" download>Download the 1920 × 1080 radial key (greyscale PNG)</a>

Display the file at its native proportions, with captions and player controls hidden. If the decoder supplies separate RGB channels, patch all three to the Key column. A compatible monochrome signal can instead go into the top jack of that column with the other two left empty. Choose the external key source, marked with a key symbol, and luminance mode. Begin with low Softness. Move Threshold until a clear circular boundary appears. Use the polarity switch to put the contour map inside the circle and the stripes outside. [FKG3 manual, inputs and controls](https://lzxindustries.net/modules/fkg3/manual)

## Find one position you could return to in the dark

The file gives the eye a reference. Measured outward from its centre, the stored grey value falls from 255 to zero over 480 pixels. Halfway along that radius, 240 pixels from the centre, the file is about half grey. In an ideal hard key that cuts at that value, the opening is about **480 pixels across**. That is a quarter of the width of the 1920-pixel picture. The numbers describe the file. The playback levels, decoder and key settings determine where that boundary falls on your screen.

Hold the wipe when the opening is roughly that wide. Place a piece of removable tape beside the Threshold knob and mark the position. Then move the control until the opening nearly disappears. Try to land back on the first mark in a single beat while looking at the preview. If the disc is oval, preview the key image itself and check the playback scaling. If the boundary shifts every time a bright stripe passes, check the Key Source selector. When the patch is using the separate still, the stripes can race past without moving that boundary.

## Give the second hand a different job

At the marked position, raise Softness slowly. Watch just one stripe where it reaches the rim. A narrow mixing region makes it look as if the stripe were cut with scissors. A wider region lets it travel some distance into the map before its colour disappears. Find the width at which you can still follow the bend in the river. Put a second mark beside Softness. With the two marks in place, one hand can find the size of the opening and the other can decide how readily the eye crosses its edge. [LZX’s FKG3 control overview](https://lzxindustries.net/modules/fkg3)

Now try the cue over eight beats. Open to the threshold mark on beats one and two. Leave the opening there through beat six while both pictures travel. On seven, soften the rim. On eight, cut to the full contour map using the direct source on the show switcher, if your rig provides it. Also rehearse a version that closes back onto the stripes. The two endings can share the first six beats, which gives the VJ time to hear whether the band is about to start a new phrase or play the old one again.
