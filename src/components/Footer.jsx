import { Trees, MessageCircle, Phone, MapPin } from 'lucide-react';

export default function Footer({ theme }) {
  const whatsappUrl = `https://wa.me/919816000000?text=${encodeURIComponent(
    'Hi Cedar & Hearth! I have a question about visiting you in Himachal.'
  )}`;

  return (
    <footer className={`pt-14 pb-24 md:pb-14 transition-colors duration-300 ${theme.footerBg}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <Trees className={`h-5 w-5 ${theme.accentTextLight}`} />
              <span className="font-display text-2xl font-semibold text-white">
                Cedar &amp; Hearth
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#C4B8A9]">
              A mountain kitchen, handcrafted cottage stay, and cedar sauna club rooted in the slow
              rhythms of Himachal Pradesh.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2E6B47] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#245639]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Message Us on WhatsApp</span>
              </a>
              <a
                href="tel:+919816000000"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-white/10"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>+91 98160 00000</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 text-xs sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="font-semibold uppercase tracking-wider text-white">Old Manali</p>
              <p className="mt-2 flex items-start gap-1.5 leading-relaxed text-[#C4B8A9]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Apple Orchard Lane, Near Manu Temple Rd
              </p>
              <p className="mt-1.5 text-[#9D9082]">7:00 AM – 10:30 PM</p>
            </div>

            <div>
              <p className="font-semibold uppercase tracking-wider text-white">Mashobra, Shimla</p>
              <p className="mt-2 flex items-start gap-1.5 leading-relaxed text-[#C4B8A9]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Craignano Road, Mashobra Ridge
              </p>
              <p className="mt-1.5 text-[#9D9082]">7:30 AM – 10:00 PM</p>
            </div>

            <div>
              <p className="font-semibold uppercase tracking-wider text-white">Dharamkot</p>
              <p className="mt-2 flex items-start gap-1.5 leading-relaxed text-[#C4B8A9]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Gallu Devi Rd, Upper Dharamkot
              </p>
              <p className="mt-1.5 text-[#9D9082]">6:00 AM – 9:30 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[#9D9082] sm:flex-row">
          <p>© {new Date().getFullYear()} Cedar &amp; Hearth Hospitality • Himachal Pradesh</p>
          <p>Kitchen • Cottages • Gym &amp; Cedar Sauna</p>
        </div>
      </div>
    </footer>
  );
}
