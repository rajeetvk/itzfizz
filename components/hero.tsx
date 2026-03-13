"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Hero() {

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const carRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {

    gsap.registerPlugin(ScrollTrigger);

    // prevent browser restoring scroll
    if ('scrollRestoration' in history) {
      history.scrollRestoration = "manual";
    }

    window.scrollTo(0,0);

    const ctx = gsap.context(() => {

      // Headline animation
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          opacity: 0,
          y: 60,
          duration: 1.2,
          ease: "power2.out"
        });
      }

      // Stats animation
      if (statsRef.current) {
        gsap.from(statsRef.current.children, {
          opacity: 0,
          y: 40,
          stagger: 0.3,
          delay: 0.5,
          ease: "power2.out"
        });
      }

      // Car scroll animation
      if (carRef.current && sectionRef.current) {
        gsap.to(carRef.current, {
          x: () => window.innerWidth + 300,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=1200",
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true
          }
        });
      }

    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();

  }, []);

  return (

    <section
      ref={sectionRef}
      className="h-screen flex flex-col items-center justify-center text-center bg-black text-white relative overflow-hidden"
    >

      {/* Headline */}
      <h1
        ref={titleRef}
        className="text-6xl font-bold tracking-[0.4em]"
      >
        WELCOME ITZ FIZZ
      </h1>

      {/* Stats */}
      <div
        ref={statsRef}
        className="flex gap-16 mt-16"
      >

        <div>
          <p className="text-4xl font-bold">98%</p>
          <p className="text-gray-400">Client Satisfaction</p>
        </div>

        <div>
          <p className="text-4xl font-bold">250+</p>
          <p className="text-gray-400">Projects Completed</p>
        </div>

        <div>
          <p className="text-4xl font-bold">15</p>
          <p className="text-gray-400">Countries Served</p>
        </div>

      </div>

      {/* Car */}
      <img
        ref={carRef}
        src="/car.png"
        onLoad={() => ScrollTrigger.refresh()}
        className="absolute bottom-20 -left-64 w-64"
      />

    </section>

  );
}