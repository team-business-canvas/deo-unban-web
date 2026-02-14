import { Box, Typography, useTheme } from "@mui/material";
import { formatNumber } from "@/utils";
import { DEFAULT_ANNUAL_TRANSPORT_COUNT } from "@/constants";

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
  transportCount = DEFAULT_ANNUAL_TRANSPORT_COUNT
}: SavingsResultProps) {
  const theme = useTheme();
  const savingsPercent = ((savingsAmount / currentAnnualFare) * 100).toFixed(1);
  const perTripSavings = Math.floor(savingsAmount / transportCount);

  return (
    <Box
      sx={{
        bgcolor: "#fff",
        p: "32px",
        borderRadius: "6px",
        border: 1,
        borderColor: "border.main",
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
          bgcolor: "primary.light",
          color: "primary.main",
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
            color: "textGray.primary",
            mb: 0.5,
            mt: "auto"
          }}
        >
          연간 <span style={{ color: theme.palette.primary.main }}>{formatNumber(Math.floor(savingsAmount / 10000))}만원</span>을<br />
          아낄 수 있어요.
        </Typography>
        <Typography sx={{ color: "textGray.tertiary", fontSize: "14px", fontWeight: 600 }}>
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
              height: "98px",
              bgcolor: "#D9D9D9",
              borderRadius: "4px",
              mb: "12px"
            }}
          />
          <Box sx={{ textAlign: "center", height: "46px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Typography sx={{ fontSize: "16px", fontWeight: 700, color: "textGray.secondary", lineHeight: 1 }}>
              {formatNumber(Math.floor(currentAnnualFare / 10000))}만원
            </Typography>
            <Typography sx={{ fontSize: "14px", color: "textGray.tertiary", fontWeight: 500, mt: "4px", lineHeight: 1 }}>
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
          <Box sx={{ textAlign: "center", mb: "12px", height: "46px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "textGray.secondary", mb: 0.5, lineHeight: 1 }}>
              기존 대비
            </Typography>
            <Typography sx={{ fontSize: "26px", fontWeight: 700, lineHeight: 1 }}>
              <span style={{ color: theme.palette.primary.main }}>{savingsPercent}%</span> <span style={{ color: theme.palette.textGray.secondary }}>절감</span>
            </Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
            <Box
              sx={{
                width: "60px",
                height: "40px",
                bgcolor: "primary.main",
                borderRadius: "4px",
                mb: "12px"
              }}
            />

            <Box sx={{ textAlign: "center", height: "46px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <Typography sx={{ fontSize: "16px", fontWeight: 700, color: "primary.main", lineHeight: 1 }}>
                {formatNumber(Math.floor(optimalAnnualFare / 10000))}만원
              </Typography>
              <Typography sx={{ fontSize: "14px", color: "textGray.tertiary", fontWeight: 500, mt: "4px", lineHeight: 1 }}>
                더 운반 예상 연간 운임
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
