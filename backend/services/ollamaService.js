const axios = require("axios");

const analyzeTranscript = async (transcript) => {
  try {
    const prompt = `
You are an AI Communication Coach.

Analyze the transcript below.

Transcript:
"${transcript}"

IMPORTANT:
Return ONLY valid JSON.
Do not add explanations.
Do not add markdown.
Do not add \`\`\`json.

Example:

{
  "correctedText":"I am going to attend the meeting tomorrow.",
  "grammarScore":85,
  "communicationScore":80,
  "confidenceScore":75,
  "suggestions":[
    "Avoid filler words.",
    "Use professional language."
  ]
}
`;

    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llama3",
        prompt,
        stream: false,
      }
    );

    const rawResponse = response.data.response;

    console.log("\n===== OLLAMA RESPONSE =====\n");
    console.log(rawResponse);
    console.log("\n===========================\n");

    // Extract JSON even if model adds extra text
    const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error("No JSON found in Ollama response");
    }

    const parsed = JSON.parse(jsonMatch[0]);

    return {
      correctedText:
        parsed.correctedText || transcript,

      grammarScore:
        parsed.grammarScore || 0,

      communicationScore:
        parsed.communicationScore || 0,

      confidenceScore:
        parsed.confidenceScore || 0,

      suggestions:
        parsed.suggestions || [],
    };

  } catch (error) {
    console.error("OLLAMA ERROR:", error.message);

    return {
      correctedText: transcript,
      grammarScore: 0,
      communicationScore: 0,
      confidenceScore: 0,
      suggestions: [
        "AI Analysis Failed"
      ],
    };
  }
};

module.exports = {
  analyzeTranscript,
};