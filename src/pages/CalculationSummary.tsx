import {
  ChartNoAxesCombined,
  GraduationCap,
  Info,
  Download,
  Printer,
  Plus,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Ibinabalik sa lumang spelling para mag-match sa parent state mo
interface AcademicDetails {
  id: number;
  course: string;
  adcemicYear: string; // Ibinaba sa orihinal mong spelling
  yearLevel: string;
  numberUnits: number;
  tutionFee: number; // Ibinaba sa orihinal mong spelling para mawala ang NaN
  additionalFeesTotal: number;
}

interface CalculationSummaryProps {
  academicInfo: AcademicDetails[];
  additionalFeesTotal?: number;
}

const CalculationSummary = ({
  academicInfo: propsAcademicInfo,
  additionalFeesTotal = 0,
}: CalculationSummaryProps) => {
  const navigate = useNavigate();
  const [isNavigating, setIsNavigating] = useState(false);
  const [academicInfo, setAcademicInfo] =
    useState<AcademicDetails[]>(propsAcademicInfo);

  // Synchronize state pag nag-load o nag-refresh
  useEffect(() => {
    if (propsAcademicInfo && propsAcademicInfo.length > 0) {
      setAcademicInfo(propsAcademicInfo);
    } else {
      const localData = localStorage.getItem("savedTuitionEstimates");
      if (localData) {
        try {
          const parsed = JSON.parse(localData);
          if (parsed.records) {
            setAcademicInfo(parsed.records);
          }
        } catch (error) {
          console.error("Error loading cached records:", error);
        }
      }
    }
  }, [propsAcademicInfo]);

  // ====== COMPUTATIONS (Gumagamit na ulit ng tutionFee para may value) ======
  const totalTuitionFee = academicInfo.reduce(
    (sum, item) => sum + item.numberUnits * item.tutionFee,
    0,
  );

  const totalItemAdditionalFees = academicInfo.reduce(
    (sum, item) => sum + (item.additionalFeesTotal || 0),
    0,
  );

  const finalAdditionalFeesSum = totalItemAdditionalFees + additionalFeesTotal;
  const grandTotal = totalTuitionFee + finalAdditionalFeesSum;

  const tuitionPercentage =
    grandTotal > 0 ? (totalTuitionFee / grandTotal) * 100 : 100;

  const chartGradient =
    grandTotal === 0
      ? "conic-gradient(#e5e7eb 0% 100%)"
      : `conic-gradient(#001f3f 0% ${tuitionPercentage}%, #d4af37 ${tuitionPercentage}% 100%)`;

  // ====== HANDLERS ======
  const handlePrint = () => {
    window.print();
  };

  const handleSaveToLocalStorage = () => {
    if (academicInfo.length === 0) {
      alert("Walang data na pwedeng i-save!");
      return;
    }

    try {
      const dataToSave = {
        savedAt: new Date().toLocaleString(),
        records: academicInfo,
        grandTotal: grandTotal,
      };
      localStorage.setItem("savedTuitionEstimates", JSON.stringify(dataToSave));
      alert(
        "Success! Naitabi nang ligtas ang iyong calculation data sa browser.",
      );
    } catch (error) {
      console.error("Local Storage Save Error:", error);
      alert("May nagpakitang problema sa pag-save ng data.");
    }
  };

  return (
    <>
      <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 py-4 md:py-8 bg-gray-50 min-h-screen flex flex-col gap-4 md:gap-6 font-sans print:bg-white print:py-0 print:px-0">
        {/* ======= HEADER SECTION ======= */}
        <header className="flex items-center justify-between w-full pb-1">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-9 h-9 md:w-12 md:h-12 bg-[#001f3f] text-white rounded-full flex items-center justify-center shadow-md shrink-0">
              <ChartNoAxesCombined className="w-4 h-4 md:w-6 md:h-6" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base md:text-xl font-bold text-gray-800 font-montserrat leading-tight">
                Calculation Summary
              </h2>
              <p className="text-[10px] sm:text-[11px] md:text-xs text-gray-400 mt-0.5">
                Here is the breakdown of your tuition.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setIsNavigating(true);
              setTimeout(() => {
                setIsNavigating(false);
                navigate("/addFees");
              }, 1200);
            }}
            disabled={isNavigating}
            className="flex items-center gap-1 sm:gap-1.5 bg-[#001f3f] hover:bg-[#002f5f] active:scale-95 text-white text-xs font-bold px-3 sm:px-4 py-2 rounded-xl shadow-md transition-all cursor-pointer shrink-0 uppercase font-montserrat tracking-wide print:hidden"
          >
            {isNavigating ? (
              <>
                <svg
                  className="animate-spin h-3.5 w-3.5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span className="hidden xs:inline sm:inline">Loading...</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 text-white" />
                <span className="hidden xs:inline sm:inline">Add Fee</span>
              </>
            )}
          </button>
        </header>

        {/* ======= MAIN CONTENT GRID ======= */}
        <main className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 w-full items-start print:grid-cols-2 print:gap-4">
          {/* ================= KALIWANG COLUMN ================= */}
          <div className="flex flex-col gap-4 w-full">
            {/* 1. BLUE CARD (TOTAL ESTIMATED FEES) */}
            <div className="relative bg-[#001f3f] p-4 sm:p-5 md:p-6 rounded-2xl shadow-lg text-white overflow-hidden w-full print:shadow-none print:border print:border-gray-200">
              <div className="flex justify-between items-center relative z-10">
                <div>
                  <p className="text-[11px] sm:text-xs md:text-sm font-medium text-gray-300 print:text-gray-500">
                    Total Estimated Fees
                  </p>
                  <h3 className="text-xl sm:text-2xl md:text-4xl font-extrabold mt-1 font-montserrat tracking-wide print:text-[#001f3f]">
                    ₱{" "}
                    {grandTotal.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </h3>
                </div>
                <GraduationCap className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 text-white/10 shrink-0 print:text-[#001f3f]/10" />
              </div>
              <div className="mt-3 md:mt-6 pt-2.5 border-t border-white/10 text-[10px] sm:text-[11px] md:text-xs text-gray-300 print:text-gray-400 print:border-gray-100">
                <span>All amounts are formatted in PHP</span>
              </div>
            </div>

            {/* 2. WHITE CARD: BREAKDOWN LIST */}
            <div className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col w-full print:shadow-none print:p-2">
              <div className="w-full">
                <div className="flex justify-between items-center text-[10px] sm:text-[11px] md:text-xs font-bold text-gray-400 tracking-wider pb-2 border-b border-gray-100 uppercase">
                  <span>Breakdown</span>
                  <span>Amount</span>
                </div>

                <div className="flex flex-col mt-2 divide-y divide-gray-50">
                  {academicInfo.length === 0 ? (
                    <p className="text-xs text-gray-400 text-center py-4">
                      No records found.
                    </p>
                  ) : (
                    academicInfo.map((m) => (
                      <div
                        key={m.id}
                        className="flex justify-between items-center py-3 text-xs sm:text-sm text-gray-600 hover:bg-gray-50/50 px-1 rounded-lg transition-colors"
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="font-semibold text-gray-800 font-montserrat">
                            {m.course}
                          </span>
                          <span className="text-[11px] text-gray-400">
                            Year {m.yearLevel} • {m.numberUnits} units
                            {m.additionalFeesTotal > 0 &&
                              ` (+₱${m.additionalFeesTotal.toLocaleString()} extra)`}
                          </span>
                        </div>
                        <span className="font-bold text-[#001f3f] font-mono">
                          ₱{" "}
                          {(
                            m.numberUnits * m.tutionFee +
                            (m.additionalFeesTotal || 0)
                          ).toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100 text-xs md:text-sm font-bold text-[#001f3f]">
                <span>Total Tuition Base</span>
                <span className="shrink-0 font-mono">
                  ₱{" "}
                  {totalTuitionFee.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* ================= KANANG COLUMN ================= */}
          <div className="flex flex-col gap-4 w-full">
            {/* 3. DYNAMIC PIE / DONUT CHART CARD */}
            <div className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col w-full print:shadow-none print:p-2">
              <h4 className="text-xs md:text-sm font-bold text-gray-700 mb-4 tracking-wide font-montserrat">
                Fee Distribution
              </h4>
              <div className="flex flex-col sm:flex-row items-center gap-6 justify-center sm:justify-between w-full print:flex-row print:gap-4">
                <div
                  className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full flex items-center justify-center shrink-0 shadow-sm transition-all duration-500 print:w-28 print:h-28"
                  style={{
                    background: chartGradient,
                    WebkitPrintColorAdjust: "exact",
                    printColorAdjust: "exact",
                  }}
                >
                  <div className="w-20 h-20 sm:w-22 sm:h-22 md:w-26 md:h-26 bg-white rounded-full flex flex-col items-center justify-center shadow-inner print:w-20 print:h-20">
                    <span className="text-[11px] sm:text-xs md:text-sm font-extrabold text-gray-800 font-mono">
                      ₱{" "}
                      {grandTotal.toLocaleString(undefined, {
                        maximumFractionDigits: 0,
                      })}
                    </span>
                    <span className="text-[8px] sm:text-[9px] md:text-[10px] text-gray-400 font-medium tracking-wider uppercase">
                      Grand Total
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 w-full sm:w-auto flex-1 sm:pl-2">
                  <div className="flex items-center justify-between text-xs border-b border-gray-50 pb-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full bg-[#001f3f]"
                        style={{
                          WebkitPrintColorAdjust: "exact",
                          printColorAdjust: "exact",
                        }}
                      />
                      <span className="text-gray-500 font-medium">
                        Tuition Base
                      </span>
                    </div>
                    <span className="font-bold text-gray-700 font-mono">
                      ₱{" "}
                      {totalTuitionFee.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full bg-[#d4af37]"
                        style={{
                          WebkitPrintColorAdjust: "exact",
                          printColorAdjust: "exact",
                        }}
                      />
                      <span className="text-gray-500 font-medium">
                        Additional Fees
                      </span>
                    </div>
                    <span className="font-bold text-gray-700 font-mono">
                      ₱{" "}
                      {finalAdditionalFeesSum.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. NOTE CARD */}
            <div className="bg-blue-50/50 border border-blue-100 p-3 sm:p-4 rounded-xl flex gap-2 sm:gap-3 w-full print:bg-gray-50 print:border-gray-200">
              <Info className="w-4 h-4 text-blue-600 mt-0.5 shrink-0 print:text-gray-500" />
              <div className="text-[10px] sm:text-[11px] md:text-xs text-blue-800 leading-relaxed print:text-gray-600">
                <span className="font-bold block mb-0.5">Note</span>
                This is an estimate only. Final amount may vary based on school
                policies.
              </div>
            </div>

            {/* 5. ACTION BUTTONS (ITINAGO SA PRINT LAYOUT) */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 w-full print:hidden">
              <button
                type="button"
                onClick={handleSaveToLocalStorage}
                className="flex items-center justify-center gap-1.5 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-[11px] sm:text-xs md:text-sm font-semibold py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer active:scale-99"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Data</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="flex items-center justify-center gap-1.5 bg-[#001f3f] hover:bg-[#002f5f] text-white text-[11px] sm:text-xs md:text-sm font-semibold py-2.5 rounded-xl shadow-md transition-colors cursor-pointer active:scale-99"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / PDF</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default CalculationSummary;
