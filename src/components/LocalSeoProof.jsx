import { useState } from 'react';
import { Star, MapPin, Clock, Heart, Navigation, CheckCircle2 } from 'lucide-react';
import {
  BRANCH_LOCATIONS,
  GOOGLE_REVIEWS,
  INSTAGRAM_POSTS,
} from '../data/showcaseData';

export default function LocalSeoProof({ theme }) {
  const [selectedBranch, setSelectedBranch] = useState('manali');
  const [brokenPosts, setBrokenPosts] = useState({});
  const branch = BRANCH_LOCATIONS[selectedBranch];

  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    branch.fullTitle + ' ' + branch.address
  )}`;

  return (
    <section
      id="reviews"
      className={`border-b py-16 transition-colors duration-300 sm:py-24 ${theme.sectionSecondary}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Branch Location Tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${theme.accentBadge}`}
            >
              Guest Stories &amp; Directions
            </span>
            <h2
              className={`mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl ${theme.headingText}`}
            >
              Loved by Travelers &amp; Mountain Locals
            </h2>
            <p className={`mt-3 text-sm leading-relaxed sm:text-base ${theme.bodyText}`}>
              Visit us across Old Manali, Mashobra (Shimla), and Dharamkot. Rated 4.9 stars on
              Google Maps across 412 guest visits.
            </p>
          </div>

          {/* Branch Switcher */}
          <div
            className={`inline-flex flex-wrap gap-1.5 rounded-2xl border p-1.5 ${theme.pillContainer}`}
          >
            {Object.values(BRANCH_LOCATIONS).map((item) => {
              const isActive = selectedBranch === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedBranch(item.id)}
                  className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                    isActive ? theme.pillActive : theme.pillInactive
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Top Grid: Google Reviews + Selected Branch Visit Card */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Reviews (Left 7 cols) */}
          <div className={`rounded-3xl border p-6 sm:p-8 lg:col-span-7 ${theme.cardBg}`}>
            <div
              className={`flex flex-wrap items-center justify-between gap-4 border-b pb-6 ${theme.divider}`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 flex-col items-center justify-center rounded-2xl border ${
                    theme.isNight
                      ? 'border-[#544427] bg-[#241D11]'
                      : 'border-[#E6C999] bg-[#FDF6E9]'
                  }`}
                >
                  <span className={`font-display text-2xl font-bold ${theme.headingText}`}>4.9</span>
                  <div className="flex items-center gap-0.5 text-[#D89A3C]">
                    <Star className="h-3 w-3 fill-[#D89A3C]" />
                    <Star className="h-3 w-3 fill-[#D89A3C]" />
                    <Star className="h-3 w-3 fill-[#D89A3C]" />
                    <Star className="h-3 w-3 fill-[#D89A3C]" />
                    <Star className="h-3 w-3 fill-[#D89A3C]" />
                  </div>
                </div>
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${theme.mutedText}`}
                  >
                    Google Guest Rating
                  </p>
                  <h3 className={`text-lg font-bold ${theme.headingText}`}>
                    412 Verified Reviews Across Himachal
                  </h3>
                  <p className={`text-xs ${theme.bodyText}`}>
                    Most mentioned: Warm Siddu, Courtyard Firepit &amp; Mountain Suites
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {GOOGLE_REVIEWS.map((review) => (
                <div
                  key={review.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 ${theme.cardSubBg}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-0.5 text-[#D89A3C]">
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-[#D89A3C]" />
                        ))}
                      </div>
                      <span className={`text-[10px] ${theme.mutedText}`}>{review.date}</span>
                    </div>
                    <p className={`mt-3 text-xs leading-relaxed ${theme.subText}`}>
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  <div className={`mt-4 border-t pt-3 ${theme.divider}`}>
                    <p className={`text-xs font-bold ${theme.headingText}`}>{review.author}</p>
                    <p className={`text-[11px] ${theme.mutedText}`}>{review.origin}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Branch Directions & Hours (Right 5 cols) */}
          <div
            className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-8 lg:col-span-5 ${theme.cardBg}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-semibold uppercase tracking-wider ${theme.mutedText}`}
                >
                  Visit Our House
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    theme.isNight
                      ? 'bg-[#261F12] text-[#E6B86E]'
                      : 'bg-[#FDF6E9] text-[#9A6518]'
                  }`}
                >
                  <Star className="h-3 w-3 fill-[#D89A3C] text-[#D89A3C]" />
                  {branch.rating} ({branch.reviewCount})
                </span>
              </div>

              <h3 className={`mt-2 font-display text-2xl font-bold ${theme.headingText}`}>
                {branch.fullTitle}
              </h3>

              <div className={`mt-5 space-y-3.5 text-sm ${theme.subText}`}>
                <div className="flex items-start gap-3">
                  <MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} />
                  <span>{branch.address}</span>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} />
                  <span>{branch.hours}</span>
                </div>
              </div>

              <div className={`mt-5 rounded-2xl border p-4 ${theme.cardSubBg}`}>
                <p className={`text-xs font-semibold ${theme.headingText}`}>Available Here</p>
                <p className={`mt-1 text-xs ${theme.bodyText}`}>{branch.facilities}</p>
                <div className="mt-3 space-y-1.5">
                  {branch.nearby.map((note) => (
                    <div
                      key={note}
                      className={`flex items-center gap-2 text-xs ${theme.subText}`}
                    >
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          theme.isNight ? 'text-[#7ED4AD]' : 'text-[#3F5E45]'
                        }`}
                      />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <a
              href={mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition-all ${theme.accentButton}`}
            >
              <Navigation className="h-4 w-4" />
              <span>Open Directions in Google Maps</span>
            </a>
          </div>
        </div>

        {/* Community Instagram Photo Grid */}
        <div className={`mt-10 rounded-3xl border p-6 sm:p-8 ${theme.cardBg}`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl border ${theme.accentBorder} ${theme.accentBgSoft}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-5 w-5 ${theme.accentText}`}
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </div>
              <div>
                <h3 className={`text-base font-bold ${theme.headingText}`}>
                  @cedarandhearth.hp
                </h3>
                <p className={`text-xs ${theme.mutedText}`}>
                  Snapshots from the courtyard, wood-fired oven &amp; orchard mornings
                </p>
              </div>
            </div>
            <span
              className={`rounded-full border px-3.5 py-1 text-xs font-medium ${theme.badgeSoft}`}
            >
              Tag us on your mountain trip
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_POSTS.map((post) => (
              <div
                key={post.id}
                className={`group relative aspect-square overflow-hidden rounded-2xl border ${
                  theme.isNight
                    ? 'border-[#25322C] bg-[#0C1210]'
                    : 'border-[#E5DDD0] bg-[#EFE8DC]'
                }`}
              >
                {!brokenPosts[post.id] ? (
                  <img
                    src={post.image}
                    alt={post.caption}
                    loading="lazy"
                    onError={() =>
                      setBrokenPosts((prev) => ({ ...prev, [post.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full items-center justify-center p-3 text-center text-[11px] ${theme.mutedText}`}
                  >
                    {post.caption}
                  </div>
                )}
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#12100E]/85 via-[#12100E]/20 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="line-clamp-2 text-[11px] font-medium text-white">
                    {post.caption}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#F3B38A]">
                    <Heart className="h-3 w-3 fill-[#E8886F] text-[#E8886F]" />
                    {post.likes}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
