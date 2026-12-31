"""Levels, beat and lift of the demo song, 30 times a second, for the plugins on the STZLyrics page.

Uses the analysis of the app itself:
  ffmpeg -i public/lyrics/cold-preview.m4a -f f32le -ac 2 cold.f32
  <stzlyrics>/backend/.venv/Scripts/python scripts/lyrics-bands.py <stzlyrics>/backend cold.f32
Each frame is 61 levels ((dB + 110) * 2.3), then beat and lift, one byte each.
"""
import sys

import numpy as np

sys.path.insert(0, sys.argv[1])
from stzlyrics.pulse import Pulse  # noqa: E402
from stzlyrics.spectrum import Analyzer  # noqa: E402

RATE, FPS, LINES = 44_100, 30, 61
AHEAD = 0.035  # the transforms look back; this puts what they see in the middle
audio = np.fromfile(sys.argv[2], np.float32).reshape(-1, 2)
frames = int(len(audio) / RATE * FPS)
analyzer, pulse = Analyzer(RATE, LINES, "fast"), Pulse(RATE)
out = np.zeros((frames, LINES + 2), np.uint8)
# The first round only warms up, so the loop has no seam.
position = 0
for turn in range(2):
    for i in range(frames):
        end = int((i / FPS + AHEAD) * RATE) + turn * len(audio)
        chunk = audio.take(range(position, end), axis=0, mode="wrap")
        position = end
        analyzer.feed(chunk)
        pulse.feed(chunk)
        beat, lift = pulse.advance(1 / FPS)
        out[i, :LINES] = np.clip((analyzer.levels() + 110) * 2.3, 0, 255)
        out[i, LINES:] = round(beat * 255), round(lift * 255)
out.tofile("public/lyrics/cold-bands.bin")
print(frames, "frames,", out.nbytes, "bytes; loudest", out[:, :LINES].max() / 2.3 - 110, "dB; beat", out[:, LINES].mean() / 255)
