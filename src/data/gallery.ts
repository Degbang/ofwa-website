export interface GalleryPhoto {
  src: string;
  /** Shown on the photo. Only give a year when it is known. */
  caption: string;
  /** The blog post this photo comes from, if there is one. */
  post?: string;
  /** Which part to keep when the photo is cropped, as CSS object-position. */
  focus?: string;
}

export interface GalleryGroup {
  label: string;
  photos: GalleryPhoto[];
}

const own = (file: string, caption: string, focus?: string): GalleryPhoto => ({
  src: `/assets/gallery/${file}.webp`,
  caption,
  focus,
});

/** `number` picks a picture from inside the post; leave it out for the post's cover. */
const fromPost = (post: string, caption: string, number?: number, focus?: string): GalleryPhoto => ({
  src: `/assets/blog/${post}${number ? `-${number}` : ''}.webp`,
  caption,
  post,
  focus,
});

const INDABA = 'open-foundation-west-africa-at-wiki-indaba-conference-2024-johannesburg';
const AGM = 'highlights-from-our-annual-general-meeting-2023';
const FILM = 'unlocking-the-power-of-digital-documentation-using-wikipedia-a-workshop-for-ghanas-film-industry';

const schools: GalleryPhoto[] = [
  own('kiwix4schools-2025-class', 'Kiwix4Schools computer class, 2025'),
  own('kiwix4schools-2025-library', 'Students outside their ICT centre and library, 2025', '50% 70%'),
  own('kiwix4schools-2025-computers', 'Students using Kiwix4Schools computers, 2025'),
  own('kiwix4schools-2025-group', 'Students with the Kiwix4Schools team, 2025'),
  fromPost('empowering-education-presbyterian-boys-senior-high-schools-kiwix-project-revolutionizes-learning', 'Kiwix at Presbyterian Boys’ Senior High School, 2023'),
  fromPost('kiwix4schools-project-at-secondary-schools-in-the-eastern-region', 'Kiwix4Schools in the Eastern Region, 2023'),
  fromPost('safer-internet-day-2023-workshop-at-labone-senior-high-school', 'Safer Internet Day at Labone Senior High School, 2023'),
  fromPost('ofwa-launches-wikipedia-for-schools-programme-with-african-science-academy', 'Wikipedia for Schools at African Science Academy, 2018'),
];

const workshops: GalleryPhoto[] = [
  own('digital-skills-women', 'Digital Skills Workshop for Women', '50% 78%'),
  own('afrocreatives-2025-workshop', 'AfroCreatives workshop, 2025', '50% 65%'),
  own('wikiskills-librarians', 'WikiSkills for Librarians at OFWA’s office'),
  fromPost('empowering-media-professionals-and-wikipedia-editors-to-combat-misinformation-ahead-of-ghanas-2024-elections', 'Journalists and editors tackling election misinformation, 2024'),
  fromPost(FILM, 'Wikipedia workshop for Ghana’s film industry, 2024', 4, '50% 70%'),
  fromPost('ofwa-kicks-off-the-year-with-train-the-trainers-2024-workshop', 'Train the Trainers, 2024'),
  fromPost('accra-world-book-capital-introduction-to-wikipedia-training', 'Wikipedia training for Accra World Book Capital, 2023', undefined, '50% 75%'),
  fromPost('train-the-trainers-workshop-2023', 'Train the Trainers, 2023'),
];

const events: GalleryPhoto[] = [
  own('africa-wiki-challenge-2025-launch', 'Africa Wiki Challenge launch, 2025'),
  own('afrocreatives-2025-group', 'AfroCreatives launch, 2025', '50% 75%'),
  fromPost('empowering-informed-citizenship-highlights-from-ghana-polls-2024-initiatives', 'Ghana Polls participants, 2024'),
  fromPost(INDABA, 'OFWA at Wiki Indaba in Johannesburg, 2024'),
  fromPost(INDABA, 'Panel discussion at Wiki Indaba, 2024', 1),
  fromPost(INDABA, 'Wiki Indaba participants, 2024', 3, '50% 70%'),
  fromPost('african-wikimedia-technical-community-hackathon', 'African Wikimedia Technical Community hackathon, 2022'),
  fromPost('2nd-edition-of-africa-wikimedia-developers-project-held-in-cote-divoire', 'Africa Wikimedia Developers in Côte d’Ivoire, 2018'),
];

const community: GalleryPhoto[] = [
  own('kumasi-wiki-hub', 'Kumasi Wiki Hub', '50% 65%'),
  own('accra-wiki-hub-2025', 'Accra Wiki Hub, 2025', '50% 60%'),
  fromPost(AGM, 'An award at the Annual General Meeting, 2023'),
  fromPost(AGM, 'Members at the Annual General Meeting, 2023', 8),
  fromPost('ofwa-and-the-goethe-institut-ghana-partner-with-the-university-of-health-and-allied-science-library-department', 'With the University of Health and Allied Sciences library, 2024'),
  fromPost('book-exchange-booth-launched', 'Launching the Book Exchange Booth, 2022'),
  fromPost('africa-day-campaign-storms-africa', 'Africa Day Campaign, 2023', 4),
  fromPost('wikiforhumanrights-workshop', 'WikiForHumanRights workshop, 2022'),
];

/** Every group holds eight photos, so each one fills a single screen. */
export const galleryGroups: GalleryGroup[] = [
  {
    label: 'Highlights',
    photos: [
      schools[0], events[0], community[0], workshops[0],
      events[3], schools[3], community[2], workshops[1],
    ],
  },
  { label: 'Schools', photos: schools },
  { label: 'Workshops', photos: workshops },
  { label: 'Events', photos: events },
  { label: 'Community', photos: community },
];
