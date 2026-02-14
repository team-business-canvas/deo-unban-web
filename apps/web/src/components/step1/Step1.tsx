import { Box, Button } from "@mui/material";
import { TransportType } from "@/types";
import TransportTypeSelector from "./TransportTypeSelector";
import ScheduleSelector from "./ScheduleSelector";
import RouteInput from "./RouteInput";
import VehicleWeightSelector from "./VehicleWeightSelector";

interface Step1Props {
  transportType: TransportType;
  selectedDays: string[];
  vehicleType: string;
  weight: string;
  onTransportTypeChange: (type: TransportType) => void;
  onToggleDay: (day: string) => void;
  onVehicleChange: (id: string) => void;
  onWeightChange: (weight: string) => void;
  onNext: () => void;
}

export default function Step1({
  transportType,
  selectedDays,
  vehicleType,
  weight,
  onTransportTypeChange,
  onToggleDay,
  onVehicleChange,
  onWeightChange,
  onNext,
}: Step1Props) {
  return (
    <>
      <TransportTypeSelector transportType={transportType} onSelect={onTransportTypeChange} />
      <ScheduleSelector transportType={transportType} selectedDays={selectedDays} onToggleDay={onToggleDay} />
      <RouteInput />
      <VehicleWeightSelector
        vehicleType={vehicleType}
        weight={weight}
        onVehicleSelect={onVehicleChange}
        onWeightSelect={onWeightChange}
      />
      <Box sx={{ mt: 4 }}>
        <Button
          fullWidth
          variant="contained"
          size="large"
          onClick={onNext}
          sx={{
            height: "60px",
            borderRadius: "6px",
            bgcolor: "#2563EB",
            fontWeight: 700,
            fontSize: "20px",
            textTransform: "none",
            boxShadow: "none",
            "&:hover": { bgcolor: "#1E40AF", boxShadow: "none" }
          }}
        >
          이 조건으로 분석 시작하기
        </Button>
      </Box>
    </>
  );
}
