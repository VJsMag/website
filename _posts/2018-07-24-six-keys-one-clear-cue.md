---
layout: post
title: "Six Keys, One Clear Cue"
description: "The Stream Deck Mini arrived in July 2018 with six LCD keys and support for multiple actions. Its compact surface offers a useful way to think about preparation, timing and confirmation in a VJ rig."
date: 2018-07-24 12:00:00 -0700
archive_date_label: "Stream Deck Mini announcement"
retrospective_written: "2026-12-06"
author: guillaumelauzier
image: "/images/editorial/six-keys-one-clear-cue.jpg"
tags: [history, hardware, technology]
---

A button labelled INTRO can conceal several decisions. It might select a clip, restart it, reveal its layer or send that layer to the audience. The finger makes one movement, but the picture depends on what each command does and when its result becomes available.

Elgato [announced the Stream Deck Mini on 24 July 2018](https://www.corsair.com/newsroom/press-release/elgato-announces-stream-deck-mini-studio-controller). Its six customisable LCD keys could carry icons and trigger actions in supported applications. The announcement also described assigning several actions to one key, running them together or with intervals between them. A small control surface could therefore hold a much larger set of operations.

For visual performance, the interesting design problem is how much of that sequence should belong to a single press. A compact surface encourages choices about what deserves an immediate physical control. It also makes an ambiguous label costly when the performer needs to act quickly.

## Name the result you intend

Consider a rig with a hidden layer reserved for source A, separate from the current composition. Its software exposes commands to hide that layer, select a source and reset playback. A key labelled **PREPARE A** could group those operations. Its purpose would be to put source A at a known starting position while the audience continues seeing the current composition. A separate **TAKE A** control could then reveal it.

This is a proposed cue design. Start by testing each operation on its own. Confirm which layer it addresses, whether selecting the source starts playback, and whether resetting it also changes its play state. Those answers define the sequence. A useful key name describes the intended destination of the operation closely enough that another performer can predict it.

A label also needs to distinguish a command from a status. **SHOW A** tells the performer what a press should request. **A IS LIVE** describes something already happening. If a key image is meant to report a state, check where that information comes from and what happens when the application is changed through another control.

## Allow time without assuming completion

Elgato’s [later Multi Actions guide](https://help.elgato.com/hc/en-us/articles/360027960912-Elgato-Stream-Deck-Multi-Actions) documents delay steps measured in milliseconds. It illustrates them between recording, scene selection and streaming commands. Those controls make a sequence’s intended spacing explicit.

A timed interval alone cannot establish that a picture is ready. In the rehearsal example, wait a chosen interval after selecting A, then inspect its preview. Try again with a source that takes longer to become available. If the second cue arrives before the preview is ready, the fixed interval has not expressed the condition the performer actually needed.

Keeping preparation and the final take on separate keys leaves a useful moment for inspection. Where a particular integration can check completion, that condition can instead become part of the control design. Its behaviour still needs to be verified with the receiving application.

## Test the second press

Elgato’s [System Actions reference](https://help.elgato.com/hc/en-us/articles/360028234471-Elgato-Stream-Deck-System-Actions-Hotkey-Open-Website-Multimedia) distinguishes a Hotkey action from Hotkey Switch, which alternates between two shortcuts. This later documentation supplies another useful rehearsal question: what will pressing the same key again do?

An application toggle reverses a state. A command that explicitly sets opacity to zero can be repeated while leaving the layer hidden. Choose deliberately between those behaviours. Then interrupt the sequence, change a state using the mouse, and press the key again. Watch the actual output as well as the button’s icon.

Six keys can be enough when each has a legible job. The remaining work is to make the relationship between the press and the picture dependable: prepare the source, establish that it is ready, and give the performer a clear moment to bring it into view.

*The cover is an original cue-design study. Its preparation and take commands are illustrative assignments, with application support to be established during setup.*
