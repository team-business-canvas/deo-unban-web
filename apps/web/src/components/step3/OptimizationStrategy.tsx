import { Box, Grid, Typography } from "@mui/material";
import Image from "next/image";

const STRATEGIES = [
  { emoji: "\u{1F4B0}", color: "#10B981", bgColor: "#F0FDF4", text: "복회, 밀크런 적용 시 추가 절감 가능" },
  { emoji: "\u{1F4CB}", color: "#F43F5E", bgColor: "#FFF1F2", text: "물량 규모에 따른 계약 할인" },
  { emoji: "\u{1F69A}", color: "#F97316", bgColor: "#FFF7ED", text: "노선 최적화를 통한 비용 절감" },
];

export default function OptimizationStrategy() {
  return (
    <Box className="bg-[#F9FAFB] p-6 rounded-3xl border border-[#F3F4F6] mt-8">
      <Box className="mb-6">
        <Box className="bg-[#E5E7EB] text-[#4B5563] px-2 py-1 rounded inline-block text-[10px] font-bold mb-3">더 운반 최적화</Box>
        <Typography variant="h6" className="font-bold mb-1" sx={{ fontSize: '1rem', lineHeight: 1.4 }}>
          이미 합리적인 운임을 유지하고 계시네요!<br />
          여기에 맞춤형 운영 전략을 더하면<br />
          <span className="text-[#2563EB]">추가 절감</span>이 가능해요.
        </Typography>
      </Box>

      <Grid container spacing={1}>
        {STRATEGIES.map((s) => (
          <Grid item xs={12} key={s.text}>
            <Box className="flex items-center gap-3 p-3 bg-white border border-[#F1F5F9] rounded-xl">
              <Box className="p-2 rounded-lg" sx={{ bgcolor: s.bgColor }}>
                <Typography sx={{ fontSize: '1.2rem' }}>{s.emoji}</Typography>
              </Box>
              <Box className="flex-1">
                <Typography className="text-[11px] font-bold" sx={{ color: s.color }}>{s.text}</Typography>
              </Box>
              <Image src="/logo_v2.svg" alt="icon" width={32} height={32} className="opacity-40" />
            </Box>
          </Grid>
        ))}
        <Typography className="text-[9px] text-[#9CA3AF] mt-2 ml-1">전문가가 직접 분석해야 정확한 절감액을 알 수 있어요.</Typography>
      </Grid>
    </Box>
  );
}
