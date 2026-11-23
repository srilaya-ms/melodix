export type allCourse={
     id: number;
     slug: string;
     title: string;
     description: string;
     instructor: string;
     href: string;
     videolink: string;
     information:string;
     image: string ;
}

export const allCourses: allCourse[] = [
  {
    id: 1,
    slug: "Guitar",
    title: "Guitar Fundamentals",
    description:
      "Learn to play the guitar with structured lessons for beginners to advanced learners .Build strong foundations in chords, strumming, and techniques. ",
    instructor: "Arjun Mehta",
    href: "/Our-Courses/All-Courses/Guitar",
    videolink: "https://youtu.be/BBz-Jyr23M4?si=PcorbYvi3CURjauQ",
    information:"The guitar is a versatile string instrument used in almost every style of modern music. It can be played with a pick or fingers and is commonly used for rhythm, chords, melodies, and solos. Styles: Acoustic, Classical, Rock, Blues, Jazz, Pop, Country, Flamenco, Fingerstyle.",
    image: "/guitar.jpg",
  },
  {
    id: 2,
    slug: "Flute",
    title: "Flute for Beginners",
    description:
      "Explore the soothing world of flute with engaging and practical lessons. Learn breath control, fingering, notes, and melodies. ",
    instructor: "Priya Nair",
    href: "/Our-Courses/All-Courses/Flute",
    videolink: "https://youtu.be/BBz-Jyr23M4?si=PcorbYvi3CURjauQ",
    information: "The flute is a woodwind instrument that produces sound by directing air across an opening. Its smooth and expressive tone makes it popular in both traditional and contemporary music. Styles: Carnatic, Hindustani, Western Classical, Folk, Jazz, Pop, Film Music.",
    image: "/flute.jpg",
  },
  {
    id: 3,
    slug: "Piano",
    title: "Piano Essentials",
    description:
      "Master the piano through lessons designed to build technique and musical understanding.Learn chords, scales, rhythm, and proper hand coordination. ",
    instructor: "Rohan Iyer",
    href: "/Our-Courses/All-Courses/Piano",
    videolink: "https://youtu.be/QBH6IpRkVDs?si=lewWnJr733ed5zak",
    information: "The piano is a keyboard-based acoustic instrument known for its rich tonal range and expressive capabilities. It is widely used for solo performances, accompaniment, composition, and music education. Styles: Classical, Jazz, Blues, Pop, Rock, Contemporary, Film Music, Musical Theatre.",
   image: "/piano.jpg",
  },
  {
    id: 4,
    slug: "Violin",
    title: "Violin Foundations",
    description:
      "Discover the beauty of the violin through guided, step-by-step lessons.Learn posture, bowing, notes, scales, and essential playing techniques. ",
    instructor: "Ananya Rao",
    href: "/Our-Courses/All-Courses/Violin",
    videolink: "https://youtu.be/FqtyMQi87J4?si=5LNsytOR-rgCrZ7O",
    information:"The violin is a bowed string instrument known for its expressive tone and wide musical range. It is used both as a solo instrument and as an important part of ensembles and orchestras. Styles: Classical, Carnatic, Western Classical, Folk, Jazz, Bluegrass, Film Music.",
    image: "/violin2.jpg",
  },
  {
    id: 5,
    slug: "Keyboard",
    title: "Keyboard Basics",
    description:
      "Learn keyboard fundamentals while exploring melodies, chords, and rhythms.Develop coordination, music theory, and playing techniques through practice. ",
    instructor: "Karthik Reddy",
    href: "/Our-Courses/All-Courses/Keyboard",
    videolink: "https://youtu.be/h4YGP7GyZNU?si=W_rp_sl-tEztPsHl",
    information: "The keyboard is a versatile electronic instrument capable of producing a wide variety of sounds and effects. It is widely used for learning music, accompaniment, composing, and performing across different genres. Styles: Pop, Rock, Jazz, Classical, Gospel, Electronic, Film Music, Contemporary.",
   image: "/keyboard.jpg",
  },
];