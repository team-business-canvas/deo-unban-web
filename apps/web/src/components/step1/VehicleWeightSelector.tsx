import { Box, Grid, Typography } from "@mui/material";
import Image from "next/image";
import { VEHICLES, WEIGHTS } from "@/constants";

interface VehicleWeightSelectorProps {
  vehicleType: string;
  weight: string;
  onVehicleSelect: (id: string) => void;
  onWeightSelect: (weight: string) => void;
}

export default function VehicleWeightSelector({ vehicleType, weight, onVehicleSelect, onWeightSelect }: VehicleWeightSelectorProps) {
  return (
    <Box sx={{ mb: "60px" }}>
      <Typography variant="h6" className="font-bold mb-4" sx={{ fontSize: "20px" }}>차량과 톤수를 선택해 주세요.</Typography>

      <Grid container spacing={1.5} sx={{ mb: 3 }}>
        {VEHICLES.map((v) => (
          <Grid item xs={3} key={v.id}>
            <Box
              className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-center justify-between h-28 ${
                vehicleType === v.id ? "border-[#1E293B] bg-[#1E293B] text-white" : "border-[#F3F4F6] bg-white text-black"
              }`}
              onClick={() => onVehicleSelect(v.id)}
            >
              <Box className="flex-1 flex items-center justify-center w-full">
                <Box className="relative w-12 h-8">
                  <Image
                    src={v.icon}
                    alt={v.name}
                    fill
                    style={{ objectFit: "contain", filter: vehicleType === v.id ? "invert(1) brightness(100)" : "none" }}
                  />
                </Box>
              </Box>
              <Typography className="text-[10px] font-bold text-center w-full">{v.name}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={1}>
        {WEIGHTS.map((w) => (
          <Grid item xs={3} key={w}>
            <Box
              className={`py-2 rounded-lg border cursor-pointer transition-all flex items-center justify-center ${
                weight === w ? "bg-[#1E293B] text-white border-[#1E293B]" : "bg-white text-black border-[#E5E7EB]"
              }`}
              onClick={() => onWeightSelect(w)}
            >
              <Typography className="text-xs font-medium">{w}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
