import axios from "axios";

export async function generateAI(prompt: string) {
  const res = await axios.post("http://localhost:11434/api/generate", {
    model: "llama3.1:8b",
    prompt,
    stream: false,
  });

  return res.data.response.trim();
}
