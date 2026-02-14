import { Box, Typography } from "@mui/material";
import { TransportType } from "@/types";

interface TransportTypeSelectorProps {
  transportType: TransportType;
  onSelect: (type: TransportType) => void;
}

export default function TransportTypeSelector({ transportType, onSelect }: TransportTypeSelectorProps) {
  return (
    <Box sx={{ mb: "60px" }}>
      <Typography sx={{ fontSize: "20px", fontWeight: 700, mb: "20px" }}>
        어떤 운송이 필요하세요?
      </Typography>
      <Box
        sx={{
          bgcolor: "surface.medium",
          p: 0.8,
          borderRadius: "10px",
          border: 1,
          borderColor: "border.main",
          display: "flex",
          gap: 0.8,
          height: 96,
          boxSizing: "border-box",
        }}
      >
        <Box
          onClick={() => onSelect("regular")}
          sx={{
            flex: 1,
            cursor: "pointer",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "6px",
            transition: "all 0.2s ease",
            bgcolor: transportType === "regular" ? "#fff" : "transparent",
            boxShadow: transportType === "regular" ? "0px 2px 8px rgba(0, 0, 0, 0.05)" : "none",
            border: "1px solid",
            borderColor: transportType === "regular" ? "border.main" : "transparent",
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: "18px",
              color: transportType === "regular" ? "#1E293B" : "textGray.tertiary",
            }}
          >
            정기
          </Typography>
          <Typography
            sx={{
              fontSize: "16px",
              color: "textGray.tertiary",
              mt: 0.5,
              fontWeight: 500,
            }}
          >
            매주 또는 매월 반복되는 운송
          </Typography>
        </Box>
        <Box
          onClick={() => onSelect("irregular")}
          sx={{
            flex: 1,
            cursor: "pointer",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "6px",
            transition: "all 0.2s ease",
            bgcolor: transportType === "irregular" ? "#fff" : "transparent",
            boxShadow: transportType === "irregular" ? "0px 2px 8px rgba(0, 0, 0, 0.05)" : "none",
            border: "1px solid",
            borderColor: transportType === "irregular" ? "border.main" : "transparent",
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: "18px",
              color: transportType === "irregular" ? "#1E293B" : "textGray.tertiary",
            }}
          >
            비정기
          </Typography>
          <Typography
            sx={{
              fontSize: "16px",
              color: "textGray.tertiary",
              mt: 0.5,
              fontWeight: 500,
            }}
          >
            필요할 때마다 발생하는 운송
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
