import { Box, Button, Typography } from "@mui/material";
import { Agreements, ContactInfo } from "@/types";
import CompletionBanner from "./CompletionBanner";
import BudgetSelector from "./BudgetSelector";
import ContactForm from "./ContactForm";
import AgreementSection from "./AgreementSection";
import ValidatedSubmitButton from "../common/ValidatedSubmitButton";
import { MIN_CUSTOM_BUDGET, MAX_CUSTOM_BUDGET } from "@/constants";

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
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  };

  const validatePhone = (phone: string) => {
    const digits = phone.replace(/-/g, "");
    return /^010\d{7,8}$/.test(digits);
  };

  const isBudgetValid = () => {
    if (!budget) return false;
    if (budget === "직접 입력") {
      if (!customBudget) return false;
      const numVal = parseInt(customBudget.replace(/,/g, ""), 10);
      return (
        !isNaN(numVal) &&
        numVal >= MIN_CUSTOM_BUDGET &&
        numVal <= MAX_CUSTOM_BUDGET
      );
    }
    return true;
  };

  const isContactValid = () => {
    const { name, company, department, phone, email } = contactInfo;
    if (!name || !company || !department) return false;
    if (!validatePhone(phone)) return false;
    if (!validateEmail(email)) return false;
    return true;
  };

  const isAgreementValid = () => {
    // Assuming privacy agreement is mandatory. Marketing might be optional?
    // Usually 'agreements.privacy' is the required one.
    // Let's check if 'privacy' is true.
    return agreements.privacy;
  };

  const isFormValid = isBudgetValid() && isContactValid() && isAgreementValid();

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
      <AgreementSection
        agreements={agreements}
        onAgreementChange={onAgreementChange}
      />
      <Box sx={{ mt: 4 }}>
        <ValidatedSubmitButton
          fullWidth
          size="large"
          onClick={onSubmit}
          isValid={isFormValid}
          isLoading={loading}
          loadingText="분석 중..."
        >
          운임 절감액, 지금 바로 확인하기
        </ValidatedSubmitButton>
        <Typography
          sx={{
            textAlign: "center",
            color: "textGray.tertiary",
            fontSize: "16px",
            fontWeight: 500,
            mt: "20px",
          }}
        >
          더 운반 AI가 분석한 N만 건 이상의 실제 배차 데이터 기준이에요
        </Typography>
      </Box>
    </>
  );
}
