# Trajan’s Column · Rome, AD 113

[**Climb the column · 60 seconds**](https://trajans-column.vercel.app/#tour) · [**A day in Rome · 48 seconds**](https://trajans-column.vercel.app/#rome) · [Free exploration](https://trajans-column.vercel.app/)

[Compare the plates](https://trajans-column.vercel.app/plates.html) · [Visitor’s guide](https://trajans-column.vercel.app/methods.html) · [Sources](https://trajans-column.vercel.app/sources.html)

[![A painted spiral rises from the courtyard at sunset. Start the continuous ascent.](media/skyline.jpg)](https://trajans-column.vercel.app/#tour)

What might a visitor have seen on dedication day? This interactive reconstruction by [Burconsult](https://x.com/burconsult) brings 110 painted plates together in one continuous spiral, with 155 scene stops and four views of the pedestal.

## Two ways into Rome

[**Column ascent**](https://trajans-column.vercel.app/#tour) starts at the far end of the court at dawn. Read the dedication above the doors at **0:10**, follow the rain up the spiral at **0:20**, then look past the gilded emperor at **0:39**. The camera pulls back as the lamps come on. This is the same 60-second path as **Drone → Tour**, with a sequence of light and weather changes.

[**A day in Rome**](https://trajans-column.vercel.app/#rome) takes a different route. Look through the [library portico](https://trajans-column.vercel.app/#armarium), cross the court, pass the Markets and Basilica Ulpia, then pause at **0:33** to see the colonnade reflected in wet marble. Choose **Fly here** to take the controls in that light.

Both tours have a timeline, chapter arrows, sound and replay. Press **Space** to pause or **Esc** to return to your earlier view. People who request reduced motion start with the camera still. At the last chapter you can switch to the other route. The viewer renders both visits in real time.

| [The court in rain](https://trajans-column.vercel.app/#rome) | [The summit at dusk](https://trajans-column.vercel.app/#tour) |
| --- | --- |
| [![Water reflects columns and distant figures in the court](media/rain.jpg)](https://trajans-column.vercel.app/#rome) | [![Looking over the roofs of Rome from the summit](media/dusk.jpg)](https://trajans-column.vercel.app/#tour) |

## Try three views of the same scene

Open [Winged Victory](https://trajans-column.vercel.app/#plate-57). In Spiral mode, tap the surface name beside **Plate** to cycle through the three views.

| View | What to look for |
| --- | --- |
| **AD 113** | A proposed painted finish. Look for the red lettering on the oval. |
| **Marble** | Inferred relief depth and light across the folds and feathers. |
| **Casts** | Photographs of historical casts, fitted to the spiral. |

[Compare plate LVII side by side](https://trajans-column.vercel.app/plates.html#057). The letters **VIC. DAC.** illustrate a proposed reading. [The guide](https://trajans-column.vercel.app/methods.html#victory) explains what survives and what was inferred.

## Explore at your own pace

- **Orbit** around the [pedestal](https://trajans-column.vercel.app/#base-se), then jump to the [summit](https://trajans-column.vercel.app/#summit). Drag to turn and scroll or pinch to zoom.
- **Spiral** follows the [relief](https://trajans-column.vercel.app/#spiral). Select the scene title to jump, or press Play to follow the story.
- **Drone** lets you fly across the court. Use WASD to move, E to rise and Q to descend. On touch screens, use the stick and height arrows.
- **Atmosphere** changes weather, light and crowd motion. Press M or tap the speaker for sound.

## What changed in this edition

- **Carving and light.** The spiral, mouldings and pedestal pick up cool light from the sky and warmer light from the paving and tiled roofs. The balance changes with surface direction and height above the court. Rain darkens exposed stone and softens its reflections. Moonlight and the eight braziers shape the relief at night. The scan-based portrait keeps its geometry, with a new response to light on gilded bronze. The lighting pass leaves the photographic Casts material alone.
- **The surrounding city.** Recessed stonework, library cupboards and rolls appear under the porticoes. Rooflines, shutters, awnings, terraces and layered hills give the skyline more depth. Smoke, swifts, windows and shadows respond to the scene. Reduced-resolution light scattering reuses the sun’s shadow map. Repeated geometry and distance-based detail keep the city practical to fly through.
- **People and scale.** Fifty figures occupy the court, with another 173 in the piazza. Small groups turn towards one another, shift their weight and handle scrolls. Wider camera positions and timed walking paths keep the approach clear. The people are stylised and some details repeat at close range.
- **Following the evidence.** Each scene has a reading cue. Choose **Plate** to reach cast photos, St Andrews details and a side-by-side comparison. The [English film notes](https://trajans-column.vercel.app/sources.html#films) give 30 frieze times and seven Decebalus times across 34 scenes. Approximate group matches are labelled. [Scene 145](https://trajans-column.vercel.app/sources.html#film-145) shows how a worn diagonal, a hand and a tree help locate the king.

The guided weather, daily activity and much of the distant city are imagined. The [city guide](https://trajans-column.vercel.app/sources.html#rome) explains where architecture and distances have been simplified. The [summit notes](https://trajans-column.vercel.app/sources.html#emperor) discuss the statue, its possible date and the conjectural **TRAIANVS** plaque.

## Research data

[Explore the catalogue on Hugging Face](https://huggingface.co/datasets/burconsult/Trajans-Column-Catalogue) · [Browse the six tables](https://huggingface.co/datasets/burconsult/Trajans-Column-Catalogue/viewer) · [Download edition 1.0](https://huggingface.co/datasets/burconsult/Trajans-Column-Catalogue/tree/a919ed83717e759d8c42dee2251606a98b54a7b3)

The 704 records connect 155 scenes to 110 photographic plates through 204 associations. They also cover four pedestal faces, 116 fitted sections and 115 joins. Use the three-digit identifiers in `memberships` to follow one episode across multiple plates. For example, [scene 145](https://trajans-column.vercel.app/#scene-145) spans [105](https://trajans-column.vercel.app/plates.html#105) and [106](https://trajans-column.vercel.app/plates.html#106).

Burconsult’s original catalogue metadata is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The [dataset card](https://huggingface.co/datasets/burconsult/Trajans-Column-Catalogue#attribution-and-corrections) explains attribution and limitations. Image files, models, source texts, audio and code have separate terms. The reconstruction illustrates hypotheses about the relief and its colour.

## Run locally

The repository contains the static web release. It has no package install, build step or API key requirement. Serve it over HTTP so the viewer can fetch its models and textures.

```sh
git clone https://github.com/burconsult/Trajans-Column.git
cd Trajans-Column
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local viewer](http://127.0.0.1:8000/). Use a browser with WebGL 2. For a lighter experience, choose **Light** in Atmosphere or open the [plate browser](http://127.0.0.1:8000/plates.html), which works without WebGL.

The site deploys from the repository root using [vercel.json](vercel.json). The 3D bundle is compiled. Model authoring files and film projects are kept separately. The installation is a static distribution, with no server-side model calls. The viewer’s score and environmental sound are controlled in Atmosphere. The narrated promotional films use the separate ElevenLabs score *Laurus* and are distributed outside the site.

The public viewer uses [cookie-free page counts](https://trajans-column.vercel.app/sources.html#privacy) on the production host only. Local copies, previews and forks do not report visits.

## Evidence and reuse

Burconsult developed the reconstruction with GPT-6.3 Astra in Codex, using Blender, Three.js and OpenAI image generation. The cast photographs, estimated geometry and AI-assisted colour studies represent different kinds of evidence. Colours, repairs, the summit and parts of the surrounding city are interpretive. The [illustrated sources](https://trajans-column.vercel.app/sources.html) link to the photographs, scholarship and alternative readings.

See [credits and reuse terms](CREDITS.md) for each component. The adapted Scan-the-World sculpture is covered by [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The project grants no blanket licence for other materials.

[Report a problem or suggest a historical correction](CONTRIBUTING.md)
