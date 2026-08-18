import sys
from faster_whisper import WhisperModel

audio_file = sys.argv[1]

model = WhisperModel(
    "base",
    compute_type="int8"
)

segments, info = model.transcribe(audio_file)

text = ""

for segment in segments:
    text += segment.text + " "

print(text.strip())