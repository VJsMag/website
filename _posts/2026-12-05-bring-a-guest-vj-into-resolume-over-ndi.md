---
layout: post
title: "Bring a Guest VJ into Resolume over NDI"
description: "A moving slate, two Ethernet cables and a local loop give two VJs a way to check the guest picture before either one commits it to the screen."
date: 2026-12-05 10:04:00 +0300
author: guillaumelauzier
image: "/images/editorial/bring-a-guest-vj-into-resolume-over-ndi.jpg"
tags: [technology]
---

A guest artist has a live composition on one laptop. The house VJ has the stage map, the projector feeds and the last cue of the night on another. NDI lets the guest hand over a moving picture while each artist keeps playing their own instrument. The guest sends a composition over the network. The house treats it as a clip and decides when it goes on screen.

There is a moment in this handover when both operators can be looking at a perfectly good picture and still be looking at different things. The guest sees their composition. The house sees a beautiful frame left over from a second ago. Give the first picture a name, a number and something that moves.

## Put an identifiable picture on the wire

Load the Source B line-check slate on the guest laptop. This silent six-second loop carries the words **SOURCE B**, four different corner marks and a green diamond that travels across the frame. The counter runs from 000 to 359. Play it at normal speed in a 1920 × 1080 composition set to 60 fps for this exercise. The large label identifies the feed. The moving diamond reveals a hold. The corner marks tell the house whether it is receiving the entire rectangle. If both laptops have a copy for rehearsal, play the slate on the guest machine only.

<a href="{{ '/media/editorial/ndi-guest-slate.mp4' | relative_url }}" download>Download the Source B line-check slate (1080p60 MP4)</a>

<video controls muted playsinline preload="none" width="1920" height="1080" style="display:block;max-width:100%;height:auto" aria-label="Silent guest input test with a moving diamond and 360 numbered frames" poster="{{ '/media/editorial/ndi-guest-slate-poster.jpg' | relative_url }}">
  <source src="{{ '/media/editorial/ndi-guest-slate.mp4' | relative_url }}" type="video/mp4">
</video>

Connect both computers by Ethernet to the same gigabit switch on the production network. Check the negotiated link speed on each machine. A USB adapter or cable that comes up at 100 Mb/s deserves attention even if its link light is green. For scale, NDI’s bandwidth guide puts a typical 1080p60 stream at up to 150 Mb/s and explains that the data rate varies. Budget for the other feeds sharing the link and test the actual show format. [NDI bandwidth guide](https://docs.ndi.video/all/getting-started/white-paper/bandwidth)

In the guest copy of Resolume, enable **Network Streaming (NDI)** in the **Output** menu. This sends the main composition at its composition dimensions. On the house machine, find the guest in the **Sources** panel and drag the entry to an empty clip slot. Keep a local loop playing on the house output. Preview the new source off air and ask the guest to pause the slate for a moment. Read the frozen counter back to them. Have them resume and watch the diamond move again. You have now identified which machine controls this picture. [Resolume NDI inputs and outputs](https://resolume.com/support/en/NDI_inputs_and_outputs)

## Follow the symptom to the next test

**The guest never appears in Sources.** Start at the guest screen and confirm that it is sending. Then check that both wired interfaces are on the intended subnet, with distinct addresses. On a simple show network, the default NDI discovery mechanism uses multicast DNS to announce and find sources locally. Two sockets on the same switch can still belong to different logical networks. If the venue manages the switch, give its technician the two port labels and ask which network they serve. [NDI guide to mDNS discovery](https://docs.ndi.video/all/getting-started/white-paper/discovery-and-registration/mdns)

**The guest appears, but the clip stays offline.** Discovery has supplied a name. The house still needs a working connection to receive frames. On the house laptop, select the same source in NDI Studio Monitor on Windows or Video Monitor on macOS. If the diamond moves there, close the monitor and reselect the source in Resolume. Check the app’s local network permission on macOS and its firewall permission where applicable. If both receivers fail, inspect the chosen network interfaces and address ranges on both machines before changing the composition. For a rehearsal on a dedicated wired network, turning off unused Wi-Fi can remove ambiguity about the path. [NDI monitoring tools by platform](https://docs.ndi.video/all/using-ndi/ndi-tools/ndi-tools-for-mac-vs-windows)

**The slate works, but the guest set stutters.** Ask the guest to play the busiest passage they intend to use. Watch it locally first. Then receive it in the house composition with the usual layers, effects and outputs active. Close any diagnostic viewer you opened. Compare where the first visible hitch occurs. A smooth guest preview and a rough house output leave several possibilities, including sending, transport, receiving and house rendering. Change one thing per pass and write down which change altered the result.

## Rehearse losing the guest

While the house is showing its local loop, have the guest turn off NDI output. Watch what happens in preview. Restore the output, identify the guest again, then bring it onto the rehearsal screen. Now practice the part the audience will see. While the guest is still playing, take the local loop on a musical cue. Give the two operators a shared word for that switch. “Home” is short enough to hear over a monitor wedge.

Leave one line of notes with the show file. Record the guest source name exactly as the house saw it, the two switch ports, the tested format, the clip slot for the local loop and who calls “home.” At doors, a guest who remembers the patch differently can load the slate and settle the question in six seconds.
