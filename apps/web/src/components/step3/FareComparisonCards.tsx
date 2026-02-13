import { Box, Divider, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { AnalysisResult } from "@/types";
import { formatNumber } from "@/utils";

interface FareComparisonCardsProps {
  currentAnnualFare: number;
  monthlyBudget: number;
  analysisResult: AnalysisResult;
}

export default function FareComparisonCards({ currentAnnualFare, monthlyBudget, analysisResult }: FareComparisonCardsProps) {
  return (
    <Box className="flex items-start justify-center gap-4 mb-6">
      {/* Current Fare Card */}
      <Box className="flex-1 flex flex-col items-center">
        <Box className="bg-[#F9FAFB] p-6 rounded-2xl w-full flex flex-col items-center min-h-[180px] justify-center relative">
          <Typography className="text-[#9CA3AF] text-xs mb-2">현재 연간 운임</Typography>
          <Typography variant="h5" className="font-bold flex items-center gap-1">
            {formatNumber(currentAnnualFare)}원 <EditIcon fontSize="small" className="text-[#9CA3AF]" />
          </Typography>
          <Typography className="text-[#9CA3AF] text-[10px] mt-1">월간 {formatNumber(monthlyBudget)}원</Typography>
        </Box>
      </Box>

      <Box className="h-[180px] flex items-center">
        <ArrowForwardIcon className="text-[#E5E7EB]" />
      </Box>

      {/* Optimal Fare Card */}
      <Box className="flex-1">
        <Box className="border-2 border-[#2563EB] rounded-2xl overflow-hidden shadow-lg">
          <Box className="bg-[#2563EB] text-white text-center py-2">
            <Typography className="text-[10px] font-bold">더 운반 AI 최적 운임</Typography>
          </Box>
          <Box className="bg-white p-6 flex flex-col items-center min-h-[148px] justify-center">
            <Typography className="text-[#9CA3AF] text-xs mb-2">예상 연간 운임</Typography>
            <Typography variant="h5" className="font-bold text-[#1E293B]">
              {formatNumber(analysisResult.annualTotal)}원
            </Typography>
            <Typography className="text-[#9CA3AF] text-[10px] mt-1">월간 {formatNumber(analysisResult.optimalMonthlyFare)}원</Typography>
            <Divider sx={{ width: '80%', my: 2 }} />
            <Typography className="text-[#9CA3AF] text-xs mb-1">예상 1회 운송 비용</Typography>
            <Typography className="font-bold text-lg">{formatNumber(511000)}원</Typography>
            <Typography className="text-[#9CA3AF] text-[10px]">최소 434,350원 ~ 최대 587,650원</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
