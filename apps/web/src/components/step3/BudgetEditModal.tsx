import { Box, Button, Dialog, IconButton, Typography, Tooltip } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useState, useEffect } from "react";
import BudgetSelector from "../step2/BudgetSelector";
import ValidatedSubmitButton from "../common/ValidatedSubmitButton";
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
        <ValidatedSubmitButton
          onClick={handleUpdate}
          isValid={isValid}
          sx={{
            minWidth: "120px",
            height: "48px",
            borderRadius: "8px",
            fontSize: "18px",
          }}
        >
          수정 완료
        </ValidatedSubmitButton>
      </Box>
    </Dialog>
  );
}
