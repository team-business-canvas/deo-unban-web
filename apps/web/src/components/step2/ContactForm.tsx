import { Box, TextField, Typography } from "@mui/material";
import { ContactInfo } from "@/types";

interface ContactFormProps {
  contactInfo: ContactInfo;
  onContactChange: (field: keyof ContactInfo, value: string) => void;
}

const FIELDS: { key: keyof ContactInfo; label: string; placeholder: string }[] = [
  { key: "name", label: "이름", placeholder: "홍길동" },
  { key: "company", label: "회사명", placeholder: "씨제이대한통운(주)" },
  { key: "department", label: "담당 부서", placeholder: "물류운영" },
  { key: "phone", label: "전화번호", placeholder: "010-1234-5678" },
  { key: "email", label: "업무 메일 주소", placeholder: "example@company.com" },
];

export default function ContactForm({ contactInfo, onContactChange }: ContactFormProps) {
  return (
    <Box sx={{ mb: "60px" }}>
      <Typography sx={{ fontSize: "20px", fontWeight: 700, mb: "8px" }}>운임 분석 리포트, 어디로 보내드릴까요?</Typography>
      <Typography sx={{ color: "#7C818E", fontSize: "16px", mb: "20px", fontWeight: 500 }}>입력하신 이메일로 분석 결과와 더 운반 소개서를 보내드려요.</Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: "25px" }}>
        {FIELDS.map((field) => (
          <Box key={field.key}>
            <Typography sx={{ fontSize: "16px", fontWeight: 600, color: "#16171B", mb: "12px", display: "flex", alignItems: "center" }}>
              {field.label} <Box component="span" sx={{ color: "#EF4444", ml: "4px", transform: "translateY(3px)" }}>*</Box>
            </Typography>
            <TextField
              fullWidth
              placeholder={field.placeholder}
              variant="outlined"
              value={contactInfo[field.key]}
              onChange={(e) => onContactChange(field.key, e.target.value)}
              sx={{ 
                "& .MuiOutlinedInput-root": { 
                  borderRadius: "10px",
                  height: "48px",
                  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#E8EAEC" },
                  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#2563EB" },
                  "&.Mui-focused": {
                    boxShadow: "0px 0px 0px 3px #2563EB26"
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#2563EB" },
                  "& input": {
                    padding: "0 20px",
                    height: "48px",
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#323740",
                    boxSizing: "border-box"
                  },
                  "& input::placeholder": { 
                    color: "#9DA2AF", 
                    fontSize: "18px",
                    fontWeight: 500,
                    opacity: 1,
                  },
                } 
              }}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
