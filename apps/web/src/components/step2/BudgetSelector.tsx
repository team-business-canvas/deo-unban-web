import { Box, Grid, TextField, Typography, SxProps, Theme } from "@mui/material";
import { BUDGETS, MIN_CUSTOM_BUDGET, MAX_CUSTOM_BUDGET } from "@/constants";
import { useState } from "react";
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
  const [isError, setIsError] = useState(false);
  const [showErrorTooltip, setShowErrorTooltip] = useState(false);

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
        <Box sx={{ mt: "8px", position: "relative" }}>
          {showErrorTooltip && (
            <Box
              sx={{
                position: "absolute",
                top: -50,
                left: "50%",
                transform: "translateX(-50%)",
                width: "max-content",
                bgcolor: "#FF406E",
                color: "white",
                px: 2,
                py: 1,
                borderRadius: "8px",
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                zIndex: 10,
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: -6,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 0,
                  height: 0,
                  borderLeft: "6px solid transparent",
                  borderRight: "6px solid transparent",
                  borderTop: "6px solid #FF406E",
                },
              }}
            >
              <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
                정확한 운임을 입력하셨나요?
              </Typography>
            </Box>
          )}
          <TextField
            fullWidth
            variant="outlined"
            placeholder="월간 기준 금액을 입력하세요."
            value={customBudget}
            onChange={(e) => {
              const val = e.target.value.replace(/[^0-9]/g, "");
              if (val === "") {
                onCustomBudgetChange("");
                setIsError(false);
                setShowErrorTooltip(false);
              } else {
                const numVal = parseInt(val, 10);
                if (numVal < MIN_CUSTOM_BUDGET || numVal > MAX_CUSTOM_BUDGET) {
                  setIsError(true);
                  if (!showErrorTooltip) {
                    setShowErrorTooltip(true);
                    setTimeout(() => {
                      setShowErrorTooltip(false);
                      // Do NOT reset isError here to keep the red border
                    }, 5000);
                  }
                } else {
                  setIsError(false);
                  setShowErrorTooltip(false);
                }
                const formatted = Number(val).toLocaleString();
                onCustomBudgetChange(formatted);
              }
            }}
            InputProps={{
              endAdornment: (
                <Typography
                  sx={{
                    color: "textGray.tertiary",
                    fontSize: "18px",
                    fontWeight: 600,
                    ml: "8px",
                  }}
                >
                  원
                </Typography>
              ),
              sx: {
                height: "60px",
                bgcolor: "#fff",
                pr: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: isError ? "#ED3B72" : "inherit",
                  borderWidth: isError ? "1px" : "1px",
                  boxShadow: isError ? "0px 0px 0px 3px #ED3B7226" : "none",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: isError ? "#ED3B72" : "inherit",
                  boxShadow: isError ? "0px 0px 0px 3px #ED3B7226" : "none",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: isError ? "#ED3B72" : "primary.main",
                  boxShadow: isError ? "0px 0px 0px 3px #ED3B7226" : "none",
                },
                "& input": {
                  padding: "0 0 0 20px",
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "textGray.primary",
                  textAlign: "right",
                  height: "60px",
                  boxSizing: "border-box",
                },
                "& input::placeholder": {
                  fontSize: "18px",
                  fontWeight: 500,
                  textAlign: "left",
                },
              },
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
