# Trajan’s Column · Credits and reuse

A noncommercial historical visualisation by [Burconsult](https://x.com/burconsult). The [illustrated sources](sources.html) document the evidence and competing interpretations. The [visitor’s guide](methods.html) explains the controls, reconstruction process and visual comparisons. [Compare the plates](plates.html) to inspect all 110 pairs.

## Catalogue metadata

Burconsult, [*Trajan’s Column. Plate and scene concordance*](https://huggingface.co/datasets/burconsult/Trajans-Column-Catalogue), [edition 1.0](https://huggingface.co/datasets/burconsult/Trajans-Column-Catalogue/tree/a919ed83717e759d8c42dee2251606a98b54a7b3), 14 December 2026. The catalogue’s original metadata is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit Burconsult, provide the dataset and licence links and indicate changes. This grant covers only original metadata. The photographs, source texts, reconstructions, models, code and audio have separate terms. [Full scope](https://huggingface.co/datasets/burconsult/Trajans-Column-Catalogue/blob/main/LICENSE.md).

## Adapted summit sculpture

- Scan-the-World, [Bust of Emperor Trajan](https://doi.org/10.5281/zenodo.21377613), enriched dataset, normalized GLB. Details around the eyelids and lips were projected onto the full figure. A reduced fitted head and neck remain as a fallback.
- Scan-the-World, [Trajan at Tower Hill, London](https://doi.org/10.5281/zenodo.21648781), normalized GLB. The figure was reoriented, welded and rescaled. The portrait and neck share one surface. The face was subdivided and refined. Three levels of detail share the same baked surface shading.

Changes include the relief around the eyes, lips and fringe, the gilding and reflections, a globe and sceptre, and two levelled fixings on the plinth. The balcony trim and rosettes are interpretive additions. See [the emperor](sources.html#emperor) for the photographic, sculptural and numismatic references.

The adapted sculpture remains under [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/). This credit applies wherever the adaptation appears, including the model and renders. Retain the creator, dataset links, notice of changes and licence link. Use these adaptations noncommercially and keep adaptations of that material under the same terms. No endorsement is implied.

## Historical images and interpretation

- Conrad Cichorius, *Die Reliefs der Traianssäule*. See the [Wikimedia Commons plate gallery](https://commons.wikimedia.org/wiki/Trajan%27s_Column_-_Cichorius_Plates), [113 individual file records](sources.html#catalogue) and [plate register with checksums and source versions](notices/plates.json). Plate I provides context. Plates II and III inform the [four pedestal faces](sources.html#pedestal). Plates IV–CXIII supply the photographic sequence around the shaft.
- The University of St Andrews project’s [numbered diagrams and individual labels](https://arts.st-andrews.ac.uk/trajans-column/data/search.php) informed the reference review. The 155 reading notes link to diagrams and 335 distinct photo records. The St Andrews photographs, transcriptions and diagrams remain at their source. The viewer’s nine highlighted stills use Cichorius plates IV, VII, XXVIII, XLIV, LV, LVII, LXXIII, CVI and CXIII from Wikimedia Commons. A separate link to plate CV shows the beginning of scene CXLV.
- OpenAI image generation helped reconstruct the 110 painted shaft plates, four painted pedestal faces and [24 local repairs at joins](methods.html#joins). Paired projections from adjacent paintings informed each repair. The viewer selects a path through the overlap. The relief depth, colours and missing contours are inferred. [Two modern colour studies](sources.html#archives) informed the palette. No History in 3D footage or geometry is included.
- On [plate LVII, scene LXXVIII](methods.html#victory), the swept hair and painted lettering are interpretive. **VIC. DAC.** illustrates a proposed reading by [John Hungerford Pollen, LXI, p. 150](https://penelope.uchicago.edu/Thayer/E/Gazetteer/Places/Europe/Italy/Lazio/Roma/Rome/Trajans_Column/John_Pollen/Description/61%2A.html). [Simone Rambaldi, p. 32 after note 61 and fig. 42 on p. 33](https://www.classicocontemporaneo.eu/PDF/707.pdf#page=32) describes the writing as illegible.

The [Parco archeologico del Colosseo’s English films](sources.html#films) supplied comparison times and modern interpretations. The [scene notes](sources.html#comparison-times) distinguish recognisable details from approximate group matches. No Ministry video or narration is included in this release.

## Visitors, sculptures and sound

- [MakeHuman community hm08](https://raw.githubusercontent.com/makehumancommunity/makehuman/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data/3dobjs/base.obj) supplied reshaped head, neck and limb fragments for the citizens. See [section C of the asset terms](https://raw.githubusercontent.com/makehumancommunity/makehuman/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/LICENSE.md) for the CC0 base mesh.
- The Dacian sculptural studies use reshaped CC0 hm08 head and hand geometry and newly modelled drapery and hair. Their placement is an artistic choice. The sculptural and costume references are listed in [Life in the court](sources.html#court).
- The viewer’s original score *Luna* and six environmental sound layers were synthesised locally. They use no third-party music, field recordings or voice samples.

## Production

Burconsult directed this reconstruction and reviewed the images, historical interpretations, framing and colour. GPT-6.3 Astra in Codex assisted with research organisation, software, camera paths, lighting, testing and documentation. The changing light, crowd movement and built surroundings are artistic approximations. See the [city notes](sources.html#rome).

## Software

Three.js is included under its [MIT notice](notices/three.txt). meshoptimizer generated simplified geometry indices. See its [licence notice](notices/meshoptimizer.txt). The [production notes](sources.html#production) credit the modelling and design tools. The site includes no external font files.

Other publications, images and websites retain their own terms. No general licence for the original project code, illustrations or music is granted here. The licences of the credited components remain in force.
