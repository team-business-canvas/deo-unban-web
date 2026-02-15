import { Box, Button } from "@mui/material";
import { TransportType, VehicleId } from "@/types";
import TransportTypeSelector from "./TransportTypeSelector";
import ScheduleSelector from "./ScheduleSelector";
import RouteInput from "./RouteInput";
import VehicleWeightSelector from "./VehicleWeightSelector";

interface Step1Props {
  transportType: TransportType;
  selectedDays: string[];
  vehicleType: VehicleId;
  weight: string;
  firstShipmentMonth: string;
  departure: string;
  destination: string;
  onTransportTypeChange: (type: TransportType) => void;
  onToggleDay: (day: string) => void;
  onVehicleChange: (id: VehicleId) => void;
  onWeightChange: (weight: string) => void;
  onFirstShipmentMonthChange: (month: string) => void;
  onDepartureChange: (address: string) => void;
  onDestinationChange: (address: string) => void;
  onNext: () => void;
}

export default function Step1({
  transportType,
  selectedDays,
  vehicleType,
  weight,
  firstShipmentMonth,
  departure,
  destination,
  onTransportTypeChange,
  onToggleDay,
  onVehicleChange,
  onWeightChange,
  onFirstShipmentMonthChange,
  onDepartureChange,
  onDestinationChange,
  onNext,
}: Step1Props) {
  return (
    <>
      <TransportTypeSelector
        transportType={transportType}
        onSelect={onTransportTypeChange}
      />
      <ScheduleSelector
        transportType={transportType}
        selectedDays={selectedDays}
        onToggleDay={onToggleDay}
        firstShipmentMonth={firstShipmentMonth}
        onMonthChange={onFirstShipmentMonthChange}
      />
      <RouteInput
        departure={departure}
        destination={destination}
        onDepartureChange={onDepartureChange}
        onDestinationChange={onDestinationChange}
      />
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
          color="primary"
          size="large"
          onClick={onNext}
        >
          이 조건으로 분석 시작하기
        </Button>
      </Box>
    </>
  );
}
