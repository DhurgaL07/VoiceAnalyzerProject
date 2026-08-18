const axios = require("axios");

const analyzeText = async (text) => {
  try {
    const prompt = `
You are a professional English grammar and communication expert.

Return ONLY valid JSON.

Example:

{
  "correctedText": "I want to get a job in a software company.",
  "grammarScore": 90,
  "communicationScore": 85,
  "confidenceScore": 80,
  "suggestions": [
    "Use more specific wording."
  ]
}

Analyze the following text:

${text}

Rules:
- Fix grammar mistakes
- Improve clarity
- Remove filler words like "uh" and "um"
- Make it professional
- Return ONLY JSON
`;

    const response = await axios.post(
      "http://127.0.0.1:11434/api/generate",
      {
        model: "llama3",
        prompt,
        stream: false,
      }
    );

    const raw = response.data.response;

    console.log("\n==============================");
    console.log("RAW AI RESPONSE:");
    console.log(raw);
    console.log("==============================\n");

    const jsonStart = raw.indexOf("{");
    const jsonEnd = raw.lastIndexOf("}");

    if (jsonStart === -1 || jsonEnd === -1) {
      throw new Error("No JSON found in AI response");
    }

    const jsonString = raw.substring(
      jsonStart,
      jsonEnd + 1
    );

    console.log("JSON STRING:");
    console.log(jsonString);

    const result = JSON.parse(jsonString);

    console.log("PARSED RESULT:");
    console.log(result);

    return result;

  } catch (error) {

    console.error("\nAI ANALYSIS ERROR:");
    console.error(error.message);

    if (error.response) {
      console.error("OLLAMA RESPONSE:");
      console.error(error.response.data);
    }

    return {
      correctedText: text,
      grammarScore: 0,
      communicationScore: 0,
      confidenceScore: 0,
      suggestions: [
        "AI Analysis Failed"
      ],
    };
  }
};

module.exports = { analyzeText };