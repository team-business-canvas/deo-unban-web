"use client";

import { useState } from "react";
import { Container, Box } from "@mui/material";
import { TransportType, Agreements, AnalysisResult, ContactInfo } from "@/types";
import Stepper from "@/components/Stepper";
import Step1 from "@/components/step1/Step1";
import Step2 from "@/components/step2/Step2";
import Step3 from "@/components/step3/Step3";

export default function Home() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [transportType, setTransportType] = useState<TransportType>("regular");
  const [selectedDays, setSelectedDays] = useState<string[]>(["월"]);
  const [vehicleType, setVehicleType] = useState("cargo");
  const [weight, setWeight] = useState("2.5톤");

  const [budget, setBudget] = useState("");
  const [customBudget, setCustomBudget] = useState("");
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    name: "",
    company: "",
    department: "",
    phone: "",
    email: "",
  });
  const [agreements, setAgreements] = useState<Agreements>({
    all: false,
    privacy: false,
    marketing: false,
  });

  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleContactChange = (field: keyof ContactInfo, value: string) => {
    setContactInfo((prev) => ({ ...prev, [field]: value }));
  };

  const handleAgreement = (type: keyof Agreements) => {
    if (type === "all") {
      const newValue = !agreements.all;
      setAgreements({ all: newValue, privacy: newValue, marketing: newValue });
    } else {
      const newAgreements = { ...agreements, [type]: !agreements[type] };
      newAgreements.all = newAgreements.privacy && newAgreements.marketing;
      setAgreements(newAgreements);
    }
  };

  const handleStartAnalysis = async () => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setAnalysisResult({
        optimalMonthlyFare: 511000,
        annualTotal: 6132000,
      });
      setStep(3);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container sx={{ width: "670px", maxWidth: "670px", mx: "auto", px: 0, py: 4, bgcolor: "transparent", minHeight: "100vh" }}>
      <Stepper step={step} />
      <Box sx={{ bgcolor: step === 3 ? "transparent" : "#fff", p: step === 3 ? 0 : 3, borderRadius: 4 }}>
        {step === 1 && (
          <Step1
            transportType={transportType}
            selectedDays={selectedDays}
            vehicleType={vehicleType}
            weight={weight}
            onTransportTypeChange={setTransportType}
            onToggleDay={toggleDay}
            onVehicleChange={setVehicleType}
            onWeightChange={setWeight}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <Step2
            budget={budget}
            customBudget={customBudget}
            contactInfo={contactInfo}
            agreements={agreements}
            loading={loading}
            onBudgetSelect={setBudget}
            onCustomBudgetChange={setCustomBudget}
            onContactChange={handleContactChange}
            onAgreementChange={handleAgreement}
            onSubmit={handleStartAnalysis}
          />
        )}
        {step === 3 && analysisResult && (
          <Step3
            budget={budget}
            customBudget={customBudget}
            analysisResult={analysisResult}
            contactInfo={contactInfo}
            transportType={transportType}
            vehicleType={vehicleType}
            weight={weight}
            selectedDays={selectedDays}
            onRestart={() => setStep(1)}
          />
        )}
      </Box>
    </Container>
  );
}
