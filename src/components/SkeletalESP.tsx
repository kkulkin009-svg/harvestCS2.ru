import React, { useEffect, useRef } from "react";

interface SkeletalESPProps {
  cheatingProbability: number;
  cheatType: string;
}

export default function SkeletalESP({ cheatingProbability, cheatType }: SkeletalESPProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let frame = 0;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = 240;
      }
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Simulated skeletal joint data
    const joints = [
      { id: "head", x: 0, y: -65 },
      { id: "neck", x: 0, y: -50 },
      { id: "spine", x: 0, y: -10 },
      { id: "pelvis", x: 0, y: 15 },
      { id: "left_shoulder", x: -25, y: -45 },
      { id: "right_shoulder", x: 25, y: -45 },
      { id: "left_elbow", x: -35, y: -15 },
      { id: "right_elbow", x: 35, y: -15 },
      { id: "left_hand", x: -45, y: 15 },
      { id: "right_hand", x: 45, y: 15 },
      { id: "left_hip", x: -15, y: 20 },
      { id: "right_hip", x: 15, y: 20 },
      { id: "left_knee", x: -20, y: 55 },
      { id: "right_knee", x: 20, y: 55 },
      { id: "left_foot", x: -25, y: 90 },
      { id: "right_foot", x: 25, y: 90 },
    ];

    const connections = [
      ["head", "neck"],
      ["neck", "spine"],
      ["spine", "pelvis"],
      ["neck", "left_shoulder"],
      ["neck", "right_shoulder"],
      ["left_shoulder", "left_elbow"],
      ["right_shoulder", "right_elbow"],
      ["left_elbow", "left_hand"],
      ["right_elbow", "right_hand"],
      ["pelvis", "left_hip"],
      ["pelvis", "right_hip"],
      ["left_hip", "left_knee"],
      ["right_hip", "right_knee"],
      ["left_knee", "left_foot"],
      ["right_knee", "right_foot"],
    ];

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2 + 5;

      // Draw dark grid representation of game coordinates
      ctx.strokeStyle = "rgba(38, 48, 62, 0.4)";
      ctx.lineWidth = 1;
      const gridSize = 30;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      const isCheating = cheatingProbability > 40;
      // ESP color based on cheating probability
      const espColor = isCheating 
        ? `rgba(239, 68, 68, ${0.4 + Math.sin(frame * 0.15) * 0.15})` // Pulsing red
        : "rgba(34, 197, 94, 0.6)"; // Clean green

      // Calculate an animated drift or suspicious snapping behavior
      let driftX = Math.sin(frame * 0.02) * 20;
      let driftY = Math.cos(frame * 0.03) * 10;
      
      if (isCheating && frame % 120 > 90) {
        // Snapping mechanic trigger simulation
        driftX = (frame % 120 - 90) * 0.3; 
        driftY = Math.sin(frame) * 2;
      }

      const scale = 1.05 + Math.sin(frame * 0.01) * 0.03;

      // Draw FOV circle if cheating
      if (isCheating) {
        ctx.strokeStyle = "rgba(249, 115, 22, 0.25)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(centerX, centerY, 50 + Math.sin(frame * 0.05) * 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Label for snap zone
        ctx.fillStyle = "rgba(249, 115, 22, 0.7)";
        ctx.font = "9px monospace";
        ctx.fillText("SIGHT LOCKED / AIM FOV 4.5°", centerX - 60, centerY - 60);
      }

      // Draw target skeleton lines
      ctx.strokeStyle = espColor;
      ctx.lineWidth = 2;
      
      connections.forEach(([from, to]) => {
        const p1 = joints.find(j => j.id === from);
        const p2 = joints.find(j => j.id === to);
        if (p1 && p2) {
          ctx.beginPath();
          ctx.moveTo(centerX + p1.x * scale + driftX, centerY + p1.y * scale + driftY);
          ctx.lineTo(centerX + p2.x * scale + driftX, centerY + p2.y * scale + driftY);
          ctx.stroke();
        }
      });

      // Draw joint boxes
      joints.forEach((joint) => {
        ctx.fillStyle = joint.id === "head" ? "rgba(239, 68, 68, 0.95)" : espColor;
        const size = joint.id === "head" ? 6 : 3;
        ctx.fillRect(
          centerX + joint.x * scale + driftX - size / 2,
          centerY + joint.y * scale + driftY - size / 2,
          size,
          size
        );
      });

      // Bounding box overlay
      ctx.strokeStyle = espColor;
      ctx.lineWidth = 1;
      const boxWidth = 110 * scale;
      const boxHeight = 175 * scale;
      const boxX = centerX - boxWidth / 2 + driftX;
      const boxY = centerY - 80 * scale + driftY;
      ctx.strokeRect(boxX, boxY, boxWidth, boxHeight);

      // ESP labels & markers
      ctx.fillStyle = espColor;
      ctx.font = "10px monospace";
      ctx.fillText(`SUSPECT: Terrorist`, boxX, boxY - 18);
      ctx.fillText(`HP: [██████████] 100`, boxX, boxY - 6);
      ctx.fillText(`DIST: 35.4m`, boxX + boxWidth - 65, boxY - 6);
      
      if (isCheating) {
        ctx.fillStyle = "rgba(239,68,68,1)";
        ctx.font = "bold 9px monospace";
        ctx.fillText("WARNING: UNNATURAL ANGLES DETECTED", boxX, boxY + boxHeight + 15);
        ctx.fillText(`VECTOR LOCK TO JOINT: Neck/Head`, boxX, boxY + boxHeight + 25);
      } else {
        ctx.fillStyle = "rgba(34, 197, 94, 1)";
        ctx.font = "9px monospace";
        ctx.fillText("STATUS: HUMAN SIGS MATCHED", boxX, boxY + boxHeight + 15);
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [cheatingProbability, cheatType]);

  return (
    <div id="esp-canvas-container" className="relative bg-slate-950/90 rounded border border-slate-800/80 overflow-hidden shadow-inner flex flex-col items-center">
      <div className="absolute top-2 left-2 flex items-center gap-1.5 z-10 px-2 py-0.5 rounded bg-slate-900/90 border border-slate-800 text-[10px] font-mono text-cyan-400">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        LIVE OVERLAY WIREFRAME RECONSTRUCTION
      </div>
      
      <canvas ref={canvasRef} className="block w-full" />
      
      <div className="absolute bottom-2 right-2 text-[9px] font-mono text-slate-500 bg-slate-950/80 px-1.5 py-0.5 rounded border border-slate-900">
        FPS: 60.0 {cheatType.toUpperCase()}_CHECK_V2.9
      </div>
    </div>
  );
}
