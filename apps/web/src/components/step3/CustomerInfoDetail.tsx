import { Box, Divider, Paper, Typography } from "@mui/material";
import { ContactInfo, VehicleId, AnalysisResult } from "@/types";
import { VEHICLES } from "@/constants";

interface CustomerInfoDetailProps {
  contactInfo: ContactInfo;
  transportType: "regular" | "irregular";
  vehicleType: VehicleId | null;
  weight: string;
  annualTrips: number;
  analysisResult: AnalysisResult;
  departure: string;
  destination: string;
}

export default function CustomerInfoDetail({ contactInfo, transportType, vehicleType, weight, annualTrips, analysisResult, departure, destination }: CustomerInfoDetailProps) {
  const customerFields = [
    { label: "이름", value: contactInfo.name || "홍길동" },
    { label: "회사명", value: contactInfo.company || "업체명 예시" },
    { label: "담당 부서", value: contactInfo.department || "물류운영" },
    { label: "전화번호", value: contactInfo.phone || "010-1234-5678" },
    { label: "업무 메일 주소", value: contactInfo.email || "example@company.com" },
  ];

  const vehicleName = vehicleType ? VEHICLES.find(v => v.id === vehicleType)?.name : "미선택";

  // Format duration: if > 60 min, show hours/mins? User said "분으로 변환해서 넣어주면돼".
  // So "80분" is fine.
  const durationText = `${analysisResult.durationMinutes}분`;

  const analysisFields = [
    { label: "출발지", value: departure },
    { label: "도착지", value: destination },
    { label: "총 거리", value: `${analysisResult.distanceKm}km` },
    { label: "소요 시간", value: durationText },
    { label: "운송 유형", value: transportType === "regular" ? "정기" : "비정기" },
    { label: "차량", value: vehicleName || "카고" },
    { label: "톤수", value: weight },
    { label: "연간 운송 횟수", value: `${annualTrips}회` },
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        p: "24px",
        borderRadius: "8px",
        bgcolor: "surface.light",
        display: "flex",
        position: "relative"
      }}
    >
      {/* Customer Info Section */}
      <Box sx={{ flex: 1, p: "8px" }}>
        <Typography
          sx={{
            fontSize: "16px",
            fontWeight: 700,
            color: "textGray.primary",
            mb: "24px"
          }}
        >
          고객 정보
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {customerFields.map((item) => (
            <Box key={item.label} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
              <Typography sx={{ color: "textGray.placeholder", fontSize: "16px", fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0 }}>
                {item.label}
              </Typography>
              <Typography sx={{ color: "textGray.secondary", fontSize: "16px", fontWeight: 500, textAlign: "right", flex: 1 }}>
                {item.value}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Vertical Divider */}
      <Divider orientation="vertical" flexItem sx={{ borderColor: "#E5E7EB", mx: "20px" }} />

      {/* Analysis Conditions Section */}
      <Box sx={{ flex: 1, p: "8px" }}>
        <Typography
          sx={{
            fontSize: "16px",
            fontWeight: 700,
            color: "textGray.primary",
            mb: "24px"
          }}
        >
          분석 조건
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {analysisFields.map((item) => (
            <Box key={item.label} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
              <Typography sx={{ color: "textGray.placeholder", fontSize: "16px", fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0 }}>
                {item.label}
              </Typography>
              <Typography sx={{ color: "textGray.secondary", fontSize: "16px", fontWeight: 500, textAlign: "right", flex: 1 }}>
                {item.value}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Paper>
  );
}
