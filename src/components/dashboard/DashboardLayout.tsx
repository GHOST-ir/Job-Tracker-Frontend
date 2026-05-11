import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { JobList } from "./JobList";
import { JobForm } from "./JobForm";

export function DashboardLayout() {
  return (
    <div className="space-y-8">
      {/* ...Header و Stats قبلی... */}

      <section className="grid gap-6 lg:grid-cols-[1.8fr_1fr]">
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">Recent Applications</h3>
            <Button size="sm" variant="ghost">View All</Button>
          </div>
          <div className="mt-4">
            <JobList />
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold text-lg">Add New Job</h3>
          <div className="mt-4">
            <JobForm />
          </div>
        </Card>
      </section>
    </div>
  );
}
