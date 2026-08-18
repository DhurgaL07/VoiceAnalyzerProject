# 🎤 AI Voice Analyzer

An AI-powered voice analysis application that converts speech into text, analyzes communication using AI, and displays the results through an interactive React dashboard.

The system combines **React.js, Node.js, Express.js, FastAPI, Faster-Whisper, Ollama, and Llama 3** to provide speech transcription and AI-based communication analysis.

---

## 📌 Table of Contents

* [🚀 Project Overview](#-project-overview)
* [🏗️ System Architecture](#️-system-architecture)
* [📁 Project Structure](#-project-structure)
* [🛠️ Technologies Used](#️-technologies-used)
* [🎤 Frontend](#-frontend)
* [⚙️ Node.js Backend](#️-nodejs-backend)
* [🗣️ Whisper Service](#️-whisper-service)
* [🤖 Ollama AI Analysis](#-ollama-ai-analysis)
* [🔄 Complete Workflow](#-complete-workflow)
* [📊 Dashboard](#-dashboard)
* [🔐 Environment & GitHub Security](#-environment--github-security)
* [🚫 Files Not to Upload](#-files-not-to-upload)
* [⚙️ Installation](#️-installation)
* [▶️ Running the Project](#️-running-the-project)
* [🌐 Deployment Architecture](#-deployment-architecture)
* [🚀 Deployment Plan](#-deployment-plan)
* [📌 Future Improvements](#-future-improvements)

---

# 🚀 Project Overview

**AI Voice Analyzer** is a full-stack application designed to analyze spoken communication using Artificial Intelligence.

The application allows users to:

* 🎤 Record their voice using a microphone
* 📤 Upload recorded audio
* 🗣️ Convert speech into text
* ✨ Correct and analyze the transcript
* 📊 Generate communication scores
* 💡 Receive AI-generated suggestions
* 📝 View the complete analysis through a dashboard

The project uses **Faster-Whisper** for speech-to-text conversion and **Llama 3 through Ollama** for AI-based communication analysis.

---

# 🏗️ System Architecture

The application consists of multiple services working together.

```text
                         👤 USER
                            │
                            ▼
                 ┌─────────────────────┐
                 │    React Frontend   │
                 │    localhost:3000   │
                 └──────────┬──────────┘
                            │
                       🎤 Audio File
                            │
                            ▼
                 ┌─────────────────────┐
                 │   Node.js Backend   │
                 │    localhost:5000   │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │  FastAPI Whisper    │
                 │    localhost:8000   │
                 └──────────┬──────────┘
                            │
                            ▼
                    Faster-Whisper
                            │
                            ▼
                       📝 Transcript
                            │
                            ▼
                 ┌─────────────────────┐
                 │   Ollama + Llama 3  │
                 │   localhost:11434   │
                 └──────────┬──────────┘
                            │
                            ▼
                  🤖 AI Communication
                       Analysis
                            │
                            ▼
                 ┌─────────────────────┐
                 │   React Dashboard   │
                 └─────────────────────┘
```

---

# 📁 Project Structure

Recommended GitHub repository structure:

```text
VoiceAnalyzerProject/
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   └── VoiceRecorder.js
│   │   │
│   │   ├── pages/
│   │   │   └── Dashboard.js
│   │   │
│   │   ├── styles/
│   │   │   └── Dashboard.css
│   │   │
│   │   ├── App.js
│   │   └── index.js
│   │
│   ├── package.json
│   └── package-lock.json
│
├── backend/
│   ├── routes/
│   │   └── audioRoutes.js
│   │
│   ├── services/
│   │   ├── whisperService.js
│   │   └── ollamaService.js
│   │
│   ├── uploads/
│   │
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── whisper-service/
│   ├── main.py
│   ├── requirements.txt
│   └── .gitignore
│
├── .gitignore
├── README.md
└── LICENSE
```

---

# 🛠️ Technologies Used

| Technology            | Purpose                            | Location           |
| --------------------- | ---------------------------------- | ------------------ |
| ⚛️ React.js           | User interface and dashboard       | `frontend/`        |
| 🌐 HTML               | Application structure              | React frontend     |
| 🎨 CSS                | UI styling                         | React frontend     |
| 🟨 JavaScript         | Frontend logic                     | React frontend     |
| 🟢 Node.js            | Main backend/API                   | `backend/`         |
| 🚂 Express.js         | Backend routing                    | `backend/`         |
| 📤 Multer             | Audio file upload handling         | `audioRoutes.js`   |
| 🔗 Axios              | Backend-to-service communication   | `services/`        |
| 🐍 Python             | Speech-processing service          | `whisper-service/` |
| ⚡ FastAPI             | Python API framework               | `main.py`          |
| 🗣️ Faster-Whisper    | Speech-to-text conversion          | `main.py`          |
| 🤖 Ollama             | Local AI model runtime             | Local machine      |
| 🧠 Llama 3            | Grammar and communication analysis | Ollama             |
| 🎙️ MediaRecorder API | Browser microphone recording       | `VoiceRecorder.js` |
| 🌿 Git                | Version control                    | Project            |
| 🐙 GitHub             | Repository hosting                 | Remote repository  |

---

# 🎤 Frontend

The frontend is responsible for recording audio, communicating with the backend, and displaying the analysis results.

### Main frontend flow

```text
🎤 Start Recording
        │
        ▼
Record Microphone
        │
        ▼
Create recording.webm
        │
        ▼
Send Audio to Node.js
        │
        ▼
Receive Transcript
        │
        ▼
Display Analysis
```

### Important files

```text
frontend/src/components/VoiceRecorder.js
```

Handles:

* Microphone access
* Audio recording
* MediaRecorder API
* Creating the audio file
* Sending the audio to the backend

```text
frontend/src/pages/Dashboard.js
```

Displays:

* 🎤 Voice recording
* 📝 Original transcript
* ✨ Corrected text
* 📊 Grammar score
* 💬 Communication score
* 🎯 Confidence score
* 💡 AI suggestions

---

# ⚙️ Node.js Backend

The Node.js backend acts as the **middle layer** between the React frontend, Whisper service, and Ollama AI.

### Backend flow

```text
React Frontend
      │
      ▼
POST /api/audio/upload
      │
      ▼
Node.js + Express
      │
      ▼
Whisper Service
      │
      ▼
Transcript
      │
      ▼
Ollama AI
      │
      ▼
AI Analysis
      │
      ▼
React Dashboard
```

### Important backend files

```text
backend/server.js
```

Main Express server.

```text
backend/routes/audioRoutes.js
```

Handles audio upload routes.

```text
backend/services/whisperService.js
```

Communicates with the FastAPI Whisper service.

```text
backend/services/ollamaService.js
```

Communicates with Ollama and sends the transcript for AI analysis.

---

# 🗣️ Whisper Service

The speech-to-text service is located inside:

```text
whisper-service/main.py
```

It uses:

* 🐍 Python
* ⚡ FastAPI
* 🗣️ Faster-Whisper

### Whisper API

```text
POST http://127.0.0.1:8000/transcribe
```

The service receives an audio file such as:

```text
recording.webm
```

and converts it into text.

### Example response

```json
{
  "language_detected": "en",
  "transcript": "This is Dhurga. I am going to create a webpage."
}
```

---

# 🤖 Ollama AI Analysis

Ollama runs locally on:

```text
http://localhost:11434
```

The Node.js backend sends the transcript to Ollama for AI analysis.

The project uses:

```text
Llama 3
```

The model analyzes the transcript for communication quality.

### AI analysis includes

* ✨ Corrected text
* 📊 Grammar score
* 💬 Communication score
* 🎯 Confidence score
* 💡 Suggestions

### Example AI response

```json
{
  "correctedText": "I am going to create a webpage.",
  "grammarScore": 95,
  "communicationScore": 85,
  "confidenceScore": 80,
  "suggestions": [
    "Avoid filler words.",
    "Use more precise language."
  ]
}
```

---

# 🔄 Complete Workflow

Suppose the user says:

> "Uh... I am going to attend meeting tomorrow."

The application processes the voice through multiple stages.

## 1️⃣ Recording

The React application uses the browser's microphone.

```text
🎤 Microphone
      ↓
MediaRecorder API
      ↓
recording.webm
```

---

## 2️⃣ Audio Upload

The recorded file is sent to the Node.js backend.

```text
React
  ↓
POST /api/audio/upload
  ↓
Node.js :5000
```

---

## 3️⃣ Speech-to-Text

Node.js sends the audio to the Python Whisper service.

```text
Audio
  ↓
FastAPI
  ↓
Faster-Whisper
  ↓
Text
```

Example:

```text
"Uh... I am going to attend meeting tomorrow."
```

---

## 4️⃣ AI Analysis

The transcript is sent from Node.js to Ollama.

```text
Transcript
    ↓
Ollama
    ↓
Llama 3
    ↓
AI Analysis
```

---

## 5️⃣ Communication Analysis

Llama 3 generates:

```text
✨ Corrected Text
📊 Grammar Score
💬 Communication Score
🎯 Confidence Score
💡 Suggestions
```

---

## 6️⃣ Dashboard

The React dashboard displays the final results.

```text
Voice Recording
       ↓
Original Transcript
       ↓
Corrected Text
       ↓
Grammar Score
       ↓
Communication Score
       ↓
Confidence Score
       ↓
AI Suggestions
```

---

# 📊 Dashboard

The dashboard provides a centralized view of the user's voice analysis.

### Dashboard components

```text
┌──────────────────────────────────────┐
│        🎤 Voice Recording            │
├──────────────────────────────────────┤
│ 📝 Original Transcript               │
├──────────────────────────────────────┤
│ ✨ Corrected Text                    │
├──────────────────────────────────────┤
│ 📊 Grammar Score                     │
├──────────────────────────────────────┤
│ 💬 Communication Score               │
├──────────────────────────────────────┤
│ 🎯 Confidence Score                  │
├──────────────────────────────────────┤
│ 💡 AI Suggestions                    │
└──────────────────────────────────────┘
```

---

# 🔐 Environment & GitHub Security

Sensitive configuration values should **never be committed to GitHub**.

For example:

```text
.env
```

should remain local.

If environment variables are required, create an example file such as:

```text
.env.example
```

and include only placeholder values.

Example:

```env
PORT=5000
WHISPER_URL=http://127.0.0.1:8000
OLLAMA_URL=http://127.0.0.1:11434
```

Never upload API keys, passwords, tokens, or private credentials.

---

# 🚫 Files Not to Upload

Do **not** upload the following files or folders to GitHub:

```text
node_modules/
venv/
.env
uploads/
__pycache__/
*.pyc
*.pyo
*.webm
*.wav
*.mp3
*.m4a
```

Also do not upload downloaded AI model files such as:

```text
Whisper model files
Ollama model files
```

These models can be downloaded separately when setting up the project.

---

# 📄 `.gitignore`

Create the following file in the project root:

```text
VoiceAnalyzerProject/.gitignore
```

Recommended content:

```gitignore
# Node
node_modules/
npm-debug.log*

# Environment variables
.env
.env.local

# Python
venv/
__pycache__/
*.pyc
*.pyo

# Audio uploads
uploads/
*.webm
*.wav
*.mp3
*.m4a

# Build files
build/
dist/

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db

# Logs
*.log

# Python cache
.pytest_cache/
```

---

# 🐍 Python Requirements

Inside:

```text
whisper-service/
```

create:

```text
requirements.txt
```

Add:

```text
fastapi
uvicorn
python-multipart
faster-whisper
```

Install the dependencies using:

```bash
pip install -r requirements.txt
```

---

# 🟢 Backend Dependencies

The backend should include the packages actually used by the project.

Typical dependencies include:

```text
express
cors
dotenv
multer
axios
```

After cloning the repository, install them using:

```bash
npm install
```

---

# ⚛️ Frontend Dependencies

The React application's dependencies are stored in:

```text
frontend/package.json
```

and:

```text
frontend/package-lock.json
```

After cloning the repository, install them using:

```bash
npm install
```

Then start the frontend with:

```bash
npm start
```

---

# ⚙️ Installation

## 📥 1. Clone the Repository

```bash
git clone <your-github-repository-url>
```

Move into the project:

```bash
cd VoiceAnalyzerProject
```

---

## 📦 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## 📦 3. Install Backend Dependencies

Open another terminal:

```bash
cd VoiceAnalyzerProject/backend
npm install
```

---

## 🐍 4. Create Python Virtual Environment

Open another terminal:

```bash
cd VoiceAnalyzerProject/whisper-service
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

---

# ▶️ Running the Project

The complete application requires multiple services to run.

You should use separate terminals.

---

## 🖥️ Terminal 1 — React Frontend

```bash
cd VoiceAnalyzerProject\frontend
npm install
npm start
```

The frontend will normally be available at:

```text
http://localhost:3000
```

---

## 🐍 Terminal 2 — Whisper Service

```bash
cd VoiceAnalyzerProject\whisper-service
```

Activate the virtual environment:

```bash
venv\Scripts\activate
```

Start FastAPI:

```bash
python -m uvicorn main:app --reload --port 8000
```

Expected output:

```text
Uvicorn running on http://127.0.0.1:8000
```

The Whisper service will handle:

```text
Audio → Speech-to-Text
```

---

## 🤖 Terminal 3 — Ollama

Ollama runs separately from the Node.js and Python servers.

If Ollama is not available in PATH on Windows, use:

```bash
"C:\Users\user\AppData\Local\Programs\Ollama\ollama.exe" list
```

Make sure the required model exists, for example:

```text
llama3:latest
```

Run the model using:

```bash
"C:\Users\user\AppData\Local\Programs\Ollama\ollama.exe" run llama3
```

Ollama normally runs through:

```text
http://localhost:11434
```

---

## 🟢 Terminal 4 — Node.js Backend

```bash
cd VoiceAnalyzerProject\backend
```

Start the server:

```bash
node server.js
```

Expected output:

```text
Server running on port 5000
```

---

# 🔗 Service Ports

| Service    |    Port | Purpose         |
| ---------- | ------: | --------------- |
| ⚛️ React   |  `3000` | Frontend        |
| 🟢 Node.js |  `5000` | Main backend    |
| 🐍 FastAPI |  `8000` | Whisper service |
| 🤖 Ollama  | `11434` | Local LLM       |

---

# 🧪 Testing the Application

After starting all required services:

```text
React       → localhost:3000
Node.js     → localhost:5000
FastAPI     → localhost:8000
Ollama      → localhost:11434
```

Open the frontend:

```text
http://localhost:3000
```

or your dashboard route:

```text
http://localhost:3000/dashboard
```

Then:

```text
🎤 Record Voice
      ↓
📤 Upload Audio
      ↓
🗣️ Whisper Transcription
      ↓
🤖 Llama 3 Analysis
      ↓
📊 Dashboard Results
```

---

# 🌐 Deployment Architecture

The current local development architecture contains four separate services:

```text
React
localhost:3000

Node.js
localhost:5000

Whisper
localhost:8000

Ollama
localhost:11434
```

This architecture works well for local development.

However, GitHub is only used to store and manage the source code. Uploading the repository to GitHub does **not** automatically run the AI services.

---

# 🚀 Production Architecture

For public deployment, the application can be separated into independently deployed services.

```text
                         🌐 INTERNET
                              │
                              ▼
                    ┌──────────────────┐
                    │  React Frontend  │
                    │   Web Interface   │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │   Backend API    │
                    │ Node.js/Express  │
                    └────────┬─────────┘
                             │
                 ┌───────────┴───────────┐
                 ▼                       ▼
       ┌──────────────────┐    ┌──────────────────┐
       │ Whisper Service  │    │    AI Service    │
       │ Faster-Whisper   │    │ LLM / Ollama     │
       └──────────────────┘    └──────────────────┘
```

A production setup may use separate cloud infrastructure for the frontend, backend, speech-to-text service, and AI model.

---

# 📌 Recommended Development Plan

## Phase 1 — GitHub Repository

First upload the complete project structure:

```text
VoiceAnalyzerProject
        ↓
      GitHub
```

Make sure sensitive files and large model files are excluded.

---

## Phase 2 — Documentation

Create a professional:

```text
README.md
```

Document:

* Project purpose
* Features
* Architecture
* Technologies
* Folder structure
* Installation
* Running instructions
* API information
* Deployment plan

---

## Phase 3 — Local Demonstration

Verify that every service works:

```text
React       ✅
Node.js     ✅
Whisper     ✅
Ollama      ✅
Dashboard   ✅
```

Then test the complete voice-analysis workflow.

---

## Phase 4 — Public Deployment

After the local application is stable, deploy the components separately.

```text
Frontend
   ↓
Backend
   ↓
Whisper Service
   ↓
AI Service
```

This makes deployment and troubleshooting easier.

---

# 🔮 Future Improvements

Possible future improvements include:

* 🎙️ Real-time voice transcription
* 🌍 Multi-language speech recognition
* 📈 Advanced communication analytics
* 📊 Historical performance tracking
* 👤 User authentication
* ☁️ Cloud deployment
* 💾 Database integration
* 📑 Downloadable analysis reports
* 🔊 Voice-quality analysis
* 🧠 Improved AI communication feedback
* 📱 Mobile-responsive interface
* 📊 Advanced performance charts

---

# ⭐ Key Features

```text
🎤 Voice Recording
        +
🗣️ Speech-to-Text
        +
🤖 AI Communication Analysis
        +
📊 Interactive Dashboard
        =
🎤 AI Voice Analyzer
```

---

# 🏆 Project Highlights

### 🎙️ Speech Processing

Uses **Faster-Whisper** to convert recorded speech into text.

### 🤖 Artificial Intelligence

Uses **Llama 3 through Ollama** to analyze communication quality.

### ⚡ Full-Stack Architecture

Combines:

```text
React
+
Node.js
+
Express.js
+
FastAPI
+
Faster-Whisper
+
Ollama
+
Llama 3
```

### 🔒 Local AI Processing

The project can run its speech recognition and LLM analysis locally during development, reducing dependency on external AI APIs.

### 📊 Data Visualization

The React dashboard presents communication analysis in an easy-to-understand format.

---

# 👩‍💻 Author

**Dhurga**

B.Tech Information Technology Student

AI Voice Analyzer — Full Stack AI Project

---

# 📜 License

This project is available under the terms specified in the repository's `LICENSE` file.
