import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  OFFICIAL_MENU,
  RESTAURANT_INFO,
  formatPKR,
  type MenuItem,
} from '../data/menuData';

interface CartDrawerProps {
  isOpen: boolean;
  cart: Record<string, number>;
  onClose: () => void;
  onAddItem: (itemId: string) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearCart: () => void;
}

type OrderMode = 'Delivery' | 'Pickup';

const POPULAR_SAUCE_IDS = [
  'smoky-bbq-sauce',
  'mushroom-sauce',
  'chipotle-sauce',
  'peri-peri-sauce',
  'garlic-mayo-sauce',
  'tarragon-sauce',
];

export function CartDrawer({
  isOpen,
  cart,
  onClose,
  onAddItem,
  onUpdateQty,
  onClearCart,
}: CartDrawerProps) {
  const [orderMode, setOrderMode] = useState<OrderMode>('Delivery');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [readyToSend, setReadyToSend] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const cartEntries = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = OFFICIAL_MENU.find((m) => m.id === id);
        return item ? { item, qty } : null;
      })
      .filter((entry): entry is { item: MenuItem; qty: number } => entry !== null);
  }, [cart]);

  const grandTotal = useMemo(
    () => cartEntries.reduce((sum, { item, qty }) => sum + item.price * qty, 0),
    [cartEntries],
  );

  const quickSauces = useMemo(
    () =>
      POPULAR_SAUCE_IDS.map((id) => OFFICIAL_MENU.find((m) => m.id === id)).filter(
        (m): m is MenuItem => Boolean(m),
      ),
    [],
  );

  // Build exact formatted WhatsApp message requested by the client
  const whatsappMessage = useMemo(() => {
    const itemLines = cartEntries.map(({ item, qty }) =>
      [
        `${item.name} × ${qty}`,
        `Individual Price: ${formatPKR(item.price)}`,
        `Item Subtotal: ${formatPKR(item.price * qty)}`,
      ].join('\n'),
    );

    const sections = [
      'MR TEXAS GRILL – NEW ORDER',
      '',
      `Customer Name: ${customerName.trim() || '(Not entered)'}`,
      `Phone Number: ${phone.trim() || '(Not entered)'}`,
      `Order Type: ${orderMode}`,
      '',
      'Selected Items:',
      itemLines.join('\n\n'),
      '',
      `Grand Total: ${formatPKR(grandTotal)}`,
      '',
      `Delivery Address: ${
        orderMode === 'Delivery'
          ? address.trim() || '(Not entered)'
          : 'Pickup from 974, Near Khokar Chowk, Block L, Johar Town, Lahore'
      }`,
    ];

    if (notes.trim()) {
      sections.push('', `Notes: ${notes.trim()}`);
    }

    return sections.join('\n');
  }, [cartEntries, customerName, phone, orderMode, grandTotal, address, notes]);

  const whatsappCheckoutHref = useMemo(
    () =>
      `https://wa.me/${RESTAURANT_INFO.phoneInternational}?text=${encodeURIComponent(
        whatsappMessage,
      )}`,
    [whatsappMessage],
  );

  if (!isOpen) return null;

  const validateFields = (): boolean => {
    if (customerName.trim().length < 2) {
      setFormError('Please enter your name.');
      return false;
    }
    const cleanPhone = phone.replace(/[\s-]/g, '');
    if (cleanPhone.length < 10) {
      setFormError('Please enter a valid mobile number (e.g. 0300-1234567).');
      return false;
    }
    if (orderMode === 'Delivery' && address.trim().length < 6) {
      setFormError('Please enter your delivery address in Lahore.');
      return false;
    }
    setFormError('');
    return true;
  };

  const handlePrepareWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartEntries.length === 0) return;
    if (!validateFields()) return;
    setReadyToSend(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      setCopiedMsg(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your Mr Texas Grill Cart"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/12 bg-[#0E0B09] text-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FFB800]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold">
              {readyToSend ? 'Send Order on WhatsApp' : 'Your Order Cart'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#BDBDBD] transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {cartEntries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="h-11 w-11 text-[#666666]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                Your cart is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#BDBDBD]">
                Browse the Mr Texas Grill menu to add appetizers, stuffed chicken, sandwiches,
                beverages, or sauces.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="mt-6 inline-flex h-10 items-center rounded-lg bg-[#D71920] px-5 text-sm font-semibold text-white hover:bg-[#B8141A]"
              >
                Explore Our Menu
              </a>
            </div>
          ) : readyToSend ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-[#FFB800]/35 bg-[#17110D] p-4">
                <p className="text-xs font-semibold text-[#FFB800]">
                  Pending Restaurant Confirmation
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#E5E5E5]">
                  Tap the button below to send your order directly to Mr Texas Grill on
                  WhatsApp ({RESTAURANT_INFO.phoneDisplay}). Your order is only confirmed once
                  our team replies and confirms availability and delivery time.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#140F0C] p-4">
                <p className="mb-2 text-xs font-semibold text-[#BDBDBD]">
                  WhatsApp Message Preview
                </p>
                <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#F5EFEA]">
                  {whatsappMessage}
                </pre>
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href={whatsappCheckoutHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 text-sm font-bold text-[#090909] transition-colors hover:bg-[#20BD5A]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Order on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#FFB800]/45 bg-[#17110D] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#241B15]"
                >
                  {copiedMsg ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>Order Text Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#FFB800]" />
                      <span>Copy Order Message</span>
                    </>
                  )}
                </button>

                <a
                  href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-transparent px-4 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                >
                  <Phone className="h-4 w-4 text-[#FFB800]" aria-hidden="true" />
                  <span>Call {RESTAURANT_INFO.phoneRaw}</span>
                </a>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setReadyToSend(false)}
                    className="cursor-pointer text-xs font-medium text-[#BDBDBD] hover:text-white"
                  >
                    Edit Order Details
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClearCart();
                      setReadyToSend(false);
                    }}
                    className="cursor-pointer text-xs font-medium text-[#D71920] hover:underline"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized List */}
              <ul className="divide-y divide-white/8">
                {cartEntries.map(({ item, qty }) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 py-3.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {item.name}
                      </p>
                      <p className="mt-0.5 font-mono text-xs tabular-nums text-[#FFB800]">
                        {formatPKR(item.price)} × {qty} = {formatPKR(item.price * qty)}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <div className="inline-flex h-8 items-center rounded-md border border-white/15 bg-[#17110D]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease ${item.name}`}
                          className="flex h-full w-7 cursor-pointer items-center justify-center text-white hover:text-[#FFB800]"
                        >
                          {qty === 1 ? (
                            <Trash2 className="h-3.5 w-3.5 text-[#D71920]" />
                          ) : (
                            <Minus className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <span className="min-w-[1.5rem] text-center font-mono text-xs font-bold tabular-nums text-white">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase ${item.name}`}
                          className="flex h-full w-7 cursor-pointer items-center justify-center text-white hover:text-[#FFB800]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Quick Sauce Add-Ons (PKR 70) */}
              <div className="rounded-xl border border-white/10 bg-[#17110D] p-3.5">
                <p className="text-xs font-semibold text-[#FFB800]">
                  Add a House Sauce (PKR 70)
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {quickSauces.map((sauce) => (
                    <button
                      key={sauce.id}
                      type="button"
                      onClick={() => onAddItem(sauce.id)}
                      className="inline-flex h-8 cursor-pointer items-center gap-1 whitespace-nowrap rounded-md border border-white/12 bg-[#0E0B09] px-2.5 text-xs text-[#E5E5E5] transition-colors hover:border-[#FFB800]/60 hover:text-[#FFB800]"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      <span>{sauce.name.replace(' Sauce', '')}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Order Type Toggle: Delivery / Pickup */}
              <div>
                <p className="mb-2 text-xs font-semibold text-[#BDBDBD]">Order Type</p>
                <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-[#17110D] p-1">
                  {(['Delivery', 'Pickup'] as OrderMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setOrderMode(mode)}
                      className={`h-9 cursor-pointer whitespace-nowrap rounded-md text-xs font-semibold transition-colors ${
                        orderMode === mode
                          ? 'bg-[#D71920] text-white'
                          : 'text-[#BDBDBD] hover:text-white'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Customer Details Form */}
              <form id="whatsapp-order-form" onSubmit={handlePrepareWhatsApp} className="space-y-3">
                <div>
                  <label htmlFor="order-name" className="block text-xs font-medium text-[#E0D6CC]">
                    Customer Name
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-[#17110D] px-3 text-sm text-white placeholder:text-[#7A7A7A] focus:border-[#FFB800] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-xs font-medium text-[#E0D6CC]">
                    Phone Number
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-[#17110D] px-3 text-sm text-white placeholder:text-[#7A7A7A] focus:border-[#FFB800] focus:outline-none"
                  />
                </div>

                {orderMode === 'Delivery' && (
                  <div>
                    <label
                      htmlFor="order-address"
                      className="block text-xs font-medium text-[#E0D6CC]"
                    >
                      Delivery Address
                    </label>
                    <input
                      id="order-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Street, Block, Johar Town, Lahore"
                      className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-[#17110D] px-3 text-sm text-white placeholder:text-[#7A7A7A] focus:border-[#FFB800] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="order-notes" className="block text-xs font-medium text-[#E0D6CC]">
                    Special Instructions (Optional)
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Choice of sauce, spice note, etc."
                    className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-[#17110D] px-3 text-sm text-white placeholder:text-[#7A7A7A] focus:border-[#FFB800] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-400">
                    {formError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Sticky Checkout Footer */}
        {!readyToSend && cartEntries.length > 0 && (
          <div className="border-t border-white/10 bg-[#17110D] px-5 py-4">
            <div className="flex items-baseline justify-between text-base font-bold text-white">
              <span>Grand Total</span>
              <span className="font-mono tabular-nums text-[#FFB800]">
                {formatPKR(grandTotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#BDBDBD]">
              Final confirmation &amp; delivery charges (if any) are confirmed directly by Mr Texas
              Grill on WhatsApp.
            </p>

            <button
              type="submit"
              form="whatsapp-order-form"
              className="mt-3.5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#FFB800] px-5 text-sm font-bold text-[#090909] transition-colors hover:bg-[#FFC933] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Review &amp; Order on WhatsApp</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
