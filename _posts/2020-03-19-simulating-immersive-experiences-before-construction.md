---
layout: post
title: "Simulating Immersive Experiences Before Construction"
description: "Neural radiance fields made novel-view synthesis a new tool for inspecting spaces. The distinction between visual plausibility and engineering validity matters to scenography."
date: 2020-03-19 12:00:00 +0000
archive_date_label: "NeRF paper first submitted"
retrospective_written: "2026-12-08"
author: guillaumelauzier
image: "/images/editorial/simulating-immersive-experiences-before-construction.svg"
image_alt: "Calibrated reference views feed a neural scene and novel view; engineering verification remains a separate step."
image_caption: "Original conceptual diagram for this retrospective; not a historical photograph."
tags: ["history","scenography","spatial computing","digital twins","artificial intelligence"]
---

On 19 March 2020, Ben Mildenhall and colleagues submitted *NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis*. The method learns a continuous representation that estimates density and view-dependent colour from observations of a scene, then renders new views by sampling along camera rays. Given images with known camera poses, it can synthesize viewpoints that were not supplied as original photographs. [Original paper and submission record](https://arxiv.org/abs/2003.08934).

For scenography, the relevance is not simply the ability to produce a more convincing picture. It is the possibility of examining an environment from several positions before choosing where the experience should begin.

## The audience does not stand at the concept camera

Imagine a circular installation whose hero rendering shows a projected object perfectly centred between two arches. A viewer arriving from a side entrance sees the supports overlap and loses the first visual cue. A designer needs to consider that approach, a seated viewpoint and the route out of the installation, not only the camera angle chosen for a presentation.

A neural representation of a captured prototype can help explore the visual consequences of viewpoint changes. It is not automatically a measured building information model, an acoustic simulator or a structural analysis. Attractive views do not establish the dimensions of a concealed bracket, the permissible load on a truss, the required exit clearance or the luminance at a particular seat.

## Two models, two kinds of evidence

Maintain a measured geometric model for dimensions and clearances. Keep a visual representation for atmosphere, appearance and review. Label their coordinate systems, units, source measurements and versions. Where they disagree, log the discrepancy rather than silently substituting a plausible-looking result for a verified one.

A practical study can begin with a small cardboard stage model. Capture photographs from measured viewpoints, reserve several views as a test set and create a reconstruction or use a conventional 3D model. Compare predicted views against the reserved photographs. Identify errors around occlusion edges, reflections and areas the cameras did not observe. Record the positions where a projected motif becomes hidden.

Add engineering review as a separate task. Validate sightlines with measured geometry; verify material and rigging assumptions with qualified specialists. Test access and emergency routes against the actual venue requirements. No generated visual should be treated as construction authorization.

The research direction connects to [Scenographist](https://scenographist.com): the design of experiences requires a chain of evidence connecting a spatial idea, a reviewable prototype and a buildable specification. A neural scene can improve one link in that chain without replacing the others.

*Editorial disclosure: Scenographist is a related project in the author's ecosystem. The prototype exercise is proposed and is not a report of a tested construction workflow.*
