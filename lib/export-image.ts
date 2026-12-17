import { toPng } from "html-to-image";

export type ExportOutcome =
  | { status: "downloaded"; dataUrl: string }
  | { status: "shared"; dataUrl: string }
  | { status: "fallback"; dataUrl: string }
  | { status: "error"; message: string };

export async function exportBouquetPng(
  node: HTMLElement,
  filename = "little-bloom-bouquet.png",
): Promise<ExportOutcome> {
  try {
    // skipFonts: true is critical for Safari/iOS reliability.
    // The export frame contains ONLY SVG illustrations + background (no text).
    const dataUrl = await toPng(node, {
      pixelRatio: 2,
      backgroundColor: "#FAF9F6",
      cacheBust: true,
      skipFonts: true,
    });

    // Prefer native share sheet on mobile browsers (iOS Safari / Android Chrome)
    try {
      if (
        typeof navigator !== "undefined" &&
        typeof navigator.canShare === "function" &&
        typeof navigator.share === "function"
      ) {
        const res = await fetch(dataUrl);
        const blob = await res.blob();
        const file = new File([blob], filename, { type: "image/png" });
        const shareData: ShareData = {
          files: [file],
          title: "Little Bloom Bouquet",
          text: "My little bouquet, gathered my way.",
        };
        if (navigator.canShare(shareData)) {
          await navigator.share(shareData);
          return { status: "shared", dataUrl };
        }
      }
    } catch (shareErr) {
      // If user cancelled share, treat as fallback (do not force error)
      if (
        shareErr instanceof Error &&
        (shareErr.name === "AbortError" || /cancel/i.test(shareErr.message))
      ) {
        return { status: "fallback", dataUrl };
      }
      // otherwise continue to anchor download
    }

    // Standard anchor download (Desktop + fallback)
    const link = document.createElement("a");
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return { status: "downloaded", dataUrl };
  } catch (err) {
    // One retry with lower pixel ratio (some mobile GPUs fail at pixelRatio 2)
    try {
      const dataUrl = await toPng(node, {
        pixelRatio: 1.5,
        backgroundColor: "#FAF9F6",
        cacheBust: true,
        skipFonts: true,
      });

      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return { status: "downloaded", dataUrl };
    } catch (retryErr) {
      return {
        status: "error",
        message:
          retryErr instanceof Error
            ? retryErr.message
            : err instanceof Error
              ? err.message
              : "Could not export bouquet image.",
      };
    }
  }
}