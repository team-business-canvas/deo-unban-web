import { Box, Grid, TextField, Typography, SxProps, Theme } from "@mui/material";
import { BUDGETS } from "@/constants";
import { formatNumber, getBudgetValue } from "@/utils";

interface BudgetSelectorProps {
  budget: string;
  customBudget: string;
  onBudgetSelect: (budget: string) => void;
  onCustomBudgetChange: (value: string) => void;
  hideHeader?: boolean;
  sx?: SxProps<Theme>;
}

export default function BudgetSelector({
  budget,
  customBudget,
  onBudgetSelect,
  onCustomBudgetChange,
  hideHeader = false,
  sx: sxProp = {}
}: BudgetSelectorProps) {
  return (
    <Box sx={{ mb: hideHeader ? 0 : "60px", ...(sxProp as object) }}>
      {!hideHeader && (
        <>
          <Typography sx={{ fontSize: "20px", fontWeight: 700, mb: "8px" }}>
            운송에 월간 얼마를 쓰고 계세요?
          </Typography>
          <Typography sx={{ color: "textGray.tertiary", fontSize: "16px", mb: "20px", fontWeight: 500 }}>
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
                borderColor: budget === b ? "navy.dark" : "border.main",
                bgcolor: budget === b ? "navy.dark" : "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                cursor: "pointer",
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: budget === b ? "navy.dark" : "border.hover"
                }
              }}
            >
              <Typography
                sx={{
                  fontSize: "18px",
                  fontWeight: budget === b ? 600 : 500,
                  color: budget === b ? "navy.contrastText" : "textGray.secondary"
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
                <Typography sx={{ color: "textGray.tertiary", fontSize: "18px", fontWeight: 600, ml: "8px" }}>
                  원
                </Typography>
              ),
              sx: {
                height: "60px",
                bgcolor: "#fff",
                pr: "20px",
                "& input": {
                  padding: "0 0 0 20px",
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "textGray.primary",
                  textAlign: "right",
                  height: "60px",
                  boxSizing: "border-box"
                },
                "& input::placeholder": {
                  fontSize: "18px",
                  fontWeight: 500,
                  textAlign: "left"
                }
              }
            }}
          />
        </Box>
      )}

      {getBudgetValue(budget, customBudget) > 0 && (
        <Box sx={{ display: "flex", justifyContent: "end", mt: "8px" }}>
          <Typography sx={{ color: "textGray.tertiary", fontSize: "16px", fontWeight: 500 }}>
            연간 {formatNumber(Math.floor((getBudgetValue(budget, customBudget) * 12) / 10000))} 만원으로 계산돼요.
          </Typography>
        </Box>
      )}
    </Box>
  );
}
