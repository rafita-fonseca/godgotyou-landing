import React, { useState } from 'react';
import { Feather, Compass, Image as ImageIcon, ArrowUpRight } from 'lucide-react';
import type { Locale } from '../context/LanguageContext';

interface PhonePreviewMockupProps {
  locale: Locale;
  targetAppUrl: string;
}

type ScreenMode = 'soul' | 'promise' | 'card';

const SCREEN_COPY: Record<
  Locale,
  {
    topTag: string;
    tabs: Record<ScreenMode, string>;
    soulHeader: string;
    soulPrompt: string;
    soulPlaceholder: string;
    soulBtn: string;
    promiseTag: string;
    promiseTitle: string;
    promiseRef: string;
    promiseParaphrase: string;
    promiseHeartWord: string;
    cardTag: string;
    cardQuote: string;
    cardRef: string;
    ctaLabel: string;
  }
> = {
  es: {
    topTag: 'Así se vive dentro de la app',
    tabs: { soul: 'Para mi alma', promise: 'Promesa', card: 'Lienzo' },
    soulHeader: '2 Corintios 10:5 · Lleva cautivo el pensamiento',
    soulPrompt: '¿Qué pensamiento o emoción estás viviendo hoy?',
    soulPlaceholder: 'Hoy siento que todo pesa más de la cuenta y me cuesta descansar...',
    soulBtn: 'Entregar la carga al altar',
    promiseTag: 'Palabra de aliento para hoy',
    promiseTitle: 'Descanso para el alma',
    promiseRef: 'Mateo 11:28',
    promiseParaphrase: 'Jesús llama a quienes están agotados y cargados para darles verdadero reposo interior.',
    promiseHeartWord: 'Suelta el peso de resolverlo todo a solas; su presencia trae calma real.',
    cardTag: 'Palabra al corazón',
    cardQuote: 'El amor paciente y fiel sostiene los procesos del hogar cuando las fuerzas parecen cortas.',
    cardRef: '1 Corintios 13:4–7',
    ctaLabel: 'Abrir godgotyou.app',
  },
  en: {
    topTag: 'Inside the live app experience',
    tabs: { soul: 'For My Soul', promise: 'Promise', card: 'Canvas' },
    soulHeader: '2 Corinthians 10:5 · Take every thought captive',
    soulPrompt: 'What thought or emotion are you carrying right now?',
    soulPlaceholder: 'Everything feels heavier than usual today and resting is hard...',
    soulBtn: 'Bring the burden to the altar',
    promiseTag: 'Encouraging word for today',
    promiseTitle: 'Rest for the Soul',
    promiseRef: 'Matthew 11:28',
    promiseParaphrase: 'Jesus invites those who are weary and burdened to receive genuine inner rest.',
    promiseHeartWord: 'Lay down the weight of carrying it all alone; His presence brings steady peace.',
    cardTag: 'Word to the heart',
    cardQuote: 'Patient, faithful love upholds home and relationships when strength feels thin.',
    cardRef: '1 Corinthians 13:4–7',
    ctaLabel: 'Open godgotyou.app',
  },
  pt: {
    topTag: 'Assim funciona dentro do app',
    tabs: { soul: 'Para minha alma', promise: 'Promessa', card: 'Tela' },
    soulHeader: '2 Coríntios 10:5 · Leve cativo todo pensamento',
    soulPrompt: 'Qual pensamento ou emoção você está vivendo hoje?',
    soulPlaceholder: 'Hoje tudo pesa além da conta e custa descansar...',
    soulBtn: 'Entregar o fardo no altar',
    promiseTag: 'Palavra de ânimo para hoje',
    promiseTitle: 'Descanso para a Alma',
    promiseRef: 'Mateus 11:28',
    promiseParaphrase: 'Jesus convida quem está cansado e sobrecarregado a encontrar verdadeiro descanso.',
    promiseHeartWord: 'Solte o peso de carregar tudo sozinho; a presença dEle traz paz real.',
    cardTag: 'Palavra ao coração',
    cardQuote: 'O amor paciente e fiel sustenta os processos do lar quando as forças parecem poucas.',
    cardRef: '1 Coríntios 13:4–7',
    ctaLabel: 'Abrir godgotyou.app',
  },
  fr: {
    topTag: 'Aperçu vivant de l’application',
    tabs: { soul: 'Pour mon âme', promise: 'Promesse', card: 'Visuel' },
    soulHeader: '2 Corinthiens 10:5 · Toute pensée captive',
    soulPrompt: 'Quelle pensée ou émotion traverse votre cœur aujourd’hui ?',
    soulPlaceholder: 'Tout semble plus lourd que d’habitude et le repos coûte...',
    soulBtn: 'Déposer le fardeau sur l’autel',
    promiseTag: 'Parole d’encouragement du jour',
    promiseTitle: 'Repos pour l’Âme',
    promiseRef: 'Matthieu 11:28',
    promiseParaphrase: 'Jésus appelle ceux qui sont fatigués et chargés afin de leur donner un vrai repos.',
    promiseHeartWord: 'Déposez le poids de tout porter seul ; Sa présence offre une paix durable.',
    cardTag: 'Parole au cœur',
    cardQuote: 'L’amour patient et fidèle soutient le foyer quand les forces paraissent faibles.',
    cardRef: '1 Corinthiens 13:4–7',
    ctaLabel: 'Ouvrir godgotyou.app',
  },
};

export const PhonePreviewMockup: React.FC<PhonePreviewMockupProps> = ({ locale, targetAppUrl }) => {
  const [mode, setMode] = useState<ScreenMode>('soul');
  const c = SCREEN_COPY[locale] || SCREEN_COPY.es;

  const canvasBg =
    mode === 'card'
      ? '/story-bg-pergamino.png'
      : mode === 'promise'
      ? '/story-bg-free-light.png'
      : '/story-bg-olivo.png';

  return (
    <div className="w-full max-w-[300px] sm:max-w-[325px] mx-auto min-w-0">
      <p className="text-center text-[11px] font-serif-display font-bold uppercase tracking-widest text-[#8C6D4F] mb-2.5 truncate">
        {c.topTag}
      </p>

      <div className="rounded-[2.25rem] p-2 sm:p-2.5 bg-[#1B2118] border border-[#D4B373]/40 shadow-2xl overflow-hidden max-w-full">
        <div className="w-20 h-3.5 bg-black/50 rounded-full mx-auto mb-2" />

        <div className="relative rounded-[1.75rem] p-3.5 sm:p-4 bg-[#FAF8F5] text-[#1A1A1A] overflow-hidden border border-[#E6DFD1]">
          <img
            src={canvasBg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/88 via-[#FAF8F5]/78 to-[#FAF8F5]/94" />

          <div className="relative z-10 space-y-3">
            <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-black/5 border border-[#E2DDD5]">
              {(['soul', 'promise', 'card'] as ScreenMode[]).map((item) => {
                const active = mode === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setMode(item)}
                    className={`min-w-0 truncate px-2 py-1 rounded-full text-[10.5px] font-bold transition cursor-pointer ${
                      active
                        ? 'bg-[#2D4523] text-white shadow-2xs'
                        : 'text-[#4A5568] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {c.tabs[item]}
                  </button>
                );
              })}
            </div>

            {mode === 'soul' && (
              <div className="rounded-2xl p-3 bg-white/85 border border-[#E8E1D5] space-y-2.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#5E7153] flex items-center gap-1 truncate">
                  <Feather className="w-3 h-3 shrink-0"/>
                  <span className="truncate">{c.soulHeader}</span>
                </p>
                <p className="text-xs font-serif-display font-bold text-[#1A1A1A] leading-snug break-words">
                  {c.soulPrompt}
                </p>
                <div className="rounded-xl p-2.5 bg-[#FAF8F5] border border-[#E6DFD1] text-[11px] italic text-[#4A5568] leading-relaxed break-words">
                  {c.soulPlaceholder}
                </div>
                <div className="w-full py-2 px-3 rounded-xl bg-[#2D4523] text-white text-[11px] font-bold text-center truncate">
                  {c.soulBtn}
                </div>
              </div>
            )}

            {mode === 'promise' && (
              <div className="rounded-2xl p-3 bg-white/85 border border-[#E8E1D5] space-y-2">
                <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-[#8C6D4F]">
                  <span className="inline-flex items-center gap-1 truncate">
                    <Compass className="w-3 h-3 shrink-0 text-[#2D4523]"/>
                    <span className="truncate">{c.promiseTag}</span>
                  </span>
                  <span className="shrink-0 text-[#2D4523]">{c.promiseRef}</span>
                </div>
                <p className="text-sm font-serif-display font-bold text-[#1A1A1A] break-words">
                  {c.promiseTitle}
                </p>
                <p className="text-xs italic text-[#2C3E50] leading-relaxed break-words">
                  {c.promiseParaphrase}
                </p>
                <p className="text-[11px] text-[#4A5568] border-t border-[#EAE5DC] pt-2 leading-relaxed break-words">
                  {c.promiseHeartWord}
                </p>
              </div>
            )}

            {mode === 'card' && (
              <div className="rounded-2xl p-3.5 bg-white/85 border border-[#ECD9C6] text-center space-y-2">
                <div className="flex items-center justify-center gap-1.5">
                  <img
                    src="/medallion-master.png"
                    alt="God Got You"
                    className="w-6 h-6 object-contain"
                  />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C6D4F] inline-flex items-center gap-1">
                    <ImageIcon className="w-3 h-3"/>
                    {c.cardTag}
                  </span>
                </div>
                <p className="text-xs font-serif-bible italic text-[#1A1A1A] leading-relaxed break-words">
                  {c.cardQuote}
                </p>
                <p className="text-[10px] font-bold text-[#5E7153]">
                  — {c.cardRef} · godgotyou.app
                </p>
              </div>
            )}

            <a
              href={targetAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-full min-w-0 py-2 px-3 rounded-xl border border-[#2D4523]/25 bg-white/90 hover:bg-white text-[#2D4523] text-[11px] font-bold flex items-center justify-center gap-1 transition cursor-pointer"
            >
              <span className="truncate">{c.ctaLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0"/>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
