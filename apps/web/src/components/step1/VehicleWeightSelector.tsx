import { Box, Grid, Typography, useTheme } from "@mui/material";
import Image from "next/image";
import { VEHICLES, WEIGHTS, VEHICLE_WEIGHT_RULES } from "@/constants";
import { VehicleId } from "@/types";

interface VehicleWeightSelectorProps {
  vehicleType: VehicleId | null;
  weight: string;
  onVehicleSelect: (id: VehicleId) => void;
  onWeightSelect: (weight: string) => void;
}

export default function VehicleWeightSelector({
  vehicleType,
  weight,
  onVehicleSelect,
  onWeightSelect,
}: VehicleWeightSelectorProps) {
  // If no vehicle selected, allowed weights is empty or hidden.
  // We'll compute it but control visibility.
  const allowedWeights = vehicleType
    ? VEHICLE_WEIGHT_RULES[vehicleType] || WEIGHTS
    : [];

  return (
    <Box sx={{ mb: "60px" }}>
      <Typography
        variant="h6"
        sx={{ fontSize: "20px", fontWeight: 700, mb: "20px" }}
      >
        차량과 톤수를 선택해 주세요.
      </Typography>

      <Grid container spacing={1} sx={{ mb: vehicleType ? "20px" : 0 }}>
        {VEHICLES.map((v) => {
          const isSelected = vehicleType === v.id;
          return (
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
                  bgcolor: isSelected ? "navy.main" : "#fff",
                  border: "1px solid",
                  borderColor: isSelected ? "navy.main" : "border.main",
                  "&:hover": {
                    borderColor: isSelected ? "navy.main" : "border.hover",
                  },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: 112,
                    height: 84,
                    mb: "4px",
                  }}
                >
                  <Image
                    src={v.icon}
                    alt={v.name}
                    fill
                    style={{
                      objectFit: "contain",
                      filter: isSelected
                        ? "brightness(0) invert(1)"
                        : "invert(58%) sepia(6%) saturate(634%) hue-rotate(187deg) brightness(88%) contrast(88%)",
                    }}
                  />
                </Box>
                <Typography
                  sx={{
                    fontSize: "18px",
                    fontWeight: isSelected ? 600 : 500,
                    textAlign: "center",
                    color: isSelected
                      ? "navy.contrastText"
                      : "textGray.secondary",
                  }}
                >
                  {v.name}
                </Typography>
              </Box>
            </Grid>
          );
        })}
      </Grid>

      {/* Only show weight selector if a vehicle is selected */}
      {vehicleType && (
        <>
          <Box sx={{ height: "1px", bgcolor: "border.main", mb: "20px" }} />

          <Grid container columnSpacing="15px" rowSpacing="10px">
            {allowedWeights.map((w) => {
              const isSelected = weight === w;
              return (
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
                      bgcolor: isSelected ? "navy.main" : "#fff",
                      border: "1px solid",
                      borderColor: isSelected ? "navy.main" : "border.main",
                      "&:hover": {
                        borderColor: isSelected ? "navy.main" : "border.hover",
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "18px",
                        fontWeight: isSelected ? 600 : 500,
                        color: isSelected
                          ? "navy.contrastText"
                          : "textGray.secondary",
                      }}
                    >
                      {w}
                    </Typography>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </>
      )}
    </Box>
  );
}
