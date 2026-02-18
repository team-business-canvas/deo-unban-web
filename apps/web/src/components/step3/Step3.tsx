import { useState, useRef, useEffect, useCallback } from "react";
import { Box, Button, Paper, Typography } from "@mui/material";
import Image from "next/image";
import html2canvas from "html2canvas";
import { AnalysisResult, ContactInfo, VehicleId } from "@/types";
import { getBudgetValue } from "@/utils";
import { uploadUnbanImage } from "@/utils/unbanCalculator";
import { submitRecatchForm, updateRecatchLead, mapVehicleToRecatch, mapWeightToRecatch, RecatchFormAnswers } from "@/utils/recatch";
import { calculateAnnualTrips, getSavingsStatus } from "@/utils/fare";
import FareComparisonCards from "./FareComparisonCards";
import SavingsResult from "./SavingsResult";
import OptimizationStrategy from "./OptimizationStrategy";
import CustomerInfoDetail from "./CustomerInfoDetail";
import BudgetEditModal from "./BudgetEditModal";
import Toast from "../common/Toast";

interface Step3Props {
  budget: string;
  customBudget: string;
  analysisResult: AnalysisResult;
  contactInfo: ContactInfo;
  transportType: "regular" | "irregular";
  vehicleType: VehicleId | null;
  weight: string;
  selectedDays: string[];
  onRestart: () => void;
  onBudgetUpdate: (budget: string, customBudget: string) => void;
  departure: string;
  destination: string;
  onReportGenerated?: (base64: string) => void;
  visitorId: string | null;
  marketingConsent: boolean;
  firstShipmentMonth: string;
}

export default function Step3({
  budget,
  customBudget,
  analysisResult,
  contactInfo,
  transportType,
  vehicleType,
  weight,
  selectedDays,
  onRestart,
  onBudgetUpdate,
  departure,
  destination,
  onReportGenerated,
  visitorId,
  marketingConsent,
  firstShipmentMonth,
}: Step3Props) {
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  const captureAndSubmitReport = useCallback(async () => {
    if (!reportRef.current) return;

    try {
      const canvas = await html2canvas(reportRef.current, {
        useCORS: true,
        scale: 2,
        logging: false,
        backgroundColor: "#ffffff",
      });
      const base64 = canvas.toDataURL("image/png");
      onReportGenerated?.(base64);

      const response = await uploadUnbanImage(base64);
      const uploadedUrl = response.result?.fileUrl || "";
      if (uploadedUrl) setUploadedImageUrl(uploadedUrl);

      if (visitorId && vehicleType) {
        const monthlyBudgetVal = getBudgetValue(budget, customBudget);
        const currentAnnualVal = monthlyBudgetVal * 12;

        const formAnswers: RecatchFormAnswers = {
          name: contactInfo.name || "미입력",
          email: contactInfo.email || "no-email@example.com",
          phone: contactInfo.phone || "",
          company: contactInfo.company || "",
          department: contactInfo.department || "",
          transport_type: transportType,
          start_month: firstShipmentMonth,
          origin: departure,
          destination: destination,
          vehicle_type: mapVehicleToRecatch(vehicleType),
          tonnage: mapWeightToRecatch(weight),
          recommended_price: analysisResult?.unitPrice?.toString() ?? "0",
          estimated_annual_fare: analysisResult?.annualTotal?.toString() ?? "0",
          current_annual_fare: currentAnnualVal.toString(),
          marketing_consent: marketingConsent ? "true" : "false",
          image_url: uploadedUrl,
          referral_source: "운반비 계산기",
          savings_status: getSavingsStatus(currentAnnualVal, analysisResult?.annualTotal ?? 0),
        };

        await submitRecatchForm(visitorId, formAnswers);
      }
    } catch (error) {
      console.error("Failed to capture/upload/submit report:", error);
    }
  }, [analysisResult]);

  useEffect(() => {
    const timer = setTimeout(captureAndSubmitReport, 1000);
    return () => clearTimeout(timer);
  }, [captureAndSubmitReport]);

  const monthlyBudget = getBudgetValue(budget, customBudget);
  const currentAnnualFare = monthlyBudget * 12;
  const savingsStatus = getSavingsStatus(currentAnnualFare, analysisResult.annualTotal);
  const isSavingsFound = savingsStatus === 'down';
  const savingsAmount = currentAnnualFare - analysisResult.annualTotal;

  const calculatedAnnualTrips = calculateAnnualTrips(transportType, selectedDays);

  const handleConsultationRequest = async () => {
    if (!visitorId) return;

    try {
      await updateRecatchLead(visitorId, {
        consultation: true,
        current_annual_fare: currentAnnualFare,
        savings_status: savingsStatus,
      });
      setShowToast(true);
    } catch (error) {
      console.error("Failed to update lead:", error);
    }
  };

  return (
    <Box sx={{ pb: 6 }}>
      <Paper
        ref={reportRef}
        elevation={0}
        sx={{
          py: "32px",
          px: "28px",
          borderRadius: "8px",
          border: "1px solid #D9D9D9",
          boxShadow: "0px 4px 20px 0px #14235A14",
          bgcolor: "#fff",
          mb: 4
        }}
      >
        <Typography
          sx={{
            fontSize: "32px",
            fontWeight: 700,
            color: "textGray.primary",
            textAlign: "center",
            mb: "40px"
          }}
        >
          더 운반 <Box component="span" sx={{ color: "primary.main" }}>연간</Box> 운임 절감 리포트
        </Typography>

        <FareComparisonCards
          currentAnnualFare={currentAnnualFare}
          monthlyBudget={monthlyBudget}
          analysisResult={analysisResult}
          onEditClick={() => setShowBudgetModal(true)}
        />

        {isSavingsFound ? (
          <SavingsResult
            savingsAmount={savingsAmount}
            currentAnnualFare={currentAnnualFare}
            optimalAnnualFare={analysisResult.annualTotal}
            transportCount={calculatedAnnualTrips}
          />
        ) : (
          <OptimizationStrategy />
        )}

        <Box sx={{ mt: "40px" }}>
          <Typography sx={{ color: "textGray.placeholder", fontSize: "14px", fontWeight: 500, lineHeight: 1.6 }}>
            • 본 리포트는 운송 데이터 기반의 AI 알고리즘과 실제 배차 데이터를 분석한 결과입니다.<br />
            • 입력한 단일 노선 기준의 추정치로, 실제 화물 특성, 조건 등에 따라 변동될 수 있습니다.<br />
            • 보다 정밀한 분석과 추가 절감액은 더 운반 전문가와 확인해 보세요.
          </Typography>
        </Box>
      </Paper>

      <Box sx={{ mb: "40px" }}>
        {!isSavingsFound && (
          <Typography sx={{ textAlign: "center", color: "textGray.tertiary", fontSize: "16px", fontWeight: 500, mb: 2 }}>
            95년 운송 경험의 전문가가 귀사에 맞는 절감 전략을 찾아드려요.
          </Typography>
        )}
        <Button
          fullWidth
          variant="contained"
          color="primary"
          size="large"
          onClick={handleConsultationRequest}
        >
          {isSavingsFound ? "이 조건으로 맞춤 견적 상담 받기" : "전문가에게 정밀 분석 요청하기"}
        </Button>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, mb: 5 }}>
        <Image src="/icon/mail.svg" alt="Mail" width={20} height={20} style={{ transform: "translateY(-1px)" }} />
        <Typography sx={{ color: "textGray.secondary", fontSize: "16px", fontWeight: 500 }}>지금 보고 계신 리포트를 이메일로도 보내드렸어요. 메일함을 확인해 보세요!</Typography>
      </Box>

      <CustomerInfoDetail
        contactInfo={contactInfo}
        transportType={transportType}
        vehicleType={vehicleType}
        weight={weight}
        annualTrips={calculatedAnnualTrips}
        analysisResult={analysisResult}
        departure={departure}
        destination={destination}
      />

      <Box sx={{ display: "flex", justifyContent: "center", mt: "40px" }}>
        <Typography
          onClick={onRestart}
          sx={{
            color: "textGray.tertiary",
            fontSize: "18px",
            fontWeight: 600,
            textDecoration: "underline",
            cursor: "pointer"
          }}
        >
          다른 구간도 분석해 보기
        </Typography>
      </Box>

      <BudgetEditModal
        open={showBudgetModal}
        onClose={() => setShowBudgetModal(false)}
        initialBudget={budget}
        initialCustomBudget={customBudget}
        onUpdate={onBudgetUpdate}
      />
      <Toast 
        open={showToast} 
        message="상담 신청이 완료되었습니다." 
        onClose={() => setShowToast(false)} 
      />
    </Box>
  );
}
