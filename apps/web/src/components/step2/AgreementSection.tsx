import { Box, Checkbox, FormControlLabel, Paper, Typography } from "@mui/material";
import { Agreements } from "@/types";

interface AgreementSectionProps {
  agreements: Agreements;
  onAgreementChange: (type: keyof Agreements) => void;
}

const CustomCheckboxIcon = ({ checked }: { checked?: boolean }) => (
  <Box
    sx={{
      width: 20,
      height: 20,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '4px',
      border: '1px solid',
      borderColor: checked ? 'primary.main' : '#BFC4CC',
      bgcolor: checked ? 'primary.main' : 'white',
      transition: 'all 0.2s',
    }}
  >
    {checked && (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )}
  </Box>
);

export default function AgreementSection({ agreements, onAgreementChange }: AgreementSectionProps) {
  return (
    <Paper variant="outlined" sx={{ p: "16px", borderRadius: "10px", borderColor: "border.main", mb: 6 }}>
        <FormControlLabel
          sx={{ m: 0, gap: 0 }}
          control={
            <Checkbox
              checked={agreements.all}
              onChange={() => onAgreementChange("all")}
              icon={<CustomCheckboxIcon />}
              checkedIcon={<CustomCheckboxIcon checked />}
              sx={{ p: "8px", mr: "-2px", transform: "translateY(-1px)" }}
            />
          }
          label={<Typography sx={{ fontSize: "16px", fontWeight: 600, color: "textGray.heading" }}>운임 분석 리포트를 확인하려면 동의가 필요해요</Typography>}
        />
        <Box sx={{ pl: "32px", display: "flex", flexDirection: "column", gap: 0, mt: 0 }}>
          <FormControlLabel
            sx={{ m: 0, gap: 0 }}
            control={
              <Checkbox
                checked={agreements.privacy}
                onChange={() => onAgreementChange("privacy")}
                icon={<CustomCheckboxIcon />}
                checkedIcon={<CustomCheckboxIcon checked />}
                sx={{ p: "8px", mr: "-2px", transform: "translateY(-1px)" }}
              />
            }
            label={<Typography sx={{ fontSize: "16px", fontWeight: 600, color: "textGray.heading" }}>개인 정보 수집 및 이용 동의하기 (필수)</Typography>}
          />
          <FormControlLabel
            sx={{ alignItems: "flex-start", m: 0, gap: 0 }}
            control={
              <Checkbox
                checked={agreements.marketing}
                onChange={() => onAgreementChange("marketing")}
                icon={<CustomCheckboxIcon />}
                checkedIcon={<CustomCheckboxIcon checked />}
                sx={{ p: "8px", pt: "9px", mr: "-2px", transform: "translateY(-1px)" }}
              />
            }
            label={
              <Box sx={{ pt: "8px" }}>
                <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "textGray.heading", lineHeight: 1.4 }}>
                  기업 운송에 필요한 모든 인사이트 구독하기 (선택)
                </Typography>
                <Typography sx={{ fontSize: "14px", fontWeight: 500, color: "textGray.tertiary", mt: "5px" }}>
                  운임 트렌드와 물류 절감 팁을 보내드려요.
                </Typography>
              </Box>
            }
          />
        </Box>
    </Paper>
  );
}
