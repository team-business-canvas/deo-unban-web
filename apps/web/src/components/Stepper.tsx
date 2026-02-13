import { Box, Paper, Typography } from "@mui/material";

interface StepperProps {
  step: number;
}

export default function Stepper({ step }: StepperProps) {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", mb: 4, mt: 2, position: "relative" }}>
      <Paper
        elevation={0}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          p: 1.5,
          px: 3,
          borderRadius: 10,
          border: "1px solid #E5E7EB",
          bgcolor: "#fff",
        }}
      >
        <Box className="flex items-center gap-2">
          <Box className={`${step >= 1 ? "bg-[#1E293B]" : "bg-[#F3F4F6]"} text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold`}>1</Box>
          <Typography variant="body2" className={`${step === 1 ? "text-black font-bold" : "text-[#9CA3AF] font-medium"}`}>조건 설정</Typography>
        </Box>
        <Box className="flex items-center gap-2 ml-4 relative">
          {step === 2 && (
            <Box className="absolute -top-10 right-0 bg-[#2563EB] text-white px-3 py-1 rounded-lg text-[10px] font-bold after:content-[''] after:absolute after:top-full after:left-1/2 after:-ml-1 after:border-4 after:border-solid after:border-[#2563EB] after:border-l-transparent after:border-r-transparent after:border-b-transparent">
              거의 다 끝나가요!
            </Box>
          )}
          <Box className={`${step >= 2 ? (step === 2 ? "bg-[#2563EB]" : "bg-[#1E293B]") : "bg-[#F3F4F6]"} text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold`}>2</Box>
          <Typography variant="body2" className={`${step === 2 ? "text-[#2563EB] font-bold" : "text-[#9CA3AF] font-medium"}`}>정보 입력</Typography>
        </Box>
        <Box className="flex items-center gap-2 ml-4">
          <Box className={`${step >= 3 ? "bg-[#2563EB]" : "bg-[#F3F4F6]"} text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold`}>3</Box>
          <Typography variant="body2" className={`${step === 3 ? "text-[#2563EB] font-bold" : "text-[#9CA3AF] font-medium"}`}>분석 결과</Typography>
        </Box>
      </Paper>
    </Box>
  );
}
