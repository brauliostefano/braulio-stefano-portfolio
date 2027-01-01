import { ReactLenis } from 'lenis/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

import Header from './components/Header';
import WorkXReveal from './components/WorkXReveal';

import StudioHero from './components/StudioHero';
import StudioMarquee from './components/StudioMarquee';
import StudioAbout from './components/StudioAbout';
import Services from './components/Services';
import StudioWork from './components/StudioWork';
import StudioSkills from './components/StudioSkills';
import StudioTestimonials from './components/StudioTestimonials';
import StudioFaqs from './components/StudioFaqs';
import StudioFooter from './components/StudioFooter';

const App = () => {
  useGSAP(() => {
    const elements = gsap.utils.toArray<HTMLElement>('.reveal-up');

    elements.forEach((element) => {
      const once = element.closest('[data-reveal-once]') !== null;
      gsap.to(element, {
        scrollTrigger: once
          ? {
              trigger: element,
              start: '-200 bottom',
              toggleActions: 'play none none none',
            }
          : {
              trigger: element,
              start: '-200 bottom',
              end: 'bottom 80%',
              scrub: true,
            },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
      });
    });
  });

  return (
    <ReactLenis
      root
      options={{
        duration: 1.7,
        wheelMultiplier: 0.8,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      }}
    >
      <Header />
      <main>
        <StudioHero />
        <StudioMarquee />
        <StudioAbout />
        <Services />
        <WorkXReveal>
          <StudioWork />
        </WorkXReveal>
        <StudioSkills />
        <StudioTestimonials />
        <StudioFaqs />
      </main>
      <StudioFooter />
    </ReactLenis>
  );
};

export default App;
