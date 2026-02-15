import { Box, Button, Dialog, IconButton, Typography, Tooltip } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useState, useEffect } from "react";
import BudgetSelector from "../step2/BudgetSelector";
import { MIN_CUSTOM_BUDGET, MAX_CUSTOM_BUDGET } from "@/constants";

interface BudgetEditModalProps {
  open: boolean;
  onClose: () => void;
  initialBudget: string;
  initialCustomBudget: string;
  onUpdate: (budget: string, customBudget: string) => void;
}

export default function BudgetEditModal({
  open,
  onClose,
  initialBudget,
  initialCustomBudget,
  onUpdate,
}: BudgetEditModalProps) {
  const [selectedBudget, setSelectedBudget] = useState(initialBudget);
  const [customValue, setCustomValue] = useState(initialCustomBudget);
  const [isValid, setIsValid] = useState(true);

  // Update effect to validate whenever inputs change
  useEffect(() => {
    if (selectedBudget === "직접 입력") {
      if (!customValue) {
        setIsValid(false);
        return;
      }
      const numVal = parseInt(customValue.replace(/,/g, ""), 10);
      if (
        isNaN(numVal) ||
        numVal < MIN_CUSTOM_BUDGET ||
        numVal > MAX_CUSTOM_BUDGET
      ) {
        setIsValid(false);
      } else {
        setIsValid(true);
      }
    } else {
      // If a predefined budget option is selected, it's always valid (assuming selection is required)
      setIsValid(!!selectedBudget);
    }
  }, [selectedBudget, customValue]);

  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setSelectedBudget(initialBudget);
      setCustomValue(initialCustomBudget);
    }
  }, [open, initialBudget, initialCustomBudget]);

  const handleUpdate = () => {
    if (!isValid) return;
    onUpdate(selectedBudget, customValue);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md" // Increased from sm to match design better if needed, or keep sm
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "12px",
          p: "32px",
          position: "relative",
          maxWidth: "700px",
          overflow: "visible", // Allow tooltip to go outside
        },
      }}
    >
      <IconButton
        onClick={onClose}
        sx={{
          position: "absolute",
          right: 24,
          top: 24,
          color: "textGray.placeholder",
        }}
      >
        <CloseIcon />
      </IconButton>

      <Box sx={{ mb: "32px" }}>
        <Typography
          sx={{
            fontSize: "24px",
            fontWeight: 700,
            mb: "8px",
            color: "textGray.primary",
          }}
        >
          운송에 월간 얼마를 쓰고 계세요?
        </Typography>
        <Typography
          sx={{ color: "textGray.tertiary", fontSize: "16px", fontWeight: 500 }}
        >
          대략적인 금액도 괜찮아요! 평소 지출 규모를 선택해 주시면 AI가 비교
          리포트를 완성합니다.
        </Typography>
      </Box>

      <BudgetSelector
        budget={selectedBudget}
        customBudget={customValue}
        onBudgetSelect={setSelectedBudget}
        onCustomBudgetChange={setCustomValue}
        hideHeader={true}
        sx={{ mb: "32px" }}
      />

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Box
          sx={{
            position: "relative",
            display: "inline-block",
            // Crucial: allow mouse even if button is disabled (MUI disabled buttons have pointer-events: none)
            cursor: !isValid ? "not-allowed" : "default",
            "&:hover .error-tooltip": {
              opacity: 1,
              visibility: "visible",
            },
          }}
        >
          {!isValid && (
            <Box
              className="error-tooltip"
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
                opacity: 0,
                visibility: "hidden", // use visibility for better a11y/layout
                pointerEvents: "none",
                transition: "opacity 0.2s ease, visibility 0.2s ease",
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
                위에 입력하지 않은 정보가 있어요!
              </Typography>
            </Box>
          )}

          {/* Wrapper specifically for the button to ensure it captures hover */}
          <Box component="span" sx={{ display: 'inline-block', width: '100%' }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleUpdate}
              disabled={!isValid}
              sx={{
                minWidth: "120px",
                height: "48px",
                borderRadius: "8px",
                fontSize: "18px",
                // Ensure the button itself (if enabled) doesn't block events, though usually desirable.
                // When disabled, MUI sets pointer-events: none, so the wrapper box catches the hover.
                "&.Mui-disabled": {
                  bgcolor: "#E0E0E0",
                  color: "#9E9E9E",
                  pointerEvents: "none" // reinforce
                },
              }}
            >
              수정 완료
            </Button>
          </Box>
        </Box>
      </Box>
    </Dialog>
  );
}
