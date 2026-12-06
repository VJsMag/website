---
layout: post
title: "Leave the Umbrella Open After the Rain"
description: "A Foley performer has both hands on a rainstick. Two footswitches let them decide when the rain stops and how long a figure at a bus stop waits before putting away an umbrella."
date: 2026-12-07 00:02:00 +0300
author: guillaumelauzier
image: "/images/editorial/leave-the-umbrella-open-after-the-rain.jpg"
image_alt: "A figure holds an orange umbrella in blue rain. Two timing traces show the umbrella opening first and staying up after the rain stops."
image_caption: "The first and last cue belong to the umbrella. The performer can stretch the rain anywhere between them."
tags: [hardware, technology, tutorials]
jump_links:
  - label: "Pedal settings"
    href: "#put-the-memory-in-the-right-pedal"
  - label: "Rehearsal"
    href: "#listen-for-the-last-grain"
asset:
  title: "Bus stop rehearsal kit"
  inline_heading: "Play the bus stop cue"
  meta: "Three 960 × 540 PNG layers and a cue sheet (CSV)."
  file: "/media/editorial/bus-stop-footswitch-rehearsal.zip"
  download_label: "Download rehearsal kit (ZIP)"
---

There is one passenger at the bus stop. They put up an umbrella a little too early. Rain arrives, passes, and the passenger waits under a dry canopy. The laugh, if there is one, comes in that last wait. Give the Foley performer a rainstick and let them decide how long the passenger takes to notice.

Both hands will be busy turning the instrument. Put two momentary footswitches beside the performer's chair. The left foot holds the rain in the picture. A tap of the right foot opens the umbrella, and a second tap puts it away. Both switches spring back when released. Only one of their pictures should disappear when a shoe comes up.

## Put the memory in the right pedal

The MIDI Solutions Dual Footswitch Controller accepts two switch contacts on one quarter-inch TRS jack. Use a compatible momentary dual pedal. Connect the output of a compatible MIDI interface to the controller's MIDI IN, which supplies its power. Run the controller's MIDI OUT back to the interface's MIDI input. Set the controller's Echo off for this dedicated circuit. If you use automatic polarity detection, keep both feet off the switches at power-up. [MIDI Solutions operating instructions, pp. 3–4](https://midisolutions.com/MIDI%20Solutions%20Dual%20Footswitch%20Controller.pdf#page=3)

In MIDI Solutions Programming Tools, assign both inputs to send a Control Change (CC) with value 127 on depression and 0 on release. Give each a different controller number on the same channel. For this score, use channel 1, CC20 for rain and CC21 for umbrella. Set **Toggle off** for the rain input and **Toggle on** for the umbrella input. With Toggle on, successive presses execute the two programmed operations in turn. The physical release sends nothing. Leave timed releases and waiting for the next bar disabled. [Dual Footswitch Controller, Control Change and Toggle settings](https://midisolutions.com/proddfs.htm)

## Build a picture you can read with the sound down

Unpack the rehearsal kit. In a 16:9 Resolume composition, place the bus stop still on the bottom layer, the transparent umbrella above it and the transparent sheet of rain on top. Launch all three stills. Keep the street fully visible and set the other two layer opacities to zero. The rain is a drawing of slanted strokes. Its stillness makes the instant it leaves the picture easy to see.

{% include vj/asset.html mode="inline" %}

Enable the interface's MIDI input in Preferences and open its MIDI monitor. In **Shortcuts → Edit MIDI**, assign CC20 to the rain layer's video opacity and CC21 to the umbrella layer's video opacity. Set each shortcut to **Absolute**, spanning the full opacity range, with inversion off. Target the specific layer so selecting another one during the show leaves the assignments intact. Resolume can follow each received value directly. The decision to hold or latch already lives in the foot controller. [Resolume MIDI shortcuts, monitor, targets and Absolute mode](https://resolume.com/support/en/7/midi-shortcuts)

Before the run, confirm that pressing and releasing the left switch produces 127 then 0 on CC20. Tap the right switch until the monitor reports 0 on CC21, then lift your foot. Both overlays should now be invisible. This gives the performer a known starting point even if someone moved a fader by hand while setting up.

## Listen for the last grain

| Performer’s cue | What the audience sees |
| --- | --- |
| Before lifting the instrument, tap and release the right switch. | The passenger puts up the umbrella on a dry street. |
| At the first sound of falling grains, press and hold the left switch. | Slanting rain appears over the passenger and the street. |
| Keep the left foot down as the stick reaches the end of its turn. | The shower continues through the thinning sound. |
| Lift the left foot on the last audible grain. Give the room a breath. | The rain clears. The orange umbrella stays up. |
| Tap and release the right switch once more. | The passenger is alone with the bus stop sign again. |

In the first pass, have a partner watch in silence and tell you which disappeared first. In the second, turn the rainstick more slowly without warning them. In the third, extend the silence under the open umbrella. Record what the partner saw and which release felt right in the kit's cue sheet. A fixed-duration rain cue would make the player chase yesterday's turn of the stick.

If both pictures vanish when the performer's feet come up, watch CC21 on the physical release. A zero there points back to the pedal assignment. If CC21 stays quiet but the canopy vanishes, watch the umbrella fader while tapping the left switch alone. A moving fader exposes a crossed or duplicate shortcut. Once the umbrella can survive the rain, give the performer their hands back and let them find the timing.
