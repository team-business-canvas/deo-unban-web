import { Box, Typography } from "@mui/material";

const STRATEGIES = [
  { icon: "\u{1F4B0}", color: "#059669", bgColor: "#ECFDF5", text: "복화, 밀크런 적용 시 추가 절감 가능" },
  { icon: "\u{1F4CB}", color: "#DB2777", bgColor: "#FFF1F2", text: "물량 규모에 따른 계약 할인" },
  { icon: "\u{1F69A}", color: "#EA580C", bgColor: "#FFF7ED", text: "노선 최적화를 통한 비용 절감" },
];

export default function OptimizationStrategy() {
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
        
        <Box sx={{ mt: "auto" }}>
          <Typography 
            sx={{ 
              color: "#7C818E", 
              fontSize: "14px", 
              fontWeight: 600,
              mb: 0.5
            }}
          >
            이미 합리적인 운임을 유지하고 계시네요!
          </Typography>
          <Typography 
            sx={{ 
              fontSize: "28px", 
              fontWeight: 700, 
              lineHeight: 1.2,
              color: "#323740"
            }}
          >
            여기에 맞춤형 운영 전략을 더하면<br />
            <span style={{ color: "#2563EB" }}>추가 절감</span>이 가능해요.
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
              p: "16px 20px",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: "80px"
            }}
          >
            <Typography 
              sx={{ 
                fontSize: "18px", 
                fontWeight: 700, 
                color: s.color,
                lineHeight: 1.3,
                maxWidth: "180px"
              }}
            >
              {s.text}
            </Typography>
            <Box sx={{ fontSize: "32px", opacity: 0.8 }}>
              {s.icon}
            </Box>
          </Box>
        ))}
        <Typography 
          sx={{ 
            fontSize: "14px", 
            color: "#7C818E", 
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
