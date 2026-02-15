import { Box, Button, Typography, ButtonProps } from "@mui/material";

interface ValidatedSubmitButtonProps extends Omit<ButtonProps, "disabled"> {
  isValid: boolean;
  isLoading?: boolean;
  tooltipMessage?: string;
  loadingText?: string;
}

export default function ValidatedSubmitButton({
  isValid,
  isLoading = false,
  tooltipMessage = "위에 입력하지 않은 정보가 있어요!",
  loadingText = "로딩 중...",
  children,
  sx,
  ...props
}: ValidatedSubmitButtonProps) {
  const isDisabled = isLoading || !isValid;

  return (
    <Box
      sx={{
        position: "relative",
        display: "block",
        width: props.fullWidth ? "100%" : "auto",
        cursor: isDisabled ? "not-allowed" : "default",
        "&:hover .error-tooltip": {
          opacity: 1,
          visibility: "visible",
        },
      }}
    >
      {(!isValid && !isLoading) && (
        <Box
          className="error-tooltip"
          sx={{
            position: "absolute",
            top: -50,
            left: "50%",
            transform: "translateX(-50%)",
            width: "max-content",
            bgcolor: "#FF406E",
            color: "white",
            px: 2,
            py: 1,
            borderRadius: "8px",
            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
            zIndex: 10,
            opacity: 0,
            visibility: "hidden",
            pointerEvents: "none",
            transition: "opacity 0.2s ease, visibility 0.2s ease",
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
              borderTop: "6px solid #FF406E",
            },
          }}
        >
          <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
            {tooltipMessage}
          </Typography>
        </Box>
      )}

      <Button
        variant="contained"
        color="primary"
        disabled={isDisabled}
        sx={{
          "&.Mui-disabled": {
            bgcolor: "#E0E0E0",
            color: "#9E9E9E",
            pointerEvents: "none",
          },
          ...sx,
        }}
        {...props}
      >
        {isLoading ? loadingText : children}
      </Button>
    </Box>
  );
}
