export const JOBS_QUERY = `
  query Jobs($page: Int, $limit: Int, $status: JobStatus, $search: String) {
    jobs(page: $page, limit: $limit, status: $status, search: $search) {
      items {
        id
        company
        position
        status
        appliedAt
        notes
      }
      total
      page
    }
  }
`;

export const STATS_QUERY = `
  query Stats {
    stats {
      total
      applied
      interview
      offer
      rejected
    }
  }
`;

export const ADD_JOB_MUTATION = `
  mutation AddJob($input: CreateJobInput!) {
    addJob(input: $input) {
      id
      company
      position
      status
      appliedAt
      notes
    }
  }
`;

export const UPDATE_JOB_MUTATION = `
  mutation UpdateJob($id: ID!, $input: UpdateJobInput!) {
    updateJob(id: $id, input: $input) {
      id
      company
      position
      status
      appliedAt
      notes
    }
  }
`;

export const DELETE_JOB_MUTATION = `
  mutation DeleteJob($id: ID!) {
    deleteJob(id: $id)
  }
`;
