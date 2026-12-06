---
layout: post
title: "Finding the Same Frame After a Playback Jump"
description: "Patch a dedicated timecode line into Resolume Arena and rehearse a restart halfway through a cue. A 25 fps LTC track and a silent, numbered gate animation give both operators a frame they can name."
date: 2026-12-06 09:33:00 +0300
author: guillaumelauzier
image: "/images/editorial/finding-the-same-frame-after-a-playback-jump.jpg"
tags: [hardware, technology, tutorials]
---

Playback wants to rehearse from the middle of the intro. On screen, two shutters should already be apart, with the sun visible between them. If the VJ launches the animation on the count-in, the shutters will still be closed when the music resumes. The missing instruction is where to start inside the picture.

Linear timecode (LTC) carries a succession of frame addresses as an audio signal. Give it a dedicated output on the playback rig and a line input at the VJ’s computer. Resolume Arena can read the address and move the playhead of an active video clip to the corresponding position. That gives the playback operator room to jump backwards to a tricky entrance without asking the VJ to scrub by eye. [Resolume’s SMPTE guide](https://resolume.com/support/en/smpte)

## Give the clock its own cable

For a two-computer rehearsal, put the stereo music on the playback interface’s outputs 1 and 2. Assign the mono LTC track directly to physical output 3. Keep it out of the master mix, headphones, direct-monitor mixes and PA sends. Confirm the routing with the sound operator before playing the file. At the receiving end, a Scarlett 4i4 4th Gen, for example, has a balanced quarter-inch line input at rear socket 3. A balanced TRS cable can carry the mono line from a compatible playback output. Connect the receiving interface to the Arena computer by USB. [Focusrite’s 4i4 connection guide](https://userguides.focusrite.com/hc/en-gb/articles/18676395354258-Using-your-Scarlett-4i4-4th-Gen)

In Arena’s Audio preferences, select the receiving interface and assign its input 3 to **SMPTE 1**. Set the incoming rate to **25 fps** for the supplied track. Open the SMPTE panel from the View menu. Start playback and watch the numbers advance. If the interface meters move but the panel does not count, check which hardware channel Arena is reading. Turning up the music would leave the timecode channel exactly where it was. [Resolume’s audio preferences](https://resolume.com/support/en/preferences)

## Put the two files on different machines

The ten-second WAV starts at `00:59:58:00` and finishes at `01:00:07:24`. It carries 25 fps non-drop LTC, with frame numbers 00 through 24 in every second. Put this file on the **playback computer** and turn off tempo warping, fades and looping on its track. The separate eight-second picture contains 200 numbered frames, starting at 000. Load that file on the **Arena computer**. It has no audio track, a requirement for Arena’s SMPTE clip transport.

<a href="{{ '/media/editorial/gate-rehearsal-ltc-25.wav' | relative_url }}" download>Download the mono LTC data track for the dedicated line (48 kHz WAV)</a>

<a href="{{ '/media/editorial/gate-rehearsal-picture-25.mp4' | relative_url }}" download>Download the silent gate animation for Arena (25 fps MP4)</a>

Choose **SMPTE 1** in the clip’s transport dropdown and enter `01:00:00:00` as its offset. Trigger the clip into a layer ready for rehearsal. The offset assigns an address to the first frame. The VJ still chooses which clip is active. With the WAV playing from its beginning, the playback operator has two seconds to see the clock running before the first address in the animation arrives. [Resolume’s clip transport and offset instructions](https://resolume.com/support/en/smpte)

## Call the restart by frame number

Three seconds and twelve frames into the animation, the gate reads **087**. At 25 fps the arithmetic is 3 × 25 + 12. Its matching incoming address is `01:00:03:12`, which falls **5.48 seconds** into the WAV once the two-second lead-in is included. Mark that spot in the playback session. Run past it, locate back to the mark and resume playback. Watch the running picture pick up around 087 and continue from there. A counter climbing again from 000 suggests someone retriggered the wrong transport. A consistent displacement of 50 frames is a reason to recheck which file contains the lead-in.

Leave the two computers running for one last test. With a house still on the audience output and the gate visible to the VJ, mute just the LTC send. Observe the SMPTE panel and the gate, then restore the send farther along the track. Write down what the installed system displays during the interruption and how long it takes to pick up the picture again. Agree who calls the return from the house still.

The number on the gate answers a question about editorial position. If two projectors must begin scanning each frame together, their video timing is a separate job for compatible reference or genlock hardware. Here the job of the audio line is narrower. When the musician asks to hear that entrance again, both operators can point to the same opening in the shutters. [Ambient on genlock and sync](https://faq.ambient.de/hc/en-001/articles/30370061374994-What-does-Genlock-and-Sync-mean)
