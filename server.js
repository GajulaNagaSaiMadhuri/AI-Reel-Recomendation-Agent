const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/api/analyze", async (req, res) => {
  try {
    const { reels } = req.body;

    if (!reels || reels.length === 0) {
      return res.status(400).json({
        error: "No Reel data provided"
      });
    }

    const prompt = `
You are ReelMind AI, an intelligent technology content recommendation agent.

Your task is to analyze ALL Reel interactions together and infer the student's
UNDERLYING technology interest.

IMPORTANT:
Do NOT use simple keyword matching.

Do NOT assume:
"Java Reel -> recommend Java Reel"

Instead, reason across:
- content topic
- context
- watch percentage
- likes
- saves
- skips
- patterns across multiple Reels

The goal is to identify the broader interest behind the behavior.

For example:

Java programming meme
+ software engineer lifestyle
+ coding interview joke
+ DSA problem
+ developer laptop comparison

should lead to a broader interest such as:

"Software Engineering & Technology"

rather than simply "Java".

ENGAGEMENT RULES:

High watch completion indicates stronger interest.

Liked content indicates positive interest.

Saved content indicates strong usefulness/value.

Skipped content should significantly reduce the importance of that topic.

Low watch percentage should reduce interest strength.

Repeated related themes should increase confidence.

QUALITY RULES:

Do NOT recommend generic career hype.

Avoid recommendations such as:
"10 AI tools that will get you a job"
"5 AI tools that guarantee employment"
"Become a millionaire with AI"

Prefer:
- educational
- practical
- technically meaningful
- career-relevant without hype
- engaging technology content

The recommendation should be related to the broader detected interest,
but should NOT simply repeat the exact topic of the current Reel.

For example:

If the student likes Java + DSA + software engineering,
a good recommendation could be:

"How DSA Concepts Power Real Software Systems"

NOT:

"Another Java Programming Meme"

The recommendation should teach something useful.

REEL DATA:

${JSON.stringify(reels, null, 2)}

Return ONLY valid JSON.

Use EXACTLY this structure:

{
  "currentReel": "title of the most relevant current Reel",
  "interestDetected": "broader underlying technology interest",
  "why": "clear explanation using evidence from multiple Reels",
  "recommendedTechReel": "specific useful technology Reel title",
  "category": "AI | DSA | Java | HLD | Cybersecurity | Cloud | Hardware | Career | Other",
  "whyThisRecommendation": "explain why this recommendation matches the broader interest",
  "difficulty": "Beginner | Intermediate | Advanced",
  "confidence": "High | Medium | Low",
  "secondaryInterests": [
    "interest 1",
    "interest 2",
    "interest 3"
  ]
}

QUALITY CHECK BEFORE RESPONDING:

1. Is the interest broader than a single keyword?
2. Is the recommendation educational?
3. Is it connected to multiple Reel signals?
4. Is it different from simply repeating the current Reel?
5. Did skipped/hype content reduce its influence?
6. Does the recommendation provide actual technology value?

If any answer is NO, improve the recommendation before returning JSON.
`;
    const model = genAI.getGenerativeModel({
      model: "gemini-3.6-flash"
    });

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    const cleaned = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const analysis = JSON.parse(cleaned);

    res.json(analysis);

  } catch (error) {
    console.error("Gemini error:", error);

    res.status(500).json({
      error: "Failed to analyze Reel data",
      details: error.message
    });
  }
});

app.get("/", (req, res) => {
  res.json({
    message: "ReelMind AI backend is running"
  });
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});