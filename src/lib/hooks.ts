import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { graphqlClient } from "./graphqlClient";
import {
  ADD_JOB_MUTATION,
  JOBS_QUERY,
  UPDATE_JOB_MUTATION,
  DELETE_JOB_MUTATION,
} from "./gql";

type Job = {
  id: string;
  company: string;
  position: string;
  status: "APPLIED" | "INTERVIEW" | "OFFER" | "REJECTED";
  appliedAt: string;
  notes?: string;
};

type JobsResponse = {
  jobs: {
    items: Job[];
    total: number;
    page: number;
  };
};

type CreateJobInput = {
  company: string;
  position: string;
  status: "APPLIED" | "INTERVIEW" | "OFFER" | "REJECTED";
  appliedAt: string;
  notes?: string;
};

type UpdateJobInput = Partial<CreateJobInput>;

type AddJobResponse = {
  addJob: Job;
};

type UpdateJobResponse = {
  updateJob: Job;
};

type DeleteJobResponse = {
  deleteJob: boolean;
};

export function useAddJob() {
  const qc = useQueryClient();
  return useMutation<AddJobResponse, Error, CreateJobInput>({
    mutationFn: (input) => graphqlClient.request(ADD_JOB_MUTATION, { input }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["jobs"] });
      qc.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

export function useUpdateJob() {
  const qc = useQueryClient();
  return useMutation<
    UpdateJobResponse,
    Error,
    { id: string; input: UpdateJobInput }
  >({
    mutationFn: ({ id, input }) =>
      graphqlClient.request(UPDATE_JOB_MUTATION, { id, input }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["jobs"] });
      qc.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

export function useDeleteJob() {
  const qc = useQueryClient();
  return useMutation<DeleteJobResponse, Error, { id: string }>({
    mutationFn: ({ id }) => graphqlClient.request(DELETE_JOB_MUTATION, { id }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["jobs"] });
      qc.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

export function useJobs(params?: {
  filter?: { status?: Job["status"] };
  search?: string;
  page?: number;
  limit?: number;
}) {
  return useQuery<JobsResponse, Error>({
    queryKey: ["jobs", params],
    queryFn: () =>
      graphqlClient.request(JOBS_QUERY, {
        page: params?.page,
        limit: params?.limit,
        status: params?.filter?.status,
        search: params?.search,
      }),
  });
}
