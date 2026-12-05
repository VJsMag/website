---
layout: post
title: "Cropping a Desktop Before It Reaches the Stage"
description: "AJA’s 2015 ROI-HDMI release separated the computer desktop from the picture sent to an SDI system. The useful decisions happen at the crop boundary and in the scaling that follows it."
date: 2015-10-28 12:00:00 -0700
archive_date_label: "ROI-HDMI shipping announcement"
retrospective_written: "2026-12-06"
author: guillaumelauzier
image: "/images/editorial/cropping-a-desktop-before-it-reaches-the-stage.jpg"
tags: [history, hardware, technology]
---

A computer display can hold several pictures at once: a moving image, the controls around it, a timeline and a preview. The stage may need just one rectangle from that arrangement. Choosing it is a compositional decision with a technical consequence. Everything inside the selected boundary becomes part of the outgoing picture.

On **28 October 2015**, AJA [announced that its ROI-HDMI converter was shipping](https://www.aja.com/news/story/1468-new-aja-mini-converters-released). The device could select a region within an incoming HDMI computer signal, scale that region and deliver it as SDI video. AJA had [introduced it at IBC that September](https://www.aja.com/news/story/1462-aja-debuts-new-mini-converters-at-ibc-2015), describing Mini-Config software for interactive region selection and control of the output scaling.

For a VJ receiving material from another computer, this supplies a useful place to define the handoff. The operator of that computer can work with one arrangement of windows while the receiving video system takes a deliberately chosen portion of its output.

## Decide where the picture begins

The later [ROI Series manual, version 1.5r1](https://www.aja.com/assets/support/files/6772/en/AJA_ROI-Series_v1.5r1.pdf), documents a variable region using horizontal and vertical coordinates plus width and height. It also describes fixed-aspect selections. These controls make the crop reproducible: the handoff can be written as a rectangle in the incoming raster.

That rectangle has a position in a video signal. If an application window moves underneath a fixed crop, the selected pixels change. A menu crossing the boundary can become part of the picture. A useful rehearsal therefore includes the movements the computer operator will actually make while performing, with somebody watching the receiving output.

Put a visible border around the intended image during setup. Check all four corners at the destination, then remove the border for the performance. This makes a missing edge easier to describe than a vague complaint that the picture seems slightly wrong.

The later manual also documents **Auto Bypass Mode**, enabled by default. An input-format change bypasses video processing until the original format returns. Include a display-mode change in setup tests and inspect the resulting SDI picture. [AJA’s description of Auto Bypass Mode](https://www.aja.com/assets/support/files/6772/en/AJA_ROI-Series_v1.5r1.pdf)

## Give the selected rectangle an output shape

Consider a **1280 × 800** selection going into a **1920 × 1080** output. These are illustrative square-pixel dimensions. The selection has a 16:10 shape, while the output is 16:9. There is no single uniform enlargement that both preserves every edge and fills the output.

To keep the whole selection in proportion, scale its height from 800 to 1080, a factor of **1.35**. Its width becomes **1728**. Centre that picture and the remaining 192 pixels divide into **96 pixels of matte on each side**. A circle remains circular.

Stretching the selection across the entire output uses different factors: **1.5 horizontally** and **1.35 vertically**. The circle becomes wider than it is tall. Filling the output while retaining proportions instead requires cropping some image from the top and bottom. The right choice depends on what the composition can afford to lose or leave empty.

[Download the original 1280 × 800 geometry study card](/media/editorial/roi-1280x800-study-card.png). Its circle, grid and corner marks make those choices visible. The cover shows the full-selection and stretched cases, calculated from these dimensions. This is a geometric exercise, independent of a particular converter preset.

## Check the processed output

The manual distinguishes the ROI-HDMI’s **HDMI pass-through** from its **processed SDI output**. The former preserves the incoming desktop for monitoring and selection. The latter carries the crop and scaling. Confirm the result on the output that will feed the show. [AJA’s connection and processing diagrams](https://www.aja.com/assets/support/files/6772/en/AJA_ROI-Series_v1.5r1.pdf)

Record the incoming resolution, crop coordinates and output format together. Those three descriptions let the next operator reconstruct the handoff. They also keep the artistic decision visible: which part of the source becomes the picture, and what happens to its shape on the way to the stage.
