---
layout: post
title: "Why the LED Wall Has a Stripe on Camera"
description: "Use a grey field, a recorded camera return and a Brompton Tessera processor to work out why a stripe crosses an LED wall during a filmed VJ set."
date: 2026-12-06 10:02:00 +0300
author: guillaumelauzier
image: "/images/editorial/why-the-led-wall-has-a-stripe-on-camera.jpg"
tags: [hardware, technology, tutorials]
---

The singer steps out of the light and the video director takes the wide shot. A dark stripe climbs the pale disc behind the drum kit. From the booth, the disc looks perfectly even. Ask the director to hold the wide and record a few seconds. The way the stripe moves is evidence you can lose by immediately changing the shutter.

The camera is looking at a surface that makes a still image out of many small pulses of light. On a multiplexed LED panel, a driver output serves several rows in succession. Over an exposure, the camera adds up the light from those visits. If the exposure includes an extra visit to some rows, an even patch can acquire lighter or darker lines. Another timing problem occurs when the wall and camera run on independent clocks. A broad bar that travels through the frame is a reason to check their timing reference first. [Brompton on how panels scan](https://www.bromptontech.com/why-shuttersync-is-a-game-changer-for-led-on-camera/) · [Brompton’s guide to recognising artefacts](https://www.bromptontech.com/recreating-reality-eliminating-artefacts/)

## Give the stripe somewhere to show itself

For a soundcheck, make a cue with ten seconds of plain mid-grey followed by ten seconds of the actual show graphic. Use the wall brightness planned for that graphic. Frame the grey so it fills much of the wide shot and leave part of the stage visible at the edge. Lock the camera exposure for the comparison. Have the VJ check the outgoing video feed while the camera operator records the same cue from the wall. A stripe already visible in the outgoing feed gives the VJ an upstream problem to investigate. A clean feed and a striped recording narrow the search to what happens after the signal leaves the booth.

Start with a supported camera and processor on a common reference. For example, ARRI documents 25 fps tri-level synchronisation on the ALEXA 35, and Brompton documents an external reference input on the Tessera SX40 and S8. Ask both operators to confirm lock on the intended source. Two menus showing “25” only tell you the nominal rates. Replay the grey and watch a fixed spot near the drum kit. Does the bar pass it again, stay put or disappear? If a broad band now stays put, have the LED technician adjust **genlock phase offset** in small steps and record the result. Phase moves the wall’s timing relative to the reference. [ARRI’s virtual production FAQ](https://www.arri.com/en/software/postproduction-software/live-link-metadata-plugin/virtual-productions-faq) · [Tessera genlock settings](https://www.bromptontech.com/online-help/Content/Tessera%20User%20Manual/03.%20Feature%20Topics/12.3.1%20-%20Genlock.htm)

## Give the processor the camera’s actual exposure

Consider a director choosing between two kinds of motion for a drum solo. At **25 fps**, each frame lasts **40 milliseconds**. A **180° shutter** exposes for half of that, **20 ms**. At **90°** the exposure is **10 ms**. The shorter exposure can give the moving drumstick a crisper edge. It also gives the camera half as long to collect light from the LED rows. With the media server set to 25p, the wall still receives 25 pictures each second.

For an SX40 or S8 running **Tessera 3.5.1**, select ShutterSync’s **Camera** viewer with genlock established. In **Angle** mode, enter the camera frame rate and shutter angle. **Speed** mode accepts the exposure directly, such as 1/50 second for the 180° take above. ShutterSync adjusts how the panels refresh during that window. The range available depends on the panels. If the director wants the 90° shot, check the installed panel’s supported range and enter the new exposure before evaluating that take. [Brompton’s version 3.5.1 release notes](https://www.bromptontech.com/release/tessera-3-5-1/)

Hold the camera settings steady and take two recordings of the grey cue at the chosen exposure, one with **Prioritise Refresh Rate** off and one with it on. Write the take numbers beside the settings. Inspect a paused frame for fine lines, then play the full ten seconds for drift. Follow with the disc behind the drummer at show brightness. Judge each pair at the same camera exposure so that a darker take alone cannot win the comparison. [ShutterSync settings and panel limits](https://www.bromptontech.com/online-help/Content/Tessera%20User%20Manual/03.%20Features/12.3.4%20-%20ShutterSync.htm)

## Rehearse the camera move that goes to air

Finally, pan from the drummer to the singer at the speed the director intends to use. Some scan patterns appear only during camera movement. Note where in the pan they appear and repeat it on the same lens. If the locked wide looks clean and the pan still draws lines, the director can compare a slower move with a cut between two held shots. Brompton specifically calls for testing moves on the actual panels. [Brompton on filming a moving shot across LED](https://www.bromptontech.com/recreating-reality-eliminating-artefacts/)

Leave the director a take number and the LED technician the settings that produced it, including camera frame rate, shutter, reference source, phase offset, panel brightness and refresh option. Keep the grey cue available. When a second camera joins at doors, the crew can put its recording beside the approved wide while the drum kit is still in place.
