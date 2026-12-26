import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDB from "./config/db.js";
import userRoute from "./routes/user.route.js";
import { GoogleGenAI } from "@google/genai";

const app = express();

const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// ================= AI TEST =================


// const testAI = async () => {
//   try {
//     console.log("Testing Gemini API...");

//     if (!process.env.GEMINI_API_KEY) {
//       throw new Error("GEMINI_API_KEY is missing from .env");
//     }

//     const response = await ai.models.generateContent({
//       model: "gemini-3.8-flash",
//       contents: "Reply with exactly: Gemini API is working",
//     });

//     console.log("Gemini API Success!");
//     console.log("Response:", response.text);

//   } catch (error) {
//     console.error("Gemini API Failed!");
//     console.error("Status:", error.status);
//     console.error("Message:", error.message);
//     console.error("Details:", error);
//   }
// };

// testAI();


// Routes
app.use("/api/user", userRoute);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
