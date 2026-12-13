# Local type

All fonts are served from this directory under the SIL Open Font License 1.1. The site does not request fonts from a third party.

- The English display face is Newsreader 1.003 from Production Type. The upright subset retains optical sizing and variable weight. The italic subset retains optical sizing at weight 420. Both cover Latin text and punctuation. See the [upright source](https://github.com/google/fonts/blob/97b86ff6f36da243cc5de16185f9e82eebec2970/ofl/newsreader/Newsreader%5Bopsz%2Cwght%5D.ttf), [italic source](https://github.com/google/fonts/blob/97b86ff6f36da243cc5de16185f9e82eebec2970/ofl/newsreader/Newsreader-Italic%5Bopsz%2Cwght%5D.ttf) and [license](Newsreader-OFL.txt).
- The Chinese display face is a static subset of [Noto Serif SC 2.003](https://github.com/google/fonts/blob/97b86ff6f36da243cc5de16185f9e82eebec2970/ofl/notoserifsc/NotoSerifSC%5Bwght%5D.ttf) at weight 530. It covers the Han characters and full-width punctuation used in the headings, names and place labels. Body text uses the reader’s system CJK fonts. See the [license](NotoSerifSC-OFL.txt).
- English text, controls and dates use Adobe's unmodified [Source Sans 3 variable upright 3.052](https://github.com/adobe-fonts/source-sans/blob/87b37a2daaed80fcb8e8ccb0085c4d72ddade12e/WOFF2/VF/SourceSans3VF-Upright.ttf.woff2). Keep its [license](SourceSans3-LICENSE.md) with this binary.

## Refreshing the subsets

This step is optional. A normal site build uses the existing files. To rebuild after adding names or headings, put the three linked TrueType sources in one directory under the filenames `Newsreader.ttf`, `Newsreader-Italic.ttf` and `NotoSerifSC.ttf`. The script verifies their SHA-256 checksums and reads the site's public headings locally. It does not change the Adobe file.

With fonttools 4.69.1 and Brotli 1.2.1 available, run from the project root.

```sh
python3 scripts/prepare_type.py /path/to/ttf-directory
python3 build.py
```
