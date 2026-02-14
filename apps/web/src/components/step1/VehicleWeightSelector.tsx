import { Box, Grid, Typography } from "@mui/material";
import Image from "next/image";
import { VEHICLES, WEIGHTS, VEHICLE_WEIGHT_RULES } from "@/constants";

interface VehicleWeightSelectorProps {
  vehicleType: string;
  weight: string;
  onVehicleSelect: (id: string) => void;
  onWeightSelect: (weight: string) => void;
}

export default function VehicleWeightSelector({ vehicleType, weight, onVehicleSelect, onWeightSelect }: VehicleWeightSelectorProps) {
  const allowedWeights = VEHICLE_WEIGHT_RULES[vehicleType] || WEIGHTS;

  return (
    <Box sx={{ mb: "60px" }}>
      <Typography variant="h6" className="font-bold mb-4" sx={{ fontSize: "20px" }}>차량과 톤수를 선택해 주세요.</Typography>

      <Grid container spacing={1.5} sx={{ mb: 3 }}>
        {VEHICLES.map((v) => (
          <Grid item xs={3} key={v.id}>
            <Box
              className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-center justify-between h-28 ${
                vehicleType === v.id ? "border-[#2563EB] bg-white text-[#2563EB]" : "border-[#F3F4F6] bg-white text-[#7C818E]"
              }`}
              onClick={() => onVehicleSelect(v.id)}
              sx={{
                borderColor: vehicleType === v.id ? "#2563EB" : "#F3F4F6",
                borderWidth: "2px",
                "&:hover": { borderColor: vehicleType === v.id ? "#2563EB" : "#E5E7EB" }
              }}
            >
              <Box className="flex-1 flex items-center justify-center w-full">
                <Box className="relative w-12 h-8">
                  <Image
                    src={v.icon}
                    alt={v.name}
                    fill
                    style={{ 
                      objectFit: "contain", 
                      filter: vehicleType === v.id 
                        ? "invert(31%) sepia(94%) saturate(1450%) hue-rotate(211%) brightness(95%) contrast(92%)" 
                        : "grayscale(100%) opacity(50%)" 
                    }}
                  />
                </Box>
              </Box>
              <Typography sx={{ fontSize: "12px", fontWeight: "bold", textAlign: "center", width: "100%" }}>{v.name}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={1}>
        {allowedWeights.map((w) => (
          <Grid item xs={allowedWeights.length <= 4 ? 3 : 2.4} key={w}>
            <Box
              className={`py-2 rounded-lg border cursor-pointer transition-all flex items-center justify-center ${
                weight === w ? "bg-[#2563EB] text-white border-[#2563EB]" : "bg-white text-[#7C818E] border-[#E5E7EB]"
              }`}
              onClick={() => onWeightSelect(w)}
            >
              <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>{w}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
