"use client";

import React, { useEffect, useRef, useState } from "react";
import { ShieldCheck, ZoomIn, ZoomOut, Loader2, Lock, AlertTriangle } from "lucide-react";

interface ResumeViewerProps {
  className?: string;
}

type PDFDocumentProxy = import("pdfjs-dist/types/src/display/api").PDFDocumentProxy;

interface PdfPageCanvasProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  scale: number;
}

function PdfPageCanvas({ pdfDoc, pageNumber, scale }: PdfPageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let activeRenderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    async function renderPage() {
      const canvas = canvasRef.current;
      if (!canvas) return;

      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });
        const context = canvas.getContext("2d");
        if (!context) return;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const transform = dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined;
        activeRenderTask = page.render({
          canvas,
          canvasContext: context,
          viewport,
          transform,
        });

        await activeRenderTask.promise;
      } catch {
        // Ignore cancelled renders on zoom/unmount
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      if (activeRenderTask) {
        try {
          activeRenderTask.cancel();
        } catch {
          // Ignore cancellation cleanup errors
        }
      }
    };
  }, [pdfDoc, pageNumber, scale]);

  return (
    <div
      className="relative mx-auto w-fit rounded-xl overflow-hidden border border-slate-700/80 bg-white shadow-2xl select-none"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      <canvas
        ref={canvasRef}
        className="block pointer-events-none select-none"
        draggable={false}
      />

      {/* Protective subtle diagonal view-only watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.07]"
      >
        <div className="-rotate-30 whitespace-nowrap font-mono text-xl sm:text-2xl font-extrabold tracking-[0.25em] text-slate-900">
          VIEW ONLY • EUGENE MAPOSA • NO DOWNLOAD
        </div>
      </div>

      <div className="bg-slate-900/95 px-3 py-1.5 text-[10px] font-mono text-slate-400 flex items-center justify-between border-t border-slate-800">
        <span>Page {pageNumber} of {pdfDoc.numPages}</span>
        <span className="text-emerald-400 flex items-center gap-1">
          <Lock className="w-2.5 h-2.5" /> Protected View
        </span>
      </div>
    </div>
  );
}

export default function ResumeViewer({ className = "" }: ResumeViewerProps) {
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [scale, setScale] = useState<number>(1.05);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && ["s", "p"].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    let active = true;
    let loadingTask: { destroy: () => Promise<void>; promise: Promise<PDFDocumentProxy> } | null = null;
    let loadedDoc: PDFDocumentProxy | null = null;

    async function loadPdf() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/resume", {
          headers: { "x-resume-viewer": "1" },
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Unable to load view-only resume document.");
        }

        const buffer = await res.arrayBuffer();
        if (!active) return;

        const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(buffer),
          disableAutoFetch: true,
        });

        loadedDoc = await loadingTask.promise;
        if (!active) {
          await loadedDoc.cleanup();
          return;
        }

        setPdfDoc(loadedDoc);
        setNumPages(loadedDoc.numPages);
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to render protected document.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadPdf();

    return () => {
      active = false;
      if (loadedDoc) {
        loadedDoc.cleanup().catch(() => {});
      }
      if (loadingTask) {
        loadingTask.destroy().catch(() => {});
      }
    };
  }, []);

  const zoomIn = () => setScale((s) => Math.min(1.65, Number((s + 0.15).toFixed(2))));
  const zoomOut = () => setScale((s) => Math.max(0.65, Number((s - 0.15).toFixed(2))));

  return (
    <div
      className={`flex flex-col select-none ${className}`}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Print fallback blocker */}
      <div className="hidden print:flex items-center justify-center p-12 text-center font-mono text-sm text-black">
        Printing and downloading of Eugene Maposa&apos;s protected Application Pack is disabled.
      </div>

      {/* Viewer Controls Toolbar */}
      <div className="print:hidden flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-slate-900/95 border-b border-slate-800 text-xs font-mono">
        <div className="flex items-center gap-2 text-emerald-400">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span className="font-bold">VIEW-ONLY MODE</span>
          <span className="hidden sm:inline text-slate-400">• Downloads &amp; printing disabled</span>
        </div>

        <div className="flex items-center gap-2">
          {numPages > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
              {numPages} Pages
            </span>
          )}
          <button
            type="button"
            onClick={zoomOut}
            disabled={scale <= 0.65}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-slate-300 w-12 text-center">{Math.round(scale * 100)}%</span>
          <button
            type="button"
            onClick={zoomIn}
            disabled={scale >= 1.65}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Canvas Scroll Viewport */}
      <div className="print:hidden flex-1 overflow-auto p-4 sm:p-6 space-y-6 bg-[#060911]">
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-400 font-mono text-xs">
            <Loader2 className="w-6 h-6 text-emerald-400 animate-spin" />
            <span>Rendering protected view-only document...</span>
          </div>
        )}

        {error && !loading && (
          <div className="max-w-md mx-auto my-12 p-5 rounded-2xl bg-rose-950/30 border border-rose-500/30 text-rose-300 font-mono text-xs flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 text-rose-400" />
            <div>
              <p className="font-bold">Protected Viewer Notice</p>
              <p className="mt-1 text-rose-200/80">{error}</p>
            </div>
          </div>
        )}

        {pdfDoc &&
          !loading &&
          !error &&
          Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
            <PdfPageCanvas key={pageNum} pdfDoc={pdfDoc} pageNumber={pageNum} scale={scale} />
          ))}
      </div>
    </div>
  );
}
