import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors()); // 👈 این خط جادوییه
app.use(express.json());

app.post("/ask", async (req, res) => {
  const question = req.body?.message;

  if (!question) {
    return res.status(400).json({ error: "message is required" });
  }

  const response = await fetch(
    "https://api.openai.com/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        messages: [
          {
            role: "system",
            content: "تو یک دستیار آموزشی هستی که مفاهیم را ساده و دقیق توضیح می‌دهد."
          },
          {
            role: "user",
            content: question
          }
        ]
      })
    }
  );

  const data = await response.json();
  res.json(data);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("API is running on port " + PORT);
});
