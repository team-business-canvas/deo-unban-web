import { useState, useRef, useEffect } from "react";
import { Box, Button, Paper, Typography } from "@mui/material";
import Image from "next/image";
import html2canvas from "html2canvas";
import { AnalysisResult, ContactInfo, VehicleId } from "@/types";
import { formatNumber, getBudgetValue } from "@/utils";
import { uploadUnbanImage } from "@/utils/unbanCalculator";
import { submitRecatchForm, updateRecatchLead, RecatchFormAnswers } from "@/utils/recatch";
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
}: Step3Props) {
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reportRef.current) {
        // Delay to ensure fonts and layout finalized
        const timer = setTimeout(() => {
            html2canvas(reportRef.current as HTMLElement, {
                useCORS: true, 
                scale: 2, 
                logging: false,
                backgroundColor: "#ffffff", 
            }).then(async (canvas) => {
                const base64 = canvas.toDataURL("image/png");
                console.log("Report Image Generated (length):", base64.length);
                
                if (onReportGenerated) {
                    onReportGenerated(base64);
                }

                try {
                    console.log("Uploading report image...");
                    // 1. Upload Image
                    const response = await uploadUnbanImage(base64);
                    let uploadedUrl = "";
                    
                    if (response.result && response.result.fileUrl) {
                        console.log("Report image uploaded successfully:", response.result.fileUrl);
                        uploadedUrl = response.result.fileUrl;
                        setUploadedImageUrl(uploadedUrl);
                    }

                    // 2. Submit to Recatch if visitorId exists
                    if (visitorId) {
                        const monthlyBudgetVal = getBudgetValue(budget, customBudget);
                        const currentAnnualVal = monthlyBudgetVal * 12;
                        const savingsStatus = currentAnnualVal > analysisResult.annualTotal ? 'down' : 'up';
                        
                        // Map vehicle type to Recatch allowed values
                        // vehicleType: 'cargo' | 'wingbody' | 'top' | 'wingbody-cargo' | 'trailer' | 'damas' | 'labo'
                        // Recatch: 'cargo' | 'wing_body' | 'top' | 'wing_body_cargo' | 'trailer' | 'damas' | 'labo'
                        let recatchVehicleType = vehicleType as RecatchFormAnswers['vehicle_type'];
                        if (vehicleType === 'wingbody') recatchVehicleType = 'wing_body';
                        if (vehicleType === 'wingbody-cargo') recatchVehicleType = 'wing_body_cargo';

                        // Map weight to Recatch allowed values
                        // weight: '0.3톤' | '0.5톤' | '1톤' | '1.4톤' | '2.5톤' | '3.5톤' | '5톤' | '5톤축' | '11톤' | '18톤' | '25톤'
                        // Recatch: 't1', 't1_4', 't2_5', 't3_5', 't5', 't5_axle', 't11', 't18', 't25'
                        const weightMap: Record<string, RecatchFormAnswers['tonnage']> = {
                            '1톤': 't1', '1.4톤': 't1_4', '2.5톤': 't2_5', '3.5톤': 't3_5', 
                            '5톤': 't5', '5톤축': 't5_axle', '11톤': 't11', '18톤': 't18', '25톤': 't25'
                        };
                        const recatchTonnage = weightMap[weight];

                        const formAnswers: RecatchFormAnswers = {
                            name: contactInfo.name || "미입력",
                            email: contactInfo.email || "no-email@example.com",
                            phone: contactInfo.phone || "",
                            company: contactInfo.company || "",
                            department: contactInfo.department || "",
                            transport_type: transportType,
                            start_month: "", // Not available in current context, maybe add later if needed
                            origin: departure,
                            destination: destination,
                            vehicle_type: recatchVehicleType,
                            tonnage: recatchTonnage,
                            recommended_price: analysisResult.unitPrice.toString(),
                            estimated_annual_fare: analysisResult.annualTotal.toString(),
                            current_annual_fare: currentAnnualVal.toString(),
                            marketing_consent: marketingConsent ? "true" : "false",
                            image_url: uploadedUrl,
                            referral_source: "운반비 계산기",
                            savings_status: savingsStatus
                        };

                        console.log("Submitting to Recatch...", formAnswers);
                        await submitRecatchForm(visitorId, formAnswers);
                        console.log("Recatch submission successful");
                    }

                } catch (uploadError) {
                    console.error("Failed to upload/submit:", uploadError);
                }

            }).catch((err) => {
                console.error("Failed to generate report image:", err);
            });
        }, 1000); 
        return () => clearTimeout(timer);
    }
  }, [analysisResult]);

  const monthlyBudget = getBudgetValue(budget, customBudget);
  const currentAnnualFare = monthlyBudget * 12;
  const isSavingsFound = currentAnnualFare > analysisResult.annualTotal;
  const savingsAmount = currentAnnualFare - analysisResult.annualTotal;

  const calculatedAnnualTrips = transportType === "regular" ? selectedDays.length * 52 : 12;
  
  const handleConsultationRequest = async () => {
    if (!visitorId) return;

    try {
        const savingsStatus = currentAnnualFare > analysisResult.annualTotal ? 'down' : 'up';
        
        await updateRecatchLead(visitorId, {
            consultation: true,
            current_annual_fare: currentAnnualFare,
            savings_status: savingsStatus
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
