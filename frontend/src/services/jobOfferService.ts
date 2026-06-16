import { api } from "./apiService";

export const JobOfferService = {
  getJobOffersByCustomer: async (customerId: number) => {
    const res = await api.get(
      `/Customers/GetJobOffersByCustomer/${customerId}`
    );
    return res.data;
  },

  getJobOffers: async () => {
    const res = await api.get("/JobOffers/GetJobOffers");
    return res.data;
  },

  createJobOffer: async (data: any) => {
    const res = await api.post("/JobOffers/CreateJobOffer", data);
    return res.data;
  },

  acceptJobOffer: async (jobOfferId: number) => {
    const res = await api.post("/jobOffers/AcceptJobOffer/", jobOfferId);
    return res.data;
  },
};
