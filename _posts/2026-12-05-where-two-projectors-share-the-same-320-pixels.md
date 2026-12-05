---
layout: post
title: "Where Two Projectors Share the Same 320 Pixels"
description: "Align two 1080p projectors in Resolume Arena with a downloadable grid, then use grey and black fields to diagnose the seam left on the wall."
date: 2026-12-05 10:02:00 +0300
author: guillaumelauzier
image: "/images/editorial/where-two-projectors-share-the-same-320-pixels.jpg"
tags: [technology, tutorials]
---

A title glides across a wide screen. Halfway through its journey, each letter picks up a second outline. A little later the title fades out and a grey stripe stays behind in the same place. Those two faults share an address. They need different adjustments. The double outline tells you where the two pictures land. The stripe in the dark tells you how much light the projectors put on the surface even when both receive black.

## Give the overlap an address

Take a flat wall and two 1,920 × 1,080 projector outputs of equal physical size. Arrange for the inner 320 pixels of each image to cover the same strip of wall. That is one sixth of each projector’s width. If each picture is 4.8 metres wide, the shared strip should measure about 80 centimetres, and the full picture about 8.8 metres. Measure across the top and bottom. A strip noticeably wider at one end gives you a reason to revisit projector placement before opening the software.

Set the Arena composition to **3,520 × 1,080**. Each projector contributes 1,920 columns and both carry the same 320 in the middle, so the unique width is 1,920 + 1,920 − 320. Load the calibration image at its original size, centred in the composition.

<a href="{{ '/media/editorial/projector-overlap-3520.png' | relative_url }}" download>Download the 3,520 × 1,080 alignment chart (PNG)</a>

In Advanced Output, give each projector its own screen and one rectangular slice. In Input Selection, make each slice 1,920 pixels wide and 1,080 high. With columns counted from zero at the left of the composition, the left slice takes 0 through 1,919. The right slice takes 1,600 through 3,519. Both therefore include columns 1,600 through 1,919. In Output Transformation, start with each slice filling its own projector output. [Resolume’s guide to input selection](https://resolume.com/support/en/input-selection)

## Register three points on the wall

Keep edge blending off while you work on geometry. Check each projector separately. The left projector should show the LEFT label and the right projector should show RIGHT. Either projector on its own should show the three centre crosses, with a ring at the top, a square in the middle and a diamond below. If a projector carries the wrong label or loses a cross entirely, verify its screen assignment and input crop. Focus each image so that the strokes are clean when viewed alone.

Turn both pictures on. Use the left image as a reference. Start by lining up the right image as closely as the physical setup allows. In Output Transformation, open Edit Points for the right slice. Use its four large perspective corner handles to make small corrections. Check the ring and diamond after every move, then look at the middle square and the diagonal that passes through the overlap. A single cross at the centre can hide an error that grows toward the floor. [Resolume’s perspective-warping controls](https://resolume.com/support/en/output-transformation)

From a few steps back, each target should read as one mark. The diagonal should continue at the same angle into and out of the strip. If either projector looks soft by itself, revisit its focus. If each target is sharp on its own and splits when both are on, keep working on alignment. Save the geometry when all three heights agree.

## Change the picture to see the light

Enable edge blending on both slices in Arena. Leave any separate blending in the projectors off for this exercise. Switch from the grid to a solid middle grey that fills the composition. Use the single-projector areas on either side as references. If the entire left side already looks warmer or brighter than the entire right side, match the projector pictures there first. A correction confined to the seam cannot make the two outer areas agree.

Inspect the shared strip. In Arena, Luminance adjusts the middle of the fade and Power changes how steeply it falls through the centre. Make one small change, then step back to the audience position. Follow middle grey with a pale grey and a darker grey. A setting that conceals a bright ridge in one field can leave a trough in another. If one hue persists across an otherwise even seam, the blend also offers separate red, green and blue gamma adjustments. [Resolume’s edge-blending guide](https://resolume.com/support/en/edge-blending)

Finally, send full black with both projectors running at show settings. Residual light from each projector lands in the shared strip. If the strip appears lighter, black-level compensation can lift the surrounding areas toward it. The price is visible in the wings of the picture, where deep shadows become lighter too. Compare the compensated and uncompensated versions of your darkest cue before committing. Epson’s projector documentation also describes a residual brightness or colour difference after adjustment. [Epson’s black-level adjustment notes](https://files.support.epson.com/docid/cpd4/cpd40856/source/adjustments/tasks/multi_projector_tasks/multi_projector_black_level_plpz9750unl.html)

Run the moving title again, followed by the actual fade that opens or closes the set. Watch the letter edges as they cross, then stay for the seconds of darkness the audience will see. Keep the chart, a neutral field and that fade beside the saved output preset. If a projector moves during changeover, the three cues tell the next operator which adjustment to reach for first.
