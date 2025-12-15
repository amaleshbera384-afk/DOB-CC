import React, { useState, useEffect, useCallback } from 'react';
import { AgeDisplay } from './components/AgeDisplay';
import { InsightCard } from './components/InsightCard';
import { fetchBirthDateInsights } from './services/geminiService';
import { AgeStats, AiInsights, LoadingState } from './types';

const App: React.FC = () => {
  const [birthDate, setBirthDate] = useState<string>('');
  const [ageStats, setAgeStats] = useState<AgeStats | null>(null);
  const [aiInsights, setAiInsights] = useState<AiInsights | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);

  const calculateAge = useCallback((dateString: string) => {
    const dob = new Date(dateString);
    const now = new Date();

    if (isNaN(dob.getTime()) || dob > now) {
      setAgeStats(null);
      setAiInsights(null);
      setLoadingState(LoadingState.IDLE);
      return;
    }

    // Years, Months, Days
    let years = now.getFullYear() - dob.getFullYear();
    let months = now.getMonth() - dob.getMonth();
    let days = now.getDate() - dob.getDate();

    if (days < 0) {
      months--;
      // Days in previous month
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    // Total Time Stats
    const diffTime = Math.abs(now.getTime() - dob.getTime());
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const hours = Math.floor(totalDays * 24); // Approximation for simple stats
    const minutes = Math.floor(hours * 60);

    // Next Birthday
    const currentYearBirthday = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
    let nextBirthday = currentYearBirthday;
    if (now > currentYearBirthday) {
      nextBirthday = new Date(now.getFullYear() + 1, dob.getMonth(), dob.getDate());
    }
    const diffNextBirthday = nextBirthday.getTime() - now.getTime();
    const nextBirthdayDays = Math.ceil(diffNextBirthday / (1000 * 60 * 60 * 24));

    // Day of week born
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const dayOfWeekBorn = daysOfWeek[dob.getDay()];

    setAgeStats({
      years,
      months,
      days,
      totalDays,
      hours,
      minutes,
      nextBirthdayDays,
      dayOfWeekBorn
    });

    // Trigger AI Fetch
    setLoadingState(LoadingState.LOADING);
    fetchBirthDateInsights(dob)
      .then(data => {
        setAiInsights(data);
        setLoadingState(LoadingState.SUCCESS);
      })
      .catch(() => {
        setLoadingState(LoadingState.ERROR);
      });
  }, []);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setBirthDate(val);
    if (val) {
      calculateAge(val);
    } else {
      setAgeStats(null);
      setAiInsights(null);
      setLoadingState(LoadingState.IDLE);
    }
  };

  const handleRetry = () => {
    if (birthDate) {
      calculateAge(birthDate);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4 md:px-8">
      
      {/* Header */}
      <header className="mb-10 text-center max-w-2xl">
        <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg transform rotate-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Chrono<span className="text-indigo-600">Wise</span></h1>
        </div>
        <p className="text-gray-500 text-sm md:text-base">Calculate your precise age and discover what makes your birth date unique with AI.</p>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl">
        
        {/* Input Section */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 mb-8 transition-shadow hover:shadow-md">
          <label htmlFor="dob" className="block text-sm font-semibold text-gray-700 mb-2">Select your Date of Birth</label>
          <div className="relative">
             <input
              id="dob"
              type="date"
              value={birthDate}
              onChange={handleDateChange}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 text-gray-800 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all text-lg font-medium cursor-pointer"
            />
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            </div>
          </div>
          <p className="mt-2 text-xs text-gray-400 pl-1">
             We do not store your date of birth. All calculations are performed locally and anonymously.
          </p>
        </div>

        {/* Results Section */}
        {ageStats ? (
          <>
            <AgeDisplay stats={ageStats} />
            <InsightCard 
              insights={aiInsights} 
              loadingState={loadingState} 
              onRetry={handleRetry}
            />
          </>
        ) : (
          /* Empty State / Placeholder */
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
             <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-50 rounded-full mb-4">
                <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
             </div>
             <p className="text-gray-400 font-medium">Enter your birthday to get started</p>
          </div>
        )}
      </main>

      <footer className="mt-16 text-center text-xs text-gray-400">
        <p>© {new Date().getFullYear()} ChronoWise. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;