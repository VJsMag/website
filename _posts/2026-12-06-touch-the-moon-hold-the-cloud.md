---
layout: post
title: "Touch the Moon, Hold the Cloud"
description: "Two foil shapes and a Makey Makey Classic give a VJ two independent sky cues. Check each press and release, then play a four-count phrase across two Resolume layers."
date: 2026-12-06 16:32:00 +0300
author: guillaumelauzier
image: "/images/editorial/touch-the-moon-hold-the-cloud.jpg"
tags: [hardware, technology, tutorials]
---

Put a crescent and a cloud on a piece of card beside the mixer. Touch the crescent and a moon rises over the hills on screen. Keep your finger there and touch the cloud. Now lift the first finger. The moon should leave a cloud hanging over an otherwise empty valley. That third beat is the reason to make the prop. Two fingers can give two images different lifetimes, even when they share the same piece of sky.

A Makey Makey Classic turns those touches into keyboard events. For this build, use a board with its standard arrow assignments. The left arrow calls the moon and the right arrow calls the cloud. Pick a crescent wide enough to land a finger on without looking down. A thin tip that looks beautiful on a drawing can be a frustrating target in a dark booth.

## Leave a gap between the shapes

Cut the crescent and cloud from kitchen foil. Mount them on stiff card with the metal faces exposed, and leave a foil tab at the edge of each shape for a clip. Place them where your index and middle fingers rest comfortably. Leave enough bare card between them for either finger to lift cleanly. Fix a third strip near the bottom edge where your other hand can rest. Keep the three pieces of metal separate, including their tabs and the metal jaws of the clips.

Connect the board by USB. Clip its left-arrow contact to the crescent, its right-arrow contact to the cloud and its **EARTH** contact to the bottom strip. Rest one hand on that strip while touching a shape with the other. Your contact completes the path between the board’s input and its EARTH terminal. Lifting the playing finger opens that path. The board’s input light gives the person at the table a way to check the contact before anyone inspects the show file. [Makey Makey’s illustrated setup and materials guide](https://makeymakey.com/blogs/how-to-instructions/first-time-set-up-basic-how-to-guide)

## Watch one press become one release

Open the rehearsal page below, take both fingers off the shapes and choose **Start listening**. Try the computer’s left and right arrow keys first. Then use the prop. Hold the moon for three counts. Its panel should stay **Held** with one press. Lift and it should show one release. The page ignores keyboard auto-repeat while a key is down. If a steady finger produces several press-and-release pairs, watch the board’s light and check the foil tabs and your contact with the return strip. If touching the crescent registers both keys, check for a bridge between the two foil pieces.

[Open the two-key rehearsal page]({{ '/media/editorial/foil-key-rehearsal.html' | relative_url }}) · <a href="{{ '/media/editorial/foil-key-rehearsal.html' | relative_url }}" download>Save a copy for offline use</a>

Try the full gesture in the checker. On one, touch the moon. On two, add the cloud. On three, release the moon. On four, release the cloud. Each counter should finish with exactly one press and one release. On beat three the cloud should still read **Held**. Starting a new run clears the counts. [Makey Makey on testing simultaneous keys](https://makeymakey.com/blogs/blog/fun-fact-friday-how-many-keypresses)

## Give each touch its own picture

In Resolume, run a landscape on a bottom layer. Put a moon clip with transparency on the layer above it and a cloud with transparency on a third. Frame the cloud so there is still some moon to see when both are present. Give each overlay **Own Layer** as its clip target and **Piano** as its clip trigger style. This starts the clip on press and stops it on release. Set Beat Snap to allow an immediate launch for this exercise. Otherwise a short touch can be over before the musical division you chose arrives. [Resolume’s clip targets, Beat Snap and trigger styles](https://resolume.com/support/en/clips)

Open **Shortcuts → Edit Keyboard**, select the moon clip’s trigger and press the left arrow. Repeat for the cloud with the right arrow. Choose **This Clip** as each shortcut’s target so the assignment follows that particular clip if you move it. Check for other assignments on those keys in the show preset. Leave shortcut editing with Escape, give Resolume keyboard focus and run the four counts on the house preview. [Resolume’s keyboard assignments and shortcut targets](https://resolume.com/support/keyboard-shortcuts)

Once the releases are clean, try the phrase in reverse. Bring in the cloud first and let the moon appear through it. Peel your cloud finger away slowly. The output will change when contact breaks, however slowly your hand moves. That gives you a clean cut you can place on the singer’s breath.
