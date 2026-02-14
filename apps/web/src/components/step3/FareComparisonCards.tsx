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

export default function FareComparisonCards({ currentAnnualFare, monthlyBudget, analysisResult, onEditClick }: FareComparisonCardsProps) {
  return (
    <Box className="flex items-end justify-center gap-4 mb-6">
      {/* Current Fare Card */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Box 
          sx={{ 
            bgcolor: "#F9FAFB", 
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
          <Typography sx={{ color: "#7C818E", fontSize: "16px", fontWeight: 600 }}>현재 연간 운임</Typography>
          <Typography sx={{ fontSize: "32px", fontWeight: 700, display: "flex", alignItems: "center", gap: 1, color: "#323740", whiteSpace: "nowrap" }}>
            {formatNumber(Math.floor(currentAnnualFare / 10000))}만원 
            <Box 
              component="span" 
              onClick={onEditClick} 
              sx={{ cursor: "pointer", display: "flex", alignItems: "center" }}
            >
              <Image src="/icon/edit.svg" alt="Edit" width={32} height={32} />
            </Box>
          </Typography>
          <Typography sx={{ color: "#9DA2AF", fontSize: "12px", fontWeight: 600, mt: "-2px" }}>월간 {formatNumber(monthlyBudget)}원</Typography>
        </Box>
      </Box>

      <Box className="h-[180px] flex items-center">
        <Image src="/icon/arrow_right.svg" alt="Arrow" width={32} height={32} />
      </Box>

      {/* Optimal Fare Card */}
      <Box sx={{ width: "375px" }}>
        {(() => {
          const isSavingsFound = currentAnnualFare > analysisResult.annualTotal;
          const themeColor = isSavingsFound ? "#2563EB" : "#9DA2AF";
          
          return (
            <Box 
              sx={{ 
                bgcolor: themeColor,
                border: "none", 
                borderRadius: "8px", 
                overflow: "hidden", 
                boxShadow: `0px 10px 20px 0px ${themeColor}14`,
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
                  border: `1px solid ${themeColor}`,
                  borderRadius: "6px", 
                  p: "20px",
                  display: "flex", 
                  flexDirection: "column", 
                  alignItems: "center", 
                  justifyContent: "center",
                  gap: 0
                }}
              >
                <Typography sx={{ color: "#7C818E", fontSize: "16px", fontWeight: 600 }}>예상 연간 운임</Typography>
                <Typography sx={{ fontSize: "32px", fontWeight: 700, color: "#323740", whiteSpace: "nowrap" }}>
                  {formatNumber(Math.floor(analysisResult.annualTotal / 10000))}만원
                </Typography>
                <Typography sx={{ color: "#9DA2AF", fontSize: "12px", fontWeight: 600, mt: "-2px" }}>월간 {formatNumber(analysisResult.optimalMonthlyFare)}원</Typography>
                
                <Divider sx={{ width: '100%', my: "10px", borderColor: "#F1F5F9" }} />
                
                <Typography sx={{ color: "#7C818E", fontSize: "16px", fontWeight: 600 }}>예상 1회 운송 비용</Typography>
                <Typography sx={{ fontSize: "32px", fontWeight: 700, color: "#323740" }}>{formatNumber(511000)}원</Typography>
                <Typography sx={{ color: "#9DA2AF", fontSize: "12px", fontWeight: 600, mt: "-2px" }}>최소 434,350원 ~ 최대 587,650원</Typography>
              </Box>
            </Box>
          );
        })()}
      </Box>
    </Box>
  );
}
