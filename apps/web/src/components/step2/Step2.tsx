import { Box, Button, Typography } from "@mui/material";
import { Agreements, ContactInfo } from "@/types";
import CompletionBanner from "./CompletionBanner";
import BudgetSelector from "./BudgetSelector";
import ContactForm from "./ContactForm";
import AgreementSection from "./AgreementSection";

interface Step2Props {
  budget: string;
  customBudget: string;
  contactInfo: ContactInfo;
  agreements: Agreements;
  loading: boolean;
  onBudgetSelect: (budget: string) => void;
  onCustomBudgetChange: (value: string) => void;
  onContactChange: (field: keyof ContactInfo, value: string) => void;
  onAgreementChange: (type: keyof Agreements) => void;
  onSubmit: () => void;
}

export default function Step2({
  budget,
  customBudget,
  contactInfo,
  agreements,
  loading,
  onBudgetSelect,
  onCustomBudgetChange,
  onContactChange,
  onAgreementChange,
  onSubmit,
}: Step2Props) {
  return (
    <>
      <CompletionBanner />
      <BudgetSelector
        budget={budget}
        customBudget={customBudget}
        onBudgetSelect={onBudgetSelect}
        onCustomBudgetChange={onCustomBudgetChange}
      />
      <ContactForm contactInfo={contactInfo} onContactChange={onContactChange} />
      <AgreementSection agreements={agreements} onAgreementChange={onAgreementChange} />
      <Box sx={{ mt: 4 }}>
        <Button
          fullWidth
          variant="contained"
          size="large"
          onClick={onSubmit}
          disabled={loading}
          sx={{
            height: "60px",
            borderRadius: "6px",
            bgcolor: "#2563EB",
            fontWeight: 700,
            fontSize: "20px",
            textTransform: "none",
            boxShadow: "none",
            "&:hover": { bgcolor: "#1E40AF", boxShadow: "none" }
          }}
        >
          {loading ? "분석 중..." : "운임 절감액, 지금 바로 확인하기"}
        </Button>
        <Typography sx={{ textAlign: "center", color: "#7C818E", fontSize: "16px", fontWeight: 500, mt: "20px" }}>
          더 운반 AI가 분석한 N만 건 이상의 실제 배차 데이터 기준이에요
        </Typography>
      </Box>
    </>
  );
}
