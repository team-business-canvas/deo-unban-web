import { Box, Grid, Typography } from "@mui/material";
import { TransportType } from "@/types";

interface TransportTypeSelectorProps {
  transportType: TransportType;
  onSelect: (type: TransportType) => void;
}

export default function TransportTypeSelector({ transportType, onSelect }: TransportTypeSelectorProps) {
  return (
    <Box sx={{ mb: "60px" }}>
      <Typography variant="h6" className="font-bold mb-4" sx={{ fontSize: "20px" }}>
        어떤 운송이 필요하세요?
      </Typography>
      <Box
        sx={{
          bgcolor: "#F4F6F8",
          p: 0.8,
          borderRadius: "12px",
          border: "1px solid #EDEDED",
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
            borderRadius: "10px",
            transition: "all 0.2s ease",
            bgcolor: transportType === "regular" ? "#fff" : "transparent",
            boxShadow: transportType === "regular" ? "0px 2px 8px rgba(0, 0, 0, 0.05)" : "none",
            border: transportType === "regular" ? "1px solid #EDEDED" : "1px solid transparent",
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: "18px",
              color: transportType === "regular" ? "#1E293B" : "#7C818E",
            }}
          >
            정기
          </Typography>
          <Typography
            sx={{
              fontSize: "16px",
              color: "#7C818E",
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
            borderRadius: "10px",
            transition: "all 0.2s ease",
            bgcolor: transportType === "irregular" ? "#fff" : "transparent",
            boxShadow: transportType === "irregular" ? "0px 2px 8px rgba(0, 0, 0, 0.05)" : "none",
            border: transportType === "irregular" ? "1px solid #EDEDED" : "1px solid transparent",
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: "18px",
              color: transportType === "irregular" ? "#1E293B" : "#7C818E",
            }}
          >
            비정기
          </Typography>
          <Typography
            sx={{
              fontSize: "16px",
              color: "#7C818E",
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

