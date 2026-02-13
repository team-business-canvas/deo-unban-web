import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function AnalysisBridge() {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        py: 12,
        bgcolor: "transparent",
      }}
    >
      <Box 
        sx={{ 
          mb: 4,
          animation: "float 3s ease-in-out infinite",
          "@keyframes float": {
            "0%, 100%": { transform: "translateY(0)" },
            "50%": { transform: "translateY(-10px)" },
          }
        }}
      >
        <Image 
          src="/icon/calculator.svg" 
          alt="Calculating" 
          width={145} 
          height={149} 
          priority
        />
      </Box>
      <Typography
        variant="h6"
        sx={{
          color: "#7C818E",
          fontWeight: 600,
          fontSize: "18px",
          textAlign: "center",
        }}
      >
        최적 연간 운임을 산출 중입니다{dots}
      </Typography>
    </Box>
  );
}
