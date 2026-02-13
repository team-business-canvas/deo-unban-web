import { Box, Paper, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export default function CompletionBanner() {
  return (
    <Box sx={{ mb: 6 }}>
      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: 4,
          bgcolor: "#1E293B",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center"
        }}
      >
        <CheckCircleIcon sx={{ fontSize: 48, color: "#3B82F6", mb: 2 }} />
        <Typography variant="h6" className="font-bold mb-2">조건 분석이 완료되었습니다.</Typography>
        <Typography variant="body2" sx={{ opacity: 0.8, fontSize: "0.8rem", lineHeight: 1.5 }}>
          마지막으로 현재 운송비를 알려주세요.<br />
          지금 쓰는 비용 대비, 얼마나 절감할 수 있는지 바로 보여드릴게요.
        </Typography>
      </Paper>
    </Box>
  );
}
