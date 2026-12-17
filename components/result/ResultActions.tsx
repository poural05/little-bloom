"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download, RotateCcw, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { exportBouquetPng } from "@/lib/export-image";
import { useBouquet } from "@/hooks/useBouquet";
import { ExportFallbackModal } from "./ExportFallbackModal";

interface ResultActionsProps {
  exportRef: React.RefObject<HTMLDivElement | null>;
}

export function ResultActions({ exportRef }: ResultActionsProps) {
  const router = useRouter();
  const { resetAll } = useBouquet();
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);

  const handleSave = async () => {
    if (!exportRef.current || busy) return;
    setBusy(true);
    setError(null);
    setSaved(false);

    const outcome = await exportBouquetPng(exportRef.current);

    if (outcome.status === "error") {
      setError(outcome.message);
    } else if (outcome.status === "fallback") {
      setFallbackUrl(outcome.dataUrl);
    } else {
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2200);
    }

    setBusy(false);
  };

  const handleCreateAnother = () => {
    resetAll();
    router.push("/shop");
  };

  return (
    <>
      <div className="flex flex-col items-stretch gap-3 w-full max-w-xs mx-auto md:mx-0">
        <Button
          type="button"
          variant="primary"
          size="lg"
          onClick={handleSave}
          disabled={busy}
        >
          {saved ? (
            <>
              <Check size={16} strokeWidth={2} />
              <span>Saved</span>
            </>
          ) : (
            <>
              <Download size={16} strokeWidth={1.8} />
              <span>{busy ? "Preparing…" : "Save My Bouquet"}</span>
            </>
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleCreateAnother}
        >
          <RotateCcw size={15} strokeWidth={1.8} />
          <span>Create Another</span>
        </Button>

        {error && (
          <p className="font-sans text-xs text-red-600 text-center" role="alert">
            {error}
          </p>
        )}
      </div>

      <ExportFallbackModal
        dataUrl={fallbackUrl}
        onClose={() => setFallbackUrl(null)}
      />
    </>
  );
}