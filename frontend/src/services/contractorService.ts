import { api } from "./apiService";

export const ContractorService = {
  getContractors: async () => {
    const res = await api.get("/contractors/GetContractors");
    return res.data;
  },
};