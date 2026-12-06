---
layout: post
title: "Where the Blue Enters the Picture"
description: "A grey staircase with one blue step gives a VJ and a projectionist the means to trace a colour cast through the SDI feed with a SmartScope Duo 4K."
date: 2026-12-06 09:34:00 +0300
author: guillaumelauzier
image: "/images/editorial/where-the-blue-enters-the-picture.jpg"
tags: [hardware, technology, tutorials]
---

The first image of the set is a drawing in pencil. In the booth the paper looks grey. On the centre screen it could pass for blue stationery. The projectionist reaches for the colour controls while the VJ opens the composition. Before either changes anything, it would help to know whether the blue is already in the signal they share.

A waveform monitor earns its rack space here because two people can point to the same piece of evidence. This exercise uses a Blackmagic SmartScope Duo 4K on a spare SDI feed carrying the show picture. It uses a still with one deliberately coloured patch, so there is something specific to find even in a room where every display looks a little different.

## Give the blue an address

<a href="{{ '/media/editorial/one-blue-step-1920x1080.png' | relative_url }}" download>Download the six-step scope chart (1920 × 1080 RGB PNG)</a>

Load the PNG at full opacity on a clean layer. The chart has six vertical strips of equal width. Their grey values run from 32 on the left to 192 on the right in increments of 32. Each strip extends from the top to the bottom of the picture. Look just to the right of centre, at the fourth strip. The upper half is neutral grey, with red, green and blue each at 128. In the lower half, blue rises to 192 while red and green stay at 128. There are two different colours at exactly the same horizontal position.

For this rehearsal use a 1080p25 SDR output and a Rec.709 signal path. Take a spare copy of the program output to the first SmartScope input. Patch that monitor’s SDI loop output to the second input so both screens receive the same picture. Set the first display to Video Monitoring and the second to RGB Parade in SmartView Setup. If the switcher’s spare output can be assigned to different sources, check that it follows program by cutting briefly between the chart and the pencil drawing during soundcheck. [Blackmagic’s SmartScope Duo 4K specifications](https://www.blackmagicdesign.com/products/smartview/techspecs/W-HDL-07) · [SmartView manual, using SmartScope Duo 4K](https://www.blackmagicdesign.com/manuals/UserManuals/SmartViewManual.pdf#page=22)

## Read the same column three times

An RGB parade places the red, green and blue components side by side. Within each component the horizontal axis follows the picture from left to right. Height describes signal level. A step on the left of the picture therefore appears near the left of *each* of the three component plots. Top and bottom portions of a strip contribute at the same horizontal position.

On the chart, the red and green plots should each resemble a staircase. The blue plot has an extra tread. In its fourth column you should see a trace for the grey upper half and a higher one for the bluer lower half. The higher trace should sit close to the blue level of the sixth strip. Look in the middle of each patch, away from the joins. Compare the shape and the channel relationships first. The numbers printed here are values in the source file. Playback colour management and the conversion to SDI can change the values you read at the rack. [Blackmagic’s explanation of parade displays](https://www.blackmagicdesign.com/manuals/UserManuals/SmartViewManual.pdf#page=26)

Switch the second screen briefly to Waveform. The fourth strip may show only a small separation. In the Rec.709 luma equation the blue component carries a weight of 0.0722. If the file’s encoded RGB values pass through proportionally, a 64-count blue increase contributes about 4.6 counts of luma on the same 0–255 scale. A faint difference on the luma trace and an obvious split on the blue parade can describe the same patch. [ITU-R BT.709-6, table 3, signal format](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.709-6-201506-I!!PDF-E.pdf#page=6)

## Move the observation point

Return to RGB Parade. Suppose the centre screen looks blue across all six strips. If the five neutral strips still line up across red, green and blue at the rack, leave the VJ’s artwork alone for the next test. Follow the centre screen’s own branch. Check the processor input and output in turn wherever a matching monitoring feed is available. If its electrical output still has neutral steps, compare the display preset, projection surface and stage light on that surface. Write down which feed you actually measured. A clean spare program output tells you little about a separately graded centre-screen output.

If all six strips already favour blue at the rack, move the scope upstream to the server output. Use the same chart and observe the same strip. A clean server output followed by a tinted switcher output narrows the search to the equipment and settings between those observations. Correct one setting and repeat before putting the pencil drawing back on program. The most useful handover note is a place and a picture. “Server and program matched on all five neutral steps. Blue appeared on the centre processor’s output.” The next operator knows which rack to visit first.
