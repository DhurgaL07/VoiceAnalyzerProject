import axios from "axios";

const API_URL =
  "http://localhost:5000/api/audio/upload";

export const uploadAudio = async (file) => {
  const formData = new FormData();

  formData.append("audio", file);

  const response = await axios.post(
    API_URL,
    formData
  );

  return response.data;
};