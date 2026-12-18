import { useMemo, useState } from 'react';
import { Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  OFFICIAL_MENU,
  type GallerySlot,
  type MenuCategory,
  type MenuItem,
  formatPKR,
} from '../data/menuData';

interface MenuSectionProps {
  cart: Record<string, number>;
  gallerySlots: GallerySlot[];
  onAddItem: (itemId: string) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onOpenCart: () => void;
  onInspectPhoto: (slot: GallerySlot) => void;
}

type FilterOption = 'All' | MenuCategory;

export function MenuSection({
  cart,
  gallerySlots,
  onAddItem,
  onUpdateQty,
  onOpenCart,
  onInspectPhoto,
}: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Map dish photos from linked gallery slots or direct dish imageUrl
  const dishPhotoMap = useMemo(() => {
    const map: Record<string, GallerySlot> = {};
    for (const slot of gallerySlots) {
      if (slot.dataUrl && slot.defaultLinkedDishId && !map[slot.defaultLinkedDishId]) {
        map[slot.defaultLinkedDishId] = slot;
      }
    }
    for (const item of OFFICIAL_MENU) {
      if (item.imageUrl && !map[item.id]) {
        map[item.id] = {
          slotNumber: 0,
          id: `menu-photo-${item.id}`,
          title: item.name,
          caption: item.description || item.category,
          galleryCategory: 'Sides & Fries',
          defaultLinkedDishId: item.id,
          dataUrl: item.imageUrl,
        };
      }
    }
    return map;
  }, [gallerySlots]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OFFICIAL_MENU.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.description?.toLowerCase().includes(q) ?? false) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const groupedByCategory = useMemo(() => {
    const groups: { category: MenuCategory; items: MenuItem[] }[] = [];
    for (const cat of MENU_CATEGORIES) {
      const items = filteredItems.filter((item) => item.category === cat);
      if (items.length > 0) {
        groups.push({ category: cat, items });
      }
    }
    return groups;
  }, [filteredItems]);

  const featuredItems = useMemo(
    () => OFFICIAL_MENU.filter((item) => item.featured),
    [],
  );

  const totalItemsInCart = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  );

  const filterTabs: FilterOption[] = ['All', ...MENU_CATEGORIES];

  return (
    <section
      id="menu"
      className="border-b border-white/10 bg-[#090909] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Menu Hero Header */}
        <div className="relative overflow-hidden rounded-2xl border border-[#FFB800]/20 bg-[radial-gradient(ellipse_at_top,rgba(255,184,0,0.12),transparent_65%),#120D0A] px-6 py-10 text-center sm:px-10">
          <div className="flex items-center justify-center gap-4">
            <svg viewBox="0 0 64 12" className="hidden h-2.5 w-14 sm:block" aria-hidden="true">
              <path
                d="M2 7C20 2 44 10 62 5"
                stroke="#D71920"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <h2
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Our <span className="italic text-[#FFB800]">Delicious Menu</span>
            </h2>
            <svg viewBox="0 0 64 12" className="hidden h-2.5 w-14 sm:block" aria-hidden="true">
              <path
                d="M2 5C20 10 44 2 62 7"
                stroke="#D71920"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
          <p className="mt-2 font-display text-lg italic text-[#E8DDD3]">
            Freshly Grilled. Perfectly Served. Unforgettable Taste.
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#BDBDBD]">
            Official Mr Texas Grill menu with exact prices in Pakistani Rupees (PKR).
            Select items to build your WhatsApp order.
          </p>
        </div>

        {/* Category Filter Tabs & Search Bar */}
        <div className="mt-8 flex flex-col gap-4 border-y border-white/10 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex flex-wrap items-center gap-1.5"
          >
            {filterTabs.map((tab) => {
              const active = selectedCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab)}
                  className={`h-10 shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] ${
                    active
                      ? 'bg-[#D71920] text-white'
                      : 'bg-[#17110D] text-[#BDBDBD] hover:bg-[#241B15] hover:text-white'
                  }`}
                >
                  {tab === 'All' ? 'Full Menu' : tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E9E9E]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, drinks, or sauces..."
              aria-label="Search menu items"
              className="h-10 w-full rounded-lg border border-white/12 bg-[#17110D] pl-10 pr-9 text-sm text-white placeholder:text-[#888888] focus:border-[#FFB800] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#9E9E9E] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Featured Specials Row (when viewing unfiltered Full Menu) */}
        {selectedCategory === 'All' && !searchQuery.trim() && (
          <div className="mt-10">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-white">
                Signature Selections
              </h3>
              <span className="text-xs text-[#BDBDBD]">
                Appetizers · Stuffed Chicken · Sandwiches
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {featuredItems.map((item) => {
                const qty = cart[item.id] || 0;
                const linkedPhoto = dishPhotoMap[item.id];
                return (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#17110D] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#FFB800]/45"
                  >
                    {linkedPhoto?.dataUrl && (
                      <button
                        type="button"
                        onClick={() => onInspectPhoto(linkedPhoto)}
                        className="aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#0E0A08]"
                        aria-label={`Zoom image of ${item.name}`}
                      >
                        <img
                          src={linkedPhoto.dataUrl}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs text-[#BDBDBD]">
                          {item.category}
                          {item.servingNote ? ` · ${item.servingNote}` : ''}
                        </p>
                        <h4 className="mt-1.5 font-display text-lg font-bold leading-snug text-white">
                          {item.name}
                        </h4>
                        {item.description && (
                          <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">
                            {item.description}
                          </p>
                        )}
                        {item.pairingNote && (
                          <p className="mt-2.5 text-xs text-[#FFB800]/90">
                            {item.pairingNote}
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <span className="font-mono text-base font-bold tabular-nums text-[#FFB800]">
                          {formatPKR(item.price)}
                        </span>
                        <QuantityAction
                          item={item}
                          qty={qty}
                          onAdd={() => onAddItem(item.id)}
                          onUpdate={(delta) => onUpdateQty(item.id, delta)}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Categorized Full Menu */}
        {groupedByCategory.length === 0 ? (
          <div className="mt-12 rounded-xl border border-white/10 bg-[#17110D] px-6 py-12 text-center">
            <p className="font-display text-xl font-bold text-white">
              No matching menu items found
            </p>
            <p className="mt-2 text-sm text-[#BDBDBD]">
              Try searching for Stuffed Chicken, Cheese Thumb Roll, Club Sandwich, or Smoky BBQ.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-5 inline-flex h-10 cursor-pointer items-center rounded-lg bg-[#D71920] px-5 text-sm font-semibold text-white hover:bg-[#B8141A]"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-12">
            {groupedByCategory.map(({ category, items }, index) => {
              const isSauces = category === 'Sauces & Extras';
              return (
                <div key={category} id={`cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
                  <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                    <h3 className="font-display text-2xl font-bold text-white">
                      {String(index + 1).padStart(2, '0')}. {category}
                    </h3>
                    <span className="text-xs tabular-nums text-[#BDBDBD]">
                      {items.length} {items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  {isSauces ? (
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((item) => {
                        const qty = cart[item.id] || 0;
                        return (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#17110D] px-4 py-3.5 transition-colors hover:border-[#FFB800]/35"
                          >
                            <div className="min-w-0">
                              <div className="flex items-baseline gap-2">
                                <h4 className="truncate text-sm font-semibold text-white">
                                  {item.name}
                                </h4>
                                {item.isExtra && (
                                  <span className="shrink-0 text-[11px] text-[#FFB800]">
                                    Side
                                  </span>
                                )}
                              </div>
                              {item.description && (
                                <p className="mt-0.5 line-clamp-2 text-xs text-[#BDBDBD]">
                                  {item.description}
                                </p>
                              )}
                              <p className="mt-1.5 font-mono text-sm font-bold tabular-nums text-[#FFB800]">
                                {formatPKR(item.price)}
                              </p>
                            </div>

                            <QuantityAction
                              item={item}
                              qty={qty}
                              compact
                              onAdd={() => onAddItem(item.id)}
                              onUpdate={(delta) => onUpdateQty(item.id, delta)}
                            />
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {items.map((item) => {
                        const qty = cart[item.id] || 0;
                        const linkedPhoto = dishPhotoMap[item.id];
                        return (
                          <div
                            key={item.id}
                            className="group flex gap-4 rounded-xl border border-white/10 bg-[#17110D] p-5 transition-colors hover:border-[#FFB800]/35"
                          >
                            {linkedPhoto?.dataUrl && (
                              <button
                                type="button"
                                onClick={() => onInspectPhoto(linkedPhoto)}
                                className="h-24 w-24 shrink-0 cursor-pointer overflow-hidden rounded-lg bg-[#090909]"
                                aria-label={`Zoom image of ${item.name}`}
                              >
                                <img
                                  src={linkedPhoto.dataUrl}
                                  alt={item.name}
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                              </button>
                            )}
                            <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <h4 className="font-display text-lg font-bold text-white">
                                    {item.name}
                                  </h4>
                                  {item.servingNote && (
                                    <p className="mt-0.5 text-xs text-[#BDBDBD]">
                                      {item.servingNote}
                                    </p>
                                  )}
                                </div>
                                <span className="shrink-0 font-mono text-base font-bold tabular-nums text-[#FFB800]">
                                  {formatPKR(item.price)}
                                </span>
                              </div>

                              <div className="flex items-end justify-between gap-4">
                                <div className="min-w-0">
                                  <p className="text-sm leading-relaxed text-[#BDBDBD]">
                                    {item.description || item.category}
                                  </p>
                                  {item.pairingNote && (
                                    <p className="mt-1.5 text-xs text-[#FFB800]/85">
                                      {item.pairingNote}
                                    </p>
                                  )}
                                </div>
                                <QuantityAction
                                  item={item}
                                  qty={qty}
                                  onAdd={() => onAddItem(item.id)}
                                  onUpdate={(delta) => onUpdateQty(item.id, delta)}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Inline Cart Reminder */}
        {totalItemsInCart > 0 && (
          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-xl border border-[#FFB800]/40 bg-[#17110D] px-6 py-4 sm:flex-row">
            <div>
              <p className="text-sm font-semibold text-white">
                {totalItemsInCart} {totalItemsInCart === 1 ? 'item' : 'items'} in your cart
              </p>
              <p className="text-xs text-[#BDBDBD]">
                Review your order summary and send directly to Mr Texas Grill via WhatsApp.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#FFB800] px-5 text-sm font-bold text-[#090909] transition-colors hover:bg-[#FFC933]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Checkout on WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

interface QuantityActionProps {
  item: MenuItem;
  qty: number;
  compact?: boolean;
  onAdd: () => void;
  onUpdate: (delta: number) => void;
}

function QuantityAction({
  item,
  qty,
  compact = false,
  onAdd,
  onUpdate,
}: QuantityActionProps) {
  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={onAdd}
        aria-label={`Add ${item.name} to cart`}
        className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#FFB800]/45 bg-[#221914] font-semibold text-white transition-colors duration-150 hover:border-[#D71920] hover:bg-[#D71920] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] ${
          compact ? 'h-9 px-3 text-xs' : 'h-10 px-4 text-xs'
        }`}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Add to Cart</span>
      </button>
    );
  }

  return (
    <div
      className={`inline-flex shrink-0 items-center rounded-lg border border-[#FFB800]/70 bg-[#0D0A08] ${
        compact ? 'h-9' : 'h-10'
      }`}
    >
      <button
        type="button"
        onClick={() => onUpdate(-1)}
        aria-label={`Decrease quantity of ${item.name}`}
        className="flex h-full w-8 cursor-pointer items-center justify-center text-white transition-colors hover:text-[#FFB800]"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[1.5rem] text-center font-mono text-xs font-bold tabular-nums text-[#FFB800]">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onUpdate(1)}
        aria-label={`Increase quantity of ${item.name}`}
        className="flex h-full w-8 cursor-pointer items-center justify-center text-white transition-colors hover:text-[#FFB800]"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
