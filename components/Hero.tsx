"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import PhotoFrame from "@/components/PhotoFrame";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gw", { opacity: 0, duration: 0.8, stagger: 0.06, ease: "power2.out", delay: 0.3 });
      gsap.from(".hl", { yPercent: 110, duration: 1.1, ease: "power4.out", delay: 0.9 });
      gsap.from(".hs", { opacity: 0, y: 20, duration: 0.9, stagger: 0.1, ease: "power3.out", delay: 1.2 });
      gsap.fromTo(
        ".hf",
        { clipPath: "inset(100% 0 0 0)" },
        { clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "power4.inOut", stagger: 0.18, delay: 0.5 }
      );
      gsap.to(".hf-a", {
        y: -50,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hf-b", {
        y: 60,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const grey = "Fast food & B.B.Q, Orangi Town.".split(" ");

  return (
    <section ref={root} id="top" className="relative overflow-hidden bg-paper px-5 pb-24 pt-36 md:px-14 md:pt-44">
      <img
        src="/images/banners/hero-feast.jpg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-paper/50"
      />
      <div className="relative z-10 mx-auto grid max-w-[1500px] items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div className="pb-4">
          <div className="hs mb-6 flex flex-wrap items-center gap-x-4">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">
              Bhashani Pakwan Center
            </span>
            <span className="urdu text-xl text-ink/70">بھاشانی پکوان سینٹر</span>
          </div>

          <h1 className="display text-[clamp(2.7rem,5.8vw,5.6rem)] text-ink">
            <span className="block text-ink/40">
              {grey.map((w, i) => (
                <span key={i} className="gw inline-block pr-[.22em]">
                  {w}
                </span>
              ))}
            </span>
            <span className="block overflow-hidden pb-[.12em]">
              <span className="hl block">Come hungry, leave happy.</span>
            </span>
          </h1>

          <p className="hs mt-7 max-w-[34rem] text-[18px] leading-relaxed text-ink/70">
            Zingers, broast, tikka and boti, karahi, handi and biryani. Freshly grilled over live charcoal and delivered hot straight from our kitchen.
          </p>

          <div className="hs mt-10 flex flex-wrap gap-3.5">
            <a
              href="#menu"
              className="rounded-full bg-royal px-8 py-4 text-sm font-semibold text-white shadow-md transition-all hover:bg-red hover:shadow-lg"
            >
              Explore Menu
            </a>
            <a
              href="#deals"
              className="rounded-full bg-white px-8 py-4 text-sm font-semibold text-ink ring-1 ring-ink/15 transition-all hover:bg-ink hover:text-white"
            >
              View Hot Deals
            </a>
          </div>
        </div>

        <div className="relative mx-auto h-[460px] w-full max-w-[640px] sm:h-[600px] lg:h-[660px]">
          <div className="hf-b absolute left-0 top-[10%] h-[82%] w-[56%] shadow-2xl">
            <PhotoFrame
              slug="zinger-burger"
              fallback="burger"
              label="Zinger Burger"
              tone="red"
              className="hf h-full w-full rounded-[24px]"
            />
          </div>
          <div className="hf-a absolute right-0 top-0 h-[52%] w-[40%] shadow-xl">
            <PhotoFrame
              slug="chicken-malai-tikka"
              fallback="bbq"
              label="Malai Tikka"
              tone="navy"
              className="hf h-full w-full rounded-[24px]"
            />
          </div>
          <div className="hf-b absolute bottom-0 right-0 h-[42%] w-[40%] shadow-xl">
            <PhotoFrame
              slug="mayo-fries"
              fallback="fries"
              label="Mayo Fries"
              tone="gold"
              className="hf h-full w-full rounded-[24px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
