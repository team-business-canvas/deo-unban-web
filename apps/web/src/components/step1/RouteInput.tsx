import { Box, IconButton, InputAdornment, Paper, TextField, Typography } from "@mui/material";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import Image from "next/image";

export default function RouteInput() {
  return (
    <Box sx={{ mb: "60px" }}>
      <Typography variant="h6" className="font-bold mb-1" sx={{ fontSize: "20px" }}>출발지와 도착지를 알려주세요.</Typography>
      <Typography sx={{ color: "#7C818E", fontSize: "16px", mb: 4, fontWeight: 500 }}>자주 이용하시는 구간을 입력하시면 리포트 정확도가 높아져요.</Typography>

      <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, borderColor: "#F3F4F6", position: "relative" }}>
        <Box className="flex flex-col gap-2">
          <TextField
            fullWidth
            variant="standard"
            placeholder="출발지 주소를 검색해 주세요"
            InputProps={{
              disableUnderline: true,
              startAdornment: (
                <InputAdornment position="start">
                  <Image src="/icon/origin.svg" alt="origin" width={16} height={16} />
                </InputAdornment>
              ),
              sx: { fontSize: "0.9rem", color: "#9CA3AF" }
            }}
            sx={{ py: 1 }}
          />
          <Box sx={{ height: "1px", bgcolor: "#F3F4F6", ml: 4 }} />
          <TextField
            fullWidth
            variant="standard"
            placeholder="도착지 주소를 검색해 주세요"
            InputProps={{
              disableUnderline: true,
              startAdornment: (
                <InputAdornment position="start">
                  <Image src="/icon/destination.svg" alt="destination" width={16} height={16} />
                </InputAdornment>
              ),
              sx: { fontSize: "0.9rem", color: "#9CA3AF" }
            }}
            sx={{ py: 1 }}
          />
        </Box>
        <IconButton
          sx={{
            position: "absolute",
            right: 16,
            top: "50%",
            transform: "translateY(-50%)",
            border: "1px solid #E5E7EB",
            bgcolor: "white",
            "&:hover": { bgcolor: "#F9FAFB" }
          }}
          size="small"
        >
          <SwapVertIcon fontSize="small" className="text-[#9CA3AF]" />
        </IconButton>
      </Paper>
    </Box>
  );
}
