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
      <Typography sx={{ fontSize: "20px", fontWeight: 700, mb: "8px" }}>
        운송에 월간 얼마를 쓰고 계세요?
      </Typography>
      <Typography sx={{ color: "#7C818E", fontSize: "16px", mb: "20px", fontWeight: 500 }}>
        대략적인 금액도 괜찮아요! 평소 지출 규모를 선택해 주시면 AI가 비교 리포트를 완성합니다.
      </Typography>

      <Grid container spacing={1} sx={{ mb: "10px" }}>
        {BUDGETS.map((b) => (
          <Grid item xs={6} key={b}>
            <Box
              onClick={() => onBudgetSelect(b)}
              sx={{
                height: "64px",
                px: "20px",
                borderRadius: "10px",
                border: "1px solid",
                borderColor: budget === b ? "#14235A" : "#E8EAEC",
                bgcolor: budget === b ? "#14235A" : "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                cursor: "pointer",
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: budget === b ? "#14235A" : "#D1D5DB"
                }
              }}
            >
              <Typography 
                sx={{ 
                  fontSize: "18px", 
                  fontWeight: budget === b ? 600 : 500,
                  color: budget === b ? "#FFFFFF" : "#595F6B"
                }}
              >
                {b}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      {budget === "직접 입력" && (
        <Box sx={{ mt: "10px" }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="월간 기준 금액을 입력하세요."
            value={customBudget}
            onChange={(e) => onCustomBudgetChange(e.target.value)}
            InputProps={{
              endAdornment: (
                <Typography sx={{ color: "#9DA2AF", fontSize: "18px", fontWeight: 500 }}>
                  원
                </Typography>
              ),
              sx: { 
                height: "64px",
                borderRadius: "10px", 
                bgcolor: "#fff",
                fontSize: "18px",
                "& fieldset": { borderColor: "#E8EAEC" },
                "&.Mui-focused fieldset": { borderColor: "#14235A" },
                "& input::placeholder": { color: "#9DA2AF", opacity: 1 }
              }
            }}
          />
          <Box sx={{ display: "flex", justifyContent: "end", mt: "10px" }}>
            <Typography sx={{ color: "#9DA2AF", fontSize: "14px", fontWeight: 500 }}>
              연간 {formatNumber(getBudgetValue(budget, customBudget) * 12)}원으로 계산돼요.
            </Typography>
          </Box>
        </Box>
      )}
    </Box>
  );
}
