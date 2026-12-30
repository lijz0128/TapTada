[中文介绍](README.zh-CN.md) · [Watch in English](media/TapTada-en.mp4) · [Product decisions](PRODUCT.md) · [Evaluation](EVIDENCE.md)

# TapTada

**Discover a practical iPhone shortcut, try it, and keep the version you like.**

[![TapTada. Same phone. New tricks. Two screenshots from the iOS simulator, showing a card and the QR code it’s possible to try.](media/banner-en.png)](media/TapTada-en.mp4)

An iPhone app in private testing. The interface is in Chinese. The product tour and browser examples are available in English and Chinese.

[One-minute iPhone habits survey](https://iphone-habits.fair-tern-3540.chatgpt.site/?src=github&lang=en) · Ages 18+ · No Shortcuts experience needed · Closes 31 Dec 2026, 08:30 UTC

## See one result for yourself

You’re running a workshop. Students need a room number. Next week, it’ll be a different room.

1. [Watch the walkthrough](media/TapTada-en.mp4). In the app, search for a way to turn text into a QR code.
2. Pause at **00:18** and point a camera at the code. You should see **TapTada Studio · Room 203**. It’s plain sample text.
3. Watch the method go into Library. Open that method again for a different room. The text you typed stays out of the saved choice.

The video shows the iOS app running in Simulator. The captions explain the interaction. Adding a shortcut to Apple Shortcuts is a separate, user-controlled step.

## What the product does

| Where you start | What TapTada offers |
| --- | --- |
| “I didn’t know my phone could do that.” | **Discover** shows an everyday situation on each card. Choose a topic, skip an idea, save it, or undo. |
| “I remember seeing a trick like this.” | **Community** collects edited examples and searchable tips. |
| “Can I give everyone in class a QR code?” | **Ask Tada** matches the request to an existing method on the device. You choose whether to enter text or use text from a photo. |
| “I need it again.” | **Library** keeps saved methods separate from bookmarks. Supported methods can be tried again in the app. |

| Ask in your own words | Check the result | Come back to it |
| :---: | :---: | :---: |
| <img alt="Tada asks how to supply the QR content" src="docs/media/ask.webp" width="205"> | <img alt="The QR code preview" src="docs/media/trial.webp" width="205"> | <img alt="The text-to-QR method in Library" src="docs/media/library.webp" width="205"> |

## Why we changed the design

Our earlier **ShortCraft** prototype explored generating shortcuts through dialogue. A practical problem surfaced earlier in the journey. You might know that screenshots are cluttering your photos without realizing you could copy a temporary screenshot directly.

TapTada gives you concrete options before asking you to commit. Its current iOS assistant helps select a supported method. The 1.0 catalog has **170 searchable uses**. **26** have an in-app trial and **135** offer a shortcut file. These groups overlap. The [case study](PRODUCT.md) covers our choices, including how we handle a changed request. The [evaluation notes](EVIDENCE.md) separate matching, use in Simulator, and system installation.

## Try five examples locally

Download this repository, unzip it, and open [docs/index.html](docs/index.html) in a modern browser. No account, build, API key, or network connection is needed. Try making a PDF, counting text, flipping a photo, changing its format, or resizing it. Samples work immediately. You can use your own non-sensitive input.

These five browser tools are built specifically for this showcase. They do not install shortcuts. [Optional browser checks](checks/README.md) verify the public experience.

## Project scope

This is a portfolio repository for a private iOS MVP. It contains the static website, recorded screens, evaluation notes and checks for the website. The iOS implementation, private collection, evaluation corpus, automation files and credentials stay outside it. There is no App Store release or public install link in this repository.

[中文演示](media/TapTada-zh.mp4) · [Rights and attribution](RIGHTS.md)
