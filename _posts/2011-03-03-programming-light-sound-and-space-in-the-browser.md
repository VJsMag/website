---
layout: post
title: "Programming Light, Sound and Space in the Browser"
description: "WebGL turned the browser into a potential visual instrument. Its 2011 release separated the distribution of a scene from the distribution of a finished film."
date: 2011-03-03 12:00:00 +0000
archive_date_label: "WebGL 1.0 specification released"
retrospective_written: "2026-12-08"
author: guillaumelauzier
image: "/images/editorial/programming-light-sound-and-space-in-the-browser.svg"
image_alt: "A source scene and control values flow through a GPU shader to a display, with a separate rendered fallback."
image_caption: "Original conceptual diagram for this retrospective; not a historical photograph."
tags: ["history","creative coding","audiovisual art","software"]
---

On 3 March 2011 at the Game Developers Conference, Khronos announced the final WebGL 1.0 specification. The new interface brought hardware-accelerated graphics to supporting browsers through JavaScript without requiring a browser plug-in. Built on OpenGL ES 2.0, it made an important difference to the distribution of visual work: a web address could deliver instructions for generating a picture rather than just a stream of finished pictures. [Khronos release announcement](https://www.khronos.org/news/press/khronos-releases-final-webgl-1.0-specification).

## An instrument rather than a clip

A video loop has a media clock and a sequence of fixed frames. A real-time scene can evaluate the position of a shape at time t, accept an operator's input and render the result. A shader uniform might hold the colour of a light, while another parameter controls the width of a line. In a performance, the artist can change those values without editing the original source material.

This distinction is especially useful for the audiovisual practice represented in a directory such as [VJsTV](https://vjstv.com). A recording is a valuable document, but it cannot reveal every choice that was available to its performer. A patch, a control map and a short rehearsal recording together can explain how the work was played.

## A frame is a deadline

A nominal 60 Hz output provides about 16.67 milliseconds per display interval. That interval must accommodate more than a shader: application logic, submission of rendering work, presentation and other activity compete for time. Heavy textures, expensive fragment operations and browser scheduling can make the same scene behave differently on two computers. A browser API is not a guarantee of deterministic playback.

Try three versions of a simple scene: a rendered loop, a real-time line with a colour control, and a real-time line that also reacts to a local audio envelope. Keep the visual composition similar. Measure frame intervals, test the target resolution and compare how easily you can return to the original image after changing a control.

Disconnect the network after loading the scene and try again. Package required assets locally. Keep a rendered fallback that can be displayed without the interactive renderer. An operator should know how to switch to it without improvising a recovery under show conditions.

The historical significance of WebGL is not that every browser became a reliable stage server overnight. It is that the medium could carry an executable artwork, and a performer could treat the arriving image as something still open to composition.

*Editorial disclosure: VJsTV is a related project in the author's publication ecosystem. The historical account is sourced independently; the rehearsal is a proposed exercise.*
