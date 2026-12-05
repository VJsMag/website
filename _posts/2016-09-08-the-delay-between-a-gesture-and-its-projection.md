---
layout: post
title: "The Delay Between a Gesture and Its Projection"
description: "AJA’s 2016 U-TAP release offers a way into live camera capture, and a reason to measure the complete path from a physical gesture to the projected image."
date: 2016-09-08 12:00:00 -0700
archive_date_label: "U-TAP shipping announcement"
retrospective_written: "2026-12-06"
author: guillaumelauzier
image: "/images/editorial/the-delay-between-a-gesture-and-its-projection.jpg"
tags: [history, hardware, technology]
---

A hand closes in front of a camera. Its projected double closes a little later. That interval changes how a performer uses the image. A quick gesture can feel detached from its echo, while a slower movement can turn the separation into a deliberate visual phrase.

On **8 September 2016**, AJA [announced that U-TAP HDMI and U-TAP SDI were shipping](https://www.aja.com/news/story/1531-aja-ships-u-tap-usb-30-capture-devices). These small, USB-powered capture devices brought external video into a computer without an additional driver installation. The SDI model accepted signals up to 1080p60. For a VJ, the interesting possibility was a camera becoming another source inside the composition, alongside prepared clips and generated imagery.

## Getting the picture into the application

The announcement had come [at NAB on 18 April](https://www.aja.com/news/story/1504-aja-announces-u-tap-usb-30-capture-devices). Its projected availability and operating-system promises should be read separately from the September shipping notice, which listed OS X and Windows support and described Linux support as forthcoming. A retrospective needs both dates to describe that rollout accurately.

U-TAP used the operating system’s standard video and audio device support. AJA’s [January 2017 explanation](https://www.aja.com/support/item/3907) names USB Video Class and USB Audio Class, the mechanisms also used by many webcams. That makes the first experiment straightforward: select the capture source in compatible software, confirm a picture, and place it in the output composition.

Successful capture answers one question. The performer’s timing asks another. The camera must expose and deliver a frame, the capture path must get it into the application, and the application and display must present the result. Each stage belongs in the timing experiment, even when its contribution has not been measured separately.

## Measure the path the audience sees

AJA’s [capture-delay FAQ](https://www.aja.com/support/item/3919), also dated January 2017, describes the device’s own delay as very small while warning that applications can add delay. That is a manufacturer statement about one part of the path. It supplies no measurement for a particular camera, VJ composition and projector assembled together.

Here is a practical rehearsal study. Put a small, sharply visible object in the live camera’s view. Record both that object and its projected image together with a second camera. Move the object across a fixed mark, then inspect the recording frame by frame. Count the interval between the physical crossing and the projected crossing. Keep both crossing points at roughly the same height in the recording to reduce differences caused by that camera’s row scanning. Repeat the movement several times.

If the recording captures 240 frames per second, a gap of four recorded frame intervals represents approximately **16.7 milliseconds**: four divided by 240. This is an arithmetic example, not a U-TAP benchmark. Use the recording’s actual capture rate when calculating the interval. Exposure and the way the cameras and display scan their images make the result an estimate, so report a range across repeated trials.

## Change one part, then repeat

Begin with a plain live-camera layer. Measure again after adding the effects, scaling and output settings intended for the show. Keep the camera and display settings fixed during that comparison. A difference can identify a useful next place to investigate, without pretending to isolate every internal buffer.

Also record the capture format requested by the application. The [early U-TAP manual](https://www.aja.com/assets/support/files/3444/en/AJA_U-TAP_manual_v1.0r2.pdf) lists several scaled USB output sizes and frame rates. A recognised source name alone does not document which combination the application is using.

The result belongs in the performance notes beside the gesture. A rapid tap, a sustained reach and a slow orbit ask different things of the same video path. Rehearse each against the projection, then decide which movement makes the measured interval feel intentional.

*The cover is an original timing diagram. Its four-interval example illustrates the calculation above and does not represent a hardware test.*
