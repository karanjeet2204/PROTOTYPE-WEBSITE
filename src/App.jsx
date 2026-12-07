import { useMemo, useState } from 'react';
import Snowfall from 'react-snowfall';
import { FallingLeaves } from 'falling-leaves/react';
import { detectSeasonFromMonth, SEASON_THEMES } from './data/showcaseData';
import WinterAuroraBackground from './components/WinterAuroraBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingSection from './components/BookingSection';
import MenuStorefront from './components/MenuStorefront';
import CartDrawer from './components/CartDrawer';
import MembershipsSection from './components/MembershipsSection';
import LocalSeoProof from './components/LocalSeoProof';
import MobileStickyBar from './components/MobileStickyBar';
import Footer from './components/Footer';

const FALL_LEAF_SHAPES = ['maple'];
const SNOW_RADIUS = [1.0, 2.8];
const SNOW_SPEED = [0.5, 1.5];
const SNOW_WIND = [-0.25, 0.55];
const SNOW_STYLE = {
  position: 'fixed',
  width: '100vw',
  height: '100vh',
  pointerEvents: 'none',
  zIndex: 30,
};

export default function App() {
  const autoDetectedSeason = useMemo(() => detectSeasonFromMonth(), []);
  const [season, setSeason] = useState(autoDetectedSeason);
  const [experience, setExperience] = useState('all');
  const [bookingTab, setBookingTab] = useState('table');
  const [cartItems, setCartItems] = useState([
    {
      id: 'siddu-platter',
      name: 'Himachali Siddu Platter',
      price: 380,
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const theme = SEASON_THEMES[season];
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleExperienceChange = (nextExperience) => {
    setExperience(nextExperience);
    if (nextExperience === 'restaurant') setBookingTab('table');
    if (nextExperience === 'hotel') setBookingTab('room');
    if (nextExperience === 'gym') setBookingTab('gym');
  };

  const handleAddToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((entry) => entry.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, quantity: nextQty } : entry))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className={`relative min-h-screen transition-colors duration-500 ${theme.pageBg}`}>
      {/* Winter Night Starfield & Aurora Borealis Background */}
      {season === 'winter' && <WinterAuroraBackground />}

      {/* Seasonal Ambient Particle Canvas (non-intrusive pointer-events-none overlay) */}
      {season === 'winter' && (
        <Snowfall
          snowflakeCount={65}
          color="#f2f7f5"
          radius={SNOW_RADIUS}
          speed={SNOW_SPEED}
          wind={SNOW_WIND}
          style={SNOW_STYLE}
        />
      )}

      {season === 'fall' && (
        <FallingLeaves
          fullScreen
          shapes={FALL_LEAF_SHAPES}
          count={24}
          opacity={0.85}
          zIndex={30}
          speed={[0.6, 1.4]}
          wind={[-0.2, 0.7]}
        />
      )}

      {/* Sticky Top Navigation */}
      <Navbar
        season={season}
        autoDetectedSeason={autoDetectedSeason}
        onSeasonChange={setSeason}
        theme={theme}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Customer-Facing Business Sections */}
      <main className="relative z-10">
        <Hero
          experience={experience}
          onExperienceChange={handleExperienceChange}
          onSelectBookingTab={setBookingTab}
          theme={theme}
        />

        <BookingSection
          activeTab={bookingTab}
          onTabChange={setBookingTab}
          theme={theme}
        />

        <MenuStorefront
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
          onOpenCart={() => setIsCartOpen(true)}
          theme={theme}
        />

        <MembershipsSection theme={theme} />

        <LocalSeoProof theme={theme} />
      </main>

      <Footer theme={theme} />

      {/* Slide-out Order Bag Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        theme={theme}
      />

      {/* Mobile Bottom Quick Action Bar */}
      <MobileStickyBar
        theme={theme}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />
    </div>
  );
}
