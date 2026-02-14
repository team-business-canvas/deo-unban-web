import { Box, Paper, Typography } from "@mui/material";
import Image from "next/image";

export default function CompletionBanner() {
  return (
    <Box sx={{ mb: "60px" }}>
      <Paper
        elevation={0}
        sx={{
          py: "30px",
          px: 4,
          borderRadius: "10px",
          bgcolor: "navy.dark",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center"
        }}
      >
        <Box sx={{ mb: "16px" }}>
          <Image src="/icon/ok.svg" alt="Complete" width={50} height={50} />
        </Box>
        <Typography sx={{ fontSize: "20px", fontWeight: 700, mb: "16px" }}>조건 분석이 완료되었습니다.</Typography>
        <Typography sx={{ fontSize: "16px", fontWeight: 500, color: "#D9D9D9", lineHeight: 1.5 }}>
          마지막으로 현재 운송비를 알려주세요.<br />
          지금 쓰는 비용 대비, 얼마나 절감할 수 있는지 바로 보여드릴게요.
        </Typography>
      </Paper>
    </Box>
  );
}
