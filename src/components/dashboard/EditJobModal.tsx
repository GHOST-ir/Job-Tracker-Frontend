"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/Input";

const schema = z.object({
  company: z.string().min(1),
  position: z.string().min(1),
  status: z.enum(["APPLIED", "INTERVIEW", "OFFER", "REJECTED"]),
  appliedAt: z.string().min(1),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function EditJobModal({
  open,
  onClose,
  onSubmit,
  defaultValues,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: FormValues) => void;
  defaultValues: FormValues;
}) {
  const { register, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h3 className="mb-4 text-lg font-semibold">Edit Job</h3>

        <form
          className="space-y-3"
          onSubmit={handleSubmit(onSubmit)}
        >
          <Input placeholder="Company" {...register("company")} />
          <Input placeholder="Position" {...register("position")} />

          <select
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
            {...register("status")}
          >
            <option className="text-black" value="APPLIED">Applied</option>
            <option className="text-black" value="INTERVIEW">Interview</option>
            <option className="text-black" value="OFFER">Offer</option>
            <option className="text-black" value="REJECTED">Rejected</option>
          </select>

          <Input type="date" {...register("appliedAt")} />
          <Input placeholder="Notes" {...register("notes")} />

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
