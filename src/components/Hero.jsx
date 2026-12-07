import {
  ArrowRight,
  Clock,
  MapPin,
  Utensils,
  BedDouble,
  Dumbbell,
  Compass,
} from 'lucide-react';
import { EXPERIENCE_TABS } from '../data/showcaseData';

const TAB_ICONS = {
  all: Compass,
  restaurant: Utensils,
  hotel: BedDouble,
  gym: Dumbbell,
};

export default function Hero({
  experience,
  onExperienceChange,
  onSelectBookingTab,
  theme,
}) {
  const active = EXPERIENCE_TABS[experience];

  const handlePrimaryAction = () => {
    if (active.primaryCta.bookingTab) {
      onSelectBookingTab(active.primaryCta.bookingTab);
    }
    const targetEl = document.querySelector(active.primaryCta.target);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className={`relative overflow-hidden text-[#FAF7F2] ${
        theme.isNight ? 'border-b border-[#212D27] bg-transparent' : 'bg-[#1D1814]'
      }`}
    >
      {/* Mountain Photography Background (blends with aurora in Winter Night mode) */}
      <img
        src={theme.heroPhoto}
        alt="Himalayan mountain valley and pine ridge"
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          theme.isNight ? 'opacity-28' : 'opacity-45'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${
          theme.isNight
            ? 'from-[#070A09]/50 via-[#0A110E]/45 to-[#070A09]/85'
            : 'from-[#1A1511]/85 via-[#1E1813]/70 to-[#1B1612]/95'
        }`}
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8">
        {/* Top Experience Switcher & Live Hours */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/15 bg-[#121714]/88 p-1.5">
            {Object.values(EXPERIENCE_TABS).map((tab) => {
              const Icon = TAB_ICONS[tab.id];
              const isActive = experience === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onExperienceChange(tab.id)}
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer sm:text-sm ${
                    isActive
                      ? theme.heroPillActive
                      : 'border-transparent text-[#D6CBC0] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-[#121714]/88 px-4 py-2 text-xs font-medium text-[#EAE2D6] lg:self-auto">
            <Clock className={`h-3.5 w-3.5 ${theme.accentTextLight}`} />
            <span>{active.hours}</span>
          </div>
        </div>

        {/* Hero Editorial Content */}
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#DDD1C2]">
            <MapPin className={`h-3.5 w-3.5 ${theme.accentTextLight}`} />
            <span>{active.eyebrow}</span>
          </div>

          <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-[#FAF7F2] sm:text-5xl lg:text-6xl">
            {active.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#DDD2C5] sm:text-lg">
            {active.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold transition-all cursor-pointer ${theme.accentButton}`}
            >
              <span>{active.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href={active.secondaryCta.target}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-white/20"
            >
              <span>{active.secondaryCta.label}</span>
            </a>
          </div>
        </div>

        {/* Bottom 3 Experience Cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {active.highlights.map((item) => (
            <div
              key={item.title}
              className={`rounded-2xl border p-5 ${
                theme.isNight
                  ? 'border-[#27362F] bg-[#101714]/88'
                  : 'border-white/15 bg-[#231D18]/85'
              }`}
            >
              <h2 className="font-display text-xl font-semibold text-[#FAF7F2]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#CFC3B4] sm:text-sm">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
