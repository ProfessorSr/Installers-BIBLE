export type JobStatus = "scheduled" | "in_progress" | "completed" | "canceled";

export interface InstallJob {
  id: string;
  vehicleId: string;
  customerName: string;
  scheduledFor: string;
  status: JobStatus;
  workSummary: string;
  createdAt: string;
  updatedAt: string;
}
