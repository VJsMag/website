---
layout: post
title: "Designing the Knob in Resolume Wire"
description: "Wire’s 2021 launch gave Resolume users a way to build the effects they would later play. The important design decision could be the behaviour of a single exposed control."
date: 2021-06-09 12:00:00 +0200
archive_date_label: "Wire release livestream"
retrospective_written: "2026-12-06"
author: guillaumelauzier
image: "/images/editorial/designing-the-knob-in-resolume-wire.jpg"
tags: [history, technology, tutorials]
---

When Resolume celebrated Wire’s release with a livestream on 9 June 2021, some users had already been playing its results. The launch announcement explained that the Abstract Field source and the Acuarela and Tilt Shift effects had been made in Wire. Opening those constructions gave a familiar effect a second life as something its user could inspect, alter and learn from. [Resolume’s release livestream](https://www.youtube.com/watch?v=dTq2kMNi-Ec) · [The launch announcement](https://resolume.com/blog/20649)

Wire introduced a patching environment for making sources, effects and mixers for Arena and Avenue. The integration arrived with version 7.4. A patch could expose controls that appeared in the performance application. That connection made interface design part of building an effect. The person connecting the operations also decided what the person playing it would be able to reach. [Resolume’s versioned introduction](https://resolume.com/support/en/7.6/wire-introduction)

## Decide what a hand should do

The introductory example passes a texture through a Colorize operation. It is a useful starting point because the incoming image, the operation and its result are easy to distinguish. Once a control is exposed, however, another design question appears. How should the picture change between the bottom and the top of the slider? [The introduction’s example patch](https://resolume.com/support/en/7.6/wire-introduction)

Consider an original study for one control called *Bloom*. It receives a value from zero to one. Let the scale of a small asymmetric shape be `1 + 3 × Bloom`. Let its rotation in degrees be `90 × Bloom × Bloom`. These relationships define a new control study for this article.

At zero, the shape keeps its original size and orientation. Halfway up, it is two and a half times as large and has turned 22.5 degrees. At the top, it reaches four times its size and a quarter turn. The square in the rotation calculation delays most of the turning until the latter part of the control’s travel. A hand moving steadily can therefore produce an image that appears to gather size before committing to the turn.

The cover draws those three positions. The little mark on one arm stays attached to the shape so that rotation remains legible. This is an interface study you can sketch before opening the software. Changing the mathematical relationship changes the gesture available to the performer.

## Keep a useful route back

The launch-era video course treated connections and data flow as basic skills, alongside opening a node’s example patch. Learning how a value travels through a construction makes it easier to decide where to share a control and where to retain an independent adjustment. [Resolume’s June 2021 lesson on nodes](https://www.youtube.com/watch?v=mW48JRidHmY)

In the *Bloom* study, imagine exposing scale and rotation as two sliders first. Play them independently until you find a movement you want to repeat. Then combine them under the single control. Keep the independent version as a reference. If the combined gesture feels hurried near the end, you can return to the separate movements and discover which one needs more room.

A revealing test is to stop at a few unfamiliar positions, then move backwards. Does the image still make sense at 0.3? Can you return from the largest shape without an abrupt change of direction? Those intermediate positions are part of the instrument. A patch that looks good only at its two endpoints leaves very little for a VJ’s hand to explore.

Wire’s editable examples made the construction available alongside the finished look. The next creative decision belonged to the person editing them. How much of that construction should reach the stage as a control, and what should one movement of that control feel like?
