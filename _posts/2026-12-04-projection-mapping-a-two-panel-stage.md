---
layout: post
title: "Projection Mapping a Two-Panel Stage"
description: "Build a test grid for two unequal panels, align one projector in Resolume Arena, and rehearse a line that travels around the corner."
date: 2026-12-04 10:00:00 +0300
author: guillaumelauzier
image: '/images/editorial/mapping-two-panels.webp'
image_alt: "A wide grid and a narrow grid mapped onto two angled panels, joined by one horizontal line."
tags: [tutorials]
---

A line travels across the front of the DJ booth, reaches the corner and turns down its side. A moment later, a wide band of colour follows the same path. Two pieces of scenery have become one instrument the VJ can play. To build that effect, start with the line. It will reveal an error at the join long before a dense animation does.

For this exercise, imagine two flat panels meeting along a vertical edge. Panel A is two metres wide. Panel B is one metre wide and angles away from the crowd. Both are a metre and a half tall. One projector can see both faces. The following setup uses Resolume Arena, but the drawing and rehearsal work just as well before you open the software.

## Make a flat drawing of the corner

Imagine unfolding the panels like the cover of a book and laying them side by side. At 600 pixels per metre, the resulting artwork is 1,800 × 900 pixels. The first 1,200 pixels across belong to A. The final 600 belong to B. A 60-pixel circle should occupy ten centimetres on either surface. Giving each face half the artwork would make that circle twice as wide on the front as on the side.

Make a test image at those dimensions. Draw a border just inside the perimeter of each face so you can see when an edge disappears. Add the letters A and B, an arrow pointing up, a circle on each side and a horizontal line running across the entire image at half height. Label the shared edge on both sides. The letters reveal a swapped or mirrored face. The circles reveal stretch. The horizontal line gives you a precise height to match at the corner.

<a href="{{ '/media/editorial/two-panel-calibration.png' | relative_url }}" download>Download the two-panel calibration grid (1,800 × 900 PNG)</a> and load it at its original size to use these exact measurements.

## Send two slices to one projector

Set the composition to 1,800 × 900 and load the test image at its original size. In **Output > Advanced**, assign one screen to the projector. Its output can be 1,920 × 1,080 even though the artwork has a different shape. In **Input Selection**, make two rectangular slices and name them Front and Side. Front takes the left 1,200 × 900 pixels. Side takes the adjacent 600 × 900. These settings choose the artwork each panel receives. [Resolume’s guide to screens](https://resolume.com/support/en/screens) and [input selection](https://resolume.com/support/en/input-selection).

In **Output Transformation**, switch to **Edit Points**. For each regular rectangular slice, use the four large perspective corner points. Start with Front. Bring each corner to its matching physical corner and check the inset border. Then align Side, beginning with the two points at the shared edge. Look for the horizontal line arriving at the same height from both directions. Arena supplies this output-warping stage. [Resolume’s guide to perspective warping](https://resolume.com/support/en/output-transformation).

## Read the errors from the room

If both faces show A, inspect the two input selections. Moving an output corner would only reshape the duplicate letter. If A and B land on the correct faces but the line takes a step at the join, display one slice at a time and check where each end of its inner border meets the panel edge. If the borders line up but a circle appears stretched when viewed squarely from that panel’s front, compare its measured dimensions with the proportions of its input slice.

Now walk from the centre of the audience area toward each side. An angled panel naturally looks narrower from some positions. A useful test is whether the line still appears to turn the corner and whether a viewer can read the part of the image you need them to see. Keep a performer’s name on a face that stays visible across the room. Let textures, lines and fields of colour take the turn.

## Rehearse the crossing

Animate a small square across the full width at constant speed. Give it three seconds to travel from the far left to the far right. It should reach the join at roughly two seconds, then spend the final second on Side. That timing follows the two-to-one width of the set. Watch at show brightness and with the booth occupied. A shadow that travels with a performer calls for a different content position or a conversation about projector placement. The calibration grid can stay where it is.

Save the screen setup as a named output preset as well as saving the composition. Keep the labelled grid beside the first performance cue. If the side panel moves during changeover, one still image will tell the next operator which edge to bring back into place. [Resolume’s guide to saving output presets](https://resolume.com/support/en/advanced-output).
