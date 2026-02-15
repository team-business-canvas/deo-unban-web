import { Box, IconButton, Paper, Typography } from "@mui/material";
import Image from "next/image";
import { DAYS } from "@/constants";
import { TransportType } from "@/types";

interface ScheduleSelectorProps {
  transportType: TransportType;
  selectedDays: string[];
  onToggleDay: (day: string) => void;
  firstShipmentMonth: string;
  onMonthChange: (month: string) => void;
}

export default function ScheduleSelector({
  transportType,
  selectedDays,
  onToggleDay,
  firstShipmentMonth,
  onMonthChange,
}: ScheduleSelectorProps) {
  const isRegular = transportType === "regular";

  const now = new Date();
  const minDate = new Date(now.getFullYear(), now.getMonth(), 1);
  const maxDate = new Date(now.getFullYear() + 3, now.getMonth(), 1);

  const currentYear = parseInt(firstShipmentMonth.split("-")[0]);
  const currentMonth = parseInt(firstShipmentMonth.split("-")[1]);
  const currentDateObj = new Date(currentYear, currentMonth - 1, 1);

  const prevDate = new Date(currentYear, currentMonth - 2, 1);
  const nextDate = new Date(currentYear, currentMonth, 1);

  const isPrevDisabled = prevDate < minDate;
  const isNextDisabled = nextDate > maxDate;

  const handleMonthChange = (direction: -1 | 1) => {
    const newDate = direction === -1 ? prevDate : nextDate;

    if (newDate < minDate || newDate > maxDate) return;

    onMonthChange(
      `${newDate.getFullYear()}-${String(newDate.getMonth() + 1).padStart(
        2,
        "0"
      )}`
    );
  };

  const formattedMonth = (() => {
    const [year, month] = firstShipmentMonth.split("-");
    return `${year}.${month}`;
  })();

  return (
    <Box sx={{ mb: "60px" }}>
      <Typography sx={{ fontSize: "20px", fontWeight: 700, mb: "8px" }}>
        언제부터, 얼마나 자주 운송하세요?
      </Typography>
      <Typography
        sx={{
          color: "textGray.tertiary",
          fontSize: "16px",
          mb: "20px",
          fontWeight: 500,
        }}
      >
        {isRegular ? (
          "정확하지 않아도 괜찮아요. 분석을 위해 평소 운송 규모를 알려주세요."
        ) : (
          <>
            정확하지 않아도 괜찮아요.{" "}
            <Box component="span" sx={{ fontWeight: "bold" }}>
              1회 예상 운임
            </Box>
            과 함께,{" "}
            <Box component="span" sx={{ fontWeight: "bold" }}>
              연간 비용
            </Box>
            도 계산해 드려요.
          </>
        )}
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Box sx={{ mb: "7px", lineHeight: 0 }}>
          <Image
            src="/icon/calendar_fill.svg"
            alt="Calendar"
            width={26}
            height={24}
          />
        </Box>
        <Typography
          sx={{
            height: "20px",
            lineHeight: "20px",
            fontSize: "16px",
            color: "textGray.tertiary",
            fontWeight: 500,
            mb: "5px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Box
            component="span"
            sx={{
              fontSize: "20px",
              mr: "2px",
              color: "primary.main",
              transform: "translateY(4px)",
            }}
          >
            *
          </Box>
          첫 운송 예정 월
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: "40px" }}>
          <IconButton
            size="small"
            sx={{ p: 0 }}
            onClick={() => handleMonthChange(-1)}
            disabled={isPrevDisabled}
          >
            <Image
              src="/icon/left.svg"
              alt="Previous"
              width={24}
              height={24}
              style={{ opacity: isPrevDisabled ? 0.3 : 1 }}
            />
          </IconButton>
          <Typography
            sx={{
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: "24px",
              display: "flex",
              alignItems: "center",
              transform: "translateY(2px)",
            }}
          >
            {formattedMonth}
          </Typography>
          <IconButton
            size="small"
            sx={{ p: 0 }}
            onClick={() => handleMonthChange(1)}
            disabled={isNextDisabled}
          >
            <Image 
              src="/icon/right.svg" 
              alt="Next" 
              width={24} 
              height={24} 
              style={{ opacity: isNextDisabled ? 0.3 : 1 }}
            />
          </IconButton>
        </Box>
      </Box>

      {isRegular && (
        <Paper
          sx={{
            p: "20px",
            borderRadius: "10px",
            border: 1,
            borderColor: "border.main",
            bgcolor: "#fff",
            boxShadow: "none",
          }}
        >
          <Box sx={{ display: "flex", gap: "8px", mb: "16px" }}>
            {DAYS.map((day) => {
              const isSelected = selectedDays.includes(day);
              return (
                <Box
                  key={day}
                  onClick={() => onToggleDay(day)}
                  sx={{
                    flex: 1,
                    height: "48px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "24px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    bgcolor: isSelected ? "navy.main" : "#fff",
                    color: isSelected ? "#fff" : "textGray.secondary",
                    border: "1px solid",
                    borderColor: isSelected ? "navy.main" : "border.main",
                  }}
                >
                  <Typography sx={{ fontSize: "18px", fontWeight: 600 }}>
                    {day}
                  </Typography>
                </Box>
              );
            })}
          </Box>
          <Box sx={{ height: "1px", bgcolor: "border.main", mb: "16px" }} />
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                color: "textGray.placeholder",
                fontSize: "18px",
                fontWeight: 600,
              }}
            >
              주 {selectedDays.length}회 x 52주 ={" "}
              <Box
                component="span"
                sx={{ fontWeight: 600, color: "textGray.heading" }}
              >
                연간 {selectedDays.length * 52}회
              </Box>
              로 계산돼요
            </Typography>
          </Box>
        </Paper>
      )}
    </Box>
  );
}
