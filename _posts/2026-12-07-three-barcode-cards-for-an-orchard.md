---
layout: post
title: "Three Barcode Cards for an Orchard"
description: "A handheld Zebra DS2208 lets a performer choose winter branches, blossom or fruit from a deck of three printed cards. An offline reader gives each complete scan one picture."
date: 2026-12-07 00:06:00 +0300
author: guillaumelauzier
image: "/images/editorial/three-barcode-cards-for-an-orchard.jpg"
image_alt: "Three cards pair the same tree in winter, blossom and fruit with barcodes 617201, 617202 and 617203. The middle ID followed by Enter selects Bloom."
image_caption: "Each card names a destination. The performer can jump straight from fruit to bare branches when a refrain returns."
tags: [hardware, technology, tutorials]
jump_links:
  - label: "Set up the scanner"
    href: "#give-the-scanner-an-ending"
  - label: "Try the reader"
    href: "#put-the-orchard-on-screen"
asset:
  title: "Orchard scene cards"
  file: "/media/editorial/orchard-scene-cards.pdf"
  meta: "One A4 sheet with three illustrated, cut-out Code 128 cards for the orchard cue reader."
  inline_heading: "Print the orchard cards"
  download_label: "Download scene cards (PDF)"
---

The violinist returns to the opening melody while the screen still shows a tree heavy with apples. The performer at the VJ table picks up the winter card. One scan takes the fruit and leaves away. The trunk stays exactly where it was. Nobody has to remember how many times to press Previous to get back to the first picture.

A handheld barcode scanner makes that kind of choice tangible. The performer can lay three endings on the table, shuffle them during a verse or hand the decision to someone else. In this rehearsal, a corded Zebra DS2208 reads a different six-digit number from each card. A small browser page translates those numbers into three original illustrations of the same orchard.

## Give the scanner an ending

Connect the DS2208 with its USB host cable. Zebra lists **USB Keyboard HID** as the default USB interface. In that mode the scanner sends the decoded characters to the computer as keyboard input. The cards use Code 128, which the product guide lists as enabled by default. A scanner borrowed from a shop may already have a different configuration. [Zebra’s DS2208 USB setup, p. 4](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ds2208-qsg-en.pdf#page=4) · [DS2208 Code 128 settings](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ds2208-prg-en.pdf#page=196)

{% include vj/asset.html mode="inline" %}

Print the card sheet at actual size on matte white paper. Cut around the outlines and leave the white margins beside the bars intact. With an empty document open in a text editor, scan the blossom card twice. You want **617202** on two separate lines. If the two numbers run together, use the programming barcode labelled **Add Enter Key (Carriage Return/Line Feed)** on page 8 of Zebra’s quick-start guide and try again. If extra characters appear around the digits, check the scanner’s prefix and suffix configuration. The reader expects just the card ID followed by Enter. [Zebra’s Enter-key programming barcode, p. 8](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/product/ds2208-qsg-en.pdf#page=8)

## Put the orchard on screen

Open the reader and click the **Card ID** field. You can rehearse the whole passage with a computer keyboard before plugging in the scanner. Type the first five digits of any card and pause. The digits sit in the field while the picture holds. Supply the sixth digit and press Enter to select the scene. The illustrations are included in the page, so a saved copy works offline. [Open the orchard cue reader]({{ '/media/editorial/orchard-cue-reader.html' | relative_url }}) · <a href="{{ '/media/editorial/orchard-cue-reader.html' | relative_url }}" download>Save the offline reader (HTML)</a>

| Card | Complete ID | Picture |
| --- | --- | --- |
| Bare | 617201 | Bare branches against a blue winter sky |
| Bloom | 617202 | Pale blossoms against a pink sky |
| Fruit | 617203 | Red apples among dark leaves |

Choose **Open clean output** to put the picture in a separate window. Move that window to the display you want the audience to see, then click back in the reader’s input field. The operator sees the ID and status at the desk. The audience sees the orchard. Keep the cards face down until the player chooses one, so bringing a card into view also gives the scanner a single clear target.

## Rehearse a return

Start a fresh reader with the bare card. Select blossom on the next phrase, scan blossom a second time, then jump straight back to bare. The desk should report **four recognised scans and three scene changes**. The second blossom scan confirms that the card was read while the picture stays put. A repeated gesture can now be part of the performance without forcing an extra cut.

Break the sequence on purpose. Type **61720** and press Enter. The reader rejects the incomplete ID, keeps the last scene and clears the field for the next card. If a partial number is still waiting because Enter never arrived, Escape clears it. If the scanner beeps and no digits appear at the desk, check which window has keyboard focus. A successful decode at the performer’s hand cannot tell the violinist what reached the screen.

For the last pass, let the violinist shorten the refrain. Leave the three cards in reach and let the performer choose the branch, blossom or apple that belongs on the final note.
