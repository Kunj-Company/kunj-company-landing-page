---
title: Why our apps don't need an account
description: Cycler and LMusic work without a sign-up because your data stays on your phone. What local-first means at Kunj Company, and the honest trade-offs.
answer: Most Kunj Company apps don't need an account because they are local-first. Your rides, your music library and your money log are stored on your own device, so there is nothing on a server to log in to. Anything an app does send is listed plainly.
published: 2026-12-04
updated: 2026-12-04
tags: [privacy, local-first]
products: [cycler, lmusic, fincrow]
---

Open [Cycler](/products/cycler/) for the first time and you can start a ride. Open [LMusic](/products/lmusic/) and it plays the music on your phone. Neither one asks for an email address or a password. People sometimes ask why. The short answer is: there's nothing to log in to.

## What does local-first mean?

Local-first means your data lives on your device first. The app reads and writes to storage on your phone, not to a server somewhere that your phone then has to talk to.

An account exists to answer one question: whose data is this, on our server? If your data isn't on my server, the question goes away. So does the sign-up screen, the password reset email and the risk of a breach leaking your history.

## How does that work in Cycler?

Cycler records rides on the phone, with the screen off. Routes, rides, photos and notes are stored on the phone too. It has offline maps, so a ride in a patchy-signal area still works.

When you want your rides somewhere else, you move them yourself. Cycler exports FIT, TCX and GPX files and can write to Health Connect. You choose where your rides go. Nothing is uploaded by default.

There is one thing Cycler can send: optional, anonymous weekly stats, which you can turn off. I'd rather tell you that plainly than pretend the app never touches the network.

## How does that work in LMusic?

LMusic plays the music files already on your phone. Your own songs never go online to be played. There's no account, no ads and no analytics.

It can stream from online sources, but only when you ask it to. Your library and your lifetime listening stats stay on the device. The tag editor writes changes straight into your files, so they travel with the music if you ever switch players.

## And the apps that are coming?

[finCrow](/products/fincrow/), the money tracker, takes the same approach. It reads your bank SMS on the phone and drafts each transaction for you to approve. Your messages are never uploaded. There's no account and no cloud.

[Quizzed](/products/quizzed/) is a live quiz, so it does need a server to keep everyone in sync. Even so, players only type a display name.

## Are there trade-offs?

Yes, and it's worth being honest about them.

**If you lose your phone, your data can go with it.** There's no server copy to restore from. That's why export matters. Cycler exports standard files, and finCrow is being built with encrypted backups. Make a backup now and then.

**Syncing between devices is harder.** A server makes sync easy. Without one, moving data between devices is more deliberate. For now, that's a cost I think is worth paying.

**Not every product can be local-first.** [Yuyu](/products/yuyu/) is a platform for running community events, which is shared by nature: organisers and attendees need to see the same event. It runs on a server. You can self-host it, and then the data stays on your server rather than mine.

## Why does this matter?

Because you shouldn't have to trust me. With no account and no server copy, there's very little I could do with your data even if I wanted to. And because Cycler and LMusic are open source under the MIT licence, you don't have to take my word for any of this. You can read the code.

It's also calmer. No sign-up wall between you and the thing you came to do. No "we've updated our terms" emails. You open the app, use it and put your phone away.

If you want the longer version of why the studio works this way, the [manifesto](/manifesto/) covers it. And if you spot an app doing something this post doesn't describe, please [tell me](/contact/). That's a bug, and I'll fix it.
