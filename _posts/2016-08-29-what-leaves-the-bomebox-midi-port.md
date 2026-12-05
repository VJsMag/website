---
layout: post
title: "What Leaves the BomeBox MIDI Port"
description: "The BomeBox began shipping in August 2016. Its routing and translation functions offer two different ways to connect a VJ controller to a visual instrument."
date: 2016-08-29 12:00:00 +0200
archive_date_label: "BomeBox shipping announcement"
retrospective_written: "2026-12-06"
author: guillaumelauzier
image: "/images/editorial/what-leaves-the-bomebox-midi-port.jpg"
tags: [history, hardware, technology]
---

A fader reaches the right socket and still does nothing useful. The receiving instrument may expect a different controller number or MIDI channel. A successful connection tells you where the message travelled. Reading the message tells you what the instrument was asked to do.

Bome [announced that the BomeBox was shipping on 29 August 2016](https://www.bome.com/news/bomebox-is-shipping). Its [September follow-up](https://www.bome.com/news/bome-midi-translator-pro-1-8-1-bomebox-is-out) described MIDI DIN, USB, Ethernet and WiFi connections, together with the ability to execute MIDI Translator Pro projects inside the box. Mappings, routes and timers could continue running without a computer handling that processing.

For a live visual rig, that suggested a useful division of labour. The controller could keep its familiar physical arrangement while a small device handled the message vocabulary expected downstream. The details of that vocabulary still had to be designed.

## A route preserves the message

Consider an illustrative setup: a supported USB-MIDI fader controller connected to the BomeBox, with its DIN output feeding a MIDI-controlled visual instrument. Bome’s [hardware instructions](https://download.bome.com/manuals/BomeBox_Instructions_2024-07-11.pdf) document the USB host connection, DIN input and output, and a web configuration interface for routing sources to destinations. This later manual explains the connection model, while the dated announcements establish the original release.

Suppose the fader sends **channel 1, controller 16, value 96**. A direct route forwards that message to the destination. It does not decide that controller 16 should mean blur, opacity or a scene change. Those meanings belong to the receiving instrument’s documented MIDI implementation or its assignments.

Write the expected message beside the receiving parameter before connecting the route. If the instrument already accepts channel 1 and controller 16, forwarding may be all that is required. Test the low, middle and high positions of the fader, then leave it still. The parameter should follow the intended range and remain stable.

## Translation changes the vocabulary

Now suppose the destination expects **channel 3, controller 23**. A translation can match the incoming controller and emit that different channel and controller number, carrying the changing value across. In this example, 96 remains 96. The cover shows forwarding and translation as two alternative configurations of the same gesture.

The [MIDI Translator Pro manual](https://download.bome.com/manuals/miditranslator_manual.pdf) explains how incoming values can be captured in variables and used in outgoing actions. Prepare that project in the editor, which Bome [licenses separately from the hardware](https://www.bome.com/products/bomebox), then load it into the box. Keep a written record of the input, the rule and the expected output so that the mapping remains understandable after rehearsal.

Pay attention to the untouched message too. A translated output and a parallel direct route can both reach a destination. In a [September 2016 support reply](https://www.bome.com/forums/3/12147/midi-routing-amp-midi-through/), Bome’s Florian explained how to send original messages to one application while sending mapped messages to another. His example makes the routing decision explicit. For a destination that should receive only the translation, leave out an unintended direct route and verify the received messages.

## Keep the connection history straight

The hardware’s networking connectors also need a date attached to their software story. Bome announced its computer-side **Bome Network** tool [on 3 February 2017](https://www.bome.com/news/2017-02_bome-network-namm-news), providing Windows and macOS connections to the box. That later release should not be silently folded into an account of what shipped in August 2016.

For the rehearsal example, finish at the receiving port. Move one fader, read the channel and controller number that arrive, and compare them with the instrument’s assignment. Once that matches, judge the visual movement. A clean port map gives you a concrete place to begin when a familiar gesture stops producing the expected picture.

*The cover is an original message-routing study. The controller numbers are illustrative assignments and do not describe a particular visual instrument’s factory mapping.*
