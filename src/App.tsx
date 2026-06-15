import React, { useState, useEffect, useRef } from "react";
import { 
  Shield, 
  Search, 
  Terminal, 
  Cpu, 
  Send, 
  Activity, 
  User, 
  Award, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  HelpCircle, 
  ChevronRight, 
  BadgeAlert, 
  Download, 
  Sparkles,
  Layers,
  Compass,
  Monitor,
  Video
} from "lucide-react";
import SkeletalESP from "./components/SkeletalESP";
import { CheatReport, ChatMessage } from "./types";

// Suspect presets for instant user evaluation
const SUSPECT_PRESETS = [
  {
    id: "preset-flicksnap",
    name: "LockedFlick_CS2",
    steamId: "76561198031254391",
    evidenceType: "aim",
    label: "FlickSnap.demo (Aim Assistance)",
    suspicionScore: 95,
    gameLog: `[VACnet-Local] Threat Snapped to Player ID 4 (Head Joint) within 1/64 tick rate
[VACnet-Local] Mouse Delta Tick 24102: dx=124.52, dy=-43.12, duration=1.75ms (Human minimum: 80ms)
[CS2-Combat] Player LockedFlick_CS2 killed Player_4 with Weapon_AK47 (Headshot)
[VACnet-Telemetry] Mouse acceleration deviates by -99.21% compared to standard bezier arc`,
    customNotes: "Locked instant mouse sweep to target ID 4 under Smoke sector without any prior line of sight or footsteps heard."
  },
  {
    id: "preset-walleye",
    name: "WallEye_Tactical",
    steamId: "76561198421029472",
    evidenceType: "esp",
    label: "WallEye.demo (Wallhack Overlay)",
    suspicionScore: 82,
    gameLog: `[CS2-Match] Player trajectory crosshair distance to Enemy ID 2: 8.5px through solid structural prop (double-doors)
[CS2-Match] Pre-aim action initiated -185ms BEFORE enemy player emerged from behind wall
[CS2-Combat] Player WallEye_Tactical damaged Enemy_2 with Weapon_AWP (Penetration damage: 85)`,
    customNotes: "Locks onto character models precisely behind walls. Continuous pre-aiming of angles without standard sweeping pattern."
  },
  {
    id: "preset-clean",
    name: "S1mpleSmurfy_Legacy",
    steamId: "76561197992019488",
    evidenceType: "none",
    label: "LegitMax.demo (Elite Player / Smurf)",
    suspicionScore: 15,
    gameLog: `[CS2-Match] Mouse horizontal movement smooth arc, bezier curve fit score: 97.4%
[CS2-Match] Target acquisition duration: 242ms. Corrective mouse micro-adjustments detected.
[CS2-Combat] Player S1mpleSmurfy_Legacy killed Terrorist_3 with Weapon_M4A1S (Body spray -> Neck shot)`,
    customNotes: "This suspect exhibits very fast response times and amazing recoil control, but their crosshair movement is natural and mouse trajectories contain jitter, indicating human control."
  }
];

export default function App() {
  // Suspect State Inputs
  const [suspectName, setSuspectName] = useState(SUSPECT_PRESETS[0].name);
  const [steamId, setSteamId] = useState(SUSPECT_PRESETS[0].steamId);
  const [evidenceType, setEvidenceType] = useState(SUSPECT_PRESETS[0].evidenceType);
  const [suspicionScore, setSuspicionScore] = useState(SUSPECT_PRESETS[0].suspicionScore);
  const [gameLog, setGameLog] = useState(SUSPECT_PRESETS[0].gameLog);
  const [customNotes, setCustomNotes] = useState(SUSPECT_PRESETS[0].customNotes);

  // Diagnostic Report State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [diagnosticReport, setDiagnosticReport] = useState<CheatReport | null>({
    detectedCheats: ["Aimbot / Anti-Recoil Vector Locking", "Micro-Flick Sweep Hack"],
    probabilityScore: 94,
    verdict: "DEFINITIVE CHEATING",
    telemetryAnalysis: "Suspect displays mathematical locking patterns. Mouse movement duration dropped to 1.75ms with flat horizontal movement profiles, bypassing human structural physics. Standard skeletal neck joints are targeted precisely at the moment of weapon Discharge. Developed algorithms by harvestCS2.ru identify severe VACnet red flags within target acceleration values.",
    visualReconstruction: "A visual overlay renders bounding tracking boxes around opponents through environmental sprites. A circular FOV marker showing 4.5° of tracking capability is placed directly around the crosshair with instant snap lines extending to the closest target joint coordinate.",
    recommendedActions: [
      "Submit official profile ID 76561198031254391 with current raw tick telemetry for immediate Overwatch review.",
      "Track suspect's match logs for adjacent bans within party mates to isolate coordinate boosting.",
      "Extract demo ticks starting from Tick 24000 to 24300 and utilize CS2 ingame telemetry reporter with VACnet tags."
    ]
  });

  // Chatbot State
  const [chatInput, setChatInput] = useState("");
  const [isChatSending, setIsChatSending] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "init-message-1",
      sender: "model",
      text: "🚨 Welcome to **harvestCS2.ru** secure interface client. I am the **VACnet Intel Specialist**. Paste suspect telemetry, demo behaviors, or logs to analyze. You can also ask me about any CS2 cheat indicators. How can I help you clean up servers today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  // Load a suspect preset template
  const loadPreset = (preset: typeof SUSPECT_PRESETS[0]) => {
    setSuspectName(preset.name);
    setSteamId(preset.steamId);
    setEvidenceType(preset.evidenceType);
    setSuspicionScore(preset.suspicionScore);
    setGameLog(preset.gameLog);
    setCustomNotes(preset.customNotes);
    
    // Auto trigger initial placeholder report corresponding to template for immediate feedback
    if (preset.id === "preset-flicksnap") {
      setDiagnosticReport({
        detectedCheats: ["Aimbot / Anti-Recoil Vector Locking", "Micro-Flick Sweep Hack"],
        probabilityScore: 94,
        verdict: "DEFINITIVE CHEATING",
        telemetryAnalysis: "Suspect displays mathematical locking patterns. Mouse movement duration dropped to 1.75ms with flat horizontal movement profiles, bypassing human structural physics. Standard skeletal neck joints are targeted precisely at the moment of weapon Discharge. Developed algorithms by harvestCS2.ru identify severe VACnet red flags within target acceleration values.",
        visualReconstruction: "A visual overlay renders bounding tracking boxes around opponents through environmental sprites. A circular FOV marker showing 4.5° of tracking capability is placed directly around the crosshair with instant snap lines extending to the closest target joint coordinate.",
        recommendedActions: [
          "Submit official profile ID 76561198031254391 with current raw tick telemetry for immediate Overwatch review.",
          "Track suspect's match logs for adjacent bans within party mates to isolate coordinate boosting.",
          "Extract demo ticks starting from Tick 24000 to 24300 and utilize CS2 ingame telemetry reporter with VACnet tags."
        ]
      });
    } else if (preset.id === "preset-walleye") {
      setDiagnosticReport({
        detectedCheats: ["ESP / Wallhacking Enabled", "Visual Skeleton Wireframes"],
        probabilityScore: 82,
        verdict: "HIGHLY SUSPICIOUS (WATCH DEMO)",
        telemetryAnalysis: "WallEye_Tactical shows unnatural pre-aim angles directly tracking opponent skeletons prior to visual emerges. The pre-aim offset is -185ms beforehand. Real human response values hover around 150-240ms *after* visual contact. This indicates external ESP (Extra Sensory Perception) memory visualizers.",
        visualReconstruction: "A visual bounding box overlay exists behind opaque textures. Red 3D wireframe boxes render opponent geometries, projecting exact distance meters, health status bars, and active weaponry setups directly onto the suspected player's UI wrapper.",
        recommendedActions: [
          "Acquire Dust2 Match Demo and review target player camera direction relative to the structural double-doors.",
          "Check for pre-fires index logs indicating zero-reaction flashbang turns.",
          "Lodge a CS2 telemetry alert highlighting suspected read-only memory overlays."
        ]
      });
    } else {
      setDiagnosticReport({
        detectedCheats: ["None - Clean Playstyle"],
        probabilityScore: 12,
        verdict: "CLEAN / LEGITIMATE",
        telemetryAnalysis: "Forensic analysis of mouse trajectory shows natural micro-adjustments, normal reaction curves, and smooth bezier distribution. Speed adjustments correspond strictly with target movement and recoil adjustments have high human accuracy coefficients (~97.4%). No anomalous vector snapping or memory write patterns detected.",
        visualReconstruction: "Standard vanilla display layout. No interactive overlays or external rendering assistance are active.",
        recommendedActions: [
          "Suspect is clear of common public dynamic aimbot hacks. No actions required.",
          "Player is likely highly skilled or smurfing within this competitive division.",
          "Continue monitoring demo if new feedback arises from later tick cycles."
        ]
      });
    }
    setAnalysisError(null);
  };

  // Submit telemetry data to backend for automated review
  const handleAnalyzeSuspect = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      const response = await fetch("/api/analyze-cheat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          suspectName,
          steamId,
          evidenceType,
          gameLog,
          customNotes,
          suspicionScore
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned status code: ${response.status}`);
      }

      const data: CheatReport = await response.json();
      setDiagnosticReport(data);
    } catch (err: any) {
      console.error(err);
      setAnalysisError(
        err.message || "Failed to retrieve AI analysis report. Please verify connection and ensure GEMINI_API_KEY is configured."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Submit message to Chatbot endpoint
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatSending) return;

    const userMsgText = chatInput.trim();
    const userMessage: ChatMessage = {
      id: `user-msg-${Date.now()}`,
      sender: "user",
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput("");
    setIsChatSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsgText,
          history: chatMessages.map(msg => ({ sender: msg.sender, text: msg.text }))
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with harvestCS2.ru AI chatbot.");
      }

      const data = await response.json();
      
      const botMessage: ChatMessage = {
        id: `bot-msg-${Date.now()}`,
        sender: "model",
        text: data.text || "I was unable to formulate a response.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages((prev) => [...prev, botMessage]);
    } catch (err: any) {
      console.error(err);
      const errorMessage: ChatMessage = {
        id: `error-msg-${Date.now()}`,
        sender: "model",
        text: "❌ **System Error:** Failed to establish connection with AI Specialist. Ensure your `GEMINI_API_KEY` environment variable is configured correctly within Settings > Secrets.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsChatSending(false);
    }
  };

  // Trigger quick dialogue options in chat
  const handleSendPromptChip = (question: string) => {
    setChatInput(question);
  };

  return (
    <div className="min-h-screen bg-[#0c0f12] text-[#f1f5f9] font-sans flex flex-col antialiased selection:bg-rose-500/30 selection:text-white">
      
      {/* Dynamic Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-slate-900/40 via-[#0c0f12]/5 to-transparent pointer-events-none z-0" />
      
      {/* Navigation Topbar */}
      <header id="app-topbar" className="relative z-10 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-4 py-3.5 sticky top-0">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-600/15 rounded border border-rose-500/30 flex items-center justify-center">
              <Shield className="w-6 h-6 text-rose-500 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-wider text-white font-mono">
                  harvest<span className="text-rose-500">CS2</span>.ru
                </span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono select-none font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  VACNET-4.71
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono tracking-tight">CS2 SUSPECT ANALYSIS & OVERWATCH TELEMETRY VERIFICATION</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-slate-900/60 border border-slate-800 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>VACNET CORE READY</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-slate-900/60 border border-slate-800 text-slate-300">
              <span className="text-rose-400 font-bold">UTC:</span>
              <span>2026-06-15 09:32</span>
            </div>
            <a href="#specialist-chatbot" className="px-3 py-1.5 rounded bg-rose-600 hover:bg-rose-700 transition text-white font-bold tracking-wide flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5" />
              <span>CONNECT CHAT</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* Left 4.5/12 Column - Input Fields & Presets */}
        <div id="diagnostics-panel" className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Quick Preset Suspect Loaded Selector */}
          <div id="presets-card" className="p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 shadow-md">
            <div className="flex items-center justify-between mb-3 text-xs font-mono">
              <span className="text-slate-400 font-bold flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-rose-500" />
                SELECT DIAGNOSTIC TEMPLATE
              </span>
              <span className="text-[10px] text-slate-500">LOAD REAL COMBAT DEMOS</span>
            </div>
            
            <div className="flex flex-col gap-2">
              {SUSPECT_PRESETS.map((preset) => {
                const isActive = suspectName === preset.name;
                return (
                  <button
                    key={preset.id}
                    id={`btn-${preset.id}`}
                    onClick={() => loadPreset(preset)}
                    className={`text-left p-2.5 rounded border transition flex items-center justify-between text-xs font-mono ${
                      isActive 
                        ? "bg-rose-500/10 border-rose-500/50 text-rose-200" 
                        : "bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900/90"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${preset.suspicionScore > 50 ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                      <div>
                        <div className="font-bold text-slate-100">{preset.label}</div>
                        <div className="text-[10px] text-slate-400">Suspect: {preset.name} (SteamID: {preset.steamId.substring(0,6)}...)</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                      SCORE:
                      <span className={preset.suspicionScore > 50 ? 'text-rose-400' : 'text-emerald-400'}>{preset.suspicionScore}%</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Diagnostic Investigation Form */}
          <div id="suspect-inputs-card" className="p-5 bg-slate-950/80 rounded-xl border border-slate-800/80 shadow-md flex-grow">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3.5 mb-4">
              <h2 className="text-sm font-bold font-mono tracking-wider text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-rose-500" />
                DEMO METADATA INVESTIGATOR
              </h2>
              <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-800 font-mono text-cyan-400">INPUT DATA FIELDS</span>
            </div>

            <form onSubmit={handleAnalyzeSuspect} className="space-y-4">
              
              {/* Suspect Name Content */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 font-bold">
                  SUSPECT PLAYER NAME
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    id="input-suspect-name"
                    required
                    value={suspectName}
                    onChange={(e) => setSuspectName(e.target.value)}
                    className="w-full bg-slate-900/90 border border-slate-800 rounded px-10 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-rose-500/60 font-mono"
                    placeholder="e.g. Aim_Botter_Pro"
                  />
                </div>
              </div>

              {/* Steam ID Content */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 font-bold">
                  SUSPECT STEAMID64 OR COMMUNITY ID
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                    <Award className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    id="input-steam-id"
                    required
                    value={steamId}
                    onChange={(e) => setSteamId(e.target.value)}
                    className="w-full bg-slate-900/90 border border-slate-800 rounded px-10 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-rose-500/60 font-mono"
                    placeholder="e.g. 76561198031254391"
                  />
                </div>
              </div>

              {/* Suspicion Type / Category Select */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5 font-bold">
                    PRIMARY WEAPON HACK
                  </label>
                  <select
                    id="select-evidence-type"
                    value={evidenceType}
                    onChange={(e) => setEvidenceType(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-300 focus:outline-none focus:border-rose-500/60 font-mono"
                  >
                    <option value="aim">Aim Assist / Linear Snap Lock</option>
                    <option value="esp">ESP / Memory Skeleton Map</option>
                    <option value="trigger">Auto Triggerbot Delay Filter</option>
                    <option value="spinbot">Spinbot / Rage Anti-Aim Pitch</option>
                    <option value="none">None - Suspicious Crosshair Control</option>
                  </select>
                </div>

                {/* Score Slider */}
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5 font-bold flex justify-between">
                    <span>DEMO SUSPICION</span>
                    <span className="text-rose-400 font-bold">{suspicionScore}%</span>
                  </label>
                  <input
                    type="range"
                    id="slider-suspicion"
                    min="10"
                    max="100"
                    value={suspicionScore}
                    onChange={(e) => setSuspicionScore(Number(e.target.value))}
                    className="w-full accent-rose-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer mt-3"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-1">
                    <span>LEGIT LEVEL</span>
                    <span>HAZARD WARNING</span>
                  </div>
                </div>
              </div>

              {/* Combat Log Data paste area */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 font-bold flex justify-between items-center">
                  <span>COMBAT STATE LOGS / DEMO TELEMETRY LINES</span>
                  <span className="text-[10px] text-slate-500 italic">Optional but recommended</span>
                </label>
                <textarea
                  id="textarea-game-log"
                  rows={4}
                  value={gameLog}
                  onChange={(e) => setGameLog(e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-800 rounded p-2 text-xs text-rose-100 font-mono placeholder:text-slate-700 tracking-tight focus:outline-none focus:border-rose-500/60"
                  placeholder="Paste in game log fragments, VACnet report coordinates, console delta flags, or tick snaps..."
                />
              </div>

              {/* Personal Notes / Context */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 font-bold">
                  OVERWATCH SCENE EXPLANATION
                </label>
                <textarea
                  id="textarea-custom-notes"
                  rows={2}
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-100 font-mono placeholder:text-slate-700 focus:outline-none focus:border-rose-500/60"
                  placeholder="Explain exactly what happened in the demo tick..."
                />
              </div>

              {/* Action Trigger Button */}
              <button
                type="submit"
                id="btn-analyze-submit"
                disabled={isAnalyzing}
                className={`w-full py-3 px-4 rounded font-mono font-bold text-xs tracking-wider border hover:scale-[1.01] transition-all flex items-center justify-center gap-2 ${
                  isAnalyzing 
                    ? "bg-slate-900 border-rose-500/30 text-rose-400 cursor-not-allowed" 
                    : "bg-rose-600 hover:bg-rose-700 border-rose-500 text-white shadow-lg shadow-rose-950/20"
                }`}
              >
                {isAnalyzing ? (
                  <>
                    <Activity className="w-4 h-4 animate-spin text-rose-400" />
                    <span>EXTRACTING CS2 TELEMETRY MARKERS...</span>
                  </>
                ) : (
                  <>
                    <Cpu className="w-4 h-4 text-slate-100" />
                    <span>LAUNCH AUTOMATED ANTI-CHEAT VERIFICATION</span>
                  </>
                )}
              </button>

            </form>
          </div>
        </div>

        {/* Right 7/12 Column - Live Overlays & Diagnostics Report results */}
        <div id="results-panel" className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Wireframe Reconstruction Graphics */}
          <div id="esp-graphics-card" className="p-4 bg-slate-950/85 rounded-xl border border-slate-800/80 shadow-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 font-bold">
                <Monitor className="w-3.5 h-3.5 text-cyan-400" />
                OVERLAY TELEMETRY WIREFRAME
              </span>
              <span className="text-[10px] font-mono text-cyan-400/80 uppercase">AI-Reconstructed ESP HUD</span>
            </div>
            
            <SkeletalESP 
              cheatingProbability={diagnosticReport ? diagnosticReport.probabilityScore : 50} 
              cheatType={evidenceType}
            />
          </div>

          {/* Core Diagnostic Report Panel */}
          <div id="report-result-card" className="p-5 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900/80 rounded-xl border border-slate-800 shadow-lg flex-grow min-h-[460px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <h2 className="text-sm font-extrabold font-mono tracking-wider text-slate-100">
                    DIAGNOSTIC REPORT OVERVIEW
                  </h2>
                </div>
                <div className="text-[10px] font-mono text-slate-500">
                  SYSTEM ENGINE ID: <span className="text-cyan-400">CS2-H-VERDICT_V7</span>
                </div>
              </div>

              {analysisError && (
                <div id="error-alert" className="p-4 mb-4 bg-rose-950/40 border border-rose-500/30 rounded text-xs text-rose-300 font-mono">
                  <div className="flex items-center gap-2 font-bold mb-1">
                    <AlertTriangle className="w-4 h-4 text-rose-500" />
                    ANALYSIS GENERATION FAULT
                  </div>
                  <p>{analysisError}</p>
                  <p className="mt-2 text-slate-400 text-[10px]">
                    To troubleshoot, please confirm your backend is active and that your API key is correctly specified on the secrets settings tab.
                  </p>
                </div>
              )}

              {/* Loading State Overlay */}
              {isAnalyzing && (
                <div id="loading-report-screen" className="py-12 flex flex-col items-center justify-center text-center font-mono gap-3">
                  <div className="relative">
                    <Activity className="w-10 h-10 text-rose-500 animate-spin" />
                    <Sparkles className="w-4 h-4 text-cyan-400 absolute -top-1 -right-1 animate-ping" />
                  </div>
                  <div className="text-xs text-slate-200 font-bold mt-2">DECRYPTING MATCH TICK STREAM STATS...</div>
                  <p className="text-[11px] text-slate-400 max-w-sm">
                    Connecting to automated VACnet simulator. Matching suspect's mouse delta velocity vectors against 13,000 elite CS2 database metrics to verify lock angles.
                  </p>
                  
                  {/* Custom System Simulation Text Lines */}
                  <div className="mt-4 w-full max-w-xs text-left bg-slate-900 border border-slate-800 p-2 rounded text-[10px] space-y-0.5 text-slate-500 uppercase">
                    <div>➤ [SYS] SCANNING STEAM PROFILE CONTROLS</div>
                    <div className="text-cyan-400">➤ [ALGO] EVALUATING BEZIER CURVE RECON</div>
                    <div className="text-rose-500">➤ [VACNET-BOT] ANALYZING COORD DEVIATION</div>
                  </div>
                </div>
              )}

              {!isAnalyzing && diagnosticReport && (
                <div id="report-content" className="space-y-4">
                  
                  {/* Top Summary Verdict Block */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-3 bg-slate-900/60 border border-slate-850 rounded-lg">
                    
                    {/* Prob Score Gauge */}
                    <div className="md:col-span-4 flex flex-col items-center justify-center p-2 border-r border-slate-800/80">
                      <div className="relative flex items-center justify-center">
                        {/* Radial Indicator Mock bg */}
                        <svg className="w-20 h-20 transform -rotate-90">
                          <circle cx="40" cy="40" r="32" stroke="rgba(30, 41, 59, 0.5)" strokeWidth="6" fill="transparent" />
                          <circle 
                            cx="40" 
                            cy="40" 
                            r="32" 
                            stroke={diagnosticReport.probabilityScore > 50 ? "#ef4444" : "#22c55e"} 
                            strokeWidth="6" 
                            fill="transparent" 
                            strokeDasharray={2 * Math.PI * 32}
                            strokeDashoffset={2 * Math.PI * 32 * (1 - diagnosticReport.probabilityScore / 100)}
                          />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className="text-lg font-extrabold font-mono text-slate-100">{diagnosticReport.probabilityScore}%</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 mt-1 uppercase tracking-wider">Cheat Coefficient</span>
                    </div>

                    {/* Verdict Type text */}
                    <div className="md:col-span-8 space-y-1">
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">Official harvestCS2.ru Determination:</div>
                      <div className="flex items-center gap-2">
                        {diagnosticReport.probabilityScore > 50 ? (
                          <BadgeAlert className="w-5 h-5 text-rose-500 shrink-0" />
                        ) : (
                          <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                        )}
                        <span className={`text-sm md:text-base font-extrabold font-mono tracking-wider uppercase ${
                          diagnosticReport.probabilityScore > 70 
                            ? "text-rose-500 animate-pulse" 
                            : diagnosticReport.probabilityScore > 35 
                              ? "text-amber-400" 
                              : "text-emerald-400"
                        }`}>
                          {diagnosticReport.verdict}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-mono">
                        Evaluated Suspect: <span className="text-slate-100 font-bold">{suspectName}</span> | ID: <span className="text-cyan-400">{steamId}</span>
                      </p>
                    </div>

                  </div>

                  {/* Cheat Detected categories chips */}
                  <div>
                    <span className="block text-[11px] font-mono text-slate-400 uppercase font-bold mb-1.5">Detected Hack System Markers:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {diagnosticReport.detectedCheats.length === 0 || (diagnosticReport.detectedCheats.length === 1 && diagnosticReport.detectedCheats[0].toLowerCase().includes("none")) ? (
                        <span className="px-2.5 py-1 rounded text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          CLEAN SIGNAL SIGNATURES
                        </span>
                      ) : (
                        diagnosticReport.detectedCheats.map((cheat, idx) => (
                          <span 
                            key={`cheat-tag-${idx}`} 
                            id={`tag-${idx}`}
                            className="px-2.5 py-1 rounded text-xs font-mono font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20"
                          >
                            ⚠️ {cheat.toUpperCase()}
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Forensic Telemetry text */}
                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-mono text-slate-400 uppercase font-bold">
                      Forensic Telemetry Technical Breakdown:
                    </span>
                    <div className="p-3 bg-slate-900/45 rounded border border-slate-850/80 text-xs text-slate-200 font-mono tracking-tight leading-relaxed max-h-36 overflow-y-auto">
                      {diagnosticReport.telemetryAnalysis}
                    </div>
                  </div>

                  {/* ESP Cheat Overlay Description */}
                  {diagnosticReport.visualReconstruction && (
                    <div className="space-y-1">
                      <span className="block text-[11px] font-mono text-slate-400 uppercase font-bold">
                        Internal Overlay Reconstruction (Suspect HUD Visualized):
                      </span>
                      <p className="p-2.5 bg-cyan-950/15 border border-cyan-900/30 text-[11px] font-mono text-cyan-300 rounded">
                        ℹ️ {diagnosticReport.visualReconstruction}
                      </p>
                    </div>
                  )}

                  {/* Action Steps */}
                  <div>
                    <span className="block text-[11px] font-mono text-slate-400 uppercase font-bold mb-1.5">
                      Recommended Overwatch Banning Protocols:
                    </span>
                    <ul className="text-[11px] font-mono text-slate-300 space-y-1.5 pl-1">
                      {diagnosticReport.recommendedActions.map((action, index) => (
                        <li key={`action-${index}`} className="flex items-start gap-1.5">
                          <ChevronRight className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              )}
            </div>

            {/* Bottom Card Footer */}
            <div className="border-t border-slate-850/80 pt-3 mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] font-mono text-slate-400">
              <div className="flex items-center gap-1">
                <Shield className="w-3 h-3 text-rose-500" />
                <span>All report metrics are catalogued on harvestCS2.ru databases.</span>
              </div>
              <button 
                id="btn-download-telemetry-report" 
                onClick={() => {
                  if (!diagnosticReport) return;
                  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(diagnosticReport, null, 2));
                  const downloadAnchor = document.createElement('a');
                  downloadAnchor.setAttribute("href", dataStr);
                  downloadAnchor.setAttribute("download", `harvest_report_${suspectName}.json`);
                  document.body.appendChild(downloadAnchor);
                  downloadAnchor.click();
                  downloadAnchor.remove();
                }}
                className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>EXPORT VERDICT DATA</span>
              </button>
            </div>
          </div>

        </div>

      </main>

      {/* Persistent Multi-turn Chat Panel Section */}
      <section id="specialist-chatbot" className="max-w-7xl w-full mx-auto p-4 md:p-6 border-t border-slate-800/80 relative z-10">
        
        <div className="p-5 bg-gradient-to-r from-slate-950 via-slate-950 to-slate-900 rounded-xl border border-slate-800 shadow-xl">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800 pb-3 mb-4 gap-2">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              <Terminal className="w-4 h-4 text-rose-500" />
              <h2 className="text-sm font-bold font-mono tracking-widest text-white uppercase">
                VACNET INTEL COMMAND CHAT
              </h2>
            </div>
            <div className="text-[10px] font-mono text-slate-400">
              SYSTEM CHAT MODULE: models/<span className="text-rose-400 font-bold">gemini-3.5-flash</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            
            {/* Left Box - Core context with pre-defined quick chips */}
            <div className="lg:col-span-1 flex flex-col justify-between gap-4 border-r border-slate-800/60 pr-4">
              <div className="space-y-3">
                <div className="p-3 bg-slate-900/60 rounded border border-slate-850 text-xs font-mono text-slate-300 leading-relaxed">
                  <span className="font-bold text-white block mb-1 uppercase text-[10px] text-rose-400">🚨 ANTIGRAVITY EXPERT RADAR</span>
                  Ask our dedicated harvestCS2.ru intelligence agent about CS 2 cheat mechanics, memory registers, Overwatch trigger levels, and anti-aim vectors.
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block mb-1">Recommended Queries:</span>
                  
                  <button 
                    id="chip-query-1"
                    onClick={() => handleSendPromptChip("How does VACnet detect rage-aiming and mouse locks?")}
                    className="w-full text-left p-1.5 rounded bg-slate-900/90 hover:bg-slate-850 border border-slate-800 transition text-[10px] text-cyan-400 font-mono truncate"
                  >
                    ✦ How does VACnet detect aim?
                  </button>

                  <button 
                    id="chip-query-2"
                    onClick={() => handleSendPromptChip("What are the visual signs of a secret ESP/Wallhack in CS2 demo ticks?")}
                    className="w-full text-left p-1.5 rounded bg-slate-900/90 hover:bg-slate-850 border border-slate-800 transition text-[10px] text-cyan-400 font-mono truncate"
                  >
                    ✦ Telltale signs of ESP tricks
                  </button>

                  <button 
                    id="chip-query-3"
                    onClick={() => handleSendPromptChip("Is perfect recoil spray correction possible for humans?")}
                    className="w-full text-left p-1.5 rounded bg-slate-900/90 hover:bg-slate-850 border border-slate-800 transition text-[10px] text-cyan-400 font-mono truncate"
                  >
                    ✦ Perfect recoil vs Human logs
                  </button>
                </div>
              </div>

              <div className="text-[9px] font-mono text-slate-500 leading-tight">
                All logs submitted here are processed on harvestCS2.ru secure neural networks to build accurate report metrics. Never assist players to cheat.
              </div>
            </div>

            {/* Right Box - Scrollable Chat thread & Input */}
            <div className="lg:col-span-3 flex flex-col h-[340px]">
              
              {/* Chat Thread */}
              <div id="chat-messages-container" className="flex-grow overflow-y-auto pr-2 mb-3 bg-slate-950/50 rounded-lg p-3 border border-slate-900 shadow-inner space-y-3.5 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                {chatMessages.map((msg) => {
                  const isModel = msg.sender === "model";
                  return (
                    <div 
                      key={msg.id} 
                      className={`flex flex-col ${isModel ? "items-start" : "items-end"}`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[9px] font-mono text-slate-500">{msg.timestamp}</span>
                        <span className={`text-[10px] uppercase font-mono font-bold ${isModel ? 'text-rose-400' : 'text-cyan-400'}`}>
                          {isModel ? "VACNET SPECIALIST" : "INVESTIGATOR"}
                        </span>
                      </div>
                      <div className={`p-3 rounded text-xs font-mono max-w-[85%] leading-relaxed ${
                        isModel 
                          ? "bg-slate-900 text-slate-200 border border-slate-800" 
                          : "bg-rose-500/10 text-rose-100 border border-rose-500/20"
                      }`}>
                        {/* Render simple linebreaks or formatting */}
                        <div className="whitespace-pre-wrap">
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  );
                })}
                {isChatSending && (
                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 italic">
                    <Activity className="w-3.5 h-3.5 animate-spin text-rose-500" />
                    <span> Specialist is computing detection curves and compiling response...</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendChatMessage} className="flex gap-2">
                <input
                  type="text"
                  id="chat-user-input"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask a question about VACnet, CS2 cheats forensics, or anti-cheat protocols..."
                  className="flex-grow bg-slate-900 border border-slate-800 rounded px-4 py-2.5 text-xs text-slate-100 placeholder:text-slate-600 font-mono focus:outline-none focus:border-rose-500/60"
                />
                <button
                  type="submit"
                  id="btn-chat-send"
                  disabled={isChatSending || !chatInput.trim()}
                  className={`px-4 rounded text-xs font-mono font-bold flex items-center justify-center gap-1 transition-all ${
                    isChatSending || !chatInput.trim()
                      ? "bg-slate-900 border border-slate-800 text-slate-500 cursor-not-allowed"
                      : "bg-rose-600 hover:bg-rose-700 text-white hover:scale-[1.01]"
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>SEND COMMAND</span>
                </button>
              </form>

            </div>

          </div>

        </div>

      </section>

      {/* Page Footer */}
      <footer id="app-footer" className="mt-auto border-t border-slate-900 bg-slate-950 px-4 py-6 text-center font-mono text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p>© 2026 <span className="text-slate-300 font-bold">harvestCS2.ru</span>. All rights reserved on public anti-cheat networks.</p>
            <p className="text-[10px] text-slate-600 mt-1">
              Developed securely using Google AI Studio Build servers. Strictly authorized for Overwatch verification protocols and Counter-Strike 2 match evaluation.
            </p>
          </div>
          <div className="flex gap-4">
            <span className="hover:text-slate-300 cursor-pointer transition">OVERWATCH SCHEMAS</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer transition">VACNET DATABASE</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer transition">PRIVACY POLICIES</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
