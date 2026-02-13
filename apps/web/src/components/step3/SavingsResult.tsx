import { Box, Typography } from "@mui/material";
import { formatNumber } from "@/utils";

interface SavingsResultProps {
  savingsAmount: number;
}

export default function SavingsResult({ savingsAmount }: SavingsResultProps) {
  return (
    <Box className="bg-[#F0F7FF] p-6 rounded-3xl border border-[#D1E9FF] mt-8">
      <Box className="mb-4">
        <Box className="bg-[#D1E9FF] text-[#2563EB] px-2 py-1 rounded inline-block text-[10px] font-bold mb-3">더 운반 최적화</Box>
        <Typography variant="h5" className="font-bold mb-1">
          연간 약 <span className="text-[#2563EB]">{formatNumber(savingsAmount)}원</span>을<br />
          아낄 수 있어요.
        </Typography>
        <Typography className="text-[#9CA3AF] text-xs">1회 운송 기준 약 4,489,000원 절감</Typography>
      </Box>

      <Box className="flex justify-around items-end h-32 mt-8">
        <Box className="flex flex-col items-center gap-2">
          <Box className="w-12 bg-[#E5E7EB] rounded-t" style={{ height: '100px' }}></Box>
          <Typography className="text-[10px] font-bold">6,000만원</Typography>
          <Typography className="text-[8px] text-[#9CA3AF]">현재 연간 운임</Typography>
        </Box>
        <Box className="flex flex-col items-center gap-2">
          <Box className="bg-[#fff] p-3 rounded-xl shadow-sm border border-[#E5F3FF] mb-2 text-center">
            <Typography className="text-[#2563EB] text-xs font-bold leading-tight">기존 대비<br />89.8% 절감</Typography>
          </Box>
          <Box className="w-12 bg-[#2563EB] rounded-t" style={{ height: '30px' }}></Box>
          <Typography className="text-[10px] font-bold text-[#2563EB]">613만원</Typography>
          <Typography className="text-[8px] text-[#9CA3AF]">더 운반 예상 연간 운임</Typography>
        </Box>
      </Box>
    </Box>
  );
}
