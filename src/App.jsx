import React, { useState, useEffect } from "react";

/* ---------- Logic Helpers ---------- */
const times = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
];

function generateCalendar(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= totalDays; i++) days.push(i);
  return days;
}

export default function App() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [currMonth, setCurrMonth] = useState(new Date().getMonth());
  const [currYear, setCurrYear] = useState(new Date().getFullYear());
  const [selectedDay, setSelectedDay] = useState(new Date().getDate());
  const [selectedTime, setSelectedTime] = useState("10:00 AM");
  const [timePeriod, setTimePeriod] = useState("Morning");
  const [isPersonalEmail, setIsPersonalEmail] = useState(false);

  const [details, setDetails] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    size: "1-50 Employees",
    address: "",
    notes: "",
  });

  const filteredTimes = times.filter((t) => {
    if (timePeriod === "Morning") return t.includes("AM");
    return t.includes("PM");
  });

  // Navigation Logic Fix
  const handlePrevMonth = () => {
    if (currMonth === 0) {
      setCurrMonth(11);
      setCurrYear((y) => y - 1);
    } else {
      setCurrMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currMonth === 11) {
      setCurrMonth(0);
      setCurrYear((y) => y + 1);
    } else {
      setCurrMonth((m) => m + 1);
    }
  };

  const isFormValid =
    details.name.trim().length > 0 &&
    details.email.includes("@") &&
    details.phone.trim().length >= 10;

  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz.includes("Asia/Kolkata") || tz.includes("Calcutta")) {
      setDetails((prev) => ({ ...prev, phone: "+91 " }));
    } else {
      setDetails((prev) => ({ ...prev, phone: "+1 " }));
    }
  }, []);

  useEffect(() => {
    const email = details.email.toLowerCase().trim();
    if (email.includes("@")) {
      const parts = email.split("@");
      if (parts[1] && parts[1].includes(".")) {
        const domain = parts[1].split(".")[0];
        const companyName = domain.charAt(0).toUpperCase() + domain.slice(1);
        const personal = [
          "gmail",
          "outlook",
          "hotmail",
          "yahoo",
          "icloud",
          "live",
        ];

        if (personal.includes(domain)) {
          setIsPersonalEmail(true);
        } else {
          setIsPersonalEmail(false);
          if (domain.length > 2) {
            setDetails((prev) => ({ ...prev, company: companyName }));
          }
        }
      }
    } else {
      setIsPersonalEmail(false);
    }
  }, [details.email]);

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const days = generateCalendar(currYear, currMonth);

  const formattedDate = new Date(
    currYear,
    currMonth,
    selectedDay,
  ).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const handleBooking = () => {
    if (!isFormValid) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3);
    }, 1800);
  };

  const autoDetectAddress = (e) => {
    e.preventDefault();
    setDetails((prev) => ({
      ...prev,
      address: "3480 Preston Ridge Rd, Alpharetta, GA 30005",
    }));
  };

  const isPastDay = (day) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(currYear, currMonth, day);
    return checkDate < today;
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] font-sans text-gray-900 flex flex-col">
      <style>{`
        .custom-time-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-time-scrollbar::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 10px; }
        .custom-time-scrollbar::-webkit-scrollbar-thumb:hover { background: #00B259; }
        .calendar-grid-item { aspect-ratio: 1 / 1; }
      `}</style>

      <header className="flex justify-between items-center py-5 px-10 bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 22H7.5L12 13L16.5 22H22L12 2Z" fill="#00B259" />
          </svg>
          <h1 className="text-xl font-bold tracking-tight text-[#0B1221]">
            ABLY<span className="text-[#00B259]">WORKS.COM</span>
          </h1>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-bold text-gray-600">
          {["Home", "Features", "Pricing", "FAQs", "Contact Us"].map((item) => (
            <span
              key={item}
              className="hover:text-[#00B259] cursor-pointer transition-colors"
            >
              {item}
            </span>
          ))}
        </nav>
        <button className="px-5 py-2.5 rounded-md bg-[#00B259] text-white text-sm font-bold hover:bg-[#00964b]">
          Get Started Free
        </button>
      </header>

      <main className="flex-1 py-16 px-6 bg-gradient-to-b from-white to-[#F3F4F6]">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold mb-4 text-[#0B1221] tracking-tight">
            See AblyWorks in <span className="text-[#00B259]">Action</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Experience the AI-driven recruiting platform that helps high-growth
            teams hire 3x faster.
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-[32px] shadow-2xl flex flex-col md:flex-row overflow-hidden border border-gray-100">
          <div className="md:w-[320px] bg-[#0B1221] p-10 text-white flex flex-col shrink-0">
            <div className="flex flex-col gap-8 mb-12">
              <StepIndicator
                num={1}
                label="Selection"
                active={step === 1}
                completed={step > 1}
              />
              <StepIndicator
                num={2}
                label="Information"
                active={step === 2}
                completed={step > 2}
              />
            </div>
            <div className="mt-auto pt-8 border-t border-gray-800">
              <h3 className="text-gray-400 text-xs font-black uppercase tracking-widest mb-4">
                Meeting Details
              </h3>
              <div className="space-y-5">
                <SummaryItem icon="📅" label="Date" value={formattedDate} />
                <SummaryItem icon="⏰" label="Time" value={selectedTime} />
                <SummaryItem icon="⏳" label="Duration" value="30 Minutes" />
              </div>
            </div>
          </div>

          <div className="flex-1 p-8 lg:p-12 bg-white">
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="flex flex-col lg:flex-row gap-12">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xl font-bold text-gray-800">
                        Select Date
                      </h3>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={handlePrevMonth}
                          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M15 18l-6-6 6-6" />
                          </svg>
                        </button>
                        <span className="font-bold text-sm min-w-[120px] text-center text-gray-700">
                          {monthNames[currMonth]} {currYear}
                        </span>
                        <button
                          onClick={handleNextMonth}
                          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M9 18l6-6-6-6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-7 gap-2 text-center mb-4">
                      {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
                        <div
                          key={d}
                          className="text-xs font-bold text-gray-400 py-2"
                        >
                          {d}
                        </div>
                      ))}
                      {days.map((day, i) => (
                        <div
                          key={i}
                          className="calendar-grid-item flex items-center justify-center"
                        >
                          {day && (
                            <button
                              disabled={isPastDay(day)}
                              onClick={() => setSelectedDay(day)}
                              className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${isPastDay(day) ? "opacity-20 cursor-not-allowed" : selectedDay === day ? "bg-[#00B259] text-white shadow-lg shadow-green-200 scale-110" : "text-gray-600 hover:bg-green-50 hover:text-[#00B259]"}`}
                            >
                              {day}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="w-full lg:w-[240px]">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">
                      Time
                    </h3>
                    <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
                      <button
                        onClick={() => setTimePeriod("Morning")}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${timePeriod === "Morning" ? "bg-white text-[#00B259] shadow-sm" : "text-gray-500"}`}
                      >
                        Morning
                      </button>
                      <button
                        onClick={() => setTimePeriod("Afternoon")}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${timePeriod === "Afternoon" ? "bg-white text-[#00B259] shadow-sm" : "text-gray-500"}`}
                      >
                        Afternoon
                      </button>
                    </div>
                    <div className="flex flex-col gap-3 max-h-[260px] overflow-y-auto pr-3 custom-time-scrollbar">
                      {filteredTimes.map((t) => (
                        <button
                          key={t}
                          onClick={() => setSelectedTime(t)}
                          className={`w-full py-3 px-4 rounded-xl text-sm font-bold border-2 transition-all ${selectedTime === t ? "bg-[#00B259] border-[#00B259] text-white shadow-md" : "bg-gray-50 border-transparent text-gray-500 hover:border-gray-200 hover:bg-white"}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="w-full mt-12 py-5 bg-[#00B259] text-white rounded-2xl font-bold text-lg hover:bg-[#00964b] transform transition hover:-translate-y-1 shadow-xl shadow-green-100"
                >
                  Confirm Date & Time &rsaquo;
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <button
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 text-gray-400 font-bold text-sm mb-6 hover:text-[#00B259] transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>{" "}
                  Change Selection
                </button>

                <div className="bg-green-50/50 border border-green-100 rounded-2xl p-4 mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase text-[#00B259] tracking-widest mb-1">
                      Review Booking
                    </p>
                    <p className="text-sm font-bold text-gray-700">
                      {formattedDate} at {selectedTime}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">
                      Duration
                    </p>
                    <p className="text-sm font-bold text-gray-700">
                      30 Min Demo
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <Input
                    label="Full Name"
                    placeholder="e.g. Ram"
                    value={details.name}
                    onChange={(v) => setDetails({ ...details, name: v })}
                  />
                  <div className="flex flex-col gap-2">
                    <Input
                      label="Work Email"
                      placeholder="name@company.com"
                      value={details.email}
                      onChange={(v) => setDetails({ ...details, email: v })}
                    />
                    {isPersonalEmail && (
                      <p className="text-[10px] font-bold text-orange-500 ml-1 italic animate-pulse">
                        ! Please use a work email for a faster response
                      </p>
                    )}
                  </div>
                  <Input
                    label="Phone"
                    placeholder="Min 10 digits"
                    value={details.phone}
                    onChange={(v) => setDetails({ ...details, phone: v })}
                  />
                  <Input
                    label="Company Name"
                    placeholder="AblyWorks"
                    value={details.company}
                    onChange={(v) => setDetails({ ...details, company: v })}
                  />
                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-black uppercase tracking-wider text-gray-400 ml-1">
                      Company Size
                    </label>
                    <select
                      className="w-full bg-gray-50 border-2 border-transparent rounded-xl px-4 py-3.5 text-sm font-semibold focus:bg-white focus:border-[#00B259] outline-none transition-all appearance-none"
                      value={details.size}
                      onChange={(e) =>
                        setDetails({ ...details, size: e.target.value })
                      }
                    >
                      <option>1-50 Employees</option>
                      <option>51-200 Employees</option>
                      <option>201-500 Employees</option>
                      <option>500+ Employees</option>
                    </select>
                  </div>
                  <div className="relative flex flex-col gap-2">
                    <label className="text-[11px] font-black uppercase tracking-wider text-gray-400 ml-1">
                      Office Address
                    </label>
                    <div className="relative">
                      <input
                        className="w-full bg-gray-50 border-2 border-transparent rounded-xl px-4 py-3.5 text-sm font-semibold focus:bg-white focus:border-[#00B259] outline-none transition-all pr-24"
                        placeholder="Street, City, Zip"
                        value={details.address}
                        onChange={(e) =>
                          setDetails({ ...details, address: e.target.value })
                        }
                      />
                      <button
                        onClick={autoDetectAddress}
                        className="absolute right-2 top-1.5 px-3 py-2 bg-[#0B1221] text-white rounded-lg text-[10px] font-bold hover:bg-[#00B259] transition-colors"
                      >
                        Detect
                      </button>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[11px] font-black uppercase tracking-wider text-gray-400 ml-1 mb-2 block">
                      Tell us about your needs
                    </label>
                    <textarea
                      className="w-full bg-gray-50 border-2 border-transparent rounded-xl p-4 text-sm font-semibold h-28 resize-none focus:bg-white focus:border-[#00B259] outline-none transition-all"
                      placeholder="I'm looking to automate..."
                      value={details.notes}
                      onChange={(e) =>
                        setDetails({ ...details, notes: e.target.value })
                      }
                    />
                  </div>
                </div>
                <button
                  disabled={!isFormValid || loading}
                  onClick={handleBooking}
                  className={`w-full py-5 text-white rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl ${isFormValid ? "bg-[#00B259] hover:bg-[#00964b] shadow-green-100" : "bg-gray-300 cursor-not-allowed shadow-none"}`}
                >
                  {loading ? (
                    <span className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    "Confirm & Schedule Demo"
                  )}
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="text-center py-10 animate-in zoom-in-95 duration-500">
                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#00B259"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-3">
                  Booking Confirmed!
                </h3>
                <p className="text-gray-500 mb-10 max-w-xs mx-auto">
                  A calendar invite has been sent to{" "}
                  <span className="text-[#0B1221] font-bold">
                    {details.email}
                  </span>
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-8 py-4 border-2 border-gray-100 rounded-2xl font-bold text-sm hover:border-[#00B259] hover:text-[#00B259] transition-all">
                    Add to Google
                  </button>
                  <button className="px-8 py-4 border-2 border-gray-100 rounded-2xl font-bold text-sm hover:border-[#00B259] hover:text-[#00B259] transition-all">
                    Add to Outlook
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-[#0F172A] text-white pt-16 pb-8 px-10 mt-auto">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-10 text-sm">
          <div className="space-y-4">
            <h4 className="font-bold text-lg tracking-tight">
              ABLY<span className="text-[#00B259]">WORKS</span>
            </h4>
            <p className="text-gray-400">
              Transforming recruiting through intelligence.
            </p>
          </div>
          <div className="text-center text-[10px] text-gray-600 font-bold uppercase tracking-widest pt-8 border-t border-white/5 w-full md:col-span-4">
            © 2026 AblyWorks ATS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function StepIndicator({ num, label, active, completed }) {
  return (
    <div
      className={`flex items-center gap-4 transition-all duration-500 ${active || completed ? "opacity-100" : "opacity-30"}`}
    >
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black transition-all ${active ? "bg-[#00B259] text-white rotate-3 shadow-lg shadow-green-900" : completed ? "bg-white text-[#0B1221]" : "border-2 border-gray-700 text-gray-500"}`}
      >
        {completed ? "✓" : num}
      </div>
      <span className="font-bold text-sm uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
}

function SummaryItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 bg-gray-800/50 rounded-lg flex items-center justify-center text-lg">
        {icon}
      </div>
      <div>
        <p className="text-[10px] uppercase font-black text-gray-500 tracking-tighter">
          {label}
        </p>
        <p className="text-sm font-bold text-gray-200">{value}</p>
      </div>
    </div>
  );
}

function Input({ label, placeholder, value, onChange }) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-[11px] font-black uppercase tracking-wider text-gray-400 ml-1">
        {label}
      </label>
      <input
        className="w-full bg-gray-50 border-2 border-transparent rounded-xl px-4 py-3.5 text-sm font-semibold focus:bg-white focus:border-[#00B259] outline-none transition-all"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
