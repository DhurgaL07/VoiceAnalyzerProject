const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const analyzeTranscript = async (transcript) => {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
  });

  const prompt = `
You are an AI Communication Analyzer.

Analyze this transcript:

"${transcript}"

Return ONLY valid JSON:

{
  "correctedText": "",
  "professionalText": "",
  "grammarScore": 0,
  "communicationScore": 0,
  "confidenceScore": 0,
  "suggestions": []
}
`;

  const result = await model.generateContent(
    prompt
  );

  const response =
    result.response.text();

  return response;
};

module.exports = {
  analyzeTranscript,
};