import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RESUME_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "private",
  "Eugene Maposa Application Pack.pdf"
);

export async function GET(request: NextRequest) {
  const fetchMode = request.headers.get("sec-fetch-mode");
  const fetchDest = request.headers.get("sec-fetch-dest");
  const fetchSite = request.headers.get("sec-fetch-site");
  const viewerHeader = request.headers.get("x-resume-viewer");

  // Direct browser navigation should open the protected view-only UI rather than native PDF viewer
  if (fetchMode === "navigate" || fetchDest === "document") {
    return NextResponse.redirect(new URL("/resume", request.url));
  }

  // Only allow in-app viewer fetches from same-origin
  const isSameOrigin = fetchSite === "same-origin" || fetchSite === "same-site";
  if (!isSameOrigin || viewerHeader !== "1") {
    return NextResponse.json(
      { error: "Direct downloading is disabled. This resume is view-only." },
      { status: 403 }
    );
  }

  try {
    const fileBuffer = await readFile(RESUME_PATH);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline",
        "Cache-Control": "no-store, no-cache, must-revalidate, private",
        Pragma: "no-cache",
        Expires: "0",
        "X-Content-Type-Options": "nosniff",
        "X-Robots-Tag": "noindex, nofollow, noarchive",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Resume document is currently unavailable." },
      { status: 404 }
    );
  }
}
