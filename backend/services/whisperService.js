const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

const transcribeAudio = async (filePath) => {
  const form = new FormData();

  form.append(
    "audio",
    fs.createReadStream(filePath)
  );

  const response = await axios.post(
    "http://127.0.0.1:8000/transcribe",
    form,
    {
      headers: form.getHeaders(),
    }
  );

  return response.data;
};

module.exports = {
  transcribeAudio,
};