export type Level = {
  title: "Beginner" | "Intermediate" | "Professional";
  duration: string;
  highlights: string[];
};

export type Course = {
  id: number;
  slug: string;
  title: string;
  description: string;
  instructor: string;
  instructorImage: string;
  instrumentImage: string;
  href: string;
  levels: Level[];
  information:string;
};

const defaultLevels = (instrument: string): Level[] => [
  {
    title: "Beginner",
    duration: "3 months",
    highlights: [
      `Posture, basics and first ${instrument} exercises`,
      "Reading simple notation and rhythm",
      "Play your first 3 songs",
    ],
  },
  {
    title: "Intermediate",
    duration: "6 months",
    highlights: [
      "Technique refinement and ear training",
      "Playing in different scales and keys",
      "Performing with backing tracks",
    ],
  },
  {
    title: "Professional",
    duration: "12 months",
    highlights: [
      "Advanced technique and improvisation",
      "Performance and stage presence",
      "Recording and portfolio building",
    ],
  },
];

export const courses: Course[] = [
  {
    id: 1,
    slug: "Guitar",
    title: "Guitar Fundamentals",
    description:
      "Learn chords, strumming and fingerpicking with a step-by-step beginner-friendly course.",
    instructor: "Arjun Mehta",
    instructorImage: "https://placehold.co/200x200?text=Arjun",
    instrumentImage: "https://placehold.co/400x300?text=Guitar",
    href: "/Our-Courses/All-Courses",
    levels: defaultLevels("guitar"),
    information:"The guitar is a versatile string instrument used in almost every style of modern music. It can be played with a pick or fingers and is commonly used for rhythm, chords, melodies, and solos.               Styles: Acoustic, Classical, Rock, Blues, Jazz, Pop, Country, Flamenco, Fingerstyle."
  },
  {
    id: 2,
    slug: "Flute",
    title: "Flute for Beginners",
    description:
      "Build breath control, tone and technique while playing your first melodies.",
    instructor: "Priya Nair",
    instructorImage: "https://placehold.co/200x200?text=Priya",
    instrumentImage: "https://placehold.co/400x300?text=Flute",
    href: "/Our-Courses/All-Courses",
    levels: defaultLevels("flute"),
    information: "The flute is a woodwind instrument that produces sound by directing air across an opening. Its smooth and expressive tone makes it popular in both traditional and contemporary music. Styles: Carnatic, Hindustani, Western Classical, Folk, Jazz, Pop, Film Music."
  },
  {
    id: 3,
    slug: "Piano",
    title: "Piano Essentials",
    description:
      "From reading sheet music to playing full pieces, with both classical and modern styles.",
    instructor: "Rohan Iyer",
    instructorImage: "https://placehold.co/200x200?text=Rohan",
    instrumentImage: "https://placehold.co/400x300?text=Piano",
    href: "/Our-Courses/All-Courses",
    levels: defaultLevels("piano"),
    information: "The piano is a keyboard-based acoustic instrument known for its rich tonal range and expressive capabilities. It is widely used for solo performances, accompaniment, composition, and music education.    Styles: Classical, Jazz, Blues, Pop, Rock, Contemporary, Film Music, Musical Theatre."
  },
  {
    id: 4,
    slug: "Violin",
    title: "Violin Foundations",
    description:
      "Master bowing, posture and intonation with guided practice for all levels.",
    instructor: "Ananya Rao",
    instructorImage: "https://placehold.co/200x200?text=Ananya",
    instrumentImage: "https://placehold.co/400x300?text=Violin",
    href: "/Our-Courses/All-Courses",
    levels: defaultLevels("violin"),
    information:"The violin is a bowed string instrument known for its expressive tone and wide musical range. It is used both as a solo instrument and as an important part of ensembles and orchestras. Styles: Classical, Carnatic, Western Classical, Folk, Jazz, Bluegrass, Film Music."
    
    
  },
  {
    id: 5,
    slug: "Keyboard",
    title: "Keyboard Basics",
    description:
      "Learn chords, rhythm and playing by ear on the keyboard, with modern songs to practice.",
    instructor: "Karthik Reddy",
    instructorImage: "https://placehold.co/200x200?text=Karthik",
    instrumentImage: "https://placehold.co/400x300?text=Keyboard",
    href: "/Our-Courses/All-Courses",
    levels: defaultLevels("keyboard"),
    information: "The keyboard is a versatile electronic instrument capable of producing a wide variety of sounds and effects. It is widely used for learning music, accompaniment, composing, and performing across different genres. Styles: Pop, Rock, Jazz, Classical, Gospel, Electronic, Film Music, Contemporary."
    
  },
];