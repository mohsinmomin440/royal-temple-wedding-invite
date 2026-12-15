/**
 * ============================================================================
 *  WEDDING INVITATION CONTENT CONFIGURATION
 *  Edit ANY text, date, venue, photo, or song below — changes apply everywhere.
 * ============================================================================
 */

// Files live in public/. asset() keeps their paths right on any host or sub-folder.
const asset = (path) => import.meta.env.BASE_URL + path

// How long one swipe takes to glide to the next page, in seconds. Bigger number = slower.
export const motionSpeed = {
  doorSeconds: 4.2, // first swipe: temple doors opening
  sceneSeconds: 3.2, // every other page
}

export const media = {
  music: asset('media/music.m4a'),
  poster: asset('assets/scenes/00-intro-temple.webp'),
  elements: {
    pillar: asset('assets/elements/pillar.webp'),
    doorFrame: asset('assets/elements/door-frame.webp'),
    doorLeft: asset('assets/elements/door-left.webp'),
    doorRight: asset('assets/elements/door-right.webp'),
  },
  corridors: {
    pillars: asset('assets/corridors/01-pillars.webp'),
    hall: asset('assets/corridors/02-hall.webp'),
    marigold: asset('assets/corridors/03-marigold.webp'),
    arch: asset('assets/corridors/04-arch.webp'),
  },
}

export const invite = {
  cover: {
    kicker: 'Wedding Invitation',
    couple: 'Manvi & Devansh',
    dates: '30 Nov – 2 Dec 2026',
    openLabel: 'Open Invite',
    scrollHint: 'Scroll to explore',
    image: asset('assets/scenes/00-intro-temple.webp'),
  },

  ganesh: {
    enabled: true,
    navName: 'Shree Ganesh',
    lines: ['Om Shree', 'Ganeshaya Namah'],
    image: asset('assets/scenes/01-ganesh-sanctum.webp'),
  },

  bride: {
    enabled: true,
    navName: 'Bride',
    title: '', // Optional prefix e.g. 'Dr.'
    first: 'Manvi',
    last: 'Chaturvedi',
    relation: 'Beloved Daughter of',
    parents: ['Mrs. Deepa Chaturvedi &', 'Mr. Bhooswami Chaturvedi'],
    image: asset('assets/scenes/02-bride.webp'),
    photo: null, // Optional: path to a custom portrait photo (e.g. asset('assets/custom/bride.jpg'))
  },

  groom: {
    enabled: true,
    navName: 'Groom',
    title: 'Major',
    first: 'Devansh',
    last: 'Chaturvedi',
    relation: 'Beloved Son of',
    parents: ['Mrs. Preeti Chaturvedi &', 'Mr. Radhamohan Chaturvedi'],
    image: asset('assets/scenes/03-groom.webp'),
    photo: null,
  },

  mehndi: {
    enabled: true,
    navName: 'Mehndi',
    title: 'Mehndi Ceremony',
    day: '30',
    sup: 'th',
    monthYear: 'November 2026',
    time: '5:00 PM',
    lines: ["Let's celebrate with", 'love, laughter', 'and beautiful henna!'],
    image: asset('assets/scenes/04-mehndi.webp'),
    photo: null,
  },

  haldi: {
    enabled: true,
    navName: 'Haldi',
    title: 'Haldi Ceremony',
    day: '1',
    sup: 'st',
    monthYear: 'December 2026',
    time: 'From 11:00 AM Onwards',
    lines: ["Let's celebrate with", 'love, laughter', 'and golden blessings!'],
    image: asset('assets/scenes/05-haldi.webp'),
    photo: null,
  },

  sangeet: {
    enabled: true,
    navName: 'Sangeet',
    title: 'Sangeet Ceremony',
    showNotes: true,
    day: '1',
    sup: 'st',
    monthYear: 'December 2026',
    time: '6:00 PM',
    lines: ['An evening of music,', 'dance and', 'celebration awaits!'],
    plaque: ['Music', 'Dance', 'Love', 'Together', 'Always'],
    image: asset('assets/scenes/06-sangeet.webp'),
    photo: null,
  },

  wedding: {
    enabled: true,
    navName: 'Wedding',
    title: 'Wedding Ceremony',
    tagline: 'Together Forever',
    date: '2nd December 2026',
    weekday: 'Wednesday',
    time: '9:15 AM',
    muhurat: 'Shubh Muhurat',
    venue: 'Shekhawati Parishad Bhawan',
    address: ['Vidyadhar Nagar, Jaipur,', 'Rajasthan'],
    footer: ['Two Hearts', 'One Journey'],
    banner: ['Love', 'Tradition', 'Family', 'Forever'],
    mapUrl: '', // Optional: paste Google Maps URL to show a subtle map link
    image: asset('assets/scenes/07-wedding.webp'),
    photo: null,
  },

  reception: {
    enabled: true,
    navName: 'Reception',
    title: 'Reception',
    date: ['Wednesday,', '2nd December 2026'],
    time: '7:00 PM',
    venue: 'Utsav (SSOI)',
    address: ['Khatipura Road, Chowapimpara,', 'Jaipur, Rajasthan'],
    footer: ['Good Food', 'Great Company', 'Beautiful Beginnings'],
    mapUrl: '', // Optional: paste Google Maps URL to show a subtle map link
    image: asset('assets/scenes/08-reception.webp'),
    photo: null,
  },
}
