from fastapi import FastAPI, UploadFile, File
from faster_whisper import WhisperModel
import tempfile
import os

app = FastAPI()

print("Loading Whisper Model...")

model = WhisperModel(
    "medium",
    device="cpu",
    compute_type="int8"
)

print("Whisper Model Loaded!")


@app.post("/transcribe")
async def transcribe_audio(audio: UploadFile = File(...)):

    with tempfile.NamedTemporaryFile(
        delete=False,
        suffix=".webm"
    ) as temp_file:

        content = await audio.read()

        temp_file.write(content)

        temp_path = temp_file.name

    print("\n========== WHISPER ==========")
    print("File:", audio.filename)
    print("Size:", len(content), "bytes")
    print("Path:", temp_path)

    segments, info = model.transcribe(
        temp_path,
        beam_size=5,
        vad_filter=True
    )

    transcript_parts = []

    for segment in segments:
        print(
            f"[{segment.start:.2f}s -> {segment.end:.2f}s] "
            f"{segment.text}"
        )

        transcript_parts.append(segment.text)

    transcript = " ".join(transcript_parts).strip()

    print("Language:", info.language)
    print("Transcript:", transcript)
    print("=============================\n")

    os.remove(temp_path)

    return {
        "language": info.language,
        "transcript": transcript
    }