import { api } from "./apiService";

export const JobsService = {
  getJobs: async () => {
    const res = await api.get("/Jobs/GetJobs");
    return res.data;
  },

  getJobById: async (id: number) => {
    const res = await api.get(`/Jobs/GetJobById/${id}`);
    return res.data;
  },

  createJob: async (data: any) => {
    const res = await api.post("/Jobs/CreateJob", data);
    return res.data;
  }
};