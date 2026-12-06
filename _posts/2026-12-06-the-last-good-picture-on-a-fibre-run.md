---
layout: post
title: "The Last Good Picture on a Fibre Run"
description: "Send SDI from the booth to a distant projector over one optical strand. Two small monitors and a moving square can tell the crew where a cue stopped."
date: 2026-12-06 10:03:00 +0300
author: guillaumelauzier
image: "/images/editorial/the-last-good-picture-on-a-fibre-run.jpg"
tags: [hardware, technology, tutorials]
---

Give a VJ a black frame and it could be the opening cue. Give a projectionist the same frame during line check and it could mean half a dozen things. For a show with a long run between the booth and the projector, try sending a white square that circles a crescent. Someone at the far end can call for a reversal and watch the picture answer.

Suppose a gallery has a 160-metre cable route from a media server to the projector in its main hall. The server has an SDI video output. The venue can supply a dedicated single-mode fibre strand between the two positions. AJA’s FiDO-T-12G transmitter and FiDO-R-12G receiver make an instructive pair for this job because each provides a place to watch the picture on ordinary SDI copper. One is in the booth, the other at the projector.

## Book the input as carefully as the projector

Take a Panasonic PT-RQ25K as the destination. Specify its optional TY-SB01QS SDI input board on the rental order. A request for the projector by model number alone leaves out the socket this rig needs. For this rehearsal set the playback output to 1920 × 1080 progressive at 50 frames per second, using single-link 3G-SDI Level A, 10-bit component 4:2:2. That combination has its own row in Panasonic’s compatibility table. The FiDO pair transports the incoming format. Any change to raster size or frame rate needs to happen elsewhere in the chain. [Panasonic’s PT-RQ25K single-link signal table, page 29](https://eu.connect.panasonic.com/sites/default/files/media/document/2024-04/rq25kg_spec_en.pdf#page=29) · [AJA’s FiDO transmitter specifications](https://www.aja.com/products/fido-t-12g)

Patch a short SDI coax from the server into the transmitter’s BNC input. Its other BNC is a reclocked loop output. Feed that to the booth monitor. The long leg uses one strand with a single-mode LC connection at each FiDO. Use the optical port marked with an output arrow on the T and the input arrow on the R, and have the venue identify the same strand at both patch panels. Specify the LC versions when booking the pair, since AJA also makes ST versions with a different connector. Each box needs its own power supply. [FiDO 12G Series manual, connection drawings and installation, pages 5–8](https://www.aja.com/assets/support/files/9429/en/AJA_FiDO-12G-Series_Manual_v1.4.pdf#page=5)

At the far end, send one of the receiver’s two matching BNC outputs to the projector and the other to a portable SDI monitor that accepts the rehearsal format. A projectionist can now look at the signal arriving from the booth even while the projector shutter is closed. Leave the monitor where they can reach it. [AJA’s FiDO-R-12G outputs](https://www.aja.com/products/fido-r-12g)

## Put the moving square on comms

Loop the four-second clip below on the playback system. The square starts at twelve o’clock and travels clockwise. Assign forward and reverse playback to controls you can reach on your own rig. Check both directions on the booth monitor before calling the far end. The file supplies 50 pictures per second. Set and verify the server’s physical SDI output separately.

<video controls muted playsinline loop preload="metadata" width="1920" height="1080" style="display:block;max-width:100%;height:auto" aria-label="A white square makes one clockwise orbit around a grey crescent in four seconds">
  <source src="{{ '/media/editorial/crescent-fibre-line-check.mp4' | relative_url }}" type="video/mp4">
</video>

<a href="{{ '/media/editorial/crescent-fibre-line-check.mp4' | relative_url }}" download>Download the silent fibre line-check loop (1920 × 1080, 50 fps, MP4)</a>

With the shutter closed, ask the projectionist to call the direction of travel on the portable monitor. Reverse the square at an unannounced moment and wait for the call to change. Now open the shutter and repeat with someone looking at the projected surface. The first exchange identifies the live feed at the receiver. The second includes the final coax, selected input and projector. Neither requires the crew to judge whether two distant screens changed on exactly the same frame.

If the square disappears, keep the same cue running while the crew checks the next connection beyond the last place anyone saw it move.

- **Nothing moves on the booth loop.** Connect the server to the booth monitor with a known-good short SDI lead. If motion returns, put the original lead and transmitter back one at a time. If it stays absent, read the server output setting and the monitor’s accepted formats before touching the long run.
- **The booth sees the reversal and the far monitor is blank.** Confirm receiver power, the selected monitor input and its short lead. Compare the strand identifiers at the two panels. The receiver’s green OPT light indicates input lock, but AJA notes that it can glow dimly or flicker even with the optical input disconnected. An operator who can describe the moving square has better evidence. [FiDO manual, indicator notes, page 7](https://www.aja.com/assets/support/files/9429/en/AJA_FiDO-12G-Series_Manual_v1.4.pdf#page=7)
- **The far monitor follows every reversal and the projection stays dark.** Take the receiver output and short lead that just fed that monitor and use them to feed the projector. Check its selected SDI input and shutter. This substitution carries a tested signal right to the projector socket.

Finish by removing the square and running the actual opening cue, including its silence and black frames. Write the strand number and selected projector input on the cue sheet. Beside them, write “Ask the VJ to reverse the square.” The next crew can identify the feed with the shutter closed, before the audience sees a single test pixel.
