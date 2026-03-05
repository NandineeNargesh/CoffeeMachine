
const axios = require("axios");
 
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const machineRoutes = require('./routes/machineRoutes');
require('dotenv').config();
const User = require('./models/User');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use('/api/machines', machineRoutes);

app.use('/uploads', express.static('uploads')); 
// Database Connection Logic
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected Successfully!"))
    .catch((err) => console.log("❌ Database Connection Error:", err));

app.get('/', (req, res) => {
    res.send("Coffee Machine Server is Running!");
});

app.post('/api/users/login', async (req, res) => {
    try {
        const { email } = req.body;
        console.log("🔍 Login attempt for:", email);

        // 1. Pehle database mein check karo (Admin, L1, L2 ke liye)
        const user = await User.findOne({ email: { $regex: new RegExp(`^${email.trim()}$`, 'i') } });

        if (user) {
            console.log("✅ Staff User found:", user.role);
            return res.status(200).json(user);
        } else {
            // 2. AGAR NAHI MILA -> Automatically make them a GUEST
            console.log("👤 New User! Treating as Guest:", email);
            
            // On-the-fly Guest object (Atlas mein save karne ki zarurat nahi)
            const guestData = {
                name: email.split('@')[0], 
                email: email,
                role: 'Guest'
            };
            return res.status(200).json(guestData);
        }
    } catch (err) {
        console.error("🔥 Server Error:", err.message);
        res.status(500).json({ error: err.message });
    }
});

app.post("/api/ai-test", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: message }],
          },
        ],
      }
    );

    const text =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No AI response";

    res.json({ reply: text });

  } catch (error) {
    console.error("🔥 GEMINI ERROR:", error.response?.data || error.message);
    res.status(500).json({ error: "AI failed" });
  }
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
 
});