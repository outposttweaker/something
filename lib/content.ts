/**
 * All copy and numbers for the site live here so they're easy to edit
 * without touching layout code. Everything marked [placeholder] is
 * invented sample content — replace before launch.
 */

export const org = {
  name: 'Hearthlight',
  tagline: 'A steady hand, one afternoon a week.',
  mission:
    'Hearthlight pairs kids who are falling behind at school with trained volunteer tutors who stick around — one afternoon a week, for as long as it takes.',
  city: 'Riga',
  country: 'Latvia',
  email: 'hello@hearthlight.org',
  phone: '+371 2000 0000',
  address: 'Community Room, 12 Lāčplēša iela, Riga, LV-1011',
  regNumber: 'Reg. no. 40000000000', // [placeholder]
  founded: 2026,
  hours: 'Mon–Thu, 15:30–18:00',
};

export const stats = [
  { value: 312, suffix: '', label: 'students matched with a tutor', note: 'since we opened in 2026' },
  { value: 1840, suffix: '', label: 'afternoons of tutoring', note: 'one hour, one kid, one tutor' },
  { value: 94, suffix: '%', label: 'of students feel more confident', note: 'student self-report, spring 2026' },
  { value: 61, suffix: '', label: 'volunteer tutors on the roster', note: 'trained and background-checked' },
];

export const programs = [
  {
    slug: 'tuesday-table',
    name: 'The Tuesday Table',
    ages: 'Ages 8–14',
    when: 'Tuesdays, 16:00–17:00',
    summary:
      'One student, one tutor, one table, every single week. Reading, writing and number fluency — the foundations that everything else is built on.',
    detail:
      'Most students stay with us for two to three years. Tutors commit to the same child for a full school year, which is what makes the difference: no re-introductions, no starting over, no kid explaining their life again in October.',
    image: '/images/tutoring.jpg',
    imageAlt: 'A volunteer tutor and a young student reading together at a wooden table',
  },
  {
    slug: 'homework-club',
    name: 'Homework Club',
    ages: 'Ages 11–16',
    when: 'Mon–Thu, 15:30–18:00',
    summary:
      'A warm room, a snack, and three adults on hand for whatever the school day left unfinished. Drop in, no appointment needed.',
    detail:
      'Homework Club is our front door. Kids come for help with a worksheet and stay for the quiet, the wifi, and the fact that somebody notices when they have not shown up in a week.',
    image: '/images/homework-club.jpg',
    imageAlt: 'Teenagers working at a long table with a tutor in a bright community room',
  },
  {
    slug: 'bridges',
    name: 'Bridges',
    ages: 'Ages 15–18',
    when: 'Thursdays + summer',
    summary:
      'Exam prep, application essays, and a paid summer placement with one of our partner employers. For students who are the first in their family to consider university.',
    detail:
      'Bridges is the reason a lot of our families stay. It turns "school is not for people like us" into a concrete plan: which exams, which deadlines, which forms, and who to call when the portal breaks.',
    image: '/images/bridges.jpg',
    imageAlt: 'Two older students and a mentor looking at a laptop together',
  },
  {
    slug: 'family-table',
    name: 'Family Table',
    ages: 'Whole family',
    when: 'First Friday of the month, 18:00',
    summary:
      'A shared dinner and a short workshop on the parts of the school system nobody explains: appeals, support plans, scholarships, and who to ask.',
    detail:
      'Parents are not the audience for our tutoring, but they are the ones who keep it going. Family Table exists so that a caregiver never has to navigate a school office alone.',
    image: '/images/family-table.jpg',
    imageAlt: 'Families sharing a meal at a long table in a community hall',
  },
];

export const values = [
  {
    title: 'Show up, then show up again',
    body: 'Consistency is the whole method. One tutor, one kid, every week, for a year. A brilliant stranger who leaves in March helps nobody.',
  },
  {
    title: 'Stay small on purpose',
    body: 'We cap at 40 new students a year. Every child we take on gets a real relationship, not a spot in a programme brochure.',
  },
  {
    title: 'Measure honestly',
    body: 'We publish attendance, retention and reading levels, including the months where the numbers went the wrong way. No vanity metrics.',
  },
  {
    title: 'Hand over the keys',
    body: 'Our paid staff are outnumbered by volunteers and former students. By 2030, half of our board will be people who came to us as kids.',
  },
];

export const money = [
  { label: 'Tutoring & mentoring', pct: 78 },
  { label: 'Volunteer training', pct: 14 },
  { label: 'Operations', pct: 8 },
];

export const donors = [
  { amount: 15, label: 'One afternoon', body: 'Covers a student’s hour with their tutor, plus the snack that gets them through it.' },
  { amount: 35, label: 'One month', body: 'Keeps a matched pair going for four weeks, materials included.' },
  { amount: 75, label: 'One term', body: 'A full term of weekly tutoring for one child, start to finish.' },
  { amount: 150, label: 'One tutor', body: 'Trains and supervises a volunteer tutor for an entire school year.' },
];

export const faqs = [
  {
    q: 'Is my donation tax-deductible?',
    a: 'Once our registration is finalised, yes — donations from Latvian residents will be eligible under the donor register. We will publish the registration number and issue receipts for every gift. (This demo site does not take real payments.)',
  },
  {
    q: 'How are tutors vetted?',
    a: 'Every volunteer completes an interview, a criminal-record check, two references, and eight hours of training before they meet a student. They are never alone with a child without a second adult on site.',
  },
  {
    q: 'How are students referred?',
    a: 'Through school social workers, family doctors, and word of mouth from families already with us. We never charge a family and never require a diagnosis to get help.',
  },
  {
    q: 'What does "for as long as it takes" mean?',
    a: 'Students stay until they or their tutor decide the support is no longer needed — usually two to three school years. We do not run fixed-length programmes that expire mid-year.',
  },
];

export const testimonials = [
  {
    quote:
      'I failed maths in year five. Now I’m the one explaining it to my little brother. same table, same window.',
    name: 'Emīls, 16',
    role: 'Homework Club, then Bridges',
  },
  {
    quote:
      'I did not need someone to fix my daughter. I needed someone to sit next to her and not give up on a Tuesday in January.',
    name: 'Inese',
    role: 'parent',
  },
  {
    quote:
      'I signed up to feel useful for an hour a week. Four years later I am on the board and still at the same table.',
    name: 'Kārlis',
    role: 'volunteer tutor since 2026',
  },
];

export const partners = [
  'Rīgas 22. vidusskola',
  'Lāčplēša library',
  'Nordic Fibre',
  'Bolder Bank',
  'Riga City Council',
  'Latvian Reading Foundation',
];
