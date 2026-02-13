"use client";

import { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Paper,
  IconButton,
  TextField,
  InputAdornment,
  Checkbox,
  FormControlLabel,
  Divider,
} from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditIcon from "@mui/icons-material/Edit";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import Image from "next/image";

export default function Home() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [transportType, setTransportType] = useState<"regular" | "irregular">("regular");
  const [selectedDays, setSelectedDays] = useState<string[]>(["월"]);
  const [vehicleType, setVehicleType] = useState("cargo");
  const [weight, setWeight] = useState("2.5톤");

  const [budget, setBudget] = useState("");
  const [customBudget, setCustomBudget] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [agreements, setAgreements] = useState({
    all: false,
    privacy: false,
    marketing: false,
  });

  const [analysisResult, setAnalysisResult] = useState<{
    optimalMonthlyFare: number;
    annualTotal: number;
  } | null>(null);

  const days = ["월", "화", "수", "목", "금", "토", "일"];
  const vehicles = [
    { id: "cargo", name: "카고", icon: "/icon/cargo.svg" },
    { id: "wingbody", name: "윙바디", icon: "/icon/wingbody.svg" },
    { id: "top", name: "탑차", icon: "/icon/top.svg" },
    { id: "wingbody-cargo", name: "윙바디/카고", icon: "/icon/wingbody-cargo.svg" },
    { id: "trailer", name: "트레일러", icon: "/icon/trailer.svg" },
    { id: "damas", name: "다마스", icon: "/icon/damas.svg" },
    { id: "labo", name: "라보", icon: "/icon/labo.svg" },
  ];
  const weights = ["1톤", "1.4톤", "2.5톤", "3.5톤", "5톤", "5톤축", "11톤", "18톤", "25톤"];
  const budgets = ["월간 1천만원 미만", "월간 5천만원 미만", "월간 1억원 미만", "월간 5억원 미만", "월간 5억원 이상", "직접 입력"];

  const getBudgetValue = () => {
    if (budget === "직접 입력") return parseInt(customBudget.replace(/[^0-9]/g, "")) || 0;
    if (budget === "월간 1천만원 미만") return 5000000; // Mock middle value
    if (budget === "월간 5천만원 미만") return 30000000;
    if (budget === "월간 1억원 미만") return 75000000;
    if (budget === "월간 5억원 미만") return 300000000;
    if (budget === "월간 5억원 이상") return 700000000;
    return 0;
  };

  const handleStartAnalysis = async () => {
    setLoading(true);
    try {
      // Mocking API call to http://localhost:3001/calculate-fare
      // Using a small delay to simulate network
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real environment, you'd fetch:
      // const res = await fetch("http://localhost:3001/calculate-fare", { method: 'POST', ... });
      const mockResult = {
        optimalMonthlyFare: 511000,
        annualTotal: 6132000,
      };
      
      setAnalysisResult(mockResult);
      setStep(3);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter((d) => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const handleAgreement = (type: keyof typeof agreements) => {
    if (type === "all") {
      const newValue = !agreements.all;
      setAgreements({ all: newValue, privacy: newValue, marketing: newValue });
    } else {
      const newAgreements = { ...agreements, [type]: !agreements[type] };
      newAgreements.all = newAgreements.privacy && newAgreements.marketing;
      setAgreements(newAgreements);
    }
  };

  const formatNumber = (num: number) => new Intl.NumberFormat('ko-KR').format(num);

  const currentAnnualFare = getBudgetValue() * 12;
  const isSavingsFound = currentAnnualFare > (analysisResult?.annualTotal || 0);

  return (
    <Container maxWidth={step === 3 ? "sm" : "sm"} sx={{ py: 4, bgcolor: "#F9FAFB", minHeight: "100vh" }}>
      {/* 1. Stepper Area */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 4, mt: 2, position: "relative" }}>
        <Paper
          elevation={0}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            p: 1.5,
            px: 3,
            borderRadius: 10,
            border: "1px solid #E5E7EB",
            bgcolor: "#fff",
          }}
        >
          <Box className="flex items-center gap-2">
            <Box className={`${step >= 1 ? "bg-[#1E293B]" : "bg-[#F3F4F6]"} text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold`}>1</Box>
            <Typography variant="body2" className={`${step === 1 ? "text-black font-bold" : "text-[#9CA3AF] font-medium"}`}>조건 설정</Typography>
          </Box>
          <Box className={`flex items-center gap-2 ml-4 relative`}>
            {step === 2 && (
              <Box className="absolute -top-10 right-0 bg-[#2563EB] text-white px-3 py-1 rounded-lg text-[10px] font-bold after:content-[''] after:absolute after:top-full after:left-1/2 after:-ml-1 after:border-4 after:border-solid after:border-[#2563EB] after:border-l-transparent after:border-r-transparent after:border-b-transparent">
                거의 다 끝나가요!
              </Box>
            )}
            <Box className={`${step >= 2 ? (step === 2 ? "bg-[#2563EB]" : "bg-[#1E293B]") : "bg-[#F3F4F6]"} text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold`}>2</Box>
            <Typography variant="body2" className={`${step === 2 ? "text-[#2563EB] font-bold" : "text-[#9CA3AF] font-medium"}`}>정보 입력</Typography>
          </Box>
          <Box className="flex items-center gap-2 ml-4">
            <Box className={`${step >= 3 ? "bg-[#2563EB]" : "bg-[#F3F4F6]"} text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold`}>3</Box>
            <Typography variant="body2" className={`${step === 3 ? "text-[#2563EB] font-bold" : "text-[#9CA3AF] font-medium"}`}>분석 결과</Typography>
          </Box>
        </Paper>
      </Box>

      <Box sx={{ bgcolor: step === 3 ? "transparent" : "#fff", p: step === 3 ? 0 : 3, borderRadius: 4 }}>
      {step === 1 ? (
        <>
          {/* Section 1: Transport Type */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h6" className="font-bold mb-4" sx={{ fontSize: "1.1rem" }}>어떤 운송이 필요하세요?</Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-center justify-center h-24 ${
                    transportType === "regular" ? "border-[#2563EB] bg-white shadow-sm" : "border-[#F3F4F6] bg-[#F9FAFB]"
                  }`}
                  onClick={() => setTransportType("regular")}
                >
                  <Typography className={`font-bold ${transportType === "regular" ? "text-black" : "text-[#9CA3AF]"}`}>정기</Typography>
                  <Typography className="text-xs text-[#9CA3AF] mt-1 text-center">매주 또는 매월 반복되는 운송</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-center justify-center h-24 ${
                    transportType === "irregular" ? "border-[#2563EB] bg-white shadow-sm" : "border-[#F3F4F6] bg-[#F9FAFB]"
                  }`}
                  onClick={() => setTransportType("irregular")}
                >
                  <Typography className={`font-bold ${transportType === "irregular" ? "text-black" : "text-[#9CA3AF]"}`}>비정기</Typography>
                  <Typography className="text-xs text-[#9CA3AF] mt-1 text-center">필요할 때마다 발생하는 운송</Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Section 2: Schedule */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h6" className="font-bold" sx={{ fontSize: "1.1rem" }}>언제부터, 얼마나 자주 운송하세요?</Typography>
            <Typography className="text-[#9CA3AF] text-sm mb-4">정확하지 않아도 괜찮아요. 분석을 위해 평소 운송 규모를 알려주세요.</Typography>
            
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
                {days.map((day) => (
                  <Box
                    key={day}
                    className={`w-10 h-10 flex items-center justify-center rounded-full border cursor-pointer transition-all ${
                      selectedDays.includes(day)
                        ? "bg-[#1E293B] text-white border-[#1E293B]"
                        : "bg-white text-[#9CA3AF] border-[#E5E7EB]"
                    }`}
                    onClick={() => toggleDay(day)}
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

          {/* Section 3: Route */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h6" className="font-bold mb-1" sx={{ fontSize: "1.1rem" }}>출발지와 도착지를 알려주세요.</Typography>
            <Typography className="text-[#9CA3AF] text-sm mb-4">자주 이용하시는 구간을 입력하시면 리포트 정확도가 높아져요.</Typography>
            
            <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, borderColor: "#F3F4F6", position: "relative" }}>
              <Box className="flex flex-col gap-2">
                <TextField
                  fullWidth
                  variant="standard"
                  placeholder="출발지 주소를 검색해 주세요"
                  InputProps={{
                    disableUnderline: true,
                    startAdornment: (
                      <InputAdornment position="start">
                        <Image src="/icon/origin.svg" alt="origin" width={16} height={16} />
                      </InputAdornment>
                    ),
                    sx: { fontSize: "0.9rem", color: "#9CA3AF" }
                  }}
                  sx={{ py: 1 }}
                />
                <Box sx={{ height: "1px", bgcolor: "#F3F4F6", ml: 4 }} />
                <TextField
                  fullWidth
                  variant="standard"
                  placeholder="도착지 주소를 검색해 주세요"
                  InputProps={{
                    disableUnderline: true,
                    startAdornment: (
                      <InputAdornment position="start">
                        <Image src="/icon/destination.svg" alt="destination" width={16} height={16} />
                      </InputAdornment>
                    ),
                    sx: { fontSize: "0.9rem", color: "#9CA3AF" }
                  }}
                  sx={{ py: 1 }}
                />
              </Box>
              <IconButton 
                sx={{ 
                  position: "absolute", 
                  right: 16, 
                  top: "50%", 
                  transform: "translateY(-50%)",
                  border: "1px solid #E5E7EB",
                  bgcolor: "white",
                  "&:hover": { bgcolor: "#F9FAFB" }
                }}
                size="small"
              >
                <SwapVertIcon fontSize="small" className="text-[#9CA3AF]" />
              </IconButton>
            </Paper>
          </Box>

          {/* Section 4: Vehicle & Weight */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h6" className="font-bold mb-4" sx={{ fontSize: "1.1rem" }}>차량과 톤수를 선택해 주세요.</Typography>
            
            <Grid container spacing={1.5} sx={{ mb: 3 }}>
              {vehicles.map((v) => (
                <Grid item xs={3} key={v.id}>
                  <Box
                    className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-center justify-between h-28 ${
                      vehicleType === v.id ? "border-[#1E293B] bg-[#1E293B] text-white" : "border-[#F3F4F6] bg-white text-black"
                    }`}
                    onClick={() => setVehicleType(v.id)}
                  >
                    <Box className="flex-1 flex items-center justify-center w-full">
                      <Box className="relative w-12 h-8">
                        <Image 
                          src={v.icon} 
                          alt={v.name} 
                          fill 
                          style={{ objectFit: "contain", filter: vehicleType === v.id ? "invert(1) brightness(100)" : "none" }} 
                        />
                      </Box>
                    </Box>
                    <Typography className="text-[10px] font-bold text-center w-full">{v.name}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Grid container spacing={1}>
              {weights.map((w) => (
                <Grid item xs={3} key={w}>
                  <Box
                    className={`py-2 rounded-lg border cursor-pointer transition-all flex items-center justify-center ${
                      weight === w ? "bg-[#1E293B] text-white border-[#1E293B]" : "bg-white text-black border-[#E5E7EB]"
                    }`}
                    onClick={() => setWeight(w)}
                  >
                    <Typography className="text-xs font-medium">{w}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box sx={{ mt: 4 }}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={() => setStep(2)}
              sx={{
                py: 2,
                borderRadius: 2,
                bgcolor: "#2563EB",
                fontWeight: "bold",
                fontSize: "1rem",
                textTransform: "none",
                boxShadow: "none",
                "&:hover": { bgcolor: "#1E40AF", boxShadow: "none" }
              }}
            >
              이 조건으로 분석 시작하기
            </Button>
          </Box>
        </>
      ) : step === 2 ? (
        <>
          {/* Section 1: Completion Banner */}
          <Box sx={{ mb: 6 }}>
            <Paper 
              elevation={0} 
              sx={{ 
                p: 4, 
                borderRadius: 4, 
                bgcolor: "#1E293B", 
                color: "white", 
                display: "flex", 
                flexDirection: "column", 
                alignItems: "center",
                textAlign: "center"
              }}
            >
              <CheckCircleIcon sx={{ fontSize: 48, color: "#3B82F6", mb: 2 }} />
              <Typography variant="h6" className="font-bold mb-2">조건 분석이 완료되었습니다.</Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, fontSize: "0.8rem", lineHeight: 1.5 }}>
                마지막으로 현재 운송비를 알려주세요.<br />
                지금 쓰는 비용 대비, 얼마나 절감할 수 있는지 바로 보여드릴게요.
              </Typography>
            </Paper>
          </Box>

          {/* Section 2: Budget */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h6" className="font-bold mb-1" sx={{ fontSize: "1.1rem" }}>운송에 월간 얼마를 쓰고 계세요?</Typography>
            <Typography className="text-[#9CA3AF] text-sm mb-4">대략적인 금액도 괜찮아요! 평소 지출 규모를 선택해 주시면 AI가 비교 리포트를 완성합니다.</Typography>
            
            <Grid container spacing={1.5} sx={{ mb: 2 }}>
              {budgets.map((b) => (
                <Grid item xs={6} key={b}>
                  <Box
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-center min-h-[64px] ${
                      budget === b ? "border-[#1E293B] bg-[#1E293B] text-white" : "border-[#F3F4F6] bg-white text-black"
                    }`}
                    onClick={() => setBudget(b)}
                  >
                    <Typography className="text-sm font-bold text-center">{b}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            {budget === "직접 입력" && (
              <Box className="mt-2">
                <TextField
                  fullWidth
                  variant="outlined"
                  placeholder="월간 기준 금액을 입력하세요."
                  value={customBudget}
                  onChange={(e) => setCustomBudget(e.target.value)}
                  InputProps={{
                    endAdornment: <Typography variant="body2" className="text-black font-medium">원</Typography>,
                    sx: { borderRadius: 3, bgcolor: "#F9FAFB", "& fieldset": { borderColor: "#E5E7EB" } }
                  }}
                />
                <Box className="flex justify-end mt-1">
                  <Typography className="text-[#9CA3AF] text-xs">연간 {formatNumber(getBudgetValue() * 12)}원으로 계산돼요.</Typography>
                </Box>
              </Box>
            )}
          </Box>

          {/* Section 3: Form */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h6" className="font-bold mb-1" sx={{ fontSize: "1.1rem" }}>운임 분석 리포트, 어디로 보내드릴까요?</Typography>
            <Typography className="text-[#9CA3AF] text-sm mb-6">입력하신 이메일로 분석 결과와 더 운반 소개서를 보내드려요.</Typography>

            <Box className="flex flex-col gap-4">
              <Box>
                <Typography className="text-xs font-bold mb-2">이름 <span className="text-red-500">*</span></Typography>
                <TextField fullWidth placeholder="홍길동" variant="outlined" value={name} onChange={(e) => setName(e.target.value)} sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }} />
              </Box>
              <Box>
                <Typography className="text-xs font-bold mb-2">회사명 <span className="text-red-500">*</span></Typography>
                <TextField fullWidth placeholder="씨제이대한통운(주)" variant="outlined" value={company} onChange={(e) => setCompany(e.target.value)} sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }} />
              </Box>
              <Box>
                <Typography className="text-xs font-bold mb-2">담당 부서 <span className="text-red-500">*</span></Typography>
                <TextField fullWidth placeholder="물류운영" variant="outlined" value={department} onChange={(e) => setDepartment(e.target.value)} sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }} />
              </Box>
              <Box>
                <Typography className="text-xs font-bold mb-2">전화번호 <span className="text-red-500">*</span></Typography>
                <TextField fullWidth placeholder="010-1234-5678" variant="outlined" value={phone} onChange={(e) => setPhone(e.target.value)} sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }} />
              </Box>
              <Box>
                <Typography className="text-xs font-bold mb-2">업무 메일 주소 <span className="text-red-500">*</span></Typography>
                <TextField fullWidth placeholder="example@company.com" variant="outlined" value={email} onChange={(e) => setEmail(e.target.value)} sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }} />
              </Box>
            </Box>
          </Box>

          {/* Section 4: Agreements */}
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 4, borderColor: "#F3F4F6", mb: 6 }}>
            <FormControlLabel
              control={<Checkbox checked={agreements.all} onChange={() => handleAgreement("all")} />}
              label={<Typography className="text-sm font-bold">운임 분석 리포트를 확인하려면 동의가 필요해요</Typography>}
            />
            <Box sx={{ pl: 4, display: "flex", flexDirection: "column", gap: 0.5 }}>
              <FormControlLabel
                control={<Checkbox size="small" checked={agreements.privacy} onChange={() => handleAgreement("privacy")} />}
                label={<Typography className="text-xs text-[#4B5563]">개인 정보 수집 및 이용 동의하기 (필수)</Typography>}
              />
              <FormControlLabel
                control={<Checkbox size="small" checked={agreements.marketing} onChange={() => handleAgreement("marketing")} />}
                label={
                  <Box>
                    <Typography className="text-xs text-[#4B5563]">기업 운송에 필요한 모든 인사이트 구독하기 (선택)</Typography>
                    <Typography className="text-[10px] text-[#9CA3AF]">운임 트렌드와 물류 절감 팁을 보내드려요.</Typography>
                  </Box>
                }
              />
            </Box>
          </Paper>

          <Box sx={{ mt: 4 }}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleStartAnalysis}
              disabled={loading}
              sx={{
                py: 2,
                borderRadius: 2,
                bgcolor: "#2563EB",
                fontWeight: "bold",
                fontSize: "1rem",
                textTransform: "none",
                boxShadow: "none",
                "&:hover": { bgcolor: "#1E40AF", boxShadow: "none" }
              }}
            >
              {loading ? "분석 중..." : "운임 절감액, 지금 바로 확인하기"}
            </Button>
            <Typography className="text-center text-[#9CA3AF] text-[10px] mt-4">
              더 운반 AI가 분석한 N만 건 이상의 실제 배차 데이터 기준이에요
            </Typography>
          </Box>
        </>
      ) : (
        <Box sx={{ pb: 6 }}>
          {/* Step 3: Analysis Results */}
          <Paper elevation={0} sx={{ p: 4, borderRadius: 5, border: "1px solid #E5E7EB", bgcolor: "#fff", mb: 4 }}>
            <Typography variant="h5" className="font-bold text-center mb-10">
              더 운반 <span className="text-[#2563EB]">연간</span> 운임 절감 리포트
            </Typography>

            <Box className="flex items-start justify-center gap-4 mb-6">
              {/* Current Fare Card */}
              <Box className="flex-1 flex flex-col items-center">
                <Box className="bg-[#F9FAFB] p-6 rounded-2xl w-full flex flex-col items-center min-h-[180px] justify-center relative">
                  <Typography className="text-[#9CA3AF] text-xs mb-2">현재 연간 운임</Typography>
                  <Typography variant="h5" className="font-bold flex items-center gap-1">
                    {formatNumber(currentAnnualFare)}원 <EditIcon fontSize="small" className="text-[#9CA3AF]" />
                  </Typography>
                  <Typography className="text-[#9CA3AF] text-[10px] mt-1">월간 {formatNumber(getBudgetValue())}원</Typography>
                </Box>
              </Box>

              <Box className="h-[180px] flex items-center">
                <ArrowForwardIcon className="text-[#E5E7EB]" />
              </Box>

              {/* Optimal Fare Card */}
              <Box className="flex-1">
                <Box className="border-2 border-[#2563EB] rounded-2xl overflow-hidden shadow-lg">
                  <Box className="bg-[#2563EB] text-white text-center py-2">
                    <Typography className="text-[10px] font-bold">더 운반 AI 최적 운임</Typography>
                  </Box>
                  <Box className="bg-white p-6 flex flex-col items-center min-h-[148px] justify-center">
                    <Typography className="text-[#9CA3AF] text-xs mb-2">예상 연간 운임</Typography>
                    <Typography variant="h5" className="font-bold text-[#1E293B]">
                      {formatNumber(analysisResult?.annualTotal || 0)}원
                    </Typography>
                    <Typography className="text-[#9CA3AF] text-[10px] mt-1">월간 {formatNumber(analysisResult?.optimalMonthlyFare || 0)}원</Typography>
                    <Divider sx={{ width: '80%', my: 2 }} />
                    <Typography className="text-[#9CA3AF] text-xs mb-1">예상 1회 운송 비용</Typography>
                    <Typography className="font-bold text-lg">{formatNumber(511000)}원</Typography>
                    <Typography className="text-[#9CA3AF] text-[10px]">최소 434,350원 ~ 최대 587,650원</Typography>
                  </Box>
                </Box>
              </Box>
            </Box>

            {isSavingsFound ? (
              /* Case 1: Savings Found */
              <Box className="bg-[#F0F7FF] p-6 rounded-3xl border border-[#D1E9FF] mt-8">
                <Box className="mb-4">
                  <Box className="bg-[#D1E9FF] text-[#2563EB] px-2 py-1 rounded inline-block text-[10px] font-bold mb-3">더 운반 최적화</Box>
                  <Typography variant="h5" className="font-bold mb-1">
                    연간 약 <span className="text-[#2563EB]">{formatNumber(currentAnnualFare - (analysisResult?.annualTotal || 0))}원</span>을<br />
                    아낄 수 있어요.
                  </Typography>
                  <Typography className="text-[#9CA3AF] text-xs">1회 운송 기준 약 4,489,000원 절감</Typography>
                </Box>
                
                <Box className="flex justify-around items-end h-32 mt-8">
                  <Box className="flex flex-col items-center gap-2">
                    <Box className="w-12 bg-[#E5E7EB] rounded-t" style={{ height: '100px' }}></Box>
                    <Typography className="text-[10px] font-bold">6,000만원</Typography>
                    <Typography className="text-[8px] text-[#9CA3AF]">현재 연간 운임</Typography>
                  </Box>
                  <Box className="flex flex-col items-center gap-2">
                    <Box className="bg-[#fff] p-3 rounded-xl shadow-sm border border-[#E5F3FF] mb-2 text-center">
                      <Typography className="text-[#2563EB] text-xs font-bold leading-tight">기존 대비<br />89.8% 절감</Typography>
                    </Box>
                    <Box className="w-12 bg-[#2563EB] rounded-t" style={{ height: '30px' }}></Box>
                    <Typography className="text-[10px] font-bold text-[#2563EB]">613만원</Typography>
                    <Typography className="text-[8px] text-[#9CA3AF]">더 운반 예상 연간 운임</Typography>
                  </Box>
                </Box>
              </Box>
            ) : (
              /* Case 2: No/Negative Savings - Optimization Strategy */
              <Box className="bg-[#F9FAFB] p-6 rounded-3xl border border-[#F3F4F6] mt-8">
                <Box className="mb-6">
                  <Box className="bg-[#E5E7EB] text-[#4B5563] px-2 py-1 rounded inline-block text-[10px] font-bold mb-3">더 운반 최적화</Box>
                  <Typography variant="h6" className="font-bold mb-1" sx={{ fontSize: '1rem', lineHeight: 1.4 }}>
                    이미 합리적인 운임을 유지하고 계시네요!<br />
                    여기에 맞춤형 운영 전략을 더하면<br />
                    <span className="text-[#2563EB]">추가 절감</span>이 가능해요.
                  </Typography>
                </Box>
                
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <Box className="flex items-center gap-3 p-3 bg-white border border-[#F1F5F9] rounded-xl">
                      <Box className="p-2 bg-[#F0FDF4] rounded-lg">
                        <Typography sx={{ fontSize: '1.2rem' }}>💰</Typography>
                      </Box>
                      <Box className="flex-1">
                        <Typography className="text-[11px] font-bold text-[#10B981]">복회, 밀크런 적용 시 추가 절감 가능</Typography>
                      </Box>
                      <Image src="/logo_v2.svg" alt="icon" width={24} height={24} className="opacity-40" />
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Box className="flex items-center gap-3 p-3 bg-white border border-[#F1F5F9] rounded-xl">
                      <Box className="p-2 bg-[#FFF1F2] rounded-lg">
                        <Typography sx={{ fontSize: '1.2rem' }}>📋</Typography>
                      </Box>
                      <Box className="flex-1">
                        <Typography className="text-[11px] font-bold text-[#F43F5E]">물량 규모에 따른 계약 할인</Typography>
                      </Box>
                      <Image src="/logo_v2.svg" alt="icon" width={24} height={24} className="opacity-40" />
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Box className="flex items-center gap-3 p-3 bg-white border border-[#F1F5F9] rounded-xl">
                      <Box className="p-2 bg-[#FFF7ED] rounded-lg">
                        <Typography sx={{ fontSize: '1.2rem' }}>🚚</Typography>
                      </Box>
                      <Box className="flex-1">
                        <Typography className="text-[11px] font-bold text-[#F97316]">노선 최적화를 통한 비용 절감</Typography>
                      </Box>
                      <Image src="/logo_v2.svg" alt="icon" width={24} height={24} className="opacity-40" />
                    </Box>
                  </Grid>
                  <Typography className="text-[9px] text-[#9CA3AF] mt-2 ml-1">전문가가 직접 분석해야 정확한 절감액을 알 수 있어요.</Typography>
                </Grid>
              </Box>
            )}

            <Box className="mt-8 text-[9px] text-[#9CA3AF] leading-relaxed">
              • 본 리포트는 운송 데이터 기반의 AI 알고리즘과 실제 배차 데이터를 분석한 결과입니다.<br />
              • 입력한 단일 노선 기준의 추정치로, 실제 화물 특성, 조건 등에 따라 변동될 수 있습니다.<br />
              • 보다 정밀한 분석과 추가 절감액은 더 운반 전문가와 확인해 보세요.
            </Box>
          </Paper>

          <Box className="mb-4">
            <Typography className="text-center text-[#9CA3AF] text-[11px] mb-4">
              95년 운송 경험의 전문가가 귀사에 맞는 절감 전략을 찾아드려요.
            </Typography>
            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{
                py: 2,
                borderRadius: 2,
                bgcolor: "#2563EB",
                fontWeight: "bold",
                fontSize: "1rem",
                textTransform: "none",
                boxShadow: "none",
                "&:hover": { bgcolor: "#1E40AF", boxShadow: "none" }
              }}
            >
              {isSavingsFound ? "이 조건으로 맞춤 견적 상담 받기" : "전문가에게 정밀 분석 요청하기"}
            </Button>
          </Box>

          <Box className="flex items-center justify-center gap-2 mb-10">
            <MailOutlineIcon className="text-[#2563EB]" fontSize="small" />
            <Typography className="text-[10px] text-[#4B5563]">지금 보고 계신 리포트를 이메일로도 보내드렸어요. 메일함을 확인해 보세요!</Typography>
          </Box>

          {/* Customer Info & Analysis Detail */}
          <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: "1px solid #F3F4F6", bgcolor: "#fff" }}>
            <Grid container spacing={4}>
              <Grid item xs={6}>
                <Typography className="font-bold text-sm mb-4">고객 정보</Typography>
                <Box className="flex flex-col gap-3">
                  {[
                    { label: "이름", value: name || "홍길동" },
                    { label: "회사명", value: company || "업체명 예시" },
                    { label: "담당 부서", value: department || "물류운영" },
                    { label: "전화번호", value: phone || "010-1234-5678" },
                    { label: "업무 메일 주소", value: email || "example@company.com" },
                  ].map((item) => (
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
                  {[
                    { label: "출발지", value: "서울특별시 강남구 테헤란로 152" },
                    { label: "도착지", value: "서울특별시 강남구 강남대로 396" },
                    { label: "총 거리", value: "145km" },
                    { label: "소요 시간", value: "약 1시간 20분" },
                    { label: "운송 유형", value: transportType === "regular" ? "정기" : "비정기" },
                    { label: "차량", value: vehicles.find(v => v.id === vehicleType)?.name || "카고" },
                    { label: "톤수", value: weight },
                    { label: "연간 운송 횟수", value: `${selectedDays.length * 52}회` },
                  ].map((item) => (
                    <Box key={item.label} className="flex justify-between items-start gap-4">
                      <Typography className="text-[#9CA3AF] text-[11px] whitespace-nowrap">{item.label}</Typography>
                      <Typography className="text-[11px] text-right font-medium">{item.value}</Typography>
                    </Box>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Paper>

          <Box className="flex justify-center mt-6">
            <Typography 
              className="text-[#9CA3AF] text-[11px] underline cursor-pointer"
              onClick={() => setStep(1)}
            >
              다른 구간도 분석해 보기
            </Typography>
          </Box>
        </Box>
      )}
      </Box>
    </Container>
  );
}
