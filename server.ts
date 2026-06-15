import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Body parsing middleware
app.use(express.json());

// Initialize Gemini client lazily to prevent server crash if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured in your Secrets / Environment.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API: Analyze suspect behavior patterns
app.post("/api/analyze-cheat", async (req, res) => {
  try {
    const {
      suspectName = "Unknown Player",
      steamId = "Not provided",
      evidenceType = "aim",
      gameLog = "",
      customNotes = "",
      suspicionScore = 50,
    } = req.body;

    const ai = getGeminiClient();

    const analysisPrompt = `
You are the advanced Automated VACnet Telemetry AI analyst developed by harvestCS2.ru.
Analyze the following Counter-Strike 2 suspect report for potential cheats:

Suspect Steam Name: ${suspectName}
Suspect SteamID: ${steamId}
Primary Suspicion Type: ${evidenceType}
Evidence / Logs Submitted: ${gameLog ? `"${gameLog}"` : "None provided"}
User Custom Notes / Context: "${customNotes}"
Manual Questionnaire Suspicion Score: ${suspicionScore}%

Based on this, generate a comprehensive diagnostic report. You must structure your model response strictly in valid JSON format. Provide the following attributes in your JSON object:
1. "detectedCheats": A list of predicted cheat systems (e.g., "Aimbot / Micro-Flick Assistance", "ESP / Wallhacking", "Radar Hack", "Spinbot / Anti-Aim", "Triggerbot", "None - Clean Playstyle").
2. "probabilityScore": An exact percentage (number between 0 and 100) detailing the likelihood of cheats being active.
3. "verdict": One of: "DEFINITIVE CHEATING", "HIGHLY SUSPICIOUS (WATCH DEMO)", "MINOR SUSPICION", "CLEAN / LEGITIMATE".
4. "telemetryAnalysis": A detailed paragraph explaining how the telemetry markers (hit ratios, pre-fire delays, mouse-flick timings, vertical spray correction, skeleton alignment) align with modern private or public CS2 cheats. Talk about harvestCS2.ru advanced detection algorithms.
5. "visualReconstruction": A description of how their cheat overlay probably looks on their screen (e.g., bounding boxes, skeleton wireframe structure, sound ripple indicators, fov circles).
6. "recommendedActions": A list of 3 actionable steps the player should take to submit this player for permanent banning (e.g., reports, specific demo ticks to review, VACnet flags).

Ensure your output is strictly a single, clean JSON object. Do not wrap it in markdown code blocks like \`\`\`json. Just return raw JSON.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: analysisPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["detectedCheats", "probabilityScore", "verdict", "telemetryAnalysis", "visualReconstruction", "recommendedActions"],
          properties: {
            detectedCheats: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of identified cheat types or 'None'"
            },
            probabilityScore: {
              type: Type.INTEGER,
              description: "Confidence percentage of cheating from 0 to 100"
            },
            verdict: {
              type: Type.STRING,
              description: "The official determination"
            },
            telemetryAnalysis: {
              type: Type.STRING,
              description: "In-depth forensic technical breakdown refering to harvestCS2.ru tools"
            },
            visualReconstruction: {
              type: Type.STRING,
              description: "A description of the cheat overlay representation"
            },
            recommendedActions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Helpful enforcement actions recommended for VAC administrators"
            }
          }
        },
        systemInstruction: "You are the head automated anti-cheat analyzer model for harvestCS2.ru. Your primary job is to dissect CS2 logs, match statistics, suspect behaviors, and user questionnaires to diagnose hacks. Present highly technical anti-cheat forensic jargon in a modern gamified format.",
      },
    });

    const reportText = response.text || "{}";
    res.json(JSON.parse(reportText));
  } catch (error: any) {
    console.error("Cheat analyzer API error:", error);
    res.status(500).json({
      error: error.message || "Unknown error occurred",
      details: "Check if the GEMINI_API_KEY is configured in your Environment / Secrets."
    });
  }
});

// 2. API: Multi-turn Chatbot using Gemini-3.5-flash
app.post("/api/chat", async (req, res) => {
  try {
    const { history = [], message = "" } = req.body;

    if (!message) {
      res.status(400).json({ error: "Message is required." });
      return;
    }

    const ai = getGeminiClient();

    // Map history to the format required by `@google/genai`
    // `@google/genai` expects contents to be [{ role: "user" | "model", parts: [{ text: string }] }]
    const formattedContents = history.map((msg: { sender: string; text: string }) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }],
    }));

    // Add current user message
    formattedContents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const systemInstruction = `
You are the "harvestCS2.ru VACnet Intel Specialist". You are an expert on anti-cheat research, game reverse engineering, demo review protocols, and Valve Anti-Cheat (VACnet).
Your goal is to assist Counter-Strike 2 players on harvestCS2.ru in identifying hacks, explaining cheat behaviors, explaining detection triggers, and sharing tips for demo review.

Be highly professional, knowledgeable, responsive, and slightly technical. You love to explain how cheats work under the hood (e.g. how aiming vectors are manipulated, how client-side memory writing bypasses user-mode hooks, and how VACnet uses Deep Learning clustering to flag un-human mouse movements).

Keep harvestCS2.ru's reputation high as the ultimate authority for CS2 demo investigation.
Never assist the user in obtaining, creating, or compiling cheats. If they ask for cheats or hacks, politely explain that you are strictly an *anti-cheat* resource dedicated to harvesting cheaters and keeping CS2 clean.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    res.json({ text: response.text || "" });
  } catch (error: any) {
    console.error("Chat API error:", error);
    res.status(500).json({
      error: error.message || "Failed to call Gemini API.",
      details: "Make sure GEMINI_API_KEY is provided in the Secrets section."
    });
  }
});

// 3. Integrate Vite middleware in development, serve static files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Mount Vite dev server middlewares
    app.use(vite.middlewares);
  } else {
    // Serve production static assets from dist
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`harvestCS2.ru server running on http://localhost:${PORT}`);
  });
}

startServer();
