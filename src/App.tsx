import { FormEvent, Fragment, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { ChevronDown } from 'lucide-react';

type Frequency = 'once' | 'month';

interface Tier {
  amount: number;
  label: string;
  months: number;
  chipTag: string;
  description: string;
}

interface BreakdownItem {
  id: 'fees' | 'books' | 'lunch' | 'admin';
  segmentClass: string;
  swatchClass: string;
  segmentLabel: string;
  title: string;
  description: string;
}

const TIERS: Tier[] = [
  {
    amount: 15000,
    label: '1 month',
    months: 1,
    chipTag: '= 1 month of school',
    description:
      'One month of fees, books and lunch for one child. A good place to start, and you can repeat it monthly.',
  },
  {
    amount: 45000,
    label: '1 term',
    months: 3,
    chipTag: '= 1 term (3 months)',
    description:
      'Three months, which is a full term. The school is paid at the start of the term, so the child cannot be sent home for fees halfway through.',
  },
  {
    amount: 135000,
    label: 'a full school year',
    months: 9,
    chipTag: '= a full school year',
    description:
      'Nine months, from September to June. The child and her family do not have to think about fees all year.',
  },
];

const BREAKDOWN_ITEMS: BreakdownItem[] = [
  {
    id: 'fees',
    segmentClass: 's1',
    swatchClass: 'sw-blue',
    segmentLabel: 'Fees ₦8,300',
    title: 'School fees · ₦8,300',
    description:
      'Paid straight to the partner school at the start of the month, so a child is never sent home over fees.',
  },
  {
    id: 'books',
    segmentClass: 's2',
    swatchClass: 'sw-yel',
    segmentLabel: 'Books ₦3,200',
    title: 'Books · ₦3,200',
    description:
      'Textbooks for the term plus six exercise books, a pencil case and a school bag in the first month.',
  },
  {
    id: 'lunch',
    segmentClass: 's3',
    swatchClass: 'sw-red',
    segmentLabel: 'Lunch ₦2,300',
    title: 'Lunch · ₦2,300',
    description: 'A hot meal on each of about 20 school days, which comes to ₦115 a day.',
  },
  {
    id: 'admin',
    segmentClass: 's4',
    swatchClass: 'sw-gray',
    segmentLabel: '₦1,200',
    title: 'Running costs · ₦1,200',
    description:
      'Bank charges, the yearly audit and the programme officers who visit each school every two weeks.',
  },
];

const MONTHS = ['S', 'O', 'N', 'J', 'F', 'M', 'A', 'M', 'J'];

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'How do you vet schools?',
    answer:
      'Every partner school in Ikorodu, Mushin, and Ajegunle passes a four-step check before receiving a single naira: Lagos State SUBEB/ministry registration, unannounced classroom and kitchen inspections, teacher-to-pupil ratio verification (max 30:1), and an agreement to accept direct bank transfers in full so no sponsored child is ever sent home mid-term.',
  },
  {
    question: 'Can I visit the school?',
    answer:
      'Yes. Monthly and full-year sponsors can schedule an accompanied morning visit to one of our 12 partner schools with two weeks’ notice through our Lagos office. To protect children’s privacy and dignity, visits follow strict safeguarding guidelines and no photos are taken without guardian consent.',
  },
  {
    question: 'How do I know my donation actually paid a child’s fees?',
    answer:
      'You receive an instant receipt when you give, followed by our monthly class update showing term settlements. Every school invoice is paid directly by bank transfer—never in cash—and audited line-by-line in our annual report.',
  },
  {
    question: 'What happens if I pause or cancel a monthly gift?',
    answer:
      'You can pause or cancel a monthly pledge anytime with one email. We hold a one-term reserve buffer so a child already in class is never pulled out mid-term while we match another sponsor.',
  },
  {
    question: 'Does my gift sponsor one specific child?',
    answer:
      'Yes—₦15,000 a month or ₦135,000 for a full school year covers one child’s fees, textbooks, and hot daily lunches across the Sep–Jun academic calendar. You receive their first-term and third-term grade progress notes while your payment settles directly into the school’s fee schedule.',
  },
  {
    question: 'How do Naira and international card donations work?',
    answer:
      'Brillante Futuros Foundation is CAC-registered in Nigeria. You can give directly in Naira via card or bank transfer, or from abroad in USD, GBP, or EUR—your card converts automatically at checkout with zero hidden platform markups.',
  },
];

interface PencilSpec {
  x: number;
  y: number;
  h: number;
  fill: string;
}

const PENCILS: PencilSpec[] = [
  { x: 18, y: 53, h: 125, fill: '#FFD84D' },
  { x: 86, y: 56, h: 122, fill: '#D94B4B' },
  { x: 170, y: 53, h: 125, fill: '#FFFFFF' },
  { x: 237, y: 67, h: 111, fill: '#8FB0F2' },
  { x: 297, y: 71, h: 107, fill: '#FFD84D' },
  { x: 385, y: 85, h: 93, fill: '#F2A23A' },
  { x: 455, y: 90, h: 88, fill: '#D94B4B' },
  { x: 517, y: 70, h: 108, fill: '#8FB0F2' },
  { x: 605, y: 76, h: 102, fill: '#FFFFFF' },
  { x: 671, y: 64, h: 114, fill: '#FFD84D' },
  { x: 738, y: 54, h: 124, fill: '#FFD84D' },
  { x: 810, y: 83, h: 95, fill: '#D94B4B' },
  { x: 882, y: 51, h: 127, fill: '#FFFFFF' },
  { x: 959, y: 52, h: 126, fill: '#8FB0F2' },
  { x: 1040, y: 92, h: 86, fill: '#FFD84D' },
  { x: 1109, y: 72, h: 106, fill: '#F2A23A' },
  { x: 1172, y: 100, h: 78, fill: '#D94B4B' },
  { x: 1262, y: 100, h: 78, fill: '#8FB0F2' },
  { x: 1319, y: 87, h: 91, fill: '#FFFFFF' },
  { x: 1407, y: 90, h: 88, fill: '#FFD84D' },
  { x: 1478, y: 82, h: 96, fill: '#FFD84D' },
  { x: 1540, y: 88, h: 90, fill: '#D94B4B' },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function Naira() {
  return (
    <span className="naira-wrap">
      <span className="sr-only">₦</span>
      <svg
        className="naira-svg"
        viewBox="0 0 22 22"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 18.5V3.5L17 18.5V3.5" />
        <path d="M2.5 9.2H19.5" />
        <path d="M2.5 13.2H19.5" />
      </svg>
    </span>
  );
}

function NairaAmount({ value }: { value: number }) {
  return (
    <span className="naira-amt">
      <Naira />
      {value.toLocaleString('en-US')}
    </span>
  );
}

function WithNaira({ text }: { text: string }) {
  const parts = text.split('₦');
  return (
    <>
      {parts.map((part, idx) => (
        <Fragment key={idx}>
          {idx > 0 && <Naira />}
          {part}
        </Fragment>
      ))}
    </>
  );
}

export default function App() {
  const heroToggleId = useId();
  const finToggleId = useId();

  const [freq, setFreq] = useState<Frequency>('once');
  const [cur, setCur] = useState<number>(0);
  const [otherAmount, setOtherAmount] = useState<string>('');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [submittedFirstName, setSubmittedFirstName] = useState<string | null>(null);
  const [nlEmail, setNlEmail] = useState<string>('');
  const [nlMessage, setNlMessage] = useState<string>('');
  const [moneyInView, setMoneyInView] = useState<boolean>(false);
  const [activeBreakdown, setActiveBreakdown] = useState<BreakdownItem['id'] | null>(null);
  const [reportOpen, setReportOpen] = useState<boolean>(false);
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);
  const [footerInfo, setFooterInfo] = useState<string>('');
  const [showSticky, setShowSticky] = useState<boolean>(false);

  const heroCardRef = useRef<HTMLDivElement | null>(null);
  const finCardRef = useRef<HTMLDivElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const moneyRef = useRef<HTMLElement | null>(null);
  const donateRef = useRef<HTMLElement | null>(null);
  const countRefs = useRef<Array<HTMLElement | null>>([]);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const selectedTier = TIERS[cur];
  const parsedCustom = otherAmount.replace(/\D/g, '');
  const activeAmount = parsedCustom ? Number(parsedCustom) : selectedTier.amount;
  const ctaContent =
    freq === 'month' ? (
      <span className="btn-txt">
        Give <NairaAmount value={activeAmount} /> every month
      </span>
    ) : (
      <span className="btn-txt">
        Donate <NairaAmount value={activeAmount} /> now
      </span>
    );

  const yearHelperContent =
    freq === 'month' ? (
      <>
        Gives <NairaAmount value={selectedTier.amount} /> every month, so a child stays in school
        all year.
      </>
    ) : (
      <>Covers {selectedTier.label} of school for one child (Sep–Jun school year).</>
    );

  const scrollToDonate = () => {
    donateRef.current?.scrollIntoView({ block: 'start' });
  };

  const selectTier = (index: number, shouldScroll = false) => {
    setCur(index);
    setOtherAmount('');
    if (shouldScroll) {
      scrollToDonate();
    }
  };

  const handleDonationSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const first = donorName.trim().split(' ')[0] || '';
    setSubmittedFirstName(first);
  };

  const handleResetDonation = () => {
    setSubmittedFirstName(null);
    setDonorName('');
    setDonorEmail('');
    setOtherAmount('');
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNlMessage('Thank you. The first email arrives next month.');
    setNlEmail('');
  };

  useEffect(() => {
    const origin = window.location.origin;
    const pageUrl = `${origin}${window.location.pathname}`;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = pageUrl;

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = pageUrl;

    const ogImages = document.querySelectorAll<HTMLMetaElement>('meta[property="og:image"]');
    ogImages.forEach((tag) => {
      const val = tag.getAttribute('content');
      if (val && val.startsWith('/')) tag.content = `${origin}${val}`;
    });

    const twImage = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]');
    if (twImage) {
      const val = twImage.getAttribute('content');
      if (val && val.startsWith('/')) twImage.content = `${origin}${val}`;
    }
  }, []);

  useEffect(() => {
    const vis = { h: true, f: false, t: false };
    const updateSticky = () => {
      setShowSticky(!vis.h && !vis.f && !vis.t);
    };

    const observers: IntersectionObserver[] = [];

    if (footerRef.current) {
      const obsFooter = new IntersectionObserver((entries) => {
        vis.t = entries[0]?.isIntersecting ?? false;
        updateSticky();
      });
      obsFooter.observe(footerRef.current);
      observers.push(obsFooter);
    }

    if (heroCardRef.current) {
      const obsHero = new IntersectionObserver((entries) => {
        vis.h = entries[0]?.isIntersecting ?? false;
        updateSticky();
      });
      obsHero.observe(heroCardRef.current);
      observers.push(obsHero);
    }

    if (finCardRef.current) {
      const obsFin = new IntersectionObserver(
        (entries) => {
          vis.f = entries[0]?.isIntersecting ?? false;
          updateSticky();
        },
        { threshold: 0.15 }
      );
      obsFin.observe(finCardRef.current);
      observers.push(obsFin);
    }

    if (moneyRef.current) {
      const obsMoney = new IntersectionObserver(
        (entries, observer) => {
          if (entries[0]?.isIntersecting) {
            setMoneyInView(true);
            observer.disconnect();
          }
        },
        { threshold: 0.28 }
      );
      obsMoney.observe(moneyRef.current);
      observers.push(obsMoney);
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rafIds: number[] = [];
    const obsCount = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          if (reducedMotion) return;
          const el = entry.target as HTMLElement;
          const to = Number(el.dataset.count || 0);
          const suf = el.dataset.suf || '';
          const t0 = performance.now();
          const step = (t: number) => {
            const k = Math.min((t - t0) / 1400, 1);
            const v = Math.round(to * (1 - Math.pow(1 - k, 3)));
            el.textContent = `${v}${suf}`;
            if (k < 1) {
              rafIds.push(requestAnimationFrame(step));
            }
          };
          rafIds.push(requestAnimationFrame(step));
        });
      },
      { threshold: 0.55 }
    );

    countRefs.current.forEach((el) => {
      if (el) obsCount.observe(el);
    });
    observers.push(obsCount);

    return () => {
      observers.forEach((o) => o.disconnect());
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  const renderFrequencyToggle = (groupId: string) => (
    <div className="tog" role="group" aria-label="Frequency">
      <button
        type="button"
        className={freq === 'once' ? 'on' : undefined}
        onClick={() => setFreq('once')}
      >
        {freq === 'once' && (
          <motion.span
            layoutId={`tog-pill-${groupId}`}
            className="tog-pill"
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          />
        )}
        One-time
      </button>
      <button
        type="button"
        className={freq === 'month' ? 'on' : undefined}
        onClick={() => setFreq('month')}
      >
        {freq === 'month' && (
          <motion.span
            layoutId={`tog-pill-${groupId}`}
            className="tog-pill"
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          />
        )}
        Monthly
      </button>
    </div>
  );

  const renderYearBlocks = (monthsActive: number, extraClass = '', staggerLoad = false) => (
    <div className={`yr${extraClass ? ` ${extraClass}` : ''}`}>
      {MONTHS.map((m, idx) =>
        staggerLoad ? (
          <motion.i
            key={`${m}-${idx}`}
            className={idx < monthsActive ? 'on' : undefined}
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, delay: 0.48 + idx * 0.035, ease: EASE_OUT }}
          >
            {m}
          </motion.i>
        ) : (
          <i key={`${m}-${idx}`} className={idx < monthsActive ? 'on' : undefined}>
            {m}
          </i>
        )
      )}
    </div>
  );

  const renderChips = (staggerLoad = false) => (
    <div className="chips">
      {TIERS.map((tier, idx) =>
        staggerLoad ? (
          <motion.button
            key={tier.amount}
            type="button"
            className={`chip${idx === cur ? ' on' : ''}`}
            onClick={() => selectTier(idx)}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.38, delay: 0.32 + idx * 0.07, ease: EASE_OUT }}
            whileTap={{ scale: 0.985 }}
          >
            <b className="tnum">
              <NairaAmount value={tier.amount} />
              {freq === 'month' && <small className="chip-mo"> /mo</small>}
            </b>
            <span>{tier.chipTag}</span>
          </motion.button>
        ) : (
          <button
            key={tier.amount}
            type="button"
            className={`chip${idx === cur ? ' on' : ''}`}
            onClick={() => selectTier(idx)}
          >
            <b className="tnum">
              <NairaAmount value={tier.amount} />
              {freq === 'month' && <small className="chip-mo"> /mo</small>}
            </b>
            <span>{tier.chipTag}</span>
          </button>
        )
      )}
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        className="site-header"
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
      >
        <a className="logo" href="#give">
          <svg
            viewBox="0 0 32 32"
            fill="none"
            stroke="#1B2236"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 8c4-2 8-2 12 1 4-3 8-3 12-1v17c-4-2-8-2-12 1-4-3-8-3-12-1z" />
            <path d="M16 9v17" />
            <path
              d="M22 4l1.2 2.4 2.6.4-1.9 1.8.5 2.6L22 10l-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z"
              fill="#FFD84D"
            />
          </svg>
          Brillante Futuros
        </a>
        <nav aria-label="Primary">
          <a href="#problem">The problem</a>
          <a href="#impact">Impact</a>
          <a href="#stories">Stories</a>
          <a href="#report">2025 report</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a
          className="btn y s"
          href="#donate"
          onClick={(e) => {
            e.preventDefault();
            scrollToDonate();
          }}
        >
          Donate
        </a>
        <motion.div className="scroll-rail" style={{ scaleX: smoothProgress }} aria-hidden="true" />
      </motion.header>

      <section className="hero" id="give">
        <div>
          <motion.div
            className="kick hand"
            initial={{ opacity: 0, y: 12, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT }}
          >
            188 children are waiting across 12 schools
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT }}
          >
            <span className="num">
              <NairaAmount value={15000} />
            </span>{' '}
            = 1 month of school for a child in Lagos.
          </motion.h1>
          <motion.p
            className="lead"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT }}
          >
            <b>412 children are in class today, and 188 more are waiting.</b> Together with 12
            Lagos partner schools we set capacity for 600 seats (50 per school)—your gift covers
            fees, books, and daily lunch to fill an open desk.
          </motion.p>
          <motion.div
            className="acts"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.34, ease: EASE_OUT }}
          >
            <a
              className="btn y"
              href="#donate"
              onClick={(e) => {
                e.preventDefault();
                scrollToDonate();
              }}
            >
              {ctaContent}
            </a>
            <a className="lnk" href="#stories">
              See their stories
            </a>
          </motion.div>
          <motion.div
            className="snap"
            initial={{ opacity: 0, y: 34, rotate: -9, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, rotate: -3, scale: 1 }}
            transition={{ type: 'spring', stiffness: 210, damping: 20, delay: 0.42 }}
          >
            <img
              src="/assets/aistudio/ada-portrait_9389c828.jpg"
              alt="Ada, a nine-year-old girl in a blue school blouse, smiling and looking to one side"
              referrerPolicy="no-referrer"
            />
            <div className="cap hand">Ada, 9</div>
          </motion.div>
        </div>

        <motion.div
          className="card"
          id="heroCard"
          ref={heroCardRef}
          initial={{ opacity: 0, y: 34, rotate: 2.5, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, rotate: 0.5, scale: 1 }}
          transition={{ type: 'spring', stiffness: 190, damping: 22, delay: 0.2 }}
        >
          <h2>Pick how you want to give</h2>
          {renderFrequencyToggle(heroToggleId)}
          {renderChips(true)}
          {renderYearBlocks(selectedTier.months, '', true)}
          <div className="yrl">{yearHelperContent}</div>
          <button type="button" className="btn y" onClick={scrollToDonate}>
            {ctaContent}
          </button>
          <div className="sm">Secure payment · Cancel a monthly gift any time</div>
        </motion.div>
      </section>

      <section className="trust-wrap" aria-label="Enrollment progress and trust metrics">
        <motion.div
          className="trust"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.48, ease: EASE_OUT }}
        >
          <div className="trust-cell">
            <b className="tnum">
              412 <span className="of-total">of 600 seats</span>
            </b>
            <span>children in school this year</span>
            <small>
              69% of our 600 scholarship seats across 12 Lagos partner schools are funded today. 188
              children are on the waiting list.
            </small>
            <div className="enroll-meter" aria-label="412 of 600 seats sponsored">
              <div className="enroll-track">
                <motion.div
                  className="enroll-fill"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.95, delay: 0.65, ease: EASE_OUT }}
                />
              </div>
              <div className="enroll-caption tnum">
                <span>412 enrolled (69%)</span>
                <span>188 waiting</span>
              </div>
            </div>
          </div>
          <div className="trust-cell">
            <b className="tnum">92%</b>
            <span>of every gift goes to programs</span>
            <small>
              That is <Naira />
              92 of every <Naira />
              100. The other <Naira />8 pays our running costs.
            </small>
          </div>
          <div className="trust-cell">
            <b>CAC</b>
            <span>registered non-profit</span>
            <small>Our accounts are audited and published every year.</small>
          </div>
        </motion.div>
      </section>

      <section className="band-manila" id="problem">
        <div className="sec-inner">
          <div className="prob">
            <motion.div
              className="fr"
              initial={{ opacity: 0, x: -28, rotate: -3 }}
              whileInView={{ opacity: 1, x: 0, rotate: -1.2 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
            >
              <img
                src="/assets/aistudio/ada-hawking_ff7b4097.jpg"
                alt="Ada walking down a busy Lagos road with a bowl of water bottles balanced on her head"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
            >
              <div className="chap">
                <span className="chap-idx">01. Why we are here</span>
                <span className="note hand">meet Ada</span>
              </div>
              <h2 className="t">Ada is nine, and she sells water on the main road.</h2>
              <p className="sub">
                Her mother sells vegetables and makes about <Naira />
                4,000 on a good day, which is not enough to pay school fees and feed four children.
                So Ada goes out with a bowl of pure water most mornings. She sells around thirty
                bottles before noon and brings home about <Naira />
                1,500.
              </p>
              <div className="stat">
                <b className="tnum">188</b>
                <span>
                  <em>children are still waiting</em> for the remaining open seats at our 12 Lagos
                  partner schools (50 seats per school, 412 already filled). Most are working to help
                  their families.
                </span>
              </div>
              <div className="aside hand">
                her school fees would be <Naira />
                8,300 a month ↓
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section
        className={`band-graph${moneyInView ? ' in' : ''}`}
        id="money"
        ref={moneyRef}
      >
        <div className="sec-inner">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          >
            <div className="chap">
              <span className="chap-idx">02. Cost per child</span>
              <span className="note hand">the full breakdown</span>
            </div>
            <h2 className="t">
              Where your <NairaAmount value={15000} /> goes.
            </h2>
            <p className="sub">
              Most of each month’s gift pays for one child’s school fees, books and lunch. A
              smaller part keeps our small team running, and we show you that part too.
            </p>
          </motion.div>

          <div className={`bar${activeBreakdown ? ' has-hl' : ''}`}>
            {BREAKDOWN_ITEMS.map((item) => (
              <div
                key={item.id}
                className={`seg ${item.segmentClass}${activeBreakdown === item.id ? ' hl' : ''}`}
                onMouseEnter={() => setActiveBreakdown(item.id)}
                onMouseLeave={() => setActiveBreakdown(null)}
              >
                <span className="tnum">
                  <WithNaira text={item.segmentLabel} />
                </span>
              </div>
            ))}
          </div>

          <div className="br tnum">
            <div className="b1">
              <Naira />
              13,800 reaches the child (92%)
            </div>
            <div className="b2">
              <Naira />
              1,200 (8%)
            </div>
          </div>

          <div className="leg4">
            {BREAKDOWN_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                className={`leg4-item${activeBreakdown === item.id ? ' hl' : ''}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT }}
                onMouseEnter={() => setActiveBreakdown(item.id)}
                onMouseLeave={() => setActiveBreakdown(null)}
              >
                <i className={item.swatchClass} />
                <b className="tnum">
                  <WithNaira text={item.title} />
                </b>
                <span>
                  <WithNaira text={item.description} />
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-cream" id="tiers">
        <div className="sec-inner">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          >
            <div className="chap">
              <span className="chap-idx">03. Ways to sponsor</span>
              <span className="note hand">pick a gift</span>
            </div>
            <h2 className="t">Pay for a month, a term, or the whole school year.</h2>
          </motion.div>

          <div className="tiers" id="tierList">
            {TIERS.map((tier, idx) => (
              <motion.button
                key={tier.amount}
                type="button"
                className={`tier${cur === idx ? ' tier-active' : ''}`}
                onClick={() => selectTier(idx, true)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.09, ease: EASE_OUT }}
              >
                <div className="a tnum">
                  <NairaAmount value={tier.amount} />
                </div>
                <div className="l">{tier.label}</div>
                {renderYearBlocks(tier.months)}
                <div className="d">{tier.description}</div>
                <div className="go">Choose this →</div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="dark" id="impact">
        <div className="sec-inner">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          >
            <div className="chap chap-dark">
              <span className="chap-idx">04. Proven results</span>
              <span className="note hand">so far</span>
            </div>
            <h2 className="t">Six years, 412 children in school today.</h2>
          </motion.div>

          <div className="imp">
            <motion.div
              className="fr"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
            >
              <img
                src="/assets/aistudio/classroom-wide_a9ed6c0d.jpg"
                alt="A lively classroom of children in blue uniforms raising their hands while a teacher smiles"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="kp">
              <div>
                <b
                  className="tnum"
                  data-count="412"
                  ref={(el) => {
                    countRefs.current[0] = el;
                  }}
                >
                  412
                </b>
                <span>
                  children currently sponsored across our 12 partner schools (69% of our 600-seat
                  goal; 188 waiting)
                </span>
              </div>
              <div>
                <b
                  className="tnum"
                  data-count="12"
                  ref={(el) => {
                    countRefs.current[1] = el;
                  }}
                >
                  12
                </b>
                <span>partner schools in Ikorodu, Mushin and Ajegunle</span>
              </div>
              <div>
                <b
                  className="tnum"
                  data-count="89"
                  data-suf="%"
                  ref={(el) => {
                    countRefs.current[2] = el;
                  }}
                >
                  89%
                </b>
                <span>
                  improved their grades in one school year. We compare each child’s first-term
                  report card with the third.
                </span>
              </div>
            </div>
          </div>

          <div className="mini">
            <div>
              <b className="tnum">94%</b>
              <span>average daily school attendance</span>
            </div>
            <div>
              <b className="tnum">188 remaining</b>
              <span>open seats to reach all 600 places (50 per school)</span>
            </div>
            <div>
              <b className="tnum">
                <NairaAmount value={135000} />
              </b>
              <span>what one child’s whole school year costs</span>
            </div>
          </div>

          <div className="sch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              <p className="hand">7:40am at one of our schools</p>
              <p>
                Morning at a partner school in Ikorodu. Some of these children were selling on the
                road this time last year.
              </p>
            </motion.div>
            <motion.div
              className="fr"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
            >
              <img
                src="/assets/aistudio/partner-school_550c3272.jpg"
                alt="Children in blue uniforms arriving at a school gate in the early morning, greeted by a teacher"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="band-sky" id="stories">
        <div className="sec-inner">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          >
            <div className="chap">
              <span className="chap-idx">05. Student voices</span>
              <span className="note hand">in their own words</span>
            </div>
            <h2 className="t">Two of the 412 children we sponsor.</h2>
          </motion.div>

          <div className="stories">
            <motion.article
              className="st"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              <img
                src="/assets/aistudio/story-tunde_aa4cc616.jpg"
                alt="Tunde, 11, at his school desk with a pencil and exercise book"
                referrerPolicy="no-referrer"
              />
              <div className="b">
                <q>I want to build bridges, the big ones over the lagoon.</q>
                <div className="w">
                  Tunde, 11
                  <span>Primary 6 · in school since March</span>
                </div>
              </div>
            </motion.article>
            <motion.article
              className="st"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT }}
            >
              <img
                src="/assets/aistudio/story-zainab_e32675c0.jpg"
                alt="Zainab, 8, laughing over her school lunch of jollof rice and chicken"
                referrerPolicy="no-referrer"
              />
              <div className="b">
                <q>On Fridays it is jollof. I have not missed a Friday.</q>
                <div className="w">
                  Zainab, 8
                  <span>Primary 3 · in school since July</span>
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      <section className="band-white" id="report">
        <div className="sec-inner">
          <div className="rep">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              <div className="chap">
                <span className="chap-idx">06. Financial transparency</span>
                <span className="note hand">open books</span>
              </div>
              <h2 className="t">Our 2025 report.</h2>
              <p className="sub">
                Every year we publish what came in, what we spent, and a copy of the invoice from
                each partner school. In 2025 we raised <Naira />
                61.2 million—enough to keep 412 children in school all year (<Naira />
                135,000 per child). Raising another <Naira />
                25.4m fills all 188 remaining seats across our 12 schools.
              </p>
              <div className="acts">
                <button
                  type="button"
                  className="btn"
                  aria-expanded={reportOpen}
                  onClick={() => setReportOpen((prev) => !prev)}
                >
                  {reportOpen ? 'Hide 2025 audit summary' : 'Read the 2025 report (PDF, 24 pages)'}
                </button>
              </div>
              <AnimatePresence initial={false}>
                {reportOpen && (
                  <motion.div
                    className="rep-drawer"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                  >
                    <strong>2025 Audited Summary · Lagos CAC Filing</strong>
                    <ul>
                      <li>
                        412 active scholarships × <Naira />
                        135,000/yr = <Naira />
                        55.6m direct tuition, books &amp; meals, plus <Naira />
                        0.7m emergency family uniform relief.
                      </li>
                      <li>
                        100% of school fees paid directly by bank transfer to 12 vetted schools in
                        Ikorodu, Mushin and Ajegunle.
                      </li>
                      <li>
                        Waitlist gap to reach 600 seats (50 per school): 188 seats × <Naira />
                        135,000 = <Naira />
                        25.4m for a full school year.
                      </li>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.div
              className="card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
            >
              <h2 className="tnum">
                <Naira />
                61.2m raised in 2025
              </h2>
              <div className="rb">
                <div className="p" />
                <div className="f" />
                <div className="g" />
              </div>
              <ul className="rl2">
                <li>
                  <i className="sw-blue" />
                  <b>Programs</b>
                  <em className="tnum">
                    <Naira />
                    56.3m
                  </em>
                  <span>92% · fees, books and lunch for 412 children all year</span>
                </li>
                <li>
                  <i className="sw-yel" />
                  <b>Fundraising</b>
                  <em className="tnum">
                    <Naira />
                    3.1m
                  </em>
                  <span>5% · events, card fees and our donor emails</span>
                </li>
                <li>
                  <i className="sw-red" />
                  <b>Admin</b>
                  <em className="tnum">
                    <Naira />
                    1.8m
                  </em>
                  <span>3% · audit, bank charges and the office</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="band-cream band-faq" id="faq">
        <div className="sec-inner">
          <div className="faq-grid">
            <motion.div
              className="faq-intro"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              <div className="chap">
                <span className="chap-idx">07. Common questions</span>
                <span className="note hand">honest answers</span>
              </div>
              <h2 className="t">Before you give, ask us anything.</h2>
              <p className="sub">
                Trust comes from seeing how every school is chosen, how fees are paid, and what you
                can see for yourself on the ground in Lagos.
              </p>
              <p className="faq-cta">
                Need something else? Write directly to{' '}
                <a className="lnk" href="mailto:hello@brillantefuturos.org">
                  hello@brillantefuturos.org
                </a>
                .
              </p>
            </motion.div>

            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqs.includes(idx);
                const panelId = `faq-panel-${idx}`;
                const btnId = `faq-btn-${idx}`;
                return (
                  <motion.div
                    key={item.question}
                    className={`faq-item${isOpen ? ' open' : ''}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.42, delay: idx * 0.05, ease: EASE_OUT }}
                  >
                    <button
                      type="button"
                      id={btnId}
                      className="faq-q"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(idx)}
                    >
                      <span>{item.question}</span>
                      <ChevronDown className="faq-chev" aria-hidden="true" />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          className="faq-a"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                        >
                          <WithNaira text={item.answer} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="band-butter" id="donate" ref={donateRef}>
        <div className="sec-inner">
          <div className="fin">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
            >
              <div className="chap">
                <span className="chap-idx">08. Sponsor a waiting child</span>
                <span className="note hand">seat #413 is ready</span>
              </div>
              <div className="fr">
                <img
                  src="/assets/aistudio/ada-in-class_77943982.jpg"
                  alt="Ada, now in a clean school uniform, writing in a new exercise book at her desk"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="hn hand">Ada in Primary 4, her first week back.</div>
            </motion.div>

            <motion.div
              className="card"
              ref={finCardRef}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
            >
              <AnimatePresence mode="wait">
                {submittedFirstName === null ? (
                  <motion.div
                    key="donating-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h2>Make your gift</h2>
                    {renderFrequencyToggle(finToggleId)}
                    {renderChips()}
                    {renderYearBlocks(selectedTier.months, 'yr-fin')}
                    <div className="yrl">{yearHelperContent}</div>
                    <form className="fld" id="form" onSubmit={handleDonationSubmit}>
                      <div className="pre">
                        <b>
                          <Naira />
                        </b>
                        <input
                          id="other"
                          inputMode="numeric"
                          placeholder="Other amount (optional)"
                          aria-label="Other amount"
                          value={otherAmount}
                          onChange={(e) => setOtherAmount(e.target.value)}
                        />
                      </div>
                      <input
                        id="nm"
                        placeholder="Your name"
                        aria-label="Your name"
                        required
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                      />
                      <input
                        id="em"
                        type="email"
                        placeholder="Email for your receipt"
                        aria-label="Email"
                        required
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                      />
                      <button className="btn y" type="submit">
                        {ctaContent}
                      </button>
                    </form>
                    <div className="sm">
                      Monthly gifts help us most, because school fees are paid by the term and we
                      can plan ahead. You can cancel whenever you like.
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="donating-thanks"
                    className="thanks"
                    id="thanks"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                  >
                    <h2>Thank you{submittedFirstName ? `, ${submittedFirstName}` : ''}.</h2>
                    <p className="sub sub-center">
                      Your pledge of <NairaAmount value={activeAmount} />
                      {freq === 'month' ? ' every month' : ''} is recorded, and your receipt is on
                      its way to {donorEmail || 'your email'}. Next month we will send you an update
                      from the school.
                    </p>
                    <button
                      type="button"
                      className="btn s thanks-reset"
                      onClick={handleResetDonation}
                    >
                      Make another gift
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="tornw">
        <svg className="torn" viewBox="0 0 1600 40" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0 14 L0 7 L16 9 L32 5 L48 4 L64 2 L80 2 L96 13 L112 10 L128 0 L144 5 L160 8 L176 7 L192 14 L208 9 L224 1 L240 5 L256 8 L272 14 L288 9 L304 11 L320 0 L336 11 L352 6 L368 2 L384 11 L400 7 L416 11 L432 6 L448 2 L464 2 L480 3 L496 0 L512 1 L528 2 L544 8 L560 13 L576 14 L592 9 L608 1 L624 12 L640 11 L656 6 L672 12 L688 11 L704 14 L720 1 L736 14 L752 4 L768 3 L784 10 L800 3 L816 11 L832 12 L848 6 L864 14 L880 1 L896 12 L912 4 L928 14 L944 3 L960 6 L976 4 L992 5 L1008 12 L1024 0 L1040 3 L1056 11 L1072 14 L1088 0 L1104 14 L1120 6 L1136 0 L1152 14 L1168 6 L1184 13 L1200 7 L1216 2 L1232 0 L1248 3 L1264 6 L1280 11 L1296 14 L1312 13 L1328 1 L1344 9 L1360 0 L1376 1 L1392 12 L1408 9 L1424 3 L1440 14 L1456 13 L1472 3 L1488 5 L1504 0 L1520 14 L1536 1 L1552 2 L1568 8 L1584 14 L1600 0 L1600 40 L1600 40 L0 40Z"
            fill="#23418F"
          />
        </svg>
      </div>

      <footer className="cover" ref={footerRef}>
        <div className="fgrid">
          <div className="lab">
            <div className="hand l1">Name: Brillante Futuros Foundation</div>
            <div className="hand l2">Subject: School for every child in Lagos</div>
            <div className="hand l3">Enrolled: 412 of 600 seats (188 waiting)</div>
          </div>

          <div className="tt">
            <h3>Our times table</h3>
            <a
              href="#donate"
              onClick={(e) => {
                e.preventDefault();
                selectTier(0, true);
              }}
            >
              <span>× 1</span>
              <b>1 month</b>
              <em className="tnum">
                <NairaAmount value={15000} />
              </em>
            </a>
            <a
              href="#donate"
              onClick={(e) => {
                e.preventDefault();
                selectTier(1, true);
              }}
            >
              <span>× 3</span>
              <b>1 term</b>
              <em className="tnum">
                <NairaAmount value={45000} />
              </em>
            </a>
            <a
              href="#donate"
              onClick={(e) => {
                e.preventDefault();
                selectTier(2, true);
              }}
            >
              <span>× 9</span>
              <b>a school year</b>
              <em className="tnum">
                <NairaAmount value={135000} />
              </em>
            </a>
          </div>

          <div className="fl">
            <h4>The charity</h4>
            <a href="#problem">The problem</a>
            <a href="#stories">Stories</a>
            <a href="#impact">Impact</a>
            <a href="#report">2025 report</a>
            <a href="#faq">FAQ</a>
            <a href="#donate">Donate</a>
          </div>

          <div className="fl">
            <h4>Get in touch</h4>
            <a href="mailto:hello@brillantefuturos.org">hello@brillantefuturos.org</a>
            <button
              type="button"
              className="fl-btn"
              onClick={() =>
                setFooterInfo('WhatsApp donor desk: +234 800 555 0192 (Mon–Fri, 8am–5pm WAT).')
              }
            >
              WhatsApp us
            </button>
            <button
              type="button"
              className="fl-btn"
              onClick={() =>
                setFooterInfo('Privacy: Donor receipts are used strictly for tax and school updates.')
              }
            >
              Privacy
            </button>
            <button
              type="button"
              className="fl-btn"
              onClick={() =>
                setFooterInfo('Terms: Monthly pledges may be paused or cancelled at any time.')
              }
            >
              Terms
            </button>
            {footerInfo && <p className="fl-note">{footerInfo}</p>}
          </div>

          <form className="nl" id="nl" onSubmit={handleNewsletterSubmit}>
            <h4>Ada’s class, once a month</h4>
            <p>One short email from the school, with photos and what the children learned.</p>
            <div className="nr">
              <input
                type="email"
                placeholder="Your email"
                aria-label="Email"
                required
                value={nlEmail}
                onChange={(e) => setNlEmail(e.target.value)}
              />
              <button className="btn y s" type="submit">
                Subscribe
              </button>
            </div>
            <div className="nt" id="nt">
              {nlMessage}
            </div>
          </form>
        </div>

        <p className="fine">
          © 2026 Brillante Futuros Foundation. Concept design for a portfolio: the charity, Ada,
          Tunde and Zainab are fictional, and the photos are AI-generated.
        </p>

        <svg
          className="pen"
          viewBox="0 0 1600 150"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
        >
          {PENCILS.map((p) => {
            const tipY = p.y - 28;
            const leadY = p.y - 14;
            const center = p.x + 13;
            const rightX = p.x + 26;
            const shadeX = p.x === 18 || p.x === 297 || p.x === 671 ? p.x + 17 : p.x + 16;
            return (
              <g key={p.x}>
                <rect x={p.x} y={p.y} width={26} height={p.h} fill={p.fill} />
                <rect x={shadeX} y={p.y} width={10} height={p.h} fill="#000" opacity={0.14} />
                <path d={`M${center} ${p.y}V150`} stroke="#000" strokeOpacity={0.12} />
                <path
                  d={`M${p.x} ${p.y}L${center} ${tipY}L${rightX} ${p.y}Z`}
                  fill="#E8C99B"
                />
                <path
                  d={`M${p.x + 8} ${leadY}L${center} ${tipY}L${p.x + 18} ${leadY}Z`}
                  fill="#1B2236"
                />
              </g>
            );
          })}
        </svg>
      </footer>

      <div className={`stick${showSticky ? ' show' : ''}`} id="stick">
        <button type="button" className="btn y" onClick={scrollToDonate}>
          {ctaContent}
        </button>
      </div>
    </MotionConfig>
  );
}
