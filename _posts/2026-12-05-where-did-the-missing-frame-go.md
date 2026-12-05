---
layout: post
title: "Where Did the Missing Frame Go?"
description: "A numbered test clip and two encodes help you trace a hitch from the source file to the screen in Resolume."
date: 2026-12-05 10:03:00 +0300
author: guillaumelauzier
image: "/images/editorial/where-did-the-missing-frame-go.jpg"
tags: [technology]
---

A slow pan across a row of windows makes a good VJ loop until one window seems to catch on something. The same hitch can come from a repeated drawing in the animation, a decoder struggling when you jump backwards, or a display holding some frames longer than others. A new export takes time. Before sending the whole deck through a converter, put a number on the picture that went missing.

## Start with a frame you can name

The VJs Mag cadence plate runs for six seconds at 30 frames per second. It has a large counter from 000 to 179, a hand that turns once per second, and a bar that travels six pixels on every frame. Step from 044 to 045 and you should see the number change, the hand tick once and the bar advance. The reset from 179 to 000 is intentional. Watch the hand during playback and read the number when you stop.

<a href="{{ '/media/editorial/cadence-plate.mp4' | relative_url }}" download>Download the 1280 × 720 cadence plate (H.264 MP4)</a>

<video controls muted playsinline preload="none" width="1280" height="720" style="display:block;max-width:100%;height:auto" aria-label="Silent playback test with 180 numbered frames and a moving hand" poster="{{ '/media/editorial/cadence-plate-poster.jpg' | relative_url }}">
  <source src="{{ '/media/editorial/cadence-plate.mp4' | relative_url }}" type="video/mp4">
</video>

First inspect the troublesome shot in an editor that can step through individual frames. Find the window where you saw the catch. Does its edge travel the same distance on each frame? Two successive images with the window in exactly the same place, followed by a double step, explain a twitch even when the file reports a steady 30 fps. Timing metadata describes when pictures are due. You still need to inspect what those pictures contain. FFmpeg’s ffprobe can list the presentation timestamps for individual frames if the intervals themselves are in doubt. [FFprobe documentation](https://ffmpeg.org/ffprobe.html)

## Give Resolume the same pictures twice

Use the downloaded MP4 as clip A. It contains H.264 pictures that can refer to other pictures in the stream. At a jump, the decoder may have to reconstruct several pictures before it can deliver the one you requested. For clip B, use the supplied DXV3 copy or make your own. To reproduce the conversion in Resolume Alley, open A, choose Convert, select DXV Normal Quality with No Alpha, retain the source dimensions and full duration, then choose Queue. This opaque plate has no transparency to preserve. Store the result beside A on the same drive. [Video conversion with Alley](https://resolume.com/support/en/conversion-with-alley)

DXV gives Resolume an independent frame to decompress on the graphics card. That changes both the decoding work and the number of bytes coming off the drive. For scale, our H.264 plate is 304,227 bytes. The downloadable DXV3 copy, made with FFmpeg at normal quality, occupies 6,530,361 bytes. Both decoded to 180 distinct frames at the same timestamps. Those sizes belong to this particular graphic and these encodes. A cloud of particles or a camera shot gives either encoder a different job. [Resolume’s DXV guide](https://resolume.com/support/en/rendering-to-dxv)

<a href="{{ '/media/editorial/cadence-plate-dxv3.mov' | relative_url }}" download>Download the matching 1280 × 720 DXV3 clip (MOV, 6.5 MB)</a>

In a spare composition, put A and B on the same layer in adjacent clip slots. Set both to ordinary timeline playback at their original speed. Remove effects and transitions for this pass. On a 60 Hz rehearsal screen, a 30 fps composition lets each source frame occupy two refreshes when everything keeps time. Record the actual rate at the final output too. A 30 fps clip delivered to a 50 Hz display needs uneven holds if the chain repeats whole frames at the original speed. Even a perfectly decoded pan can show that rhythm. [Composition frame rate](https://resolume.com/support/en/composition#framerate)

## Compare the cue you intend to play

Play A forward for three loops, then B. Repeat in reverse order so the second clip tested does not always get a warmed-up machine. Now try the gesture that matters in the set. Set a cue near frame 045 on both clips, let the playhead pass 120 and jump back to the cue. Repeat five times per clip. Listen to the music if it helps you judge the cue, but watch the first movement after the landing. A late first frame followed by smooth motion feels different from a pan that lurches throughout.

Enable **Output → Show FPS** and keep one line per run in your notes. Record the file, drive, active layers, cue or forward play, observed FPS range, and where the hitch appeared. Note whether you saw it in the output monitor, on the audience screen, or both. The FPS counter reports Resolume’s rendering rate. It cannot see a duplicate already in the animation or measure a processor sitting after the video output. [Resolume output controls](https://resolume.com/support/en/output-setup#show-fps)

If only A hesitates at the backwards cue across repeated trials, take B into the performance deck and try the cue there. If both struggle only after you bring back a second layer or an effect, remove that one addition and replay the passage. If moving B to a different drive changes the result, repeat the same move with A and keep the output settings fixed. A six-second file will often fit in cache, so use a longer show clip from the suspect drive before drawing conclusions about storage.

Finally run the window shot itself through the comparison. The plate tells you what an even step looks like. The shot tells you whether the audience will notice the cure. A useful rehearsal note can be as short as “Window three, backwards cue, DXV on internal drive, clean with both show layers running.” That gives the next operator a cue they can actually check.
