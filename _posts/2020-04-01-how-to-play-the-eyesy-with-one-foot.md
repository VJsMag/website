---
layout: post
title: "How to Play the EYESY With One Foot"
description: "A guitarist’s question on the second day of the EYESY campaign led to a practical stage trick. Two footswitches can give the same guitar phrase two very different lives on screen."
date: 2020-04-01 12:00:00 -0400
archive_date_label: "Maker’s footswitch Q&A"
retrospective_written: "2026-12-05"
author: guillaumelauzier
image: "/images/editorial/how-to-play-the-eyesy-with-one-foot.jpg"
tags: [hardware, "video synthesis"]
---

On 1 April 2020, a guitarist posted a question for Critter & Guitari. They already used the company’s ETC video synthesizer onstage and changed scenes with a footswitch because both hands were busy playing. Could the newly announced EYESY do the same? Critter & Guitari replied the same day. The new instrument had dropped the dedicated footswitch jack. A MIDI foot controller could take over by sending a Program Change message to select a scene. [The original exchange](https://forum.critterandguitari.com/t/new-video-synthesizer-eyesy/5780) · [The previous day’s EYESY announcement film](https://www.youtube.com/watch?v=xIxchxVhVI0)

There’s a good reason to give a guitarist that switch. Ask someone at the video desk to catch the last chord of a song and they may watch the picking hand for a cue. The guitarist already knows whether the last chord will ring for two bars or get cut short after one. With a switch at their feet, they can decide how long the *image* of that chord should last, too.

## Give one drawing two endings

For a rehearsal on the original EYESY running OS 2, send the guitar from a spare mixer output to the quarter-inch audio input. Put the HDMI output on a monitor. Connect a MIDI foot controller, using a Type A adapter if you’re coming from a five-pin MIDI output into the EYESY’s TRS MIDI jack. Set the controller and EYESY to the same MIDI channel. The audio cable carries the performance. The MIDI cable carries the decision about when to change the picture. [Critter & Guitari’s OS 2 connections and controls](https://docs.critterandguitari.com/EYESY/ey_os_2/#24-the-rear-panel)

Pick a scope mode that draws a thin line against a plain field. With **Persist** switched off, play a low note and damp it with the heel of the picking hand. Each fresh video frame clears the previous drawing, so the display follows the attack and the decay. Press and release **Scene Save**, the button with the floppy-disk icon. Now turn Persist on, leave the five knobs where they are, and save a second scene. The second version lets the line draw across the marks left by earlier frames. As the note dies away, its broadest excursions can still be seen. [The OS 2 guide to saving scenes and clearing frames](https://docs.critterandguitari.com/EYESY/ey_os_2/#21-system-controls)

Assign one footswitch to the Program Change for each saved scene. Play a short phrase with the first scene selected, then step on the second switch just before you strike the final chord. Wait until you can hear your fingertips leaving the strings. Step back on the first switch. The marks can hang through a rest and disappear on a silent beat of your choosing. Try it again with the return one beat earlier. The notes are identical. The length of the rest can feel quite different. [The OS 2 MIDI implementation](https://docs.critterandguitari.com/EYESY/ey_os_2/#program-change-messages)

With a single programmable switch, OS 2 offers a shortcut. A MIDI Note On for note number 127 toggles Persist each time you press it. The two-scene version lets you select a known ending even if you missed the previous cue. [The OS 2 note-message table](https://docs.critterandguitari.com/EYESY/ey_os_2/#note-messages)

If either scene switch calls up an entirely different drawing, check that the two scenes were saved. With an empty scene list, Program Change selects modes. There’s also a reason to leave the knobs alone between soundcheck and the show. Recalling a scene restores the five stored values, even if a physical knob points elsewhere. The first twist takes over at the knob’s actual position. For this particular cue, the interesting control is already on the floor.
