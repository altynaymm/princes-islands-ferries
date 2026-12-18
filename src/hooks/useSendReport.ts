import { useState } from "react";
import type { Report } from "@/domain/report";
import { sendReport } from "@/services/api";

type SendStatus = "idle" | "sending" | "sent" | "failed";

export const useSendReport = () => {
  const [status, setStatus] = useState<SendStatus>("idle");

  const send = async (report: Report) => {
    setStatus("sending");
    try {
      await sendReport(report);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return { status, send };
};
