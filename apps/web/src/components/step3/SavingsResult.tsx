import { Box, Typography } from "@mui/material";
import { formatNumber } from "@/utils";

interface SavingsResultProps {
  savingsAmount: number;
  currentAnnualFare: number;
  optimalAnnualFare: number;
  transportCount?: number;
}

export default function SavingsResult({ 
  savingsAmount, 
  currentAnnualFare, 
  optimalAnnualFare,
  transportCount = 260 // Default fallback if not provided
}: SavingsResultProps) {
  const savingsPercent = ((savingsAmount / currentAnnualFare) * 100).toFixed(1);
  const perTripSavings = Math.floor(savingsAmount / transportCount);

  return (
    <Box 
      sx={{ 
        bgcolor: "#fff", 
        p: "32px", 
        borderRadius: "6px", 
        border: "1px solid #E8EAEC",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 4,
        mt: "28px"
      }}
    >
      {/* Left Info Section */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignSelf: "stretch" }}>
        <Box sx={{ 
          bgcolor: "#2563EB1A", 
          color: "#2563EB", 
          px: "8px", 
          py: "6px", 
          borderRadius: "100px", 
          display: "inline-block", 
          alignSelf: "flex-start",
          fontSize: "14px", 
          fontWeight: 700, 
          mb: 2 
        }}>
          더 운반 최적화
        </Box>
        <Typography 
          sx={{ 
            fontSize: "28px", 
            fontWeight: 700, 
            lineHeight: 1.2,
            color: "#323740",
            mb: 0.5,
            mt: "auto"
          }}
        >
          연간 <span style={{ color: "#2563EB" }}>{formatNumber(Math.floor(savingsAmount / 10000))}만원</span>을<br />
          아낄 수 있어요.
        </Typography>
        <Typography sx={{ color: "#7C818E", fontSize: "14px", fontWeight: 600 }}>
          1회 운송 기준 {formatNumber(perTripSavings)}원 절감
        </Typography>
      </Box>

      {/* Right Comparison Section */}
      <Box sx={{ display: "flex", gap: "12px", alignItems: "stretch" }}>
        {/* Current Box */}
        <Box 
          sx={{ 
            width: "162px",
            bgcolor: "#D0E3FF24",
            border: "none",
            borderRadius: "6px",
            p: "12px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start"
          }}
        >
          <Box 
            sx={{ 
              width: "60px", 
              height: "98px", // Adjusted to match 110px baseline (12 padding + 98 = 110)
              bgcolor: "#D9D9D9", 
              borderRadius: "4px",
              mb: "12px"
            }} 
          />
          <Box sx={{ textAlign: "center", height: "46px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Typography sx={{ fontSize: "16px", fontWeight: 700, color: "#595F6B", lineHeight: 1 }}>
              {formatNumber(Math.floor(currentAnnualFare / 10000))}만원
            </Typography>
            <Typography sx={{ fontSize: "14px", color: "#7C818E", fontWeight: 500, mt: "4px", lineHeight: 1 }}>
              현재 연간 운임
            </Typography>
          </Box>
        </Box>

        {/* Optimal Box */}
        <Box 
          sx={{ 
            width: "162px",
            bgcolor: "#D0E3FF24",
            border: "none",
            borderRadius: "6px",
            p: "12px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start"
          }}
        >
          {/* Top Text Section (Exactly 46px high with lineHeight 1) */}
          <Box sx={{ textAlign: "center", mb: "12px", height: "46px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "#595F6B", mb: 0.5, lineHeight: 1 }}>
              기존 대비
            </Typography>
            <Typography sx={{ fontSize: "26px", fontWeight: 700, lineHeight: 1 }}>
              <span style={{ color: "#2563EB" }}>{savingsPercent}%</span> <span style={{ color: "#595F6B" }}>절감</span>
            </Typography>
          </Box>
          
          {/* Bottom Chart Section */}
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
            <Box 
              sx={{ 
                width: "60px", // Matched width
                height: "40px", 
                bgcolor: "#2563EB", 
                borderRadius: "4px",
                mb: "12px"
              }} 
            />

            <Box sx={{ textAlign: "center", height: "46px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <Typography sx={{ fontSize: "16px", fontWeight: 700, color: "#2563EB", lineHeight: 1 }}>
                {formatNumber(Math.floor(optimalAnnualFare / 10000))}만원
              </Typography>
              <Typography sx={{ fontSize: "14px", color: "#7C818E", fontWeight: 500, mt: "4px", lineHeight: 1 }}>
                더 운반 예상 연간 운임
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
