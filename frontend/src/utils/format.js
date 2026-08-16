export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 0,
  }).format(amount || 0);
};

export const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const todayISO = () => new Date().toISOString().split("T")[0];

export const CATEGORIES = [
  "Food",
  "Travel",
  "Bills",
  "Shopping",
  "Health",
  "Other",
];

export const CATEGORY_COLORS = {
  Food: "#f97316",
  Travel: "#3b82f6",
  Bills: "#ef4444",
  Shopping: "#a855f7",
  Health: "#10b981",
  Other: "#64748b",
};