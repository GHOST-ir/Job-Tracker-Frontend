"use client";

import { useState } from "react";
import { useJobs, useUpdateJob, useDeleteJob } from "@/lib/hooks";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/Toast";
import { EditJobModal } from "./EditJobModal";

const statusColors: Record<
  "APPLIED" | "INTERVIEW" | "OFFER" | "REJECTED",
  "blue" | "amber" | "green" | "rose"
> = {
  APPLIED: "blue",
  INTERVIEW: "amber",
  OFFER: "green",
  REJECTED: "rose",
};

export function JobList() {
  const { data, isLoading, error } = useJobs({ page: 1, limit: 6 });
  const updateJob = useUpdateJob();
  const deleteJob = useDeleteJob();
  const { notify } = useToast();

  const [editingJob, setEditingJob] = useState<any>(null);

  if (isLoading) return <p className="text-white/50">Loading...</p>;
  if (error) return <p className="text-red-400">Error: {error.message}</p>;

  const items = data?.jobs?.items ?? [];

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/60">
        No applications yet. Add your first job to see it here.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((job) => (
        <div
          key={job.id}
          className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3"
        >
          <div>
            <p className="font-medium">{job.company}</p>
            <p className="text-xs text-white/50">{job.position}</p>
          </div>

          <div className="flex items-center gap-3">
            <Badge color={statusColors[job.status]}>{job.status}</Badge>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setEditingJob(job)}
            >
              Edit
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={async () => {
                if (!confirm("Delete this job?")) return;
                await deleteJob.mutateAsync({ id: job.id });
                notify({ title: "Job deleted", type: "info" });
              }}
            >
              Delete
            </Button>
          </div>
        </div>
      ))}

      <EditJobModal
        open={!!editingJob}
        onClose={() => setEditingJob(null)}
        defaultValues={{
          company: editingJob?.company ?? "",
          position: editingJob?.position ?? "",
          status: editingJob?.status ?? "APPLIED",
          appliedAt: editingJob?.appliedAt ?? "",
          notes: editingJob?.notes ?? "",
        }}
        onSubmit={async (values) => {
          await updateJob.mutateAsync({ id: editingJob.id, input: values });
          notify({ title: "Job updated", type: "success" });
          setEditingJob(null);
        }}
      />
    </div>
  );
}
