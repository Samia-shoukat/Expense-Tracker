import client from "./client";

// Saare expenses laata hai, optional filters ke saath
export const getExpenses = async (filters = {}) => {
  const params = {};
  if (filters.category) params.category = filters.category;
  if (filters.startDate) params.start_date = filters.startDate;
  if (filters.endDate) params.end_date = filters.endDate;

  const response = await client.get("/api/expenses/", { params });
  return response.data;
};

// Naya expense banata hai
export const createExpense = async (expense) => {
  const response = await client.post("/api/expenses/", expense);
  return response.data;
};

// Maujooda expense update karta hai
export const updateExpense = async (id, expense) => {
  const response = await client.put(`/api/expenses/${id}`, expense);
  return response.data;
};

// Expense delete karta hai
export const deleteExpense = async (id) => {
  await client.delete(`/api/expenses/${id}`);
};