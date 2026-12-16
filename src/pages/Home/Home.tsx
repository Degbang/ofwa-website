import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, ChevronLeft, ChevronRight, ArrowRight, MapPin } from 'lucide-react';
import { VideoModal } from '../../components/VideoModal/VideoModal';
import { HubModal } from '../../components/HubModal/HubModal';
import { Lightbox } from '../../components/Lightbox/Lightbox';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useCountUp } from '../../hooks/useCountUp';
import { diffNewsStories } from '../../data/diffNews';
import styles from './Home.module.css';
import { HeroVideo } from './HeroVideo';
import whoAccraHub from '../../assets/Who we are/Accra Wiki Hub.jpg';
import whoAfricaWikiChallenge from '../../assets/Who we are/Africa Wiki Challenge 2025 Launch.jpg';
import whoDigitalSkills from '../../assets/Who we are/Digital Skills Workshop for Women.jpg';
import whoKiwixSchools from '../../assets/Who we are/Kiwix 4 Schools Initiative.jpg';
import whoKumasiHub from '../../assets/Who we are/Kumasi Wiki Hub.jpg';

/* ── Ghana Regions & Hubs Data ───────────────────── */
interface HubItem {
  name: string;
  type: string;
  location: string;
  detail: string;
  description?: string;
}

interface GhanaRegion {
  id: string;
  name: string;
  shortName: string;
  capital: string;
  color: string;
  xPercent: number;
  yPercent: number;
  hubs: HubItem[];
}

const ghanaRegionsData: GhanaRegion[] = [
  {
    id: 'greater-accra',
    name: 'Greater Accra Region',
    shortName: 'GREATER ACCRA',
    capital: 'ACCRA',
    color: '#d60000',
    xPercent: 74,
    yPercent: 70,
    hubs: [
      { name: 'Accra Wiki Hub', type: 'Hub', location: 'Achimota & Abelemkpe, Accra', detail: 'Flagship Community Hub' },
      { name: 'UG Wiki Club', type: 'Club', location: 'University of Ghana, Legon', detail: 'University Club' },
      { name: 'GH Media Wiki Club', type: 'Club', location: 'GH Media School, Achimota', detail: 'Media & Communications Club' },
      { name: 'New Health Wiki Club', type: 'Club', location: 'Accra', detail: 'Health & Open Knowledge Initiative' },


    ],
  },
  {
    id: 'ashanti',
    name: 'Ashanti Region',
    shortName: 'ASHANTI',
    capital: 'KUMASI',
    color: '#f8c82a',
    xPercent: 38,
    yPercent: 58,
    hubs: [
      { name: 'Kumasi Wiki Hub', type: 'Hub', location: 'Adum, Kumasi', detail: 'Regional Training Centre' },
      { name: 'Wikitech Student Developers Club', type: 'Club', location: 'Kumasi', detail: 'Student Developer Community' },
    ],
  },
  {
    id: 'northern',
    name: 'Northern Region',
    shortName: 'NORTHERN',
    capital: 'TAMALE',
    color: '#96e072',
    xPercent: 63,
    yPercent: 24,
    hubs: [
      { name: 'Tamale Wiki Hub', type: 'Hub', location: 'Tamale', detail: 'Community & Regional Hub' },
      { name: 'UDS Wiki Tech', type: 'Club', location: 'University for Development Studies, Nyankpala', detail: 'Wikitech Student Developers Club', description: 'Wiki Tech UDS is a Wikimedia-focused technology hub at the University for Development Studies (UDS), bringing together students passionate about technology and the Wikimedia movement. The hub explores how software, data, AI, and other emerging technologies can support Wikimedia projects and advance open knowledge. Through workshops, projects, and collaborative learning, we equip students with the technical skills to build tools and solutions that contribute to the Wikimedia ecosystem.' },
    ],
  },
  {
    id: 'upper-west',
    name: 'Upper West Region',
    shortName: 'UPPER WEST',
    capital: 'WA',
    color: '#d99b38',
    xPercent: 26,
    yPercent: 14,
    hubs: [
      { name: 'SDD UBIDS Wiki Club', type: 'Club', location: 'SD Dombo University, Wa', detail: 'University Club' },
      { name: 'DHLTU Wiki Club', type: 'Club', location: 'Dr. Hilla Limann Technical University, Wa', detail: 'Technical University Club', description: "DHLTU Wiki Club is a student-led community at DHLTU dedicated to growing free knowledge. We organize training workshops, edit-a-thons, Photo walks and outreach to help students contribute to Wikipedia and other Wikimedia projects. Our focus is documenting local history, culture, and notable figures from our region. With OFWA’s support, we aim to build digital literacy and make reliable information about our community accessible worldwide." }
    ],
  },
  {
    id: 'north-east',
    name: 'North East Region',
    shortName: 'NORTH EAST',
    capital: 'NALERIGU',
    color: '#323e7e',
    xPercent: 63,
    yPercent: 14,
    hubs: [
      { name: 'Walewale Wiki Hub', type: 'Hub', location: 'Walewale', detail: 'Community Hub', description: "The Walewale Wiki Hub is a vibrant community dedicated to empowering local youth and volunteers through digital literacy and open-knowledge advocacy. Operating in the North East Region of Ghana, the hub trains members in content creation, writing, and editing across Wikimedia platforms like Wikipedia, Wikidata, and Wikimedia Commons. By documenting local heritage, culture, and marginalized stories, we bridge the digital knowledge gap and amplify regional voices. Through active contest coordination and skills workshops, we cultivate a new generation of digital custodians and open-source contributors." },
    ],
  },
  {
    id: 'volta',
    name: 'Volta Region',
    shortName: 'VOLTA',
    capital: 'HO',
    color: '#73ccf4',
    xPercent: 82,
    yPercent: 60,
    hubs: [
      { name: 'Ho Wiki Hub', type: 'Hub', location: 'Ho', detail: 'Regional Community Hub', description: "Ho Wiki Hub is a vibrant, youth-led community transforming local knowledge into global knowledge. Rooted in the Volta Region, the Hub brings together young people passionate about technology, culture, research, creativity, and storytelling to document and amplify underrepresented  voices. Beyond editing Wikipedia, Ho Hub creates opportunities for young people to learn, lead, collaborate, and contribute to the open knowledge movement. We are building a generation of confident knowledge creators who ensure that the stories and heritage of our communities are not lost or left untold." },
    ],
  },
  {
    id: 'central',
    name: 'Central Region',
    shortName: 'CENTRAL',
    capital: 'CAPE COAST',
    color: '#d80098',
    xPercent: 47,
    yPercent: 74,
    hubs: [
      { name: 'Central Wikitech Club', type: 'Club', location: 'Cape Coast / Central Region', detail: 'Regional Wikitech Club' },
    ],
  },
  {
    id: 'western-north',
    name: 'Western North Region',
    shortName: 'WESTERN NORTH',
    capital: 'SEFWI WIAWSO',
    color: '#784936',
    xPercent: 13,
    yPercent: 67,
    hubs: [
      { name: 'EnchiCoE Wiki Club', type: 'Club', location: 'Enchi College of Education, Enchi', detail: 'College Wiki Club' },
    ],
  },
  {
    id: 'upper-east',
    name: 'Upper East Region',
    shortName: 'UPPER EAST',
    capital: 'BOLGATANGA',
    color: '#e62655',
    xPercent: 56,
    yPercent: 8,
    hubs: [],
  },
  {
    id: 'savannah',
    name: 'Savannah Region',
    shortName: 'SAVANNAH REGION',
    capital: 'DAMANGO',
    color: '#2b7a18',
    xPercent: 34,
    yPercent: 26,
    hubs: [],
  },
  {
    id: 'bono-east',
    name: 'Bono East Region',
    shortName: 'BONO EAST',
    capital: 'TECHIMAN',
    color: '#e05316',
    xPercent: 48,
    yPercent: 44,
    hubs: [],
  },
  {
    id: 'bono',
    name: 'Bono Region',
    shortName: 'BONO',
    capital: 'SUNYANI',
    color: '#f87979',
    xPercent: 20,
    yPercent: 44,
    hubs: [],
  },
  {
    id: 'oti',
    name: 'Oti Region',
    shortName: 'OTI',
    capital: 'DAMBAI',
    color: '#6b3ba7',
    xPercent: 78,
    yPercent: 44,
    hubs: [],
  },
  {
    id: 'ahafo',
    name: 'Ahafo Region',
    shortName: 'AHAFO',
    capital: 'GOASO',
    color: '#4ebc45',
    xPercent: 15,
    yPercent: 55,
    hubs: [],
  },
  {
    id: 'eastern',
    name: 'Eastern Region',
    shortName: 'EASTERN',
    capital: 'KOFORIDUA',
    color: '#f28527',
    xPercent: 63,
    yPercent: 62,
    hubs: [],
  },
  {
    id: 'western',
    name: 'Western Region',
    shortName: 'WESTERN',
    capital: 'SEKONDI TAKORADI',
    color: '#00a4e4',
    xPercent: 25,
    yPercent: 78,
    hubs: [],
  },
];

/* ── Data ────────────────────────────────────────── */
const marqueeItems = [
  '40,000+ Wikipedia Articles',
  '18 Communities Impacted',
  '24 Campaigns Launched',
  '12 Active Hubs & Clubs',
  '500+ Trained Women',
  'Open Knowledge for All',
];

const galleryThumbs = [
  { img: whoAccraHub, cat: 'Hubs', title: 'Accra Wiki Hub', label: 'Accra Hub' },
  { img: whoAfricaWikiChallenge, cat: 'Campaigns', title: 'Africa Wiki Challenge 2025 Launch', label: 'Campaigns' },
  { img: whoDigitalSkills, cat: 'Training', title: 'Digital Skills Workshop for Women', label: 'Skills Training' },
  { img: whoKiwixSchools, cat: 'Community', title: 'Kiwix 4 Schools Initiative', label: 'Kiwix 4 Schools' },
  { img: whoKumasiHub, cat: 'Hubs', title: 'Kumasi Wiki Hub', label: 'Kumasi Hub' },
];

const videos = [
  { id: 'cXnO3a2_bLU', img: '/assets/images/video-africa-wiki-challenge-2022.webp', title: 'Africa Wiki Challenge 2022', desc: "OFWA presents the 2nd edition of Africa's open knowledge writing contest" },
  { id: 'qmLD3DQB52c', img: '/assets/images/video-kiwix4schools.webp', title: 'KIWIX4Schools Initiative', desc: 'Bringing offline Wikipedia and open educational resources to schools across Ghana' },
  { id: '_P-fbzWqNy8', img: '/assets/images/video-national-film-authority.webp', title: 'OFWA × National Film Authority', desc: "Creating Wikipedia visibility for Ghana's actors and film industry professionals" },
];


interface PastEvent {
  /** Only a photo taken at this event. Leave it out if there isn't one. */
  img?: string;
  date: string;
  title: string;
  meta: string;
}

// Newest first. Dates, places and photos come from OFWA's 2025 Annual Report
// and event pages: https://commons.wikimedia.org/wiki/File:OFWA_2025_Annual_Report_(3).pdf
const events: PastEvent[] = [
  { img: '/assets/images/event-agm-2025.webp', date: 'Dec 19, 2025', title: 'Annual General Meeting 2025', meta: '🏆 With the 2025 Community Awards' },
  { img: '/assets/images/event-information-integrity-2025.webp', date: 'Nov 27, 2025', title: 'Information Integrity Workshop', meta: '📍 OFWA office, Accra' },
  { img: '/assets/images/event-wikiskills-librarians-2025.webp', date: 'Aug 28–30, 2025', title: 'WikiSkills for Librarians', meta: '📍 OFWA office, Accra' },
  { img: '/assets/images/event-afrocreatives-2025.webp', date: 'Aug 15, 2025', title: 'AfroCreatives WikiProject Launch', meta: '📍 OFWA office, Accra' },
  { img: '/assets/images/event-africa-wiki-challenge-2025.webp', date: 'May 23, 2025', title: 'Africa Wiki Challenge 2025 Launch', meta: '📍 National Museum of Ghana, Accra' },
];

const newsCards = diffNewsStories.slice(0, 3);

/* ── Testimonials ────────────────────────────────── */
// Quotes are verbatim from the linked public sources; "…" marks a cut.
// Add new ones here, with their source.
interface Testimonial {
  quote: string;
  name: string;
  role: string;
  source?: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'Open Foundation West Africa is at the center of the world here in Washington — getting all knowledge across the world open and free to everyone.',
    name: 'Carlson Middleton',
    role: 'Washington, DC',
  },
  {
    quote: 'I knew everyone could edit Wikimedia but through this workshop, I have lived it.',
    name: 'Koo Manu',
    role: 'Librarian, WikiSkills for Librarians · Ghana',
    source: 'https://meta.wikimedia.org/wiki/Education/News/July_2023/OFWA_and_Goethe_Institute_Host_Wiki_Skills_For_Librarians_Workshop-Ghana/en',
  },
  {
    quote: 'I got introduced to editing Wikipedia not so long ago and I have been learning how to do that from local volunteers from OFWA… They have been amazing at taking time to give me the necessary training and support I need as a news editor.',
    name: 'Pamela Ofori-Boateng',
    role: 'News editor · Ghana',
    source: '/blog/training-for-young-and-experienced-volunteers-in-ghana',
  },
  {
    quote: 'Being part of this project means preserving history.',
    name: 'Aderiqueza',
    role: 'Africa Wiki Challenge 2025 organiser · Nigeria',
    source: 'https://meta.wikimedia.org/wiki/Education/News/October_2025/A_Proud_Chapter_in_My_Wikimedia_Journey_%F0%9F%87%B3%F0%9F%87%AC:_From_Editor_to_Organizer',
  },
];

// One voice at a time. The active dot fills while the quote is on screen and
// its animation's end turns the page, so hovering (which pauses the fill)
// also holds the quote. With reduced motion there is no fill and no autoplay.
const TestimonialCarousel: React.FC = () => {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const count = TESTIMONIALS.length;
  const go = (i: number) => setActive((i + count) % count);

  // Only run the clock while the quotes are on screen, so a visitor arriving
  // at this frame starts with the first voice rather than wherever it got to.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`${styles.testimonialInner} ${inView ? '' : styles.testimonialPaused}`}
      role="region" aria-roledescription="carousel" aria-label="What people say about OFWA">
      <span className={`${styles.testimonialMark} reveal`} aria-hidden="true">"</span>
      <div className={`${styles.testimonialSlides} reveal d1`}>
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.name}
            className={`${styles.testimonialSlide} ${i === active ? styles.testimonialSlideActive : ''}`}
            aria-hidden={i !== active}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
          >
            <blockquote className={styles.testimonialText}>{t.quote}</blockquote>
            <figcaption>
              <p className={styles.testimonialAuthor}>{t.name}</p>
              <p className={styles.testimonialPlace}>
                {t.role}
                {t.source && (
                  <>
                    {' · '}
                    <a href={t.source} target="_blank" rel="noopener noreferrer" tabIndex={i === active ? 0 : -1}>
                      Source
                    </a>
                  </>
                )}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className={`${styles.testimonialNav} reveal d2`}>
        <button type="button" className={styles.testimonialArrow} onClick={() => go(active - 1)} aria-label="Previous quote">
          <ChevronLeft size={18} />
        </button>
        <div className={styles.testimonialDots}>
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.name}
              type="button"
              className={`${styles.testimonialDot} ${i === active ? styles.testimonialDotActive : ''}`}
              onClick={() => go(i)}
              aria-label={`Quote ${i + 1}: ${t.name}`}
              aria-current={i === active}
            >
              {i === active && (
                <span className={styles.testimonialDotFill} onAnimationEnd={() => go(active + 1)} />
              )}
            </button>
          ))}
        </div>
        <button type="button" className={styles.testimonialArrow} onClick={() => go(active + 1)} aria-label="Next quote">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

/* ── Hero headline ───────────────────────────────── */
// One line on a highlighter band: the band wipes in, the words rise into it
// one by one, then an orange marker sweeps across "Open Knowledge".
const HERO_WORDS: { word: string; accent?: boolean }[] = [
  { word: 'Building' },
  { word: "Africa's" },
  { word: 'Open', accent: true },
  { word: 'Knowledge', accent: true },
  { word: 'Future,' },
  { word: 'Together.' },
];

const HeroWord: React.FC<{ word: string; index: number }> = ({ word, index }) => (
  <span className={styles.hlWord} style={{ '--w': index } as React.CSSProperties}>{word}</span>
);

const HeroHeadline: React.FC = () => {
  const plain = (from: number, to: number) =>
    HERO_WORDS.slice(from, to).map(({ word }, i) => (
      <React.Fragment key={word}>{from + i > 0 && ' '}<HeroWord word={word} index={from + i} /></React.Fragment>
    ));
  return (
    <h1 className={styles.heroTitle} aria-label="Building Africa's Open Knowledge Future, Together.">
      <span className={styles.hlBand} aria-hidden="true">
        {plain(0, 2)}{' '}
        <span className={styles.hlAccent}>
          <HeroWord word="Open" index={2} /> <HeroWord word="Knowledge" index={3} />
        </span>
        {plain(4, 6)}
      </span>
    </h1>
  );
};

/* ── Stat Counter Component ──────────────────────── */
const StatItem: React.FC<{ end: number; suffix?: string; label: string; delay?: string }> = ({ end, suffix = '', label, delay }) => {
  const { formattedCount, elementRef } = useCountUp({ end, suffix });
  return (
    <div className={`${styles.statItem} ${delay || ''}`} ref={elementRef as React.Ref<HTMLDivElement>}>
      <strong className={styles.statNum}>{formattedCount}</strong>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
};

/* ── Home Page ───────────────────────────────────── */
const Home: React.FC = () => {
  useScrollReveal();

  // Gallery carousel
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(-1);
  const galGoTo = useCallback((n: number) => {
    setGalleryIdx((n + galleryThumbs.length) % galleryThumbs.length);
  }, []);
  const galleryLightboxImages = galleryThumbs.map((item) => ({
    full: item.img,
    alt: item.title,
  }));

  // Video modal
  const [videoId, setVideoId] = useState<string | null>(null);

  // Hub details & join modal
  const [selectedHub, setSelectedHub] = useState<HubItem | null>(null);

  // Active region for Ghana map
  const [hoveredRegionId, setHoveredRegionId] = useState<string | null>(null);
  const [selectedRegionId, setSelectedRegionId] = useState<string>('greater-accra');

  const activeRegionId = hoveredRegionId || selectedRegionId;
  const totalGhanaHubs = ghanaRegionsData.reduce((acc, r) => acc + r.hubs.length, 0);


  // Events horizontal scroll ref
  const eventsScrollRef = useRef<HTMLDivElement>(null);
  const scrollEvents = (direction: 'left' | 'right') => {
    if (eventsScrollRef.current) {
      const scrollAmount = 320; // 300px card width + 20px gap
      eventsScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <VideoModal videoId={videoId} onClose={() => setVideoId(null)} />
      <HubModal hub={selectedHub} onClose={() => setSelectedHub(null)} />
      <Lightbox
        images={galleryLightboxImages}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onPrev={() => setLightboxIdx((prev) => (prev - 1 + galleryThumbs.length) % galleryThumbs.length)}
        onNext={() => setLightboxIdx((prev) => (prev + 1) % galleryThumbs.length)}
      />

      {/* ░░ HERO ░░ */}
      <div className={`${styles.heroContainer} snap-frame`}>

        <section className={styles.hero} aria-label="Hero">
          <HeroVideo paused={videoId !== null} />
          <div className={styles.heroOverlay} />
          {/* Headline and sentence share one left edge. */}
          <div className={styles.heroContent}>
            <div className={`container ${styles.heroLayout}`}>
              <HeroHeadline />
              <p className={styles.heroSub}>
                <span>Empowering women and communities to contribute to, access, and lead in the global open knowledge movement.</span>
              </p>
            </div>
          </div>
        </section>
        {/* ░░ MARQUEE ░░ */}
        <div className={styles.marqueeBand} aria-hidden="true">
          <div className={styles.marqueeTrack}>
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className={styles.marqueeItem}>{item} <span className={styles.marqueeSep}>✦</span></span>
            ))}
          </div>
        </div>

      </div>


      {/* ░░ MISSION & GALLERY FRAME ░░ */}
      <div className={`${styles.missionGalleryContainer} snap-frame`}>
        {/* ░░ MISSION SECTION (No Image) ░░ */}
        <section className={styles.missionSection}>
          <div className="container">
            <div className={`${styles.missionPanel} reveal`}>
              <div className={styles.missionTop}>
                <div className={styles.missionIntro}>
                  <span className={styles.missionEyebrow}>Who We Are</span>
                </div>
                <div className={styles.missionDivider} />
                <div className={styles.missionLead}>
                  <h2 className={styles.missionTitle}>Driving Open Knowledge Across West Africa</h2>
                  <p className={styles.missionBody}>
                    Open Foundation West Africa (OFWA) is a nonprofit that creates spaces where women participate, contribute, and lead in open knowledge ecosystems, from Wikipedia editing to open education and digital skills training.
                  </p>
                  <div className={styles.missionButtons}>
                    <Link className={styles.missionPrimaryBtn} to="/about">Our Full Story <ArrowRight size={16} /></Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ░░ GALLERY CAROUSEL ░░ */}
        <section className={styles.galleryCarouselSection}>
          <div className="container">
            {/* <div className={styles.galleryCarouselHead}>
              <h2 className={`${styles.galleryCarouselH} reveal`}>Our Work in <em>Pictures</em></h2>
              <Link className={`${styles.linkOrange} reveal d1`} to="/gallery">View Full Gallery <ArrowRight size={14} /></Link>
            </div> */}
            <div className={`${styles.galleryCarousel} reveal`}>
              <div className={styles.galleryFeatured}>
                <button
                  className={styles.galleryImageButton}
                  onClick={() => setLightboxIdx(galleryIdx)}
                  aria-label={`Open photo: ${galleryThumbs[galleryIdx].title}`}
                >
                  <img src={galleryThumbs[galleryIdx].img} alt={galleryThumbs[galleryIdx].title} className={styles.galleryFeaturedImg} />
                </button>
                <div className={styles.galleryFeaturedOverlay} />
                <Link className={styles.galleryViewAllLink} to="/gallery" aria-label="View full gallery">
                  <span>View Gallery</span>
                  <ArrowRight size={13} />
                </Link>
                <button className={`${styles.galleryArrow} ${styles.galleryArrowPrev}`} onClick={() => galGoTo(galleryIdx - 1)} aria-label="Previous photo">
                  <ChevronLeft size={22} />
                </button>
                <button className={`${styles.galleryArrow} ${styles.galleryArrowNext}`} onClick={() => galGoTo(galleryIdx + 1)} aria-label="Next photo">
                  <ChevronRight size={22} />
                </button>
                <div className={styles.galleryFeaturedInfo}>
                  <span className={styles.galleryFeaturedCat}>{galleryThumbs[galleryIdx].cat}</span>
                  <p className={styles.galleryFeaturedTitle}>{galleryThumbs[galleryIdx].title}</p>
                </div>
                <span className={styles.galleryFeaturedCount}>{galleryIdx + 1} / {galleryThumbs.length}</span>
              </div>
              {/* <div className={styles.galleryThumbs}>
                {galleryThumbs.map((t, i) => (
                  <div key={i} className={`${styles.galleryThumb} ${i === galleryIdx ? styles.galleryThumbActive : ''}`} onClick={() => setGalleryIdx(i)}>
                    <img src={t.img} alt={t.label} />
                    <div className={styles.galleryThumbOverlay} />
                    <span className={styles.galleryThumbLabel}>{t.label}</span>
                  </div>
                ))}
              </div> */}
            </div>
          </div>
        </section>
      </div>

      {/* ░░ STATS & VIDEOS FRAME ░░ */}
      <div className={`${styles.statsVideoContainer} snap-frame`}>
        {/* ░░ STATS ░░ */}
        <p className={`section-tag reveal ${styles.statsTag}`}>Our Impact in Numbers</p>
        <section className={styles.statsBand}>
          <div className="container">
            <div className={styles.statsGrid}>
              <StatItem end={40} suffix="K+" label="Wikipedia Articles Created" />
              <StatItem end={18} label="Communities Impacted" delay="d1" />
              <StatItem end={24} label="Campaigns Launched" delay="d2" />
              <StatItem end={12} label="Active Clubs & Hubs" delay="d3" />
            </div>
          </div>
        </section>

        {/* ░░ VIDEOS ░░ */}
        <section className={styles.videoSection}>
          <div className="container">
            <div className={styles.videoSectionHead}>
              <h2 className="section-h reveal d1">Watch Our Impact</h2>
              <p className={`${styles.videoSectionSub} reveal d2`}>Real stories, real communities, real change — straight from OFWA's YouTube channel.</p>
            </div>
            <div className={`${styles.videoGrid} reveal`}>
              {videos.map((v) => (
                <div key={v.id} className={styles.videoCard} onClick={() => setVideoId(v.id)} role="button" tabIndex={0} aria-label={`Play: ${v.title}`} onKeyDown={e => e.key === 'Enter' && setVideoId(v.id)}>
                  <img src={v.img} alt={v.title} />
                  <div className={styles.videoCardOverlay}>
                    <div className={styles.videoPlayBtn}><Play size={22} fill="currentColor" /></div>
                    <p className={styles.videoCardTitle}>{v.title}</p>
                    <p className={styles.videoCardMeta}>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.viewMoreWrap}>
              <a className="btn-ghost-light reveal" href="https://www.youtube.com/@ofwafrica/videos" target="_blank" rel="noopener noreferrer">Watch All Videos on YouTube <ArrowRight size={14} /></a>
            </div>
          </div>
        </section>
      </div>

      {/* ░░ DONATE CTA ░░ */}
      {/* <section className={styles.donateCta}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <p className={`${styles.donateCtaTag} reveal`}>Make a Difference Today</p>
          <h2 className={`${styles.donateCtaH} reveal d1`}>Your Donation Funds<br />Free Knowledge for All</h2>
          <p className={`${styles.donateCtaSub} reveal d2`}>Every contribution — no matter the size — helps us train more women, open more hubs, and put African stories on Wikipedia for the world to read.</p>
          <div className="reveal d3"><Link className={styles.btnDonateBig} to="/donate"><Heart size={16} fill="currentColor" /> Donate Now</Link></div>
        </div>
      </section> */}

      {/* ░░ GHANA HUBS & CLUBS MAP ░░ */}
      <section className={`${styles.cmsSection} snap-frame`}>
        <div className="container">
          <div className={styles.cmsHeader}>
            <span className="section-tag reveal">Hubs & Clubs Network</span>
            <h2 className={`${styles.cmsTitle} reveal d1`}>Hubs & Clubs Around You</h2>
            <p className={`${styles.cmsSub} reveal d2`}>
              Explore our {totalGhanaHubs} active hubs and student clubs distributed across Ghana's regions. Hover over any region on the map below to view local communities and active hubs.
            </p>
          </div>

          <div className={`${styles.cmsCenterLayout} reveal d3`}>
            {/* Centered Map Card */}
            <div className={styles.mapCardOuter}>


              <div className={styles.mapImageContainer}>
                <img
                  src="/assets/images/Ghana_Regional_Map.png"
                  alt="Ghana Regional Map"
                  className={styles.ghanaMapImage}
                />

                {/* Hotspot Overlay Layer */}
                <div
                  className={styles.mapOverlayLayer}
                  onMouseLeave={() => setHoveredRegionId(null)}
                >
                  {ghanaRegionsData.map((reg) => {
                    const isHovered = reg.id === hoveredRegionId;
                    const isActive = reg.id === activeRegionId;
                    const hasHubs = reg.hubs.length > 0;
                    const isTopHalf = reg.yPercent < 40;
                    const isFarLeft = reg.xPercent < 30;
                    const isFarRight = reg.xPercent > 70;

                    const popupClassName = [
                      styles.regionHoverPopup,
                      isTopHalf ? styles.popupBelow : styles.popupAbove,
                      isFarLeft ? styles.popupAlignLeft : isFarRight ? styles.popupAlignRight : styles.popupAlignCenter,
                    ].filter(Boolean).join(' ');

                    return (
                      <div
                        key={reg.id}
                        className={`${styles.regionHotspot} ${isActive ? styles.hotspotActive : ''} ${isHovered ? styles.hotspotHovered : ''} ${hasHubs ? styles.hotspotHasHubs : ''}`}
                        style={{ left: `${reg.xPercent}%`, top: `${reg.yPercent}%` }}
                        onMouseEnter={() => {
                          setHoveredRegionId(reg.id);
                          setSelectedRegionId(reg.id);
                        }}
                        onMouseLeave={() => setHoveredRegionId(null)}
                        onClick={() => setSelectedRegionId(reg.id)}
                      >
                        <div className={styles.hotspotPin}>
                          {hasHubs && <span className={styles.hotspotPulse} />}
                          <span className={styles.hotspotBadge}>
                            {hasHubs ? reg.hubs.length : ''}
                          </span>
                        </div>
                        <span className={styles.hotspotNameTag}>{reg.shortName}</span>

                        {/* Hover Popup Card - Only visible when actively hovered */}
                        {isHovered && (
                          <div className={popupClassName}>
                            <div className={styles.popupTop}>
                              <div>
                                <span className={styles.popupRegionTag}>{reg.shortName}</span>
                                <h4 className={styles.popupRegionName}>{reg.name}</h4>
                                <span className={styles.popupCapital}>Capital: {reg.capital}</span>
                              </div>
                              <span className={styles.popupCountBadge}>
                                {reg.hubs.length} {reg.hubs.length === 1 ? 'Community' : 'Communities'}
                              </span>
                            </div>

                            {reg.hubs.length > 0 ? (
                              <div className={styles.popupHubsList}>
                                {reg.hubs.map((hub, idx) => (
                                  <div
                                    key={idx}
                                    className={styles.popupHubItem}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedHub(hub);
                                    }}
                                  >
                                    <div className={styles.popupHubIcon}><MapPin size={16} /></div>
                                    <div className={styles.popupHubInfo}>
                                      <div className={styles.popupHubTitleRow}>
                                        <span className={styles.popupHubName}>{hub.name}</span>
                                        <span className={`${styles.hubTypePill} ${hub.type === 'Hub' ? styles.pillHub : styles.pillClub}`}>
                                          {hub.type}
                                        </span>
                                      </div>
                                      <p className={styles.popupHubLoc}>{hub.location}</p>
                                      <p className={styles.popupHubDetail}>{hub.detail}</p>
                                      <button className={styles.popupViewMoreBtn} onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedHub(hub);
                                      }}>View More</button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className={styles.popupEmptyState}>
                                <p>No active hubs listed here yet. We are expanding into {reg.shortName}!</p>
                              </div>
                            )}

                            <div className={styles.popupFooter}>
                              <Link to="/contact" className={styles.popupStartBtn}>
                                Start a Hub in {reg.shortName} <ArrowRight size={12} />
                              </Link>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>


            </div>


          </div>


        </div>
      </section>


      {/* ░░ TESTIMONIAL & EVENTS FRAME ░░ */}
      <div className={`${styles.testimonialEventsContainer} snap-frame`}>
        {/* ░░ TESTIMONIAL ░░ */}
        <section className={styles.testimonialSection}>
          <div className="container">
            <TestimonialCarousel />
          </div>
        </section>

        {/* ░░ EVENTS ░░ */}
        <section className={styles.eventsSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <div>
                <p className="section-tag reveal">Events</p>
                <div className={styles.eventsTitleRow}>
                  <h2 className="section-h reveal d1" style={{ color: 'var(--white)' }}>Past Events</h2>
                  <p className={`${styles.eventsComing} reveal d2`}>
                    <span className={styles.eventsComingDot} aria-hidden="true" />
                    Our 2027 events are coming soon
                  </p>
                </div>
              </div>
              <Link className="btn-ghost reveal d2" to="/events">All Events <ArrowRight size={14} /></Link>
            </div>
            <div className={styles.eventsContainer}>
              <button className={`${styles.eventsArrow} ${styles.eventsArrowLeft}`} onClick={() => scrollEvents('left')} aria-label="Scroll left"><ChevronLeft size={24} /></button>
              <div ref={eventsScrollRef} className={styles.eventsScrollWrap}>
                <div className={`${styles.eventsRow} reveal`}>
                  {events.map((ev, i) => (
                    <div key={i} className={styles.eventCardH}>
                      {ev.img && (
                        <div className={styles.eventCardHImg}>
                          <img src={ev.img} alt={ev.title} />
                          <span className={styles.eventDatePill}>{ev.date}</span>
                        </div>
                      )}
                      <div className={styles.eventCardHBody}>
                        {!ev.img && <span className={styles.eventDatePill}>{ev.date}</span>}
                        <h3 className={styles.eventCardHTitle}>{ev.title}</h3>
                        <p className={styles.eventCardHMeta}>{ev.meta}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button className={`${styles.eventsArrow} ${styles.eventsArrowRight}`} onClick={() => scrollEvents('right')} aria-label="Scroll right"><ChevronRight size={24} /></button>
            </div>
          </div>
        </section>
      </div>

      {/* ░░ NEWS ░░ */}
      <section className={`${styles.newsSection} snap-frame`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <p className="section-tag reveal">News</p>
              <h2 className="section-h reveal d1">Latest News</h2>
            </div>
            <Link className="btn-ghost reveal d2" to="/news">All News <ArrowRight size={14} /></Link>
          </div>
          <div className={styles.newsGrid}>
            {newsCards.map((nc, i) => (
              <a
                key={nc.url}
                href={nc.url}
                target="_blank"
                rel="noreferrer"
                className={`${styles.newsCard} reveal ${i > 0 ? `d${i}` : ''}`}
              >
                <div className={styles.newsCardImg}>
                  <img
                    src={nc.image || '/assets/gallery/accra-wiki-hub-2025.webp'}
                    alt=""
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src = '/assets/gallery/accra-wiki-hub-2025.webp';
                    }}
                  />
                  <div className={styles.newsCardOverlay} />
                </div>
                <div className={styles.newsCardBody}>
                  <span className={styles.newsCardCat}>Wikimedia Diff</span>
                  <h3 className={styles.newsCardTitle}>{nc.title}</h3>
                  <p className={styles.newsCardMeta}>{nc.date}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>



      {/* ░░ PARTNERS ░░ */}
      <section className={`${styles.partnersStrip} snap-frame`}>
        <div className="container">
          <p className={styles.partnersLabel}>Trusted Partners & Supporters</p>
          <img className={styles.partnersImg} src="/assets/images/partners-strip.png" alt="Our partner organisations" />
        </div>
      </section>
    </>
  );
};

export default Home;
