export interface review{
    id:number;
    name:string;
    instrument:string;
    rating:number;
    review:string ;
};

export const reviews: review[]=[
    {
        id: 1,
        name: "Asmitha R ",
        instrument: "Piano Student",
        rating: 5,
        review: "The classes have completely changed the way I approach music. The lessons are easy to follow, and the instructors are incredibly patient and encouraging.",
    },

    {
        id:2,
        name:"Druv K ",
        instrument: "Guitar Student",
        rating: 5,
        review:"I joined as a beginner and was surprised by how quickly I started improving. Every class is engaging, practical, and genuinely enjoyable.",
    },

    {
         id: 3,
         name: "Meera Nair",
         instrument: "Violin Student",
         rating: 5,
         review: "The teaching style is excellent. I have become much more confident with my technique and look forward to every practice session.",
    },

    {
         id: 4,
         name: "Priya V",
         instrument: "Flute Student",
         rating: 5,
         review: "Came here as a complete beginner, now Its been 4 weeks and i feel confident. The expertise, patience and teaching ways are to be apprecitated :) ",
    }

];