---
layout: post
title: "How Many Windows Did the Drummer Light?"
description: "Two toms and a Roland TM-2 light a building one strike at a time. A two-bar MIDI score helps separate a quiet stroke, a false double and a deliberate flam."
date: 2026-12-06 17:01:00 +0300
author: guillaumelauzier
image: "/images/editorial/how-many-windows-did-the-drummer-light.jpg"
tags: [hardware, technology, tutorials]
---

Give a drummer a building with two dark floors. Every strike on the high tom lights another upstairs window. The low tom lights one downstairs. A loud opening stroke should leave one room occupied. A flam, the small grace stroke that lands just before the main stroke, should leave two. When the drummer takes the sticks off the heads, everyone in the room can count what the system heard.

For this rehearsal, put a Roland RT-30H trigger on each tom and connect them to separate inputs of a TM-2. The RT-30H is a single-trigger model compatible with the module. Label the high tom **A** and connect it to input 1. Put the low tom, **B**, on input 2. In the TM-2’s Trigger Setup choose the appropriate trigger type for each installed head before fine-tuning its response. [Roland’s RT-30H specifications](https://www.roland.com/global/products/rt-30h/) · [TM-2 owner’s manual, pp. 7 and 16](https://static.roland.com/assets/media/pdf/TM-2_eng04_W.pdf#page=16)

## Give the picture a memory

Connect the module’s MIDI OUT to a MIDI interface input at the VJ computer. The TM-2 factory assignments are note 36 on the head of input 1 and note 38 on the head of input 2. Its default MIDI channel is 10. Read the actual messages arriving from each drum in the MIDI monitor before assigning the shortcuts, especially with a borrowed module. Count incoming Note On messages with velocity above zero. A Note Off belongs to the stroke already counted. [Roland’s factory note map](https://support.roland.com/hc/en-us/articles/208760736-TM-2-Factory-default-MIDI-Note-Number-Map) · [TM-2 MIDI settings, p. 14](https://static.roland.com/assets/media/pdf/TM-2_eng04_W.pdf#page=14)

In Resolume, make an upstairs layer with six stills showing zero through five lit windows. Put the downstairs windows on a separate layer with three stills showing zero, one and two. Give the upstairs artwork a transparent background so the lower floor stays visible. Show Layer Transition Controls under **View** to reveal each layer’s **Next Clip** button. Map A to the upstairs button and B to the downstairs one. Start both layers on zero with immediate clip triggering, automatic advancement off and transition times at zero. [Resolume’s layer controls](https://resolume.com/support/layers) · [Resolume MIDI shortcuts and input monitor](https://resolume.com/support/en/midi-shortcuts)

## Play the two bars

| At 96 BPM in 4/4 | Drummer’s part | Expected windows, upstairs / downstairs |
| --- | --- | --- |
| Bar 1, beat 1 | One firm A | 1 / 0 |
| Bar 1, beat 3 | One soft A | 2 / 0 |
| Bar 2, beat 1 | B alone | 2 / 1 |
| Bar 2, beat 3 | A flam, grace stroke just before the beat | 4 / 1 |
| Bar 2, beat 4 | A and B together | 5 / 2 |

The reference MIDI file contains those seven intended attacks on channel 10. Its grace note leads the accent by 31.25 milliseconds, a chosen spacing for the file. Let the drummer play their natural flam. To check the visual setup independently, send the file from a sequencer to a MIDI input enabled in Resolume. Reset both rows before each pass. The worksheet leaves the observed counts empty for your venue. <a href="{{ '/media/editorial/tm2-two-floor-score.mid' | relative_url }}" download>Download the MIDI reference</a> · <a href="{{ '/media/editorial/tm2-two-floor-observations.csv' | relative_url }}" download>Download the rehearsal worksheet (CSV)</a>

## Follow the extra window back to the head

If the reference advances both floors correctly, switch back to the drums. Ask for one clean A stroke with the stick lifted clear. Two 36s in the incoming monitor suggest retriggering on the same head. A drumhead can send an irregular signal as it decays. Increase **RetrgCancel** on A a little at a time. After each change, play the flam again. A setting that removes both the unwanted double and the grace stroke has cost the player a note. [TM-2 trigger adjustments, p. 17](https://static.roland.com/assets/media/pdf/TM-2_eng04_W.pdf#page=17)

A different number changes the diagnosis. If the B-only hit also produces a 36, vibration may be reaching A through a shared stand. Adjust **XtlkCancel** on A, the input that fired uninvited. Replay the simultaneous hit because too much cancellation can suppress a genuine partner stroke. For the soft tap, check **Threshold** against normal stage vibration and the quietest stroke the drummer wants to use. A missing window with the correct note already present in the monitor calls for a look at the receiving shortcut. [Roland’s threshold and crosstalk settings, pp. 16–17](https://static.roland.com/assets/media/pdf/TM-2_eng04_W.pdf#page=16)

At 25 frames per second a video frame lasts 40 milliseconds. Two close strokes can arrive between successive frames. Ask the audience to count the rooms that stayed lit. The building can remember a gesture too quick for the screen to show twice.
