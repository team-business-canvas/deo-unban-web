import { Box, IconButton, Paper, Typography } from "@mui/material";
import Image from "next/image";
import { DAYS } from "@/constants";
import { TransportType } from "@/types";

interface ScheduleSelectorProps {
  transportType: TransportType;
  selectedDays: string[];
  onToggleDay: (day: string) => void;
}

export default function ScheduleSelector({ transportType, selectedDays, onToggleDay }: ScheduleSelectorProps) {
  const isRegular = transportType === "regular";

  return (
    <Box sx={{ mb: 6 }}>
      <Typography variant="h6" className="font-bold" sx={{ fontSize: "20px" }}>언제부터, 얼마나 자주 운송하세요?</Typography>
      <Typography sx={{ color: "#7C818E", fontSize: "16px", mb: 4 }}>
        {isRegular ? (
          "정확하지 않아도 괜찮아요. 분석을 위해 평소 운송 규모를 알려주세요."
        ) : (
          <>
            정확하지 않아도 괜찮아요. <Box component="span" sx={{ fontWeight: "bold" }}>1회 예상 운임</Box>과 함께,{" "}
            <Box component="span" sx={{ fontWeight: "bold" }}>연간 비용</Box>도 계산해 드려요.
          </>
        )}
      </Typography>

      <Box className="flex flex-col items-center mb-4">
        <Box sx={{ mb: "7px", lineHeight: 0 }}>
          <Image
            src="/icon/calendar_fill.svg"
            alt="Calendar"
            width={26}
            height={24}
          />
        </Box>
        <Typography sx={{ height: "20px", lineHeight: "20px", fontSize: "16px", color: "#7C818E", fontWeight: 500, mb: "5px", display: "flex", alignItems: "center" }}>
          <Box component="span" sx={{ fontSize: "20px", mr: "2px", transform: "translateY(4px)" }}>*</Box>첫 운송 예정 월
        </Typography>
        <Box className="flex items-center gap-[40px]">
          <IconButton size="small" sx={{ p: 0 }}>
            <Image src="/icon/left.svg" alt="Previous" width={24} height={24} />
          </IconButton>
          <Typography sx={{ fontSize: "20px", fontWeight: 700, lineHeight: "24px", display: "flex", alignItems: "center", transform: "translateY(2px)" }}>
            2026.01
          </Typography>
          <IconButton size="small" sx={{ p: 0 }}>
            <Image src="/icon/right.svg" alt="Next" width={24} height={24} />
          </IconButton>
        </Box>
      </Box>

      {isRegular && (
        <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, borderColor: "#F3F4F6", bgcolor: "#fff" }}>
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
      )}
    </Box>
  );
}
