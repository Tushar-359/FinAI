interface iAppProps {
  amount: number;
  currency: "INR" | "INR" | "EUR";
}
  
  export function formatCurrency( {amount, currency}: iAppProps) {
    return new Intl.NumberFormat("en-IN",{
      style: "currency",
      currency: currency,
    }).format(amount);
  }