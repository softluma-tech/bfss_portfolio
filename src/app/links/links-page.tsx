"use client";

import Image from "next/image";
import type { CSSProperties, MouseEvent } from "react";
import type { IconType } from "react-icons";
import {
  FaCheck,
  FaChevronRight,
  FaCrown,
  FaExclamationTriangle,
  FaInstagram,
  FaShieldAlt,
  FaTelegramPlane,
  FaYoutube,
  FaChartLine,
} from "react-icons/fa";

type CommunityLink = {
  title: string;
  description: string;
  href: string;
  icon: IconType;
  iconClass: string;
  animationClass: string;
  hoverClass: string;
  badge?: string;
  badgeClass?: string;
};

const communityLinks: CommunityLink[] = [
  {
    title: "Join Our Telegram",
    description: "Market updates & announcements",
    href: "https://t.me/bfsstamil",
    icon: FaTelegramPlane,
    iconClass:
      "border-sky-400/35 bg-sky-400/10 text-sky-400 group-hover:rotate-[-8deg]",
    animationClass:
      "motion-safe:animate-[links-icon-fly_2.4s_ease-in-out_infinite_alternate]",
    hoverClass: "group-hover:shadow-[0_0_28px_rgba(56,189,248,0.24)]",
  },
  {
    title: "Learn on YouTube",
    description: "Tamil trading lessons & market breakdowns",
    href: "https://youtube.com/@bfsstamil934",
    icon: FaYoutube,
    iconClass: "border-red-400/35 bg-red-500/10 text-red-400",
    animationClass:
      "motion-safe:animate-[links-icon-pop_1.8s_ease-in-out_infinite_alternate]",
    hoverClass: "group-hover:shadow-[0_0_28px_rgba(239,68,68,0.2)]",
  },
  {
    title: "Follow BFSS Tamil on Instagram",
    description: "Reels, updates & community highlights",
    href: "https://www.instagram.com/bfsstamil",
    icon: FaInstagram,
    iconClass:
      "border-pink-400/35 bg-pink-500/10 text-pink-400 group-hover:rotate-6",
    animationClass:
      "motion-safe:animate-[links-icon-sway_4s_ease-in-out_infinite]",
    hoverClass: "group-hover:shadow-[0_0_28px_rgba(236,72,153,0.2)]",
  },
  {
    title: "Get VIP Member Access",
    description: "Open the Telegram bot for access details",
    href: "https://t.me/Bfssfreevipbot",
    icon: FaCrown,
    iconClass:
      "border-amber-300/35 bg-amber-400/10 text-amber-300 group-hover:-translate-y-1",
    animationClass:
      "motion-safe:animate-[links-icon-float_2s_ease-in-out_infinite_alternate]",
    hoverClass: "group-hover:shadow-[0_0_28px_rgba(251,191,36,0.2)]",
    badge: "Free",
    badgeClass: "bg-gradient-to-br from-amber-300 to-amber-600 text-[#170c03]",
  },
  {
    title: "Open Account",
    description: "Check eligibility, terms & trading risks",
    href: "https://broker-qx.pro/sign-up/?lid=334129",
    icon: FaChartLine,
    iconClass: "border-emerald-400/35 bg-emerald-400/10 text-emerald-400",
    animationClass:
      "motion-safe:animate-[links-icon-surge_1.6s_ease-in-out_infinite_alternate]",
    hoverClass: "group-hover:shadow-[0_0_28px_rgba(52,211,153,0.2)]",
    badge: "Quotex",
    badgeClass: "bg-gradient-to-br from-emerald-400 to-emerald-700 text-white",
  },
  {
    title: "Message BFSS Support",
    description: "Official Telegram: @bfsstamilnew1",
    href: "https://t.me/bfsstamilnew1",
    icon: FaShieldAlt,
    iconClass: "border-violet-400/35 bg-violet-400/10 text-violet-300",
    animationClass:
      "motion-safe:animate-[links-icon-breathe_2.2s_ease-in-out_infinite_alternate]",
    hoverClass: "group-hover:shadow-[0_0_28px_rgba(167,139,250,0.24)]",
  },
];

function updateGlare(event: MouseEvent<HTMLAnchorElement>) {
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();

  card.style.setProperty("--glare-x", `${event.clientX - bounds.left}px`);
  card.style.setProperty("--glare-y", `${event.clientY - bounds.top}px`);
}

export function LinksPage() {
  return (
    <main className="relative isolate min-h-svh overflow-hidden bg-[#090411] px-3 py-8 text-white sm:px-5 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_50%_-10%,#351058_0%,#160823_36%,#090411_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-36 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-purple-700/35 blur-[90px] motion-safe:animate-pulse" />
        <div className="absolute -bottom-40 -left-40 size-[30rem] rounded-full bg-fuchsia-600/20 blur-[100px] motion-safe:animate-pulse [animation-delay:1s]" />
        <div className="absolute right-[-14rem] top-[30%] size-[30rem] rounded-full bg-indigo-600/20 blur-[110px] motion-safe:animate-pulse [animation-delay:2s]" />
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.13)_1px,transparent_1px)] [background-size:30px_30px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      </div>

      <div className="mx-auto flex w-full max-w-[580px] flex-col items-center">
        <header className="flex w-full flex-col items-center text-center">
          <div className="relative mb-6 size-[104px] sm:size-[120px]">
            <div
              aria-hidden="true"
              className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-white/45 via-purple-400/30 to-white/10 shadow-[0_0_42px_rgba(168,85,247,0.48)] motion-safe:animate-pulse"
            />
            <Image
              src="/logo/logo.jpg"
              alt="BFSS Tamil community logo"
              width={120}
              height={120}
              priority
              sizes="120px"
              className="relative z-10 size-full rounded-full border-[3px] border-purple-500/55 object-cover shadow-2xl"
            />
            <span
              className="absolute -bottom-0.5 right-0 z-20 grid size-8 place-items-center rounded-full border-[3px] border-[#0b0513] bg-gradient-to-br from-purple-500 to-indigo-500 shadow-[0_4px_14px_rgba(168,85,247,0.55)]"
              title="Official BFSS Tamil links"
            >
              <FaCheck className="size-3.5" aria-hidden="true" />
              <span className="sr-only">Verified</span>
            </span>
          </div>

          <p className="mb-3 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-purple-300/70">
            Official community hub
          </p>
          <h1 className="bg-gradient-to-br from-white via-purple-100 to-purple-400 bg-clip-text text-3xl font-black italic leading-none tracking-[-0.045em] text-transparent drop-shadow-[0_8px_28px_rgba(168,85,247,0.28)] sm:text-[2.2rem]">
            BFSS TAMIL COMMUNITY
          </h1>
          <p className="mt-3 text-xs font-medium tracking-[0.12em] text-white/65 sm:text-sm">
            REMEMBER THE GOAL AND NEVER GIVE UP!
          </p>

          <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_8px_30px_rgba(0,0,0,0.24)] backdrop-blur-xl">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            </span>
            <span>
              <strong className="font-extrabold text-white">Official</strong>{" "}
              BFSS Tamil Links
            </span>
          </div>
        </header>

        <section
          className="mt-8 flex w-full flex-col gap-3.5 sm:gap-4"
          aria-label="BFSS Tamil community links"
        >
          {communityLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={updateGlare}
                style={{ "--entry-delay": `${index * 70}ms` } as CSSProperties}
                className={`group relative flex min-h-[76px] w-full items-center justify-between overflow-hidden rounded-[20px] border border-white/10 border-t-white/25 bg-[#21142f]/55 px-4 py-3.5 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.14),0_18px_36px_rgba(0,0,0,0.36)] backdrop-blur-2xl transition duration-500 ease-out before:pointer-events-none before:absolute before:left-[var(--glare-x,50%)] before:top-[var(--glare-y,50%)] before:size-72 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-[radial-gradient(circle,rgba(255,255,255,0.2),rgba(168,85,247,0.12)_35%,transparent_70%)] before:opacity-0 before:transition-opacity before:duration-300 after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:h-1/2 after:bg-gradient-to-b after:from-white/[0.07] after:to-transparent hover:-translate-y-1 hover:scale-[1.01] hover:border-purple-400/50 hover:bg-[#2a193d]/65 hover:before:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090411] motion-safe:animate-[links-rise_.65s_cubic-bezier(.2,.8,.2,1)_both] motion-safe:[animation-delay:var(--entry-delay)] motion-reduce:transform-none ${item.hoverClass}`}
              >
                <span className="relative z-10 flex min-w-0 items-center gap-3.5 sm:gap-4">
                  <span
                    className={`grid size-12 shrink-0 place-items-center rounded-2xl border shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_8px_18px_rgba(0,0,0,0.22)] transition duration-500 group-hover:scale-110 ${item.iconClass}`}
                  >
                    <Icon
                      className={`size-6 transition-transform duration-500 motion-reduce:animate-none ${item.animationClass}`}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="min-w-0 text-left">
                    <span className="block text-[0.96rem] font-bold leading-tight tracking-[-0.015em] sm:text-[1.05rem]">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[0.72rem] font-medium capitalize leading-snug text-white/55 sm:text-[0.78rem]">
                      {item.description}
                    </span>
                  </span>
                </span>

                <span className="relative z-10 ml-2 flex shrink-0 items-center gap-2">
                  {item.badge && (
                    <span
                      className={`hidden rounded-full px-2.5 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.06em] shadow-lg min-[390px]:inline-flex ${item.badgeClass}`}
                    >
                      {item.badge}
                    </span>
                  )}
                  <FaChevronRight
                    className="size-4 text-white/35 transition duration-300 group-hover:translate-x-1 group-hover:text-purple-300"
                    aria-hidden="true"
                  />
                </span>
              </a>
            );
          })}
        </section>

        <footer className="mt-9 flex w-full flex-col items-center gap-4 text-center">
          <div className="flex max-w-[500px] gap-2.5 rounded-2xl border border-white/[0.07] bg-[#12091d]/50 px-4 py-3 text-left text-[0.68rem] leading-relaxed text-white/40 backdrop-blur-xl sm:text-xs">
            <FaExclamationTriangle
              className="mt-0.5 size-3.5 shrink-0 text-amber-300/65"
              aria-hidden="true"
            />
            <p>
              <strong className="font-bold text-white/60">Risk warning:</strong>{" "}
              Binary options, forex, and digital assets involve a high risk of
              loss and may not be suitable for everyone. BFSS content is for
              education only, not financial advice. Never trade money you cannot
              afford to lose.
            </p>
          </div>
          <p className="text-xs font-medium text-white/35">
            © 2026{" "}
            <span className="font-bold text-purple-300/80">BFSS Tamil</span>.
            All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
