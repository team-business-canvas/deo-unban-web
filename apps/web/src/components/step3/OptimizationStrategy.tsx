import { Box, Typography, useTheme } from "@mui/material";
import Image from "next/image";

const STRATEGIES = [
  { icon: "/icon/icon_a.svg", width: 42, height: 43, color: "#12A177", bgColor: "#ECFDF5", text: <>복화, 밀크런 적용 시<br />추가 절감 가능</> },
  { icon: "/icon/icon_b.svg", width: 60, height: 59, color: "#EE3B72", bgColor: "#FFF1F2", text: <>물량 규모에 따른<br />계약 할인</> },
  { icon: "/icon/icon_c.svg", width: 54, height: 35, color: "#EE6114", bgColor: "#FFF7ED", text: <>노선 최적화를 통한<br />비용 절감</> },
];

export default function OptimizationStrategy() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        bgcolor: "#fff",
        p: "32px",
        borderRadius: "6px",
        border: 1,
        borderColor: "border.main",
        boxShadow: "0px 10px 20px 0px #2563EB14",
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

        <Box sx={{ mt: "50px" }}>
          <Typography
            sx={{
              color: "textGray.tertiary",
              fontSize: "16px",
              fontWeight: 500,
              mb: 0.5
            }}
          >
            이미 합리적인 운임을 유지하고 계시네요!
          </Typography>
          <Typography
            sx={{
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: 1.4,
              color: "textGray.primary",
              mb: 0.5
            }}
          >
            여기에 맞춤형 운영 전략을 더하면
          </Typography>
          <Typography
            sx={{
              fontSize: "32px",
              fontWeight: 700,
              lineHeight: 1.2,
              color: "textGray.heading"
            }}
          >
            <span style={{ color: theme.palette.primary.main }}>추가 절감</span>이 가능해요.
          </Typography>
        </Box>
      </Box>

      {/* Right Strategy Section */}
      <Box sx={{ width: "296px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {STRATEGIES.map((s, idx) => (
          <Box
            key={idx}
            sx={{
              bgcolor: s.bgColor,
              p: "12px 20px",
              pb: idx === 1 ? 0 : "12px",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: "64px",
              overflow: "hidden"
            }}
          >
            <Typography
              sx={{
                fontSize: "16px",
                fontWeight: 600,
                color: s.color,
                lineHeight: 1.3,
                maxWidth: "180px"
              }}
            >
              {s.text}
            </Typography>
            <Box sx={{
              alignSelf: idx === 1 ? "flex-end" : "center",
              height: idx === 1 ? "59px" : "auto",
              display: "flex",
              alignItems: "flex-end",
              transform: idx === 1 ? "translateX(10px)" : "none"
            }}>
              <Image src={s.icon} alt="Strategy Icon" width={s.width} height={s.height} style={{ opacity: 0.9 }} />
            </Box>
          </Box>
        ))}
        <Typography
          sx={{
            fontSize: "14px",
            color: "textGray.placeholder",
            fontWeight: 500,
            textAlign: "right",
            mt: 1
          }}
        >
          전문가가 직접 분석해야 정확한 절감액을 알 수 있어요.
        </Typography>
      </Box>
    </Box>
  );
}
