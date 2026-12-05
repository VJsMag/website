---
layout: post
title: "The Table Behind Memo Akten’s Learning to See"
description: "At the Barbican in 2019, Memo Akten’s Learning to See connected tangible objects with a learned visual vocabulary, giving the camera operator a peculiar kind of instrument."
date: 2019-05-16 12:00:00 +0100
archive_date_label: "Barbican exhibition opening"
retrospective_written: "2026-12-06"
author: guillaumelauzier
image: "/images/editorial/the-table-behind-memo-aktens-learning-to-see.jpg"
tags: [history, "interactive art", "generative art"]
---

When *AI: More than Human* opened at London’s Barbican on 16 May 2019, Memo Akten’s contribution included two forms of *Learning to See*. His exhibition record identifies an interactive installation and the video *Gloomy Sunday*. Together they offer two ways into the same visual instrument. A visitor could affect an image as it developed, while a recorded work could preserve an already performed sequence. [The Barbican’s exhibition dates](https://www.barbican.org.uk/whats-on/2019/event/ai-more-than-human) · [Akten’s record of the works shown](https://memo.tv/projects/2019/barbican/)

The interactive work begins with a camera looking at a table of everyday objects. Visitors move those objects with their hands, and neural networks reinterpret the camera image using what they have learned from training images. The physical arrangement remains available to touch while another scene emerges on the display. [The artist’s account of the interaction](https://memo.tv/projects/2017/learning-to-see-interactive/)

For a VJ, that arrangement has an appealing complication. A hand can make a precise physical movement without completely specifying the resulting picture. The participant must watch, adjust and watch again. There is room to discover a gesture through its consequences. Familiarity with the objects does some of the interface work, leaving attention free to follow the transformation.

## A vocabulary learned before the gesture

Akten, Rebecca Fiebrink and Mick Grierson’s 2019 paper explains the transformation through a modified pix2pix system. During training, target images were processed into blurry greyscale versions, with variations in cropping, brightness and contrast. Those degraded images and their targets formed the training pairs. During use, the camera feed underwent similar preprocessing. The trained network reconstructed an image with the broad composition of the input and features learned from its dataset. The paper gives examples involving oceans, flowers and Hubble imagery. Changing the training material changed what the instrument could produce. [The authors’ technical account](https://research.gold.ac.uk/26671/1/LearningToSee_AuthorVersion.pdf)

Akten’s earlier public webcam demonstration makes the separation between preparation and operation particularly clear. Its documented sequence collects images, trains and exports a model, then loads that model to process live camera input. That repository describes an earlier demonstration, with its own training material and preprocessing. It is useful evidence of the approach without being a specification for every exhibited version. [The artist’s demo code and explanation](https://github.com/memoakten/webcam-pix2pix-tensorflow)

This gives the performer two different decisions to make. Choosing a model establishes a range of possible appearances. Arranging material beneath the camera supplies a changing composition within that range. The performance can begin before anybody moves an object, in the decision about which visual world the instrument should make available.

## Keeping a gesture legible

Imagine preparing a short visual passage with a folded cloth beneath a camera. A broad fold and a tight crease offer different shapes to work with. Begin with one slow movement, then repeat it while watching which parts of the output remain recognisable. This is a proposed rehearsal exercise, independent of the Barbican installation. Its purpose is to find a physical action that can carry a phrase.

The next question is duration. How long does the performer hold an arrangement before moving again? A transformation needs enough time to become visible, especially when its details are surprising. Holding still can give the audience a chance to connect an object’s position with a feature on screen. It also gives the performer a stable point from which to begin the next movement. The tabletop becomes a place for composing entrances, pauses and transitions.

*Gloomy Sunday* presents the instrument in video form, with music credited to Diamanda Galás. Akten identifies models trained on oceans and waves, clouds and sky, fire, and flowers. That authored sequence belongs alongside the participatory installation, with a different relationship to time. A recording can preserve a chosen performance and its musical setting. [The artist’s video documentation](https://memo.tv/projects/2017/gloomy-sunday/)

What makes the table interesting is the negotiation it permits. A performer supplies a shape, sees how the system interprets it, and chooses whether to insist, retreat or follow an unexpected detail. The emerging image becomes part of the next gesture.
