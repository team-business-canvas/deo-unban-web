import { Box, Divider, Typography } from "@mui/material";
import Image from "next/image";
import { AnalysisResult } from "@/types";
import { formatNumber } from "@/utils";

interface FareComparisonCardsProps {
  currentAnnualFare: number;
  monthlyBudget: number;
  analysisResult: AnalysisResult;
}

export default function FareComparisonCards({ currentAnnualFare, monthlyBudget, analysisResult }: FareComparisonCardsProps) {
  return (
    <Box className="flex items-end justify-center gap-4 mb-6">
      {/* Current Fare Card */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Box 
          sx={{ 
            bgcolor: "#F9FAFB", 
            p: 3, 
            borderRadius: "8px", 
            width: "100%", 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "center", 
            minHeight: "180px", 
            justifyContent: "center", 
            position: "relative" 
          }}
        >
          <Typography sx={{ color: "#7C818E", fontSize: "16px", mb: 1, fontWeight: 600 }}>현재 연간 운임</Typography>
          <Typography sx={{ fontSize: "32px", fontWeight: 700, display: "flex", alignItems: "center", gap: 1, color: "#323740" }}>
            약 {formatNumber(Math.floor(currentAnnualFare / 10000))}만원 <Image src="/icon/edit.svg" alt="Edit" width={32} height={32} />
          </Typography>
          <Typography sx={{ color: "#9DA2AF", fontSize: "12px", mt: 0.5, fontWeight: 600 }}>월간 {formatNumber(monthlyBudget)}원</Typography>
        </Box>
      </Box>

      <Box className="h-[180px] flex items-center">
        <Image src="/icon/arrow_right.svg" alt="Arrow" width={32} height={32} />
      </Box>

      {/* Optimal Fare Card */}
      <Box sx={{ flex: 1 }}>
        <Box 
          sx={{ 
            border: "2px solid #2563EB", 
            borderRadius: "8px", 
            overflow: "hidden", 
            boxShadow: "0px 4px 12px rgba(37, 99, 235, 0.15)" 
          }}
        >
          <Box sx={{ bgcolor: "#2563EB", color: "white", textAlign: "center", py: 1 }}>
            <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>더 운반 AI 최적 운임</Typography>
          </Box>
          <Box sx={{ bgcolor: "#fff", p: 3, display: "flex", flexDirection: "column", alignItems: "center", minHeight: "148px", justifyContent: "center" }}>
            <Typography sx={{ color: "#7C818E", fontSize: "16px", mb: 1, fontWeight: 600 }}>예상 연간 운임</Typography>
            <Typography sx={{ fontSize: "32px", fontWeight: 700, color: "#1E293B" }}>
              약 {formatNumber(Math.floor(analysisResult.annualTotal / 10000))}만원
            </Typography>
            <Typography sx={{ color: "#9DA2AF", fontSize: "12px", mt: 0.5, fontWeight: 600 }}>월간 {formatNumber(analysisResult.optimalMonthlyFare)}원</Typography>
            <Divider sx={{ width: '80%', my: 2 }} />
            <Typography sx={{ color: "#9CA3AF", fontSize: "14px", mb: 0.5, fontWeight: 500 }}>예상 1회 운송 비용</Typography>
            <Typography sx={{ fontSize: "20px", fontWeight: 700, color: "#323740" }}>{formatNumber(511000)}원</Typography>
            <Typography sx={{ color: "#9CA3AF", fontSize: "12px", mt: 0.5 }}>최소 434,350원 ~ 최대 587,650원</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
