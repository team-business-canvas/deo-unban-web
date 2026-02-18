import { useState, useEffect } from "react";
import { getVisitorId } from "@/utils/recatch";
import { TransportType, Agreements, AnalysisResult, ContactInfo, VehicleId, UnbanCarType, UnbanCarTon } from "@/types";
import { calculateUnbanFare } from "@/utils/unbanCalculator";
import { getBudgetValue } from "@/utils";
import {
  VEHICLE_WEIGHT_RULES,
  ANALYSIS_BRIDGE_DURATION_MS,
  MOCK_OPTIMAL_MONTHLY_FARE,
  MOCK_ANNUAL_TOTAL,
} from "@/constants";

const mapVehicleTypeToUnban = (id: VehicleId): UnbanCarType => {
  switch (id) {
    case "cargo": return UnbanCarType.CARGO;
    case "wingbody": return UnbanCarType.WING_BODY;
    case "top": return UnbanCarType.TOP;
    case "wingbody-cargo": return UnbanCarType.WING_BODY_CARGO;
    case "trailer": return UnbanCarType.TRAILER;
    case "damas": return UnbanCarType.DARMAS;
    case "labo": return UnbanCarType.LABOR;
    default: return UnbanCarType.CARGO;
  }
};

const mapWeightToUnban = (weight: string): UnbanCarTon => {
  switch (weight) {
    case "0.3톤": return UnbanCarTon.TON0_3;
    case "0.5톤": return UnbanCarTon.TON0_5;
    case "1톤": return UnbanCarTon.TON1_0;
    case "1.4톤": return UnbanCarTon.TON1_4;
    case "2.5톤": return UnbanCarTon.TON2_5;
    case "3.5톤": return UnbanCarTon.TON3_5;
    case "5톤": return UnbanCarTon.TON5_0;
    case "5톤축": return UnbanCarTon.TON5_0_PLUS;
    case "11톤": return UnbanCarTon.TON11_0;
    case "18톤": return UnbanCarTon.TON18_0;
    case "25톤": return UnbanCarTon.TON25_0;
    default: return UnbanCarTon.TON1_0;
  }
};

export function useFormWizard() {
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [trackingId, setTrackingId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string | null>(null);

  const [transportType, setTransportType] = useState<TransportType>("regular");
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [vehicleType, setVehicleType] = useState<VehicleId | null>(null);
  const [weight, setWeight] = useState("");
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

  useEffect(() => {
    if (!trackingId) {
      setTrackingId(crypto.randomUUID());
    }
  }, [trackingId]);

  useEffect(() => {
    if (!visitorId) {
      getVisitorId().then(setVisitorId).catch(console.error);
    }
  }, [visitorId]);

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
        if (!vehicleType) throw new Error("Vehicle type not selected");
        
        // Use a default tracking ID if null (shouldn't happen due to useEffect, but for safety)
        const currentTrackingId = trackingId || crypto.randomUUID();

        // Calculate average freight
        const averageFreight = getBudgetValue(budget, customBudget);

        await new Promise((resolve) => setTimeout(resolve, ANALYSIS_BRIDGE_DURATION_MS));

        const response = await calculateUnbanFare({
            trackingId: currentTrackingId,
            userInfo: {
                userName: contactInfo.name || "고객",
                businessName: contactInfo.company || "미입력",
                phoneNumber: contactInfo.phone || "010-0000-0000",
                email: contactInfo.email || "no-email@example.com",
                isMarketingTermsAgreed: agreements.marketing
            },
            freightCalculation: {
                carType: mapVehicleTypeToUnban(vehicleType),
                carTon: mapWeightToUnban(weight),
                fromAddress: departure,
                toAddress: destination,
            },
            description: {
                orderType: transportType === "regular" ? "정기" : "비정기",
                orderMonth: parseInt(firstShipmentMonth.split("-")[1], 10).toString(),
                weekday: selectedDays.join(","),
                averageFreightType: "월간",
                averageFreight: averageFreight > 0 ? averageFreight : 0
            }
        });

        if (response.result && response.result.freightCalculation) {
            const { distanceKm, spendTimeSecond, recommendPrice, minPrice, maxPrice } = response.result.freightCalculation;
            
            // Calculate frequency
            let annualTrips = 0;
            if (transportType === "regular") {
                annualTrips = selectedDays.length * 52; // Weeks per year
            } else {
                // Irregular: assume 1 per month? Or 0?
                // Step 1 doesn't have frequency input for Irregular.
                // Assuming minimal: 1 trip per year or month?
                // Let's assume 1 per month (12/year) as a placeholder for "irregular but frequent enough to use calculator".
                annualTrips = 12; 
            }

            const annualTotal = recommendPrice * annualTrips;
            const monthlyTotal = Math.round(annualTotal / 12);

            setAnalysisResult({
                optimalMonthlyFare: monthlyTotal,
                annualTotal: annualTotal,
                unitPrice: recommendPrice,
                minPrice: minPrice,
                maxPrice: maxPrice,
                distanceKm: distanceKm,
                durationMinutes: Math.round(Number(spendTimeSecond) / 60)
            });
        }
       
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
    setWeight("");
  };

  const handleBudgetUpdate = (b: string, c: string) => {
    setBudget(b);
    setCustomBudget(c);
  };

  const resetStep1 = () => {
    setTransportType("regular");
    setSelectedDays([]);
    setVehicleType(null);
    setWeight("");
    const now = new Date();
    setFirstShipmentMonth(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`);
    setDeparture("");
    setDestination("");
    setStep(1);
    // trackingId intentionally not reset
  };

  return {
    // State
    step,
    isAnalyzing,
    loading,
    trackingId,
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
