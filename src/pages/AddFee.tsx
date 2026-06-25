import {
  BookOpen,
  Calendar,
  GraduationCap,
  Hash,
  Coins,
  Plus,
  Calculator,
  RotateCcw,
  ChevronUp,
  Trash2,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface AcademicDetalis {
  id: number;
  course: string;
  adcemicYear: string;
  yearLevel: string;
  numberUnits: number;
  tutionFee: number;
  additionalFeesTotal: number;
}

interface AcademicFormInput {
  course: string;
  adcemicYear: string;
  yearLevel: string;
  numberUnits: string;
  tutionFee: string;
}

interface AdditionalFee {
  id: string;
  label: string;
  amount: string;
}

interface Props {
  setAcademicInfo: React.Dispatch<React.SetStateAction<AcademicDetalis[]>>;
  setAdditionalFeesTotal?: React.Dispatch<React.SetStateAction<number>>;
}

const AddFee = ({ setAcademicInfo, setAdditionalFeesTotal }: Props) => {
  const navigate = useNavigate();
  const [additionalFee, setAdditionalFee] = useState<AdditionalFee[]>([
    { id: "1", label: "Registration Fee", amount: "" },
    { id: "2", label: "Laboratory Fee", amount: "" },
  ]);
  const [academicInputDetalis, setAcademicInputDetalis] =
    useState<AcademicFormInput>({
      course: "",
      adcemicYear: "",
      yearLevel: "",
      numberUnits: "",
      tutionFee: "",
    });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    e.preventDefault();
    const { name, value } = e.target;
    setAcademicInputDetalis((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !academicInputDetalis.course ||
      !academicInputDetalis.adcemicYear ||
      !academicInputDetalis.yearLevel ||
      !academicInputDetalis.numberUnits ||
      !academicInputDetalis.tutionFee
    )
      return;

    const calculatedAdditionalTotal = additionalFee.reduce((sum, item) => {
      const parsedAmount = parseFloat(item.amount);
      return sum + (isNaN(parsedAmount) ? 0 : parsedAmount);
    }, 0);

    const newAcademicInfo: AcademicDetalis = {
      id: Date.now(),
      course: academicInputDetalis.course,
      adcemicYear: academicInputDetalis.adcemicYear,
      yearLevel: academicInputDetalis.yearLevel,
      numberUnits: Number(academicInputDetalis.numberUnits),
      tutionFee: Number(academicInputDetalis.tutionFee),
      additionalFeesTotal: calculatedAdditionalTotal,
    };

    if (setAdditionalFeesTotal) {
      setAdditionalFeesTotal(calculatedAdditionalTotal);
    }

    setAcademicInfo((prev) => [...prev, newAcademicInfo]);
    navigate("/");

    setAcademicInputDetalis({
      course: "",
      adcemicYear: "",
      yearLevel: "",
      numberUnits: "",
      tutionFee: "",
    });
  };

  const handleAddRow = () => {
    const newFee: AdditionalFee = {
      id: Date.now().toString(),
      label: "",
      amount: "",
    };
    setAdditionalFee((prev) => [...prev, newFee]);
  };

  const handleAdditionalFeeChange = (
    id: string,
    field: "label" | "amount",
    value: string,
  ) => {
    setAdditionalFee((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const handleDeleteRow = (id: string) => {
    setAdditionalFee((prev) => prev.filter((iteam) => iteam.id !== id));
  };

  const handleReset = () => {
    setAcademicInputDetalis({
      course: "",
      adcemicYear: "",
      yearLevel: "",
      numberUnits: "",
      tutionFee: "",
    });
    setAdditionalFee([
      { id: "1", label: "Registration Fee", amount: "" },
      { id: "2", label: "Laboratory Fee", amount: "" },
    ]);
  };

  return (
    // BINAGO: Ginawang max-w-full sa mobile at max-w-4xl sa malalaking screen para swabe ang spacing
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-white rounded-2xl shadow-sm border border-gray-100 font-sans">
      {/* ======= HEADER SECTION ======= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4 mb-6">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="p-2 text-gray-500 hover:text-[#001f3f] hover:bg-gray-50 rounded-xl transition-all cursor-pointer border border-gray-200 active:scale-95 shadow-xs shrink-0"
            title="Back to Summary"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="p-2.5 sm:p-3 bg-[#001f3f] text-white rounded-xl shadow-md shrink-0">
            <Calculator className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>

          <div>
            <h2 className="text-base sm:text-lg font-bold text-gray-800 font-montserrat leading-tight">
              Enter Details
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Provide the information below to calculate the estimated tuition
              fees.
            </p>
          </div>
        </div>
      </div>

      {/* ======= MAIN FORM ======= */}
      <form onSubmit={handleSubmit}>
        {/* BINAGO: grid-cols-1 sa mobile, md:grid-cols-2 sa desktop para hindi siksikan */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* ================= LEFT COLUMN: PRIMARY DETAILS ================= */}
          <div className="flex flex-col gap-4 w-full">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-600 tracking-wide">
                Select Program / Course
              </label>
              <div className="relative flex items-center">
                <BookOpen className="absolute left-3 w-4 h-4 text-gray-400" />
                <select
                  name="course"
                  onChange={handleChange}
                  value={academicInputDetalis.course}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#001f3f] focus:border-transparent transition-all cursor-pointer appearance-none"
                >
                  <option value="" disabled hidden>
                    Select a course...
                  </option>
                  <optgroup label="Technology at Computers">
                    <option value="BSIT">BS Information Technology</option>
                    <option value="BSCS">BS Computer Science</option>
                    <option value="BSIS">BS Information Systems</option>
                    <option value="BSCoE">BS Computer Engineering</option>
                  </optgroup>
                  <optgroup label="Engineering">
                    <option value="BSCE">BS Civil Engineering</option>
                    <option value="BSME">BS Mechanical Engineering</option>
                    <option value="BSEE">BS Electrical Engineering</option>
                  </optgroup>
                </select>
                <div className="absolute right-3 pointer-events-none text-gray-400">
                  <ChevronUp className="w-4 h-4 rotate-180" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-600 tracking-wide">
                Academic Year
              </label>
              <div className="relative flex items-center">
                <Calendar className="absolute left-3 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type="text"
                  name="adcemicYear"
                  onChange={handleChange}
                  value={academicInputDetalis.adcemicYear}
                  placeholder="e.g., 2025-2026"
                  className="w-full pl-10 pr-10 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#001f3f] focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-600 tracking-wide">
                Year / Level
              </label>
              <div className="relative flex items-center">
                <GraduationCap className="absolute left-3 w-4 h-4 text-gray-400" />
                <select
                  name="yearLevel"
                  onChange={handleChange}
                  value={academicInputDetalis.yearLevel}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#001f3f] focus:border-transparent transition-all cursor-pointer appearance-none"
                >
                  <option value="" disabled hidden>
                    Select year level...
                  </option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
                <div className="absolute right-3 pointer-events-none text-gray-400">
                  <ChevronUp className="w-4 h-4 rotate-180" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-600 tracking-wide">
                Number of Units
              </label>
              <div className="relative flex items-center">
                <Hash className="absolute left-3 w-4 h-4 text-gray-400" />
                <input
                  name="numberUnits"
                  type="number"
                  onChange={handleChange}
                  value={academicInputDetalis.numberUnits}
                  placeholder="Enter number of units"
                  className="w-full pl-10 pr-14 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#001f3f] focus:border-transparent transition-all"
                />
                <span className="absolute right-3 text-xs font-semibold text-gray-400 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
                  units
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-600 tracking-wide">
                Tuition Fee per Unit
              </label>
              <div className="relative flex items-center">
                <Coins className="absolute left-3 w-4 h-4 text-gray-400" />
                <input
                  name="tutionFee"
                  type="text"
                  onChange={handleChange}
                  value={academicInputDetalis.tutionFee}
                  placeholder="₱ 0.00"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#001f3f] focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: ADDITIONAL FEES ================= */}
          <div className="bg-gray-50/60 border border-gray-100/80 rounded-2xl p-4 w-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-[#001f3f] tracking-wide font-montserrat">
                  Additional Fees
                </span>
                <ChevronUp className="w-4 h-4 text-[#001f3f]" />
              </div>

              {/* BINAGO: Inayos ang list scrollbar space */}
              <div className="flex flex-col gap-3 max-h-72 overflow-y-auto pr-1">
                {additionalFee.map((fee) => (
                  <div
                    key={fee.id}
                    // BINAGO: Pinag-asawa ang gap at content layout para hindi magkabuhol sa mobile
                    className="flex items-center justify-between gap-2 sm:gap-4 group"
                  >
                    <div className="flex-1 flex items-center gap-1 sm:gap-2 min-w-0">
                      {!["1", "2"].includes(fee.id) && (
                        <button
                          type="button"
                          onClick={() => handleDeleteRow(fee.id)}
                          className="p-1 text-gray-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {["1", "2"].includes(fee.id) ? (
                        // BINAGO: Pl-6 imbes na pl-7 para mas siksik pero malinis tingnan kapag maliit ang screen
                        <span className="text-xs font-medium text-gray-600 pl-6 truncate">
                          {fee.label}
                        </span>
                      ) : (
                        <input
                          type="text"
                          placeholder="Fee name..."
                          value={fee.label}
                          onChange={(e) =>
                            handleAdditionalFeeChange(
                              fee.id,
                              "label",
                              e.target.value,
                            )
                          }
                          className="w-full px-2 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#001f3f] min-w-0"
                        />
                      )}
                    </div>

                    {/* BINAGO: Ginawang dynamic ang width (`w-28 xs:w-36 sm:w-44`) para sumunod sa screen size */}
                    <div className="relative w-28 sm:w-44 shrink-0">
                      <span className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                        ₱
                      </span>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={fee.amount}
                        onChange={(e) =>
                          handleAdditionalFeeChange(
                            fee.id,
                            "amount",
                            e.target.value,
                          )
                        }
                        className="w-full pl-5 sm:pl-7 pr-2 sm:pr-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-right text-gray-700 focus:outline-none focus:ring-1.5 focus:ring-[#001f3f] focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleAddRow}
              type="button"
              className="w-full mt-4 py-2 bg-white hover:bg-gray-50 border border-dashed border-gray-300 text-xs text-[#001f3f] font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs active:scale-99"
            >
              <Plus className="w-3.5 h-3.5" /> Add Another Fee
            </button>
          </div>
        </div>

        {/* ======= FOOTER BUTTONS ======= */}
        {/* BINAGO: `flex-col` muna para magka-patong ang mahahabang button sa mobile, `md:flex-row-reverse` naman kapag malaki na ang screen */}
        <div className="flex flex-col md:flex-row-reverse md:items-center gap-2 mt-6 pt-4 border-t border-gray-50">
          <button
            type="submit"
            className="w-full md:w-56 py-3 bg-[#001f3f] hover:bg-[#002f5f] text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer active:scale-98 flex items-center justify-center gap-2 tracking-wide uppercase font-montserrat"
          >
            <Calculator className="w-4 h-4" /> Calculate Tuition Fees
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="w-full md:w-32 py-2.5 bg-white hover:bg-gray-50 border border-gray-200 text-gray-600 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-99"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddFee;
