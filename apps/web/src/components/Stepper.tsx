import { Box, Paper, Typography } from "@mui/material";

interface StepperProps {
  step: number;
}

export default function Stepper({ step }: StepperProps) {
  const steps = [
    { id: 1, label: "조건 설정" },
    { id: 2, label: "정보 입력" },
    { id: 3, label: "분석 결과" },
  ];

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mb: "36px", mt: 2 }}>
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
                }}
              >
                {item.id}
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

