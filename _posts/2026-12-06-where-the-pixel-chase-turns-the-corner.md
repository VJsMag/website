---
layout: post
title: "Where the Pixel Chase Turns the Corner"
description: "Map one strip across the floor and up a wall with an ENTTEC OCTO Mk2. A 180-pixel patch sheet shows where the light turns and where the addresses start over."
date: 2026-12-06 09:31:00 +0300
author: guillaumelauzier
image: "/images/editorial/where-the-pixel-chase-turns-the-corner.jpg"
tags: [hardware, technology, tutorials]
---

Picture a bass note sending a point of light along the foot of a wall. On the snare it reaches the corner and starts to climb. The crew has already installed the tape. Your job is to make the point arrive at the bend on cue. There are two places worth marking on the plan. One is the corner the audience can see. The other is some distance up the wall, where the controller starts reading a fresh set of addresses. They deserve separate rehearsals.

## Count what one cue can light

For this example, use ENTTEC’s 8PL60-F-12 tape and one output of an OCTO Mk2. The tape has sixty LED packages per metre, arranged in addressable clusters of three. One cluster takes three channels and acts as a single RGB pixel. When you ask for one spot, three little lamps come up together. Someone who marks the ninetieth lamp has only reached pixel 30. For the version documented here, ENTTEC lists the WS2812B protocol and a red, green, blue pixel order. [ENTTEC’s 8PL60-F-12 datasheet, page 2](https://cdn.enttec.com/pdf/datasheets/190221_8PL60-12.pdf#page=2)

Give the installed run 180 controllable pixels. Face it from the audience. Pixel 1 sits at the far left. Pixel 90 is the corner and pixel 91 is the first position above it. In your mapping software, lay out the first 90 points from left to right, then place the next 90 directly above the corner in ascending order. If both legs sample the same spot at the bend, a travelling highlight will spend an extra beat there. Put the corner in the map exactly once.

## Tell the controller where to start

In the OCTO’s settings for output 1, choose WS2812B, set **Colour Order** to **RGB**, and set **Mapped Pixels** to **180**. Keep the software fixtures in ordinary eight-bit RGB order. If your installed tape’s sheet specifies GRB, change the controller’s order to GRB and leave the sender in RGB. Setting the swap at both ends would undo it. Set **Group Pixels** to **1** so each fixture controls one manufactured cluster. A grouping of two would make two neighbouring clusters, six lamps on this tape, answer together. [OCTO Mk2 user manual, output and mapping settings](https://support.enttec.com/user-manuals/octo-mk2) · [ENTTEC on colour reordering](https://support.enttec.com/pixel/pixel-general-knowledge/pixel-troubleshooting-installations)

Select **sACN**, assign two universes to the port, make **41** the first universe, and set **DMX Start Address** to **1**. Save the settings. The OCTO assigns 42 as the second universe. A universe is a numbered bank of up to 512 control channels. For this RGB patch, tell the sender to start a new bank after 170 complete fixtures. Their triplets occupy channels 1 through 510. Leave 511 and 512 unused. Both ends must send and receive the actual sACN universe numbers 41 and 42. [ENTTEC on the 510-channel boundary](https://support.enttec.com/pixel/pixel-general-knowledge/pixel-troubleshooting-installations) · [OCTO Mk2 manual, universe assignment](https://support.enttec.com/user-manuals/octo-mk2)

| Pixel | Position | Universe | RGB slots |
| ---: | --- | ---: | --- |
| 90 | Corner | 41 | 268–270 |
| 91 | One step up | 41 | 271–273 |
| 170 | 80 steps up | 41 | 508–510 |
| 171 | 81 steps up | 42 | 1–3 |
| 180 | Top | 42 | 28–30 |

The patch sheet gives every pixel’s position, counted in cluster spacings from the lower left, and its three incoming channels. Use it alongside your software patch and mark the places where the installed run differs. <a href="{{ '/media/editorial/octo-corner-180-pixel-patch.csv' | relative_url }}" download>Download the 180-pixel rehearsal sheet (CSV)</a>.

## Walk a single dot

With the two universes reserved for this rehearsal, set the 180 pixels to black. Raise only the red channel of pixel 90 to 48 on the 0–255 scale. Ask someone on the floor to point to it. Move that value to pixel 91. The spot should climb one step with its colour intact. If it runs back down, check the order of the points on the vertical leg. If both positions light together, read the grouping setting and count clusters.

Repeat with pixels 170 and 171. If the second spot stays dark, send red to universe 42, channel 1, and watch that channel in the OCTO’s Home tab with the universe buffer set to auto-refresh. A value of 48 there confirms the command reached the controller. A zero sends you back to the software patch and its universe assignment. At the same pixel, clear red and try green alone, then blue alone. A red-green swap at both ends calls for checking the colour order. A swap that starts at 171 calls for checking the universe break. [OCTO Mk2 manual, live universe buffer](https://support.enttec.com/user-manuals/octo-mk2)

Finally, run the musical cue at tempo. The audience should be able to point to the moment the light turns upward. Ask them where the addresses changed. In a good patch that one will be impossible to see.
