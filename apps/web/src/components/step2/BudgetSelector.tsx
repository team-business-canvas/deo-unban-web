import { Box, Grid, TextField, Typography } from "@mui/material";
import { BUDGETS } from "@/constants";
import { formatNumber, getBudgetValue } from "@/utils";

interface BudgetSelectorProps {
  budget: string;
  customBudget: string;
  onBudgetSelect: (budget: string) => void;
  onCustomBudgetChange: (value: string) => void;
  hideHeader?: boolean;
  sx?: any;
}

export default function BudgetSelector({ 
  budget, 
  customBudget, 
  onBudgetSelect, 
  onCustomBudgetChange,
  hideHeader = false,
  sx = {}
}: BudgetSelectorProps) {
  return (
    <Box sx={{ mb: hideHeader ? 0 : "60px", ...sx }}>
      {!hideHeader && (
        <>
          <Typography sx={{ fontSize: "20px", fontWeight: 700, mb: "8px" }}>
            운송에 월간 얼마를 쓰고 계세요?
          </Typography>
          <Typography sx={{ color: "#7C818E", fontSize: "16px", mb: "20px", fontWeight: 500 }}>
            대략적인 금액도 괜찮아요! 평소 지출 규모를 선택해 주시면 AI가 비교 리포트를 완성합니다.
          </Typography>
        </>
      )}

      <Grid container columnSpacing={1} rowSpacing={1} sx={{ mb: budget === "직접 입력" ? "8px" : "0" }}>
        {BUDGETS.map((b) => (
          <Grid item xs={6} key={b}>
            <Box
              onClick={() => onBudgetSelect(b)}
              sx={{
                height: "60px",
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
        <Box sx={{ mt: "8px" }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="월간 기준 금액을 입력하세요."
            value={customBudget}
            onChange={(e) => {
              const val = e.target.value.replace(/[^0-9]/g, "");
              if (val === "") {
                onCustomBudgetChange("");
              } else {
                const formatted = Number(val).toLocaleString();
                onCustomBudgetChange(formatted);
              }
            }}
            InputProps={{
              endAdornment: (
                <Typography sx={{ color: "#7C818E", fontSize: "18px", fontWeight: 600, ml: "8px" }}>
                  원
                </Typography>
              ),
              sx: { 
                height: "60px",
                borderRadius: "10px", 
                bgcolor: "#fff",
                pr: "20px",
                "& .MuiOutlinedInput-notchedOutline": { borderColor: "#E8EAEC" },
                "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#2563EB" },
                "&.Mui-focused": {
                  boxShadow: "0px 0px 0px 3px #2563EB26"
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#2563EB" },
                "& input": {
                  padding: "0 0 0 20px",
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#323740",
                  textAlign: "right",
                  height: "60px",
                  boxSizing: "border-box"
                },
                "& input::placeholder": { 
                  color: "#9DA2AF", 
                  fontSize: "18px",
                  fontWeight: 500,
                  opacity: 1,
                  textAlign: "left"
                }
              }
            }}
          />
        </Box>
      )}

      {getBudgetValue(budget, customBudget) > 0 && (
        <Box sx={{ display: "flex", justifyContent: "end", mt: "8px" }}>
          <Typography sx={{ color: "#7C818E", fontSize: "16px", fontWeight: 500 }}>
            연간 {formatNumber(Math.floor((getBudgetValue(budget, customBudget) * 12) / 10000))} 만원으로 계산돼요.
          </Typography>
        </Box>
      )}
    </Box>
  );
}
