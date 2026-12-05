---
layout: post
title: "The Shot the ATEM Mini Pro ISO Keeps After You Cut Away"
description: "Cut from an overhead camera to an animation and the ink in the dish keeps moving. Blackmagic’s four-input switcher could record both pictures all the way through the cue, giving the live show and its eventual edit different endings."
date: 2020-07-30 12:00:00 -0700
archive_date_label: "ATEM Mini Pro ISO announcement"
retrospective_written: "2026-12-05"
author: guillaumelauzier
image: "/images/editorial/the-shot-the-atem-mini-pro-iso-keeps-after-you-cut-away.jpg"
tags: [hardware, "switchers"]
---

Picture a white dish under a camera. A performer lets a drop of black ink fall into the water. On the next snare hit, the VJ takes the dish off the projector and puts up a line animation from a laptop. The cut feels right in the room. Watching the recording the next day, the performer wants to see the instant the cloud of ink touched the rim. It happened a beat after the cut. Did anyone keep the overhead shot running?

On 30 July 2020, Blackmagic Design announced a desktop switcher with an answer built into its recorder. The ATEM Mini Pro ISO could write five video streams to a USB disk at once. Four were isolated recordings, one for each HDMI input. The fifth was the program, the sequence of shots the operator put on air. In our example, one file holds the ink spreading across the dish, another holds the moving lines, and the program shows precisely when the VJ traded one for the other. [Blackmagic’s launch announcement](https://www.streamingmedia.com/PressRelease/Blackmagic-Design-Announces-New-ATEM-Mini-Pro-ISO_51274.aspx)

## Which end of the cable are you recording?

Plug the overhead camera into HDMI 1 and send the laptop’s clean animation output to HDMI 2. With that arrangement, the recorder sees each picture independently throughout the performance. Feed the ATEM a single HDMI output from a laptop that has already mixed the camera and the animation, and the camera vanishes from that recording when the software cuts away. A useful place to make the wiring decision is at the dish. Ask what the editor should still be able to see when the audience is looking elsewhere.

There’s a second decision in ATEM Software Control. In the Record palette, select **ISO record all inputs**. The manual gives program-only recording as the default. Use a fast external disk and make a short recording with both sources moving. Switch halfway through. On playback, follow the ink in the input file past the instant the program cuts to the laptop. That little test proves more than a glowing record button. If you’re streaming as well, the Pro ISO has one USB-C port for either the disk or a webcam connection to a computer. With the disk attached, the switcher’s built-in encoder can stream over Ethernet. [Blackmagic’s recording instructions, p. 37](https://www.rule.com/wp-content/uploads/2023/04/Atem-Mini-Pro-Manual.pdf#page=37) · [ATEM Mini Pro ISO specifications](https://www.blackmagicdesign.com/products/atemmini/techspecs/W-APS-15)

## Give the cut another beat

The saved DaVinci Resolve project gives the editor the original cuts as a starting point. At the cut to the lines, extend the overhead shot until the ink meets the rim, then join the animation already in progress. The source recordings share timecode, so the animation can enter at the point it had reached onstage. Keep the music in place and play both versions. In the first, the snare seems to summon the lines. In the second, the ink finishes a gesture and the lines inherit its motion. The difference might be a fraction of a second. It was worth recording an entire input to keep it. [Blackmagic’s guide to editing an ATEM ISO project, p. 36](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_17_New_Features_Guide.pdf#page=36)
