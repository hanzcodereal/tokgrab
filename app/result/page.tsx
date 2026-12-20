import { Suspense } from "react";
import type { Metadata } from "next";
import ResultView from "@/components/ResultView";

export const metadata: Metadata = {
  title: "Hasil unduhan",
  robots: { index: false },
};

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="state-loading">
          <span className="spinner" role="status" aria-label="Memuat hasil" />
        </div>
      }
    >
      <ResultView />
    </Suspense>
  );
}
