---
layout: post
title: "When the Baton Takes a Step Back"
description: "A conductor makes one clean sweep and the relay screen gives it a twitch. Two matching test clips help a VJ trace field order from a 1080i source to a progressive show output."
date: 2026-12-06 17:03:00 +0300
author: guillaumelauzier
image: "/images/editorial/when-the-baton-takes-a-step-back.jpg"
tags: [hardware, technology, tutorials]
---

The conductor holds the baton still. On the relay screen you can see its white tip against a black sleeve. Then she sweeps to her right to bring in the strings, and the tip seems to change its mind twice on the way across. Cut to the wide shot and the orchestra looks fine. The first thing worth putting back in preview is the sweep. A still picture hides precisely the information you need.

Suppose the house camera is sending **1080i50** and your show runs at **1080p50**. A genuinely interlaced camera captures alternate sets of picture lines at different times. The first field sees the baton here. Twenty milliseconds later the other field sees it a little farther right. Fifty fields make 25 pairs each second. A frame counter can report 25 while the signal still carries 50 distinct instants of motion. [European Broadcasting Union guide to 1080-line formats, pages 8–9](https://tech.ebu.ch/docs/techreports/tr005.pdf#page=9)

## Start with a gesture you can predict

The two files below contain the same four-second pass. A light bar stands in for the baton. It holds on the first tick for a second, travels right for two seconds, then holds on the last tick. During the crossing, its left edge advances 12 source pixels every 20 milliseconds. The first file stores those positions in alternating lines, top field first. The second stores a complete picture at each instant. Both are silent, and the still portions look alike.

<a href="{{ '/media/editorial/baton-pass-1080i50-tff.mp4' | relative_url }}" download>Download the 1080i50 top-field-first test (MP4)</a> · <a href="{{ '/media/editorial/baton-pass-1080p50-reference.mp4' | relative_url }}" download>Download the matching 1080p50 reference (MP4)</a>

Start with the progressive reference in the show player and record its 50p output. Step through the first four samples of the crossing, beginning one second in. The bar’s left edge sits at **246, 258, 270 and 282 pixels** on the original 1920-wide raster. A crop or resize changes the numbers on your display. The edge should still advance on every step. If it already pauses or doubles back here, check the player, composition rate and recording format before putting the interlaced source into the chain.

## Give one box the conversion

For a hardware rehearsal, use a video output device that can actually send **1080i50** over SDI. Confirm the incoming format on a monitor or capture device. A desktop video player may have already deinterlaced the file and sent a progressive desktop to its HDMI socket. That route can produce a perfectly pleasant picture while bypassing the part of the rig you came to test.

One concrete route is to feed that SDI output into a **Blackmagic Mini Converter UpDownCross HD**, then send the converted output to the show input. Enable processing with switch 1 and use the diagram on the underside of the unit to select 1080p50. With processing bypassed, the box can pass the incoming standard onward. Read the format at the receiving end, then record several seconds at 50p so you can inspect each output picture. [Blackmagic converter manual, page 72](https://documents.blackmagicdesign.com/UserManuals/BlackmagicConvertersManual.pdf#page=72) · [UpDownCross HD format specifications](https://www.blackmagicdesign.com/products/miniconverters/techspecs/W-CONM-29)

Look at the middle of the movement. Fine horizontal teeth on a moving edge can appear when lines captured at different times are woven into one picture. A different fault leaves the edge clean but sends it briefly backwards. Play the first field pair in reverse, then the next pair in reverse, and the four positions become **258, 246, 282, 270**. If a file or capture application interprets the fields, check the field order at that stage and run the pass again. A smooth move with every position held twice suggests that only 25 motion samples per second survived somewhere along the route. [Adobe’s moving-edge test for field interpretation](https://helpx.adobe.com/after-effects/desktop/import-files/interlaced-video-and-separating-fields/importing-interpreting-video-audio.html)

## Bring the conductor back

An archive clip can behave differently from a live camera on the same input. With 25p material carried as progressive segmented frames, the two fields of a pair describe the same instant. Once they are put back together, a 50p output can legitimately show the same pose twice. Keep the moving test clip beside the archive cue so the operator can distinguish the source’s own cadence from a fault introduced by the rig. [EBU explanation of progressive segmented frames](https://tech.ebu.ch/docs/techreports/tr005.pdf#page=8)

Now ask the conductor for one slow sweep and one sharp entrance under show lighting. Check the picture that will actually reach the audience, including the recorder if the performance is being archived. Watch the tip leave the held position. If the sharp cue lands cleanly there, the director has a reason to stay on the close shot through the entrance. That first movement is what the audience came to see.
