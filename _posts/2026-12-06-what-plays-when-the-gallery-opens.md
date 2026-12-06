---
layout: post
title: "What Plays When the Gallery Opens?"
description: "Set up a BrightSign LS425 to play a foyer artwork from microSD, then give the opening crew a way to recognise the right edition after the power comes back."
date: 2026-12-06 09:32:00 +0300
author: guillaumelauzier
image: "/images/editorial/what-plays-when-the-gallery-opens.jpg"
tags: [hardware, technology, tutorials]
---

At a club, someone is there to bring up the first image. In a gallery foyer, the person opening the room may have a ring of keys, a light switch and four minutes before the first visitor. “The screen comes on” leaves them with a harder question. How do they know the artwork has started, especially if its first few seconds are deliberately dark?

Imagine a silent, ninety-second piece in which a copper thread crosses a doorway and returns as a pair of parallel lines. The artist has approved it for a single 1080p display. A BrightSign LS425 can take the place of the show laptop here. It has an HDMI output and a microSD slot, and its video decoder supports Full HD. A standalone installation can play local media without a venue network. Those details make for a specific handover. The edition lives on a card, and the test ends at the screen a visitor sees. [LS5 hardware specifications](https://www.brightsign.biz/wp-content/uploads/2024/06/LS5-datasheet-2024.pdf) · [Standalone playback setup](https://docs.brightsign.biz/standalone-setup)

## Put the edition on its own card

Set up the player for **Standalone** publishing. On a newly configured unit, wait for the on-screen setup-complete message. Put that setup card aside and label it. The card that goes into the gallery should be a separate, blank card to which you publish the work. Leaving setup files on a playback card can make the player run setup again at the next boot. A screen congratulating the staff on a successful setup would make a rather different opening image. [BrightSign’s setup and publishing instructions](https://docs.brightsign.biz/author/quick-publish)

On the desktop, open **BrightSign Author**, the application formerly called **BrightAuthor:connected**. Create a *Single Zone > Playlist* presentation, select the LS425 as the target and HDMI as the connection. Set the full-screen zone to contain the finished, silent film. An H.264 video in an MP4 container is one supported choice for this HD example. Use the actual exhibition export for acceptance, including the dark opening. [Author release information](https://docs.brightsign.biz/releases) · [Supported codecs by player](https://docs.brightsign.biz/technical/video-formats-and-codecs) · [Full-screen playlist behaviour](https://docs.brightsign.biz/author/presentation)

Save the editable presentation and keep its media alongside it on the production computer. The saved project refers to those assets. **Publish** gathers what the player needs. In the Schedule view, use the all-day, every-day schedule for a foyer whose staff control the opening hours at the display. Choose **Local System Storage**, select the blank playback card as the destination and publish. Eject the card after the write completes, install it with the player off and bring the system up. [BrightSign’s local publishing walkthrough](https://docs.brightsign.biz/author/quick-publish)

## Try the morning with the artist out of the room

Have a venue technician run this proposed rehearsal. With the installation playing, identify one early moment anyone can recognise. In the example, choose the first appearance of the two parallel threads. Photograph it from the doorway. Time a complete cold start under the venue’s normal opening sequence, from power restoration to the first visible artwork, then to the recognisable movement. Write down the times you observe. The screen and the player each take part in that interval.

Repeat with the network disconnected and the player already powered when the display wakes. This catches a practical failure a preview on the laptop cannot show. A display may wake on its home screen or wait on a different HDMI input. Record the input name as the display spells it. If a setup-complete page appears instead, the HDMI path is carrying an image. Check the label and contents of the installed card. If an earlier edition plays, check which release was published to that card.

Stay through two complete circuits of the work. A visitor arriving late in the film should see the thread turn the corner into its opening position. Watch for a black flash between passes, particularly when the opening itself contains black. Compare the same cut in the master file. BrightSign’s encoding guide addresses seamless looping separately from ordinary decoding. Seeing the file play once answers only the latter question. [BrightSign’s looping and encoding guidance](https://docs.brightsign.biz/technical/optimize-video-quality)

## Leave a handover that fits behind the desk

<a href="{{ '/media/editorial/gallery-opening-handover.txt' | relative_url }}" download>Download the editable gallery opening sheet (plain text)</a>

Publish a second playback card and run the same opening test with it. Label both with the title, edition and date. Leave the spare with the opening crew, alongside the reference photo, display input, measured wait and a contact for the artwork. Keep the setup card with production. The next morning, a staff member can give a precise report from the doorway. The wall is showing two copper lines, they are moving, and the work has opened.
