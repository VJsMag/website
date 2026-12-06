---
layout: post
title: "When the Porthole Turns into an Oval"
description: "An anamorphic lens puts a brass porthole, a key and a star in one camera feed. A round window tells the VJ if the squeeze is right. The key and star tell them which part of the story the audience gets."
date: 2026-12-07 00:08:00 +0300
author: guillaumelauzier
image: "/images/editorial/when-the-porthole-turns-into-an-oval.jpg"
image_alt: "A brass porthole frames the sea. Two output frames show the same round window, first with a key and star at its sides, then enlarged with both objects cropped away."
image_caption: "The two frames at right come from the downloadable references. Watch the shape of the brass ring and what happens to the key at its left."
tags: [hardware, technology, tutorials]
jump_links:
  - label: "Trace the signal"
    href: "#follow-the-circle-to-the-audience"
  - label: "Check the framing"
    href: "#give-the-key-a-reason-to-stay-in-frame"
asset:
  title: "Squeezed porthole input"
  file: "/media/editorial/porthole-input.png"
  inline_heading: "Try the input"
  meta: "A 1920 × 1080 square-pixel PNG with a deliberately narrow porthole. Two finished reference frames are linked in the story."
  download_label: "Download the input (PNG)"
  home_label: "Download the porthole test"
---

A musician slides a key across a table towards a brass porthole. The key pulls a thread. From the far side of the table a paper star slides down the thread into the painted sea behind the glass. Show the whole table and the audience can see who caused the accident. Cut tight on the water as the hand releases the key. When the star slides into view from above, it looks more like bad weather. Both shots can come from one locked camera. In either shot the brass rim ought to be round.

That rim earns its place at soundcheck. A SIRUI 50 mm F1.8 1.33× anamorphic lens takes in a wider horizontal field and squeezes it into the camera frame. Choose a body and mount that suit the lens and set up a 16:9 feed. With the raw feed displayed at ordinary square-pixel proportions, the brass ring looks tall and narrow. Opening the picture out horizontally restores its shape. SIRUI describes the result on a 16:9 frame as approximately 2.4:1. [SIRUI 50 mm anamorphic lens specifications](https://www.siruiusa.com/index/optical/anamorphiclens.html)

## Follow the circle to the audience

Stand a round hoop upright, square to the camera, in the plane where the musician will move the key. A tilted hoop already looks oval to the lens. Mark the camera and table positions once the face of the hoop is straight. Send the camera feed to the VJ input and monitor it on a second feed if one is available. An Atomos Shinobi II offers a 1.33× de-squeeze for its own display. Switch that view on to give the camera operator a round reference while composing. Then walk over to the screen showing the VJ’s *program output*. Someone can have a perfectly round hoop at the camera and a tall one out front. [Atomos Shinobi II monitoring specifications](https://www.atomos.com/tech-specs/shinobi-ii/) · [Atomos guide to anamorphic de-squeeze](https://support.atomos.com/hc/en-us/articles/5457657932303-Monitoring-Features-Frame-Guides-Safe-Areas-Anamorphic-De-Squeeze)

Bring the camera layer up alone. If the hoop is narrow there, expand its width by the lens factor while holding its height steady. If it is already round, leave its proportions alone. Applying the same expansion twice turns the hoop into a wide oval. Now add an ordinary square-pixel title on a different layer. The letter O in the title should keep its original proportions when you switch the camera correction on and off. If it stretches with the hoop, move the correction upstream of the title.

{% include vj/asset.html mode="inline" %}

## Give the key a reason to stay in frame

The downloadable input lets a second operator rehearse the mixer cue before the camera arrives. Load the PNG straight into the camera layer as a temporary source. Its drawn porthole measures **300 pixels wide by 400 high**. The drawing uses an exact factor of four-thirds so the two reference frames have whole-pixel dimensions. It is a signal-path test. Use the physical hoop to check the actual lens at the working distance.

For the first cue, widen the source to 2560 × 1080, then scale that entire picture uniformly into a 1920 × 1080 output. The active image becomes **1920 × 810** with 135 black rows above and below. The ring measures 300 × 300. Look for the turquoise key at the left edge and the pink star at the right. Leave both in view long enough for the musician’s hand to draw a connection between them. [Full-width reference frame (PNG)]({{ '/media/editorial/porthole-fit.png' | relative_url }})

For the second cue, start from the same 2560 × 1080 correction. Keep its height and take the middle 1920 pixels. That removes 320 pixels from each side. The ring now measures 400 × 400, and the two edge props disappear. Cut to this framing when the hand releases the key. Let the star enter the close shot and settle on the painted waves. Save the two framings as separate cues and toggle between them while the musician rehearses. [Centre-crop reference frame (PNG)]({{ '/media/editorial/porthole-fill.png' | relative_url }})

Finish with ten seconds recorded from the program output. Freeze one frame on either side of the cut. In the wide shot you should be able to point to the key, the star and a round window. In the close shot you should be able to point to a larger round window and say exactly when the key went away. That gives the musician a cue they can play to, even from a place where they can’t see the screen.
