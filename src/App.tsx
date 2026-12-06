import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Flower2,
  Heart,
  HeartHandshake,
  Home,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  BLOG_POSTS,
  BlogPost,
  FAQS,
  formatDisplayDate,
  GENERIC_DESC,
  IMG,
  LookItem,
  NAV_ITEMS,
  PKG_SERVICES,
  placeholderSvg,
  REVIEWS,
  ServiceKey,
  SERVICES,
  STUDIO,
  toIsoDate,
  WA_HELLO,
  waLink,
  WHY_ITEMS,
} from './data/studio';
import PackageBuilder from './components/PackageBuilder';
import WishlistSection, { SavedLook } from './components/WishlistSection';

type ModalState =
  | { type: 'zoom'; src: string; cap: string }
  | { type: 'blog'; post: BlogPost }
  | null;

const SERVICE_KEYS = new Set<string>(['services', 'mehendi', 'makeup', 'drape', 'photo']);

const VALID_PAGES = new Set([
  'home',
  'about',
  'why',
  'services',
  'mehendi',
  'makeup',
  'drape',
  'photo',
  'stories',
  'trial',
  'builder',
  'blog',
  'faq',
  'contact',
  'saved',
]);

function getHashPage(): string {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  return VALID_PAGES.has(raw) ? raw : 'home';
}

function triggerExternalLink(url: string) {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

const revealProps = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

function BrideLogo() {
  return (
    <span className="brand-logo-wrap">
      <img className="brand-logo-img" src={IMG.logo} alt="Bridal Glow Studio logo" />
    </span>
  );
}

export default function App() {
  const [page, setPage] = useState<string>(() => getHashPage());
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState<boolean>(() => SERVICE_KEYS.has(getHashPage()));
  const [modal, setModal] = useState<ModalState>(null);

  const [saved, setSaved] = useState<SavedLook[]>(() => {
    try {
      const raw = localStorage.getItem('saved');
      return raw ? (JSON.parse(raw) as SavedLook[]) : [];
    } catch {
      return [];
    }
  });

  // Home & Stories interactive states
  const [whyIdx, setWhyIdx] = useState(0);
  const [storyIdx, setStoryIdx] = useState(0);

  // Service category filter
  const [activeTab, setActiveTab] = useState('all');

  // Trial Calendar state
  const today = useMemo(() => new Date(), []);
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [pickedDate, setPickedDate] = useState('');

  // Contact form state
  const [cfName, setCfName] = useState('');
  const [cfPhone, setCfPhone] = useState('');
  const [cfDate, setCfDate] = useState('');
  const [cfSvc, setCfSvc] = useState(PKG_SERVICES[0]);
  const [cfMsg, setCfMsg] = useState('');
  const [cfBadFields, setCfBadFields] = useState<{ name?: boolean; phone?: boolean }>({});
  const [cfStatus, setCfStatus] = useState<{ text: string; ok: boolean; url?: string } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('saved', JSON.stringify(saved));
    } catch {
      // ignore storage errors
    }
  }, [saved]);

  useEffect(() => {
    const onHashChange = () => {
      const next = getHashPage();
      setPage(next);
      setActiveTab('all');
      setStoryIdx(0);
      setMenuOpen(false);
      if (SERVICE_KEYS.has(next)) {
        setServicesOpen(true);
      }
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const navMatch = NAV_ITEMS.find((n) => n.key === page);
    const titleLabel = navMatch ? navMatch.label : 'Home';
    document.title = `${titleLabel} | ${STUDIO.name}`;
  }, [page]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModal(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleSaveLook = (
    k: string,
    svc: string,
    n: string,
    d?: string,
    img?: string,
    cat?: string,
  ) => {
    setSaved((prev) => {
      const exists = prev.some((item) => item.k === k);
      return exists ? prev.filter((item) => item.k !== k) : [...prev, { k, svc, n, d, img, cat }];
    });
  };

  const removeSavedLook = (k: string) => {
    setSaved((prev) => prev.filter((item) => item.k !== k));
  };

  const isServicePage = page in SERVICES;
  const serviceSubItems = NAV_ITEMS.filter((item) => item.sub);
  const topNavItems = NAV_ITEMS.filter((item) => !item.sub);

  const renderStudioSection = () => (
    <motion.section className="pad sandy studio" {...revealProps}>
      <p className="lab">The studio / A note</p>
      <h1 className="sh1">
        Beauty is not a mask.
        <br />
        <em>It is a memory in the making.</em>
      </h1>
      <div className="stu">
        <div className="studio-left">
          <motion.div
            className="studio-collage"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={IMG.studioCollage}
              alt="Beauty in every detail, memories in every moment: Bridal Makeup, Mehendi, Draping, and Bridal Shoot"
              loading="lazy"
            />
          </motion.div>
        </div>
        <div>
          <p>
            From the first line of henna to the final fold of a saree, every detail is shaped to
            feel like you, only more luminous.
          </p>
          <p>
            We begin with a conversation and a free trial, listen to how you want to feel, and
            build the look around your skin, your outfit and your family&apos;s traditions.
          </p>
          <p>
            Your mehendi, makeup and draping are planned together, so each part complements the
            others and nothing is left to the last minute.
          </p>
        </div>
      </div>

      <div className="pillars">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          <i>✿</i>
          <h3>Listen first</h3>
          <p>Every look starts with how you want to feel on the day.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <i>✦</i>
          <h3>Plan it together</h3>
          <p>Mehendi, makeup and draping, designed as one story.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <i>❖</i>
          <h3>Keep it calm</h3>
          <p>Unhurried timing, so you can enjoy your own wedding.</p>
        </motion.div>
      </div>
    </motion.section>
  );

  const renderArtistSection = () => (
    <motion.section className="pad artist" {...revealProps}>
      <div className="arch">
        <img src={STUDIO.artistImg} alt={STUDIO.artist} />
      </div>
      <div>
        <p className="lab">Meet the artist</p>
        <h2 className="sh2">{STUDIO.artist}</h2>
        <p>
          Behind every look is an artist who believes the best bridal work feels effortless.{' '}
          {STUDIO.artist} works with a steady hand, an eye for detail and a patient ear for what a
          bride really wants.
        </p>
        <p>
          Mehendi, makeup and saree draping are treated as one story, so your hands, face and
          silhouette feel connected on the day.
        </p>
        {STUDIO.experience && <p>Experience: {STUDIO.experience}</p>}
        {STUDIO.training && <p>Training: {STUDIO.training}</p>}
        <div className="chips">
          <span>Bridal makeup</span>
          <span>Mehendi</span>
          <span>Saree draping</span>
          <span>Bridal shoots</span>
        </div>
        <p className="pq">
          &ldquo;Come as you are. Leave looking like the most radiant version of yourself, and
          feeling like it too.&rdquo;
        </p>
        <a className="btn" href="#/trial">
          Book your free trial
        </a>
      </div>
    </motion.section>
  );

  const renderWhySection = () => {
    const activeWhy = WHY_ITEMS[whyIdx];
    return (
      <motion.section className="pad whysec" {...revealProps}>
        <p className="lab">Why choose us</p>
        <h2 className="sh2">
          Three reasons <em>brides stay.</em>
        </h2>
        <p>Tap each one to see what it means for you.</p>
        <div className="wcards">
          {WHY_ITEMS.map((w, idx) => (
            <button
              key={w.t}
              type="button"
              className={`wc ${idx === whyIdx ? 'on' : ''}`}
              onClick={() => setWhyIdx(idx)}
            >
              <i>{w.s}</i>
              <b>{w.t}</b>
              <span>{w.k}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            className="wpanel2"
            key={whyIdx}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32 }}
          >
            <div>
              <h3>{activeWhy.t}</h3>
              <p>{activeWhy.p}</p>
              <ul>
                {activeWhy.l.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <img src={activeWhy.img} alt={activeWhy.t} />
          </motion.div>
        </AnimatePresence>
      </motion.section>
    );
  };

  const renderHomeTestimonialSection = () => (
    <motion.section className="pad dark" {...revealProps}>
      <p className="lab">Brides&apos; stories</p>
      <h2 className="sh2">
        Short, sweet, <em>unforgettable.</em>
      </h2>
      <div className="home-story-card">
        <img className="home-story-img" src={IMG.brideStory} alt="Happy bride portrait" />
        <div>
          <p className="home-story-quote">
            &ldquo;From my free trial to the moment I stepped into the mandap, I felt completely
            calm, heard, and effortlessly like myself.&rdquo;
          </p>
          <div className="home-story-meta">
            <div className="who mt-0">
              <b>Ananya R.</b>
              <span className="tag">Bridal Makeup &amp; Draping</span>
            </div>
            <a className="lk" href="#/stories">
              Read brides&apos; stories ↗
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );

  const renderHomeFaqSection = () => (
    <motion.section className="pad sandy" {...revealProps}>
      <div className="wrap">
        <div className="home-faq-head">
          <div>
            <p className="lab">FAQs</p>
            <h2 className="sh2 mb-0">
              Quick <em>answers.</em>
            </h2>
          </div>
          <a className="lk" href="#/contact">
            Still unsure? Ask us ↗
          </a>
        </div>
        {FAQS.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </motion.section>
  );

  const renderStoryBlock = () => {
    const review = REVIEWS[storyIdx];
    return (
      <div className="story">
        <div className="arch">
          <img src={review.img} alt={review.n} />
        </div>
        <div>
          <div className="quote" key={storyIdx}>
            {review.q}
          </div>
          <div className="who">
            <b>{review.n}</b>
            <span className="tag">{review.ev}</span>
          </div>
          {review.sample && (
            <p className="sample">Sample review. Replace with a real one.</p>
          )}
          <div className="thumbs">
            <button
              type="button"
              className="tn"
              aria-label="Previous"
              onClick={() => setStoryIdx((storyIdx - 1 + REVIEWS.length) % REVIEWS.length)}
            >
              &lsaquo;
            </button>
            {REVIEWS.map((item, idx) => (
              <button
                key={`${item.ev}-${idx}`}
                type="button"
                className={`thumb ${idx === storyIdx ? 'on' : ''}`}
                aria-label={`Review ${idx + 1}`}
                onClick={() => setStoryIdx(idx)}
              >
                <img src={item.img} alt="" />
              </button>
            ))}
            <button
              type="button"
              className="tn"
              aria-label="Next"
              onClick={() => setStoryIdx((storyIdx + 1) % REVIEWS.length)}
            >
              &rsaquo;
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderServiceDetail = (svcKey: ServiceKey) => {
    const svc = SERVICES[svcKey];
    const categories = Object.keys(svc.cats);
    const cards: { cat: string; item: LookItem; index: number }[] = [];
    let counter = 0;
    for (const [cat, items] of Object.entries(svc.cats)) {
      for (const item of items) {
        if (activeTab === 'all' || activeTab === cat) {
          cards.push({ cat, item, index: counter });
        }
      }
      counter++;
    }

    return (
      <>
        <section className="shead">
          <div>
            <p className="lab">{svc.kick || svc.nav}</p>
            <h1>
              {svc.h[0]}
              <br />
              <em>{svc.h[1]}</em>
            </h1>
            <p className="sub">{svc.sub}</p>
          </div>
          <div className="tabs">
            <button
              type="button"
              className={`tab ${activeTab === 'all' ? 'on' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`tab ${activeTab === cat ? 'on' : ''}`}
                onClick={() => setActiveTab(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>
        <section className="cardsec">
          <div className="cards">
            {cards.map(({ cat, item, index }) => {
              const key = `${svcKey}|${item.n}`;
              const isSaved = saved.some((s) => s.k === key);
              const src = item.img || placeholderSvg(item.n, index);
              return (
                <article className="card" key={key}>
                  <div
                    className="imgw"
                    onClick={() => setModal({ type: 'zoom', src, cap: item.n })}
                  >
                    <img src={src} alt={item.n} loading="lazy" />
                    <button
                      type="button"
                      className={`card-heart-btn ${isSaved ? 'on' : ''}`}
                      aria-label={isSaved ? `Remove ${item.n} from wishlist` : `Save ${item.n} to wishlist`}
                      title={isSaved ? 'Saved in Wishlist' : 'Save to Wishlist'}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveLook(key, svc.nav, item.n, item.d || GENERIC_DESC, src, cat);
                      }}
                    >
                      <Heart size={17} fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                    <span>Full screen ↗</span>
                  </div>
                  <h3>{item.n}</h3>
                  <p>{item.d || GENERIC_DESC}</p>
                  <div className="acts">
                    <button
                      type="button"
                      className={`lk save ${isSaved ? 'on' : ''}`}
                      onClick={() =>
                        toggleSaveLook(key, svc.nav, item.n, item.d || GENERIC_DESC, src, cat)
                      }
                    >
                      {isSaved ? '♥ Saved' : '♡ Save this look'}
                    </button>
                    <a
                      className="lk"
                      href={waLink(`${WA_HELLO}I would like to enquire about ${svc.nav}: ${item.n}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Enquire
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </>
    );
  };

  const renderTrialCalendar = () => {
    const t0 = toIsoDate(new Date());
    const firstDay = new Date(calYear, calMonth, 1);
    const totalDays = new Date(calYear, calMonth + 1, 0).getDate();
    const leadingBlanks = firstDay.getDay();

    let freeCount = 0;
    const dayCells: React.ReactNode[] = [];
    for (let i = 0; i < leadingBlanks; i++) {
      dayCells.push(<span key={`blank-${i}`} className="d blank" />);
    }

    for (let d = 1; d <= totalDays; d++) {
      const isoStr = toIsoDate(new Date(calYear, calMonth, d));
      const isPast = isoStr < t0;
      const isBooked = STUDIO.bookedDates.includes(isoStr) || !STUDIO.acceptingTrials;
      const cls = isPast ? 'past' : isBooked ? 'booked' : 'free';
      if (cls === 'free') freeCount++;

      dayCells.push(
        <button
          key={isoStr}
          type="button"
          className={`d ${cls} ${isoStr === pickedDate ? 'sel' : ''}`}
          disabled={cls !== 'free'}
          onClick={() => setPickedDate(isoStr)}
        >
          {d}
        </button>,
      );
    }

    const statusMsg = !STUDIO.acceptingTrials
      ? 'Free trial bookings are currently closed.'
      : freeCount > 0
        ? `${freeCount} dates available this month`
        : 'All dates this month are booked. Try next month.';

    const shiftMonth = (delta: number) => {
      let nextM = calMonth + delta;
      let nextY = calYear;
      if (nextM > 11) {
        nextM = 0;
        nextY += 1;
      }
      if (nextM < 0) {
        nextM = 11;
        nextY -= 1;
      }
      setCalMonth(nextM);
      setCalYear(nextY);
    };

    return (
      <div className="cal">
        <div className={`status ${freeCount > 0 ? 'ok' : 'no'}`}>{statusMsg}</div>
        <div className="calh">
          <button type="button" aria-label="Previous month" onClick={() => shiftMonth(-1)}>
            &lsaquo;
          </button>
          <span>
            {firstDay.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
          </span>
          <button type="button" aria-label="Next month" onClick={() => shiftMonth(1)}>
            &rsaquo;
          </button>
        </div>
        <div className="cg">
          {'SMTWTFS'.split('').map((dayLetter, idx) => (
            <b key={`${dayLetter}-${idx}`}>{dayLetter}</b>
          ))}
          {dayCells}
        </div>
        <div className="legend">
          <span>Available</span>
          <span className="b">Booked</span>
        </div>
        {pickedDate && (
          <div className="mt-4">
            <p>
              Selected: <b>{formatDisplayDate(pickedDate)}</b>
            </p>
            <a
              className="btn wa sm"
              href={waLink(
                `${WA_HELLO}is ${formatDisplayDate(pickedDate)} available for a free makeup trial?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask about this date
            </a>
          </div>
        )}
        <p className="text-[0.82rem] mt-3 mb-0">
          Availability is a guide. We confirm every date with you.
        </p>
      </div>
    );
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const badName = !cfName.trim();
    const badPhone = !cfPhone.trim() || cfPhone.replace(/\D/g, '').length < 10;
    setCfBadFields({ name: badName, phone: badPhone });

    if (badName || badPhone) {
      setCfStatus({
        text: 'Please enter your name and a valid phone number.',
        ok: false,
      });
      return;
    }

    const url = waLink(
      `${WA_HELLO}enquiry from website.\nName: ${cfName}\nPhone: ${cfPhone}\nService: ${cfSvc}\nDate: ${
        cfDate || '-'
      }\nMessage: ${cfMsg || '-'}`,
    );
    setCfStatus({
      text: 'Opening WhatsApp. Press send there to finish.',
      ok: true,
      url,
    });
    triggerExternalLink(url);
  };

  const renderSimpleHead = (lab: string, title: React.ReactNode, sub = '') => (
    <section className="pad dark">
      <p className="lab">{lab}</p>
      <h1 className="my-4">{title}</h1>
      {sub && <p className="max-w-[52ch]">{sub}</p>}
    </section>
  );

  const renderPage = () => {
    if (isServicePage) {
      return renderServiceDetail(page as ServiceKey);
    }

    switch (page) {
      case 'about':
        return (
          <>
            {renderStudioSection()}
            {renderArtistSection()}
          </>
        );

      case 'why':
        return (
          <>
            {renderWhySection()}
            <section className="pad">
              <h2>
                How your free trial <em>works.</em>
              </h2>
              <div className="steps">
                <div className="step">
                  <b>i.</b>Pick an open date on the calendar.
                </div>
                <div className="step">
                  <b>ii.</b>Message us on WhatsApp in one tap.
                </div>
                <div className="step">
                  <b>iii.</b>We confirm availability with you.
                </div>
                <div className="step">
                  <b>iv.</b>Try your look and adjust until it feels right.
                </div>
              </div>
            </section>
          </>
        );

      case 'services':
        return (
          <section className="pad sandy">
            <h1>
              Four ways to
              <br />
              <em>feel unforgettable.</em>
            </h1>
            <div className="mt-12">
              {(Object.entries(SERVICES) as [ServiceKey, (typeof SERVICES)[ServiceKey]][]).map(
                ([key, s], idx) => {
                  const rowKey = `${key}|${s.title}`;
                  const isRowSaved = saved.some((item) => item.k === rowKey);
                  return (
                  <div className="srow" key={key}>
                    <span className="n">0{idx + 1}</span>
                    <div className="srow-img-wrap">
                      <a href={`#/${key}`}>
                        <img src={s.img} alt={s.nav} loading="lazy" />
                      </a>
                      <button
                        type="button"
                        className={`card-heart-btn ${isRowSaved ? 'on' : ''}`}
                        aria-label={
                          isRowSaved
                            ? `Remove ${s.title} from wishlist`
                            : `Save ${s.title} to wishlist`
                        }
                        title={isRowSaved ? 'Saved in Wishlist' : 'Save to Wishlist'}
                        onClick={() =>
                          toggleSaveLook(rowKey, s.nav, s.title, s.blurb, s.img, s.nav)
                        }
                      >
                        <Heart size={17} fill={isRowSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                    <div>
                      <p className="lab">{s.lab}</p>
                      <h3>{s.title}</h3>
                      <p className="tg">{s.way[0].toUpperCase() + s.way.slice(1)}</p>
                      <p className="max-w-[52ch]">{s.blurb}</p>
                      <div className="row">
                        <a className="lk" href={`#/${key}`}>
                          Explore {s.title} ↗
                        </a>
                        <a
                          className="lk"
                          target="_blank"
                          rel="noopener noreferrer"
                          href={waLink(`${WA_HELLO}I would like to enquire about ${s.nav}.`)}
                        >
                          Enquire ↗
                        </a>
                      </div>
                    </div>
                  </div>
                  );
                },
              )}
            </div>
          </section>
        );

      case 'stories':
        return (
          <>
            {renderSimpleHead(
              "Brides' stories",
              <>
                In their <em>own words.</em>
              </>,
              'Real reviews from real brides, shared with their permission.',
            )}
            <section className="pad sandy story-light">
              {renderStoryBlock()}
              <div className="row">
                <a
                  className="btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={waLink(`${WA_HELLO}I would like to share my review.`)}
                >
                  Share your story
                </a>
              </div>
            </section>
          </>
        );

      case 'trial':
        return (
          <>
            {renderSimpleHead(
              'Free trial',
              <>
                Your trial <em>is on us.</em>
              </>,
              'No long forms. Check a date, then tap one button to message us.',
            )}
            <section className="pad">
              <div className="trialgrid">
                <div>{renderTrialCalendar()}</div>
                <div>
                  <h2>
                    Reach us <em>now.</em>
                  </h2>
                  <p>
                    Send us a message and we will confirm availability. A request does not confirm
                    an appointment.
                  </p>
                  <div className="row">
                    <a
                      className="btn wa"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={waLink(
                        `${WA_HELLO}I would like to book my free makeup trial. Please share available dates.`,
                      )}
                    >
                      Book on WhatsApp
                    </a>
                    <a className="btn line" href={`tel:+${STUDIO.wa}`}>
                      Call {STUDIO.phone}
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </>
        );

      case 'builder':
        return (
          <>
            {renderSimpleHead(
              'Create Your Bridal Experience',
              <>
                Build your <em>bridal package.</em>
              </>,
              'Choose a ready-made bridal package or customize one, two, or all studio services.',
            )}
            <section className="pad">
              <PackageBuilder />
            </section>
          </>
        );

      case 'blog':
        return (
          <>
            {renderSimpleHead(
              'Journal',
              <>
                Tips to be the <em>best bride.</em>
              </>,
            )}
            <section className="pad sandy">
              <div className="cards blog-grid">
                {BLOG_POSTS.map((post) => (
                  <article className="card blog-card" key={post.t}>
                    <div
                      className="imgw"
                      onClick={() => setModal({ type: 'blog', post })}
                    >
                      <img src={post.img} alt={post.t} loading="lazy" referrerPolicy="no-referrer" />
                      <span>Read article ↗</span>
                    </div>
                    <p className="lab mt-5">{post.c}</p>
                    <h3>{post.t}</h3>
                    <button
                      type="button"
                      className="lk self-start"
                      onClick={() => setModal({ type: 'blog', post })}
                    >
                      Read more ↗
                    </button>
                  </article>
                ))}
              </div>
            </section>
          </>
        );

      case 'faq':
        return (
          <>
            {renderSimpleHead(
              'FAQs',
              <>
                Quick <em>answers.</em>
              </>,
              'Still unsure? Message us.',
            )}
            <section className="pad">
              <div className="wrap">
                {FAQS.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </section>
          </>
        );

      case 'contact':
        return (
          <>
            {renderSimpleHead(
              'Contact',
              <>
                Let&apos;s <em>begin your story.</em>
              </>,
              'Share your date, your dream look, or your questions—we reply personally on WhatsApp.',
            )}
            <section className="pad">
              <motion.div
                className="contact-quote-banner"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <p className="contact-quote-text">
                  &ldquo;Every bride deserves to walk into her wedding morning feeling calm,
                  cherished, and unmistakably radiant.&rdquo;
                </p>
                <p className="lab mb-0">
                  Complimentary Bridal Trials &middot; Custom Packages &middot; Direct Artist Care
                </p>
              </motion.div>

              <div className="two">
                <div>
                  <p className="lab mb-3">Reach the studio</p>
                  <h2 className="sh2 mt-0 mb-4">
                    We&apos;d love to hear <em>about your day.</em>
                  </h2>
                  <p className="mb-6">
                    Whether you are months away or finalizing the last detail, message us with your
                    ceremony dates. Good dates fill early—let&apos;s save yours and plan a free
                    trial.
                  </p>

                  <div className="contact-info-grid">
                    <div className="contact-info-card">
                      <Phone className="contact-icon" size={20} />
                      <div>
                        <p className="contact-card-label">Call Us</p>
                        <a className="contact-card-val" href={`tel:+${STUDIO.wa}`}>
                          {STUDIO.phone}
                        </a>
                      </div>
                    </div>

                    <div className="contact-info-card">
                      <Mail className="contact-icon" size={20} />
                      <div>
                        <p className="contact-card-label">Email</p>
                        <a className="contact-card-val" href={`mailto:${STUDIO.email}`}>
                          {STUDIO.email}
                        </a>
                      </div>
                    </div>

                    <div className="contact-info-card">
                      <MapPin className="contact-icon" size={20} />
                      <div>
                        <p className="contact-card-label">Studio</p>
                        <span className="contact-card-val">{STUDIO.location}</span>
                      </div>
                    </div>

                    <a className="contact-info-card contact-info-link" href="#/trial">
                      <Sparkles className="contact-icon" size={20} />
                      <div>
                        <p className="contact-card-label">Free Trial</p>
                        <span className="contact-card-val">Book Free Trial &rarr;</span>
                      </div>
                    </a>
                  </div>

                  <div className="row mt-6">
                    <a
                      className="btn wa inline-flex items-center gap-2"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={waLink(`${WA_HELLO}I would like to enquire about my wedding date.`)}
                    >
                      <MessageCircle size={16} />
                      Chat on WhatsApp
                    </a>
                    <a
                      className="btn line inline-flex items-center gap-2"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={STUDIO.insta}
                    >
                      <Instagram size={16} />
                      Instagram
                    </a>
                  </div>

                  <p className="pq mt-8 mb-0">
                    &ldquo;Tell us what you are wearing and how you want to feel—we will take care
                    of every line, glow, and fold.&rdquo;
                  </p>
                </div>

                <form className="form" onSubmit={handleContactSubmit} noValidate>
                  <div className="full mb-1">
                    <p className="lab mb-1">Quick enquiry</p>
                    <h3 className="text-[1.75rem]">Send a note to {STUDIO.artist}</h3>
                  </div>
                  <label>
                    Name *
                    <input
                      name="name"
                      required
                      placeholder="Your full name"
                      className={cfBadFields.name ? 'bad' : ''}
                      value={cfName}
                      onChange={(e) => {
                        setCfName(e.target.value);
                        setCfBadFields((prev) => ({ ...prev, name: false }));
                      }}
                    />
                  </label>
                  <label>
                    Phone *
                    <input
                      name="phone"
                      required
                      placeholder="10-digit WhatsApp number"
                      className={cfBadFields.phone ? 'bad' : ''}
                      value={cfPhone}
                      onChange={(e) => {
                        setCfPhone(e.target.value);
                        setCfBadFields((prev) => ({ ...prev, phone: false }));
                      }}
                    />
                  </label>
                  <label>
                    Event date
                    <input
                      name="date"
                      type="date"
                      value={cfDate}
                      onChange={(e) => setCfDate(e.target.value)}
                    />
                  </label>
                  <label>
                    Service
                    <select
                      name="svc"
                      value={cfSvc}
                      onChange={(e) => setCfSvc(e.target.value)}
                    >
                      {PKG_SERVICES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="full">
                    Message
                    <textarea
                      name="msg"
                      rows={3}
                      placeholder="Venue, outfit colours, number of functions, or looks you love..."
                      value={cfMsg}
                      onChange={(e) => setCfMsg(e.target.value)}
                    />
                  </label>
                  {cfStatus && (
                    <p className={`full ${cfStatus.ok ? 'ok-msg' : 'err'}`}>{cfStatus.text}</p>
                  )}
                  <button type="submit" className="btn full">
                    Send on WhatsApp
                  </button>
                  {cfStatus?.url && (
                    <a
                      href={cfStatus.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn wa full"
                    >
                      Open WhatsApp Message ↗
                    </a>
                  )}
                </form>
              </div>

              <div className="contact-promise">
                <div className="contact-promise-item">
                  <span className="contact-promise-num">01.</span>
                  <h3>Personal Reply</h3>
                  <p>
                    We read your message personally and check availability for your wedding dates
                    right away.
                  </p>
                </div>
                <div className="contact-promise-item">
                  <span className="contact-promise-num">02.</span>
                  <h3>Free Trial Session</h3>
                  <p>
                    Bring your saree, jewellery, and inspiration photos so we can preview your look
                    together without pressure.
                  </p>
                </div>
                <div className="contact-promise-item">
                  <span className="contact-promise-num">03.</span>
                  <h3>Calm Wedding Morning</h3>
                  <p>
                    Once confirmed, every detail from mehendi timing to final drape is planned out
                    for you.
                  </p>
                </div>
              </div>
            </section>
          </>
        );

      case 'saved':
        return (
          <WishlistSection
            saved={saved}
            onRemoveLook={removeSavedLook}
            onZoomImage={(src, cap) => setModal({ type: 'zoom', src, cap })}
          />
        );

      case 'home':
      default:
        return (
          <>
            <section className="hero">
              <div>
                <motion.p
                  className="lab"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                >
                  Bridal beauty / Mehendi / Makeup / Draping / Bridal Shoot
                </motion.p>
                <h1>
                  <motion.span
                    className="block"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.1 }}
                  >
                    Step Into Your Big Day,
                  </motion.span>
                  <motion.span
                    className="block"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.22 }}
                  >
                    <em>Like Never Before.</em>
                  </motion.span>
                </h1>
                <motion.p
                  className="hero-dream"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.34 }}
                >
                  Dream It. Wear It. Own Every Moment.
                </motion.p>
                <motion.p
                  className="intro"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.44 }}
                >
                  From flawless makeup and intricate mehendi to elegant draping and timeless bridal
                  shoots, we bring every part of your bridal vision to life.
                </motion.p>
                <motion.div
                  className="row"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.54 }}
                >
                  <a className="circle" href="#/services">
                    Explore
                    <br />
                    the work
                    <br />
                    ↗
                  </a>
                  <a className="btn" href="#/trial">
                    Book Your Free Trial
                  </a>
                </motion.div>
              </div>
              <motion.div
                className="arch"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <img src={IMG.bride} alt="Bride in traditional makeup and jewellery" />
                <motion.a
                  className="badge"
                  href="#/trial"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  Every bride deserves a beautiful moment ✦
                </motion.a>
              </motion.div>
            </section>
            {renderArtistSection()}
            {renderWhySection()}
            {renderHomeTestimonialSection()}
            {renderHomeFaqSection()}
          </>
        );
    }
  };

  return (
    <>
      <div className="topbar">
        <a href="#/home" className="brand">
          <BrideLogo />
          <span>{STUDIO.name}</span>
        </a>
        <button
          id="burger"
          type="button"
          aria-label="Open menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          MENU
        </button>
      </div>

      <aside className={`side ${menuOpen ? 'open' : ''}`} id="side">
        <a className="brand" href="#/home">
          <BrideLogo />
          <span>{STUDIO.name}</span>
        </a>
        <small>{STUDIO.caption}</small>

        {topNavItems.map((item) => {
          const renderNavIcon = (key: string) => {
            switch (key) {
              case 'home':
                return <Home size={19} strokeWidth={1.65} className="nl-icon" />;
              case 'services':
                return <Flower2 size={19} strokeWidth={1.65} className="nl-icon" />;
              case 'stories':
                return <Heart size={19} strokeWidth={1.65} className="nl-icon" />;
              case 'builder':
                return <Sparkles size={19} strokeWidth={1.65} className="nl-icon" />;
              case 'blog':
                return <BookOpen size={19} strokeWidth={1.65} className="nl-icon" />;
              case 'saved':
                return <HeartHandshake size={19} strokeWidth={1.65} className="nl-icon" />;
              case 'contact':
              default:
                return <Mail size={19} strokeWidth={1.65} className="nl-icon" />;
            }
          };

          if (item.key === 'services') {
            const isSvcActive = SERVICE_KEYS.has(page);
            return (
              <div key="services-group">
                <button
                  type="button"
                  className={`nl-toggle ${isSvcActive ? 'on' : ''}`}
                  aria-expanded={servicesOpen}
                  onClick={() => {
                    const nextOpen = !servicesOpen;
                    setServicesOpen(nextOpen);
                    if (nextOpen) {
                      window.location.hash = '#/services';
                      setMenuOpen(false);
                    }
                  }}
                >
                  {renderNavIcon('services')}
                  <span className="nl-text">
                    <span className="nl-title">
                      <span>{item.label}</span>
                      {servicesOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                    </span>
                    {item.subLabel && <span className="nl-sub">{item.subLabel}</span>}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {servicesOpen && (
                    <motion.div
                      className="nl-subwrap"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: 'easeInOut' }}
                    >
                      <a
                        className={`nl sub ${page === 'services' ? 'on' : ''}`}
                        href="#/services"
                        onClick={() => setMenuOpen(false)}
                      >
                        All Services
                      </a>
                      {serviceSubItems.map((subItem) => (
                        <a
                          key={subItem.key}
                          className={`nl sub ${page === subItem.key ? 'on' : ''}`}
                          href={`#/${subItem.key}`}
                          onClick={() => setMenuOpen(false)}
                        >
                          {subItem.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          }

          return (
            <a
              key={item.key}
              className={`nl ${page === item.key ? 'on' : ''}`}
              href={`#/${item.key}`}
              onClick={() => setMenuOpen(false)}
            >
              {renderNavIcon(item.key)}
              <span className="nl-text">
                <span className="nl-title">
                  <span>{item.label}</span>
                  {item.key === 'saved' && (
                    <span className="nl-count">({saved.length})</span>
                  )}
                </span>
                {item.subLabel && <span className="nl-sub">{item.subLabel}</span>}
              </span>
            </a>
          );
        })}

        <a className="btn gold" href="#/trial" onClick={() => setMenuOpen(false)}>
          Book Free Trial
        </a>
        <div className="links">
          <a href={STUDIO.insta} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a
            href={waLink(`${WA_HELLO}I would like to know more.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </aside>

      <main id="view">
        <div className="view-fade" key={page}>
          {renderPage()}
        </div>
        <div className="foot flex items-center justify-between flex-wrap gap-2">
          <span>
            &copy; {new Date().getFullYear()} {STUDIO.name} &middot; {STUDIO.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Heart size={12} /> Crafted for calm wedding mornings
          </span>
        </div>
      </main>

      {modal && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal(null);
          }}
        >
          <div className="box">
            <button
              className="x"
              type="button"
              aria-label="Close"
              onClick={() => setModal(null)}
            >
              &times;
            </button>
            {modal.type === 'zoom' ? (
              <>
                <img src={modal.src} alt={modal.cap} />
                <p className="lab">{modal.cap}</p>
              </>
            ) : (
              <>
                <img src={modal.post.img} alt={modal.post.t} referrerPolicy="no-referrer" />
                <p className="lab">{modal.post.c}</p>
                <h2 className="text-[2.4rem] mt-2 mb-4">{modal.post.t}</h2>
                {modal.post.b.map((para) => (
                  <p key={para}>{para}</p>
                ))}
                <a
                  className="btn wa mt-2"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={waLink(`${WA_HELLO}I read "${modal.post.t}" and would like to talk.`)}
                >
                  Talk to us on WhatsApp
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
