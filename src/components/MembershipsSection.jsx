import { useState, useEffect } from 'react';
import {
  Check,
  QrCode,
  Repeat,
  ShieldCheck,
  Smartphone,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/showcaseData';

export default function MembershipsSection({ theme }) {
  const [billingCycle, setBillingCycle] = useState('annual'); // 'monthly' | 'annual'
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [passActivated, setPassActivated] = useState(false);

  useEffect(() => {
    if (!selectedPlan) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setSelectedPlan(null);
        setPassActivated(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedPlan]);

  const openModal = (plan) => {
    setSelectedPlan(plan);
    setPassActivated(false);
  };

  return (
    <section
      id="memberships"
      className={`border-b py-16 transition-colors duration-300 sm:py-24 ${theme.sectionPrimary}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Billing Toggle */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${theme.accentBadge}`}
            >
              Club &amp; Seasonal Passes
            </span>
            <h2
              className={`mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl ${theme.headingText}`}
            >
              Memberships for Regulars &amp; Mountain Travelers
            </h2>
            <p className={`mt-3 text-sm leading-relaxed sm:text-base ${theme.bodyText}`}>
              Enjoy daily artisan coffee, unlimited cedar sauna &amp; gym sessions, or quarterly
              boutique stays with an instant digital QR member pass.
            </p>
          </div>

          {/* Monthly vs Annual Toggle */}
          <div
            className={`inline-flex items-center gap-1.5 self-start rounded-2xl border p-1.5 md:self-auto ${theme.pillContainer}`}
          >
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                billingCycle === 'monthly' ? theme.pillActive : theme.pillInactive
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                billingCycle === 'annual' ? theme.pillActive : theme.pillInactive
              }`}
            >
              <span>Annual</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  theme.isNight
                    ? 'bg-[#7ED4AD]/20 text-[#9FE6C5]'
                    : 'bg-[#3F5E45]/15 text-[#2F4B35]'
                }`}
              >
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Membership Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {MEMBERSHIP_PLANS.map((plan) => {
            const displayPrice =
              billingCycle === 'annual' ? plan.annualMonthlyPrice : plan.monthlyPrice;
            const annualSavings = (plan.monthlyPrice - plan.annualMonthlyPrice) * 12;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${theme.cardBg} ${
                  plan.popular ? `${theme.accentBorder} shadow-lg` : 'hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider ${theme.mutedText}`}
                    >
                      {plan.category}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        plan.popular ? theme.accentBadge : theme.badgeSoft
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <h3 className={`mt-3 font-display text-2xl font-bold ${theme.headingText}`}>
                    {plan.name}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className={`font-display text-4xl font-bold ${theme.headingText}`}>
                      ₹{displayPrice.toLocaleString('en-IN')}
                    </span>
                    <span className={`text-xs font-medium ${theme.mutedText}`}>/ month</span>
                    {billingCycle === 'annual' && (
                      <span
                        className={`ml-auto text-xs font-semibold ${
                          theme.isNight ? 'text-[#7ED4AD]' : 'text-[#3F5E45]'
                        }`}
                      >
                        Save ₹{annualSavings.toLocaleString('en-IN')}/yr
                      </span>
                    )}
                  </div>

                  <ul className={`mt-6 space-y-3 border-t pt-5 ${theme.divider}`}>
                    {plan.perks.map((perk) => (
                      <li
                        key={perk}
                        className={`flex items-start gap-2.5 text-sm ${theme.subText}`}
                      >
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => openModal(plan)}
                    className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all cursor-pointer ${
                      plan.popular ? theme.accentButton : `border ${theme.outlineBtn}`
                    }`}
                  >
                    <QrCode className="h-4 w-4" />
                    <span>Join &amp; View Digital Pass</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <p className={`mt-2.5 text-center text-[11px] ${theme.mutedText}`}>{plan.note}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Customer Digital Member Pass Modal */}
      {selectedPlan && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Member Digital Pass"
        >
          <div
            className={`relative w-full max-w-xl overflow-hidden rounded-3xl border shadow-2xl ${theme.drawerBg}`}
          >
            <div
              className={`flex items-center justify-between border-b px-6 py-4 ${theme.drawerHeaderBg}`}
            >
              <span
                className={`text-xs font-semibold uppercase tracking-wider ${theme.bodyText}`}
              >
                Cedar &amp; Hearth Digital Member Pass
              </span>
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                className={`rounded-full border p-1.5 transition-colors cursor-pointer ${theme.outlineBtn}`}
                aria-label="Close membership modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-6 p-6 sm:grid-cols-12">
              {/* Member Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#2B3A33] bg-[#161D1A] p-5 text-[#FAF7F2] sm:col-span-5">
                <div>
                  <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F3E5D8]">
                    Member Pass
                  </span>
                  <h4 className="mt-2 font-display text-xl font-semibold text-white">
                    {selectedPlan.name}
                  </h4>
                  <p className="mt-0.5 text-[11px] text-[#CFC3B4]">
                    Pass ID: {selectedPlan.passCode}
                  </p>
                </div>

                <div className="my-4 flex items-center justify-center rounded-xl bg-white p-3">
                  <svg
                    viewBox="0 0 100 100"
                    className="h-28 w-28 text-[#1F1A17]"
                    aria-label="Member QR Code"
                  >
                    <rect x="4" y="4" width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
                    <rect x="12" y="12" width="10" height="10" fill="currentColor" />
                    <rect x="70" y="4" width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
                    <rect x="78" y="12" width="10" height="10" fill="currentColor" />
                    <rect x="4" y="70" width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
                    <rect x="12" y="78" width="10" height="10" fill="currentColor" />
                    <rect x="40" y="8" width="8" height="8" fill="currentColor" />
                    <rect x="52" y="16" width="8" height="8" fill="currentColor" />
                    <rect x="40" y="28" width="12" height="8" fill="currentColor" />
                    <rect x="8" y="42" width="12" height="8" fill="currentColor" />
                    <rect x="28" y="40" width="8" height="16" fill="currentColor" />
                    <rect x="44" y="44" width="16" height="16" rx="2" fill="currentColor" />
                    <rect x="68" y="42" width="8" height="12" fill="currentColor" />
                    <rect x="84" y="44" width="10" height="10" fill="currentColor" />
                    <rect x="42" y="68" width="10" height="10" fill="currentColor" />
                    <rect x="58" y="64" width="12" height="8" fill="currentColor" />
                    <rect x="74" y="72" width="18" height="8" fill="currentColor" />
                    <rect x="50" y="84" width="14" height="10" fill="currentColor" />
                    <rect x="76" y="86" width="12" height="8" fill="currentColor" />
                  </svg>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#CFC3B4]">
                  <span>{billingCycle === 'annual' ? 'Annual (-25%)' : 'Monthly'}</span>
                  <span className="font-semibold text-[#A8D5B5]">Valid All Branches</span>
                </div>
              </div>

              {/* Member Benefits & Activation */}
              <div className="flex flex-col justify-between space-y-4 sm:col-span-7">
                <div>
                  <h4 className={`text-base font-bold ${theme.headingText}`}>
                    Instant Activation &amp; Member Perks
                  </h4>
                  <div className={`mt-3 space-y-3 text-xs leading-relaxed ${theme.subText}`}>
                    <div className="flex items-start gap-2.5">
                      <Repeat className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} />
                      <p>
                        <strong className={theme.headingText}>Effortless UPI AutoPay:</strong>{' '}
                        Confirm once with GPay, PhonePe, or Paytm and pause or cancel anytime in one
                        tap.
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Smartphone className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} />
                      <p>
                        <strong className={theme.headingText}>Scan &amp; Go Check-In:</strong> Show
                        your QR pass at the espresso bar, sauna reception, or cottage desk—no
                        physical cards to lose.
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          theme.isNight ? 'text-[#7ED4AD]' : 'text-[#3F5E45]'
                        }`}
                      />
                      <p>
                        <strong className={theme.headingText}>All-Valley Access:</strong> Accepted at
                        Old Manali, Mashobra (Shimla), and Dharamkot (Dharamshala).
                      </p>
                    </div>
                  </div>
                </div>

                {!passActivated ? (
                  <button
                    type="button"
                    onClick={() => setPassActivated(true)}
                    className={`w-full rounded-full py-3.5 text-xs font-semibold transition-all cursor-pointer ${theme.accentButton}`}
                  >
                    Activate Pass via UPI AutoPay (₹
                    {(billingCycle === 'annual'
                      ? selectedPlan.annualMonthlyPrice
                      : selectedPlan.monthlyPrice
                    ).toLocaleString('en-IN')}
                    /mo)
                  </button>
                ) : (
                  <div
                    className={`rounded-2xl border p-3.5 text-center text-xs font-semibold ${
                      theme.isNight
                        ? 'border-[#3E7A58]/40 bg-[#1B3325]/60 text-[#9FE6C5]'
                        : 'border-[#3F5E45]/30 bg-[#3F5E45]/10 text-[#314B36]'
                    }`}
                  >
                    Pass {selectedPlan.passCode} is active! Show this QR at reception on your next
                    visit.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
