'use client';

import React, { useRef, useEffect, KeyboardEvent, ClipboardEvent } from 'react';

interface OtpInputProps {
  length?: number;
  value: string[];
  onChange: (value: string[]) => void;
  onComplete?: (otp: string) => void;
  disabled?: boolean;
  hasError?: boolean;
}

export const OtpInput: React.FC<OtpInputProps> = ({
  length = 6,
  value,
  onChange,
  onComplete,
  disabled = false,
  hasError = false,
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, digit: string) => {
    if (!/^\d?$/.test(digit)) return;

    const newValue = [...value];
    newValue[index] = digit;
    onChange(newValue);

    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    if (digit && index === length - 1) {
      const fullOtp = newValue.join('');
      if (fullOtp.length === length && onComplete) {
        onComplete(fullOtp);
      }
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!value[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
        const newValue = [...value];
        newValue[index - 1] = '';
        onChange(newValue);
      } else {
        const newValue = [...value];
        newValue[index] = '';
        onChange(newValue);
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (pastedText.length === 0) return;

    const newValue = [...value];
    for (let i = 0; i < pastedText.length; i++) {
      newValue[i] = pastedText[i];
    }
    onChange(newValue);

    const focusIndex = Math.min(pastedText.length, length - 1);
    inputRefs.current[focusIndex]?.focus();

    if (pastedText.length === length && onComplete) {
      onComplete(pastedText);
    }
  };

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(el) => { inputRefs.current[index] = el; }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={value[index] || ''}
          onChange={(e) => handleChange(index, e.target.value.slice(-1))}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          disabled={disabled}
          autoComplete="one-time-code"
          className={`w-11 h-14 sm:w-14 sm:h-16 text-center text-xl sm:text-2xl font-black rounded-2xl border-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white outline-none transition-all duration-200 shadow-sm ${
            disabled
              ? 'opacity-50 cursor-not-allowed border-slate-300 dark:border-slate-800'
              : hasError
              ? 'border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/20'
              : value[index]
              ? 'border-emerald-500 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20'
              : 'border-slate-300 dark:border-slate-800 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20'
          }`}
          aria-label={`Digit ${index + 1} of ${length}`}
        />
      ))}
    </div>
  );
};
