# Homepage product imagery

The scroll sequence uses the existing jar renderer and its label textures. The powder ribbon is illustrative. The serving amount and preparation copy come from the existing homepage.

The milk strip contains the first 48 frames sampled at 6 fps from the existing milk pour. Regenerate from the repository root with FFmpeg.

```sh
ffmpeg -i public/assets/videos/pour.mp4 -vf "fps=6,crop=510:720:420:0,scale=340:480,tile=8x6" -frames:v 1 -q:v 4 public/assets/milk-strip.jpg
```

The closing image uses breakfast.jpg with the original product cutout. These visuals illustrate the routine. The drink in the photograph has no verified product identity.

For a continuous preparation shot, supply approved footage or a simulation of the original jar, actual powder texture, 25 g entering 250 ml of milk, splash, stirring and finished glass. The existing recipe animation shows different packaging and was excluded. Confirm approval for the existing lifestyle assets before publication.
