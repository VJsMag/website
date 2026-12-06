---
layout: post
title: "Why the Comet Climbs Across the Dome"
description: "Send a light from the drummer to the brass section under a fulldome. An orientation chart and a six-second test clip show why two paths with the same endpoints can land as different cues."
date: 2026-12-06 16:33:00 +0300
author: guillaumelauzier
image: "/images/editorial/why-the-comet-climbs-across-the-dome.jpg"
tags: [hardware, technology, tutorials]
---

The drummer sends a phrase to a trumpeter on the right. Above them, a point of light is meant to pass from one player to the other. You place its first keyframe over the kit and its last over the trumpet. Both stills look right. Play the move and the light takes a little trip toward the ceiling just as the trumpeter lifts her horn.

That detour is already in the source file. You can see where it comes from with two marks, a square frame and six seconds of playback.

## Find the front of the room

Use a level, hemispherical dome for this exercise. Its **dome master** is a square picture with a circle inside. In the equidistant fisheye convention, the centre of the circle maps to the point directly overhead, the zenith. Its edge maps to the horizon. Imagine standing at dome centre, facing the stage. The bottom of the source circle is straight ahead, the right edge is to your right and the top edge is behind you. These are directions in the room. A mark near the top of your laptop picture can end up behind your head. [IMERSA’s dome-master geometry](https://imersa.org/images/standards/Dome_Master_Specifications_2019.pdf)

<a href="{{ '/media/editorial/comet-dome-orientation-2048.png' | relative_url }}" download>Download the 2048 × 2048 dome orientation chart (PNG)</a>

Give the chart to the house operator. Ask someone at the centre of the audience area to face the drummer and call out the shapes they see. The triangle belongs in front, two bars on the right, a diamond behind and one bar on the left. If the triangle sits over the kit but the single bar is on the trumpeter’s side, check for a reflection in the signal path. Rotating the image to chase the missing bars would move the triangle off the drummer. Resolve the orientation with a still before judging any motion.

## Give the light two routes

The dashed ring in the chart sits **30 degrees above the horizon**. On this particular projection, radius is proportional to angular distance from the zenith. Going 30 degrees up from the horizon puts you 60 degrees away from the zenith, or two thirds of the way from the centre to the rim. On the 2048-pixel chart that is about 683 pixels from centre. Any point on that ring has the same authored elevation.

<a href="{{ '/media/editorial/comet-dome-arc-and-chord.mp4' | relative_url }}" download>Download the six-second arc and chord comparison (MP4, 1024 × 1024, 25 fps, silent)</a>

Play the clip once. A cyan ring and an amber diamond start together at the front, hold for a second, travel for four and meet again on the right. Follow the hollow ring first. It stays on the circular guide all the way around. Now follow the diamond. It takes the straight shortcut across the square picture. Pause at three seconds. Both marks are halfway around the turn, but the diamond is visibly closer to the centre.

At that instant the diamond is about 483 pixels from centre on the 2048-pixel chart. That radius corresponds to **47.6 degrees of elevation**. Two keyframes set to 30 degrees have produced an almost 18-degree climb in the middle. To keep the comet level, animate its angle through a quarter turn while holding its radius fixed. To give the phrase a lift, keep the straight line and time its midpoint to the note you want the audience to look up for.

## Call the cue from the floor

A venue’s playback system adds another decision. Montréal’s Société des arts technologiques lists eight projectors at the Satosphere and a screen configurable for 180 or 210 degrees vertically. Its technical rider describes servers that can play square files or receive live SDI or NDI signals. Ask the house which geometry, resolution and frame rate it expects, where it puts the front, and who converts the incoming picture into projector outputs. The small rehearsal clip describes a 180-degree hemisphere. A different screen configuration needs its own placement check. [Satosphere specifications](https://sat.qc.ca/en/satosphere/) · [SAT technical rider, video system on page 5](https://ressources.sat.qc.ca/uploads/2024/11/dome_fichetechnique_2024_eng.pdf#page=5)

Finally, have one person watch from the centre and another from the side where the trumpeter stands. A viewer away from dome centre sees the same marks from a different angle. Run each path over the phrase and ask both people when they first looked at the horn. If the climbing diamond draws their eyes up through the entrance, save it for the trumpet’s sustained high note. The quieter, level pass can do the more delicate job of getting them there in time to see the player breathe in.
