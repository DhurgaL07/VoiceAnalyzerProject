import { useState, useRef } from "react";

function VoiceRecorder({ onAnalysisUpdate }) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");
  const [transcript, setTranscript] = useState("");
  const [language, setLanguage] = useState("");
  const [loading, setLoading] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const uploadAudio = async (audioBlob) => {
    try {
      setLoading(true);

      const formData = new FormData();

      formData.append(
        "audio",
        audioBlob,
        "recording.webm"
      );

      const response = await fetch(
        "http://localhost:5000/api/audio/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error(
          `HTTP Error: ${response.status}`
        );
      }

      const data = await response.json();

      console.log("Backend Response:", data);

      if (data.success) {

        setTranscript(data.transcript);

        setLanguage(
          data.language || "English"
        );

        // SEND DATA TO DASHBOARD

        if (onAnalysisUpdate) {
          onAnalysisUpdate({
            transcript: data.transcript,
            correctedText:
              data.analysis?.correctedText || "",
            grammarScore:
              data.analysis?.grammarScore || 0,
            communicationScore:
              data.analysis?.communicationScore || 0,
            confidenceScore:
              data.analysis?.confidenceScore || 0,
            suggestions:
              data.analysis?.suggestions || [],
          });
        }

      } else {
        alert(
          data.message ||
            "Transcription failed"
        );
      }

    } catch (error) {
      console.error(error);

      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const startRecording = async () => {
    try {
      const stream =
        await navigator.mediaDevices.getUserMedia({
          audio: true,
        });

      const mediaRecorder =
        new MediaRecorder(stream);

      mediaRecorderRef.current =
        mediaRecorder;

      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (
        event
      ) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(
            event.data
          );
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(
          audioChunksRef.current,
          {
            type: "audio/webm",
          }
        );

        const url =
          URL.createObjectURL(audioBlob);

        setAudioURL(url);

        await uploadAudio(audioBlob);
      };

      mediaRecorder.start();

      setIsRecording(true);

    } catch (error) {
      console.error(error);

      alert(
        "Unable to access microphone"
      );
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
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

      <br />
      <br />

      {audioURL && (
        <audio
          controls
          src={audioURL}
        />
      )}

      <br />
      <br />

      {loading && (
        <h3>Analyzing Voice...</h3>
      )}

      {!loading && language && (
        <div className="language-box">
          🌐 Language: {language}
        </div>
      )}

      <textarea
        value={transcript}
        readOnly
        rows="6"
        placeholder="Transcript will appear here..."
      />
    </div>
  );
}

export default VoiceRecorder;