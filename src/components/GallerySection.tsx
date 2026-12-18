import { useMemo, useRef, useState } from 'react';
import { Expand, MessageCircle, Plus, Upload } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  OFFICIAL_MENU,
  RESTAURANT_INFO,
  formatPKR,
  type GallerySlot,
} from '../data/menuData';

interface GallerySectionProps {
  slots: GallerySlot[];
  cart: Record<string, number>;
  onAddItem: (itemId: string) => void;
  onAddExtraPhotos: (files: FileList) => Promise<void>;
  onInspectPhoto: (slot: GallerySlot) => void;
}

type GalleryFilter = (typeof GALLERY_CATEGORIES)[number];

export function GallerySection({
  slots,
  cart,
  onAddItem,
  onAddExtraPhotos,
  onInspectPhoto,
}: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilter>('All');
  const [uploading, setUploading] = useState(false);
  const [uploadNotice, setUploadNotice] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredSlots = useMemo(() => {
    if (selectedCategory === 'All') return slots;
    return slots.filter((slot) => slot.galleryCategory === selectedCategory);
  }, [slots, selectedCategory]);

  const dishLookup = useMemo(() => {
    const map: Record<string, (typeof OFFICIAL_MENU)[number]> = {};
    for (const item of OFFICIAL_MENU) {
      map[item.id] = item;
    }
    return map;
  }, []);

  const handleUploadMore = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadNotice('');
    try {
      await onAddExtraPhotos(files);
      setUploadNotice(
        `Added ${files.length} new photograph${files.length === 1 ? '' : 's'} to the gallery.`,
      );
    } catch {
      setUploadNotice('Could not save uploaded photo. Try a smaller image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <section
      id="gallery"
      className="border-b border-white/10 bg-[#0D0A08] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#FFB800]">
              Original Restaurant Photography · {slots.length} Authentic Photos
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Mr Texas Grill <span className="italic text-[#FFB800]">Food Gallery</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#BDBDBD]">
              Every dish and drink pictured below is an original photograph from Mr Texas
              Grill in Johar Town, Lahore. Click any photograph for full-screen detail.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleUploadMore}
              className="hidden"
              aria-label="Add more original restaurant photos"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-[#17110D] px-4 text-xs font-semibold text-[#E5E5E5] transition-colors hover:border-[#FFB800]/60 hover:text-white disabled:opacity-60"
            >
              <Upload className="h-3.5 w-3.5 text-[#FFB800]" aria-hidden="true" />
              <span>{uploading ? 'Adding...' : 'Add More Photos'}</span>
            </button>
          </div>
        </div>

        {uploadNotice && (
          <p className="mt-4 text-xs font-medium text-[#FFB800]" role="status">
            {uploadNotice}
          </p>
        )}

        {/* Gallery Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Gallery Categories"
          className="mt-8 flex flex-wrap items-center gap-1.5 border-y border-white/10 py-3.5"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] ${
                  active
                    ? 'bg-[#D71920] text-white'
                    : 'bg-[#17110D] text-[#BDBDBD] hover:bg-[#241B15] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Luxury Food Photography Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSlots.map((slot) => {
            const linkedDish = slot.defaultLinkedDishId
              ? dishLookup[slot.defaultLinkedDishId]
              : undefined;
            const qtyInCart = linkedDish ? cart[linkedDish.id] || 0 : 0;
            const whatsappDishHref = `https://wa.me/${RESTAURANT_INFO.phoneInternational}?text=${encodeURIComponent(
              `Hello Mr Texas Grill, I would like to inquire about / order: ${slot.title}`,
            )}`;

            return (
              <article
                key={slot.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#17110D] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#FFB800]/45"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090909]">
                  {slot.dataUrl ? (
                    <button
                      type="button"
                      onClick={() => onInspectPhoto(slot)}
                      className="block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFB800]"
                      aria-label={`View full screen: ${slot.title}`}
                    >
                      <img
                        src={slot.dataUrl}
                        alt={slot.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/70 via-transparent to-transparent opacity-40 transition-opacity duration-200 group-hover:opacity-70" />
                      <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#090909]/75 text-white opacity-90 backdrop-blur-sm transition-colors group-hover:bg-[#FFB800] group-hover:text-[#090909]">
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#120D0A] text-xs text-[#BDBDBD]">
                      {slot.title}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs text-[#FFB800]">
                      {String(slot.slotNumber).padStart(2, '0')} · {slot.galleryCategory}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-white">
                      {slot.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#BDBDBD]">
                      {slot.caption}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    {linkedDish ? (
                      <>
                        <span className="font-mono text-sm font-bold tabular-nums text-[#FFB800]">
                          {formatPKR(linkedDish.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddItem(linkedDish.id)}
                          className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#D71920] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#B8141A]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {qtyInCart > 0 ? `In Cart (${qtyInCart})` : 'Add to Cart'}
                          </span>
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="text-xs text-[#9E9E9E]">
                          Ask for availability
                        </span>
                        <a
                          href={whatsappDishHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#FFB800]/50 bg-[#0E0B09] px-3.5 text-xs font-semibold text-[#FFB800] transition-colors hover:bg-[#FFB800] hover:text-[#090909]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Order on WhatsApp</span>
                        </a>
                      </>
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
