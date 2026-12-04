---
layout: post
title: "What the Transparent Edge Is Hiding"
description: "A soft edge can carry a halo into your VJ set. A downloadable transparent ribbon helps you check alpha interpretation across three backgrounds."
date: 2026-12-04 23:09:00 +0300
author: guillaumelauzier
image: "/images/editorial/what-the-transparent-edge-is-hiding.jpg"
tags: [technology]
---

The clip has a transparent background. The file browser agrees. The checkerboard is visible around it. Yet when you put the ribbon over a bright shot, a thin dark seam travels with every curve. Turn the background black and the seam almost disappears. It is tempting to repair the ribbon by brightening it, but that changes the colour you chose. First find out what the edge is asking the mixer to do.

The difficult pixels lie between the solid centre of the ribbon and the empty space around it. They carry some colour and some transparency. If the producing application and the playback application disagree about how those two things relate, the error follows the outline of the image. On a huge screen, a narrow error can become part of the design.

## Give the edge three backgrounds

Download the transparent test ribbon and put it on a layer above a solid background. It contains an opaque core and a soft edge. Use an ordinary alpha blend, full layer opacity and a clean processing chain for the first pass. In Resolume, check that the clip’s A channel is enabled and open the extended video properties to find **Alpha Type**. Set this supplied PNG to **Straight**. Resolume documents both alpha interpretations and the per-clip controls. [Resolume’s video clip properties](https://resolume.com/support/en/clips#alpha-type)

<a href="{{ '/media/editorial/transparent-ribbon-test.png' | relative_url }}" download>Download the transparent ribbon test (1920 × 1080 RGBA PNG)</a>

Begin over a dark blue field. Then use pale cream. Finally use a saturated violet. Follow the same edge through all three changes. Over cream, a dark rim is particularly easy to see. Over violet, a contaminated pale fringe can show up as a colour the ribbon never had. Keep the opaque middle in view too. If its colour changes while you investigate the edge, another operation is affecting the picture.

The three bands of the cover illustrate this comparison. The foreground is identical in all three. Their changing appearance gives you a reference for the way a translucent edge takes some of its final colour from what lies below.

## Has the colour already been multiplied?

In a straight-alpha image, the RGB channels describe the foreground colour and the alpha channel supplies its coverage separately. PNG uses this arrangement. A pixel can carry a strong turquoise RGB value while its alpha says that only a small fraction should contribute to the final image. The file format’s specification calls this unassociated alpha. [PNG specification, alpha representation](https://www.w3.org/TR/png-3/#6AlphaRepresentation)

In premultiplied-alpha data, that coverage has already been applied to RGB. For an ordinary foreground over an opaque background, the mixer adds the premultiplied foreground contribution to the part of the background left visible. Straight data needs the multiplication as part of that operation. Both descriptions can give the same result when the mixer reads them correctly. [W3C’s source-over compositing equations](https://www.w3.org/TR/compositing-1/#simplealphacompositing)

Try one channel with simple normalized numbers. A foreground value of 0.8 at half coverage contributes 0.4. If the file already stores 0.4 and the receiving application multiplies by 0.5 again, the contribution falls to 0.2. A soft edge darkens. In the other direction, treating a stored 0.8 as an already weighted contribution can make a fringe too bright. This arithmetic isolates the alpha operation. Colour-space and transfer-function handling also affect the final displayed values.

Keep the experiment reversible. Select your troublesome clip, change its alpha interpretation, and compare its edge over the same three backgrounds. If one setting restores the expected shape and colour, record that interpretation with the asset. You now have something more useful than a file marked “transparent.”

## Look inside the source when both settings look wrong

A coloured rim may already exist in the source RGB. For example, a soft object rendered against a matte can carry some of that matte into its edge. A captured checkerboard can also become ordinary image pixels when a preview is exported incorrectly. Examine the alpha channel and the colour channels separately in the source application. Check a frame where the object moves quickly, because motion blur spreads the partially transparent edge over a wider area.

Ask the artist who supplied the clip for the export settings and a frame composited over a pale background. A reference image gives both of you a shared target. If the reference itself has the fringe, work on the source render. If the reference is clean, compare the asset’s interpretation and processing at import. Each comparison removes one uncertainty without changing the artwork’s colour.

## Carry the result through the export

A movie container such as MOV tells you only part of the story. The selected codec and its export settings need to carry the alpha channel. For clips destined for Resolume, DXV offers explicit **With Alpha** choices. Choose the relevant option when converting a source that already contains transparency. The converter needs that original alpha information to preserve the edge. [Resolume’s DXV export guide](https://resolume.com/support/en/rendering-to-dxv#no-alpha-vs-with-alpha)

Reload the exported movie into the performance composition and repeat the three-background check. Then bring back the effects and blend settings that belong to the show. Look again after scaling the image down and after adding blur. The ribbon should still feel like one continuous strip of colour. Once it does, the next decision can be the enjoyable one—where in the set that strip first appears.
