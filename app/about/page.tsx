"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function About() {
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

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
      <section className="min-h-[819px] flex flex-col lg:flex-row px-margin-mobile md:px-margin-desktop gap-gutter mb-section-gap">
        <div className="w-full lg:w-1/2 flex flex-col justify-center reveal-up">
          <h1 className="text-display-lg-mobile md:text-display-lg text-primary mb-8 pr-4">
            Architecting <br/><span className="text-secondary">Clarity</span> <br/>in Chaos.
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-md">
            We strip away the non-essential to reveal the undeniable truth of your brand. A philosophy built on reduction, speed, and precision.
          </p>
        </div>
        <div className="w-full lg:w-1/2 h-[512px] lg:h-auto relative bg-surface-container-low rounded-lg overflow-hidden shadow-ambient reveal-up hover-tilt interactive">
          <div className="absolute inset-0 bg-cover bg-center w-full h-full mix-blend-multiply opacity-80 transition-transform duration-700 hover:scale-105" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCNDwTo2-mWQJP_Qh--893O79F8izCuW_LYsx2ABcduI8tWPoKlb4ejkf1y9LyLzGkiCZFufyZ2qJ---oithkEomd1PBVWDlCrFg46gKPkRRkLjghKbOPB_cS_rV5ms7GGrYuEqLs-PT84wUCeFvqsA13bk4Cx_5AA-aIglR1r_CmUr4RI710WGcPA88_OilGOiaPn-KeqKtP1Zw4ccHOTGEoayCjTgshPr0DpDvbAuSawBl7ynI_cH')"}}></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-surface/20 to-transparent"></div>
        </div>
      </section>

      <section className="px-margin-mobile md:px-margin-desktop mb-section-gap reveal-up">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-4 md:col-start-2">
            <h2 className="text-label-caps text-secondary mb-6 uppercase tracking-widest">Our Story</h2>
          </div>
          <div className="md:col-span-6">
            <h3 className="text-headline-md text-primary mb-8">
              Born from a desire to eliminate noise. We believe that true luxury is found in intellectual breathing room.
            </h3>
            <p className="text-body-md text-on-surface-variant mb-6">
              Since our inception, PREMIER has operated on a singular principle: kinetic minimalism. Every interaction, every pixel, every strategy is pressure-tested against necessity. If it does not serve a functional purpose or guide the eye intentionally, it is removed.
            </p>
            <p className="text-body-md text-on-surface-variant">
              Our methodology blends the structural authority of high-end print media with the fluid, interactive capabilities of modern web technology. We don't just design interfaces; we engineer digital atmospheres that are fast, decisive, and sophisticated.
            </p>
          </div>
        </div>
      </section>

      <section className="px-margin-mobile md:px-margin-desktop mb-section-gap reveal-up bg-surface-container-low py-24 rounded-2xl mx-margin-mobile md:mx-margin-desktop shadow-ambient">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-gutter text-center">
          <div className="flex flex-col items-center justify-center p-6 interactive hover:scale-105 transition-transform">
            <span className="text-display-lg text-primary counter" data-target="15" ref={el => { counterRefs.current[0] = el; }}>0</span>
            <span className="text-label-caps text-secondary mt-4 uppercase">Years Experience</span>
          </div>
          <div className="flex flex-col items-center justify-center p-6 interactive hover:scale-105 transition-transform md:border-l md:border-r border-outline-variant/30">
            <div className="flex items-baseline">
              <span className="text-display-lg text-primary counter" data-target="250" ref={el => { counterRefs.current[1] = el; }}>0</span>
              <span className="text-headline-md text-primary">+</span>
            </div>
            <span className="text-label-caps text-secondary mt-4 uppercase">Global Clients</span>
          </div>
          <div className="flex flex-col items-center justify-center p-6 interactive hover:scale-105 transition-transform">
            <div className="flex items-baseline">
              <span className="text-display-lg text-primary counter" data-target="400" ref={el => { counterRefs.current[2] = el; }}>0</span>
              <span className="text-headline-md text-primary">+</span>
            </div>
            <span className="text-label-caps text-secondary mt-4 uppercase">Projects Delivered</span>
          </div>
        </div>
      </section>
    </>
  );
}
