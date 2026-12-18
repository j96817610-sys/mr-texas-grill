import { useEffect, useRef, useState } from 'react';
import {
  Clock,
  Flame,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Users,
  Utensils,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

const HERO_STEAK_IMG = '/src/assets/images/hero_sizzling_steak_1797593656956.jpg';
const INTERIOR_IMG = '/src/assets/images/grill_interior_ambiance_1797593656603.jpg';

interface GrillParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  phase: number;
  kind: 'flame' | 'ember' | 'smoke';
}

function shouldPreferStaticMedia(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.connection?.saveData) return true;
  if (
    nav.connection?.effectiveType === 'slow-2g' ||
    nav.connection?.effectiveType === '2g'
  ) {
    return true;
  }
  return false;
}

export function SizzlingHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [motionEnabled, setMotionEnabled] = useState<boolean>(() => !shouldPreferStaticMedia());
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [interiorImgFailed, setInteriorImgFailed] = useState(false);

  // Realistic 1-to-2 second burning grill flame loop + embers + wispy smoke
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !motionEnabled) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let lastTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const createParticle = (
      kind: 'flame' | 'ember' | 'smoke',
      randomizeAge = false,
    ): GrillParticle => {
      if (kind === 'flame') {
        // Focus active burning flames right behind the steak & rising from the grill grates
        const isMainColumn = Math.random() < 0.68;
        const spawnX = isMainColumn
          ? width * (0.61 + Math.random() * 0.16)
          : width * (0.45 + Math.random() * 0.25);
        const spawnY = isMainColumn
          ? height * (0.56 + Math.random() * 0.2)
          : height * (0.68 + Math.random() * 0.18);

        // 1.1s to 1.9s burning flame lifecycle
        const maxLife = 1.1 + Math.random() * 0.8;
        return {
          x: spawnX,
          y: spawnY,
          vx: (Math.random() - 0.52) * 18,
          vy: -(95 + Math.random() * 115),
          size: isMainColumn ? 26 + Math.random() * 34 : 18 + Math.random() * 24,
          alpha: isMainColumn ? 0.34 + Math.random() * 0.22 : 0.24 + Math.random() * 0.18,
          life: randomizeAge ? Math.random() * maxLife : 0,
          maxLife,
          phase: Math.random() * Math.PI * 2,
          kind,
        };
      }

      if (kind === 'ember') {
        const spawnX = width * (0.48 + Math.random() * 0.34);
        const spawnY = height * (0.52 + Math.random() * 0.34);
        const maxLife = 1.2 + Math.random() * 1.1;
        return {
          x: spawnX,
          y: spawnY,
          vx: (Math.random() - 0.45) * 32,
          vy: -(70 + Math.random() * 90),
          size: 1.4 + Math.random() * 2.4,
          alpha: 0.65 + Math.random() * 0.35,
          life: randomizeAge ? Math.random() * maxLife : 0,
          maxLife,
          phase: Math.random() * Math.PI * 2,
          kind,
        };
      }

      const spawnX = width * (0.44 + Math.random() * 0.42);
      const spawnY = height * (0.42 + Math.random() * 0.34);
      const maxLife = 2.0 + Math.random() * 1.6;
      return {
        x: spawnX,
        y: spawnY,
        vx: (Math.random() - 0.35) * 16,
        vy: -(24 + Math.random() * 32),
        size: 32 + Math.random() * 44,
        alpha: 0.045 + Math.random() * 0.045,
        life: randomizeAge ? Math.random() * maxLife : 0,
        maxLife,
        phase: Math.random() * Math.PI * 2,
        kind,
      };
    };

    const particles: GrillParticle[] = [
      ...Array.from({ length: 34 }, () => createParticle('flame', true)),
      ...Array.from({ length: 26 }, () => createParticle('ember', true)),
      ...Array.from({ length: 14 }, () => createParticle('smoke', true)),
    ];

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const t = now / 1000;

      // 1.5-second burning surge cycle so flames flare and dance rhythmically
      const flameSurge = 0.82 + 0.32 * Math.sin(t * 4.2) + 0.14 * Math.sin(t * 9.1);

      ctx.clearRect(0, 0, width, height);

      // 1. Draw soft rising grill smoke in normal composite mode
      ctx.globalCompositeOperation = 'source-over';
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.kind !== 'smoke') continue;

        p.life += dt;
        p.x += (p.vx + Math.sin(t * 2.2 + p.phase) * 12) * dt;
        p.y += p.vy * dt;

        const progress = p.life / p.maxLife;
        if (progress >= 1 || p.y < -80) {
          particles[i] = createParticle('smoke', false);
          continue;
        }

        const fade =
          progress < 0.2
            ? progress / 0.2
            : progress > 0.65
              ? (1 - progress) / 0.35
              : 1;
        const radius = p.size * (1 + progress * 0.7);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        grad.addColorStop(0, `rgba(255, 240, 224, ${p.alpha * fade})`);
        grad.addColorStop(1, 'rgba(255, 240, 224, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Draw additive burning flames & hot sparks
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.kind === 'smoke') continue;

        p.life += dt;
        const progress = p.life / p.maxLife;
        if (progress >= 1 || p.y < -60) {
          particles[i] = createParticle(p.kind, false);
          continue;
        }

        if (p.kind === 'flame') {
          const sway = Math.sin(t * 7.5 + p.phase + progress * 5.2) * (18 + progress * 22);
          p.x += (p.vx + sway) * dt;
          p.y += p.vy * flameSurge * dt;

          const fade =
            progress < 0.14
              ? progress / 0.14
              : Math.pow(1 - (progress - 0.14) / 0.86, 1.35);

          // Flame tapers horizontally and elongates vertically as it licks upward
          const rx = p.size * (1 - progress * 0.62);
          const ry = p.size * (1.55 + progress * 0.45) * flameSurge;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.sin(t * 5.5 + p.phase) * 0.16);
          ctx.scale(1, ry / Math.max(1, rx));

          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
          const intensity = p.alpha * fade * Math.min(1.25, flameSurge);
          if (progress < 0.35) {
            grad.addColorStop(0, `rgba(255, 244, 190, ${intensity * 0.95})`);
            grad.addColorStop(0.35, `rgba(255, 168, 20, ${intensity * 0.78})`);
            grad.addColorStop(0.72, `rgba(225, 58, 16, ${intensity * 0.4})`);
            grad.addColorStop(1, 'rgba(215, 25, 32, 0)');
          } else {
            grad.addColorStop(0, `rgba(255, 196, 54, ${intensity * 0.85})`);
            grad.addColorStop(0.45, `rgba(236, 86, 16, ${intensity * 0.55})`);
            grad.addColorStop(1, 'rgba(200, 22, 16, 0)');
          }

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, rx, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          // Rising bright embers
          p.x += (p.vx + Math.sin(t * 6 + p.phase) * 24) * dt;
          p.y += p.vy * dt;

          const fade =
            progress < 0.15
              ? progress / 0.15
              : (1 - progress) / 0.85;
          const flicker = 0.7 + 0.3 * Math.sin(t * 18 + p.phase);
          const radius = p.size * 2.8;
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
          glow.addColorStop(0, `rgba(255, 232, 140, ${p.alpha * fade * flicker})`);
          glow.addColorStop(0.45, `rgba(255, 120, 16, ${p.alpha * 0.7 * fade * flicker})`);
          glow.addColorStop(1, 'rgba(215, 25, 32, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalCompositeOperation = 'source-over';
      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [motionEnabled]);

  const highlights = [
    { icon: Flame, label: 'Flame-Grilled Fresh' },
    { icon: Utensils, label: '13 House Sauces' },
    { icon: Users, label: 'Cozy Family Dining' },
    { icon: Clock, label: 'Open Until 1:00 AM' },
  ];

  return (
    <section id="home" className="relative overflow-hidden bg-[#090909]">
      {/* Hero Banner with Sizzling Steak Loop & Static Image Fallback */}
      <div className="relative min-h-[540px] lg:min-h-[600px]">
        <div className="absolute inset-0 overflow-hidden bg-[#120D0A]">
          {!heroImgFailed ? (
            <img
              src={HERO_STEAK_IMG}
              alt="Juicy flame-grilled ribeye steak sizzling on hot cast-iron grill grates with flames and smoke"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className={`h-full w-full object-cover object-[72%_center] sm:object-right ${
                motionEnabled ? 'animate-steak-loop' : ''
              }`}
            />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(circle_at_75%_45%,rgba(215,25,32,0.28),transparent_55%),radial-gradient(circle_at_60%_70%,rgba(255,184,0,0.16),transparent_45%),linear-gradient(120deg,#090909_0%,#1F140E_100%)]" />
          )}

          {/* 1.5s rhythmic burning firelight glow & rising flame warmth */}
          {motionEnabled && (
            <>
              <div
                aria-hidden="true"
                className="animate-flame-glow pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_56%,rgba(255,176,20,0.34)_0%,rgba(215,25,32,0.18)_36%,transparent_68%)] mix-blend-screen"
              />
              <div
                aria-hidden="true"
                className="animate-flame-tongue pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_22%_42%_at_70%_58%,rgba(255,212,92,0.28)_0%,rgba(236,88,16,0.16)_48%,transparent_75%)] mix-blend-screen"
              />
            </>
          )}

          {motionEnabled && (
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
            />
          )}

          {/* Measured WCAG AA contrast scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/85 to-[#090909]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/35"
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col justify-between px-4 pb-12 pt-14 sm:px-6 md:pt-18 lg:min-h-[600px] lg:px-8 lg:pb-14">
          <div className="max-w-xl">
            <p className="font-display text-2xl font-semibold italic text-[#FFB800] sm:text-3xl">
              Welcome to
            </p>

            <h1
              className="mt-1 font-display font-extrabold leading-[1.04] tracking-tight text-white"
              style={{
                fontSize: 'clamp(2.65rem, 5.2vw, 4.35rem)',
                textWrap: 'balance',
              }}
            >
              {RESTAURANT_INFO.name}
            </h1>

            <svg
              viewBox="0 0 340 16"
              className="mt-2 h-3.5 w-64 sm:w-80"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 12.5C95 3.2 232 2.2 337 8.5"
                stroke="#D71920"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-5 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              <span className="text-white">{RESTAURANT_INFO.taglineLeft} </span>
              <span className="italic text-[#FFB800]">{RESTAURANT_INFO.taglineRight}</span>
            </p>

            <p className="mt-3 max-w-md text-base leading-relaxed text-[#E0D6CC]">
              {RESTAURANT_INFO.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="inline-flex h-12 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg bg-[#D71920] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B8141A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909]"
              >
                <Utensils className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Explore Our Menu</span>
              </a>

              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg border border-[#FFB800] bg-[#090909]/65 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-[#FFB800]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#FFB800]" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Discreet motion / static-fallback toggle */}
          <div className="mt-10 flex justify-end">
            <button
              type="button"
              onClick={() => setMotionEnabled((prev) => !prev)}
              className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-white/15 bg-[#090909]/80 px-3 text-xs font-medium text-[#BDBDBD] backdrop-blur-sm transition-colors hover:border-[#FFB800]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800]"
              aria-pressed={!motionEnabled}
            >
              {motionEnabled ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#FFB800]" aria-hidden="true" />
                  <span>Static image</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#FFB800]" aria-hidden="true" />
                  <span>Play grill motion</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 4-Column Highlights Row (truthful restaurant facts) */}
      <div className="border-y border-white/10 bg-[#17110D]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-y divide-white/10 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
          {highlights.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-3 py-4 text-sm font-medium text-[#EFE6DC]"
            >
              <Icon className="h-5 w-5 shrink-0 text-[#FFB800]" aria-hidden="true" />
              <span className="whitespace-nowrap">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Visit & Hours Strip */}
      <div className="border-b border-white/10 bg-[#120D0A]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-5 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-white/10 rounded-xl border border-[#D71920]/40 bg-[#0D0A08] p-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-8">
            <div className="flex items-start gap-3 pb-4 sm:pb-0 sm:pr-5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FFB800]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#FFB800]">Our Address</p>
                <p className="mt-1 text-sm leading-snug text-white">
                  {RESTAURANT_INFO.addressLine1}
                </p>
                <p className="text-xs leading-snug text-[#BDBDBD]">
                  {RESTAURANT_INFO.addressLine2}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-4 sm:px-5 sm:py-0">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FFB800]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#FFB800]">Call Us</p>
                <a
                  href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                  className="mt-1 block font-mono text-base font-bold tabular-nums text-white transition-colors hover:text-[#FFB800]"
                >
                  {RESTAURANT_INFO.phoneRaw}
                </a>
                <a
                  href={RESTAURANT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block text-xs text-[#BDBDBD] underline-offset-4 hover:text-[#FFB800] hover:underline"
                >
                  WhatsApp available
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-4 sm:pl-5 sm:pt-0">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FFB800]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#FFB800]">Closing Time</p>
                <p className="mt-1 font-display text-2xl font-bold leading-tight tabular-nums text-white">
                  {RESTAURANT_INFO.closingTimeShort}
                </p>
                <p className="text-xs text-[#BDBDBD]">Johar Town, Lahore</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-[#FFB800]/45 bg-[#0D0A08] lg:col-span-4">
            {!interiorImgFailed ? (
              <img
                src={INTERIOR_IMG}
                alt="Dining room ambiance at Mr Texas Grill in Johar Town, Lahore"
                referrerPolicy="no-referrer"
                onError={() => setInteriorImgFailed(true)}
                className="h-44 w-full object-cover lg:h-full"
              />
            ) : (
              <div className="flex h-44 w-full items-center justify-center bg-[#17110D] lg:h-full">
                <span className="font-display text-lg font-bold text-[#FFB800]">
                  Mr Texas Grill · Johar Town
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-[#090909]/25 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
              <div>
                <p className="font-display text-base font-bold text-white">
                  Mr Texas <span className="italic text-[#FFB800]">Grill</span>
                </p>
                <p className="text-xs text-[#D8CBBF]">Block L, Johar Town · Lahore</p>
              </div>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#FFB800] underline-offset-4 hover:underline"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
