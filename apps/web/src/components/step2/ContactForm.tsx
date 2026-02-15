import { Box, Typography } from "@mui/material";
import { ContactInfo } from "@/types";
import ValidatedTextField from "@/components/common/ValidatedTextField";

interface ContactFormProps {
  contactInfo: ContactInfo;
  onContactChange: (field: keyof ContactInfo, value: string) => void;
}

const FIELDS: { key: keyof ContactInfo; label: string; placeholder: string }[] =
  [
    { key: "name", label: "이름", placeholder: "홍길동" },
    { key: "company", label: "회사명", placeholder: "씨제이대한통운(주)" },
    { key: "department", label: "담당 부서", placeholder: "물류운영" },
    { key: "phone", label: "전화번호", placeholder: "010-1234-5678" },
    { key: "email", label: "업무 메일 주소", placeholder: "example@company.com" },
  ];

export default function ContactForm({
  contactInfo,
  onContactChange,
}: ContactFormProps) {
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  };

  const validatePhone = (phone: string) => {
    const digits = phone.replace(/-/g, "");
    return /^010\d{7,8}$/.test(digits);
  };

  const formatPhone = (input: string) => {
    const digits = input.replace(/[^0-9]/g, "");
    if (digits.length <= 3) {
      return digits;
    } else if (digits.length <= 7) {
      return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    } else {
      return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(
        7,
        11
      )}`;
    }
  };

  const handleChange = (key: keyof ContactInfo, value: string) => {
    if (key === "phone") {
      const formatted = formatPhone(value);
      onContactChange(key, formatted);
    } else {
      onContactChange(key, value);
    }
  };

  const getValidator = (key: keyof ContactInfo) => {
    if (key === "email") return validateEmail;
    if (key === "phone") return validatePhone;
    return undefined;
  };

  const getErrorMessage = (key: keyof ContactInfo) => {
    if (key === "email") return "이메일 형식이 올바르지 않습니다.";
    if (key === "phone") return "휴대폰 번호 형식이 올바르지 않습니다.";
    return undefined;
  };

  return (
    <Box sx={{ mb: "60px" }}>
      <Typography sx={{ fontSize: "20px", fontWeight: 700, mb: "8px" }}>
        운임 분석 리포트, 어디로 보내드릴까요?
      </Typography>
      <Typography
        sx={{
          color: "textGray.tertiary",
          fontSize: "16px",
          mb: "20px",
          fontWeight: 500,
        }}
      >
        입력하신 이메일로 분석 결과와 더 운반 소개서를 보내드려요.
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: "25px" }}>
        {FIELDS.map((field) => (
          <Box key={field.key} sx={{ position: "relative" }}>
            <Typography
              sx={{
                fontSize: "16px",
                fontWeight: 600,
                color: "textGray.heading",
                mb: "12px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {field.label}{" "}
              <Box
                component="span"
                sx={{
                  color: "error.main",
                  ml: "4px",
                  transform: "translateY(3px)",
                }}
              >
                *
              </Box>
            </Typography>
            <ValidatedTextField
              fullWidth
              placeholder={field.placeholder}
              value={contactInfo[field.key]}
              onChange={(e) => handleChange(field.key, e.target.value)}
              validate={getValidator(field.key)}
              errorMessage={getErrorMessage(field.key)}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
