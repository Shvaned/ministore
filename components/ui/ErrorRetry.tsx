"use client";

import { useRouter } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ErrorRetryProps {
  message: string;
}

export function ErrorRetry({ message }: ErrorRetryProps) {
  const router = useRouter();

  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-center">
      <AlertTriangle className="text-neutral-300" size={40} strokeWidth={1.5} />
      <div>
        <h3 className="text-sm font-semibold text-neutral-600">{message}</h3>
        <p className="mt-1 text-xs text-neutral-400">Please try again.</p>
      </div>
      <Button variant="outline" size="md" onClick={() => router.refresh()}>
        Retry
      </Button>
    </div>
  );
}
