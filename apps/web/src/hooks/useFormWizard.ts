import { useState } from "react";
import { TransportType, Agreements, AnalysisResult, ContactInfo, VehicleId } from "@/types";
import {
  VEHICLE_WEIGHT_RULES,
  ANALYSIS_BRIDGE_DURATION_MS,
  MOCK_OPTIMAL_MONTHLY_FARE,
  MOCK_ANNUAL_TOTAL,
} from "@/constants";

export function useFormWizard() {
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [transportType, setTransportType] = useState<TransportType>("regular");
  const [selectedDays, setSelectedDays] = useState<string[]>(["월"]);
  const [vehicleType, setVehicleType] = useState<VehicleId>("cargo");
  const [weight, setWeight] = useState("1톤");
  const [firstShipmentMonth, setFirstShipmentMonth] = useState(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    return `${year}-${String(month).padStart(2, "0")}`;
  });

  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");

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
      await new Promise((resolve) => setTimeout(resolve, ANALYSIS_BRIDGE_DURATION_MS));
      setAnalysisResult({
        optimalMonthlyFare: MOCK_OPTIMAL_MONTHLY_FARE,
        annualTotal: MOCK_ANNUAL_TOTAL,
      });
      setStep(3);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStep1Next = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setStep(2);
    }, ANALYSIS_BRIDGE_DURATION_MS);
  };

  const handleVehicleChange = (newVehicleId: VehicleId) => {
    setVehicleType(newVehicleId);
    const validWeights = VEHICLE_WEIGHT_RULES[newVehicleId];
    if (validWeights && !validWeights.includes(weight)) {
      setWeight(validWeights[0]);
    }
  };

  const handleBudgetUpdate = (b: string, c: string) => {
    setBudget(b);
    setCustomBudget(c);
  };

  const resetStep1 = () => {
    setTransportType("regular");
    setSelectedDays(["월"]);
    setVehicleType("cargo");
    setWeight("1톤");
    const now = new Date();
    setFirstShipmentMonth(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`);
    setDeparture("");
    setDestination("");
    setStep(1);
  };

  return {
    // State
    step,
    isAnalyzing,
    loading,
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
    // Setters
    setTransportType,
    setWeight,
    setFirstShipmentMonth,
    setDeparture,
    setDestination,
    setBudget,
    setCustomBudget,
    // Handlers
    toggleDay,
    handleContactChange,
    handleAgreement,
    handleStartAnalysis,
    handleStep1Next,
    handleVehicleChange,
    handleBudgetUpdate,
    setStep,
    resetStep1,
  };
}
