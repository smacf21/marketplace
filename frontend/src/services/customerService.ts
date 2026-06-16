import { api } from "./apiService";

export const CustomerService = {
  getCustomers: async () => {
    const res = await api.get("/Customers/GetCustomers");
    return res.data;
  },

  updateCustomer: async (id: number, customer: any) => {
    const response = await api.put(`/Customers/UpdateCustomer/${id}`, customer);
    return response.data;
  },

  createCustomer: async (customer: any) => {
    const response = await api.post(`/Customers/CreateCustomer`, customer);
    return response.data;
  },

  deleteCustomer: async (id: number) => {
    const response = await api.delete(`/Customers/DeleteCustomer/${id}`);
    return response.data;
  },

  acceptJob: async (data: any) => {
    const res = await api.post("/Customers/AcceptJobOffer", data);
    return res.data;
  },
};
