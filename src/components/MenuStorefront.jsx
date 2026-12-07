import { useState } from 'react';
import { Plus, Minus, ShoppingBag, Clock, Flame, UtensilsCrossed } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/showcaseData';

export default function MenuStorefront({
  cartItems,
  onAddToCart,
  onUpdateQty,
  onOpenCart,
  theme,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [brokenImages, setBrokenImages] = useState({});

  const filteredItems =
    selectedCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const getItemQty = (id) => {
    const found = cartItems.find((entry) => entry.id === id);
    return found ? found.quantity : 0;
  };

  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section
      id="ordering"
      className={`border-b py-16 transition-colors duration-300 sm:py-24 ${theme.sectionSecondary}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${theme.accentBadge}`}
            >
              Fresh From Our Kitchen
            </span>
            <h2
              className={`mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl ${theme.headingText}`}
            >
              Order Online for Delivery or Counter Pickup
            </h2>
            <p className={`mt-3 text-sm leading-relaxed sm:text-base ${theme.bodyText}`}>
              Prepared fresh to order in our Old Manali kitchen. Enjoy menu prices with no markup—pick
              up warm at the courtyard bar or deliver to your hotel or cottage.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-3 self-start rounded-2xl border px-4 py-3 text-xs lg:self-auto ${theme.cardBg} ${theme.bodyText}`}
          >
            <Clock className={`h-5 w-5 shrink-0 ${theme.accentText}`} />
            <div>
              <p className={`font-semibold ${theme.headingText}`}>Hot Pickup in 15–20 mins</p>
              <p>Local town delivery in 30 mins • 5% GST only</p>
            </div>
          </div>
        </div>

        {/* Category Filter Pills & Open Bag Button */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                    isActive ? theme.pillActive : theme.pillSurfaceInactive
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {cartItems.length > 0 && (
            <button
              type="button"
              onClick={onOpenCart}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all cursor-pointer ${theme.accentButton}`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>View Order Bag (₹{cartSubtotal})</span>
            </button>
          )}
        </div>

        {/* Menu Cards Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const qty = getItemQty(item.id);
            const hasBrokenImage = brokenImages[item.id];

            return (
              <article
                key={item.id}
                className={`group flex flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${theme.cardBg}`}
              >
                <div
                  className={`relative h-52 w-full overflow-hidden ${
                    theme.isNight ? 'bg-[#0C1210]' : 'bg-[#E9E1D4]'
                  }`}
                >
                  {!hasBrokenImage ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full flex-col items-center justify-center gap-2 ${theme.mutedText}`}
                    >
                      <UtensilsCrossed className="h-8 w-8" />
                      <span className="text-xs font-medium">{item.category}</span>
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E]/75 via-transparent to-transparent" />

                  <span className="absolute top-3 left-3 rounded-full bg-[#FAF7F2]/95 px-3 py-1 text-[11px] font-semibold text-[#1F1A17] shadow-xs">
                    {item.tag}
                  </span>

                  <span className="absolute top-3 right-3 rounded-full bg-[#1F1A17]/85 px-2.5 py-1 text-[11px] font-medium text-[#FAF7F2]">
                    {item.diet}
                  </span>

                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between text-xs text-[#FAF7F2]">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#1F1A17]/80 px-2.5 py-1">
                      <Clock className="h-3.5 w-3.5" />
                      {item.prepTime}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#1F1A17]/80 px-2.5 py-1">
                      <Flame className="h-3.5 w-3.5 text-[#F3B38A]" />
                      {item.calories}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className={`text-lg font-bold ${theme.headingText}`}>{item.name}</h3>
                      <span className={`shrink-0 font-display text-2xl font-bold ${theme.headingText}`}>
                        ₹{item.price}
                      </span>
                    </div>
                    <p className={`mt-2 text-xs leading-relaxed sm:text-sm ${theme.bodyText}`}>
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`mt-5 flex items-center justify-between border-t pt-4 ${theme.divider}`}
                  >
                    <span className={`text-[11px] font-medium ${theme.mutedText}`}>
                      Prepared fresh to order
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${theme.accentButton}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add to Bag</span>
                      </button>
                    ) : (
                      <div
                        className={`inline-flex items-center gap-2 rounded-full border p-1 ${theme.stepperWrap}`}
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, qty - 1)}
                          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors cursor-pointer ${theme.stepperBtn}`}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className={`min-w-[20px] text-center text-xs font-bold ${theme.headingText}`}>
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, qty + 1)}
                          className={`flex h-7 w-7 items-center justify-center rounded-full font-bold text-white transition-colors cursor-pointer ${theme.accentBg} ${theme.accentBgHover}`}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
