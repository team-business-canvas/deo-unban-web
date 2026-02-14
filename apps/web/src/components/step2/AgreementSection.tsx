import { Box, Checkbox, FormControlLabel, Paper, Typography } from "@mui/material";
import { Agreements } from "@/types";

interface AgreementSectionProps {
  agreements: Agreements;
  onAgreementChange: (type: keyof Agreements) => void;
}

export default function AgreementSection({ agreements, onAgreementChange }: AgreementSectionProps) {
  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: "10px", borderColor: "#E8EAEC", mb: 6 }}>
      <FormControlLabel
        control={<Checkbox checked={agreements.all} onChange={() => onAgreementChange("all")} />}
        label={<Typography className="text-sm font-bold">운임 분석 리포트를 확인하려면 동의가 필요해요</Typography>}
      />
      <Box sx={{ pl: 4, display: "flex", flexDirection: "column", gap: 0.5 }}>
        <FormControlLabel
          control={<Checkbox size="small" checked={agreements.privacy} onChange={() => onAgreementChange("privacy")} />}
          label={<Typography className="text-xs text-[#4B5563]">개인 정보 수집 및 이용 동의하기 (필수)</Typography>}
        />
        <FormControlLabel
          control={<Checkbox size="small" checked={agreements.marketing} onChange={() => onAgreementChange("marketing")} />}
          label={
            <Box>
              <Typography className="text-xs text-[#4B5563]">기업 운송에 필요한 모든 인사이트 구독하기 (선택)</Typography>
              <Typography className="text-[10px] text-[#9CA3AF]">운임 트렌드와 물류 절감 팁을 보내드려요.</Typography>
            </Box>
          }
        />
      </Box>
    </Paper>
  );
}
