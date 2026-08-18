require("dotenv").config();

const {
  analyzeTranscript,
} = require("./services/geminiService");

async function test() {
  try {
    const result =
      await analyzeTranscript(
        "Hello my name is Durga. I am testing my AI Voice Analyzer project."
      );

    console.log("RESULT:");
    console.log(result);

  } catch (error) {

    console.error(
      "ERROR:",
      error.message
    );

    console.error(error);
  }
}

test();