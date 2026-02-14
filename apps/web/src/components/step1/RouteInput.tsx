"use client";

import { useRef, useCallback } from "react";
import { Box, IconButton, InputAdornment, Paper, TextField, Typography } from "@mui/material";
import Image from "next/image";

interface RouteInputProps {
  departure: string;
  destination: string;
  onDepartureChange: (address: string) => void;
  onDestinationChange: (address: string) => void;
}

export default function RouteInput({
  departure,
  destination,
  onDepartureChange,
  onDestinationChange,
}: RouteInputProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const embedRef = useRef<HTMLDivElement | null>(null);

  const openPostcode = useCallback((onComplete: (roadAddress: string) => void) => {
    const overlay = overlayRef.current;
    const embed = embedRef.current;
    if (!overlay || !embed) return;

    overlay.style.display = "flex";

    new window.daum.Postcode({
      oncomplete: (data) => {
        onComplete(data.roadAddress);
        overlay.style.display = "none";
      },
      width: "100%",
      height: "100%",
    }).embed(embed);
  }, []);

  const handleSwap = () => {
    const temp = departure;
    onDepartureChange(destination);
    onDestinationChange(temp);
  };

  return (
    <Box sx={{ mb: "60px" }}>
      <Typography sx={{ fontSize: "20px", fontWeight: 700, mb: "8px" }}>출발지와 도착지를 알려주세요.</Typography>
      <Typography sx={{ color: "textGray.tertiary", fontSize: "16px", mb: "20px", fontWeight: 500 }}>자주 이용하시는 구간을 입력하시면 리포트 정확도가 높아져요.</Typography>

      <Paper variant="outlined" sx={{ px: "15px", py: "10px", borderRadius: "10px", borderColor: "border.main", position: "relative" }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <TextField
            fullWidth
            variant="standard"
            placeholder="출발지 주소를 검색해 주세요"
            value={departure}
            onClick={() => openPostcode(onDepartureChange)}
            InputProps={{
              readOnly: true,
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
                cursor: "pointer",
                "& input": { padding: 0, cursor: "pointer" },
                "& input::placeholder": {
                  color: "#9DA2AF",
                  opacity: 1
                }
              }
            }}
          />
          <Box sx={{ height: "1px", bgcolor: "border.main", mr: "51px" }} />
          <TextField
            fullWidth
            variant="standard"
            placeholder="도착지 주소를 검색해 주세요"
            value={destination}
            onClick={() => openPostcode(onDestinationChange)}
            InputProps={{
              readOnly: true,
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
                cursor: "pointer",
                "& input": { padding: 0, cursor: "pointer" },
                "& input::placeholder": {
                  color: "#9DA2AF",
                  opacity: 1
                }
              }
            }}
          />
        </Box>
        <IconButton
          onClick={handleSwap}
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
            "&:hover": { bgcolor: "surface.light" }
          }}
        >
          <Image src="/icon/origin_destination.svg" alt="swap" width={40} height={40} />
        </IconButton>
      </Paper>

      {/* Kakao 주소검색 모달 */}
      <Box
        ref={overlayRef}
        onClick={(e) => {
          if (e.target === e.currentTarget && overlayRef.current) {
            overlayRef.current.style.display = "none";
          }
        }}
        sx={{
          display: "none",
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 9999,
          bgcolor: "rgba(0,0,0,0.5)",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box
          ref={embedRef}
          sx={{
            width: 500,
            height: 450,
            bgcolor: "white",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        />
      </Box>
    </Box>
  );
}
