"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ThreejsHero from "@/components/ThreejsHero";

export default function Home() {
  const counterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    counterRefs.current.forEach(counter => {
      if (!counter) return;
      const target = +(counter.getAttribute('data-target') || 0);
      
      ScrollTrigger.create({
        trigger: counter,
        start: "top 90%",
        onEnter: () => {
          let count = 0;
          const updateCount = () => {
            const increment = target / 50;
            if(count < target) {
              count = Math.ceil(count + increment);
              counter.innerText = count.toString();
              setTimeout(updateCount, 40);
            } else {
              counter.innerText = target.toString();
            }
          };
          updateCount();
        },
        once: true
      });
    });
  }, []);

  return (
    <>
      <section className="relative w-full h-[100vh] flex items-center justify-center overflow-hidden -mt-[80px]">
        <div className="absolute inset-0 z-0"></div>
        <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center opacity-50 mix-blend-multiply">
          <div className="absolute inset-0 w-full h-full bg-transparent pointer-events-none">
            <ThreejsHero />
          </div>
        </div>
        <div className="relative z-20 text-center px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto flex flex-col items-center">
          <h1 className="text-display-lg-mobile md:text-display-2xl text-primary tracking-tighter leading-none mb-8 reveal-up">
            SHAPING<br />THE FUTURE.
          </h1>
          <p className="text-body-lg max-w-2xl text-on-surface-variant reveal-up delay-100">
            A premium design and engineering collective delivering high-performance digital experiences for ambitious brands.
          </p>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center reveal-up delay-200">
          <span className="text-label-caps text-on-surface-variant mb-2">SCROLL</span>
          <div className="w-[1px] h-12 bg-on-surface-variant/30 overflow-hidden relative">
            <div className="w-full h-full bg-primary absolute top-0 left-0 animate-[slideDown_2s_ease-in-out_infinite]"></div>
          </div>
        </div>
      </section>

      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-low" id="about">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
          <div className="reveal-up pr-0 md:pr-12">
            <h2 className="text-display-lg-mobile md:text-display-lg text-primary mb-6">INTENTIONAL ASYMMETRY.</h2>
            <p className="text-body-md text-on-surface-variant mb-8">
              We believe in the power of negative space and kinetic minimalism. Our approach blends the structural authority of high-end print media with fluid, modern web technologies to create fast, decisive, and sophisticated products.
            </p>
            <div className="grid grid-cols-3 gap-4 border-t border-outline-variant pt-8">
              <div>
                <div 
                  className="text-headline-md text-primary" 
                  data-target="15" 
                  ref={el => { counterRefs.current[0] = el; }}
                >0</div>
                <div className="text-label-caps text-on-surface-variant">YEARS</div>
              </div>
              <div>
                <div 
                  className="text-headline-md text-primary" 
                  data-target="250" 
                  ref={el => { counterRefs.current[1] = el; }}
                >0</div>
                <div className="text-label-caps text-on-surface-variant">CLIENTS</div>
              </div>
              <div>
                <div 
                  className="text-headline-md text-primary" 
                  data-target="400" 
                  ref={el => { counterRefs.current[2] = el; }}
                >0</div>
                <div className="text-label-caps text-on-surface-variant">PROJECTS</div>
              </div>
            </div>
          </div>
          <div className="relative h-[600px] w-full reveal-up delay-100 ambient-card rounded-xl overflow-hidden group interactive">
            <div 
              className="absolute inset-0 bg-cover bg-center w-full h-full transition-transform duration-700 group-hover:scale-105" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBE0QHAnPPxJqa-CF7WXKg6pzlIup2SXLVd26w2CSfRQJrbvLJ1hvARs26_1wO8b_xIxaaBcQwIFaUVtdHDWoKe7-ruGsyhnYiSbfH9P8P5tHn0IwIY9bowUTC2oTenbe8bcpdrh6gXZIBYxVC3vlN_XxoQgPoIJs4_txPiukoqnjmVwLANY44LWG6Cnvi9zqoskEAuwq3pYo61BvTGuqtYnMGTXttOPtDTO5kHV1Dd92N-2htC9oo0')" }}
            ></div>
          </div>
        </div>
      </section>
    </>
  );
}
