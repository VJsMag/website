---
layout: post
title: "Give an Audio-Reactive Ring Room to Breathe"
description: "Build a TouchDesigner envelope that gives an audio-reactive ring a clear resting size and room to move. Includes a twelve-second rehearsal recording."
date: 2026-12-04 23:10:00 +0300
author: guillaumelauzier
image: "/images/editorial/give-an-audio-reactive-ring-room-to-breathe.jpg"
tags: [tutorials]
---

A ring grows with the first sound, then hangs in the frame while the note decays. The next strike pushes it a little farther. Even in silence, the circle has a place to return. It feels possible to follow this shape through a whole phrase because its centre, outline and colour hold still. The music gets one thing to move.

This exercise uses a single channel of audio to control a Circle TOP’s radius. You will decide which level begins to open the ring, how far a loud sound can push it, and how long the shape takes to settle. Keep those three decisions visible while building the patch. They are useful controls to reach for when the next musician has a very different sound.

## Begin with a repeatable sound

Download the twelve-second mono study and load it into an **Audio File In CHOP**. Turn **Repeat** on. It contains two quiet strikes during the first three seconds, the same pair at a medium level during seconds three to six, and a stronger pair during seconds six to nine. A held tone begins at 9.25 seconds and ends at 11. The last second is silent. You can listen by branching the audio into an **Audio Device Out CHOP** while its other connection feeds the analysis chain. [Audio File In](https://docs.derivative.ca/Audio_File_In_CHOP) · [Audio Device Out](https://docs.derivative.ca/Audio_Device_Out_CHOP)

<a href="{{ '/media/editorial/touchdesigner-ring-study.wav' | relative_url }}" download>Download the twelve-second rehearsal audio (mono WAV)</a>

Connect the file reader to an **Analyze CHOP**, with **Function** set to **RMS Power**. This gives a positive level value for the incoming audio time slice. Keep its viewer visible. Watch the quiet, medium and loud strikes pass through before connecting any image. There should be a clear difference between them. [Analyze CHOP](https://docs.derivative.ca/Analyze_CHOP)

## Decide how much level becomes movement

Add a **Math CHOP** after Analyze. On its Range page, set **From Range** to **0.01–0.12** and **To Range** to **0–1**. Leave its other arithmetic settings at their defaults. In this mapping, a measured level of 0.01 becomes zero movement, 0.065 becomes halfway, and 0.12 reaches the top. These are starting values for the supplied file. [Math CHOP](https://docs.derivative.ca/Math_CHOP)

Follow Math with a **Limit CHOP**. Set **Type** to **Clamp**, **Minimum** to **0** and **Maximum** to **1**. Quiet values below the chosen floor now stay at zero, and a stronger hit can reach the ceiling without driving the next part of the network beyond it. Leave quantization disabled so the values can move smoothly between those limits. [Limit CHOP](https://docs.derivative.ca/Limit_CHOP)

Listen through the three pairs again. The loud pair should reach the limit. If you want its full variation to remain visible, raise the first Math CHOP’s upper input value until those peaks fall within the range. If the quiet pair barely moves the number, lower the floor a little. Change one endpoint, then listen through all twelve seconds. The decision concerns the whole phrase, including its silence.

## Let the shape arrive and settle at different speeds

Add a **Lag CHOP** after Limit. Use **Lag Value**, with **Lag Unit** set to **Seconds**. Start with an upward lag of **0.03** and a downward lag of **0.30**. Set both Overshoot values to zero and leave the slope and acceleration clamps off. Derivative describes a Lag value as approximately the time needed to follow 90 percent of a change. These settings give the opening a relatively quick response and the closing a longer tail. [Lag CHOP](https://docs.derivative.ca/Lag_CHOP)

Watch the number during the final silent second. It should fall toward zero. Extend the downward lag to 0.70 and hear the same study again. The ring will have more memory of the preceding sound. If separate strikes begin to merge into one long breath, shorten the tail until the gap between them returns. Leave the rise at 0.03 for this comparison so you can tell which change did the work.

## Give the ring a home position

After Lag, add a second **Math CHOP**. Map **0–1** to **0.12–0.32**, then connect it to a **Null CHOP** named `ring_radius`. Those numbers are the ring’s smallest and largest radii.

Create a **Circle TOP** with a square **1024 × 1024** output. Set **Radius Unit** to **Fraction**, keep the centre at **0, 0**, and use the same value for X and Y. Give it a warm border, a dark background, and a fill matching that background. Set **Border Width Unit** to **Pixels** and **Border Width** to **4**. Keep the background and border opaque. The fixed square output makes the equal radii circular. [Circle TOP](https://docs.derivative.ca/Circle_TOP)

Activate the Null CHOP’s viewer and drag its channel onto the Circle TOP’s **Radius X**. Choose **CHOP Reference**, then repeat for **Radius Y**. Both parameters should read the same channel. The Null gives the image a stable place to read from if you insert another operator earlier in the chain. [CHOP references](https://docs.derivative.ca/Introduction_to_Python_Tutorial#Accessing_CHOP_channels)

## Follow the musician’s quietest passage

Bring the ring into your composition and try a real track. Pick one audio channel deliberately, then repeat the floor-and-ceiling adjustment while listening to its quiet and loud passages. A voice, cymbal wash or synthesizer can move a full-band level envelope. If that movement belongs to another part of the arrangement, give the patch a more suitable feed from the mix.

Leave the centre, border width and colour alone for the first rehearsal. Watch what happens after a note ends. Does the ring settle soon enough to make the next entrance feel fresh? Or does it return home so quickly that the phrase seems to be chopped into separate hits? Change the downward lag by a small amount and play the passage once more. The circle already knows where it lives. Your last decision is how long it takes to get there.
