"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/Input";
import { useAddJob } from "@/lib/hooks";

const schema = z.object({
  company: z.string().min(2),
  position: z.string().min(2),
  status: z.enum(["APPLIED", "INTERVIEW", "OFFER", "REJECTED"]),
  appliedAt: z.string().min(4),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function JobForm() {
  const { mutateAsync, isPending } = useAddJob();

  const { register, handleSubmit, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      status: "APPLIED",
      appliedAt: new Date().toISOString().slice(0, 10),
    },
  });

  async function onSubmit(data: FormData) {
    await mutateAsync({
      ...data,
      appliedAt: new Date(data.appliedAt).toISOString(),
    });
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <Input placeholder="Company" {...register("company")} />
      <Input placeholder="Position" {...register("position")} />
      <select
        {...register("status")}
        className="h-10 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-white"
      >
        <option className="text-black" value="APPLIED">Applied</option>
        <option className="text-black" value="INTERVIEW">Interview</option>
        <option className="text-black" value="OFFER">Offer</option>
        <option className="text-black" value="REJECTED">Rejected</option>
      </select>
      <Input type="date" {...register("appliedAt")} />
      <Input placeholder="Notes (optional)" {...register("notes")} />
      <Button disabled={isPending} className="w-full">
        {isPending ? "Saving..." : "Save Job"}
      </Button>
    </form>
  );
}
