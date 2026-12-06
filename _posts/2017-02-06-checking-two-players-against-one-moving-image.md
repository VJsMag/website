---
layout: post
title: "Checking Two Players Against One Moving Image"
description: "The HyperDeck Studio Mini’s 2017 launch brought reference sync and remote playback into a compact deck. A moving image across two outputs helps separate a shared video clock from a shared place in the clip."
date: 2017-02-06 12:00:00 -0800
archive_date_label: "HyperDeck Studio Mini announcement"
retrospective_written: "2026-12-06"
author: guillaumelauzier
image: "/images/editorial/checking-two-players-against-one-moving-image.jpg"
tags: [history, hardware, technology]
---

A diagonal line crosses two screens. Its left half reaches the join slightly lower than its right half, leaving a step where the composition should be continuous. The files may have been cropped correctly, and both outputs may report the expected video format. The remaining question is whether the two pictures belong to the same moment.

Blackmagic Design [announced HyperDeck Studio Mini on 6 February 2017](https://www.livedesignonline.com/news/blackmagic-design-announces-new-hyperdeck-studio-mini). Its release described a compact recorder and player using SD media, with 6G-SDI, HDMI monitoring, reference sync and remote control. The manufacturer’s [launch email](https://www.blackmagicdesign.com/email/2017/ise-2017/us/) specifically proposed synchronized groups of decks for large digital signs. That use brings the relationship between video timing and clip position into view.

## Ask two timing questions

The first question concerns the rhythm of the outgoing signals. A reference connection gives compatible equipment a common timing source. Blackmagic’s later HyperDeck manual documents black-burst and tri-level reference inputs, plus the Studio Mini’s internally generated reference output. [HyperDeck manual, reference connections](https://www.blackmagicdesign.com/manuals/UserManuals/HyperDeckManual.pdf#page=9)

The second concerns which image each player presents on that rhythm. Two players can advance at the same cadence while one starts a frame earlier in its file. Matching their clocks leaves that difference in content position to be addressed by the playback arrangement.

The distinction also appears in computer graphics. NVIDIA describes synchronizing display scanning separately from coordinating application buffer swaps across systems. That documentation concerns its graphics hardware, but the separation is useful when reasoning about a larger visual system: the timing of presentation and the choice of image both matter. [NVIDIA’s frame-synchronization explanation](https://www.nvidia.com/en-us/drivers/IO-10794/)

## Put the frame number inside the picture

For rehearsal, create one master animation and divide each frame into the regions required by the displays. Before exporting, put a large frame counter inside every region. Use the same sequence length and frame rate for all outputs. The counters should identify a common source frame even though each file carries a different part of the picture.

Add a moving diagonal that crosses the join. A still grid can reveal a misplaced crop, while the moving line makes disagreement over time easier to see. Keep a fixed marker beside the join as well. It provides a spatial reference while the animated feature changes position.

The cover shows an invented comparison. In one assembly, both halves come from frame 24. In the other, the right half comes from frame 23. The crop boundaries remain fixed, but the moving line breaks at the join. At an illustrative **25 frames per second**, one frame spans **40 milliseconds**. The diagram is a constructed example of content offset, independent of any measured deck performance.

## Define the transport as carefully as the cable

The later HyperDeck Ethernet protocol documents separate operations for choosing a timeline position and starting playback. It also distinguishes playing one clip from continuing through the timeline and provides loop controls. Check the commands supported by the installed model and firmware before designing a controller around them. [HyperDeck protocol and transport documentation](https://www.blackmagicdesign.com/manuals/UserManuals/HyperDeckManual.pdf#page=66)

Write down what the show’s start operation must establish: the intended file on each player, the corresponding starting frame and the same playback behaviour at the end. Then inspect the actual outputs after that operation. A successful control response is one observation. The relationship between the displayed frame counters is another.

Repeat the comparison after a loop boundary and after stopping and restarting. A composition may begin aligned yet expose a different ending or loop length later. Check the players’ direct outputs before repeating the comparison through the final processors and displays, whose timing is also part of the result.

Once the line joins consistently and the counters agree through the intended playback sequence, remove the rehearsal markings from the show files. The audience receives one image. The production notes retain the separate conditions that made that continuity possible.
