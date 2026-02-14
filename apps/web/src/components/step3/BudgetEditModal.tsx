import { Box, Button, Dialog, DialogContent, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";
import BudgetSelector from "../step2/BudgetSelector";

interface BudgetEditModalProps {
  open: boolean;
  onClose: () => void;
  initialBudget: string;
  initialCustomBudget: string;
  onUpdate: (budget: string, customBudget: string) => void;
}

export default function BudgetEditModal({ open, onClose, initialBudget, initialCustomBudget, onUpdate }: BudgetEditModalProps) {
  const [selectedBudget, setSelectedBudget] = useState(initialBudget);
  const [customValue, setCustomValue] = useState(initialCustomBudget);

  const handleUpdate = () => {
    onUpdate(selectedBudget, customValue);
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "12px",
          p: "32px",
          position: "relative",
          maxWidth: "700px" // 이미지에 맞춰 약간 더 넓게 조정
        }
      }}
    >
      <IconButton
        onClick={onClose}
        sx={{
          position: "absolute",
          right: 24,
          top: 24,
          color: "#9DA2AF"
        }}
      >
        <CloseIcon />
      </IconButton>

      <Box sx={{ mb: "32px" }}>
        <Typography sx={{ fontSize: "24px", fontWeight: 700, mb: "8px", color: "#323740" }}>
          운송에 월간 얼마를 쓰고 계세요?
        </Typography>
        <Typography sx={{ color: "#7C818E", fontSize: "16px", fontWeight: 500 }}>
          대략적인 금액도 괜찮아요! 평소 지출 규모를 선택해 주시면 AI가 비교 리포트를 완성합니다.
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
        <Button
          variant="contained"
          onClick={handleUpdate}
          sx={{
            minWidth: "120px",
            height: "48px",
            borderRadius: "8px",
            bgcolor: "#2563EB",
            fontSize: "18px",
            fontWeight: 700,
            textTransform: "none",
            "&:hover": { bgcolor: "#1E40AF" }
          }}
        >
          수정 완료
        </Button>
      </Box>
    </Dialog>
  );
}
