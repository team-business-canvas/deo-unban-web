import { Box, Grid, TextField, Typography } from "@mui/material";
import { BUDGETS } from "@/constants";
import { formatNumber, getBudgetValue } from "@/utils";

interface BudgetSelectorProps {
  budget: string;
  customBudget: string;
  onBudgetSelect: (budget: string) => void;
  onCustomBudgetChange: (value: string) => void;
}

export default function BudgetSelector({ budget, customBudget, onBudgetSelect, onCustomBudgetChange }: BudgetSelectorProps) {
  return (
    <Box sx={{ mb: "60px" }}>
      <Typography variant="h6" className="font-bold mb-1" sx={{ fontSize: "20px" }}>운송에 월간 얼마를 쓰고 계세요?</Typography>
      <Typography sx={{ color: "#7C818E", fontSize: "16px", mb: 4, fontWeight: 500 }}>대략적인 금액도 괜찮아요! 평소 지출 규모를 선택해 주시면 AI가 비교 리포트를 완성합니다.</Typography>

      <Grid container spacing={1.5} sx={{ mb: 2 }}>
        {BUDGETS.map((b) => (
          <Grid item xs={6} key={b}>
            <Box
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-center min-h-[64px] ${
                budget === b ? "border-[#1E293B] bg-[#1E293B] text-white" : "border-[#F3F4F6] bg-white text-black"
              }`}
              onClick={() => onBudgetSelect(b)}
            >
              <Typography className="text-sm font-bold text-center">{b}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      {budget === "직접 입력" && (
        <Box className="mt-2">
          <TextField
            fullWidth
            variant="outlined"
            placeholder="월간 기준 금액을 입력하세요."
            value={customBudget}
            onChange={(e) => onCustomBudgetChange(e.target.value)}
            InputProps={{
              endAdornment: <Typography variant="body2" className="text-black font-medium">원</Typography>,
              sx: { borderRadius: 3, bgcolor: "#F9FAFB", "& fieldset": { borderColor: "#E5E7EB" } }
            }}
          />
          <Box className="flex justify-end mt-1">
            <Typography className="text-[#9CA3AF] text-xs">연간 {formatNumber(getBudgetValue(budget, customBudget) * 12)}원으로 계산돼요.</Typography>
          </Box>
        </Box>
      )}
    </Box>
  );
}
