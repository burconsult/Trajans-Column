# Trajan’s Column · Rome, AD 113

[**Explore the column in 3D**](https://trajans-column.vercel.app/) · [Compare the plates](https://trajans-column.vercel.app/plates.html) · [Visitor’s guide](https://trajans-column.vercel.app/methods.html) · [Sources](https://trajans-column.vercel.app/sources.html)

[![A painted spiral rises from a marble courtyard above the red roofs of Rome. Open the 3D viewer.](media/skyline.jpg)](https://trajans-column.vercel.app/)

What might a visitor have seen on dedication day? This interactive reconstruction by [Burconsult](https://x.com/burconsult) brings 110 painted plates together in one continuous spiral, with 155 scene stops and four views of the pedestal.

## Try three views of the same scene

Open [Winged Victory](https://trajans-column.vercel.app/#plate-57). In Spiral mode, tap the surface name beside **Plate** to cycle through the three views.

| View | What to look for |
| --- | --- |
| **AD 113** | A proposed painted finish. Look for the red lettering on the oval. |
| **Marble** | Inferred relief depth and light across the folds and feathers. |
| **Casts** | Photographs of historical casts, fitted to the spiral. |

[Compare plate LVII side by side](https://trajans-column.vercel.app/plates.html#057). The letters **VIC. DAC.** illustrate a proposed reading. [The guide](https://trajans-column.vercel.app/methods.html#victory) explains what survives and what was inferred.

## Take a tour

- **Orbit** around the [pedestal](https://trajans-column.vercel.app/#base-se), then jump to the [summit](https://trajans-column.vercel.app/#summit). Drag to turn and scroll or pinch to zoom.
- **Spiral** follows the [relief](https://trajans-column.vercel.app/#spiral). Select the scene title to jump, or press Play to follow the story.
- **Drone** lets you fly across the court. Use WASD to move, E to rise and Q to descend. On touch screens, use the stick and height arrows.
- **Atmosphere** changes weather, light and crowd motion. Press M or tap the speaker for sound.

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

The site deploys from the repository root using [vercel.json](vercel.json). The 3D bundle is compiled. Model authoring files and film projects are kept separately.

The public viewer uses [cookie-free page counts](https://trajans-column.vercel.app/sources.html#privacy) on the production host only. Local copies, previews and forks do not report visits.

## Evidence and reuse

The cast photographs, estimated geometry and AI-assisted colour studies represent different kinds of evidence. Colours, repairs, the summit and parts of the surrounding city are interpretive. The [illustrated sources](https://trajans-column.vercel.app/sources.html) link to the photographs, scholarship and alternative readings.

See [credits and reuse terms](CREDITS.md) for each component. The adapted Scan-the-World sculpture is covered by [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The project grants no blanket licence for other materials.

[Report a problem or suggest a historical correction](CONTRIBUTING.md)
