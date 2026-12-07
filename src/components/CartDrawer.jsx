import { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Truck,
  Store,
  ShoppingBag,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  theme,
}) {
  const [fulfillment, setFulfillment] = useState('delivery'); // 'delivery' | 'pickup'
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [orderReceipt, setOrderReceipt] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gstAmount = Math.round(subtotal * 0.05);
  const deliveryFee = fulfillment === 'delivery' && subtotal > 0 ? 40 : 0;
  const grandTotal = subtotal + gstAmount + deliveryFee;

  const handleCheckout = (e) => {
    e.preventDefault();
    const cleanedPhone = customerPhone.replace(/\D/g, '');
    if (!customerName.trim()) {
      setCheckoutError('Please enter your name for the order.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setCheckoutError('Please enter a valid 10-digit WhatsApp or mobile number.');
      return;
    }
    if (fulfillment === 'delivery' && !address.trim()) {
      setCheckoutError('Please enter your hotel, cottage, or local delivery landmark.');
      return;
    }

    setCheckoutError('');
    const orderId = `CH-${Math.floor(1000 + Math.random() * 9000)}`;
    const normalizedPhone = cleanedPhone.length === 10 ? `91${cleanedPhone}` : cleanedPhone;

    const lines = [
      `*ORDER #${orderId} — CEDAR & HEARTH*`,
      `Mode: ${fulfillment === 'delivery' ? 'Local Delivery' : 'Self-Pickup at Counter'}`,
      `Guest: ${customerName.trim()} (+${normalizedPhone})`,
      fulfillment === 'delivery'
        ? `Drop Location: ${address.trim()}`
        : 'Pickup: Cedar & Hearth Courtyard, Old Manali',
      '',
      ...cartItems.map((i) => `• ${i.quantity}x ${i.name} — ₹${i.price * i.quantity}`),
      '',
      `Subtotal: ₹${subtotal}`,
      `GST (5%): ₹${gstAmount}`,
      deliveryFee > 0 ? `Delivery Fee: ₹${deliveryFee}` : 'Pickup Fee: Free',
      `*Total Payable (UPI/Card/Cash): ₹${grandTotal}*`,
    ].join('\n');

    setOrderReceipt({
      orderId,
      grandTotal,
      fulfillment,
      eta: fulfillment === 'delivery' ? '25–35 mins' : '15–18 mins',
      waUrl: `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(lines)}`,
      summaryText: lines,
    });
    onClearCart();
  };

  const handleResetAndClose = () => {
    setOrderReceipt(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag"
    >
      <div className="flex-1" onClick={handleResetAndClose} />

      <aside
        className={`flex h-full w-full max-w-md flex-col border-l shadow-2xl ${theme.drawerBg}`}
      >
        {/* Drawer Header */}
        <div
          className={`flex items-center justify-between border-b px-6 py-4 ${theme.drawerHeaderBg}`}
        >
          <div className="flex items-center gap-2.5">
            <ShoppingBag className={`h-5 w-5 ${theme.accentText}`} />
            <div>
              <h3 className={`text-base font-bold ${theme.headingText}`}>Your Order Bag</h3>
              <p className={`text-xs ${theme.mutedText}`}>
                Freshly prepared in our Old Manali kitchen
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className={`rounded-full border p-2 transition-colors cursor-pointer ${theme.outlineBtn}`}
            aria-label="Close order bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderReceipt ? (
            <div className="space-y-5">
              <div
                className={`rounded-2xl border p-5 text-center ${
                  theme.isNight
                    ? 'border-[#3E7A58]/40 bg-[#1B3325]/60'
                    : 'border-[#3F5E45]/30 bg-[#3F5E45]/10'
                }`}
              >
                <CheckCircle2
                  className={`mx-auto h-10 w-10 ${
                    theme.isNight ? 'text-[#7ED4AD]' : 'text-[#3F5E45]'
                  }`}
                />
                <p
                  className={`mt-3 text-xs font-semibold uppercase tracking-wider ${
                    theme.isNight ? 'text-[#9FE6C5]' : 'text-[#314B36]'
                  }`}
                >
                  Order Sent to Kitchen
                </p>
                <h4 className={`mt-1 font-display text-2xl font-bold ${theme.headingText}`}>
                  Order #{orderReceipt.orderId}
                </h4>
                <p className={`mt-2 text-xs ${theme.subText}`}>
                  Estimated {orderReceipt.fulfillment === 'delivery' ? 'delivery' : 'pickup ready'} in{' '}
                  <strong className={theme.headingText}>{orderReceipt.eta}</strong> • Total{' '}
                  <strong className={theme.headingText}>₹{orderReceipt.grandTotal}</strong>
                </p>
              </div>

              <div
                className={`rounded-2xl border p-4 text-xs leading-relaxed whitespace-pre-line ${theme.cardBg} ${theme.subText}`}
              >
                {orderReceipt.summaryText}
              </div>

              <div className="space-y-2.5">
                <a
                  href={orderReceipt.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2E6B47] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#245639]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Track Order on WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className={`w-full rounded-full border px-4 py-3 text-xs font-semibold transition-colors cursor-pointer ${theme.outlineBtn}`}
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl border ${theme.cardBg}`}
              >
                <ShoppingBag className={`h-7 w-7 ${theme.mutedText}`} />
              </div>
              <h4 className={`mt-4 text-base font-bold ${theme.headingText}`}>
                Your order bag is empty
              </h4>
              <p className={`mt-1.5 max-w-xs text-xs leading-relaxed ${theme.bodyText}`}>
                Add a warm Himachali Siddu Platter, wood-fired Pahadi pizza, or spiced apple latte
                from our kitchen menu.
              </p>
              <button
                type="button"
                onClick={onClose}
                className={`mt-6 rounded-full px-6 py-2.5 text-xs font-semibold cursor-pointer ${theme.accentButton}`}
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Delivery vs Self-Pickup Toggle */}
              <div className={`grid grid-cols-2 gap-2 rounded-2xl border p-1.5 ${theme.pillContainer}`}>
                <button
                  type="button"
                  onClick={() => setFulfillment('delivery')}
                  className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                    fulfillment === 'delivery' ? theme.pillActive : theme.pillInactive
                  }`}
                >
                  <Truck className="h-4 w-4" />
                  <span>Delivery (₹40)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillment('pickup')}
                  className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                    fulfillment === 'pickup' ? theme.pillActive : theme.pillInactive
                  }`}
                >
                  <Store className="h-4 w-4" />
                  <span>Self-Pickup (Free)</span>
                </button>
              </div>

              {/* Cart Items */}
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 ${theme.cardBg}`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className={`truncate text-sm font-semibold ${theme.headingText}`}>
                        {item.name}
                      </p>
                      <p className={`mt-0.5 text-xs ${theme.mutedText}`}>
                        ₹{item.price} each •{' '}
                        <span className={`font-semibold ${theme.headingText}`}>
                          ₹{item.price * item.quantity}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div
                        className={`flex items-center gap-1.5 rounded-full border p-1 ${theme.stepperWrap}`}
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          className={`flex h-6 w-6 items-center justify-center rounded-full cursor-pointer ${theme.stepperBtn}`}
                          aria-label={`Decrease ${item.name}`}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className={`min-w-[18px] text-center text-xs font-bold ${theme.headingText}`}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          className={`flex h-6 w-6 items-center justify-center rounded-full cursor-pointer ${theme.stepperBtn}`}
                          aria-label={`Increase ${item.name}`}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className={`rounded-lg p-1.5 transition-colors hover:bg-[#B9382C]/15 hover:text-[#E07A6E] cursor-pointer ${theme.mutedText}`}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Guest Details Form */}
              <form
                id="cart-checkout-form"
                onSubmit={handleCheckout}
                className={`space-y-3 border-t pt-5 ${theme.divider}`}
              >
                <p className={`text-xs font-semibold uppercase tracking-wider ${theme.mutedText}`}>
                  Your Details
                </p>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your Name"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:ring-2 ${theme.inputBg} ${theme.accentRing}`}
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="WhatsApp / Phone (e.g. 98160 12345)"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:ring-2 ${theme.inputBg} ${theme.accentRing}`}
                />
                {fulfillment === 'delivery' && (
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Hotel / Homestay / Street in Manali"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:ring-2 ${theme.inputBg} ${theme.accentRing}`}
                  />
                )}
                {checkoutError && (
                  <p className="rounded-xl border border-[#B9382C]/35 bg-[#B9382C]/12 px-3 py-2 text-xs text-[#E07A6E]">
                    {checkoutError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer Totals */}
        {!orderReceipt && cartItems.length > 0 && (
          <div className={`border-t px-6 py-4 ${theme.drawerHeaderBg}`}>
            <div className="space-y-1.5 text-xs">
              <div className={`flex justify-between ${theme.bodyText}`}>
                <span>Item Subtotal</span>
                <span className={`font-semibold ${theme.headingText}`}>₹{subtotal}</span>
              </div>
              <div className={`flex justify-between ${theme.bodyText}`}>
                <span>GST (5%)</span>
                <span className={`font-semibold ${theme.headingText}`}>₹{gstAmount}</span>
              </div>
              <div className={`flex justify-between ${theme.bodyText}`}>
                <span>{fulfillment === 'delivery' ? 'Local Delivery' : 'Counter Pickup'}</span>
                <span className={`font-semibold ${theme.headingText}`}>
                  {deliveryFee > 0 ? `₹${deliveryFee}` : 'Free'}
                </span>
              </div>
              <div
                className={`flex justify-between border-t pt-2 text-sm font-bold ${theme.divider} ${theme.headingText}`}
              >
                <span>Total Payable</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            <button
              type="submit"
              form="cart-checkout-form"
              className={`mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition-all cursor-pointer ${theme.accentButton}`}
            >
              <span>Place Order • ₹{grandTotal}</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
