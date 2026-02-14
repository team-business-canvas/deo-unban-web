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
      <Typography variant="h6" sx={{ fontSize: "20px", fontWeight: 700, mb: "20px" }}>
        차량과 톤수를 선택해 주세요.
      </Typography>

      <Grid container spacing={1} sx={{ mb: "20px" }}>
        {VEHICLES.map((v) => (
          <Grid item xs={3} key={v.id}>
            <Box
              className="cursor-pointer transition-all flex flex-col items-center"
              onClick={() => onVehicleSelect(v.id)}
              sx={{
                borderRadius: "10px",
                height: "130px",
                pt: "8px",
                justifyContent: "flex-start",
                bgcolor: vehicleType === v.id ? "#192352" : "#fff",
                border: "1px solid",
                borderColor: vehicleType === v.id ? "#192352" : "#E8EAEC",
                "&:hover": { 
                  borderColor: vehicleType === v.id ? "#192352" : "#D1D5DB" 
                }
              }}
            >
              <Box className="relative w-[112px] h-[84px] mb-[4px]">
                <Image
                  src={v.icon}
                  alt={v.name}
                  fill
                  style={{ 
                    objectFit: "contain", 
                    filter: vehicleType === v.id 
                      ? "brightness(0) invert(1)" 
                      : "invert(58%) sepia(6%) saturate(634%) hue-rotate(187deg) brightness(88%) contrast(88%)" 
                  }}
                />
              </Box>
              <Typography 
                sx={{ 
                  fontSize: "18px", 
                  fontWeight: vehicleType === v.id ? 600 : 500, 
                  textAlign: "center",
                  color: vehicleType === v.id ? "#FFFFFF" : "#595F6B"
                }}
              >
                {v.name}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ height: "1px", bgcolor: "#E8EAEC", mb: "20px" }} />

      <Grid container columnSpacing="15px" rowSpacing="10px">
        {allowedWeights.map((w) => (
          <Grid item xs={3} key={w}>
            <Box
              className="cursor-pointer transition-all flex items-center justify-center h-[48px]"
              onClick={() => onWeightSelect(w)}
              sx={{
                borderRadius: "10px",
                bgcolor: weight === w ? "#192352" : "#fff",
                border: "1px solid",
                borderColor: weight === w ? "#192352" : "#E8EAEC",
                "&:hover": { 
                  borderColor: weight === w ? "#192352" : "#D1D5DB" 
                }
              }}
            >
              <Typography 
                sx={{ 
                  fontSize: "18px", 
                  fontWeight: weight === w ? 600 : 500,
                  color: weight === w ? "#FFFFFF" : "#595F6B"
                }}
              >
                {w}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
