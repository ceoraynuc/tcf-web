# Your own sounds

Drop audio files here to replace the built-in synthesized sounds. Use these names:

| File | Plays when |
|---|---|
| `tick.mp3` | a 5Cs step changes, a filter or map place is picked |
| `pop.mp3` | a Donate button, a video's play button or a Copy button is pressed |
| `swish.mp3` | not used on the page yet |
| `on.mp3` | the visitor turns sound on |

`.ogg` and `.wav` work too. Any file you leave out keeps the built-in sound. Keep them short
(under half a second) and small (under 30 KB). Volume per sound is `VOLUME` in `src/lib/sound.ts`.
Sound stays off until the visitor turns it on, and the files are only downloaded then.
