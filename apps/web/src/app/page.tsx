"use client";

import { Container, Box } from "@mui/material";
import { useEffect } from "react";
import Stepper from "@/components/Stepper";
import Step1 from "@/components/step1/Step1";
import Step2 from "@/components/step2/Step2";
import Step3 from "@/components/step3/Step3";
import AnalysisBridge from "@/components/step1/AnalysisBridge";
import { useFormWizard } from "@/hooks/useFormWizard";
import { CONTAINER_WIDTH_DEFAULT, CONTAINER_WIDTH_RESULTS } from "@/constants";

export default function Home() {
  const {
    step,
    isAnalyzing,
    loading,
    visitorId,
    transportType,
    selectedDays,
    vehicleType,
    weight,
    firstShipmentMonth,
    departure,
    destination,
    budget,
    customBudget,
    contactInfo,
    agreements,
    analysisResult,
    setTransportType,
    setWeight,
    setFirstShipmentMonth,
    setDeparture,
    setDestination,
    setBudget,
    setCustomBudget,
    toggleDay,
    handleContactChange,
    handleAgreement,
    handleStartAnalysis,
    handleStep1Next,
    handleVehicleChange,
    handleBudgetUpdate,
    setStep,
    resetStep1,
  } = useFormWizard();
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const containerWidth = step === 3 ? CONTAINER_WIDTH_RESULTS : CONTAINER_WIDTH_DEFAULT;

  return (
    <Container disableGutters sx={{
      width: containerWidth,
      maxWidth: containerWidth,
      mx: "auto",
      py: 4,
      bgcolor: "transparent",
      minHeight: "100vh",
      display: isAnalyzing ? 'flex' : 'block',
      flexDirection: 'column',
      justifyContent: isAnalyzing ? 'center' : 'flex-start',
      alignItems: 'center'
    }}>
      {!isAnalyzing && (
        <Box sx={{ width: CONTAINER_WIDTH_DEFAULT, mx: "auto" }}>
          <Stepper step={step} />
        </Box>
      )}
      <Box sx={{ width: '100%', bgcolor: (step === 3 || isAnalyzing) ? "transparent" : "#fff", py: (step === 3 || isAnalyzing) ? 0 : 3, px: 0, borderRadius: 4 }}>
        {isAnalyzing && <AnalysisBridge />}
        {!isAnalyzing && step === 1 && (
          <Step1
            transportType={transportType}
            selectedDays={selectedDays}
            vehicleType={vehicleType}
            weight={weight}
            firstShipmentMonth={firstShipmentMonth}
            departure={departure}
            destination={destination}
            onTransportTypeChange={setTransportType}
            onToggleDay={toggleDay}
            onVehicleChange={handleVehicleChange}
            onWeightChange={setWeight}
            onFirstShipmentMonthChange={setFirstShipmentMonth}
            onDepartureChange={setDeparture}
            onDestinationChange={setDestination}
            onNext={handleStep1Next}
          />
        )}
        {!isAnalyzing && step === 2 && (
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
        {!isAnalyzing && step === 3 && analysisResult && (
          <Step3
            budget={budget}
            customBudget={customBudget}
            analysisResult={analysisResult}
            contactInfo={contactInfo}
            transportType={transportType}
            vehicleType={vehicleType}
            weight={weight}
            selectedDays={selectedDays}
            onRestart={resetStep1}
            onBudgetUpdate={handleBudgetUpdate}
            departure={departure}
            destination={destination}
            visitorId={visitorId}
            marketingConsent={agreements.marketing}
            firstShipmentMonth={firstShipmentMonth}
          />
        )}
      </Box>
    </Container>
  );
}
