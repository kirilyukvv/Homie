# Homie

A morning-routine companion for kids. A friendly 3D monster shows how to brush teeth, make the bed, get dressed, wash face and comb hair. There are two to choose from on the home screen: teal Zubby and green, slimy Zelly. Each can have a nature of his own on top of the shared routines: Zelly is rubber, so now and then (or when tapped) he stretches up tall on long thin legs, or spreads his arms and sends a wave rolling from hand to hand. He also has a voice of his own: low, hoarse and wheezy. English and Russian, with voice and sound.

While a job is running the screen is kept on, and if the phone is locked or another app comes up, the job pauses and waits for "Keep going".

If the sound misbehaves on some phone, open the app with `?voicelog` at the end of the address: it then shows, on screen, a running log of what the speech, the audio and the screen lock are doing, ready for a screenshot.

**Open the app:** https://kirilyukvv.github.io/Homie/

It is a single static page (`index.html`) with three.js r128 bundled in `vendor/` — no build step. To run locally, serve the folder with any static server, e.g. `python3 -m http.server`.
