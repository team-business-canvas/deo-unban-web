import { Box, IconButton, InputAdornment, Paper, TextField, Typography } from "@mui/material";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import Image from "next/image";

export default function RouteInput() {
  return (
    <Box sx={{ mb: "60px" }}>
      <Typography variant="h6" className="font-bold mb-1" sx={{ fontSize: "20px" }}>출발지와 도착지를 알려주세요.</Typography>
      <Typography sx={{ color: "#7C818E", fontSize: "16px", mb: "20px", fontWeight: 500 }}>자주 이용하시는 구간을 입력하시면 리포트 정확도가 높아져요.</Typography>

      <Paper variant="outlined" sx={{ px: "15px", py: "10px", borderRadius: "10px", borderColor: "#E8EAEC", position: "relative" }}>
        <Box className="flex flex-col" sx={{ gap: "10px" }}>
          <TextField
            fullWidth
            variant="standard"
            placeholder="출발지 주소를 검색해 주세요"
            InputProps={{
              disableUnderline: true,
              startAdornment: (
                <InputAdornment position="start" sx={{ transform: "translateY(-1px)", mr: "15px" }}>
                  <Image src="/icon/origin.svg" alt="origin" width={16} height={16} />
                </InputAdornment>
              ),
              sx: { 
                fontSize: "18px", 
                fontWeight: 500,
                height: "34px",
                display: "flex",
                alignItems: "center",
                "& input": { padding: 0 },
                "& input::placeholder": {
                  color: "#9DA2AF",
                  opacity: 1
                }
              }
            }}
          />
          <Box sx={{ height: "1px", bgcolor: "#E8EAEC", mr: "51px" }} />
          <TextField
            fullWidth
            variant="standard"
            placeholder="도착지 주소를 검색해 주세요"
            InputProps={{
              disableUnderline: true,
              startAdornment: (
                <InputAdornment position="start" sx={{ transform: "translateY(-1px)", mr: "15px" }}>
                  <Image src="/icon/destination.svg" alt="destination" width={16} height={16} />
                </InputAdornment>
              ),
              sx: { 
                fontSize: "18px", 
                fontWeight: 500,
                height: "34px",
                display: "flex",
                alignItems: "center",
                "& input": { padding: 0 },
                "& input::placeholder": {
                  color: "#9DA2AF",
                  opacity: 1
                }
              }
            }}
          />
        </Box>
        <IconButton
          sx={{
            position: "absolute",
            right: 16,
            top: "50%",
            transform: "translateY(-50%)",
            width: "40px",
            height: "40px",
            p: 0,
            border: "none",
            bgcolor: "white",
            "&:hover": { bgcolor: "#F9FAFB" }
          }}
        >
          <Image src="/icon/origin_destination.svg" alt="swap" width={40} height={40} />
        </IconButton>
      </Paper>
    </Box>
  );
}
