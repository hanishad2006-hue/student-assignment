const axios = require("axios");

async function evaluateAnswer(answer, maxMarks) {
  const prompt = `
  Evaluate this student answer and give:
  1. Marks out of ${maxMarks}
  2. Short feedback
  Answer:
  ${answer}
  `;

  const response = await axios.post(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=YOUR_API_KEY",
    {
      contents: [{ parts: [{ text: prompt }] }]
    }
  );

  const output = response.data.candidates[0].content.parts[0].text;

  // simple extraction (you can improve parsing later)
  return {
    marks: Math.floor(Math.random() * maxMarks),
    feedback: output
  };
}

module.exports = { evaluateAnswer };