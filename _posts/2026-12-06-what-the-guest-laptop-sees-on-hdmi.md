---
layout: post
title: "What the Guest Laptop Sees on HDMI"
description: "A booth monitor accepts the guest’s 4K picture. The house input expects 1080p. Follow the format from laptop to switcher and rehearse the cable move with an EDID emulator."
date: 2026-12-06 12:01:00 +0300
author: guillaumelauzier
image: "/images/editorial/what-the-guest-laptop-sees-on-hdmi.jpg"
tags: [hardware, technology]
---

A guest VJ has a yellow bird hopping across a black field on the booth monitor. When the HDMI lead moves to the house switcher, the bird disappears. The laptop still shows it in the VJ application. Before anybody starts rendering another copy, ask the two people at the ends of the cable to read out a pair of numbers. What resolution and refresh rate is the laptop sending? What can the house input receive?

Suppose the booth monitor accepts 3840 × 2160 at 60 Hz and the house has reserved an input that accepts 1920 × 1080 progressive at 60 Hz. Both pictures have the same proportions. The guest could watch the whole rehearsal on the smaller monitor without its framing ever revealing the difference. The first clue might be the switcher operator saying the input has failed to lock.

## Which device answered the laptop?

EDID stands for Extended Display Identification Data. Over HDMI, the receiving device describes capabilities including the video timings it supports. The source reads that description and chooses an output mode. A laptop connected directly to the booth monitor can therefore receive a different answer from the one it gets at the switcher. The laptop’s choice, and what happens when a connection changes, are worth checking on the actual machine. [Analog Devices’ explanation of EDID and hot-plug detection](https://ez.analog.com/video/a/documents/c/hdmi-faq/DO9248/extended-display-identification-data)

An EDID emulator gives the laptop a stored description to read. In this example the Extron EDID 101H 4K PLUS sits between the guest laptop and house input B. Its rotary switch has a factory preset at position **8** for 1080p at 60 Hz with two-channel audio. Position **7** advertises the same picture dimensions at 50 Hz. Agree on the house rate before setting the dial. The video still comes from the laptop. If it continues sending 2160p, the preset alone cannot scale those pixels into a 1080p signal. [Extron setup guide and preset table](https://media.extron.com/public/download/files/userman/EDID101H4KPlus_68-3109-50_B.pdf#page=3)

The same box can learn an EDID from a connected receiver. With an available user slot selected from C through F, pressing and releasing STORE starts the capture. The green indicator flashes during the read, then settles. This gives a touring crew a way to keep a particular house input’s description. Capturing the convenient 4K booth monitor would preserve the very choice that caused trouble in this example. Write the receiver’s name beside the slot before packing up. [Extron user guide, EDID configuration](https://media.extron.com/public/download/files/userman/EDID101H4KPlus_68-3109-01_B.pdf#page=15)

## Move one plug at soundcheck

Put a house still on program so that input B can go dark during rehearsal. Load the four-second bird loop below on the guest laptop. The letter **B** identifies the source, the hopping bird distinguishes playback from a frozen frame, and the four pale corner marks let the operator spot a crop. The format printed inside the picture describes the file. Read the switcher’s input display to find out what travelled down the cable.

<video controls muted playsinline loop preload="metadata" width="1920" height="1080" style="display:block;max-width:100%;height:auto" aria-label="Silent guest input B test loop. A yellow bird hops across a perch and back between four inset corner marks.">
  <source src="{{ '/media/editorial/guest-b-yellow-bird.mp4' | relative_url }}" type="video/mp4">
</video>

<a href="{{ '/media/editorial/guest-b-yellow-bird.mp4' | relative_url }}" download>Download the guest input B test loop (1920 × 1080, 60 fps, silent MP4)</a>

1. **Establish the house picture.** Power the emulator and connect its output to B. Connect the laptop to its input. For this exercise, select preset 8 and check the guest’s external display settings. In Windows, select that display under System → Display → Advanced display to read its current resolution and refresh rate. Have the technician read the switcher’s *input* format as a second observation. Confirm the moving bird and all four marks in preview. [Microsoft’s guide to Advanced display](https://support.microsoft.com/en-us/windows/hardware/display-graphics/change-the-refresh-rate-on-your-monitor-in-windows)
2. **Unplug on the house side.** Leave the laptop and powered emulator connected. Disconnect the emulator’s HDMI output, watch whether the external display stays present in the operating system, then reconnect B. Record the format and time until the moving bird returns to preview. The booth can now say what this laptop did when the downstream connection vanished.
3. **Unplug on the guest side.** This time remove the laptop’s lead from the emulator, then reconnect it. Check which display the VJ application now uses for its full-screen output. If B shows a desktop at the correct format, the technician has already found a working video path. Let the guest reassign the full-screen output while the house still holds.

On the running sheet, keep the setting that worked, the format reported at B, and the time from reconnection to a *usable picture*. A switcher can identify the incoming timing while the guest is still finding the full-screen command. The right moment for the cut is the one both people can see, when the yellow bird hops again.
