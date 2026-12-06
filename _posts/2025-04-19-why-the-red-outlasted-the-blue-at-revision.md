---
layout: post
title: "Why the Red Outlasted the Blue at Revision"
description: "In NuSan’s winning live shader, three small numbers give an old pixel three different lifetimes. The final source file reveals a visual cue that is easy to miss in the competition results."
date: 2025-04-19 17:00:00 +0200
archive_date_label: "Revision Shader Showdown final, Saarbrücken"
retrospective_written: "2026-12-07"
author: guillaumelauzier
image: "/images/editorial/why-the-red-outlasted-the-blue-at-revision.jpg"
image_alt: "Three curves trace a pixel through six feedback passes. The red value declines gradually, green halves each pass and blue falls fastest."
image_caption: "Calculated values for an isolated white pixel using the three feedback multipliers in NuSan’s final shader. The model adds no fresh marks."
tags: [history, "live coding", technology]
---

A mark can change colour after the performer has finished drawing it. Near the bottom of NuSan’s winning program from Revision 2025 are three numbers that make this happen. The shader takes the previous picture, keeps nine tenths of its red, half of its green and three tenths of its blue, and mixes that result into the new frame. A white mark left alone begins turning warm on the very next pass. The person at the keyboard can already be working on something else. [NuSan’s archived final shader](https://livecode.demozoo.org/shader_file_sources/2025_04_18_shader_showdown_revision_2025/final/NuSan_final.glsl)

The Shader Showdown final was scheduled for 5 p.m. on Saturday, 19 April 2025, at Revision in Saarbrücken. NuSan, Peregrine and Superogue had 25 minutes to write graphics live as a DJ played. The audience could follow the editing on the big screen. H0ffman played the final, with ps and Flopine on commentary. NuSan finished on 941 points, 18 ahead of Superogue. The score tells you who won. The source file lets you investigate a choice the audience could see. [Revision’s timetable](https://archive.revision-party.net/2025/timetable/) · [The organisers’ recording and rules](https://www.youtube.com/watch?v=Rk9f4GUuXGk) · [Demozoo’s round-by-round credits, results and files](https://livecode.demozoo.org/event/2025_04_18_shader_showdown_revision_2025.html)

## Two jobs for a pixel

A shader is a small program that the graphics processor runs to make an image. In NuSan’s final file, one part builds short lines. It projects points onto a flat picture, walks along the segment between a pair of points and adds to a counter at each location it visits. Elsewhere the program reads a count back and uses it to supply fresh colour. Several visits to the same place can make a stronger mark there. One input to the movement comes from an accumulated low-frequency part of the music signal. A longer passage of bass can keep advancing that input across successive frames.

Then comes the look into the previous picture. The program reads the colour at the same screen position and applies the three different multipliers. A line can move elsewhere while its earlier position still contributes to the picture. If that position is struck again, fresh light arrives on top of the remainder. This is a useful distinction for a VJ watching a busy patch. It can be bright because something arrived just now, because earlier strokes passed there repeatedly, or both. [The final source, from the line routine through the colour output](https://livecode.demozoo.org/shader_file_sources/2025_04_18_shader_showdown_revision_2025/final/NuSan_final.glsl)

## Follow one white mark

Imagine one pixel beginning at full red, green and blue. For this example, let no new line cross it. After one return its component values are 90%, 50% and 30% of their starting levels. After three returns they are **72.9% red, 12.5% green and 2.7% blue**. The green is still present, although the newest and oldest parts of a moving line would now be easy to tell apart. These percentages describe the calculation. The actual picture also depends on what gets drawn there and how the screen displays the result.

A rehearsal can isolate the decision with an ordinary white dot moving across black. Give the saved frame the same multiplier in all three channels and send the dot across once. The trail can tell you where the dot has been, but it keeps the same hue. Make a second pass with NuSan’s three values. Pause the dot at one end and watch the space it has just left. The fading tail now carries a colour change as well as a loss of brightness. For a final pass, send the dot back through the trail before it has cleared. The meeting of a fresh white mark and its older red trace is a cue a musician can play against. It comes from the few frames the picture remembers.
