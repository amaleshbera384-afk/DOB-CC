import React from 'react';
import { AiInsights, LoadingState } from '../types';

interface InsightCardProps {
  insights: AiInsights | null;
  loadingState: LoadingState;
  onRetry: () => void;
}

const SkeletonLine: React.FC<{ width: string }> = ({ width }) => (
  <div className={`h-4 bg-gray-200 rounded ${width} mb-2 animate-pulse`}></div>
);

export const InsightCard: React.FC<InsightCardProps> = ({ insights, loadingState, onRetry }) => {
  if (loadingState === LoadingState.IDLE) return null;

  return (
    <div className="mt-8 bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden">
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          AI Time Capsule
        </h3>
        {loadingState === LoadingState.LOADING && (
           <span className="text-xs font-medium px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full animate-pulse">Analyzing...</span>
        )}
      </div>

      <div className="p-6">
        {loadingState === LoadingState.ERROR && (
          <div className="text-center py-6">
            <p className="text-red-500 mb-4">Oops! Couldn't retrieve insights.</p>
            <button 
              onClick={onRetry}
              className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
            >
              Try Again
            </button>
          </div>
        )}

        {loadingState === LoadingState.LOADING && (
          <div className="space-y-6">
            <div>
              <SkeletonLine width="w-1/3" />
              <SkeletonLine width="w-full" />
              <SkeletonLine width="w-5/6" />
            </div>
            <div>
               <SkeletonLine width="w-1/4" />
               <SkeletonLine width="w-full" />
            </div>
          </div>
        )}

        {loadingState === LoadingState.SUCCESS && insights && (
          <div className="space-y-8">
            {/* Historical Events */}
            <section>
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">On this day in history</h4>
              <ul className="space-y-3">
                {insights.historicalEvents.map((event, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center text-xs font-bold border border-indigo-100">
                      {index + 1}
                    </span>
                    <p className="text-gray-700 leading-relaxed">{event}</p>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
              {/* Generation Fact */}
              <div>
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Generation Check</h4>
                <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                    <p className="text-green-800 text-sm">{insights.generationFact}</p>
                </div>
              </div>

               {/* Personality */}
               <div>
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Vibe Check</h4>
                <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                    <p className="text-purple-800 text-sm">{insights.personalityTrait}</p>
                </div>
              </div>
            </div>

             {/* Famous Sharers */}
             <div>
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Birthday Twins</h4>
                <div className="flex flex-wrap gap-2">
                    {insights.famousSharers.map((person, i) => (
                        <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
                            {person}
                        </span>
                    ))}
                </div>
              </div>
          </div>
        )}
      </div>
    </div>
  );
};