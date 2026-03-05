// const express = require("express");
// const router = express.Router();
// const OpenAI = require("openai");
// require("dotenv").config();

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// router.post("/compare", async (req, res) => {
//   try {
//     const { machines } = req.body;

//     if (!machines || machines.length < 2) {
//       return res.status(400).json({ error: "At least 2 machines required" });
//     }

//     const machineDetails = machines.map(m =>
//       `Name: ${m.name}, Price: $${m.price}, Status: ${m.machineStatus}`
//     ).join("\n");

//     const completion = await openai.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "system",
//           content: "You are an expert coffee machine comparison assistant."
//         },
//         {
//           role: "user",
//           content: `Compare these coffee machines in detail and suggest which is better for office use:\n\n${machineDetails}`
//         }
//       ],
//     });

//     res.json({
//       reply: completion.choices[0].message.content
//     });

//   } catch (error) {
//     console.error("🔥 AI ERROR:", error.response?.data || error.message);
//     res.status(500).json({ error: "AI comparison failed" });
//   }
// });

// module.exports = router;