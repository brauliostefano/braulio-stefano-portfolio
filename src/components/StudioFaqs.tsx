import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import SleepingCat from './SleepingCat';

interface Faq {
  q: string;
  a: string[];
}

const faqs: Faq[] = [
  {
    q: "Who are you when you're not shipping code?",
    a: [
      'Usually somewhere outdoors, with a camera, on a trail, or trying to learn a new language. I travel, hike, climb, run, and camp whenever I get the chance.',
      'Photography taught me patience, composition, and how to find beauty in everyday things. It also taught me that knowing what to leave out is just as important as knowing what to include.',
      'I bring that same mindset into the interfaces I build.',
    ],
  },
  {
    q: 'What makes you different from other developers?',
    a: [
      "I'm genuinely curious about how things work, not just how to make them work. I enjoy turning ambiguous ideas into real products, exploring emerging technologies, and paying attention to the details that often get overlooked.",
      "I approach development thinking about the person on the other side of the screen, not just the code behind it. Good engineering should make people's lives easier, not give them more things to figure out.",
    ],
  },
  {
    q: 'Frontend or backend: pick a side.',
    a: [
      'Neither. I enjoy working at the intersection of both. I can move from designing an interface and prototyping an interaction to figuring out database architecture, APIs, infrastructure, and performance.',
      'Understanding the entire picture helps me make better decisions and build products that feel as good as they work.',
    ],
  },
  {
    q: 'What project are you most proud of?',
    a: [
      "Martin Garrix's official site. Building for one of the top artists in the world means working in an international context, with an audience everywhere and a quality bar that doesn't leave room for 'almost there'.",
      'What I enjoyed most was the mix: an ambitious design that had to become something real, with the motion, the detail, and the performance to match. Seeing it live and feeling like the original idea is hard to beat.',
      'Lid is a close second. Turning an on-chain Web3 platform into something as intuitive as a traditional product taught me a lot about making complex technology feel almost invisible.',
    ],
  },
  {
    q: 'How do you work with designers?',
    a: [
      "I don't see design and development as separate conversations. I can work from an initial idea, build wireframes and prototypes, define interactions, and help establish design systems from scratch.",
      'My background in photography and visual design gives me a different perspective when translating creative ideas into functional interfaces.',
      "If a designer imagines a very specific transition, hover state, or interaction, my first instinct isn't to say it can't be done. It's to figure out how.",
    ],
  },
  {
    q: "What do you do when you don't know something?",
    a: [
      'I investigate. I read documentation, break the problem into smaller pieces, build prototypes, explore different approaches, and talk to other developers.',
      "AI is part of that process, but so are technical forums, previous experiences, and conversations with colleagues. Being experienced doesn't mean knowing everything.",
      'It means knowing how to find the answer and having the judgment to recognize a good one.',
    ],
  },
  {
    q: 'Is AI writing your code?',
    a: [
      "AI is part of my workflow, absolutely. But I believe there's a big difference between using automation and surrendering your judgment to it.",
      "Think of it like flying a plane with autopilot: you still need to understand altitude, speed, navigation, and what to do when something goes wrong. If I find myself babysitting an AI instead of directing it, that's usually a sign that something in my approach needs fixing.",
      'I use AI to move faster, explore solutions, and challenge my assumptions. But I need to understand the system, own the architecture, and stand behind every decision that ships.',
    ],
  },
  {
    q: 'Why should we work with you?',
    a: [
      "I've spent seven years building digital products across more than 24 projects, working with teams and clients including Martin Garrix, STMPD RCRDS, Nike, Oysho, and Sanfer.",
      "I've led innovation initiatives, built scalable applications, worked with multidisciplinary teams of up to 50 people, and collaborated across different countries and languages.",
      "I bring more than technical experience. I care about the details, communicate openly, understand the creative process, and take ownership of the final product. My goal is to make sure you always know what's happening, why we're doing it, and that someone genuinely cares about getting it right.",
    ],
  },
  {
    q: 'Where are you based, and do you work remotely?',
    a: [
      "I'm based between Mexico City and Buenos Aires, and I'm comfortable working with international teams across different time zones. I've collaborated with people across Europe, the US, and Latin America, working in English, Spanish, and multicultural environments.",
      "Remote work isn't just about being online. It's about communication, trust, and knowing how to keep things moving.",
    ],
  },
];

const DEFAULT_OPEN_INDEX = 0;

const StudioFaqs = () => {
  const [openIndex, setOpenIndex] = useState<number>(DEFAULT_OPEN_INDEX);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pinRef = useRef<{ row: HTMLDivElement; top: number } | null>(null);

  const toggle = (idx: number) => {
    const row = rowRefs.current[idx];
    if (row) pinRef.current = { row, top: row.getBoundingClientRect().top };
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const delta = pin.row.getBoundingClientRect().top - pin.top;
      if (Math.abs(delta) > 0.5) {
        window.scrollBy({ top: delta, behavior: 'instant' });
      }
      if (now - start < 600) {
        frame = requestAnimationFrame(step);
      } else {
        pinRef.current = null;
      }
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [openIndex]);

  return (
    <section
      id="faqs"
      data-reveal-once
      className="relative w-full text-ink py-20 sm:py-28 px-6 sm:px-10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <p className="font-display font-bold text-xs uppercase tracking-[0.2em] text-ink/75 mb-3">
            Frequently Asked Questions
          </p>
          <h2 className="font-display font-bold uppercase text-5xl sm:text-6xl xl:text-[4.25rem] leading-[0.94] tracking-tight text-ink reveal-up">
            Things you
            <br />
            might ask
          </h2>

          <SleepingCat />
        </div>

        <div className="lg:col-span-7 w-full">
          {faqs.map((faq, idx) => {
            const isOpen = idx === openIndex;
            return (
              <div
                className={`faqRow reveal-up${isOpen ? ' faqRowOpen' : ''}`}
                key={faq.q}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
              >
                <div className="faqCard">
                  <h3>
                    <button
                      type="button"
                      id={`faqQuestion${idx}`}
                      className="faqQuestion"
                      aria-expanded={isOpen}
                      aria-controls={`faqAnswer${idx}`}
                      onClick={() => toggle(idx)}
                    >
                      <span>{faq.q}</span>
                      <span className="faqIcon" aria-hidden="true" />
                    </button>
                  </h3>

                  <div
                    id={`faqAnswer${idx}`}
                    className="faqAnswer"
                    role="region"
                    aria-labelledby={`faqQuestion${idx}`}
                  >
                    <div className="faqAnswerInner">
                      <div className="faqAnswerText">
                        {faq.a.map((paragraph, p) => {
                          const offset = faq.a
                            .slice(0, p)
                            .join(' ')
                            .split(' ').length;
                          return (
                            <p key={p}>
                              {paragraph.split(' ').map((word, w) => (
                                <Fragment key={w}>
                                  <span
                                    className="faqWord"
                                    style={
                                      { '--w': offset + w } as CSSProperties
                                    }
                                  >
                                    {word}
                                  </span>{' '}
                                </Fragment>
                              ))}
                            </p>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StudioFaqs;
