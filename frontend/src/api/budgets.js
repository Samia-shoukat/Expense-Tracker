import client from "./client";

export const getBudgets = async () => {
  const response = await client.get("/api/budgets/");
  return response.data;
};

export const createBudget = async (budget) => {
  const response = await client.post("/api/budgets/", budget);
  return response.data;
};

export const updateBudget = async (id, amount) => {
  const response = await client.put(`/api/budgets/${id}`, { amount });
  return response.data;
};

// Progress bar ke liye status
export const getBudgetStatus = async (year, month) => {
  const response = await client.get(`/api/budgets/status/${year}/${month}`);
  return response.data;
};