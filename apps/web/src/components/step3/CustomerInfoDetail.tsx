import { Box, Grid, Paper, Typography } from "@mui/material";
import { ContactInfo } from "@/types";
import { VEHICLES } from "@/constants";

interface CustomerInfoDetailProps {
  contactInfo: ContactInfo;
  transportType: "regular" | "irregular";
  vehicleType: string;
  weight: string;
  annualTrips: number;
}

export default function CustomerInfoDetail({ contactInfo, transportType, vehicleType, weight, annualTrips }: CustomerInfoDetailProps) {
  const customerFields = [
    { label: "이름", value: contactInfo.name || "홍길동" },
    { label: "회사명", value: contactInfo.company || "업체명 예시" },
    { label: "담당 부서", value: contactInfo.department || "물류운영" },
    { label: "전화번호", value: contactInfo.phone || "010-1234-5678" },
    { label: "업무 메일 주소", value: contactInfo.email || "example@company.com" },
  ];

  const analysisFields = [
    { label: "출발지", value: "서울특별시 강남구 테헤란로 152" },
    { label: "도착지", value: "서울특별시 강남구 강남대로 396" },
    { label: "총 거리", value: "145km" },
    { label: "소요 시간", value: "약 1시간 20분" },
    { label: "운송 유형", value: transportType === "regular" ? "정기" : "비정기" },
    { label: "차량", value: VEHICLES.find(v => v.id === vehicleType)?.name || "카고" },
    { label: "톤수", value: weight },
    { label: "연간 운송 횟수", value: `${annualTrips}회` },
  ];

  return (
    <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: "1px solid #F3F4F6", bgcolor: "#fff" }}>
      <Grid container spacing={4}>
        <Grid item xs={6}>
          <Typography className="font-bold text-sm mb-4">고객 정보</Typography>
          <Box className="flex flex-col gap-3">
            {customerFields.map((item) => (
              <Box key={item.label} className="flex justify-between items-start gap-4">
                <Typography className="text-[#9CA3AF] text-[11px] whitespace-nowrap">{item.label}</Typography>
                <Typography className="text-[11px] text-right font-medium">{item.value}</Typography>
              </Box>
            ))}
          </Box>
        </Grid>
        <Grid item xs={6}>
          <Typography className="font-bold text-sm mb-4">분석 조건</Typography>
          <Box className="flex flex-col gap-3">
            {analysisFields.map((item) => (
              <Box key={item.label} className="flex justify-between items-start gap-4">
                <Typography className="text-[#9CA3AF] text-[11px] whitespace-nowrap">{item.label}</Typography>
                <Typography className="text-[11px] text-right font-medium">{item.value}</Typography>
              </Box>
            ))}
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
}
