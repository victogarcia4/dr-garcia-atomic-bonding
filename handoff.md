# Bonding of Atoms

[Open the site](https://dr-garcia-atomic-bonding.netlify.app/) · [Chapter 2 home](https://dr-garcia-chemical-level-of-life.netlify.app/) · [Repository](https://github.com/victogarcia4/dr-garcia-atomic-bonding)

## Delivery

The local master is Video/Bonding of Atoms.mp4. Keep Video with this project. Git contains the browser video and source. Netlify serves app without a build step. The original course documents, model weights and production cache are excluded.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| Full HD master | 20,090,529 | e8aebaa04423d75f4752af3a42b52721a99cfc4800c04f92212c11340ea9a486 |
| Web MP4 | 11,464,571 | 996077f111a5a03d784874fcdf340e50d1a8cb138c8bf40f5ab70a5eb09b01b0 |

## Teaching decisions

Covalent bonds include both equal and unequal sharing. The transfer forms ions. Their electrical attraction holds an ionic crystal together.

The circles count valence electrons. They do not show actual electron trajectories. The NaCl crystal is a small fragment. Colors identify sodium in blue, chloride in green, oxygen in red and hydrogen in white. Distances, speeds and particle sizes are illustrative.

The course references are Ch 02.docx.doc.md, section 2.2 E–G, and Shier, Hole’s Human Anatomy & Physiology, 15th edition, Chapter 2 PowerPoint slides 12–26. All examples use original wording and renders.

- [2.2 Chemical Bonds](https://openstax.org/books/anatomy-and-physiology-2e/pages/2-2-chemical-bonds)
- [2.3 Chemical Reactions](https://openstax.org/books/anatomy-and-physiology-2e/pages/2-3-chemical-reactions)

## Rebuild

Use Python 3.12, OpenGL 3.3, Windows Segoe UI and the packages in production/requirements.txt. Set KOKORO_DIR to a folder with kokoro-v1.0.onnx and voices-v1.0.bin. For the hemoglobin model the first render downloads 4HHB from RCSB. Run these commands from this repository. Preserve any master you want to keep first.

```powershell
python -X utf8 production/voice.py
python -X utf8 production/movie.py
python -X utf8 production/movie.py render
python -X utf8 production/package.py
```

The default movie command makes previews. The render command makes a silent 24 fps film. The final command muxes chapters, captions and audio and creates the 720p web encode. If revising lesson.py, check chapter indices and visual timings in movie.py, classroom activities in app/study.js and the displayed duration in index.html. Use a fresh cache when changing voices or speed.

## Checks

Both MP4 files decoded through the end with FFmpeg. The master contains AAC, chapter markers and selectable English text. All 45 ordered WebVTT cues match the words in the timed script. Three scenario recordings decoded successfully.

Faculty review of content, a complete human listen-through and caption review, assistive technology testing and physical-device testing remain open. WCAG 2.2 AA is a design target.
