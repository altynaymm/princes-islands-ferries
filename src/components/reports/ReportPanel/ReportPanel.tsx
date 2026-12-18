import ReportForm from "@/components/reports/ReportForm/ReportForm";
import ReportThanks from "@/components/reports/ReportThanks/ReportThanks";
import { LIST_REPORT_OPTIONS, TRIP_REPORT_OPTIONS } from "@/constants/reportOptions";
import type { ReportSubject } from "@/domain/report";
import { useSendReport } from "@/hooks/useSendReport";

type ReportPanelProps = {
  subject: ReportSubject;
  onClose: () => void;
};

const ReportPanel = ({ subject, onClose }: ReportPanelProps) => {
  const { status, send } = useSendReport();
  if (status === "sent") return <ReportThanks onClose={onClose} />;

  return (
    <ReportForm
      subject={subject}
      options={subject.departureTime ? TRIP_REPORT_OPTIONS : LIST_REPORT_OPTIONS}
      isSending={status === "sending"}
      hasFailed={status === "failed"}
      onSend={send}
    />
  );
};

export default ReportPanel;
