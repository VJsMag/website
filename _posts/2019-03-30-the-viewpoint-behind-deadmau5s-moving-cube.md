---
layout: post
title: "The Viewpoint Behind deadmau5’s Moving Cube"
description: "At Ultra Miami in 2019, Cube V3 moved its LED surfaces while the imagery adjusted with them. The production makes a useful case for treating the audience viewpoint and the screen’s position as part of the render."
date: 2019-03-30 12:00:00 -0400
archive_date_label: "Cube V3 worldwide debut"
retrospective_written: "2026-12-06"
author: guillaumelauzier
image: "/images/editorial/the-viewpoint-behind-deadmau5s-moving-cube.jpg"
tags: [history, hardware, "stage design"]
---

On Saturday 30 March 2019, deadmau5 brought Cube V3 to Ultra’s Live Arena in Miami for its worldwide debut. The festival’s report described a stage that could swivel around the performer. Its LED faces made the moving structure itself part of the picture. A visual system designed for that object had to account for the surface changing position while it carried an image. [Ultra’s account of the debut](https://ultramusicfestival.com/news/ultra-music-festival-wraps-21st-edition-with-sold-out-miami-marine-stadium-historic-virginia-key-beach-park-debut)

In Derivative’s interview after the premiere, Joel Zimmerman described rendering the three faces from an audience viewpoint to make the content read continuously across them. His early corner-pinning experiments led to a discussion with the software developers about changing the camera projection itself. Their solution became TouchDesigner’s Quad Reprojection feature. [Zimmerman’s account of building the visual system](https://derivative.ca/community-post/made-love-touchdesigner-v99-cusersdeadmau5/60967)

## A surface inside the camera

The experimental release notes record Quad Reprojection in the 29 November 2018 build, before the Ultra performance. Four points could define a projection plane, whose portion of the scene would fill the output image during rendering. The result gave a particular screen its own full-resolution view of the scene. [The contemporary development record](https://docs.derivative.ca/Release_Notes/099/2019.10000_Experimental)

The distinction matters for an LED surface. Each face receives an image that fills its pixels, even though someone in the crowd sees that rectangle at an angle. A circle drawn directly into the face’s rectangular content can appear compressed from that position. To make a circle appear round to that viewer, the image sent to the surface needs to account for the viewing geometry. Derivative’s explanation describes the selected viewing position as the point from which the separate panels form a coherent image. [How quad reprojection treats the viewpoint](https://docs.derivative.ca/Quad_Reprojection)

The cover makes that dependence visible through an original two-dimensional study. Its two rows show the same flat panel at different angles to a fixed viewer. A small virtual point sits beyond the panel. Draw a straight line from the viewer to that point. Where the line crosses the panel is where its luminous mark must appear. Turning the panel changes the crossing position, even though the viewer and the virtual point stay still.

That is only one point in a simplified section through a scene, but it gives the mapping decision a physical meaning. The content file is one part of the arrangement. The position of the surface and the position chosen for the viewer also determine which pixel should carry the mark. A spectator standing elsewhere will encounter a different alignment.

## Let the moving surface report back

Zimmerman said the production used Arduinos to feed copies of the cube’s rotation and tilt data into the reprojection. His system inventory included the main cube visuals and their backup receiving that position information. The motion of the object could therefore inform the construction of its next image. [The production’s position-data and backup account](https://derivative.ca/community-post/made-love-touchdesigner-v99-cusersdeadmau5/60967)

For a rehearsal study, hold the virtual scene steady and move only the model of the display. Watch a simple line cross a face boundary. Then deliberately stop updating the display position. The mismatch makes the role of that information easier to see than a complex, rapidly changing animation would. Restore the updates before adding more content.

It is also useful to separate a physical movement from an apparent one. A cube can rotate while a virtual scene seems to hold its place, or its imagery can turn alongside the structure. Those choices give the same machinery different dramatic roles. Cube V3 makes the rendering problem tangible. The artist has to decide what the audience should believe is moving, then keep the surface and the image in conversation.
