/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, X } from 'lucide-react';
import {
  DEFAULT_GALLERY_SLOTS,
  INITIAL_REVIEWS,
  OFFICIAL_MENU,
  formatPKR,
  type GallerySlot,
  type ReviewItem,
} from './data/menuData';
import { Navbar } from './components/Navbar';
import { SizzlingHero } from './components/SizzlingHero';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { AboutAndReviewsSection } from './components/AboutAndReviewsSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { CartDrawer } from './components/CartDrawer';

const CART_STORAGE_KEY = 'mtg_cart_v1';
const EXTRA_GALLERY_STORAGE_KEY = 'mtg_extra_gallery_v2';
const REVIEWS_STORAGE_KEY = 'mtg_reviews_v2';

function compressImageToDataUrl(file: File, maxDim = 960, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

function loadCart(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function loadExtraGallerySlots(): GallerySlot[] {
  try {
    const raw = window.localStorage.getItem(EXTRA_GALLERY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadReviews(): ReviewItem[] {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return INITIAL_REVIEWS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_REVIEWS;
  } catch {
    return INITIAL_REVIEWS;
  }
}

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [extraGallerySlots, setExtraGallerySlots] = useState<GallerySlot[]>(loadExtraGallerySlots);
  const [reviews, setReviews] = useState<ReviewItem[]>(loadReviews);
  const [lightboxSlot, setLightboxSlot] = useState<GallerySlot | null>(null);

  const gallerySlots = useMemo(
    () => [...DEFAULT_GALLERY_SLOTS, ...extraGallerySlots],
    [extraGallerySlots],
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        EXTRA_GALLERY_STORAGE_KEY,
        JSON.stringify(extraGallerySlots),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [extraGallerySlots]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  // Keyboard support for fullscreen lightbox
  useEffect(() => {
    if (!lightboxSlot) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxSlot(null);
      } else if (e.key === 'ArrowRight') {
        const idx = gallerySlots.findIndex((s) => s.id === lightboxSlot.id);
        if (idx >= 0) {
          setLightboxSlot(gallerySlots[(idx + 1) % gallerySlots.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = gallerySlots.findIndex((s) => s.id === lightboxSlot.id);
        if (idx >= 0) {
          setLightboxSlot(
            gallerySlots[(idx - 1 + gallerySlots.length) % gallerySlots.length],
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxSlot, gallerySlots]);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  );

  const cartTotal = useMemo(() => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const item = OFFICIAL_MENU.find((m) => m.id === id);
      return item ? sum + item.price * qty : sum;
    }, 0);
  }, [cart]);

  const handleAddItem = (itemId: string) => {
    setCart((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) => {
      const next = (prev[itemId] || 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: next };
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  const handleAddExtraPhotos = async (files: FileList) => {
    const fileArray = Array.from(files).slice(0, 6);
    const compressed = await Promise.all(
      fileArray.map(async (file) => ({
        name: file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim() || 'Mr Texas Grill Dish',
        dataUrl: await compressImageToDataUrl(file),
      })),
    );

    setExtraGallerySlots((prev) => {
      const startNum = DEFAULT_GALLERY_SLOTS.length + prev.length + 1;
      const added: GallerySlot[] = compressed.map((item, i) => ({
        slotNumber: startNum + i,
        id: `extra-${Date.now()}-${i}`,
        title: item.name,
        caption: 'Original photograph from Mr Texas Grill, Johar Town, Lahore.',
        galleryCategory: 'Steaks & Grills',
        dataUrl: item.dataUrl,
        uploadedAt: new Date().toISOString(),
      }));
      return [...prev, ...added];
    });
  };

  const handleAddReview = (review: Omit<ReviewItem, 'id' | 'date'>) => {
    const formattedDate = new Intl.DateTimeFormat('en-PK', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date());

    setReviews((prev) => [
      {
        ...review,
        id: `rev-${Date.now()}`,
        date: formattedDate,
      },
      ...prev,
    ]);
  };

  const handleStepLightbox = (direction: -1 | 1) => {
    if (!lightboxSlot) return;
    const idx = gallerySlots.findIndex((s) => s.id === lightboxSlot.id);
    if (idx < 0) return;
    const nextIdx = (idx + direction + gallerySlots.length) % gallerySlots.length;
    setLightboxSlot(gallerySlots[nextIdx]);
  };

  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <SizzlingHero />

        <MenuSection
          cart={cart}
          gallerySlots={gallerySlots}
          onAddItem={handleAddItem}
          onUpdateQty={handleUpdateQty}
          onOpenCart={() => setCartOpen(true)}
          onInspectPhoto={(slot) => setLightboxSlot(slot)}
        />

        <GallerySection
          slots={gallerySlots}
          cart={cart}
          onAddItem={handleAddItem}
          onAddExtraPhotos={handleAddExtraPhotos}
          onInspectPhoto={(slot) => setLightboxSlot(slot)}
        />

        <AboutAndReviewsSection
          reviews={reviews}
          onAddReview={handleAddReview}
        />

        <ContactAndFooter />
      </main>

      {/* Compact Mobile Floating Cart Bar when cart has items */}
      {cartCount > 0 && !cartOpen && (
        <div className="fixed bottom-3 left-4 right-4 z-30 md:hidden">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex h-12 w-full cursor-pointer items-center justify-between rounded-xl bg-[#FFB800] px-4 text-sm font-bold text-[#090909] shadow-xl"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>
                View Order ({cartCount} {cartCount === 1 ? 'item' : 'items'})
              </span>
            </span>
            <span className="font-mono tabular-nums">{formatPKR(cartTotal)}</span>
          </button>
        </div>
      )}

      {/* Slide-Over WhatsApp Ordering Cart */}
      <CartDrawer
        isOpen={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onAddItem={handleAddItem}
        onUpdateQty={handleUpdateQty}
        onClearCart={handleClearCart}
      />

      {/* Fullscreen Photo Lightbox Preview with Prev/Next Navigation */}
      {lightboxSlot?.dataUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxSlot.title}
          onClick={() => setLightboxSlot(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-[#FFB800]/40 bg-[#120D0A]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSlot(null)}
              aria-label="Close full-screen photo preview"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-[#090909]/85 text-white transition-colors hover:bg-[#FFB800] hover:text-[#090909]"
            >
              <X className="h-5 w-5" />
            </button>

            {lightboxSlot.slotNumber > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => handleStepLightbox(-1)}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#090909]/80 text-white transition-colors hover:bg-[#FFB800] hover:text-[#090909]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleStepLightbox(1)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#090909]/80 text-white transition-colors hover:bg-[#FFB800] hover:text-[#090909]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <img
              src={lightboxSlot.dataUrl}
              alt={lightboxSlot.title}
              referrerPolicy="no-referrer"
              className="max-h-[76vh] w-full bg-[#090909] object-contain"
            />
            <div className="flex flex-col justify-between gap-2 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-[#FFB800]">
                  {lightboxSlot.slotNumber > 0
                    ? lightboxSlot.galleryCategory
                    : 'Signature Selection'}
                </p>
                <p className="font-display text-base font-bold text-white">
                  {lightboxSlot.title}
                </p>
                <p className="mt-0.5 text-xs text-[#BDBDBD]">{lightboxSlot.caption}</p>
              </div>
              {lightboxSlot.slotNumber > 0 && (
                <span className="shrink-0 font-mono text-xs tabular-nums text-[#BDBDBD]">
                  {String(lightboxSlot.slotNumber).padStart(2, '0')} /{' '}
                  {String(gallerySlots.length).padStart(2, '0')}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
