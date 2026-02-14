import { Box, Typography } from "@mui/material";
import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

function RollingNumber() {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) =>
    Math.floor(v).toLocaleString("ko-KR")
  );
  const [display, setDisplay] = useState("0");

  const startAnimation = useCallback(() => {
    const target = Math.floor(Math.random() * 4000000) + 1000000;
    count.set(0);
    animate(count, target, {
      duration: 2,
      ease: "easeOut",
    });
  }, [count]);

  useEffect(() => {
    startAnimation();
    const interval = setInterval(startAnimation, 3000);
    return () => clearInterval(interval);
  }, [startAnimation]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => setDisplay(v));
    return () => unsubscribe();
  }, [rounded]);

  return (
    <Box
      sx={{
        position: "absolute",
        top: "12.6%",
        left: "11.1%",
        width: "72.3%",
        height: "21.7%",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        pr: "8px",
        overflow: "hidden",
      }}
    >
      <motion.span
        style={{
          color: "#417DFF",
          fontSize: "16px",
          fontWeight: 700,
          fontFamily: "'Digital-7 Mono', monospace",
          letterSpacing: "0.5px",
        }}
      >
        {display}
      </motion.span>
    </Box>
  );
}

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
        <Box sx={{ position: "relative", width: 145, height: 149 }}>
          <Image
            src="/icon/calculator.svg"
            alt="Calculating"
            width={145}
            height={149}
            priority
          />
          <RollingNumber />
        </Box>
      </Box>
      <Typography
        variant="h6"
        sx={{
          color: "textGray.tertiary",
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
