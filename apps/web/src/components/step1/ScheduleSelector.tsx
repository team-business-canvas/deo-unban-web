import { Box, IconButton, Paper, Typography } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { DAYS } from "@/constants";

interface ScheduleSelectorProps {
  selectedDays: string[];
  onToggleDay: (day: string) => void;
}

export default function ScheduleSelector({ selectedDays, onToggleDay }: ScheduleSelectorProps) {
  return (
    <Box sx={{ mb: 6 }}>
      <Typography variant="h6" className="font-bold" sx={{ fontSize: "20px" }}>언제부터, 얼마나 자주 운송하세요?</Typography>
      <Typography sx={{ color: "#7C818E", fontSize: "16px", mb: 4 }}>정확하지 않아도 괜찮아요. 분석을 위해 평소 운송 규모를 알려주세요.</Typography>

      <Box className="flex flex-col items-center mb-4">
        <CalendarMonthIcon className="text-[#1E293B] mb-1" fontSize="small" />
        <Typography className="text-[10px] text-[#9CA3AF] mb-1">*첫 운송 예정 월</Typography>
        <Box className="flex items-center gap-4">
          <IconButton size="small"><ChevronLeftIcon /></IconButton>
          <Typography className="font-bold text-lg">2026.01</Typography>
          <IconButton size="small"><ChevronRightIcon /></IconButton>
        </Box>
      </Box>

      <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, borderColor: "#F3F4F6" }}>
        <Box className="flex justify-between mb-4">
          {DAYS.map((day) => (
            <Box
              key={day}
              className={`w-10 h-10 flex items-center justify-center rounded-full border cursor-pointer transition-all ${
                selectedDays.includes(day)
                  ? "bg-[#1E293B] text-white border-[#1E293B]"
                  : "bg-white text-[#9CA3AF] border-[#E5E7EB]"
              }`}
              onClick={() => onToggleDay(day)}
            >
              <Typography className="text-sm font-medium">{day}</Typography>
            </Box>
          ))}
        </Box>
        <Box className="flex justify-end items-center gap-1">
          <Typography sx={{ color: "#9CA3AF", fontSize: "0.75rem" }}>
            주 {selectedDays.length}회 x 52주 = <span className="font-bold text-black">연간 {selectedDays.length * 52}회</span>로 계산돼요
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
