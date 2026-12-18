import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { MENU_CATEGORIES, RESTAURANT_INFO } from '../data/menuData';
import { BrandLogo } from './Navbar';

export function ContactAndFooter() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [inquiryHref, setInquiryHref] = useState<string | null>(null);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handlePrepareInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName.trim().length < 2) {
      setContactError('Please enter your name.');
      return;
    }
    if (contactMessage.trim().length < 5) {
      setContactError('Please enter your message or question.');
      return;
    }
    setContactError('');
    const text = [
      'MR TEXAS GRILL – CUSTOMER INQUIRY',
      `Name: ${contactName.trim()}`,
      contactPhone.trim() ? `Phone: ${contactPhone.trim()}` : '',
      `Message: ${contactMessage.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setInquiryHref(
      `https://wa.me/${RESTAURANT_INFO.phoneInternational}?text=${encodeURIComponent(text)}`,
    );
  };

  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="border-b border-white/10 bg-[#090909] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#FFB800]">Visit or Reach Us</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Contact <span className="italic text-[#FFB800]">Mr Texas Grill</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#BDBDBD]">
              Dine in with family and friends near Khokar Chowk in Johar Town, or call /
              message us on WhatsApp for takeaway and delivery until 1:00 AM.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Location Details + Embedded Map */}
            <div className="space-y-5 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-[#17110D] p-5 sm:col-span-3">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#FFB800]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#FFB800]">Address</p>
                        <p className="mt-1 text-sm font-medium text-white">
                          {RESTAURANT_INFO.fullAddress}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#0E0B09] px-3 text-xs font-medium text-white transition-colors hover:border-[#FFB800]/60"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#FFB800]" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <a
                        href={RESTAURANT_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#FFB800] px-3.5 text-xs font-bold text-[#090909] transition-colors hover:bg-[#FFC933]"
                      >
                        <span>Get Directions</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                <a
                  href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#17110D] p-4 transition-colors hover:border-[#FFB800]/50"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FFB800]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#BDBDBD]">Click to Call</p>
                    <p className="mt-1 font-mono text-sm font-bold tabular-nums text-white">
                      {RESTAURANT_INFO.phoneRaw}
                    </p>
                  </div>
                </a>

                <a
                  href={RESTAURANT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#17110D] p-4 transition-colors hover:border-[#25D366]/60"
                >
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#25D366]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#BDBDBD]">WhatsApp</p>
                    <p className="mt-1 text-sm font-bold text-white">Chat Now</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#17110D] p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FFB800]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#BDBDBD]">Closing Time</p>
                    <p className="mt-1 font-mono text-sm font-bold tabular-nums text-white">
                      {RESTAURANT_INFO.closingTimeShort}
                    </p>
                  </div>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="overflow-hidden rounded-xl border border-white/12 bg-[#17110D]">
                <iframe
                  title="Mr Texas Grill Johar Town Lahore Location Map"
                  src={RESTAURANT_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0"
                />
              </div>
            </div>

            {/* Right Column: Direct WhatsApp Contact Form */}
            <div className="rounded-xl border border-white/10 bg-[#17110D] p-6 lg:col-span-5">
              <h3 className="font-display text-xl font-bold text-white">
                Send Us a Message
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#BDBDBD]">
                Questions about group seating, takeaway timing, or menu sauces? Prepare your
                message here and send it straight to our WhatsApp desk.
              </p>

              <form onSubmit={handlePrepareInquiry} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#E0D6CC]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => {
                      setContactName(e.target.value);
                      setInquiryHref(null);
                    }}
                    placeholder="Enter your name"
                    className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-[#0E0B09] px-3 text-sm text-white placeholder:text-[#7A7A7A] focus:border-[#FFB800] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-[#E0D6CC]">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => {
                      setContactPhone(e.target.value);
                      setInquiryHref(null);
                    }}
                    placeholder="03XX-XXXXXXX"
                    className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-[#0E0B09] px-3 text-sm text-white placeholder:text-[#7A7A7A] focus:border-[#FFB800] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#E0D6CC]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => {
                      setContactMessage(e.target.value);
                      setInquiryHref(null);
                    }}
                    placeholder="Ask about dining tables, takeaway orders, or directions..."
                    className="mt-1 w-full rounded-lg border border-white/12 bg-[#0E0B09] p-3 text-sm text-white placeholder:text-[#7A7A7A] focus:border-[#FFB800] focus:outline-none"
                  />
                </div>

                {contactError && (
                  <p role="alert" className="text-xs font-medium text-red-400">
                    {contactError}
                  </p>
                )}

                {inquiryHref ? (
                  <a
                    href={inquiryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 text-sm font-bold text-[#090909] transition-colors hover:bg-[#20BD5A]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Open WhatsApp to Send Message</span>
                  </a>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D71920] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#B8141A]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Continue to WhatsApp</span>
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Dark Footer */}
      <footer className="bg-[#090909] py-14 text-sm text-[#BDBDBD]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand Column */}
            <div>
              <a href="#home" className="inline-flex items-center" aria-label="Mr Texas Grill Home">
                <BrandLogo className="h-16 w-auto" />
              </a>
              <p className="mt-3 font-display text-base font-semibold italic text-[#FFB800]">
                {RESTAURANT_INFO.taglineLeft} {RESTAURANT_INFO.taglineRight}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#BDBDBD]">
                Delicious BBQ, mouth-watering grills, stuffed chicken, sandwiches, and house
                sauces in Johar Town, Lahore.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display text-base font-bold text-white">Quick Links</h3>
              <ul className="mt-3 space-y-2 text-xs">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'Menu', href: '#menu' },
                  { label: 'About Us', href: '#about' },
                  { label: 'Gallery', href: '#gallery' },
                  { label: 'Reviews', href: '#reviews' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#FFB800]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Menu Categories */}
            <div>
              <h3 className="font-display text-base font-bold text-white">Menu Categories</h3>
              <ul className="mt-3 space-y-2 text-xs">
                {MENU_CATEGORIES.map((category) => (
                  <li key={category}>
                    <a
                      href="#menu"
                      className="transition-colors hover:text-[#FFB800]"
                    >
                      {category}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-display text-base font-bold text-white">Contact</h3>
              <ul className="mt-3 space-y-2.5 text-xs">
                <li className="leading-relaxed">{RESTAURANT_INFO.fullAddress}</li>
                <li>
                  Phone:{' '}
                  <a
                    href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                    className="font-mono font-semibold tabular-nums text-white hover:text-[#FFB800]"
                  >
                    {RESTAURANT_INFO.phoneRaw}
                  </a>
                </li>
                <li>
                  Closing Time:{' '}
                  <span className="font-mono font-semibold tabular-nums text-white">
                    {RESTAURANT_INFO.closingTimeShort}
                  </span>
                </li>
                <li>
                  <a
                    href={RESTAURANT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#FFB800] hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp: {RESTAURANT_INFO.phoneDisplay}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#888888] sm:flex-row">
            <p>&copy; 2026 Mr Texas Grill. All Rights Reserved.</p>
            <p>Block L, Johar Town, Lahore · Closing Time: 1:00 AM</p>
          </div>
        </div>
      </footer>
    </>
  );
}
