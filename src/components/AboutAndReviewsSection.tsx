import { useState } from 'react';
import { MessageSquarePlus, Star, Utensils } from 'lucide-react';
import {
  OFFICIAL_MENU,
  RESTAURANT_INFO,
  type ReviewItem,
} from '../data/menuData';

const ABOUT_STEAK_PLATTER = '/assets/aistudio/unnamed__5_.jpg_dac290cc_6c45ef86.jpg';
const ABOUT_FLAME_GRILL = '/assets/aistudio/unnamed__4_.jpg_99f1b750_23a0a524.jpg';

interface AboutAndReviewsSectionProps {
  reviews: ReviewItem[];
  onAddReview: (review: Omit<ReviewItem, 'id' | 'date'>) => void;
}

export function AboutAndReviewsSection({
  reviews,
  onAddReview,
}: AboutAndReviewsSectionProps) {
  const [primaryImgFailed, setPrimaryImgFailed] = useState(false);
  const [secondaryImgFailed, setSecondaryImgFailed] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [dish, setDish] = useState('Stuffed Chicken');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (author.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (comment.trim().length < 10) {
      setError('Please share at least a short sentence about your visit.');
      return;
    }
    setError('');
    onAddReview({
      author: author.trim(),
      dish,
      rating,
      comment: comment.trim(),
    });
    setAuthor('');
    setComment('');
    setRating(5);
    setShowForm(false);
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3500);
  };

  return (
    <>
      {/* About Us Section using original Mr Texas Grill photography */}
      <section
        id="about"
        className="border-b border-white/10 bg-[#090909] py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#17110D]">
              {!primaryImgFailed ? (
                <img
                  src={ABOUT_STEAK_PLATTER}
                  alt="Premium Steak Platter with Multiple Sauces at Mr Texas Grill"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setPrimaryImgFailed(true)}
                  className="h-72 w-full object-cover sm:h-96 lg:h-full"
                />
              ) : (
                <div className="flex h-72 w-full items-center justify-center bg-[#17110D] lg:h-full">
                  <span className="font-display text-lg font-bold text-[#FFB800]">
                    Mr Texas Grill
                  </span>
                </div>
              )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#17110D]">
              {!secondaryImgFailed ? (
                <img
                  src={ABOUT_FLAME_GRILL}
                  alt="Flame-grilled steak searing over open fire at Mr Texas Grill"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setSecondaryImgFailed(true)}
                  className="h-72 w-full object-cover sm:h-96 lg:h-full"
                />
              ) : (
                <div className="flex h-72 w-full items-center justify-center bg-[#17110D] lg:h-full">
                  <span className="font-display text-lg font-bold text-[#FFB800]">
                    Open-Flame Grill
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold text-[#FFB800]">
              About Us · Johar Town, Lahore
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {RESTAURANT_INFO.aboutHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D8CBBF]">
              {RESTAURANT_INFO.aboutBody}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 border-y border-white/10 py-5 sm:grid-cols-3">
              <div>
                <p className="font-display text-2xl font-bold tabular-nums text-[#FFB800]">
                  13
                </p>
                <p className="mt-1 text-xs text-[#BDBDBD]">Signature House Sauces</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold tabular-nums text-[#FFB800]">
                  1:00 AM
                </p>
                <p className="mt-1 text-xs text-[#BDBDBD]">Late-Night Closing Time</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#FFB800]">Block L</p>
                <p className="mt-1 text-xs text-[#BDBDBD]">Near Khokar Chowk, Johar Town</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#D71920] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B8141A]"
              >
                <Utensils className="h-4 w-4" aria-hidden="true" />
                <span>Explore Our Menu</span>
              </a>
              <a
                href="#contact"
                className="inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-lg border border-white/15 px-5 text-sm font-semibold text-white transition-colors hover:border-[#FFB800]/60 hover:text-[#FFB800]"
              >
                Find Us in Lahore
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section (Genuine Customer Reviews Only) */}
      <section
        id="reviews"
        className="border-b border-white/10 bg-[#120D0A] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#FFB800]">
                Guest Feedback
                {reviews.length > 0 && (
                  <>
                    {' · '}
                    <span className="font-mono tabular-nums">
                      {(
                        reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
                      ).toFixed(1)}{' '}
                      / 5
                    </span>
                    {' · '}
                    <span className="tabular-nums">
                      {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
                    </span>
                  </>
                )}
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                What Our <span className="italic text-[#FFB800]">Customers Say</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#FFB800] px-5 text-sm font-bold text-[#090909] transition-colors hover:bg-[#FFC933]"
            >
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
              <span>{showForm ? 'Cancel Review' : 'Leave a Review'}</span>
            </button>
          </div>

          {submittedNotice && (
            <p className="mt-4 text-sm font-medium text-emerald-400" role="status">
              Thank you for sharing your review of Mr Texas Grill.
            </p>
          )}

          {showForm && (
            <form
              onSubmit={handleSubmitReview}
              className="mt-8 rounded-xl border border-[#FFB800]/35 bg-[#17110D] p-6"
            >
              <h3 className="font-display text-xl font-bold text-white">
                Share Your Dining Experience
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="review-author" className="block text-xs font-medium text-[#E0D6CC]">
                    Your Name
                  </label>
                  <input
                    id="review-author"
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-[#0E0B09] px-3 text-sm text-white placeholder:text-[#7A7A7A] focus:border-[#FFB800] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="review-dish" className="block text-xs font-medium text-[#E0D6CC]">
                    Dish Ordered
                  </label>
                  <select
                    id="review-dish"
                    value={dish}
                    onChange={(e) => setDish(e.target.value)}
                    className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-[#0E0B09] px-3 text-sm text-white focus:border-[#FFB800] focus:outline-none"
                  >
                    {OFFICIAL_MENU.filter((m) => m.category !== 'Beverages').map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#E0D6CC]">Rating</span>
                  <div className="mt-1 flex h-10 items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} out of 5 stars`}
                        className="cursor-pointer p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800]"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            star <= rating
                              ? 'fill-[#FFB800] text-[#FFB800]'
                              : 'text-[#555555]'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 font-mono text-xs tabular-nums text-[#BDBDBD]">
                      {rating} / 5
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="review-comment" className="block text-xs font-medium text-[#E0D6CC]">
                  Your Review
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell fellow diners about the food, sauces, and service..."
                  className="mt-1 w-full rounded-lg border border-white/12 bg-[#0E0B09] p-3 text-sm text-white placeholder:text-[#7A7A7A] focus:border-[#FFB800] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="mt-2 text-xs font-medium text-red-400">
                  {error}
                </p>
              )}

              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex h-10 cursor-pointer items-center rounded-lg bg-[#D71920] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B8141A]"
                >
                  Publish Review
                </button>
              </div>
            </form>
          )}

          {reviews.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#17110D] px-6 py-12 text-center">
              <p className="font-display text-xl font-bold text-white">
                No customer reviews posted yet
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#BDBDBD]">
                We only display genuine guest feedback — no placeholder testimonials. Have
                you dined at Mr Texas Grill in Johar Town? Share your experience above.
              </p>
              {!showForm && (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="mt-6 inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#FFB800] px-5 text-sm font-semibold text-[#FFB800] transition-colors hover:bg-[#FFB800] hover:text-[#090909]"
                >
                  <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                  <span>Write the First Review</span>
                </button>
              )}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#17110D] p-6"
                >
                  <div>
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${rev.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < rev.rating
                              ? 'fill-[#FFB800] text-[#FFB800]'
                              : 'text-[#444444]'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#EFE6DC]">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/8 pt-3.5 text-xs text-[#BDBDBD]">
                    <p className="font-semibold text-white">{rev.author}</p>
                    <p className="mt-0.5">
                      {rev.dish} · {rev.date}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
