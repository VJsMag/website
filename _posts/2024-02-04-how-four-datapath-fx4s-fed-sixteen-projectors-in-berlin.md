---
layout: post
title: "How Four Datapath Fx4s Fed Sixteen Projectors in Berlin"
description: "In Oceanic Refractions, Pacific elders’ voices filled a room wrapped in moving pictures. One media server had to reach sixteen projectors. The distinction between shaping an image and deciding where its pixels go mattered all the way to the ceiling."
date: 2024-02-04 12:00:00 +0100
archive_date_label: "Berlin exhibition closing"
retrospective_written: "2026-12-05"
author: guillaumelauzier
image: "/images/editorial/how-four-datapath-fx4s-fed-sixteen-projectors-in-berlin.jpg"
tags: [hardware, "projection mapping"]
---

At Berlin’s silent green, an audience could listen to a field recording from a Fijian reef while sitting inside two rings of projected images, one above the other. An eight-sided dome carried the picture overhead. *Oceanic Refractions*, led by AM Kanngieser and Mere Nailatikau, brought together testimony from elders in Fiji, Kiribati and Papua New Guinea with work by sound artist KMRU and filmmakers Laisiasa Dave Lavaki and Tumeli Tuqota. Its Berlin festival run ended on 4 February 2024. [CTM’s programme, artist credits and dates](https://www.ctm-festival.de/festival-2024/programme/exhibition/oceanic-refractions)

FrameWorks’ Olan Clarke specified eight Panasonic PT-RZ970 projectors for the cylindrical screens and eight PT-DZ780s for the dome. A single Screenberry media server handled playback and projection calibration. Between that machine and the projectors sat four Datapath Fx4 controllers, each feeding four destinations. The media server had already done the work of fitting a picture to a curved surface. The Fx4s gave each projector its allotted pixels. [Screenberry’s account of the build](https://screenberry.com/case-studies/oceanic-refractions-immersive-experience) · [Datapath’s account of the signal routing](https://www.datapath.co.uk/datapath-fx4-blends-power-and-performance-at-stunning-360-experience/)

## A canvas you can check by eye

You can see what one Fx4 does on a much smaller rig. Take a 3840 × 2160 source from a playback computer over DisplayPort. In Datapath’s Wall Designer, assign rectangles within that source to the numbered outputs. The controller can crop, scale and rotate each selection. The HDMI-output model provides four HDMI monitor connections. The DisplayPort-output model provides four DisplayPort monitor connections. [Fx4 user guide, overview and connections](https://www.datapathdocuments.co.uk/wp-content/uploads/Fx4_User_Guide_EN.pdf#page=13)

Try three audience screens and a fourth at the operator’s position. Number pixels from zero at the top left. Give output 1 a 1920 × 1080 rectangle starting at (0, 0). Give output 2 the same size starting at (0, 1080). Those two landscape screens now receive the top and bottom halves of the left side. For output 3, take a 1080 × 1920 slice starting at (1920, 120). Its shape matches a portrait panel. If the panel has been physically turned clockwise, rotate its picture the opposite way in the output mapping so the audience can read it upright.

Give output 4 the whole source, scaled down to a 1920 × 1080 monitor. That choice gives the operator a view of where a cue is going next. The spare strip on the right of the source is now visible backstage and nowhere else. A performer could watch a bright dot enter that strip on the monitor while the audience sees it disappear. [Datapath on independent output regions and whole-source downscaling](https://www.datapath.co.uk/datapath-fx4-display-wall-controller/)

The downloadable test frame has a numeral and an upward arrow inside each audience rectangle. Play it at its native 3840 × 2160 resolution with the three crops above. If a clear, upright 2 appears on the screen marked 1 on your plan, inspect the output assignment and cable labels. If 3 reaches the right panel but its arrow points sideways, inspect rotation. One still frame lets the person at the rack and the person in the audience describe exactly what they see. [Download the VJs Mag Fx4 test frame (3840 × 2160 PNG)]({{ '/media/editorial/fx4-output-check.png' | relative_url }})
