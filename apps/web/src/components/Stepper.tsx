import { Box, Paper, Typography } from "@mui/material";
import { useEffect, useState } from "react";

interface StepperProps {
  step: number;
}

export default function Stepper({ step }: StepperProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    if (step === 2) {
      setShowTooltip(true);
      const timer = setTimeout(() => {
        setShowTooltip(false);
      }, 5000);
      return () => clearTimeout(timer);
    } else {
      setShowTooltip(false);
    }
  }, [step]);

  const steps = [
    { id: 1, label: "조건 설정" },
    { id: 2, label: "정보 입력" },
    { id: 3, label: "분석 결과" },
  ];

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mb: "36px", mt: 2, position: "relative" }}>
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          height: 69,
          display: "flex",
          alignItems: "center",
          px: 1,
          borderRadius: 10,
          border: "1px solid #D9D9D9",
          bgcolor: "#fff",
          boxShadow: "0px 0px 12px 0px rgba(0, 0, 0, 0.10)",
        }}
      >
        {steps.map((item) => {
          const isActive = step === item.id;
          return (
            <Box
              key={item.id}
              sx={{
                flex: 1,
                height: 53,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1.5,
                px: 2,
                borderRadius: 10,
                bgcolor: isActive ? "#2563EB" : "transparent",
                color: isActive ? "#fff" : "#374151",
                transition: "all 0.2s ease-in-out",
                position: "relative"
              }}
            >
              <Box
                sx={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                  fontWeight: 700,
                  lineHeight: 1,
                  pt: "2px",
                  bgcolor: isActive ? "#fff" : "#374151",
                  color: isActive ? "#2563EB" : "#fff",
                  transition: "all 0.2s ease-in-out",
                  position: "relative" // Add relative for accurate tooltip positioning
                }}
              >
                {item.id}

                {/* Tooltip centered over the number circle */}
                {item.id === 3 && showTooltip && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: -48,
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 10,
                      animation: "fadeIn 0.3s ease-out",
                      "@keyframes fadeIn": {
                        from: { opacity: 0, transform: "translateX(-50%) translateY(10px)" },
                        to: { opacity: 1, transform: "translateX(-50%) translateY(0)" }
                      }
                    }}
                  >
                    <Box
                      sx={{
                        bgcolor: "#2563EB",
                        color: "white",
                        px: "16px",
                        py: "8px",
                        borderRadius: "10px",
                        fontSize: "14px",
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                        position: "relative",
                        boxShadow: "0px 4px 10px rgba(37, 99, 235, 0.2)",
                        "&::after": {
                          content: '""',
                          position: "absolute",
                          top: "100%",
                          left: "50%",
                          transform: "translateX(-50%)",
                          borderWidth: "8px",
                          borderStyle: "solid",
                          borderColor: "#2563EB transparent transparent transparent"
                        }
                      }}
                    >
                      거의 다 끝나가요!
                    </Box>
                  </Box>
                )}
              </Box>
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Typography>
            </Box>
          );
        })}
      </Paper>
    </Box>
  );
}


