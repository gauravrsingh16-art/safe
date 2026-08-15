'use client';

import React from 'react';
import { Check } from 'lucide-react';

interface StepProgressProps {
  currentStep: number;
  steps: string[];
}

export const StepProgress: React.FC<StepProgressProps> = ({ currentStep, steps }) => {
  return (
    <div className="w-full max-w-2xl mx-auto py-2">
      <div className="flex items-center justify-between">
        {steps.map((label, index) => {
          const stepNum = index + 1;
          const isCompleted = stepNum < currentStep;
          const isCurrent = stepNum === currentStep;

          return (
            <React.Fragment key={stepNum}>
              <div className="flex flex-col items-center gap-1.5 relative">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 ${
                    isCompleted
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : isCurrent
                      ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/30 ring-4 ring-blue-500/10'
                      : 'bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-800 text-slate-400 dark:text-slate-600'
                  }`}
                >
                  {isCompleted ? <Check size={16} /> : stepNum}
                </div>
                <span
                  className={`text-[10px] font-bold text-center max-w-[80px] leading-tight ${
                    isCompleted
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : isCurrent
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-400 dark:text-slate-600'
                  }`}
                >
                  {label}
                </span>
              </div>

              {index < steps.length - 1 && (
                <div className="flex-1 mx-2 -mt-5">
                  <div
                    className={`h-0.5 transition-all duration-500 ${
                      stepNum < currentStep ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
