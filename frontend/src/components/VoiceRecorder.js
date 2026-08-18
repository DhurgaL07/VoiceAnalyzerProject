import { useState, useRef } from "react";

function VoiceRecorder({ onAnalysisUpdate }) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");
  const [loading, setLoading] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const streamRef = useRef(null);
  const timerRef = useRef(null);

  const uploadAudio = async (audioBlob) => {
    try {
      setLoading(true);

      console.log(
        "Uploading Audio Size:",
        audioBlob.size
      );

      const formData = new FormData();

      formData.append(
        "audio",
        audioBlob,
        "recording.webm"
      );

      const uploadResponse = await fetch(
        "http://localhost:5000/api/audio/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadData =
        await uploadResponse.json();

      console.log(
        "Upload Response:",
        uploadData
      );

      console.log(
        "TRANSCRIPT RECEIVED:",
        uploadData.transcript
      );

      setTranscript(
        uploadData.transcript || ""
      );

      const dashboardData = {
        transcript:
          uploadData.transcript || "",

        correctedText:
          uploadData.analysis
            ?.correctedText || "",

        grammarScore:
          uploadData.analysis
            ?.grammarScore || 0,

        communicationScore:
          uploadData.analysis
            ?.communicationScore || 0,

        confidenceScore:
          uploadData.analysis
            ?.confidenceScore || 0,

        suggestions:
          uploadData.analysis
            ?.suggestions || [],
      };

      console.log(
        "SENDING TO DASHBOARD:",
        dashboardData
      );

      if (onAnalysisUpdate) {
        onAnalysisUpdate(
          dashboardData
        );
      }

    } catch (error) {

      console.error(
        "Upload Error:",
        error
      );

      alert(
        "Voice analysis failed"
      );

    } finally {

      setLoading(false);

    }
  };

  const startRecording = async () => {
    try {

      const stream =
        await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });

      streamRef.current = stream;

      console.log(
        "Microphone Access Granted"
      );

      const recorder =
        new MediaRecorder(stream);

      mediaRecorderRef.current =
        recorder;

      audioChunksRef.current = [];

      recorder.ondataavailable =
        (event) => {

          console.log(
            "Chunk Size:",
            event.data.size
          );

          if (
            event.data.size > 0
          ) {
            audioChunksRef.current.push(
              event.data
            );
          }
        };

      recorder.onstop =
        async () => {

          const blob =
            new Blob(
              audioChunksRef.current,
              {
                type:
                  "audio/webm",
              }
            );

          console.log(
            "Final Blob Size:",
            blob.size
          );

          const url =
            URL.createObjectURL(
              blob
            );

          setAudioURL(url);

          await uploadAudio(
            blob
          );

          if (
            streamRef.current
          ) {
            streamRef.current
              .getTracks()
              .forEach(
                (track) =>
                  track.stop()
              );
          }
        };

      recorder.start(1000);

      setIsRecording(true);

      setRecordingTime(0);

      timerRef.current =
        setInterval(() => {

          setRecordingTime(
            (prev) => prev + 1
          );

        }, 1000);

    } catch (error) {

      console.error(error);

      alert(
        "Unable to access microphone"
      );
    }
  };

  const stopRecording = () => {

    if (timerRef.current) {

      clearInterval(
        timerRef.current
      );

    }

    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !==
        "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }

    setIsRecording(false);
  };

  return (
    <div>

      {!isRecording ? (

        <button
          className="record-btn"
          onClick={startRecording}
        >
          🎤 Start Recording
        </button>

      ) : (

        <button
          className="stop-btn"
          onClick={stopRecording}
        >
          ⏹ Stop Recording
        </button>

      )}

      {isRecording && (

        <div
          className="recording-timer"
          style={{
            marginTop: "12px",
            display: "inline-block",
            padding: "10px 16px",
            borderRadius: "12px",
            background:
              "rgba(239,68,68,0.15)",
            border:
              "1px solid #ef4444",
            color: "#ef4444",
            fontWeight: "700",
            fontSize: "14px",
          }}
        >
          🔴 Recording:
          {" "}
          {recordingTime}s
        </div>

      )}

      <br />
      <br />
      {audioURL && (

      <audio
        controls
        preload="metadata"
        src={audioURL}
        onLoadedMetadata={(e) => {
          console.log(
            "Duration:",
            e.target.duration
          );
        }}
      />

      )}

      <br />
      <br />

      {loading && (

        <h3>
          🔄 Analyzing Voice...
        </h3>

      )}

      {!loading &&
        transcript && (

        <>
          <h3>
            📝 Transcript
          </h3>

          <textarea
            className="transcript-box"
            value={transcript}
            readOnly
            rows="6"
          />
        </>

      )}

    </div>
  );
}

export default VoiceRecorder;