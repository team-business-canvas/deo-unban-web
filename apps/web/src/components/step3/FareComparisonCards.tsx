import { Box, Divider, Typography } from "@mui/material";
import Image from "next/image";
import { AnalysisResult } from "@/types";
import { formatNumber } from "@/utils";

interface FareComparisonCardsProps {
  currentAnnualFare: number;
  monthlyBudget: number;
  analysisResult: AnalysisResult;
  onEditClick: () => void;
}

function OptimalFareCard({ currentAnnualFare, analysisResult }: { currentAnnualFare: number; analysisResult: AnalysisResult }) {
  const isSavingsFound = currentAnnualFare > analysisResult.annualTotal;
  const themeColor = isSavingsFound ? "primary.main" : "textGray.placeholder";
  const themeHex = isSavingsFound ? "#2563EB" : "#9DA2AF";

  return (
    <Box
      sx={{
        bgcolor: themeColor,
        border: "none",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: `0px 10px 20px 0px ${themeHex}14`,
        display: "flex",
        flexDirection: "column"
      }}
    >
      <Box sx={{ color: "white", display: "flex", alignItems: "center", justifyContent: "center", py: "6px", minHeight: "32px" }}>
        <Typography sx={{ fontSize: "16px", fontWeight: 600, lineHeight: 1, transform: "translateY(1px)" }}>더 운반 AI 최적 운임</Typography>
      </Box>
      <Box
        sx={{
          bgcolor: "#fff",
          border: `1px solid ${themeHex}`,
          borderRadius: "6px",
          p: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 0
        }}
      >
        <Typography sx={{ color: "textGray.tertiary", fontSize: "16px", fontWeight: 600 }}>예상 연간 운임</Typography>
        <Typography sx={{ fontSize: "32px", fontWeight: 700, color: "textGray.primary", whiteSpace: "nowrap" }}>
          {formatNumber(Math.floor(analysisResult.annualTotal / 10000))}만원
        </Typography>
        <Typography sx={{ color: "textGray.placeholder", fontSize: "12px", fontWeight: 600, mt: "-2px" }}>월간 {formatNumber(analysisResult.optimalMonthlyFare)}원</Typography>

        <Divider sx={{ width: '100%', my: "10px", borderColor: "#F1F5F9" }} />

        <Typography sx={{ color: "textGray.tertiary", fontSize: "16px", fontWeight: 600 }}>예상 1회 운송 비용</Typography>
        <Typography sx={{ fontSize: "32px", fontWeight: 700, color: "textGray.primary" }}>{formatNumber(analysisResult.unitPrice)}원</Typography>
        <Typography sx={{ color: "textGray.placeholder", fontSize: "12px", fontWeight: 600, mt: "-2px" }}>최소 {formatNumber(analysisResult.minPrice)}원 ~ 최대 {formatNumber(analysisResult.maxPrice)}원</Typography>
      </Box>
    </Box>
  );
}

export default function FareComparisonCards({ currentAnnualFare, monthlyBudget, analysisResult, onEditClick }: FareComparisonCardsProps) {
  return (
    <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 2, mb: 3 }}>
      {/* Current Fare Card */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Box
          sx={{
            bgcolor: "surface.light",
            py: "78px",
            px: 3,
            borderRadius: "8px",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            gap: 0
          }}
        >
          <Typography sx={{ color: "textGray.tertiary", fontSize: "16px", fontWeight: 600 }}>현재 연간 운임</Typography>
          <Typography sx={{ fontSize: "32px", fontWeight: 700, display: "flex", alignItems: "center", gap: 1, color: "textGray.primary", whiteSpace: "nowrap" }}>
            {formatNumber(Math.floor(currentAnnualFare / 10000))}만원
            <Box
              component="span"
              onClick={onEditClick}
              sx={{ cursor: "pointer", display: "flex", alignItems: "center" }}
            >
              <Image src="/icon/edit.svg" alt="Edit" width={32} height={32} />
            </Box>
          </Typography>
          <Typography sx={{ color: "textGray.placeholder", fontSize: "12px", fontWeight: 600, mt: "-2px" }}>월간 {formatNumber(monthlyBudget)}원</Typography>
        </Box>
      </Box>

      <Box sx={{ height: 180, display: "flex", alignItems: "center" }}>
        <Image src="/icon/arrow_right.svg" alt="Arrow" width={32} height={32} />
      </Box>

      {/* Optimal Fare Card */}
      <Box sx={{ width: "375px" }}>
        <OptimalFareCard currentAnnualFare={currentAnnualFare} analysisResult={analysisResult} />
      </Box>
    </Box>
  );
}
