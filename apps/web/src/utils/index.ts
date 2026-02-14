export const formatNumber = (num: number) =>
  new Intl.NumberFormat("ko-KR").format(num);

const BUDGET_VALUES: Record<string, number> = {
  "월간 1천만원 미만": 10_000_000,
  "월간 5천만원 미만": 50_000_000,
  "월간 1억원 미만": 100_000_000,
  "월간 5억원 미만": 500_000_000,
  "월간 5억원 이상": 500_000_000,
};

export const getBudgetValue = (budget: string, customBudget: string): number => {
  if (budget === "직접 입력") {
    return parseInt(customBudget.replace(/[^0-9]/g, "")) || 0;
  }
  return BUDGET_VALUES[budget] ?? 0;
};
