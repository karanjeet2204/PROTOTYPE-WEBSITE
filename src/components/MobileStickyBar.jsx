import { Phone, CalendarCheck, MessageCircle, ShoppingBag } from 'lucide-react';

export default function MobileStickyBar({ theme, cartCount, onOpenCart }) {
  const whatsappUrl = `https://wa.me/919816000000?text=${encodeURIComponent(
    'Hi Cedar & Hearth! I would like to inquire about a table, cottage stay, or sauna session.'
  )}`;

  return (
    <div
      className={`fixed right-0 bottom-0 left-0 z-40 border-t px-3 py-2.5 md:hidden ${
        theme.isNight ? '' : 'backdrop-blur-md'
      } ${theme.mobileBarBg}`}
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href="tel:+919816000000"
          className={`flex items-center justify-center gap-1.5 rounded-full border py-2.5 text-xs font-semibold active:scale-95 ${theme.mobileCallBtn}`}
        >
          <Phone className={`h-4 w-4 ${theme.accentText}`} />
          <span>Call</span>
        </a>

        {cartCount > 0 ? (
          <button
            type="button"
            onClick={onOpenCart}
            className={`flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold active:scale-95 cursor-pointer ${theme.accentButton}`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag ({cartCount})</span>
          </button>
        ) : (
          <a
            href="#booking"
            className={`flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold active:scale-95 ${theme.accentButton}`}
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Reserve</span>
          </a>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full bg-[#2E6B47] py-2.5 text-xs font-semibold text-white active:scale-95"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
