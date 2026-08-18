require("dotenv").config();

const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function test() {
  try {
    const response =
      await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content:
              "Reply with exactly: OpenAI Connected Successfully",
          },
        ],
      });

    console.log(
      response.choices[0].message.content
    );
  } catch (error) {
    console.error("ERROR:");
    console.error(error.message);
  }
}

test();