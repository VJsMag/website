---
layout: post
title: "Scratch a Pinball Across the Same Brass Line"
description: "A real control record lets a VJ pull a pinball back over a brass stripe and release it into the bumper. Build the shot from two stills, then rehearse the return with a Serato hot cue."
date: 2026-12-07 00:05:00 +0300
author: guillaumelauzier
image: "/images/editorial/scratch-a-pinball-across-the-same-brass-line.jpg"
image_alt: "Two arrows on a control record show the forward and backward scratch. Beside it, a silver pinball sits on a brass stripe at frame 050 with a red bumper ahead."
image_caption: "The ball crosses the stripe at two seconds. The record can carry it through that point in either direction."
tags: [hardware, technology, tutorials]
jump_links:
  - { label: "Build the shot", href: "#give-the-ball-a-line-to-cross" }
  - { label: "Rehearse the scratch", href: "#play-the-crossing-three-ways" }
asset:
  title: "Brass line scratch kit"
  inline_heading: "Rehearsal download"
  meta: "A 1280 × 720 playfield, a transparent pinball and an editable score with six frame marks."
  file: "/media/editorial/brass-line-scratch-kit.zip"
  download_label: "Download stills and score (ZIP)"
---

A silver ball rolls toward a red bumper. Every time it crosses a brass stripe, the DJ pulls the record back and the ball retreats. The audience soon learns where to look. On the fourth pass the hand comes off the vinyl. The ball keeps going, and a drummer finally gets to play the impact everyone has been waiting for.

One short shot will do this. The changes of direction come from the performer at the turntable. A saved cue gives them a way back to the stripe even if the drummer calls for another take from the top.

## Give the ball a line to cross

Create a four-second, **1280 × 720, 25 fps** timeline. Fill the frame with `lane.png` and put `pinball.png` above it at its native 60 × 60 pixels. Use the ball’s centre as its anchor. Measure positions from the top-left corner of the timeline and keep the ball at y = 360. Move it from x = 140 at frame 000 to x = 940 at frame 080 with linear interpolation. At ten pixels per frame, its centre reaches x = 640, the middle of the brass stripe, at frame 050. Hold it at the bumper from frame 080 through frame 099, the last visible frame. That gives the drummer 0.80 seconds of stillness before the clip ends.

Export a local H.264 MP4 with an AAC audio track. Silence works for this exercise if a live drummer supplies the hit. Make one ordinary playback pass. The ball should reach the bumper at 3.20 seconds and stay there. If it glides slowly into the stripe or arrives early, check the position keyframes for easing before adjusting the turntable. [Inklen’s supported media](https://www.inklen.com/mixemergency/manual/supportedmedia/)

{% include vj/asset.html mode="inline" %}

## Let the record move the picture

The booth setup here uses Serato Noisemap control vinyl, a Pioneer DJ DJM-S7 mixer and a Mac running Serato DJ Pro and MixEmergency. The S7 unlocks Serato DVS, the digital vinyl system. For a turntable with phono-level output, connect its left and right leads to channel 1’s PHONO inputs and its ground lead to the mixer’s ground terminal. Connect the Mac to USB A or B and set channel 1’s input selector to that same port. Open Serato DJ Pro and choose **Setup → Audio → TURNTABLES**. Calibrate the deck and check the control signal on its scope. [Pioneer DJ’s DVS connection diagram](https://downloads.support.alphatheta.com/manuals/dj-mixers/DJM-S7/DJM-S7_DRI1682B_manual.pdf#page=25) · [Serato’s DJM-S7 hardware guide](https://serato.com/dj/hardware/pioneer-djm-s7)

With Serato running, launch MixEmergency. Select **Serato DJ / Scratch Live** as its external controller and look for the green connection indicator. Load the MP4 on deck 1 in Serato and select **REL** on that deck. Relative mode reads the record’s speed and direction and lets you trigger digital cue points. Absolute mode also reads the stylus position in the groove but disables vinyl hot cues. Leave the needle down for this routine. [Serato’s calibration guide](https://support.serato.com/hc/en-us/articles/202996934-How-to-calibrate-Serato-DJ) · [MixEmergency’s Serato setup](https://www.inklen.com/mixemergency/manual/seratodj/) · [Serato’s vinyl play modes](https://support.serato.com/hc/en-us/articles/360004125475-Virtual-Deck-Play-Modes)

Bring deck 1 up in the mix. In MixEmergency’s main window, choose the projector display from **Full-screen Output Destination** and press the adjacent full-screen toggle. Have someone watch the projection as you roll the record forward and pull it back. If Serato’s playhead reverses but the projected ball keeps going, check which deck is on the output and whether MixEmergency is connected. [MixEmergency’s full-screen controls](https://www.inklen.com/mixemergency/manual/mainwindow/)

Turn Quantize off so a beatgrid cannot shift the cue. Hold the record where Serato’s elapsed time reads **00:02.00** and the projected ball covers the middle of the stripe. On the S7, press **HOT CUE**, then press empty pad 1, the top-left pad for deck 1. That saves the crossing for the next pass. [Quantize and cue placement](https://support.serato.com/hc/en-us/articles/225122628-Quantize) · [DJM-S7 Hot Cue mode](https://downloads.support.alphatheta.com/manuals/dj-mixers/DJM-S7/DJM-S7_DRI1682B_manual.pdf#page=69)

## Play the crossing three ways

First, rock the vinyl slowly between the two score marks, frames 045 and 055. At one end a strip of green lane appears between the ball and the line. At the other end the gap switches sides. Next, while the deck is playing, tap Hot Cue 1 to jump back to the crossing. Cover the stripe again with short hand strokes. A cue triggered during a pause has different release behavior, so rehearse the return while the deck is moving. [Serato’s cue trigger behavior](https://support.serato.com/hc/en-us/articles/233086588-Trigger-Cue-Point)

For the final pass, let the running platter carry the record forward as the ball crosses the stripe. Give the drummer a view of the bumper. Try the same passage again with one extra scratch. If the drum still lands when the ball reaches the red block, the players are watching each other’s ending instead of counting a fixed number of passes.
