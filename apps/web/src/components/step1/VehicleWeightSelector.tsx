import { Box, Grid, Typography } from "@mui/material";
import Image from "next/image";
import { VEHICLES, WEIGHTS, VEHICLE_WEIGHT_RULES } from "@/constants";
import { VehicleId } from "@/types";

interface VehicleWeightSelectorProps {
  vehicleType: VehicleId;
  weight: string;
  onVehicleSelect: (id: VehicleId) => void;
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
              onClick={() => onVehicleSelect(v.id)}
              sx={{
                cursor: "pointer",
                transition: "all 0.2s ease",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                borderRadius: "10px",
                height: "130px",
                pt: "8px",
                justifyContent: "flex-start",
                bgcolor: vehicleType === v.id ? "navy.main" : "#fff",
                border: "1px solid",
                borderColor: vehicleType === v.id ? "navy.main" : "border.main",
                "&:hover": {
                  borderColor: vehicleType === v.id ? "navy.main" : "border.hover"
                }
              }}
            >
              <Box sx={{ position: "relative", width: 112, height: 84, mb: "4px" }}>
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
                  color: vehicleType === v.id ? "navy.contrastText" : "textGray.secondary"
                }}
              >
                {v.name}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ height: "1px", bgcolor: "border.main", mb: "20px" }} />

      <Grid container columnSpacing="15px" rowSpacing="10px">
        {allowedWeights.map((w) => (
          <Grid item xs={3} key={w}>
            <Box
              onClick={() => onWeightSelect(w)}
              sx={{
                cursor: "pointer",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "48px",
                borderRadius: "10px",
                bgcolor: weight === w ? "navy.main" : "#fff",
                border: "1px solid",
                borderColor: weight === w ? "navy.main" : "border.main",
                "&:hover": {
                  borderColor: weight === w ? "navy.main" : "border.hover"
                }
              }}
            >
              <Typography
                sx={{
                  fontSize: "18px",
                  fontWeight: weight === w ? 600 : 500,
                  color: weight === w ? "navy.contrastText" : "textGray.secondary"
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
