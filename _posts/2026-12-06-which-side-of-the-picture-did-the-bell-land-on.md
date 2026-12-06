---
layout: post
title: "Which Side of the Picture Did the Bell Land On?"
description: "Send a low bell left and two bright replies right. A six-second stereo file helps a VJ trace the performance mix into an SDI recording while preserving a second pair of room microphones."
date: 2026-12-06 16:12:00 +0300
author: guillaumelauzier
image: "/images/editorial/which-side-of-the-picture-did-the-bell-land-on.jpg"
tags: [hardware, technology, tutorials]
---

A small brass bell rolls across the projected picture and hits the left edge. A second bell, out of view, answers from the right. Swap the two audio cables on the recording feed and the first impact seems to come from empty space. Both meters still move. The audience may hear the movement correctly all night while the archive keeps it backwards.

Give the person checking the recording two sounds they can identify even through one earpiece. In this rehearsal, one low note means performance left and two high notes mean performance right. Two more channels hold a pair of room microphones for the editor who wants the applause after the last picture. Those room feeds are already embedded in the incoming SDI video on channels 3 and 4.

## Put names on the four channels

The example uses a Blackmagic **Mini Converter Audio to SDI 4K**. Feed the show picture to its primary SDI input, then run its embedded SDI output to the recorder. Take two balanced line outputs from the performance mix. Patch left to the converter’s analog input 1 and right to analog input 2. Each quarter-inch balanced analog socket carries one channel. The tip and ring on its TRS plug carry the two legs of that channel, so the stereo pair uses two sockets. [Blackmagic’s connector specifications](https://www.blackmagicdesign.com/products/miniconverters/techspecs/W-CONM-15)

On this model, set switch **8 OFF** for analog input, **7 OFF** for sample-rate conversion to 48 kHz, and **6 and 5 OFF** to select SDI channels 1–4. Put **1 and 2 OFF** so the first two analog inputs replace SDI channels 1 and 2. Put **3 and 4 ON** to disable embedding into those positions and preserve the incoming room pair. The word *disable* on the underside refers to writing new audio into that channel. An empty analog socket with embedding enabled could overwrite something the editor needs. [Converter manual, switches and channel selection](https://documents.blackmagicdesign.com/usermanuals/blackmagicconvertersmanual.pdf#page=68)

## Listen to the order, then listen to the overlap

Play the supplied WAV through the same stereo bus, output patch and two cables that will carry the performance. For soundcheck, route it to the recording feed with the audience system quiet. That lets the room microphones carry a separate, recognizable sound when you check them.

<audio controls preload="none" aria-label="Stereo check. One low note on the left, two high notes on the right, then both patterns together.">
  <source src="{{ '/media/editorial/one-left-two-right.wav' | relative_url }}" type="audio/wav">
</audio>

<a href="{{ '/media/editorial/one-left-two-right.wav' | relative_url }}" download>Download the stereo channel check (six seconds, 48 kHz PCM WAV)</a>

In the first two seconds, a single 330 Hz bell sounds only on the left. In the next two, two shorter 660 Hz bells answer only on the right. The last two seconds repeat both parts together. The file peaks at −18 dBFS on each channel, and the opposite channel contains digital silence during each solo. The analog path may add noise or change the level. Listen for a recognizable copy of the other side’s notes when tracing a suspected routing fault.

## Reopen the take

Set the recorder to keep all four channels. On a HyperDeck Studio, select four PCM channels under **Recorded Audio Channels**. **Monitor Channels** chooses the pair you inspect on the front panel. Record the bells, then leave the deck rolling while the sound operator identifies the incoming room feeds individually. A call of “room left” sent only to upstream channel 3 and “room right” only to 4 will identify those paths even if the room is empty. [HyperDeck Studio manual, Audio menu](https://documents.blackmagicdesign.com/UserManuals/HyperDeckHDManual.pdf?_v=1656918011000#page=19)

Stop the deck and open that take from the recording media. Solo source channels 1 through 4 in order. In Premiere, select the original clip in the Project panel, then choose **Clip → Modify → Audio Channels** to preview each source channel. If the low note is on source 1 but comes from the right speaker on timeline playback, inspect the edit’s channel mapping and monitoring path. If source 2 itself contains the low note, work backwards from the recorder through the converter jacks to the mix outputs. [Adobe’s source channel preview and mapping guide](https://helpx.adobe.com/premiere/desktop/add-audio-effects/advanced-audio-techniques/change-source-audio-channel-mapping.html)

Finally play the overlap on 1–2 in stereo, then listen to 3–4 on their own. Keep that short take with the show and give the editor the four channel names. Months later, the low strike, the two replies and the two room calls can still explain exactly what was patched that night.
