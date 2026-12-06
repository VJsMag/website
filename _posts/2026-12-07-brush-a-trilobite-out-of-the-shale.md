---
layout: post
title: "Brush a Trilobite Out of the Shale"
description: "Reveal a fossil on screen with a wire brush and a biscuit-tin lid. A clamp-on contact microphone gives the performer control of how long the impression lasts."
date: 2026-12-07 00:04:00 +0300
author: guillaumelauzier
image: "/images/editorial/brush-a-trilobite-out-of-the-shale.jpg"
image_alt: "A wire brush sweeps a metal lid with a pickup clamped to its edge. A segmented, ochre trilobite appears on a slab of grey shale. A timing diagram shows one long sweep, two short sweeps and two rings with different decays."
image_caption: "The three sweeps and two rings in the rehearsal file. The trace shows their timing and omits the continuous low tone."
tags: [hardware, technology, tutorials]
asset:
  title: "Trilobite on shale"
  inline_heading: "Trilobite on shale"
  meta: "Two full-HD PNGs, an eight-second mono WAV and a rehearsal score."
  file: "/media/editorial/brush-fossil-rehearsal.zip"
  download_label: "Download the rehearsal kit (ZIP)"
jump_links:
  - { label: "Mount the pickup", href: "#give-the-lid-its-own-channel" }
  - { label: "Rehearse the gap", href: "#listen-for-the-gap" }
---

A narrator holds up a grey stone and asks the audience to find the animal. Behind her, a slab of shale fills the screen. A percussionist draws a wire brush across a biscuit-tin lid and an ochre trilobite appears, its ribs separated by fine dark grooves. A harder sweep makes the outline easier to see. The other hand settles flat on the lid. The animal slips back into the stone.

The rehearsal kit has two pictures. One is bare shale. The other is a drawing of a fossil on a transparent background. They sit perfectly still. Give a player control of the drawing's brightness and the room can spend a whole phrase discovering a single object. The first time through, ask someone in the back row which end they think is the head.

{% include vj/asset.html mode="inline" %}

## Give the lid its own channel

Take the lid off the tin and set it across three small felt pads on a table. Leave room for a hand to damp the metal. With a Zeppelin Design Labs Cortado MkIII, hold the flat sensing face against the lid near one edge and secure it with a spring clamp. Leave the clamp clear of the tabletop. Make a loose curve in the sensor cable, then anchor the spare length to the stand. A cable brushing a table leg gives the picture a second, uncredited performer. [Cortado MkIII owner's guide, pages 5–8](https://cdn.shopify.com/s/files/1/0833/3731/4563/files/zeppelin-cortado-mkiii-owners-guide.pdf?v=1785759806#page=5)

With monitoring down, connect the Cortado preamp by XLR to a microphone input on the audio interface. Enable 48 V phantom power for the Cortado. Ask for the strongest planned sweep and bring up the input gain, leaving room below clipping. Keep the pickup out of the house mix for this exercise. The performer can play it as quietly as the scene requires. [Zeppelin's wiring and power specifications](https://zeppelindesignlabs.com/products/cortado-mkiii-contact-microphone)

## Find the bristles in the band

Start a 1920 × 1080 composition in Resolume. Put `shale.png` on the bottom layer and `trilobite.png` immediately above it. Trigger both stills. Use Alpha blending on the fossil layer and move its video opacity by hand. At zero you should see only stone. At full opacity the outline and the fine ribs should both be legible. [Resolume's layer controls](https://resolume.com/support/en/layers)

In **Preferences → Audio**, choose the interface and select the pickup's channel for **External Audio FFT Input**. At the fossil layer’s video opacity control, choose **External FFT** and the direct, rising response. FFT analysis splits the incoming vibration into frequency bands. While the performer sweeps, open the analysis controls and narrow the frequency range around a patch of spectrum that consistently rises. Then have the band play the passage with the brush held in the air. Look for a range that stays quiet through that passage and still catches a light sweep. [Audio input preferences](https://resolume.com/support/en/preferences) · [Resolume's FFT controls](https://resolume.com/support/en/parameter-animation)

Ask somebody to step beside the table. If the fossil appears on the footstep, try the same step with the lid on another support. If only a cable tug makes the ribs flicker, fix the cable at the stand. If the performer has to lean hard to get anything, try another pickup position before turning up FFT Gain. Gain also brings the unwanted movement closer to the screen. Mark the chosen clamp position with a small piece of tape.

## Listen for the gap

The kit's eight-second WAV lets two operators rehearse the same phrase. In a copy of the composition, play it on an audio-only layer through a headphone output and select **Composition FFT** on the fossil opacity. Leave the WAV as the only audio in that composition. A continuous 96 Hz tone stands in for vibration coming through the support. Set the analysis band around the synthetic brush, approximately 1.2–2.4 kHz. Find the actual lid's band again when you return to **External FFT**. [Resolume's composition audio analysis](https://resolume.com/support/en/parameter-animation)

A long stroke starts at 1.50 seconds. Two short strokes follow at 4.00 and 4.60, with a quarter-second gap between the first release and the next entrance. Adjust **Fall**, the rate at which the visual control returns from a peak, until someone watching can see bare stone between the two impressions. The last two sounds begin at 5.50 and 6.70 seconds. They share a pitch and an initial level, but the second dies away much faster. Can the observer tell which ring stands in for a palm stopping the lid?

Repeat the phrase onstage. First let the metal ring. Then damp it with a palm after the same stroke. Watch the selected band as well as the screen. If the band dies under the palm while the ribs remain visible, shorten the visual decay. If both hang on, try damping a different part of the lid. On the final pass, ask the narrator to trace the animal's central ridge in the air. The brush player has to judge how long to keep the ridges visible. When the narrator reaches the tail, lay a palm across the lid. Give the audience a moment with the bare stone before asking where the animal was.
