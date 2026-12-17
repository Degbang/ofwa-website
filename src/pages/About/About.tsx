import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './About.module.css';
import clsx from 'clsx';

// In this order the first letters spell AETIC, OFWA's own name for its values:
// https://meta.wikimedia.org/wiki/Open_Foundation_West_Africa/About
const values = [
  {
    title: 'Afro-heritage',
    body: 'We root our work in the pride of our identity, ensuring African narratives are owned, shaped, and told by Africans.',
  },
  {
    title: 'Equity & Inclusion',
    body: 'We dismantle barriers to participation, creating a welcoming space where diverse voices are amplified, respected, and heard.',
  },
  {
    title: 'Transparency',
    body: 'We work in the open with integrity, building trust by making our decisions, processes, and finances visible to our community and partners.',
  },
  {
    title: 'Innovation',
    body: 'We create platforms and embrace forward-thinking solutions, leveraging new technologies to find effective ways to capture and share knowledge.',
  },
  {
    title: 'Collaboration',
    body: 'We believe in the power of the collective, co-creating solutions through meaningful partnerships rather than working in silos.',
  },
];

// Each value hangs under its own lamp. The lamps switch on one after another
// as the frame comes into view; once they are all on, pointing at a value
// turns its light up and lowers the others.
const ValueLamps: React.FC = () => {
  const [lit, setLit] = useState<boolean[]>(() => values.map(() => false));
  const [settled, setSettled] = useState(false);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const i = Number((entry.target as HTMLElement).dataset.i);
          setLit((prev) => (prev[i] ? prev : prev.map((on, j) => on || j === i)));
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const allLit = lit.every(Boolean);
  useEffect(() => {
    if (!allLit || settled) return;
    const t = window.setTimeout(() => setSettled(true), 2200);
    return () => window.clearTimeout(t);
  }, [allLit, settled]);

  return (
    <ol className={clsx(styles.valueList, settled && styles.valueListSettled)}>
      {values.map((v, i) => (
        <li
          key={v.title}
          ref={(el) => { itemRefs.current[i] = el; }}
          data-i={i}
          className={clsx(styles.value, lit[i] && styles.valueLit)}
          style={{ '--i': i } as React.CSSProperties}
        >
          <span className={styles.valueLamp} aria-hidden="true" />
          <span className={styles.valueLetter} aria-hidden="true">{v.title[0]}</span>
          <h3 className={styles.valueTitle}>{v.title}</h3>
          <p className={styles.valueBody}>{v.body}</p>
        </li>
      ))}
    </ol>
  );
};

interface DriveFile {
  id: string;
  name: string;
}

const members = {
  boardMembers: [
    { name: 'Raphael Berchie', role: 'Board Chairman/ Co-Founder', image: '/assets/images/board members/raphael-berchie.jpg' },
    { name: 'Ama Serwah Nerquaye-Tetteh', role: 'Vice Chairperson', image: '/assets/images/board members/ama-serwah.jpg' },
    { name: 'Dr. George Tesilimi', role: 'Lecturer and Librarian- University of Health and Allied Sciences', image: '/assets/images/board members/george-tesilimi.jpg' },
    { name: 'Jesse Akrofi-Asiedu', role: 'Digital Humanist and Open Advocate', image: '/assets/images/board members/jesse-akrofi-asiedu.jpg' },
    { name: 'Jonathan Oberko', role: 'Principal Accounts - Accra Technical University', image: '/assets/images/board members/kweku-berko.jpg' },
    { name: 'Philip Boakye Dua Oyinka', role: 'Creative Writing Trainer, Poet, Writer, Advisor', image: '/assets/images/board members/nana-asaase.jpg' },
    { name: 'Felix Nartey', role: 'Advisor to the Board', image: '/assets/images/board members/felix-nartey.jpg' },
  ],
  hubLeaders: [
    { name: 'Abdul-Rahim Ziblim', role: 'Tamale Wiki Hub Lead (President)', image: '/assets/images/hub leaders/abdul-rahim-ziblim.jpg' },
    { name: 'Asamoah Daniel Kwame Oware', role: 'Kumasi WikiHub Lead (Assistant)', image: '/assets/images/hub leaders/asamoah-daniel-kwame-oware-headshot.jpg' },
    { name: 'Lookman Sunday Ibrahim', role: 'Tamale Wiki Hub Lead (Vice)', image: '/assets/images/hub leaders/lookman-sunday-ibrahim.png' },
    { name: 'Chris Ato Quamina', role: 'Walewale Hub Leader', image: '/assets/images/hub leaders/Chris Ato Quamina.png' },
    { name: 'Mehetabel Enam Effe Akoto', role: 'Ho Wiki Hub Assistant Leader', image: '/assets/images/hub leaders/Mehetabel Enam Effe Akoto.jpeg' },
    { name: 'Sharif Tiisu', role: 'UDS Wiki Tech Hub Leader', image: '/assets/images/hub leaders/Sharif Tiisu.jpeg' },
    { name: 'Tieruzie Zacchaeus Zinanibe', role: 'DHLTU Wiki Club Leader', image: '/assets/images/hub leaders/Tieruzie Zacchaeus Zinanibe.jpeg' },
    { name: 'Constantine Appiah', role: 'Ho Wiki Club Leader', image: '/assets/images/hub leaders/constantine-appiah.jpg' },
    { name: 'Rexford Ameyaw', role: 'EnchiCoE Wiki Club Leader', image: '/assets/images/hub leaders/rexford-ameyaw.jpg' },
  ],
  coreTeam: [
    { name: 'Jael Serwaa Boateng', role: 'Executive Director', image: '/assets/images/core team/jael-serwaa-boateng.webp' },
    { name: 'Brian Ayiku Ocansey', role: 'Admin and Programs Coordinator', image: '/assets/images/core team/brian-ayiku-ocansey.webp' },
    { name: 'Dickson Kojo Anane', role: 'Programs Officer', image: '/assets/images/core team/dickson-kojo-anane.webp' },
    { name: 'Alfred Degbang', role: 'Technical Coordinator', image: '/assets/images/core team/alfred-degbang.webp' },
    { name: 'Edmund Quansah', role: 'Media Strategist', image: '/assets/images/core team/edmund-quansah.webp' },
  ],
};

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'boardMembers' | 'coreTeam' | 'hubLeaders'>('boardMembers');
  useScrollReveal(activeTab);

  useEffect(() => {
    const fetchImages = async () => {
      const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
      const folder = import.meta.env.VITE_TEAM_FOLDER;
      const url = `https://www.googleapis.com/drive/v3/files?q='${folder}' in parents and mimeType starts with 'image/' and trashed = false&fields=files(id,name)&key=${apiKey}`;

      const response = await fetch(url);
      const data = await response.json();
      const files: DriveFile[] = data.files || [];

      return files.map((file) => ({
        full: `https://drive.google.com/thumbnail?id=${file.id}&sz=w1000`,
        alt: file.name.split('.')[0] || file.name,
        cat: 'Team',
        categories: ['team'],
      }));
    };

    fetchImages().then((images) => {
      members.coreTeam.forEach((member) => {
        member.image = images.find((image) => image.alt === member.name)?.full || member.image;
      });
    });
  }, []);

  return (
    <>
      <div className={`${styles.heroMissionContainer} frame`}>
        <section className={styles.pageHero}>
          <div className="container">
            <p className={`${styles.pageHeroKicker} reveal`}>Our Story</p>
            <h1 className={`${styles.pageHeroTitle} reveal d1`}>About Open Foundation<br />West Africa</h1>
            <p className={`${styles.pageHeroSub} reveal d2`}>A nonprofit building open knowledge ecosystems across Africa, one community at a time.</p>
          </div>
        </section>

        <section className={styles.aboutSplit}>
          <div className={styles.aboutSplitImg}>
            <div className={`${styles.aboutSplitContentGoals} ${styles.aboutSplitContentLight}`}>
              <span className="section-tag mission-title reveal">Our Vision</span>
              <h2 className={`${styles.sectionHDark} reveal`}>What We're Working Towards</h2>
              <p>An equitable digital landscape where African knowledge is freely shared by Africans, for everyone.</p>
            </div>
          </div>
          <div className={styles.aboutSplitContent}>
            <span className="section-tag mission-title reveal">Our Mission</span>
            <h2 className={`${styles.sectionHDark} reveal d1`}>Contribution to the Open Movement</h2>
            <p className={`${styles.bodyText} reveal d2`}>Co-creating the future of African open knowledge by building inclusive platforms and equipping communities with the tools to share their narratives.</p>
            <button className={styles.getInvolvedBtn}>
              <Link className="btn-orange reveal d4" to="/contact">Get Involved <ArrowRight size={16} /></Link>
            </button>
          </div>
        </section>
      </div>

      <section className={`${styles.valuesSection} frame`}>
        <div className={`container ${styles.valuesContainer}`}>
          <div className={styles.valuesSectionHead}>
            <div>
              <span className="section-tag reveal">What Guides Us</span>
              <h2 className={`${styles.valuesTitle} reveal d1`}>
                Our Core <span>Values</span>
              </h2>
            </div>
            <p className={`${styles.valuesSub} reveal d2`}>
              The foundational principles steering our mission to democratize open knowledge across Africa.
            </p>
          </div>
          <ValueLamps />
        </div>
      </section>

      <section className={`${styles.teamSection} frame`}>
        <div className="container">
          <div className={styles.teamSectionHead}>
            <span className="section-tag reveal">Our People</span>
            <h2 className={`${styles.sectionHLight} reveal d1`}>Meet Our <span>Community</span></h2>
            <p className={`${styles.teamSub} reveal d2`}>
              The dedicated individuals steering the movement and driving open knowledge across West Africa.
            </p>
          </div>

          <div className={`${styles.tabContainer} reveal d3`}>
            <button
              className={clsx(styles.tabBtn, activeTab === 'boardMembers' && styles.tabBtnActive)}
              onClick={() => setActiveTab('boardMembers')}
            >
              Board Members
            </button>
            <button
              className={clsx(styles.tabBtn, activeTab === 'coreTeam' && styles.tabBtnActive)}
              onClick={() => setActiveTab('coreTeam')}
            >
              Core Team
            </button>
            <button
              className={clsx(styles.tabBtn, activeTab === 'hubLeaders' && styles.tabBtnActive)}
              onClick={() => setActiveTab('hubLeaders')}
            >
              Hub Leaders
            </button>
          </div>

          <div className={styles.memberGrid}>
            {members[activeTab].map((m, i) => (
              <div key={`${activeTab}-${i}`} className={`${styles.memberCard} reveal ${i > 0 ? `d${i % 4}` : ''}`}>
                <div className={styles.memberCardImg}>
                  <img
                    src={m.image}
                    alt={m.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/images/team-member.png';
                    }}
                  />
                </div>
                <div className={styles.memberCardBody}>
                  <h3 className={styles.memberCardName}>{m.name}</h3>
                  <p className={styles.memberCardRole}>{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
