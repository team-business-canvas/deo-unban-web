import { Box, styled, TextField, Typography, TextFieldProps } from "@mui/material";
import { useState, useCallback } from "react";

export const ERROR_COLOR = "#ED3B72";
export const ERROR_BG_COLOR = "#FF406E";
export const ERROR_SHADOW = "0px 0px 0px 3px #ED3B7226";

interface ValidatedTextFieldProps extends Omit<TextFieldProps, 'error' | 'onError'> {
  validate?: (value: string) => boolean;
  errorMessage?: string;
  onErrorChange?: (isError: boolean) => void;
  tooltipDuration?: number;
}

const StyledTextField = styled(TextField)<{ iserror?: string }>(({ theme, iserror }) => ({
  "& .MuiOutlinedInput-root": {
    height: "48px", // default, can be overridden by sx
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: iserror ? ERROR_COLOR : "rgba(0, 0, 0, 0.23)",
      borderWidth: iserror ? "1px" : "1px",
      boxShadow: iserror ? ERROR_SHADOW : "none",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: iserror ? ERROR_COLOR : "rgba(0, 0, 0, 0.87)",
      boxShadow: iserror ? ERROR_SHADOW : "none",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: iserror ? ERROR_COLOR : theme.palette.primary.main,
      boxShadow: iserror ? ERROR_SHADOW : "none",
    },
    "& input": {
      padding: "0 20px",
      height: "100%", // inherit from root height
      fontSize: "18px",
      fontWeight: 600,
      color: theme.palette.text.primary,
      boxSizing: "border-box",
    },
    "& input::placeholder": {
      fontSize: "18px",
      fontWeight: 500,
    },
  },
}));

export default function ValidatedTextField({
  validate,
  errorMessage = "입력값이 올바르지 않습니다.",
  onErrorChange,
  tooltipDuration = 5000,
  value,
  onChange,
  onBlur,
  onFocus,
  sx,
  ...props
}: ValidatedTextFieldProps) {
  const [internalError, setInternalError] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // We rely on external validation logic typically passed via `validate` prop
  // But if the parent manages error state differently, we might need adjustments.
  // For this refractoring, let's assume `validate` function is the source of truth on Blur.

  const handleBlur = useCallback((e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (onBlur) onBlur(e);
    
    if (validate) {
      const isValid = validate(e.target.value);
      // Only show error if value is not empty (unless required logic is handled inside validate)
      // Based on previous logic: if !isValid && value.length > 0
      const shouldError = !isValid && e.target.value.length > 0;
      
      setInternalError(shouldError);
      if (onErrorChange) onErrorChange(shouldError);

      if (shouldError) {
        if (!showTooltip) {
           setShowTooltip(true);
           setTimeout(() => {
             setShowTooltip(false);
           }, tooltipDuration);
        }
      } else {
        setShowTooltip(false);
      }
    }
  }, [validate, onBlur, onErrorChange, showTooltip, tooltipDuration]);

  // If validate is not provided, we behave like a normal text field or controlled by props.error if we were to extend that.
  // But for this specific requirement, we focus on the validate prop.

  return (
    <Box sx={{ position: "relative", width: "100%" }}>
      {showTooltip && (
        <Box
          sx={{
            position: "absolute",
            top: -45, // approximate location similar to previous hardcoded values
            left: "50%",
            transform: "translateX(-50%)",
            width: "max-content",
            bgcolor: ERROR_BG_COLOR,
            color: "white",
            px: 2,
            py: 1,
            borderRadius: "8px",
            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
            zIndex: 10,
            pointerEvents: "none", // ensure it doesn't block clicks if overlapping
            "&::after": {
              content: '""',
              position: "absolute",
              bottom: -6,
              left: "50%",
              transform: "translateX(-50%)",
              width: 0,
              height: 0,
              borderLeft: "6px solid transparent",
              borderRight: "6px solid transparent",
              borderTop: `6px solid ${ERROR_BG_COLOR}`,
            },
          }}
        >
          <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
            {errorMessage}
          </Typography>
        </Box>
      )}
      <StyledTextField
        {...props}
        value={value}
        onChange={onChange}
        onBlur={handleBlur}
        onFocus={onFocus}
        iserror={internalError ? "true" : undefined}
        variant="outlined"
        sx={sx}
      />
    </Box>
  );
}
