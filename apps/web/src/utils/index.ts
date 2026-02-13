export const formatNumber = (num: number) =>
  new Intl.NumberFormat("ko-KR").format(num);

export const getBudgetValue = (budget: string, customBudget: string): number => {
  if (budget === "직접 입력")
    return parseInt(customBudget.replace(/[^0-9]/g, "")) || 0;
  if (budget === "월간 1천만원 미만") return 5000000;
  if (budget === "월간 5천만원 미만") return 30000000;
  if (budget === "월간 1억원 미만") return 75000000;
  if (budget === "월간 5억원 미만") return 300000000;
  if (budget === "월간 5억원 이상") return 700000000;
  return 0;
};
