---
layout: post
title: "When One MIDI Fader Moves the Wrong Layer"
description: "A two-layer rehearsal in Resolume reveals why a fader that worked at soundcheck can fade the wrong image after two layers trade places."
date: 2026-12-05 10:01:00 +0300
author: guillaumelauzier
image: "/images/editorial/when-one-midi-fader-moves-the-wrong-layer.jpg"
tags: [technology, tutorials]
---

The tape above the fader says GRAIN. Pull it down during a quiet passage and the titles disappear. The controller is clearly talking to the computer. The question is what “GRAIN” meant when the shortcut was made. Did it mean the layer occupying the second slot, the particular layer holding the grain, or whichever layer the operator last selected? An evening can go by with all three pointing to the same place. One change in the deck brings the difference onto the screen.

You can settle the question with one fader, two layers and about a minute of rehearsal. Make a copy of the composition. In the MIDI shortcut panel, use **Save As** to copy the current shortcut preset too. Resolume saves assignments into the active preset as you edit, so a spare composition alone won’t protect a working controller layout. Use an output you can watch privately. [Resolume’s guide to shortcut presets](https://resolume.com/support/en/midi-shortcuts#shortcut-presets)

## Give the fader something unmistakable to move

Call the first layer GRAIN and give it a small patch of texture on the left. Call the second layer TITLES and put a word on the right. Keep the rest of each image transparent so both remain visible in either stacking order. A pair of small images, scaled down and moved apart, also works. Bring both layers up. Fade each once with the mouse. If one image hides the other or the wrong slider is in view, fix that now. The value of this little composition is that a colleague across the room can say exactly what vanished.

Open MIDI Preferences, enable input for the controller and watch the incoming MIDI monitor. Move the fader from one end to the other. For this exercise, use a conventional absolute fader sending a seven-bit Control Change message. Look for the same channel and control number on each movement, with the value changing through the travel. “Channel 1, CC 21, value 64” is an example of a reading near the middle. Write down the numbers your own controller sends. The monitor also gives you a place to start if a show laptop sees the controller but the picture stands still. [Resolume MIDI preferences](https://resolume.com/support/en/preferences#midi-preferences) · [MIDI Association’s Control Change reference](https://midi.org/midi-1-0-control-change-messages)

## Choose what the tape means

In **Shortcuts → Edit MIDI**, click the opacity control on GRAIN and move the fader. Choose **Absolute** for the continuous sweep. Give it the full opacity range for this test, with the bottom of the fader corresponding to zero. Examine the shortcut’s **Target**. The wording in this field determines how your hand will find the picture again. [Resolume’s MIDI shortcut targets](https://resolume.com/support/en/midi-shortcuts#shortcut-target)

With **By Position**, the physical control belongs to a slot. Put GRAIN in layer one, assign the fader there and leave shortcut editing. Move the fader halfway down. Return it to the top, swap the two layers, then repeat the movement. Now TITLES should dim, because TITLES occupies the slot you mapped. This makes sense if the tape says LAYER 1 and somebody builds the deck around that convention.

With **This Layer**, the control belongs to the particular layer. Put GRAIN back in its starting position, edit its opacity shortcut and choose this target. Leave shortcut editing. Select TITLES, move GRAIN to the other position and take the fader down. The texture should disappear on the left while the word remains on the right. This is the behavior the GRAIN label promises. If you delete that layer and build another with the same name, assign the shortcut again. The name on the screen is a reminder for the crew.

With **Selected Layer**, the fader becomes a general editing control. Select GRAIN and move the fader. Restore the opacity, select TITLES and repeat. Each should dim on its own turn. For a surface with only one fader, that can be a good use of scarce space. Label it SELECTED OPACITY and keep the selected layer’s name visible to whoever is performing. Try each target separately, editing the existing assignment between passes.

## Hand the desk to someone else

The downloadable map has one worked GRAIN row and room for the controls in your show. Record the input device as well as the message, target and desired action. Keep the reader-facing instruction literal. “Grain disappears, title stays visible” tells a second operator what to look for without asking them to interpret a MIDI number.

<a href="{{ '/media/editorial/midi-fader-map.csv' | relative_url }}" download>Download the MIDI mapping and rehearsal sheet (CSV)</a>

If both elements fade together, move the fader while watching the two opacity controls in the interface. Two moving sliders are a reason to look for a second assignment. Sort the shortcut list by value and inspect any duplicates for that input. If just one slider moves while both images vanish, inspect the composition and the control you actually mapped. A master fade can make two perfectly good layers look equally faulty.

For the final pass, give the controller to the person sharing the booth. Select TITLES yourself, move GRAIN to the other slot and ask them to take out the texture using the label alone. Leave the word on screen long enough to read it. That is the moment to write “passed” beside the mapping.
