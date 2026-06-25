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
  additionalFeesTotal: number; // Idinagdag para mag-match sa ipinapasa ng AddFee
}

function App() {
  // 1. DYNAMIC INITIALIZATION: Babasahin agad ang localStorage bago pa mag-render ang app
  const [academicInfo, setAcademicInfo] = useState<AcademicDetalis[]>(() => {
    const localData = localStorage.getItem("savedTuitionEstimates");
    if (localData) {
      try {
        const parsed = JSON.parse(localData);
        // Kung naka-save gamit ang wrapper na may .records
        if (parsed.records) return parsed.records;
        // Kung purong array naman ang laman
        if (Array.isArray(parsed)) return parsed;
      } catch (error) {
        console.error("Error reading initial local storage structure:", error);
      }
    }
    return []; // Babalik sa empty array kapag walang nakitang save file
  });

  // 2. AUTO-SAVE EFFECT: Sa tuwing may nadaragdag na bagong fee gamit ang setAcademicInfo,
  // awtomatiko itong ia-update at isusulat sa localStorage para laging up-to-date!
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
