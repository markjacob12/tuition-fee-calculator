import { Routes, Route } from "react-router-dom";
import CalculationSummary from "./pages/CalculationSummary";
import AddFee from "./pages/AddFee";
import { useState, useEffect } from "react";

export interface AcademicDetalis {
  id: number;
  course: string;
  adcemicYear: string;
  yearLevel: string;
  numberUnits: number;
  tutionFee: number;
  additionalFeesTotal: number;
}

function App() {
  const [academicInfo, setAcademicInfo] = useState<AcademicDetalis[]>(() => {
    const localData = localStorage.getItem("savedTuitionEstimates");
    if (localData) {
      try {
        const parsed = JSON.parse(localData);

        if (parsed.records) return parsed.records;

        if (Array.isArray(parsed)) return parsed;
      } catch (error) {
        console.error("Error reading initial local storage structure:", error);
      }
    }
    return [];
  });

  useEffect(() => {
    const dataToSave = {
      savedAt: new Date().toLocaleString(),
      records: academicInfo,
    };
    localStorage.setItem("savedTuitionEstimates", JSON.stringify(dataToSave));
  }, [academicInfo]);

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<CalculationSummary academicInfo={academicInfo} />}
        />

        {/* Ipapasa ang tagapagbago ng state kay AddFee */}
        <Route
          path="/addFees"
          element={<AddFee setAcademicInfo={setAcademicInfo} />}
        />
      </Routes>
    </>
  );
}

export default App;
