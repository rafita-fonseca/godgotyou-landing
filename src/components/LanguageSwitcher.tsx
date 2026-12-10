import React from 'react';
import { useTranslation } from '../context/LanguageContext';
import type { Locale } from '../context/LanguageContext';

const languages: { code: Locale; label: string; ariaName: string }[] = [
  { code: 'es', label: 'ES', ariaName: 'Español' },
  { code: 'en', label: 'EN', ariaName: 'English' },
  { code: 'pt', label: 'PT', ariaName: 'Português' },
  { code: 'fr', label: 'FR', ariaName: 'Français' },
];

export const LanguageSwitcher: React.FC = () => {
  const { locale, setLocale } = useTranslation();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center gap-1 max-w-full min-w-0 shrink-0 bg-[#FAF8F5] border border-[#DFD7C8] p-1 rounded-xl text-xs shadow-2xs"
    >
      {languages.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            aria-pressed={active}
            aria-label={item.ariaName}
            title={item.ariaName}
            onClick={() => setLocale(item.code)}
            className={`min-h-[36px] min-w-[36px] px-2.5 py-1 rounded-lg font-serif-display text-xs font-bold transition-all duration-200 cursor-pointer shrink-0 ${
              active
                ? 'bg-[#2D4523] text-white shadow-xs ring-1 ring-[#2D4523]/30'
                : 'text-[#4A5568] hover:text-[#1A1A1A] hover:bg-black/5'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
};
