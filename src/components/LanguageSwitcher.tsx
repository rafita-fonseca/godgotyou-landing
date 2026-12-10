import React from 'react';
import { Globe } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import type { Locale } from '../context/LanguageContext';

const languages: { code: Locale; label: string; name: string }[] = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'pt', label: 'PT', name: 'Português' },
  { code: 'fr', label: 'FR', name: 'Français' },
];

export const LanguageSwitcher: React.FC = () => {
  const { locale, setLocale } = useTranslation();

  return (
    <label className="relative inline-flex items-center gap-1 min-h-[34px] max-w-full min-w-0 shrink-0 rounded-xl bg-[#FAF8F5] border border-[#DFD7C8] px-2 py-1 text-[11px] sm:text-xs font-serif-display font-bold text-[#1A1A1A] shadow-2xs cursor-pointer">
      <Globe className="w-3.5 h-3.5 text-[#2D4523] shrink-0" />
      <span className="sr-only">Language</span>
      <select
        aria-label="Language"
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="bg-transparent text-[#1A1A1A] font-serif-display text-[11px] sm:text-xs font-bold pr-0.5 focus:outline-none cursor-pointer min-w-0"
      >
        {languages.map((item) => (
          <option key={item.code} value={item.code} className="bg-white text-[#1A1A1A]">
            {item.label}
          </option>
        ))}
      </select>
    </label>
  );
};
