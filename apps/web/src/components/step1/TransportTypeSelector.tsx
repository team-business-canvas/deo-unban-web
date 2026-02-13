import { Box, Grid, Typography } from "@mui/material";
import { TransportType } from "@/types";

interface TransportTypeSelectorProps {
  transportType: TransportType;
  onSelect: (type: TransportType) => void;
}

export default function TransportTypeSelector({ transportType, onSelect }: TransportTypeSelectorProps) {
  return (
    <Box sx={{ mb: 6 }}>
      <Typography variant="h6" className="font-bold mb-4" sx={{ fontSize: "1.1rem" }}>어떤 운송이 필요하세요?</Typography>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Box
            className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-center justify-center h-24 ${
              transportType === "regular" ? "border-[#2563EB] bg-white shadow-sm" : "border-[#F3F4F6] bg-[#F9FAFB]"
            }`}
            onClick={() => onSelect("regular")}
          >
            <Typography className={`font-bold ${transportType === "regular" ? "text-black" : "text-[#9CA3AF]"}`}>정기</Typography>
            <Typography className="text-xs text-[#9CA3AF] mt-1 text-center">매주 또는 매월 반복되는 운송</Typography>
          </Box>
        </Grid>
        <Grid item xs={6}>
          <Box
            className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-center justify-center h-24 ${
              transportType === "irregular" ? "border-[#2563EB] bg-white shadow-sm" : "border-[#F3F4F6] bg-[#F9FAFB]"
            }`}
            onClick={() => onSelect("irregular")}
          >
            <Typography className={`font-bold ${transportType === "irregular" ? "text-black" : "text-[#9CA3AF]"}`}>비정기</Typography>
            <Typography className="text-xs text-[#9CA3AF] mt-1 text-center">필요할 때마다 발생하는 운송</Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
