---
layout: post
title: "When a Warm Cup Dims the Rest of the Picture"
description: "Turn a FLIR Lepton 3.5 into a live visual instrument. Two downloadable 16-bit frames show how a warm object can dim a neighbouring shape, and how to hold that cue steady."
date: 2026-12-06 16:31:00 +0300
author: guillaumelauzier
image: "/images/editorial/when-a-warm-cup-dims-the-rest-of-the-picture.jpg"
tags: [hardware, technology, tutorials]
---

A cup leaves a warm ring on a tabletop. Aim a thermal camera down at the mark and it can fill the screen like a pale moon. Now slide the cup itself back into the far right of the shot. Under one way of displaying the signal, the ring immediately dims. The cup has crossed some empty table without ever touching the ring. What changed so quickly was the meaning of white.

This makes a rather good two-hand instrument. One hand places and lifts the cup to make a mark that fades on its own. The other brings a warmer surface into view to change the picture. Before composing with those gestures, decide whether the second hand should be allowed to dim the first.

## Keep the camera values until the last step

A **FLIR Lepton 3.5** thermal core on a **GroupGets PureThermal 2** board gives a computer access to a thermal image over USB. GroupGets documents raw 16-bit capture in the **Y16** format. For the following mapping, configure radiometry on, TLinear on, its resolution to 0.01 kelvin per count, and the Lepton’s automatic gain control (AGC) off. Confirm the capture application receives the 16-bit samples. A webcam preview with a colour palette can look excellent while offering no access to those values. [GroupGets’ supported hardware](https://github.com/groupgets/GetThermal#supported-cameras) · [GroupGets’ Y16 capture examples](https://github.com/groupgets/PureThermal-UVC-Capture) · [FLIR’s radiometry guide](https://oem.flir.com/learn/thermal-integration-made-easy/radiometry-with-lepton/)

In that TLinear configuration, 30,000 counts represents 300.00 kelvin. Choosing how brightly that number appears on the projector is a separate operation you can perform in the host software. The following rehearsal uses a straight line between a chosen black point and white point. FLIR’s onboard AGC uses a more elaborate histogram-based method. The two downloadable frames isolate what a simple change of display range can do. [FLIR on onboard and host-side image processing](https://oem.flir.com/learn/thermal-integration-made-easy/image-pipeline--optimization-with-lepton/)

## Give the cup a number

Open these two **160 × 120, 16-bit grayscale PNGs** in ImageJ. They contain invented values and geometric shapes. Frame A contains a ring and a short vertical bar. Frame B adds a disc to the right, standing in for the returning cup. The original ring pixels are identical in both files.

<a href="{{ '/media/editorial/thermal-ring-before.png' | relative_url }}" download>Download frame A, ring and bar</a> · <a href="{{ '/media/editorial/thermal-ring-after.png' | relative_url }}" download>Download frame B, with the warm disc</a>

In **Image → Adjust → Brightness/Contrast → Set**, give frame A a minimum of **29,400** and a maximum of **30,000**. Those are the darkest and brightest samples in that frame. A ring pixel holds **29,880**, four fifths of the way from black to white. On a linear 0–255 display scale it lands at **204**. The bar reaches white. [ImageJ’s display-range controls](https://imagej.net/ij/docs/menus/image.html)

Now give frame B a minimum of **29,400** and a maximum of **31,800**, the value of the new disc. The same ring lies only one fifth of the way across this wider range and lands at **51**. That is the disappearing-moon effect. For a second take, leave frame B open and put the maximum back at **30,000**. The ring returns to 204, and the disc and bar both reach white. The narrower fixed window buys continuity by giving up the visible distinction between those two highlights. The stored numbers survive both changes of view.

## Choose the cue from the back row

To carry the fixed window into a live video patch, subtract the chosen black point from each incoming sample, divide by the distance between white and black points, and clamp the result to the range zero to one. Send that result to all three colour channels for a grayscale feed. Keep both endpoints under your control. A colour lookup table can come after this step once the cue works in grey.

For a live rehearsal, try a matte tabletop and a ceramic cup containing warm water. Watch the surface in the camera return and look for a mark you can sustain long enough to play. A polished object can reflect surrounding thermal radiation, and surface emissivity affects how temperature readings should be interpreted. For this score, judge the visible shape and duration of the mark. [FLIR on emissivity and reflected surroundings](https://oem.flir.com/learn/thermal-integration-made-easy/radiometry-with-lepton/)

Take one pass with a fixed host window chosen for the ring. Hold the projected image through the cup’s re-entry. On the next pass, expand the window as the cup enters and contract it as the cup leaves. Ask someone on the floor to call the instant the ring disappears. If that instant lands on the beat, the performer has made a cut with a cup. If the ring is meant to linger into the next phrase, keep the window fixed and let the tabletop finish the fade.
