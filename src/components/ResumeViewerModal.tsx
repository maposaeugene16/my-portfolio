"use client";

import React, { useEffect } from "react";
import { X, FileText, Lock } from "lucide-react";
import ResumeViewer from "./ResumeViewer";
import { soundFx } from "./SoundManager";

interface ResumeViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeViewerModal({ isOpen, onClose }: ResumeViewerModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-2 sm:p-6"
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="w-full max-w-5xl h-[92vh] bg-[#0b101b] border border-slate-700/90 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="print:hidden flex items-center justify-between px-4 sm:px-6 py-3.5 bg-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white truncate">
                Eugene Maposa — Curriculum Vitae &amp; Application Pack
              </h3>
              <p className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                <Lock className="w-3 h-3 text-emerald-400" />
                <span>Read-only secure canvas viewer</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Close Viewer (ESC)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Protected Viewer Body */}
        <ResumeViewer className="flex-1 min-h-0" />
      </div>
    </div>
  );
}
