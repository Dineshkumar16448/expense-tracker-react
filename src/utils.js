export const CATEGORIES = ["Food", "Travel", "Shopping", "Bills", "Education", "Salary", "Other"];

export const rupee = (n) => "₹" + n.toLocaleString("en-IN");

export const todayStr = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};