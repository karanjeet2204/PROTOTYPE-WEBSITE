import { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  Users,
  Phone,
  User,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
  Utensils,
  BedDouble,
  Dumbbell,
  RotateCcw,
  MapPin,
} from 'lucide-react';
import { BOOKING_MODES } from '../data/showcaseData';

const TAB_ICONS = {
  table: Utensils,
  room: BedDouble,
  gym: Dumbbell,
};

function getDefaultDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export default function BookingSection({ activeTab, onTabChange, theme }) {
  const mode = BOOKING_MODES[activeTab];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getDefaultDate);
  const [slot, setSlot] = useState(mode.slots[0]);
  const [count, setCount] = useState(mode.countOptions[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    const nextMode = BOOKING_MODES[activeTab];
    setSlot(nextMode.slots[0]);
    setCount(nextMode.countOptions[0]);
    setError('');
    setConfirmation(null);
  }, [activeTab]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError('Please enter your name for the reservation.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp or mobile number.');
      return;
    }

    setError('');
    const refId = `CH-${activeTab.toUpperCase().slice(0, 3)}-${Math.floor(1000 + Math.random() * 9000)}`;
    const normalizedPhone = cleanedPhone.length === 10 ? `91${cleanedPhone}` : cleanedPhone;

    const whatsappText = [
      `*${mode.whatsappHeader}*`,
      `Booking Ref: ${refId}`,
      `Location: ${mode.venue}`,
      `Guest: ${name.trim()}`,
      `Phone: +${normalizedPhone}`,
      `Date: ${date}`,
      `Preferred Time: ${slot}`,
      `${mode.countLabel}: ${count}`,
      notes.trim() ? `Special Request: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setConfirmation({
      refId,
      venue: mode.venue,
      tabLabel: mode.label,
      name: name.trim(),
      phone: `+${normalizedPhone}`,
      date,
      slot,
      count,
      notes: notes.trim(),
      whatsappText,
      waUrl: `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(whatsappText)}`,
    });
  };

  return (
    <section
      id="booking"
      className={`border-b py-16 transition-colors duration-300 sm:py-24 ${theme.sectionPrimary}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${theme.accentBadge}`}
            >
              Reservations &amp; Inquiries
            </span>
            <h2
              className={`mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl ${theme.headingText}`}
            >
              Book Your Table, Cottage, or Sauna Slot
            </h2>
            <p className={`mt-3 text-sm leading-relaxed sm:text-base ${theme.bodyText}`}>
              Pick a date and time below. You&apos;ll receive your booking reference immediately and
              can confirm directly with our front desk on WhatsApp.
            </p>
          </div>

          {/* Booking Mode Tabs */}
          <div
            className={`inline-flex flex-wrap gap-1.5 rounded-2xl border p-1.5 ${theme.pillContainer}`}
          >
            {Object.values(BOOKING_MODES).map((item) => {
              const Icon = TAB_ICONS[item.id];
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                    isActive ? theme.pillActive : theme.pillTabInactive
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Card Grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Form OR Confirmation */}
          <div className={`rounded-3xl border p-6 sm:p-8 lg:col-span-7 ${theme.cardBg}`}>
            <div
              className={`mb-6 flex flex-wrap items-center justify-between gap-2 border-b pb-4 ${theme.divider}`}
            >
              <div>
                <p
                  className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${theme.mutedText}`}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Selected Venue
                </p>
                <p className={`mt-0.5 text-base font-semibold ${theme.headingText}`}>
                  {mode.venue}
                </p>
              </div>
              <span className={`rounded-full border px-3 py-1 text-xs font-medium ${theme.badgeSoft}`}>
                {mode.label}
              </span>
            </div>

            {!confirmation ? (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      className={`mb-1.5 flex items-center gap-1.5 text-xs font-semibold ${theme.subText}`}
                    >
                      <User className={`h-3.5 w-3.5 ${theme.mutedText}`} />
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ananya Verma"
                      className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all focus:ring-2 ${theme.inputBg} ${theme.accentRing}`}
                    />
                  </div>

                  <div>
                    <label
                      className={`mb-1.5 flex items-center gap-1.5 text-xs font-semibold ${theme.subText}`}
                    >
                      <Phone className={`h-3.5 w-3.5 ${theme.mutedText}`} />
                      WhatsApp / Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98160 12345"
                      className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all focus:ring-2 ${theme.inputBg} ${theme.accentRing}`}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      className={`mb-1.5 flex items-center gap-1.5 text-xs font-semibold ${theme.subText}`}
                    >
                      <Calendar className={`h-3.5 w-3.5 ${theme.mutedText}`} />
                      Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={`w-full rounded-xl border px-3.5 py-3 text-sm outline-none transition-all focus:ring-2 ${theme.inputBg} ${theme.accentRing}`}
                    />
                  </div>

                  <div>
                    <label
                      className={`mb-1.5 flex items-center gap-1.5 text-xs font-semibold ${theme.subText}`}
                    >
                      <Clock className={`h-3.5 w-3.5 ${theme.mutedText}`} />
                      Time Slot
                    </label>
                    <select
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className={`w-full rounded-xl border px-3.5 py-3 text-sm outline-none transition-all focus:ring-2 ${theme.inputBg} ${theme.accentRing}`}
                    >
                      {mode.slots.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      className={`mb-1.5 flex items-center gap-1.5 text-xs font-semibold ${theme.subText}`}
                    >
                      <Users className={`h-3.5 w-3.5 ${theme.mutedText}`} />
                      {mode.countLabel}
                    </label>
                    <select
                      value={count}
                      onChange={(e) => setCount(e.target.value)}
                      className={`w-full rounded-xl border px-3.5 py-3 text-sm outline-none transition-all focus:ring-2 ${theme.inputBg} ${theme.accentRing}`}
                    >
                      {mode.countOptions.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={`mb-1.5 block text-xs font-semibold ${theme.subText}`}>
                    Notes or Special Requests (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={mode.placeholderNote}
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all focus:ring-2 ${theme.inputBg} ${theme.accentRing}`}
                  />
                </div>

                {error && (
                  <p className="rounded-xl border border-[#B9382C]/35 bg-[#B9382C]/12 px-4 py-2.5 text-xs font-medium text-[#E07A6E]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all cursor-pointer ${theme.accentButton}`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Request {mode.label}</span>
                  </button>
                  <span className={`text-xs ${theme.mutedText}`}>
                    No advance payment required to hold your slot
                  </span>
                </div>
              </form>
            ) : (
              <div className="space-y-5">
                <div
                  className={`rounded-2xl border p-5 ${
                    theme.isNight
                      ? 'border-[#3E7A58]/40 bg-[#1B3325]/60'
                      : 'border-[#3F5E45]/30 bg-[#3F5E45]/10'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2
                        className={`h-6 w-6 ${theme.isNight ? 'text-[#7ED4AD]' : 'text-[#3F5E45]'}`}
                      />
                      <div>
                        <p
                          className={`text-xs font-semibold uppercase tracking-wider ${
                            theme.isNight ? 'text-[#9FE6C5]' : 'text-[#314B36]'
                          }`}
                        >
                          Reservation Request Received
                        </p>
                        <h3 className={`text-lg font-bold ${theme.headingText}`}>
                          Reference #{confirmation.refId}
                        </h3>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#3F5E45] px-3 py-1 text-xs font-semibold text-white">
                      Confirmed Hold
                    </span>
                  </div>

                  <div
                    className={`mt-4 grid gap-3 border-t pt-4 text-xs sm:grid-cols-2 ${
                      theme.isNight ? 'border-white/10' : 'border-[#3F5E45]/20'
                    }`}
                  >
                    <div>
                      <span className={theme.bodyText}>Guest:</span>{' '}
                      <strong className={theme.headingText}>{confirmation.name}</strong>
                    </div>
                    <div>
                      <span className={theme.bodyText}>Phone:</span>{' '}
                      <strong className={theme.headingText}>{confirmation.phone}</strong>
                    </div>
                    <div>
                      <span className={theme.bodyText}>Date &amp; Time:</span>{' '}
                      <strong className={theme.headingText}>
                        {confirmation.date} • {confirmation.slot}
                      </strong>
                    </div>
                    <div>
                      <span className={theme.bodyText}>Selection:</span>{' '}
                      <strong className={theme.headingText}>{confirmation.count}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={confirmation.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#2E6B47] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#245639]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Pass to My WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors cursor-pointer ${theme.outlineBtn}`}
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Make Another Booking</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Hospitality Note & Confirmation Slip */}
          <div className="lg:col-span-5">
            <div
              className={`flex h-full flex-col justify-between rounded-3xl border p-6 sm:p-7 ${theme.cardMutedBg}`}
            >
              <div>
                <div className={`flex items-center justify-between border-b pb-4 ${theme.divider}`}>
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        theme.isNight
                          ? 'bg-[#2E6B47]/25 text-[#7ED4AD]'
                          : 'bg-[#2E6B47]/15 text-[#2E6B47]'
                      }`}
                    >
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${theme.headingText}`}>
                        Your WhatsApp Booking Slip
                      </p>
                      <p className={`text-xs ${theme.mutedText}`}>
                        Instant confirmation with our host desk
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className={`mt-5 rounded-2xl border p-4 text-xs leading-relaxed whitespace-pre-line ${theme.cardSubBg} ${theme.subText}`}
                >
                  {confirmation
                    ? confirmation.whatsappText
                    : [
                        `${mode.whatsappHeader}`,
                        `Location: ${mode.venue}`,
                        `Guest: ${name.trim() || 'Ananya Verma'}`,
                        `Date: ${date}`,
                        `Time: ${slot}`,
                        `${mode.countLabel}: ${count}`,
                        notes.trim() ? `Notes: ${notes.trim()}` : 'Notes: Window seating near fireplace',
                      ].join('\n')}
                </div>
              </div>

              <div
                className={`mt-6 space-y-2 rounded-2xl border p-4 text-xs ${theme.cardSubBg} ${theme.bodyText}`}
              >
                <p className={`font-semibold ${theme.headingText}`}>Good to know before arriving</p>
                <p>
                  • Tables are held for 20 minutes past reservation time.
                  <br />• Free heated parking available right beside the courtyard gate.
                  <br />• Need airport or Volvo stand pickup? Mention it in your request note.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
