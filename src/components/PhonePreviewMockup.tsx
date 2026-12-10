import React, { useState } from 'react';
import { Feather, Shield, Compass, ArrowUpRight } from 'lucide-react';
import type { Locale } from '../context/LanguageContext';

interface PhonePreviewMockupProps {
  locale: Locale;
  targetAppUrl: string;
}

type DemoTab = 'soul' | 'freedom' | 'daily';

const COPY: Record<
  Locale,
  {
    headerLabel: string;
    tabs: Record<DemoTab, string>;
    soulTitle: string;
    soulBody: string;
    soulVerse: string;
    freedomTitle: string;
    freedomBody: string;
    freedomVerse: string;
    dailyTitle: string;
    dailyBody: string;
    dailyVerse: string;
    openBtn: string;
  }
> = {
  es: {
    headerLabel: 'App en funcionamiento',
    tabs: { soul: 'Alma', freedom: '21 Días', daily: 'Promesa' },
    soulTitle: 'Para mi alma · Desahogo',
    soulBody: '“Hoy todo pesa más de la cuenta y me cuesta descansar. Necesito anclar mi mente.”',
    soulVerse: '2 Corintios 10:5',
    freedomTitle: 'Pacto de Libertad · Día 1',
    freedomBody: 'Lectura diaria, 3 versículos, acción concreta, ayuno opcional y 3 preguntas espejo.',
    freedomVerse: 'Gálatas 5:1',
    dailyTitle: 'Promesa del Día',
    dailyBody: '“La paz de Dios, que sobrepasa todo entendimiento, guardará tu corazón y tu mente.”',
    dailyVerse: 'Filipenses 4:7',
    openBtn: 'Abrir en godgotyou.app',
  },
  en: {
    headerLabel: 'Live app experience',
    tabs: { soul: 'Soul', freedom: '21 Days', daily: 'Promise' },
    soulTitle: 'For My Soul · Release',
    soulBody: '“Everything feels heavier than usual today and rest is hard. I need to anchor my mind.”',
    soulVerse: '2 Corinthians 10:5',
    freedomTitle: 'Freedom Pact · Day 1',
    freedomBody: 'Daily reading, 3 scriptures, concrete action, optional fast, and 3 mirror questions.',
    freedomVerse: 'Galatians 5:1',
    dailyTitle: 'Daily Promise',
    dailyBody: '“The peace of God, which transcends all understanding, will guard your hearts and minds.”',
    dailyVerse: 'Philippians 4:7',
    openBtn: 'Open godgotyou.app',
  },
  pt: {
    headerLabel: 'App em funcionamento',
    tabs: { soul: 'Alma', freedom: '21 Dias', daily: 'Promessa' },
    soulTitle: 'Para Minha Alma · Desabafo',
    soulBody: '“Hoje tudo pesa além da conta e custa descansar. Preciso firmar a mente.”',
    soulVerse: '2 Coríntios 10:5',
    freedomTitle: 'Pacto de Liberdade · Dia 1',
    freedomBody: 'Leitura diária, 3 versículos, ação prática, jejum opcional e 3 perguntas espelho.',
    freedomVerse: 'Gálatas 5:1',
    dailyTitle: 'Promessa do Dia',
    dailyBody: '“A paz de Deus, que excede todo entendimento, guardará o coração e a mente de vocês.”',
    dailyVerse: 'Filipenses 4:7',
    openBtn: 'Abrir godgotyou.app',
  },
  fr: {
    headerLabel: 'App en action',
    tabs: { soul: 'Âme', freedom: '21 Jours', daily: 'Promesse' },
    soulTitle: 'Pour Mon Âme · Apaisement',
    soulBody: '“Tout pèse plus lourd aujourd’hui et le repos coûte. J’ai besoin d’ancrer mon esprit.”',
    soulVerse: '2 Corinthiens 10:5',
    freedomTitle: 'Pacte de Liberté · Jour 1',
    freedomBody: 'Lecture quotidienne, 3 versets, action concrète, jeûne optionnel et 3 questions miroirs.',
    freedomVerse: 'Galates 5:1',
    dailyTitle: 'Promesse du Jour',
    dailyBody: '“La paix de Dieu, qui surpasse toute intelligence, gardera vos cœurs et vos pensées.”',
    dailyVerse: 'Philippiens 4:7',
    openBtn: 'Ouvrir godgotyou.app',
  },
};

export const PhonePreviewMockup: React.FC<PhonePreviewMockupProps> = ({ locale, targetAppUrl }) => {
  const [tab, setTab] = useState<DemoTab>('soul');
  const c = COPY[locale] || COPY.es;

  const canvasByTab: Record<DemoTab, string> = {
    soul: '/story-bg-pergamino.png',
    freedom: '/story-bg-olivo.png',
    daily: '/story-bg-oro-ceniza.png',
  };

  return (
    <div className="w-full max-w-[320px] mx-auto min-w-0">
      <p className="text-center text-[11px] font-serif-display font-bold uppercase tracking-widest text-[#8C6D4F] mb-2.5 truncate">
        {c.headerLabel}
      </p>

      <div className="rounded-[2.4rem] p-2.5 bg-[#1D241B] border border-[#D4B373]/40 shadow-2xl overflow-hidden max-w-full">
        <div className="w-20 h-3.5 bg-black/50 rounded-full mx-auto mb-2" />

        <div className="relative rounded-[1.85rem] p-4 bg-[#FAF8F5] text-[#1A1A1A] overflow-hidden border border-[#E8E1D5]">
          <img
            src={canvasByTab[tab]}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-15"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/90 via-[#FAF8F5]/78 to-[#FAF8F5]/94" />

          <div className="relative z-10 space-y-3.5">
            <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-black/5 border border-[#E2DDD5]">
              {(['soul', 'freedom', 'daily'] as DemoTab[]).map((item) => {
                const isActive = tab === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTab(item)}
                    className={`min-w-0 truncate px-2 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                      isActive
                        ? 'bg-[#2D4523] text-white shadow-2xs'
                        : 'text-[#4A5568] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {c.tabs[item]}
                  </button>
                );
              })}
            </div>

            <div className="min-h-[132px] rounded-2xl p-3.5 bg-white/80 border border-[#E8E1D5] flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#2D4523]">
                <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
                  {tab === 'soul' && <Feather className="w-3.5 h-3.5 shrink-0" />}
                  {tab === 'freedom' && <Shield className="w-3.5 h-3.5 shrink-0" />}
                  {tab === 'daily' && <Compass className="w-3.5 h-3.5 shrink-0" />}
                  <span className="truncate">
                    {tab === 'soul' ? c.soulTitle : tab === 'freedom' ? c.freedomTitle : c.dailyTitle}
                  </span>
                </span>
                <span className="text-[10px] text-[#8C6D4F] shrink-0">
                  {tab === 'soul' ? c.soulVerse : tab === 'freedom' ? c.freedomVerse : c.dailyVerse}
                </span>
              </div>

              <p className="text-xs text-[#2C3E50] leading-relaxed">
                {tab === 'soul' ? c.soulBody : tab === 'freedom' ? c.freedomBody : c.dailyBody}
              </p>
            </div>

            <a
              href={targetAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-full min-w-0 py-2.5 px-3.5 rounded-xl bg-[#2D4523] hover:bg-[#1F3018] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <span className="truncate">{c.openBtn}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4B373] shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
