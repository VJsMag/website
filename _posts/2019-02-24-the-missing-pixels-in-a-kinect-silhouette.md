---
layout: post
title: "The Missing Pixels in a Kinect Silhouette"
description: "Azure Kinect’s 2019 announcement brought another depth camera into the creative toolkit. A synthetic rehearsal image shows why a zero in the depth stream needs its own meaning before the picture reaches the stage."
date: 2019-02-24 12:00:00 +0100
archive_date_label: "Azure Kinect DK announcement"
retrospective_written: "2026-12-06"
author: guillaumelauzier
image: "/images/editorial/the-missing-pixels-in-a-kinect-silhouette.jpg"
tags: [history, hardware, tutorials]
---

Microsoft introduced Azure Kinect DK at its Barcelona press event on 24 February 2019. The developer kit combined a depth sensor, a colour camera and a microphone array. For an artist working with a live performer, the depth stream offered a useful compositional question. What should become visible when someone steps into a particular part of the room? [Microsoft’s announcement](https://blogs.microsoft.com/blog/2019/02/24/microsoft-at-mwc-barcelona-introducing-microsoft-hololens-2/)

The camera’s archived technical documentation describes an indirect time-of-flight measurement. Modulated near-infrared light illuminates the scene, and the returning signal is processed into a map of Z coordinates in millimetres. The accompanying infrared image represents returned brightness. These two images can describe the same scene while giving a pixel’s value a different meaning. [The depth camera’s operating principles](https://learn.microsoft.com/en-us/previous-versions/azure/kinect-dk/depth-camera)

The Sensor SDK defines its DEPTH16 format as unsigned two-byte depth values. Those numbers can become material for a visual patch, provided their units survive the journey into the image-processing system. A preview palette is already an interpretation of the measurements. [Microsoft’s image-format reference](https://microsoft.github.io/Azure-Kinect-Sensor-SDK/master/group___enumerations_gabd9688eb20d5cb878fd22d36de882ddb.html)

## Give zero its own meaning

Consider a simple rule for making a performer visible. Keep every sample whose Z value is less than 2,500 millimetres, then use that selection as a mask for a moving texture. A person two metres in front of the camera can enter the image while a wall four metres away disappears.

There is a problem with that rule. Azure Kinect uses zero to mark an invalid depth sample. Weak or saturated infrared returns and ambiguous reflections can all produce invalid values. Zero also passes the arithmetic test of being less than 2,500. The patch can therefore turn a missing measurement into a bright part of the picture. [Microsoft’s explanation of invalidation](https://learn.microsoft.com/en-us/previous-versions/azure/kinect-dk/depth-camera#invalidation)

The cover compares two selections from the same invented scene. A figure carries a depth value of 2,000, the background carries 4,000, and two patches contain zero. The first selection keeps everything below 2,500. The second also requires the value to be greater than zero. The separate patch disappears in the second mask, and the missing area across the figure becomes a hole.

That hole is useful information during preparation. Filling it immediately could make the preview look more complete while concealing what the sensor failed to measure. Keep a way to view the unfilled mask beside the finished effect. You can then judge the effect’s treatment of an absence without confusing it with a complete measurement.

## Rehearse the decision before the effect

[Download the original 16-bit depth study](/media/editorial/kinect-depth-selection-study.png). This synthetic 320 × 180 PNG contains exactly three integer values, zero, 2,000 and 4,000. Read its raw samples as data when testing the selection. An ordinary image preview may display the whole file very dark because those numbers occupy a small part of the available 16-bit range. The coloured illustration above supplies a separate, labelled view.

The study tests a numerical decision before a camera, costume or room becomes involved. Onstage, walk the intended area with the actual equipment. Try a pause, a quick arm movement and an exit. Microsoft’s notes identify mixed foreground and background returns at edges as another source of invalid pixels, particularly during fast motion. [The documented edge behaviour](https://learn.microsoft.com/en-us/previous-versions/azure/kinect-dk/depth-camera#ambiguous-depth)

A depth selection also retains any other object inside the chosen zone. A chair can enter the same mask as a dancer. Decide whether that is part of the scene, then give the performer a clear way to enter and leave the image. The camera provides measurements. The threshold, the treatment of missing pixels and the timing of that entrance become decisions in the performance.
